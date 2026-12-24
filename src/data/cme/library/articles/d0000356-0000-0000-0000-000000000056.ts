import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Acute Pancreatitis: Aetiology to Intervention`,

  overview: `Acute pancreatitis is an acute inflammatory process of the pancreas that ranges from a self-limiting illness, in which the patient is eating within a few days, to a fulminant disease with pancreatic necrosis, multiple organ failure and death. About four in five patients have mild, interstitial oedematous pancreatitis and recover with simple supportive care. The remaining patients develop necrosis, organ failure or both, and these are the patients who fill high-dependency beds for weeks, need interventional radiology, endoscopy or surgery, and account for almost all of the deaths.

For the surgeon the disease is a test of judgement more than of operative skill. The last two decades of randomised trials have overturned much of what older textbooks taught: we no longer give prophylactic antibiotics, we no longer starve patients until the amylase falls, we no longer pour in fluid without limit, we no longer perform early open necrosectomy, and we no longer send every patient with gallstone pancreatitis for urgent endoscopic retrograde cholangiopancreatography (ERCP). Most of the good outcomes now come from doing the simple things well and at the right time, and from resisting the urge to operate early.

In Nigerian practice the disease presents particular difficulties. Serum lipase is not always available out of hours, contrast-enhanced computed tomography (CT) may be costly or delayed, intensive care beds are few, and many patients reach a teaching hospital after days of self-medication or after a laparotomy for a presumed perforated viscus. The surgeon must therefore be able to make the diagnosis clinically and with simple tests, to stratify severity with bedside tools, to resuscitate with care, and to know which interventions truly change outcome.

This lecture follows the patient from aetiology to intervention. It covers definitions and diagnostic criteria, epidemiology, the surgical anatomy and physiology of the pancreas, the causes and their pathophysiology, the Revised Atlanta classification and the severity scores, clinical features and differential diagnosis, investigations and their interpretation, the first 72 hours of management, the special problems of gallstone pancreatitis, local and systemic complications, the step-up approach to infected necrosis, special patient groups, practice in resource-limited settings, and prognosis. The examination candidate should finish able to classify a case precisely using the Revised Atlanta definitions, to defend every decision with the trial that supports it, and to manage a sick patient safely in a hospital with limited resources.`,

  learningObjectives: [
    `Define acute pancreatitis and apply the two-of-three diagnostic criteria, including the correct interpretation of amylase and lipase`,
    `Describe the causes of acute pancreatitis, their relative frequency, and the investigations needed to identify the cause and prevent recurrence`,
    `Explain the pathophysiology from premature trypsinogen activation to the systemic inflammatory response and multiple organ failure`,
    `Classify a case using the Revised Atlanta classification, the modified Marshall scoring system and the morphological terms for local complications`,
    `Use bedside severity predictors (SIRS, BISAP, Glasgow-Imrie, haematocrit, urea, CRP) and the CT severity index appropriately and at the right time`,
    `Plan the first 72 hours of management: goal-directed fluids, analgesia, early enteral nutrition and the correct use of antibiotics`,
    `State the indications and timing for ERCP and cholecystectomy in gallstone pancreatitis, with the supporting evidence`,
    `Describe the step-up approach to infected necrosis and the management of pseudocysts, walled-off necrosis, haemorrhage and abdominal compartment syndrome`,
    `Adapt management to children, the elderly, pregnant women and resource-limited hospitals`,
  ],

  sections: [
    {
      title: `Definitions, Diagnosis and Epidemiology`,
      content: `The 2012 revision of the Atlanta classification, produced by international consensus and published in 2013, provides the language that guidelines, trials and examiners now use. Precise use of its terms is expected in the Part I and Part II examinations, and loose words such as "phlegmon" or "pancreatic abscess" should no longer be used.

The diagnosis of acute pancreatitis requires **two of the following three** features:

1. Abdominal pain consistent with acute pancreatitis: acute onset of a persistent, severe, epigastric pain often radiating to the back.
2. Serum lipase (or amylase) activity at least three times the upper limit of normal.
3. Characteristic findings on contrast-enhanced CT, or less commonly on magnetic resonance imaging (MRI) or transabdominal ultrasound.

The practical consequence is important. If a patient has typical pain and a lipase or amylase above three times normal, the diagnosis is made and no imaging is needed to confirm it. Imaging is needed for diagnosis only when the pain is typical but the enzymes are below the threshold (for example in a late presentation, or in hypertriglyceridaemia), or when the clinical picture could be another surgical emergency.`,
      subsections: [
        {
          title: `Key definitions of the Revised Atlanta system`,
          content: `- **Interstitial oedematous pancreatitis**: diffuse, occasionally localised, enlargement of the gland due to inflammatory oedema, with homogeneous enhancement on contrast CT. Most patients have this form.
- **Necrotising pancreatitis**: necrosis of the pancreatic parenchyma, the peripancreatic tissues, or both. Peripancreatic necrosis alone carries a better prognosis than parenchymal necrosis, but still more risk than interstitial disease.
- **Organ failure**: a score of 2 or more for one of the three organ systems (respiratory, renal, cardiovascular) in the modified Marshall scoring system.
- **Transient organ failure**: organ failure that resolves within 48 hours.
- **Persistent organ failure**: organ failure that lasts more than 48 hours. This is the single most important determinant of mortality.
- **Local complications**: acute peripancreatic fluid collection, pancreatic pseudocyst, acute necrotic collection and walled-off necrosis, plus gastric outlet dysfunction, splenic and portal vein thrombosis and colonic necrosis.
- **Systemic complication**: exacerbation of pre-existing comorbidity, such as coronary disease or chronic lung disease, precipitated by the attack.`
        },
        {
          title: `Phases of the disease`,
          content: `Acute pancreatitis has two overlapping phases, and the causes of death differ between them.

- **The early phase** usually lasts about one week. The illness is driven by cytokine release and the systemic inflammatory response syndrome (SIRS). Severity in this phase is defined by the presence and duration of organ failure, not by the morphology on CT. Deaths in this phase come from early multiple organ failure.
- **The late phase** occurs only in patients with moderately severe or severe disease and may last weeks to months. It is characterised by persistent systemic inflammation, local complications and their infection. Deaths in this phase usually come from infected necrosis and sepsis.

This two-phase model explains why intervention is postponed: in the first week the patient is dying from inflammation, not from the necrosis itself, and an operation then adds a second inflammatory insult.`
        },
        {
          title: `Global epidemiology`,
          content: `Acute pancreatitis is one of the commonest gastrointestinal causes of hospital admission in high-income countries. Population studies report an annual incidence of roughly 13–45 per 100,000, and the incidence has risen over recent decades, partly from increased testing and partly from rising rates of gallstones and obesity. Men and women are affected about equally overall, but gallstone pancreatitis is more common in women and alcohol-associated disease in men. Overall mortality is low, in the order of a few per cent, but it rises steeply in patients with persistent organ failure, and it is highest when persistent organ failure and infected necrosis coexist.

Gallstones and alcohol together account for most cases worldwide. Their relative proportions vary with the population: gallstones dominate in much of Europe, Latin America and Asia, while alcohol is relatively more important in parts of Eastern Europe and among men in many countries. Hypertriglyceridaemia is the third commonest identified cause in many series, and post-ERCP pancreatitis is the commonest serious complication of ERCP.`
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based figures for acute pancreatitis in Nigeria do not exist, and the candidate should not quote invented numbers. Published Nigerian and West African hospital series are small, and several observations recur in them and in clinical practice:

- The disease has historically been considered uncommon, but this almost certainly reflects under-diagnosis. Serum amylase and lipase are not universally available, CT is expensive, and mild attacks are frequently labelled "peptic ulcer disease" or "gastritis".
- A notable proportion of cases in older series were diagnosed at laparotomy performed for a presumed perforated viscus or peritonitis.
- Gallstone disease was once thought rare in Africans, but with wider use of ultrasound it is increasingly recognised, especially in women, people living with obesity and patients with haemolytic disease such as sickle cell anaemia, in whom pigment stones form.
- Alcohol, including locally brewed and distilled drinks, is an important cause in men.
- HIV infection and its treatment, especially older antiretroviral drugs such as didanosine and stavudine, and drugs used for opportunistic infections such as pentamidine and co-trimoxazole, are relevant causes in our setting.
- Biliary ascariasis is a recognised cause in endemic tropical areas, including West Africa, and should be considered when ultrasound shows a tubular echogenic structure in the bile duct.

The clinical lesson is to measure lipase or amylase in every adult with acute upper abdominal pain, and to keep pancreatitis in the differential diagnosis of the "acute abdomen" before taking a patient to theatre.`
        },
      ],
    },
    {
      title: `Surgical Anatomy and Physiology`,
      content: `The pancreas is a retroperitoneal organ lying across the posterior abdominal wall at the level of the first and second lumbar vertebrae. It has a head within the C-loop of the duodenum, an uncinate process hooking behind the superior mesenteric vessels, a neck lying in front of the portal vein confluence, a body crossing the aorta and left kidney, and a tail reaching the splenic hilum within the splenorenal ligament.

Its relations explain the clinical picture. Inflammation in the lesser sac produces epigastric pain radiating to the back; fluid tracks into the anterior pararenal space, the transverse mesocolon and the root of the small bowel mesentery; and retroperitoneal blood can track to the flanks (Grey Turner sign) or along the falciform ligament to the umbilicus (Cullen sign). The splenic vein runs along the posterior surface of the body and tail and is prone to thrombosis. The splenic artery runs along the upper border and is the vessel most often involved by pseudoaneurysm. The transverse colon lies in front and can become ischaemic or necrotic in severe disease.`,
      subsections: [
        {
          title: `Ducts and the ampulla`,
          content: `- The main pancreatic duct (of Wirsung) runs the length of the gland and usually joins the common bile duct to form a short common channel opening at the major duodenal papilla, within the ampulla of Vater, controlled by the sphincter of Oddi.
- The accessory duct (of Santorini) drains the upper head through the minor papilla.
- **Pancreas divisum**, the commonest congenital variant, results from failure of the dorsal and ventral ducts to fuse, so most of the gland drains through the minor papilla. Its role in recurrent pancreatitis is debated.
- The common channel is the anatomical basis of the "common channel theory" of gallstone pancreatitis, in which a stone impacted at the ampulla obstructs both ducts.`
        },
        {
          title: `Exocrine physiology and protective mechanisms`,
          content: `The acinar cells secrete about 1.5–2 litres of enzyme-rich fluid a day, and the duct cells add bicarbonate. The proteases (trypsinogen, chymotrypsinogen, proelastase, procarboxypeptidase) and phospholipase A2 are secreted as inactive zymogens. Lipase and amylase are secreted in active form.

Under normal conditions, several mechanisms prevent autodigestion:

- Zymogens are synthesised and stored in granules separate from lysosomal enzymes.
- Trypsinogen is activated only in the duodenum, by enterokinase on the brush border; trypsin then activates the other zymogens.
- Pancreatic secretory trypsin inhibitor (encoded by SPINK1) inactivates small amounts of trypsin formed inside the gland.
- Trypsin can autolyse, a protective mechanism impaired by gain-of-function mutations of the cationic trypsinogen gene (PRSS1), which cause hereditary pancreatitis.
- Flow of bicarbonate-rich fluid, dependent on the CFTR channel, flushes zymogens out of the ducts.

Failure of these safeguards, from whatever cause, leads to intrapancreatic activation of trypsin, which is the common pathway of acute pancreatitis.`
        },
      ],
    },
    {
      title: `Aetiology`,
      content: `Identifying the cause is not academic: it determines whether the patient needs a cholecystectomy, an ERCP, abstinence counselling, lipid-lowering treatment, withdrawal of a drug or a search for a tumour, and therefore whether the next attack can be prevented. The traditional mnemonic "I GET SMASHED" is a useful checklist, but the candidate should be able to rank the causes by frequency.

| Cause | Key points | How to identify |
|---|---|---|
| Gallstones (including microlithiasis and sludge) | Commonest cause worldwide; small stones under 5 mm pass into the duct more easily | Ultrasound; ALT above about three times normal within 48 hours supports a biliary cause; EUS for microlithiasis |
| Alcohol | Usually years of heavy drinking; first attack often reflects established chronic disease | History; collateral history; other markers of alcohol excess |
| Hypertriglyceridaemia | Triglyceride usually above 11.3 mmol/L (1,000 mg/dL); diabetes, pregnancy, obesity, drugs | Fasting lipid profile early in admission; lipaemic serum |
| Post-ERCP | Commonest serious ERCP complication | Timing after ERCP |
| Drugs | Azathioprine, 6-mercaptopurine, valproate, didanosine, pentamidine, L-asparaginase, oestrogens, thiazides, furosemide, mesalazine, tetracyclines, sulfonamides | Drug history; diagnosis of exclusion |
| Hypercalcaemia | Hyperparathyroidism, malignancy | Serum calcium (may be masked by the hypocalcaemia of the attack) |
| Trauma | Blunt epigastric injury; handlebar injuries in children | History; CT; MRCP for duct integrity |
| Infections | Mumps, Coxsackie B, cytomegalovirus, HIV, hepatitis viruses, Ascaris lumbricoides | Clinical context; ultrasound for worms in the duct |
| Obstruction | Ampullary or pancreatic tumour, IPMN, pancreas divisum, choledochal cyst, duodenal diverticulum | CT, MRCP, EUS, especially in patients over 40 years with no other cause |
| Genetic | PRSS1, SPINK1, CFTR, CTRC mutations | Young patients with recurrent attacks and a family history |
| Autoimmune | Type 1 (IgG4-related) and type 2 | IgG4 levels, imaging, response to steroids |
| Other | Hypothermia, scorpion venom (Tityus species, mainly Caribbean), ischaemia after cardiac surgery, vasculitis | Clinical context |
| Idiopathic | No cause after full assessment | Diagnosis only after a proper search |`,
      subsections: [
        {
          title: `Gallstone pancreatitis`,
          content: `Gallstone pancreatitis is caused by the passage of a stone, or of sludge, through the ampulla. Transient obstruction of the pancreatic duct and reflux of bile are the leading explanations; most stones pass spontaneously into the duodenum, which is why they are often found in the stool and why routine ERCP is unnecessary.

Pointers to a biliary cause include female sex, older age, gallstones on ultrasound, and a disproportionate rise in ALT. An ALT above about three times normal in the first 48 hours has a high positive predictive value for gallstones. A normal ultrasound does not exclude biliary pancreatitis: ultrasound is less sensitive in the acute phase because of bowel gas, and microlithiasis may be missed, so the scan should be repeated after recovery if no other cause is found.`
        },
        {
          title: `Alcohol and other toxic causes`,
          content: `Alcohol sensitises acinar cells to injury, increases the viscosity of pancreatic secretions so that protein plugs form, and promotes fibrosis. Usually only a minority of heavy drinkers develop pancreatitis, which suggests that cofactors such as smoking and genetic variants matter. Smoking is an independent risk factor for both acute and chronic pancreatitis.

The alcohol history must be taken carefully and in a non-judgemental way, with quantity in units or in grams per day, duration and pattern. A label of "alcoholic pancreatitis" should not be attached to a patient who drinks socially without excluding gallstones and hypertriglyceridaemia, because the patient will otherwise be denied a cholecystectomy that would prevent recurrence.`
        },
        {
          title: `Idiopathic and recurrent pancreatitis`,
          content: `About one in five patients has no cause identified after the initial work-up. "Idiopathic" is a diagnosis made only after:

- Repeat ultrasound after recovery.
- Fasting triglycerides and calcium measured away from the acute illness.
- A full drug history.
- In patients over about 40 years, contrast CT or MRI and, increasingly, endoscopic ultrasound (EUS) to exclude a pancreatic or ampullary neoplasm, including intraductal papillary mucinous neoplasm (IPMN).
- EUS or MRCP with secretin, where available, for microlithiasis, chronic pancreatitis and ductal anomalies.
- Genetic testing in young patients with recurrent episodes or a family history.

A first attack of "idiopathic" pancreatitis in an older adult is pancreatic cancer or IPMN until imaging says otherwise.`
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `Whatever the trigger, the central event is premature intracellular activation of trypsinogen to trypsin within the acinar cell. In experimental models, co-localisation of zymogen granules with lysosomes allows cathepsin B to activate trypsinogen. Trypsin then activates the other proenzymes, and autodigestion of the gland begins. Pathological, sustained rises in intracellular calcium, mitochondrial dysfunction and impaired autophagy amplify the injury and determine whether acinar cells die by apoptosis (which is relatively benign) or necrosis (which releases contents and amplifies inflammation).

The local injury then becomes systemic in three steps:

1. Injured acinar cells release damage-associated molecular patterns and chemokines, and recruit neutrophils and macrophages.
2. Activated leucocytes release cytokines, including interleukin 1, interleukin 6, interleukin 8 and tumour necrosis factor alpha, which spill into the circulation and drive SIRS.
3. Systemic inflammation causes capillary leak, hypovolaemia, impaired microcirculation and distant organ injury, most commonly acute respiratory distress syndrome (ARDS), acute kidney injury and cardiovascular failure.`,
      subsections: [
        {
          title: `From oedema to necrosis`,
          content: `Microcirculatory failure is central to the progression from interstitial to necrotising pancreatitis. Vasoconstriction, capillary stasis, microthrombosis and increased permeability reduce pancreatic perfusion; this is one rationale for early fluid resuscitation, although overzealous fluid causes harm of its own. Necrosis develops over the first 72–96 hours, which is why CT performed on the first day underestimates it.

Peripancreatic fat necrosis is caused by lipase acting on fat, liberating fatty acids that bind calcium (saponification). This is one mechanism of the hypocalcaemia of severe disease; hypoalbuminaemia and altered parathyroid hormone responses also contribute.`
        },
        {
          title: `Infection of necrosis`,
          content: `Infection of necrotic tissue is the main cause of late death. It usually occurs in the second to fourth weeks and is caused mainly by gut organisms, especially Escherichia coli, Klebsiella, Enterococcus and other Gram-negative bacteria, with fungi in some patients. Bacterial translocation from the colon is the main proposed route, promoted by gut ischaemia, ileus and loss of mucosal barrier function. This is the biological basis for early enteral nutrition, which maintains gut barrier function and is associated with fewer infective complications than parenteral nutrition.`
        },
        {
          title: `Pathophysiology of organ failure`,
          content: `- **Respiratory**: ARDS from pulmonary capillary leak and surfactant damage by phospholipase A2; pleural effusions (often left-sided); basal atelectasis from splinting and abdominal distension.
- **Cardiovascular**: hypovolaemia from third-space loss, vasodilatation from cytokines, and in severe cases myocardial depression.
- **Renal**: prerenal injury from hypovolaemia, acute tubular necrosis, and intra-abdominal hypertension reducing renal perfusion.
- **Metabolic**: hyperglycaemia from islet injury and stress hormones; hypocalcaemia; metabolic acidosis.
- **Haematological**: disseminated intravascular coagulation in fulminant cases.
- **Abdominal**: ileus, ascites and retroperitoneal oedema raising intra-abdominal pressure, sometimes to the level of abdominal compartment syndrome.`
        },
      ],
    },
    {
      title: `Severity: Classification and Prediction`,
      content: `The Revised Atlanta classification defines three grades of severity. The definitions rely on organ failure (scored with the modified Marshall system) and on local or systemic complications. Severity can only be assigned with certainty after 48 hours, because the distinction between transient and persistent organ failure requires time; in the meantime, patients with SIRS or organ failure on admission should be treated as potentially severe.

| Grade | Organ failure | Local or systemic complications | Typical course |
|---|---|---|---|
| Mild | None | None | Resolves within a week; mortality very low |
| Moderately severe | Transient (resolves within 48 hours) | And/or local complications, or exacerbation of comorbidity | Longer stay; may need intervention; mortality low |
| Severe | Persistent (more than 48 hours), single or multiple | Usually present | High mortality, especially with infected necrosis |

A determinant-based classification, published in parallel, adds a fourth grade, **critical** acute pancreatitis, for patients with both persistent organ failure and infected necrosis, who have the highest mortality of all. The candidate should know both systems, but the Revised Atlanta grades are the ones used in most guidelines.`,
      subsections: [
        {
          title: `The modified Marshall scoring system`,
          content: `Organ failure is defined as a score of 2 or more in any one system. Scores can be calculated at the bedside and repeated daily. The cardiovascular score is defined off inotropic support, so a patient who needs vasopressors to maintain the blood pressure already has cardiovascular failure.

| System | Score 0 | Score 1 | Score 2 | Score 3 | Score 4 |
|---|---|---|---|---|---|
| Respiratory (PaO2/FiO2, mmHg) | Above 400 | 301–400 | 201–300 | 101–200 | 101 or less |
| Renal (serum creatinine, µmol/L) | Below 134 | 134–169 | 170–310 | 311–439 | Above 439 |
| Cardiovascular (systolic BP, mmHg) | Above 90 | Below 90, fluid responsive | Below 90, not fluid responsive | Below 90, pH below 7.3 | Below 90, pH below 7.2 |

Where arterial blood gases are unavailable, the FiO2 on supplemental oxygen can be estimated (for example about 25% on 2 litres per minute by nasal cannulae, about 40% on 6–8 litres per minute by face mask) and combined with pulse oximetry, but this is only an approximation. For patients with pre-existing chronic kidney disease, the score refers to deterioration from baseline.`
        },
        {
          title: `Morphological local complications`,
          content: `The Revised Atlanta classification divides collections by their content (fluid only, or necrosis) and their age (before or after four weeks, when a wall has usually formed).

| Collection | Timing | Content | Wall | Arises from |
|---|---|---|---|---|
| Acute peripancreatic fluid collection (APFC) | Within 4 weeks | Fluid only, homogeneous | No defined wall | Interstitial pancreatitis |
| Pancreatic pseudocyst | After 4 weeks | Fluid, no solid debris | Well-defined, enhancing | Interstitial pancreatitis, or duct disruption |
| Acute necrotic collection (ANC) | Within 4 weeks | Fluid and necrotic debris, heterogeneous | No defined wall | Necrotising pancreatitis |
| Walled-off necrosis (WON) | After 4 weeks | Fluid and solid necrotic debris | Well-defined, enhancing | Necrotising pancreatitis |

Any of these may be **sterile or infected**. Most APFCs resolve spontaneously; a "pseudocyst" by definition does not occur in necrotising pancreatitis, and a collection containing solid debris is WON, not a pseudocyst. This distinction matters because draining WON through a small catheter or a simple cystgastrostomy without debris removal is often inadequate.`
        },
        {
          title: `Bedside severity scores and markers`,
          content: `Predicting which patients will develop severe disease allows early transfer to a high-dependency or intensive care unit and closer monitoring. No single score is accurate enough to be relied on alone; all have high negative predictive values but modest positive predictive values. The most useful approach combines clinical assessment, simple laboratory markers and one validated score.

| Score or marker | Components | Threshold for predicted severe disease | Comment |
|---|---|---|---|
| SIRS | Temperature above 38 °C or below 36 °C; heart rate above 90/min; respiratory rate above 20/min or PaCO2 below 4.3 kPa; white cell count above 12 or below 4 × 10⁹/L | Two or more criteria; persistence beyond 48 hours is particularly ominous | Free, bedside, can be repeated daily |
| BISAP | BUN above 25 mg/dL (urea above about 8.9 mmol/L), Impaired mental status, SIRS, Age above 60 years, Pleural effusion | 3 or more points | Simple, usable within 24 hours |
| Glasgow-Imrie (modified) | PaO2 below 8 kPa, age above 55 years, white cells above 15 × 10⁹/L, calcium below 2 mmol/L, urea above 16 mmol/L, LDH above 600 IU/L, albumin below 32 g/L, glucose above 10 mmol/L | 3 or more within 48 hours | Widely used in UK and West African surgical teaching |
| Ranson | Five admission and six 48-hour criteria | 3 or more | Needs 48 hours; separate criteria for gallstone disease |
| APACHE II | Twelve physiological variables, age and chronic health | 8 or more | Complex but usable daily in ICU |
| C-reactive protein | Single marker | Above 150 mg/L at about 48 hours | Cheap; peaks late |
| Haematocrit | Haemoconcentration | Above 44% on admission, or failure to fall at 24 hours | Reflects third-space loss |
| Urea | Hypovolaemia and renal injury | Rising urea in the first 24–48 hours | Predicts mortality |

The mnemonic **PANCREAS** helps with the Glasgow-Imrie criteria: PaO2, Age, Neutrophils (white cells), Calcium, Renal (urea), Enzymes (LDH or AST), Albumin, Sugar.

Ranson criteria remain a favourite of MBBS examiners. The original criteria for non-gallstone pancreatitis are:

| Timing | Criterion | Threshold |
|---|---|---|
| On admission | Age | Above 55 years |
| On admission | White cell count | Above 16 × 10⁹/L |
| On admission | Blood glucose | Above 11 mmol/L (200 mg/dL) |
| On admission | Lactate dehydrogenase | Above 350 IU/L |
| On admission | Aspartate aminotransferase | Above 250 IU/L |
| Within 48 hours | Fall in haematocrit | More than 10 percentage points |
| Within 48 hours | Rise in urea | More than 1.8 mmol/L (BUN more than 5 mg/dL) |
| Within 48 hours | Serum calcium | Below 2 mmol/L (8 mg/dL) |
| Within 48 hours | Arterial PaO2 | Below 8 kPa (60 mmHg) |
| Within 48 hours | Base deficit | More than 4 mmol/L |
| Within 48 hours | Estimated fluid sequestration | More than 6 litres |

A separate, slightly different set exists for gallstone pancreatitis. The main weakness of Ranson, like Glasgow-Imrie, is that the full score is not available until 48 hours, by which time the clinical course is often already clear.`
        },
        {
          title: `Patient factors that increase risk`,
          content: `- Age above 60 years.
- Obesity (body mass index above 30 kg/m²).
- Significant comorbidity, including heart, lung, kidney and liver disease.
- Organ failure or SIRS on admission.
- Pleural effusion or pulmonary infiltrates on the chest radiograph.
- Altered mental state.
- Late presentation, common in our practice, which means the patient may already be in the late phase.

A patient with any of these features should be managed in a monitored bed, even if the initial scores are reassuring.`
        },
        {
          title: `The CT severity index`,
          content: `The Balthazar CT severity index (CTSI) combines the CT grade of inflammation with the extent of necrosis on a 10-point scale.

| Feature | Finding | Points |
|---|---|---|
| CT grade A | Normal pancreas | 0 |
| CT grade B | Focal or diffuse enlargement | 1 |
| CT grade C | Pancreatic abnormality with peripancreatic inflammation | 2 |
| CT grade D | Single fluid collection | 3 |
| CT grade E | Two or more collections, or gas in or next to the pancreas | 4 |
| Necrosis | None | 0 |
| Necrosis | Less than 30% of the gland | 2 |
| Necrosis | 30–50% of the gland | 4 |
| Necrosis | More than 50% of the gland | 6 |

A total of 7–10 indicates severe disease with high morbidity and mortality. A modified CTSI also scores extrapancreatic complications such as pleural effusion, ascites and vascular complications. CT scores are no better than clinical scores at predicting outcome on admission, and they are only meaningful when CT is done at the right time, after 72 hours.`
        },
      ],
    },
    {
      title: `Clinical Features and Differential Diagnosis`,
      content: `The typical patient presents with sudden, severe, constant epigastric pain radiating through to the back, reaching its peak within an hour or so and lasting for days. The patient may sit forward or lie still with the knees drawn up. Nausea and repeated vomiting are almost universal, and vomiting does not relieve the pain. The history may include a recent heavy meal or a bout of drinking, previous biliary colic, previous attacks, a new drug, or a recent ERCP.

On examination the findings range from mild epigastric tenderness to a critically ill patient:

- Tachycardia, tachypnoea, fever (from inflammation, not necessarily infection in the first week) and hypotension.
- Epigastric tenderness and guarding; rigidity is less marked than with a perforated ulcer, and the tenderness may seem out of proportion to the signs, a classic trap.
- Abdominal distension and reduced bowel sounds from ileus.
- Jaundice, suggesting a stone in the common bile duct or cholangitis.
- Grey Turner sign (flank ecchymosis) and Cullen sign (periumbilical ecchymosis), uncommon late signs of retroperitoneal haemorrhage associated with severe disease.
- Signs of hypocalcaemia: Chvostek and Trousseau signs.
- Left pleural effusion, basal crepitations, and in severe cases signs of ARDS.
- Rarely, subcutaneous fat necrosis (tender red nodules on the legs) or Purtscher retinopathy.`,
      subsections: [
        {
          title: `Differential diagnosis`,
          content: `Many surgical emergencies cause epigastric pain and a modest rise in amylase. The most dangerous error is to miss a condition that needs urgent surgery.

| Condition | Distinguishing features | Key test |
|---|---|---|
| Perforated peptic ulcer | Sudden onset, board-like rigidity, ulcer history, NSAID use; amylase may be raised, usually less than three times normal | Erect chest radiograph for free gas; CT |
| Acute cholecystitis and biliary colic | Right upper quadrant pain, Murphy sign; enzymes normal or mildly raised | Ultrasound |
| Acute mesenteric ischaemia | Pain out of proportion to signs, atrial fibrillation, high lactate | CT angiography |
| Ruptured abdominal aortic aneurysm | Elderly, shock, pulsatile mass, back pain | Bedside ultrasound or CT |
| Small bowel obstruction or strangulation | Colicky pain, distension, vomiting, absolute constipation | Plain radiograph; CT |
| Inferior myocardial infarction | Epigastric pain, risk factors | ECG and troponin |
| Ruptured ectopic pregnancy | Woman of reproductive age, shock | Pregnancy test and ultrasound |
| Diabetic ketoacidosis | Abdominal pain, high glucose, ketones; amylase may rise without pancreatitis | Glucose, ketones, gases (note that DKA and pancreatitis may coexist) |
| Lower lobe pneumonia | Cough, fever, chest signs | Chest radiograph |`
        },
      ],
    },
    {
      title: `Investigations and Interpretation`,
      content: `Investigations serve four purposes: to establish the diagnosis, to identify the cause, to assess severity and organ function, and to detect complications.`,
      subsections: [
        {
          title: `Pancreatic enzymes`,
          content: `- **Serum amylase** rises within 6–12 hours of onset and usually returns to normal within 3–5 days. It is cheap and widely available but less specific: it is raised in perforated ulcer, bowel ischaemia and obstruction, ruptured ectopic pregnancy, salivary gland disease, renal failure (reduced clearance), diabetic ketoacidosis and macroamylasaemia.
- **Serum lipase** rises at about the same time but remains elevated for longer, often 8–14 days, and is more specific to the pancreas, so it is the preferred test where available, particularly in late presenters.
- Measuring both adds little to measuring lipase alone.
- **The magnitude of the rise does not correlate with severity**, and daily measurement to "monitor" the disease is pointless.
- Amylase may be normal in hypertriglyceridaemia (lipaemic serum interferes with the assay), in alcohol-associated pancreatitis superimposed on chronic disease, and in late presentation.
- Urinary amylase or urinary trypsinogen-2 dipstick tests exist but are seldom needed.`
        },
        {
          title: `Blood tests for cause, severity and organ function`,
          content: `- Full blood count and haematocrit: haemoconcentration indicates third-space loss; a high white count is part of SIRS.
- Urea, creatinine and electrolytes: for renal failure and for BISAP and Glasgow scoring; serial urea guides resuscitation.
- Liver function tests: ALT above about three times normal suggests gallstones; a rising bilirubin suggests a persistent common bile duct stone or cholangitis.
- Glucose, calcium (corrected for albumin), magnesium and albumin.
- C-reactive protein at baseline and at about 48 hours.
- Lactate dehydrogenase (LDH).
- Arterial blood gas: oxygenation, acid–base status, lactate; required for the respiratory Marshall score.
- Triglycerides: measure early, because levels fall quickly with fasting and may be missed later.
- Coagulation profile in severe disease and before any intervention.
- Blood cultures when infection is suspected, and an HIV test with consent where appropriate.`
        },
        {
          title: `Imaging`,
          content: `- **Abdominal ultrasound** should be done in every patient on admission, primarily to look for gallstones and a dilated common bile duct. It is poor at imaging the pancreas itself in the acute phase because of overlying gas.
- **Erect chest radiograph** to exclude free gas under the diaphragm, and to show effusions or ARDS. A plain abdominal film may show a "sentinel loop" of dilated jejunum or a "colon cut-off" sign, but these are non-specific.
- **Contrast-enhanced CT** is not needed to diagnose acute pancreatitis when the clinical and enzyme criteria are met. Indications are: diagnostic uncertainty; failure to improve or clinical deterioration after 48–72 hours; and assessment of local complications before intervention. The optimal time to assess necrosis is 72–96 hours after onset. A pancreatic protocol with arterial and portal venous phases is best.
- **MRI and MRCP** are better than CT at characterising collections (showing solid debris, which favours WON) and at showing duct disruption and common bile duct stones. MRCP is useful before ERCP when biliary obstruction is suspected but uncertain.
- **Endoscopic ultrasound (EUS)** is the most sensitive test for microlithiasis and small duct stones, and for small tumours in idiopathic disease.
- **Fine-needle aspiration** of necrosis for Gram stain and culture is now rarely needed; infection is usually diagnosed clinically and by gas on CT.`
        },
        {
          title: `Recognising infected necrosis`,
          content: `Infected necrosis should be suspected when, usually after the first 7–10 days, a patient with necrotising pancreatitis shows:

- New or persistent fever, rising white count and CRP, or procalcitonin elevation.
- Clinical deterioration or new organ failure.
- Gas bubbles within a collection on CT (in the absence of a recent intervention or a fistula to the bowel), which is virtually diagnostic.

Other sources of sepsis, such as central line infection, pneumonia, urinary infection and cholangitis, must be excluded, because they are common in critically ill patients and are treated differently.`
        },
      ],
    },
    {
      title: `Initial Management: The First 72 Hours`,
      content: `All patients need admission. Those with SIRS, organ failure, high-risk features or predicted severe disease should be managed in a high-dependency unit or intensive care unit, or at minimum in a monitored bed with frequent observations, an hourly urine output and a clear escalation plan. Early management is largely supportive and has five components: fluid resuscitation, analgesia, oxygen and organ support, nutrition, and treatment of the cause.

A practical admission algorithm:

1. Assess airway, breathing and circulation; give oxygen to maintain saturation above 94%; secure intravenous access.
2. Confirm the diagnosis with the two-of-three criteria and exclude a surgical emergency, especially perforation.
3. Send baseline bloods, arterial gases, triglycerides and blood cultures if febrile; arrange ultrasound within 24 hours.
4. Start goal-directed fluid resuscitation with a balanced crystalloid.
5. Give adequate analgesia and antiemetics.
6. Score severity (SIRS, BISAP or Glasgow-Imrie, modified Marshall) and decide on the level of care.
7. Insert a urinary catheter in sick patients and chart hourly urine output.
8. Allow oral intake as tolerated, or plan early enteral feeding.
9. Look for cholangitis and persistent biliary obstruction, which need urgent ERCP.
10. Reassess clinically and with laboratory markers at 6, 12, 24, 48 and 72 hours.`,
      subsections: [
        {
          title: `Fluid resuscitation`,
          content: `Fluid therapy remains essential, but the view that more fluid is always better has been disproved. The WATERFALL trial (2022) compared aggressive resuscitation (a 20 mL/kg bolus followed by 3 mL/kg/hour) with moderate resuscitation (a 10 mL/kg bolus only in hypovolaemic patients, then 1.5 mL/kg/hour) using lactated Ringer solution. It was stopped early because aggressive resuscitation caused significantly more fluid overload without improving the development of moderately severe or severe pancreatitis.

Current practice, reflected in the 2024 American College of Gastroenterology guideline, is moderate, goal-directed resuscitation:

- Use a balanced crystalloid (lactated Ringer or Hartmann solution). Several trials suggest less SIRS than with normal saline, although the evidence for hard outcomes is limited. Normal saline is acceptable where balanced solutions are unavailable, with attention to chloride and acidosis. Avoid hydroxyethyl starch.
- In hypovolaemic patients, give a bolus of about 10 mL/kg, then about 1.5 mL/kg/hour, and adjust to targets.
- Reassess every few hours, and at least at 12, 24, 48 and 72 hours, against targets: heart rate below 120/min, mean arterial pressure 65–85 mmHg, urine output above 0.5 mL/kg/hour, falling haematocrit and urea, and clinical perfusion.
- Look actively for fluid overload: rising respiratory rate, falling oxygen saturation, crepitations, rising intra-abdominal pressure. Stop or reduce fluids when targets are met.
- Use caution in the elderly and those with cardiac or renal disease; consider early critical care input.

Guidelines differ in the exact rates they recommend; the principle common to all is early, measured, goal-directed fluid with frequent reassessment.`
        },
        {
          title: `Analgesia and symptom control`,
          content: `Pain is severe and must be treated promptly; uncontrolled pain worsens tachycardia, splinting and respiratory compromise. There is no good evidence that opioids worsen pancreatitis by spasm of the sphincter of Oddi.

- Paracetamol 1 g orally or intravenously six-hourly (maximum 4 g per day; reduce in low body weight, liver disease or heavy alcohol use).
- Opioids for moderate to severe pain, for example morphine titrated intravenously in small increments or by patient-controlled analgesia, or pethidine where it is the local practice.
- NSAIDs are effective but should be avoided in acute kidney injury or hypovolaemia.
- Thoracic epidural analgesia is used in some intensive care units for severe pain, but requires expertise and a stable coagulation profile.
- Antiemetics such as metoclopramide or ondansetron; a nasogastric tube only for persistent vomiting or ileus, not routinely.
- Proton pump inhibitors are not a treatment for pancreatitis; use them only for stress ulcer prophylaxis in critically ill patients.`
        },
        {
          title: `Nutrition`,
          content: `The old teaching of "rest the pancreas" with prolonged fasting is wrong. Early feeding maintains gut barrier function and reduces infective complications.

- **Mild pancreatitis**: start oral feeding as soon as the patient is hungry and pain is improving, usually within 24 hours, with a low-fat solid diet. There is no need to wait for the enzymes to normalise or to begin with clear fluids.
- **Severe or predicted severe pancreatitis**: start enteral nutrition early, within about 24–72 hours, if oral intake is not possible. Nasogastric feeding is as safe and effective as nasojejunal feeding in most patients and is easier to establish; nasojejunal feeding is used when there is gastric outlet obstruction or intolerance.
- The PYTHON trial (2014) found that very early nasoenteric feeding (within 24 hours) was not superior to an oral diet started at 72 hours with tube feeding only if oral intake failed, so feeding need not be forced in the first day.
- **Parenteral nutrition** is reserved for patients in whom enteral nutrition is not possible or does not meet requirements after several days, for example because of prolonged ileus or a high-output fistula.
- Glucose must be monitored; hyperglycaemia is common and should be treated with insulin.`
        },
        {
          title: `Antibiotics`,
          content: `**Prophylactic antibiotics are not recommended** in acute pancreatitis of any severity, including necrotising pancreatitis. Meta-analyses and the major guidelines (IAP/APA, ACG, AGA, WSES) agree that they do not reduce mortality or infected necrosis and may promote resistant organisms and fungal infection.

Antibiotics are indicated for:

- Cholangitis.
- Documented extrapancreatic infection: pneumonia, urinary infection, bacteraemia, line infection.
- Suspected or proven infected necrosis.

Fever and a raised white count in the first week are usually due to SIRS. In this situation take cultures and look for a source; do not start antibiotics reflexly. When infected necrosis is suspected, use agents that penetrate necrotic pancreatic tissue: carbapenems (for example meropenem 1 g intravenously eight-hourly), or a fluoroquinolone with metronidazole, guided by local resistance patterns and culture results. Antifungal prophylaxis is not recommended.`
        },
        {
          title: `Treatments that do not work`,
          content: `Many drugs have been tried and found ineffective in randomised trials or meta-analyses, and examiners may ask why they are not used:

- Somatostatin and octreotide.
- Protease inhibitors such as gabexate and aprotinin.
- Glucagon, calcitonin and anticholinergics.
- Routine peritoneal lavage.
- Prophylactic antibiotics and antifungals.
- Routine nasogastric suction in mild disease.

Many novel agents targeting calcium signalling and inflammation are under study, but none is yet established practice.`
        },
      ],
    },
    {
      title: `Gallstone Pancreatitis: ERCP and Cholecystectomy`,
      content: `Gallstone pancreatitis has two specific management questions: does the patient need an ERCP, and when should the gallbladder be removed? Both have been answered by randomised trials.`,
      subsections: [
        {
          title: `Indications for ERCP`,
          content: `- **Acute cholangitis** (fever, jaundice, right upper quadrant pain; positive Tokyo criteria): urgent ERCP with sphincterotomy and stone extraction, ideally within 24 hours, together with antibiotics. This is the one clear indication for early ERCP.
- **Persistent biliary obstruction** without cholangitis (rising bilirubin, dilated duct, stone seen on imaging): ERCP, usually within 72 hours, preferably after confirming the stone by MRCP or EUS if the diagnosis is uncertain.
- **Predicted severe gallstone pancreatitis without cholangitis**: the APEC trial (2020) found that urgent ERCP with sphincterotomy did not reduce major complications or death compared with conservative treatment. These patients should not have routine urgent ERCP.
- **Mild gallstone pancreatitis without obstruction**: no ERCP. If there is uncertainty about a retained stone, MRCP or EUS first avoids unnecessary ERCP and its risks.
- **Patients unfit for cholecystectomy**: endoscopic sphincterotomy reduces the risk of recurrent pancreatitis, although biliary colic and cholecystitis may still occur.`
        },
        {
          title: `Timing of cholecystectomy`,
          content: `The risk of recurrent biliary events while waiting for an interval cholecystectomy is substantial, and recurrent attacks may be more severe than the first.

- **Mild gallstone pancreatitis**: laparoscopic cholecystectomy during the same admission, once the patient is recovering. The PONCHO trial (2015) showed that same-admission cholecystectomy reduced readmissions for recurrent gallstone-related complications compared with interval cholecystectomy, with very low risk of conversion or complications.
- **Severe or necrotising pancreatitis with collections**: delay cholecystectomy until the collections have resolved or for at least about six weeks; operating in the inflamed field carries a high risk of infecting the necrosis and of technical difficulty. When a collection needs intervention, the cholecystectomy may be combined with or follow that intervention.
- **Intraoperative cholangiography or preoperative MRCP** depending on local practice and the probability of duct stones.
- **Elderly or frail patients**: cholecystectomy should still be offered where fit; otherwise endoscopic sphincterotomy.

In Nigerian practice, waiting lists and costs mean that a patient discharged with a plan for an interval operation is at genuine risk of never having it. Whenever safely possible, the cholecystectomy should be done before discharge.`
        },
      ],
    },
    {
      title: `Local Complications and Intervention`,
      content: `Local complications develop in patients with moderately severe and severe disease. The guiding principles of intervention, established by a series of Dutch Pancreatitis Study Group trials and adopted by international guidelines, are:

- **Sterile necrosis rarely needs intervention**, whatever its extent.
- **Infected necrosis is the main indication**, but even then many patients settle with antibiotics alone.
- **Postpone intervention** until the collection is walled off, ideally at least four weeks after onset, unless there is a compelling reason.
- **Step up**: start with drainage (percutaneous or endoscopic) and proceed to necrosectomy only if drainage fails.
- **Prefer minimally invasive techniques** to open necrosectomy.`,
      subsections: [
        {
          title: `Indications for intervention in necrosis`,
          content: `- Suspected or confirmed infected necrosis with clinical deterioration, preferably once walled off.
- Persistent organ failure for several weeks with WON, even without proven infection.
- Gastric outlet, biliary or intestinal obstruction caused by a large WON, usually after four to eight weeks.
- Persistent symptoms such as pain and failure to thrive with WON beyond about eight weeks.
- Disconnected pancreatic duct syndrome with a persistent collection.

Urgent surgical indications that cannot wait include abdominal compartment syndrome refractory to other measures, acute bleeding not controllable by angiography, bowel ischaemia or perforation, and colonic necrosis.`
        },
        {
          title: `The step-up approach`,
          content: `The PANTER trial (2010) randomised patients with infected necrosis to primary open necrosectomy or a step-up approach: percutaneous drainage first, followed if needed by video-assisted retroperitoneal debridement (VARD). The step-up approach reduced the composite of major complications or death, and about a third of patients needed no necrosectomy at all, recovering with drainage alone. New-onset diabetes and incisional hernia were also less frequent.

The TENSION trial (2018) compared an endoscopic step-up approach (EUS-guided transgastric drainage followed by endoscopic necrosectomy if needed) with a surgical step-up approach. Major complications and death did not differ, but the endoscopic approach caused fewer pancreatic fistulas and shorter hospital stay.

The POINTER trial (2021) compared immediate drainage at the diagnosis of infected necrosis with postponed drainage once the collection was walled off, with antibiotics in the meantime. Immediate drainage was not superior, and in the postponed group a proportion of patients never needed any intervention. The message is that antibiotics can bridge most patients to the walled-off stage.

A practical sequence for infected WON:

1. Start antibiotics with good pancreatic penetration and continue supportive care.
2. Wait, if the patient's condition allows, until the collection is encapsulated, usually around four weeks.
3. Drain: endoscopic transluminal drainage (often with a lumen-apposing metal stent) where expertise exists, or percutaneous drainage, ideally by a retroperitoneal route that allows later VARD.
4. Upsize, flush or add drains if the patient fails to improve.
5. Proceed to necrosectomy (endoscopic, VARD, laparoscopic transgastric, or open) only if drainage fails.`
        },
        {
          title: `Necrosectomy techniques`,
          content: `| Technique | Route | Advantages | Limitations |
|---|---|---|---|
| Endoscopic transluminal necrosectomy | Through the stomach or duodenal wall via EUS-guided stent | No external fistula; low rate of pancreatic fistula | Needs expertise and equipment; repeated sessions; bleeding and perforation risk |
| Video-assisted retroperitoneal debridement (VARD) | Small left flank incision along a percutaneous drain tract | Avoids peritoneal contamination | Suitable mainly for left-sided collections |
| Laparoscopic transgastric necrosectomy | Through the posterior stomach wall | Single-stage debridement and internal drainage | Requires advanced laparoscopic skills |
| Open necrosectomy | Laparotomy, entry to lesser sac, blunt debridement, then closed continuous lavage, open packing or planned re-look | Available where minimally invasive options are not; allows treatment of other intra-abdominal catastrophes | Higher rates of organ failure, fistula, hernia and new diabetes |

Principles of open necrosectomy, when it is the only option: delay as long as possible; debride bluntly and gently only what is loose (necrotic tissue separates easily once demarcated, while viable tissue bleeds); avoid formal resection; place large-bore drains for postoperative lavage; consider a feeding jejunostomy; and perform cholecystectomy only if the field allows.`
        },
        {
          title: `Pancreatic pseudocyst`,
          content: `A pseudocyst is a fluid collection with a wall of fibrous or granulation tissue, without epithelial lining, arising after four weeks, usually from a leak from a duct.

- **Most resolve**; asymptomatic pseudocysts do not need intervention, regardless of size. The old rule of draining all cysts larger than 6 cm or older than six weeks is obsolete.
- **Indications for drainage**: pain, gastric outlet or biliary obstruction, infection, rapid enlargement, bleeding or rupture.
- **Options**: endoscopic cystgastrostomy or cystduodenostomy (first-line where available); surgical cystgastrostomy or Roux-en-Y cystjejunostomy, open or laparoscopic; percutaneous drainage, which carries a risk of an external pancreatic fistula if the cyst communicates with the duct.
- Before draining any "pseudocyst", consider whether it could be a cystic neoplasm (for example a mucinous cystic neoplasm or IPMN), especially when there is no clear history of pancreatitis; internal drainage of a cystic tumour is a serious error.
- Exclude a pseudoaneurysm before any drainage procedure in a patient with recent bleeding.`
        },
        {
          title: `Vascular and other local complications`,
          content: `- **Pseudoaneurysm** forms when enzymes erode an artery, most commonly the splenic, then the gastroduodenal and pancreaticoduodenal arteries. It presents with sudden abdominal pain, a falling haemoglobin, bleeding into a collection, haemosuccus pancreaticus (bleeding through the pancreatic duct and papilla) or haematemesis. Treatment of choice is CT angiography and angioembolisation; surgery is for failure or unavailability of embolisation.
- **Splenic vein thrombosis** may cause left-sided (sinistral) portal hypertension with isolated gastric fundal varices. Anticoagulation is debated and not routine for isolated splenic vein thrombosis; splenectomy is curative if the varices bleed.
- **Portal and superior mesenteric vein thrombosis**: anticoagulation is often given when the thrombus is extensive or progressing.
- **Disconnected pancreatic duct syndrome**: necrosis of the neck or body separates a viable tail from the duct, causing recurrent collections or a fistula; long-term transmural stents or distal pancreatectomy may be needed.
- **Colonic ischaemia, necrosis or fistula**, especially of the splenic flexure and transverse colon, may require resection and stoma.
- **Pancreatic fistula** (internal or external), managed with drainage, nutrition, and endoscopic duct stenting where available.`
        },
      ],
    },
    {
      title: `Systemic Complications and Critical Care`,
      content: `Organ failure in the first week is the main cause of early death. Its management is that of any critically ill patient with SIRS, with a few disease-specific features.

| Complication | Recognition | Management |
|---|---|---|
| ARDS and respiratory failure | Tachypnoea, hypoxaemia, bilateral infiltrates | Oxygen, non-invasive or invasive ventilation with lung-protective settings, avoid fluid overload |
| Shock | Hypotension, lactate, poor urine output | Goal-directed fluid, vasopressors (noradrenaline) when fluid-unresponsive |
| Acute kidney injury | Rising creatinine, oliguria | Correct volume, avoid nephrotoxins, renal replacement therapy when indicated |
| Hypocalcaemia | Tetany, Chvostek and Trousseau signs, prolonged QT | Correct magnesium; calcium gluconate 10%, 10 mL intravenously over about 10 minutes for symptomatic hypocalcaemia, then infusion if needed |
| Hyperglycaemia | Capillary glucose | Insulin infusion or sliding scale |
| Abdominal compartment syndrome | Tense abdomen, rising airway pressures, oliguria; intravesical pressure above 20 mmHg with new organ failure | Stepwise decompression (see below) |
| Disseminated intravascular coagulation | Bleeding, low platelets, prolonged clotting | Treat cause; blood products |
| Encephalopathy | Confusion | Exclude hypoxia, sepsis, alcohol withdrawal, Wernicke encephalopathy (give thiamine) |`,
      subsections: [
        {
          title: `Intra-abdominal hypertension`,
          content: `Intra-abdominal pressure should be measured through the bladder catheter (instilling up to 25 mL of saline, transducing at the mid-axillary line at end-expiration with the patient supine) in any patient who is ventilated, oliguric, receiving large volumes of fluid, or has a tense abdomen. Intra-abdominal hypertension is a sustained pressure of 12 mmHg or more; abdominal compartment syndrome is a sustained pressure above 20 mmHg with new organ dysfunction.

Stepwise management:

1. Avoid excessive fluid; consider diuretics or ultrafiltration once resuscitated.
2. Decompress the gut with nasogastric and rectal tubes; give prokinetics.
3. Ensure adequate analgesia and sedation; consider neuromuscular blockade in ventilated patients.
4. Percutaneous catheter drainage of ascites, which often reduces pressure substantially.
5. Decompressive laparotomy (midline or bilateral subcostal) with temporary abdominal closure, leaving the retroperitoneum and lesser sac intact, if medical measures fail.`
        },
        {
          title: `Alcohol withdrawal and other issues`,
          content: `- Patients with alcohol-associated pancreatitis are at risk of alcohol withdrawal between 6 hours and several days after their last drink, and of Wernicke encephalopathy. Give parenteral thiamine before glucose, and use a benzodiazepine-based withdrawal protocol.
- Venous thromboembolism prophylaxis with low-molecular-weight heparin is indicated in immobile patients, provided there is no active bleeding.
- Stress ulcer prophylaxis in ventilated or coagulopathic patients.
- Early physiotherapy and mobilisation.
- Psychological support and family communication during a long admission.`
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles of diagnosis and management are the same in all groups, but the causes, the risks and some details of treatment differ.`,
      subsections: [
        {
          title: `Children`,
          content: `Acute pancreatitis is less common in children than adults but is increasingly diagnosed. The same two-of-three criteria apply, using the paediatric definitions of the INSPPIRE consortium.

- Causes differ: biliary disease (including stones in children with haemolytic disease such as sickle cell anaemia, a highly relevant group in Nigeria), drugs (valproate, L-asparaginase, azathioprine), systemic illness and sepsis, trauma, anatomical anomalies (choledochal cyst, pancreas divisum, anomalous pancreaticobiliary junction), infection (mumps, other viruses, Ascaris), metabolic causes and genetic mutations (PRSS1, SPINK1, CFTR).
- **Blunt trauma**: handlebar injuries, falls and non-accidental injury compress the neck of the pancreas against the vertebral column, which is the commonest site of duct transection. MRCP or ERCP assesses duct integrity.
- History of pain may be vague in young children; irritability and vomiting may dominate.
- Fluids and nutrition follow weight-based paediatric protocols, with early enteral feeding.
- Recurrent attacks in a child warrant genetic and anatomical investigation.`
        },
        {
          title: `The elderly`,
          content: `- Higher mortality, because of comorbidity and lower physiological reserve; age is a component of BISAP, Glasgow and Ranson scores.
- Pain and fever may be less prominent; confusion may be the presenting feature.
- Gallstones are the commonest cause; drugs are frequent contributors because of polypharmacy.
- A first unexplained attack after about 40 years requires imaging for a pancreatic or ampullary tumour or IPMN.
- Fluid resuscitation must be carefully balanced against cardiac and renal limitations.
- Cholecystectomy should still be offered to fit elderly patients; in the frail, endoscopic sphincterotomy is an alternative.`
        },
        {
          title: `Pregnancy`,
          content: `- Uncommon, and most frequent in the third trimester and the early postpartum period.
- Gallstones are the commonest cause, promoted by oestrogen-induced bile supersaturation and progesterone-induced gallbladder stasis. Hypertriglyceridaemia, which is physiological in late pregnancy, is the second important cause and can be severe in women with familial lipid disorders. Hyperparathyroidism and acute fatty liver of pregnancy are rare causes.
- Diagnosis uses the same criteria; ultrasound and MRI without gadolinium are safe; CT is avoided unless essential.
- Management is supportive, with obstetric involvement and fetal monitoring.
- **Laparoscopic cholecystectomy** is safest in the second trimester but can be performed in any trimester when indicated; the risk of recurrent biliary events if surgery is deferred is significant.
- ERCP for cholangitis or persistent obstruction can be performed with fetal shielding and minimal fluoroscopy.
- Hypertriglyceridaemia-induced pancreatitis may require insulin, dietary fat restriction, omega-3 fatty acids and, rarely, plasmapheresis, and delivery may be considered near term.`
        },
        {
          title: `Hypertriglyceridaemia and post-ERCP pancreatitis`,
          content: `**Hypertriglyceridaemia-induced pancreatitis** usually occurs with triglycerides above 11.3 mmol/L (1,000 mg/dL), often in poorly controlled diabetes, obesity, alcohol excess, pregnancy, or with drugs such as oestrogens, tamoxifen, isotretinoin, propofol and some antiretroviral agents. The serum may be milky and the amylase falsely normal. Management includes standard supportive care plus measures to lower triglycerides: fasting for a short period, intravenous insulin infusion with dextrose to prevent hypoglycaemia (insulin activates lipoprotein lipase), and plasmapheresis in selected patients where available, although its benefit over medical therapy is not proven. Long-term control with diet, fibrates, glycaemic control and alcohol abstinence prevents recurrence.

**Post-ERCP pancreatitis** is defined as new or worsened abdominal pain with amylase or lipase at least three times normal after ERCP, requiring admission. Risk factors include young age, female sex, previous post-ERCP pancreatitis, suspected sphincter of Oddi dysfunction, difficult cannulation and pancreatic duct injection. Prevention includes:

- Performing ERCP only when there is a clear therapeutic indication.
- Rectal indomethacin or diclofenac 100 mg immediately before or after the procedure in patients without contraindications, supported by randomised trials and guidelines.
- Periprocedural intravenous hydration with lactated Ringer solution in suitable patients; the benefit of aggressive rates over standard hydration is uncertain when a rectal NSAID is also given (FLUYT trial, 2022), so guidelines differ on the volume.
- Prophylactic pancreatic duct stenting in high-risk patients.
- Guidewire cannulation techniques.`
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of what improves outcome in acute pancreatitis is cheap. The step-up approach was developed in units with endoscopic ultrasound and interventional radiology, but its principles (support, wait, drain, then debride) can be applied in any hospital that has a surgeon, an ultrasound machine and a nursing team that can keep a fluid chart.`,
      subsections: [
        {
          title: `Diagnosis and monitoring with limited tests`,
          content: `- If lipase is unavailable, serum amylase is acceptable when interpreted with care; remember that perforated ulcer and other emergencies can raise it.
- A good erect chest radiograph and bedside ultrasound will exclude most alternative surgical diagnoses and identify gallstones, a dilated duct, ascites and pleural effusions.
- Severity can be estimated without arterial gases: SIRS criteria, BISAP (using urea), haematocrit, pulse oximetry with estimated FiO2, urine output and creatinine.
- The most useful monitor is the bedside: pulse, blood pressure, respiratory rate, oxygen saturation, mental state and hourly urine output through a catheter, charted and acted upon.
- CT should be reserved for diagnostic doubt, deterioration and planning intervention, not used routinely on admission.`
        },
        {
          title: `When pancreatitis is found at laparotomy`,
          content: `A patient explored for presumed peritonitis may be found to have acute pancreatitis: bile-stained or blood-stained ascites, fat necrosis ("candle-wax" spots) on the omentum and mesentery, and an oedematous gland. The correct actions are:

- Confirm the diagnosis and exclude another cause such as a perforated ulcer or bowel ischaemia.
- **Do not debride or resect the pancreas** in the early phase; early necrosectomy increases mortality.
- Aspirate and wash out the ascitic fluid; consider placing drains near the lesser sac.
- Consider a feeding jejunostomy in a patient expected to have a prolonged illness.
- Do not perform cholecystectomy in a severely inflamed field; a cholecystostomy is an option if there is gallbladder empyema or cholangitis and ERCP is not available.
- Close the abdomen, or leave it open with a temporary closure if the pressure is high, and continue full supportive care.`
        },
        {
          title: `Adapting the step-up approach`,
          content: `- Antibiotics with good penetration, such as ciprofloxacin with metronidazole when carbapenems are unaffordable, can bridge a patient with suspected infected necrosis to the walled-off stage.
- Ultrasound-guided or CT-guided percutaneous drainage can be done by a trained surgeon or radiologist, preferably by a retroperitoneal route; large-bore catheters, regular flushing and upsizing improve results.
- Where endoscopic and minimally invasive options are unavailable, a delayed open necrosectomy with closed postoperative lavage, performed after four weeks, has far better results than early surgery.
- Same-admission cholecystectomy for mild gallstone pancreatitis prevents readmission of patients who may not return.
- Referral to a centre with endoscopic, radiological and critical care expertise should be considered early for patients with persistent organ failure or complex collections, before they deteriorate further.`
        },
      ],
    },
    {
      title: `Prognosis and Follow-up`,
      content: `Most patients with mild acute pancreatitis recover fully within a week. The prognosis is determined mainly by persistent organ failure and by infected necrosis. Mortality follows a bimodal pattern: early deaths from multiple organ failure in the first one to two weeks, and late deaths from infected necrosis, sepsis and their complications. The number of failing organs and the duration of failure correlate with mortality.

Long-term consequences are often overlooked:

- **Recurrent acute pancreatitis**, especially if the cause is not removed: gallstones without cholecystectomy, continued drinking, uncontrolled triglycerides.
- **Progression to chronic pancreatitis**, especially with alcohol, smoking and recurrent attacks.
- **Diabetes mellitus** (type 3c, pancreatogenic) and prediabetes, which develop in a substantial proportion of patients after an attack, especially after necrotising disease. Screening with fasting glucose or HbA1c after recovery and periodically thereafter is recommended.
- **Exocrine insufficiency**, with steatorrhoea and weight loss, especially after extensive necrosis; treated with pancreatic enzyme replacement.
- **Reduced quality of life**, chronic pain and psychological effects after prolonged critical illness.`,
      subsections: [
        {
          title: `Discharge checklist`,
          content: `- The cause has been identified and treated, or a plan made: cholecystectomy done or scheduled, alcohol counselling, triglyceride control, drug withdrawn.
- The patient is eating, pain-free on oral analgesia and mobile.
- Follow-up imaging is arranged for any collection.
- Glucose follow-up is arranged.
- Idiopathic cases are booked for repeat ultrasound and, in older patients, cross-sectional imaging or EUS.
- The patient and family understand the warning signs of recurrence and complications.`
        },
      ],
    },
  ],

  keyPoints: [
    `Diagnosis requires two of three: typical pain, lipase or amylase at least three times normal, and characteristic imaging; imaging is not needed when the first two are present.`,
    `Gallstones and alcohol cause most cases; hypertriglyceridaemia, drugs, ERCP, hypercalcaemia, trauma, infection and tumours must be sought, and "idiopathic" is a diagnosis of exclusion.`,
    `The magnitude of the amylase or lipase rise does not reflect severity; lipase stays elevated longer and is more specific.`,
    `The Revised Atlanta classification grades severity as mild, moderately severe or severe; persistent organ failure beyond 48 hours defines severe disease.`,
    `Organ failure is a modified Marshall score of 2 or more in the respiratory, renal or cardiovascular system.`,
    `Collections are named by content and age: APFC and pseudocyst (fluid only), ANC and WON (necrosis), with four weeks as the dividing line.`,
    `Fluid resuscitation should be moderate and goal-directed with a balanced crystalloid; the WATERFALL trial showed that aggressive fluid causes overload without benefit.`,
    `Feed early: oral diet as tolerated in mild disease and enteral (nasogastric is acceptable) in severe disease; parenteral nutrition only when enteral feeding fails.`,
    `Prophylactic antibiotics are not indicated; give antibiotics for cholangitis, extrapancreatic infection or suspected infected necrosis.`,
    `Urgent ERCP is indicated for cholangitis, not for predicted severe gallstone pancreatitis without cholangitis (APEC trial).`,
    `Mild gallstone pancreatitis needs cholecystectomy during the same admission (PONCHO trial); delay it in severe disease with collections.`,
    `For infected necrosis, postpone intervention until walled off and step up from drainage to minimally invasive necrosectomy (PANTER, TENSION, POINTER).`,
    `Sterile necrosis and asymptomatic pseudocysts rarely need intervention, whatever their size.`,
    `Bleeding into a collection or sudden haemoglobin fall suggests pseudoaneurysm; CT angiography and embolisation are first-line.`,
  ],

  examTips: [
    `Use the exact Revised Atlanta terms in written and viva answers; examiners penalise "phlegmon" and "pancreatic abscess".`,
    `When asked how to assess severity, give the Revised Atlanta grade definitions first, then name one bedside score (Glasgow-Imrie or BISAP) with its components and threshold.`,
    `Always quote the supporting trial for a management decision: WATERFALL for fluids, PYTHON for feeding, APEC for ERCP, PONCHO for cholecystectomy timing, PANTER, TENSION and POINTER for necrosis.`,
    `In the clinical examination or long case, state the cause, the severity grade, the phase of the disease and the presence of local complications in your summary.`,
    `Be ready to explain why a CT on the first day is unhelpful: necrosis takes 72–96 hours to declare itself and early CT does not change management.`,
    `For the differential diagnosis, emphasise the need to exclude a perforated peptic ulcer with an erect chest radiograph before attributing a raised amylase to pancreatitis.`,
    `In Part II vivas, expect to be asked how you would manage the disease in a hospital without CT, ICU or endoscopic ultrasound; answer with bedside monitoring and the principles of delay and step-up.`,
  ],

  clinicalPearls: [
    `Tenderness may be modest despite a very sick patient; tachycardia, tachypnoea and a falling urine output are better guides to severity than the abdomen.`,
    `A raised ALT above about three times normal in the first 48 hours is a strong pointer to gallstones, even when the first ultrasound is negative.`,
    `Measure triglycerides on admission: they fall quickly with fasting and the cause will otherwise be missed.`,
    `Fever in the first week is usually SIRS, not infection; take cultures and look for a source before reaching for antibiotics.`,
    `A rising urea and a haematocrit that fails to fall at 24 hours are cheap markers of inadequate resuscitation or evolving severe disease.`,
    `Gas in a necrotic collection, without previous intervention, means infected necrosis until proven otherwise.`,
    `Before draining a "pseudocyst", ask whether there was ever an attack of pancreatitis; a cyst without that history may be a cystic neoplasm.`,
    `In a patient with sickle cell anaemia and pancreatitis, think of pigment gallstones and plan a cholecystectomy.`,
    `If found at laparotomy, wash out and close; the early inflamed pancreas must not be debrided.`,
  ],

  commonMistakes: [
    `Requesting a CT scan on admission to "confirm" pancreatitis when clinical and enzyme criteria are already met, or to grade severity before 72 hours.`,
    `Giving prophylactic antibiotics, especially carbapenems, to every patient with severe or necrotising pancreatitis.`,
    `Keeping the patient nil by mouth for days "to rest the pancreas", or starting parenteral nutrition when the gut works.`,
    `Pouring in large volumes of fluid without targets or reassessment, leading to pulmonary oedema and abdominal compartment syndrome.`,
    `Sending every patient with gallstone pancreatitis for urgent ERCP, rather than reserving it for cholangitis and persistent obstruction.`,
    `Discharging a patient with mild gallstone pancreatitis to wait for an interval cholecystectomy, only for them to return with a more severe attack.`,
    `Operating early on sterile necrosis, or performing early open necrosectomy for infected necrosis before the collection has walled off.`,
    `Using serial amylase levels to judge severity or progress.`,
    `Labelling an attack "idiopathic" or "alcoholic" without excluding gallstones, hypertriglyceridaemia, hypercalcaemia, drugs and, in older patients, a tumour.`,
  ],

  references: [
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `Working Group IAP/APA Acute Pancreatitis Guidelines. IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1–e15.`,
    `Tenner S, Vege SS, Sheth SG, et al. American College of Gastroenterology Guidelines: Management of Acute Pancreatitis. American Journal of Gastroenterology. 2024;119(3):419–437.`,
    `Crockett SD, Wani S, Gardner TB, et al. American Gastroenterological Association Institute Guideline on Initial Management of Acute Pancreatitis. Gastroenterology. 2018;154(4):1096–1101.`,
    `Leppäniemi A, Tolonen M, Tarasconi A, et al. 2019 WSES guidelines for the management of severe acute pancreatitis. World Journal of Emergency Surgery. 2019;14:27.`,
    `de-Madaria E, Buxbaum JL, Maisonneuve P, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis (WATERFALL). New England Journal of Medicine. 2022;387(11):989–1000.`,
    `van Santvoort HC, Besselink MG, Bakker OJ, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis (PANTER). New England Journal of Medicine. 2010;362(16):1491–1502.`,
    `van Brunschot S, van Grinsven J, van Santvoort HC, et al. Endoscopic or surgical step-up approach for infected necrotising pancreatitis: a multicentre randomised trial (TENSION). Lancet. 2018;391(10115):51–58.`,
    `Boxhoorn L, van Dijk SM, van Grinsven J, et al. Immediate versus postponed intervention for infected necrotizing pancreatitis (POINTER). New England Journal of Medicine. 2021;385(15):1372–1381.`,
    `da Costa DW, Bouwense SA, Schepers NJ, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.`,
    `Schepers NJ, Hallensleben NDL, Besselink MG, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC). Lancet. 2020;396(10245):167–176.`,
    `Bakker OJ, van Brunschot S, van Santvoort HC, et al. Early versus on-demand nasoenteric tube feeding in acute pancreatitis (PYTHON). New England Journal of Medicine. 2014;371(21):1983–1993.`,
    `Elmunzer BJ, Scheiman JM, Lehman GA, et al. A randomized trial of rectal indomethacin to prevent post-ERCP pancreatitis. New England Journal of Medicine. 2012;366(15):1414–1422.`,
    `Yadav D, Lowenfels AB. The epidemiology of pancreatitis and pancreatic cancer. Gastroenterology. 2013;144(6):1252–1261.`,
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapter on the pancreas.`,
    `Dellinger EP, Forsmark CE, Layer P, et al. Determinant-based classification of acute pancreatitis severity: an international multidisciplinary consultation. Annals of Surgery. 2012;256(6):875–880.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery. 21st edition. Philadelphia: Elsevier; 2022. Chapter on the exocrine pancreas.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman presents with eight hours of severe epigastric pain radiating to the back and repeated vomiting. She is tender in the epigastrium without rigidity. Serum lipase is five times the upper limit of normal. Erect chest radiograph shows no free gas. Which statement about further imaging is most appropriate?`,
      options: [
        `Urgent contrast-enhanced CT is required to confirm the diagnosis`,
        `MRCP should be performed within 24 hours to confirm the diagnosis`,
        `The diagnosis is established; abdominal ultrasound is needed to look for gallstones`,
        `Diagnostic laparoscopy is required because lipase is not specific`,
        `Serum amylase must also be raised before the diagnosis can be made`,
      ],
      correctAnswer: 2,
      explanation: `Typical pain plus lipase at least three times normal satisfies two of the three Revised Atlanta criteria, so the diagnosis is established without cross-sectional imaging. Ultrasound is still needed in every patient to look for gallstones, because the cause determines management. Early CT adds nothing here and underestimates necrosis. MRCP is for suspected duct stones, not for diagnosis. Laparoscopy is unnecessary. Measuring amylase in addition to lipase adds little, and lipase is the more specific test.`,
    },
    {
      id: 'q2',
      question: `A 52-year-old man with alcohol-associated pancreatitis becomes hypotensive on admission, with a systolic pressure of 80 mmHg that does not respond to fluids, requiring noradrenaline. The hypotension resolves after 36 hours. CT on the fifth day shows an oedematous gland with homogeneous enhancement and no collections. He has no comorbidity. How should this attack be graded under the Revised Atlanta classification?`,
      options: [
        `Moderately severe acute pancreatitis`,
        `Mild acute pancreatitis`,
        `Severe acute pancreatitis`,
        `Critical acute pancreatitis`,
        `It cannot be graded without a CT severity index`,
      ],
      correctAnswer: 0,
      explanation: `He had cardiovascular organ failure (modified Marshall score of 2 or more) that resolved within 48 hours, which is transient organ failure. Transient organ failure, with or without local complications, defines moderately severe pancreatitis. Mild disease requires no organ failure at all. Severe disease requires organ failure persisting beyond 48 hours. "Critical" belongs to the determinant-based classification and requires persistent organ failure plus infected necrosis. CT morphology is not required to grade severity.`,
    },
    {
      id: 'q3',
      question: `A 70 kg man with acute pancreatitis has a heart rate of 112/min, blood pressure 105/70 mmHg, dry mucous membranes and a haematocrit of 47%. He has no cardiac or renal disease. Which initial fluid strategy is best supported by current evidence?`,
      options: [
        `A 20 mL/kg bolus of lactated Ringer solution, then 3 mL/kg/hour for 48 hours regardless of response`,
        `Hydroxyethyl starch 500 mL to expand the plasma volume rapidly`,
        `0.45% saline at 250 mL/hour to avoid sodium overload`,
        `Fluid restriction to 1.5 litres per day to prevent pancreatic oedema`,
        `A 10 mL/kg bolus of lactated Ringer solution, then about 1.5 mL/kg/hour adjusted to frequent reassessment`,
      ],
      correctAnswer: 4,
      explanation: `The WATERFALL trial showed that moderate, goal-directed resuscitation with lactated Ringer solution (a 10 mL/kg bolus if hypovolaemic, then about 1.5 mL/kg/hour) was as effective as aggressive resuscitation and caused less fluid overload. The aggressive fixed regimen (option A) is the one that caused harm. Starches increase kidney injury and are avoided. Hypotonic saline is inappropriate for resuscitation. Fluid restriction in a hypovolaemic patient worsens hypoperfusion and organ failure.`,
    },
    {
      id: 'q4',
      question: `On the third day of admission, a 38-year-old woman with necrotising pancreatitis has a temperature of 38.4 °C, heart rate 108/min and white count 16 × 10⁹/L. She is otherwise stable. CT shows 40% parenchymal necrosis without gas. What is the most appropriate management?`,
      options: [
        `Start meropenem to prevent infection of the necrosis`,
        `Take blood and urine cultures, look for an extrapancreatic source and withhold empirical antibiotics if none is found`,
        `Perform CT-guided fine-needle aspiration of the necrosis`,
        `Insert a percutaneous drain into the necrotic area`,
        `Arrange laparotomy and necrosectomy`,
      ],
      correctAnswer: 1,
      explanation: `Fever and leucocytosis in the first week are usually due to SIRS, not infection, and infected necrosis typically develops after 7–10 days. Prophylactic antibiotics do not reduce mortality or infected necrosis and are not recommended. Cultures and a search for extrapancreatic infection are appropriate. Fine-needle aspiration is rarely needed and not on day three. Drainage and necrosectomy are not indicated for sterile, non-encapsulated necrosis, and early surgery increases mortality.`,
    },
    {
      id: 'q5',
      question: `A 55-year-old man with predicted severe pancreatitis is on the second day of admission. His pain is controlled with opioids, he has mild ileus but is passing flatus, and he cannot eat enough. Which nutritional plan is most appropriate?`,
      options: [
        `Keep him nil by mouth until the serum lipase is normal`,
        `Start total parenteral nutrition through a central line`,
        `Feed only through an endoscopically placed nasojejunal tube, because gastric feeding is unsafe`,
        `Start enteral nutrition through a nasogastric tube and advance as tolerated`,
        `Delay any feeding until the pain has completely resolved`,
      ],
      correctAnswer: 3,
      explanation: `Early enteral nutrition, within about 24–72 hours, maintains gut barrier function and reduces infective complications compared with parenteral nutrition. Nasogastric feeding is as safe and effective as nasojejunal feeding in most patients and is easier to establish; nasojejunal feeding is for those who fail gastric feeding. Waiting for lipase to normalise or for pain to resolve has no basis. Parenteral nutrition is reserved for patients in whom enteral feeding is not possible or insufficient.`,
    },
    {
      id: 'q6',
      question: `A 62-year-old woman with gallstone pancreatitis develops rigors, a temperature of 39.2 °C, jaundice with a rising bilirubin and hypotension on the second day. Ultrasound shows a dilated common bile duct. What is the most appropriate next step, in addition to antibiotics and resuscitation?`,
      options: [
        `ERCP with sphincterotomy and stone extraction within 24 hours`,
        `Laparoscopic cholecystectomy with bile duct exploration within 24 hours`,
        `MRCP before deciding whether ERCP is needed`,
        `Conservative management and ERCP after 6 weeks`,
        `Percutaneous drainage of the peripancreatic fluid`,
      ],
      correctAnswer: 0,
      explanation: `She has acute cholangitis complicating gallstone pancreatitis, the one clear indication for urgent ERCP, ideally within 24 hours, together with antibiotics. Surgery on an unstable septic patient with pancreatitis is hazardous and is not first-line biliary drainage. MRCP delays decompression when the clinical picture is already clear. Waiting six weeks risks death from biliary sepsis. Peripancreatic fluid is not the source of her sepsis and drainage is not indicated.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old woman has mild gallstone pancreatitis. By the third day her pain has resolved, she is eating and her liver tests are normalising. Ultrasound shows multiple small gallbladder stones and a normal-calibre duct. When should cholecystectomy be performed?`,
      options: [
        `After six to eight weeks, to allow inflammation to settle`,
        `Only if she has a second attack`,
        `During the same admission, once she is recovering`,
        `After an ERCP and sphincterotomy have been performed`,
        `Not at all, because the stones have probably passed`,
      ],
      correctAnswer: 2,
      explanation: `The PONCHO trial showed that same-admission laparoscopic cholecystectomy for mild gallstone pancreatitis reduces readmission for recurrent gallstone-related complications compared with interval surgery, without increasing operative difficulty. Waiting six weeks or for a second attack exposes her to recurrent, possibly more severe, pancreatitis. Routine ERCP is not needed when there is no evidence of duct stones. The remaining gallbladder stones will continue to cause attacks, so cholecystectomy is required.`,
    },
    {
      id: 'q8',
      question: `A 58-year-old man has gallstone pancreatitis with a Glasgow-Imrie score of 4 at 48 hours. He is afebrile, the bilirubin is 38 µmol/L and stable, and the common bile duct measures 6 mm. There are no features of cholangitis. Which management is supported by the best evidence?`,
      options: [
        `Urgent ERCP with sphincterotomy within 24 hours`,
        `Early laparoscopic cholecystectomy within 72 hours`,
        `Percutaneous transhepatic biliary drainage`,
        `Prophylactic carbapenem and ERCP within 72 hours`,
        `Conservative treatment with close monitoring, reserving ERCP for cholangitis or persistent obstruction`,
      ],
      correctAnswer: 4,
      explanation: `The APEC trial found that urgent ERCP with sphincterotomy in predicted severe gallstone pancreatitis without cholangitis did not reduce major complications or death compared with conservative treatment. ERCP should be reserved for cholangitis or persistent biliary obstruction. Early cholecystectomy in predicted severe disease risks infecting necrosis and is technically hazardous. Percutaneous biliary drainage is not indicated. Prophylactic antibiotics are not recommended, and adding them does not justify a routine ERCP.`,
    },
    {
      id: 'q9',
      question: `Four and a half weeks after the onset of necrotising pancreatitis, a 47-year-old man develops fever, rising CRP and new renal impairment despite two weeks of meropenem. CT shows a 12 cm encapsulated collection with solid debris and gas bubbles in the lesser sac. What is the most appropriate next step?`,
      options: [
        `Immediate open necrosectomy`,
        `Percutaneous or endoscopic transluminal drainage, proceeding to necrosectomy only if this fails`,
        `Change to a different antibiotic and repeat CT in two weeks`,
        `Distal pancreatectomy and splenectomy`,
        `Laparoscopic cholecystectomy to remove the source of infection`,
      ],
      correctAnswer: 1,
      explanation: `He has infected walled-off necrosis with clinical deterioration despite antibiotics, so intervention is indicated. The PANTER and TENSION trials support a step-up approach: drainage first (percutaneous or endoscopic), then minimally invasive necrosectomy if he does not improve; many patients need drainage alone. Primary open necrosectomy carries more major complications. Simply changing antibiotics delays source control in a deteriorating patient. Formal resection is not appropriate, and cholecystectomy does not treat infected necrosis.`,
    },
    {
      id: 'q10',
      question: `On the twelfth day of severe necrotising pancreatitis, a 50-year-old woman develops fever and a rising procalcitonin. CT shows a heterogeneous necrotic collection without a defined wall and a few gas bubbles. She is haemodynamically stable on the ward with no new organ failure. What is the best management?`,
      options: [
        `Immediate percutaneous drainage of the collection`,
        `Urgent open necrosectomy`,
        `Endoscopic transgastric necrosectomy the next day`,
        `Antibiotics with good pancreatic penetration, postponing intervention until the collection is walled off`,
        `No antibiotics, because the gas is probably from a recent procedure`,
      ],
      correctAnswer: 3,
      explanation: `Gas in a necrotic collection without prior intervention indicates infected necrosis. In a stable patient, the POINTER trial showed that immediate drainage was not superior to antibiotics with drainage postponed until walling off, and some postponed patients never needed intervention. Early necrosectomy, open or endoscopic, through an unencapsulated collection carries a high risk of bleeding and organ failure. There has been no procedure to explain the gas, so withholding antibiotics is wrong.`,
    },
    {
      id: 'q11',
      question: `A 40-year-old man recovered from interstitial oedematous pancreatitis two months ago. He is now asymptomatic and eating normally. Follow-up ultrasound and CT show a 7 cm thin-walled, homogeneous fluid collection near the pancreatic body, with no solid debris. What is the most appropriate management?`,
      options: [
        `Endoscopic cystgastrostomy because the cyst exceeds 6 cm`,
        `Observation with interval imaging and drainage only if symptoms or complications develop`,
        `Percutaneous aspiration to confirm the diagnosis`,
        `Surgical cystjejunostomy because the cyst is older than six weeks`,
        `Distal pancreatectomy to prevent malignant change`,
      ],
      correctAnswer: 1,
      explanation: `This is a pancreatic pseudocyst: a homogeneous encapsulated fluid collection beyond four weeks after interstitial pancreatitis. Asymptomatic pseudocysts do not need intervention regardless of size; the old "6 cm and six weeks" rule is obsolete. Drainage is indicated for pain, obstruction, infection, bleeding or enlargement. Aspiration risks infection and usually recurs. Resection is not indicated, because a pseudocyst is not premalignant, though a cystic neoplasm should be considered if the history is doubtful.`,
    },
    {
      id: 'q12',
      question: `Five weeks after severe pancreatitis, a 44-year-old man with a known peripancreatic collection suddenly develops severe abdominal pain, haematemesis and a fall in haemoglobin from 11 to 7 g/dL. His blood pressure is 95/60 mmHg after two units of blood. What is the most appropriate next step?`,
      options: [
        `Urgent endoscopic cystgastrostomy to decompress the collection`,
        `Emergency laparotomy and packing of the lesser sac`,
        `Proton pump inhibitor infusion and repeat endoscopy in 24 hours`,
        `Start anticoagulation for presumed splenic vein thrombosis`,
        `CT angiography followed by angioembolisation`,
      ],
      correctAnswer: 4,
      explanation: `Sudden bleeding into a collection or into the gut in a patient with pancreatitis suggests a ruptured pseudoaneurysm, most often of the splenic artery. CT angiography locates it, and angioembolisation is the treatment of choice, with surgery reserved for failure or unavailability. Draining the collection endoscopically could provoke torrential bleeding. Laparotomy in this field is hazardous and less effective as first-line. A proton pump inhibitor does not treat arterial bleeding, and anticoagulation would be dangerous.`,
    },
    {
      id: 'q13',
      question: `A ventilated 48-year-old woman with severe pancreatitis has received 12 litres of fluid in 48 hours. Her abdomen is tense, urine output has fallen to 10 mL/hour despite an adequate blood pressure, and peak airway pressures are rising. Which investigation is the most appropriate next step?`,
      options: [
        `Measurement of intravesical (bladder) pressure`,
        `Contrast-enhanced CT of the abdomen`,
        `Renal ultrasound for obstruction`,
        `Echocardiography`,
        `Diagnostic peritoneal lavage`,
      ],
      correctAnswer: 0,
      explanation: `Large-volume resuscitation, a tense abdomen, oliguria and rising airway pressures suggest abdominal compartment syndrome. Intravesical pressure measurement through the urinary catheter is the standard, simple bedside test: a sustained pressure above 20 mmHg with new organ dysfunction confirms it and triggers stepwise decompression. CT is not needed to make the diagnosis and moving her is risky. Renal ultrasound and echocardiography do not address the likeliest cause. Peritoneal lavage has no role.`,
    },
    {
      id: 'q14',
      question: `A 39-year-old man with poorly controlled type 2 diabetes presents with acute pancreatitis. His serum is visibly milky, amylase is normal, lipase is four times normal, and triglycerides are 28 mmol/L. Glucose is 18 mmol/L. Ultrasound shows no gallstones. Besides standard supportive care, which treatment is most appropriate?`,
      options: [
        `Urgent ERCP with sphincterotomy`,
        `Oral atorvastatin started immediately`,
        `Intravenous octreotide infusion`,
        `Intravenous insulin infusion with dextrose as needed to lower triglycerides and glucose`,
        `Prophylactic imipenem`,
      ],
      correctAnswer: 3,
      explanation: `This is hypertriglyceridaemia-induced pancreatitis; lipaemic serum explains the normal amylase. Intravenous insulin activates lipoprotein lipase, lowering triglycerides, and controls the hyperglycaemia; dextrose prevents hypoglycaemia if glucose falls. Plasmapheresis is used in selected patients where available. ERCP has no role without biliary obstruction. Statins mainly lower cholesterol and act too slowly. Octreotide has no proven benefit in pancreatitis, and prophylactic antibiotics are not recommended.`,
    },
    {
      id: 'q15',
      question: `A 28-year-old woman at 18 weeks of gestation recovers from mild gallstone pancreatitis after four days. Ultrasound shows multiple gallbladder stones and a normal duct. The fetus is well. What is the most appropriate plan?`,
      options: [
        `Defer cholecystectomy until six weeks after delivery`,
        `ERCP with sphincterotomy as definitive treatment for the pregnancy`,
        `Laparoscopic cholecystectomy during the second trimester, before discharge if possible`,
        `Ursodeoxycholic acid until delivery, then reassess`,
        `Termination of pregnancy to allow safe cholecystectomy`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent biliary events, including recurrent pancreatitis, are common if cholecystectomy is deferred until after delivery, and they threaten both mother and fetus. Laparoscopic cholecystectomy is safest in the second trimester, which she is in. ERCP without duct stones exposes her to radiation and post-ERCP pancreatitis without removing the source. Ursodeoxycholic acid does not prevent attacks reliably. Termination is never indicated for this condition.`,
    },
    {
      id: 'q16',
      question: `An 8-year-old boy fell onto the handlebar of his bicycle two days ago and now has epigastric pain, vomiting and a lipase eight times normal. CT shows a peripancreatic fluid collection and possible disruption of the gland. At which site is the pancreatic duct most likely to be transected?`,
      options: [
        `Tail at the splenic hilum`,
        `Uncinate process behind the superior mesenteric vessels`,
        `Ampulla of Vater`,
        `Accessory duct at the minor papilla`,
        `Neck, where the gland crosses the vertebral column`,
      ],
      correctAnswer: 4,
      explanation: `Blunt epigastric force, classically from a handlebar, compresses the pancreas against the vertebral column, so the neck overlying the spine and portal vein confluence is the commonest site of parenchymal and duct transection. MRCP or ERCP assesses duct integrity and guides management. The tail is mobile within the splenorenal ligament and less often transected. The uncinate process, ampulla and minor papilla lie away from the line of compression and are uncommon sites of isolated duct injury.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old woman has gallstone pancreatitis. At 48 hours: white count 17 × 10⁹/L, glucose 12 mmol/L, urea 9 mmol/L, calcium 2.2 mmol/L, albumin 30 g/L, LDH 400 IU/L and PaO2 10 kPa on air. What is the correct interpretation of her modified Glasgow-Imrie score?`,
      options: [
        `Score of 2, predicting mild disease suitable for ward care`,
        `Score of 4, predicting severe disease and warranting high-dependency care`,
        `Score of 3, which applies only to alcohol-associated pancreatitis`,
        `Score of 5, which mandates urgent ERCP`,
        `The score cannot be used because arterial gases were taken on air`,
      ],
      correctAnswer: 1,
      explanation: `She scores for age above 55 years, white count above 15 × 10⁹/L, glucose above 10 mmol/L and albumin below 32 g/L: four points. Urea is below 16 mmol/L, calcium above 2 mmol/L, LDH below 600 IU/L and PaO2 above 8 kPa. A score of 3 or more within 48 hours predicts severe disease and justifies high-dependency monitoring. The Glasgow score applies to both gallstone and alcohol causes, does not by itself indicate ERCP, and is designed for gases on air.`,
    },
    {
      id: 'q18',
      question: `A 46-year-old man presents with typical pancreatic pain and vomiting. His serum amylase is normal. The laboratory comments that the sample was grossly lipaemic. He drinks little alcohol and has untreated obesity. Which is the most appropriate next step to confirm the diagnosis and identify the cause?`,
      options: [
        `Measure serum lipase and serum triglycerides`,
        `Repeat serum amylase every 6 hours`,
        `Arrange urgent ERCP to look for a duct stone`,
        `Exclude pancreatitis because the amylase is normal`,
        `Perform diagnostic peritoneal lavage for amylase`,
      ],
      correctAnswer: 0,
      explanation: `Lipaemic serum can interfere with the amylase assay and give a falsely normal result; hypertriglyceridaemia is itself a cause of pancreatitis. Lipase, which is more specific and less affected, should be measured, along with triglycerides, which fall quickly with fasting. Repeating amylase adds nothing. ERCP is invasive and not diagnostic of pancreatitis. A normal amylase does not exclude the diagnosis. Peritoneal lavage is obsolete for this purpose.`,
    },
    {
      id: 'q19',
      question: `On the fourth day of severe pancreatitis, a 51-year-old man complains of tingling around the mouth and carpopedal spasm. Corrected calcium is 1.65 mmol/L and the ECG shows a prolonged QT interval. Magnesium is 0.5 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `Oral calcium carbonate 1 g three times daily`,
        `Oral vitamin D (alfacalcidol) alone`,
        `Intravenous sodium bicarbonate`,
        `Intravenous 10% calcium gluconate 10 mL over about 10 minutes, with magnesium replacement`,
        `Observation, because hypocalcaemia in pancreatitis is spurious`,
      ],
      correctAnswer: 3,
      explanation: `Symptomatic hypocalcaemia with ECG changes is an emergency. Intravenous 10% calcium gluconate, 10 mL over about 10 minutes and then an infusion if needed, is the immediate treatment. Hypomagnesaemia impairs parathyroid hormone secretion and action, so magnesium must be replaced or the calcium will not correct. Oral calcium and vitamin D act too slowly for tetany. Bicarbonate lowers ionised calcium and would worsen symptoms. The value is corrected for albumin and is genuine, not spurious.`,
    },
    {
      id: 'q20',
      question: `A 29-year-old woman with a previous episode of post-ERCP pancreatitis now needs ERCP for a confirmed common bile duct stone. She has normal renal function and no allergies. Which measure best reduces her risk of post-ERCP pancreatitis?`,
      options: [
        `Intravenous octreotide before the procedure`,
        `Prophylactic ceftriaxone`,
        `Rectal indomethacin 100 mg at the time of the procedure, with intravenous lactated Ringer hydration`,
        `Oral omeprazole for one week before ERCP`,
        `Deliberate pancreatic duct injection to define anatomy`,
      ],
      correctAnswer: 2,
      explanation: `Young women with previous post-ERCP pancreatitis are at high risk. Rectal NSAIDs (indomethacin or diclofenac 100 mg) given immediately before or after ERCP reduce post-ERCP pancreatitis in randomised trials; periprocedural lactated Ringer hydration and, in high-risk cases, pancreatic duct stenting may add protection. Octreotide has not been shown to help. Antibiotics prevent cholangitis, not pancreatitis. Omeprazole has no role. Pancreatic duct injection is a risk factor, not a preventive measure.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man, a non-drinker, has his first attack of acute pancreatitis. Two ultrasound scans show no gallstones. Calcium and triglycerides are normal and he takes no relevant drugs. He has recovered. What is the most important next investigation?`,
      options: [
        `Contrast-enhanced CT or MRI, with endoscopic ultrasound, to exclude a pancreatic or ampullary neoplasm`,
        `Genetic testing for PRSS1 and SPINK1 mutations`,
        `Serum IgG4 alone`,
        `No further investigation; label the attack idiopathic`,
        `Diagnostic ERCP with sphincter of Oddi manometry`,
      ],
      correctAnswer: 0,
      explanation: `An unexplained first attack of pancreatitis in a patient over about 40 years may be the presentation of a pancreatic or ampullary tumour or an IPMN, so cross-sectional imaging and endoscopic ultrasound (which also detects microlithiasis) are required. Genetic testing is aimed at young patients with recurrent attacks or a family history. IgG4 alone is insufficient to exclude other causes. Labelling it idiopathic without imaging risks missing cancer. Diagnostic ERCP and manometry are invasive and carry a high risk of pancreatitis.`,
    },
    {
      id: 'q22',
      question: `Eight months after necrotising pancreatitis, a 49-year-old man presents with haematemesis. Endoscopy shows isolated gastric fundal varices with no oesophageal varices. Liver function and liver ultrasound are normal, and CT shows occlusion of the splenic vein with a patent portal vein. Once he is stabilised, what is the definitive treatment?`,
      options: [
        `Transjugular intrahepatic portosystemic shunt (TIPS)`,
        `Long-term propranolol`,
        `Splenectomy`,
        `Lifelong warfarin`,
        `Oesophageal variceal band ligation`,
      ],
      correctAnswer: 2,
      explanation: `Splenic vein thrombosis after pancreatitis causes left-sided (sinistral) portal hypertension: the short gastric veins decompress the spleen, producing isolated gastric varices while portal pressure is normal. Splenectomy removes the inflow and is curative for bleeding varices. TIPS treats raised portal pressure, which he does not have. Propranolol is aimed at portal hypertension from liver disease. Anticoagulation of a chronic occlusion is unlikely to recanalise it and increases bleeding risk. There are no oesophageal varices to band.`,
    },
    {
      id: 'q23',
      question: `A 57-year-old man who takes diclofenac for knee pain presents two hours after the sudden onset of severe epigastric pain. He lies still, and the abdomen is rigid with generalised guarding. Serum amylase is 2.5 times the upper limit of normal. Which investigation should be performed first?`,
      options: [
        `Serum lipase to confirm pancreatitis`,
        `Contrast-enhanced CT at 72 hours to assess necrosis`,
        `Abdominal ultrasound for gallstones`,
        `Upper gastrointestinal endoscopy`,
        `Erect chest radiograph to look for free intraperitoneal gas`,
      ],
      correctAnswer: 4,
      explanation: `Sudden pain, board-like rigidity and NSAID use strongly suggest a perforated peptic ulcer, which can raise amylase moderately (typically below three times normal). An erect chest radiograph to look for free gas, followed by CT if negative and doubt remains, must come first, because missing a perforation is far more dangerous than delaying the diagnosis of pancreatitis. Lipase and ultrasound do not exclude perforation. Endoscopy is contraindicated with suspected perforation, and waiting 72 hours for CT is unsafe.`,
    },
    {
      id: 'q24',
      question: `A house officer admits a 41-year-old woman with clinically and biochemically confirmed acute pancreatitis, BISAP score 1, and asks whether to request a contrast CT tonight "to assess severity". The patient is improving with fluids and analgesia. What is the best advice?`,
      options: [
        `Request the CT tonight, because early CT best predicts necrosis`,
        `Request a non-contrast CT instead to protect the kidneys`,
        `Request MRCP tonight in place of CT`,
        `No CT now; reserve CT for diagnostic doubt or failure to improve, ideally after 72–96 hours`,
        `Request CT only if the amylase rises further tomorrow`,
      ],
      correctAnswer: 3,
      explanation: `CT is not needed when the diagnosis is established clinically and biochemically. Necrosis takes 72–96 hours to develop fully, so early CT underestimates it and seldom changes management; CT is indicated for diagnostic uncertainty, clinical deterioration or failure to improve, and planning intervention. Non-contrast CT cannot assess perfusion and necrosis. MRCP is for suspected duct stones. Amylase levels do not reflect severity and should not trigger imaging.`,
    },
    {
      id: 'q25',
      question: `At a general hospital without CT, a 36-year-old man undergoes laparotomy for presumed perforated peptic ulcer. There is no perforation; there is blood-stained ascites, widespread fat necrosis on the omentum and an oedematous, partly dusky pancreas. The patient is hypotensive. What should the surgeon do?`,
      options: [
        `Perform necrosectomy of the dusky pancreatic tissue`,
        `Wash out the ascites, place drains, consider a feeding jejunostomy, close without debridement and continue full supportive care`,
        `Perform distal pancreatectomy and splenectomy`,
        `Perform cholecystectomy and common bile duct exploration`,
        `Pack the lesser sac and plan a re-look laparotomy in 24 hours for necrosectomy`,
      ],
      correctAnswer: 1,
      explanation: `Early in acute pancreatitis the necrosis is not demarcated, and debridement or resection increases bleeding, organ failure and mortality. The correct approach is to confirm the diagnosis, exclude other pathology, wash out, drain, consider a feeding jejunostomy, close (or use temporary closure if pressures are high) and continue supportive care. Distal pancreatectomy is never indicated for early necrosis. Biliary surgery in an unstable patient with an inflamed field is hazardous. Planned early re-look necrosectomy carries the same risks as immediate debridement.`,
    },
  ],
};

export default article;
