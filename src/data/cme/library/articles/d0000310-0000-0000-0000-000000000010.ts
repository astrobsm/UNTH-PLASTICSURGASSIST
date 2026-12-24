import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Upper Gastrointestinal Surgery: Oesophageal and Gastric Disorders`,

  overview: `Upper gastrointestinal (GI) disease brings patients to the surgeon in two very different ways. Some come quietly to the clinic: the woman with years of heartburn, the young man who cannot swallow solids or liquids and regurgitates undigested food at night, the elderly farmer with progressive dysphagia and weight loss, the trader with dyspepsia, early satiety and a hard epigastric mass. Others arrive in the middle of the night: the young man with sudden, board-like abdominal rigidity after a week of analgesic tablets, the patient vomiting coffee grounds with a pulse of 130 per minute, the child who swallowed caustic soda from a soap-making bottle, the patient who has been vomiting for days and now has a hypochloraemic alkalosis. The surgeon in training must be competent in both settings.

The oesophagus and stomach share a common embryology, blood supply and lymphatic drainage, and many of their diseases meet at the gastro-oesophageal junction. Reflux disease and hiatal hernia, Barrett's oesophagus and junctional adenocarcinoma, achalasia and its surgical myotomy, peptic ulcer and its complications, gastric cancer and the long-term consequences of gastric resection all depend on an understanding of the same anatomy and physiology. Over the last four decades the specialty has changed enormously. Proton pump inhibitors (PPIs) and Helicobacter pylori eradication have almost abolished elective ulcer surgery, flexible endoscopy has become the first line for diagnosis and for most bleeding, laparoscopy is standard for fundoplication and increasingly for cancer surgery, and multimodal therapy has improved the outlook for oesophageal and gastric cancer. Yet in Nigeria and much of sub-Saharan Africa, late presentation, limited endoscopy and cancer treatment capacity, out-of-pocket payment and the widespread unsupervised use of non-steroidal anti-inflammatory drugs (NSAIDs) mean that the classic emergencies, perforated ulcer, gastric outlet obstruction and advanced cancer, remain everyday surgical work.

This lecture begins with surgical anatomy and physiology and the general approach to dysphagia and dyspepsia. It then deals with the oesophagus: reflux disease and hiatal hernia, achalasia and other motility disorders, oesophageal emergencies (perforation, caustic injury and foreign bodies) and oesophageal cancer. The gastric half covers peptic ulcer disease and its complications (perforation, bleeding and outlet obstruction), gastric cancer and other gastric tumours, the operations of gastric surgery and their sequelae, and an overview of bariatric and metabolic surgery. It closes with special groups and practice in a resource-limited setting. Classifications that examiners expect are set out in tables, and the emphasis throughout is on safe decisions: what to do first, what not to do, and why.`,

  learningObjectives: [
    `Describe the surgical anatomy of the oesophagus and stomach, including the lower oesophageal sphincter mechanism, blood supply and lymphatic drainage, and relate them to common operations`,
    `Take a structured approach to dysphagia, dyspepsia and upper GI bleeding, and choose and interpret endoscopy, contrast studies, manometry, pH monitoring and cross-sectional imaging appropriately`,
    `Explain the pathophysiology, classification and medical and surgical management of gastro-oesophageal reflux disease, hiatal hernia, Barrett's oesophagus and achalasia`,
    `Recognise and manage oesophageal perforation, caustic ingestion and impacted foreign bodies, including the timing and choice of intervention`,
    `Outline the epidemiology, staging and multimodal treatment of oesophageal and gastric cancer, including the principles of oesophagectomy, gastrectomy and D2 lymphadenectomy`,
    `Manage the complications of peptic ulcer disease (perforation, haemorrhage and gastric outlet obstruction) using validated risk scores and evidence-based algorithms`,
    `Describe the early and late sequelae of gastric surgery and the indications, procedures and complications of bariatric and metabolic surgery`,
    `Adapt the assessment and management of upper GI disease to children, the elderly, pregnancy and resource-limited Nigerian practice`,
  ],

  sections: [
    {
      title: `Surgical Anatomy and Physiology`,
      content: `Most upper GI operations are anatomical exercises. A fundoplication works because it restores the length and position of the lower oesophageal sphincter; an oesophagectomy succeeds when the conduit has a reliable blood supply and the anastomosis is under no tension; a gastrectomy cures cancer when the stomach is removed with its lymph node stations along the named arteries; an ulcer bleed stops when the surgeon knows which artery lies behind the posterior duodenal wall.`,
      subsections: [
        {
          title: `The oesophagus`,
          content: `The oesophagus is a muscular tube about 25 cm long, beginning at the cricopharyngeus (level of the sixth cervical vertebra) and ending at the gastro-oesophageal junction (GOJ) at about the level of the eleventh thoracic vertebra. Endoscopists measure from the incisor teeth: the upper sphincter lies at about 15 cm and the GOJ at about 40 cm in an adult.

- It has cervical, thoracic and abdominal parts, and four natural narrowings: the cricopharyngeus, the crossing of the aortic arch, the crossing of the left main bronchus and the diaphragmatic hiatus. Swallowed foreign bodies and caustic injury concentrate at these points.
- The wall has mucosa (stratified squamous epithelium), submucosa and muscularis propria but no serosa. This explains why anastomoses are less forgiving and why tumours spread early to adjacent structures.
- The upper third of the muscle is striated, the lower third smooth, and the middle third mixed.
- The arterial supply is segmental: inferior thyroid arteries to the cervical part, bronchial and direct aortic branches to the thoracic part, and the left gastric and left inferior phrenic arteries to the abdominal part.
- Venous drainage of the lower oesophagus is to both the left gastric (portal) and azygos (systemic) veins, which is why oesophageal varices form in portal hypertension.
- A rich longitudinal submucosal lymphatic network allows skip lesions and spread far beyond the visible tumour, so nodal metastasis may occur in the neck, chest or abdomen whatever the level of the primary.`,
        },
        {
          title: `The antireflux barrier`,
          content: `The lower oesophageal sphincter (LOS) is not a discrete anatomical muscle but a 3–4 cm high-pressure zone. Competence of the antireflux barrier depends on several factors acting together:

- Resting tone of the LOS smooth muscle
- An adequate length of intra-abdominal oesophagus, exposed to positive abdominal pressure
- The extrinsic pinch of the right crus of the diaphragm
- The acute angle of His between the oesophagus and gastric fundus, which creates a flap valve
- The phreno-oesophageal ligament anchoring the GOJ below the diaphragm

Transient LOS relaxations, not triggered by swallowing, are the main mechanism of reflux in most patients. A hiatal hernia removes the crural pinch and the intra-abdominal segment, and allows acid to pool in the hernia sac.`,
        },
        {
          title: `The stomach: blood supply and nodes`,
          content: `The stomach is supplied by branches of the coeliac trunk forming two arcades.

| Artery | Origin | Territory and surgical relevance |
| --- | --- | --- |
| Left gastric | Coeliac trunk | Lesser curve; bleeding lesser curve ulcers; ligated at origin in D2 gastrectomy |
| Right gastric | Common or proper hepatic | Distal lesser curve |
| Right gastroepiploic | Gastroduodenal | Greater curve; the pedicle of the gastric conduit in oesophagectomy |
| Left gastroepiploic | Splenic | Proximal greater curve |
| Short gastrics | Splenic | Fundus; divided in Nissen fundoplication and sleeve gastrectomy |
| Gastroduodenal | Common hepatic | Lies behind the first part of the duodenum; source of massive bleeding from posterior duodenal ulcers |

Because of this generous blood supply, the stomach survives ligation of most of its named arteries, which allows it to be mobilised as a tube on the right gastroepiploic arcade and pulled into the chest or neck after oesophagectomy. The Japanese Gastric Cancer Association numbers the regional lymph node stations: stations 1–6 are the perigastric nodes along the lesser and greater curves, and stations 7–12 lie along the left gastric, common hepatic, coeliac, splenic and hepatoduodenal vessels. In the current Japanese definitions a D1 dissection removes stations 1–7 (perigastric plus the left gastric artery nodes), and a D2 dissection adds stations 8a, 9, 11p and 12a, with 11d for total gastrectomy; the exact list depends on the extent of gastrectomy.`,
        },
        {
          title: `Gastric physiology`,
          content: `- **Parietal cells** in the body and fundus secrete hydrochloric acid through the H+/K+ ATPase (the proton pump), and intrinsic factor, which is required for vitamin B12 absorption in the terminal ileum.
- **Chief cells** secrete pepsinogen.
- **G cells** in the antrum secrete gastrin, which stimulates acid secretion largely through histamine release from enterochromaffin-like cells.
- **D cells** secrete somatostatin, which inhibits gastrin release; acid in the antrum stimulates somatostatin, a negative feedback loop.
- Acid secretion has cephalic (vagal), gastric (distension and protein) and intestinal phases. The vagus nerves (anterior or left, posterior or right) stimulate acid secretion and coordinate antral motility and pyloric relaxation.
- Mucosal defence relies on mucus and bicarbonate, prostaglandin-dependent mucosal blood flow and rapid epithelial restitution. NSAIDs impair prostaglandin synthesis and remove this defence.

These facts explain several clinical consequences: total gastrectomy causes lifelong B12 deficiency, truncal vagotomy causes gastric stasis unless a drainage procedure is added, and prolonged acid suppression raises serum gastrin.`,
        },
      ],
    },
    {
      title: `Clinical Approach and Investigations`,
      content: `Upper GI disease presents with a limited range of symptoms: dysphagia, odynophagia, heartburn and regurgitation, dyspepsia, nausea and vomiting, haematemesis and melaena, early satiety, weight loss and anaemia. The history and examination should identify alarm features and then direct the shortest safe route to a diagnosis.`,
      subsections: [
        {
          title: `Dysphagia: a structured approach`,
          content: `Dysphagia is difficulty in swallowing; odynophagia is pain on swallowing. The first question is whether the problem is oropharyngeal (difficulty initiating a swallow, coughing, nasal regurgitation, often neurological) or oesophageal (food sticking after the swallow).

| Pattern | Suggests | Examples |
| --- | --- | --- |
| Progressive, solids then liquids, weight loss, older patient | Malignant mechanical obstruction | Oesophageal or junctional carcinoma |
| Long history, intermittent, solids, heartburn | Benign mechanical obstruction | Peptic stricture, Schatzki ring |
| Solids and liquids from the start, regurgitation of undigested food | Motility disorder | Achalasia |
| Intermittent with chest pain | Spastic disorder | Distal oesophageal spasm, hypercontractile oesophagus |
| Dysphagia with halitosis and gurgling neck swelling | Pharyngeal pouch | Zenker's diverticulum |
| Sudden total dysphagia while eating | Food bolus impaction | Often on an underlying stricture or eosinophilic oesophagitis |
| History of caustic ingestion | Corrosive stricture | Long, often multiple strictures |

Progressive dysphagia in an adult is cancer until proven otherwise and requires urgent endoscopy and biopsy.`,
        },
        {
          title: `Alarm features in dyspepsia`,
          content: `Dyspepsia is a symptom complex of epigastric pain or burning, postprandial fullness and early satiety. Most patients have functional dyspepsia or peptic disease, but endoscopy is needed promptly when alarm features are present:

- Dysphagia or odynophagia
- Unintentional weight loss
- Persistent vomiting
- Evidence of GI bleeding or iron deficiency anaemia
- An epigastric mass, palpable left supraclavicular node or jaundice
- New dyspepsia in an older patient (thresholds of 55 or 60 years are used in different guidelines)
- Family history of upper GI cancer

Young patients without alarm features may be managed by a "test and treat" strategy for H. pylori using a urea breath test or stool antigen test.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Main uses | Points of interpretation |
| --- | --- | --- |
| Flexible oesophagogastroduodenoscopy | Diagnosis, biopsy, haemostasis, dilatation, stenting | First line for dysphagia, alarm dyspepsia and bleeding; biopsy every gastric ulcer and every stricture |
| Barium swallow and meal | Motility, pouch, hiatal hernia anatomy, post-operative anatomy | Bird's beak in achalasia; corkscrew in spasm; shows a pouch safely before endoscopy |
| Water-soluble contrast swallow | Suspected perforation or anastomotic leak | Use before barium; a negative study may be followed by thin barium to improve sensitivity |
| High-resolution manometry | Motility disorders; before antireflux surgery | Integrated relaxation pressure (IRP) and the Chicago classification |
| 24-hour pH or pH-impedance study | Proving reflux before surgery, atypical symptoms, PPI failure | Acid exposure time above 6% is conclusive for GORD; below 4% is normal (Lyon consensus) |
| CT chest, abdomen and pelvis | Staging cancer, perforation, complications | Distant metastases, nodal disease, free gas, collections |
| Endoscopic ultrasound | T and N staging of oesophageal and gastric cancer, submucosal lesions | Best for depth of invasion and perigastric nodes; allows fine-needle aspiration |
| PET-CT | Staging oesophageal cancer | Detects occult metastases in about one in ten patients thought resectable |
| Staging laparoscopy | Gastric and junctional cancer | Detects peritoneal metastases missed by CT; peritoneal washings for cytology |

Never pass an endoscope blindly into a suspected pharyngeal pouch, and never give barium when perforation is suspected, because extravasated barium causes a severe mediastinitis or peritonitis.`,
        },
      ],
    },
    {
      title: `Gastro-oesophageal Reflux Disease and Hiatal Hernia`,
      content: `Gastro-oesophageal reflux disease (GORD) is defined by the Montreal consensus as a condition that develops when the reflux of stomach contents causes troublesome symptoms or complications. Typical symptoms are heartburn and regurgitation; atypical or extra-oesophageal manifestations include chronic cough, hoarseness, asthma, dental erosion and non-cardiac chest pain. GORD is common worldwide, with a prevalence of 10–20% in Western populations. It was once thought rare in Africa, but endoscopy series from Nigeria show reflux oesophagitis to be a frequent finding, and the rise in obesity in Nigerian cities will increase it further. Risk factors include obesity, hiatal hernia, pregnancy, smoking, alcohol, large fatty meals and drugs that relax the LOS (calcium channel blockers, nitrates, anticholinergics).`,
      subsections: [
        {
          title: `Hiatal hernia classification`,
          content: `| Type | Description | Clinical significance |
| --- | --- | --- |
| I, sliding | GOJ migrates into the chest; commonest (about 90%) | Associated with reflux; usually managed medically |
| II, pure paraoesophageal | GOJ stays in place; fundus herniates beside the oesophagus | Rare; risk of incarceration and volvulus |
| III, mixed | GOJ and fundus both above the diaphragm | Commonest paraoesophageal type; elderly patients |
| IV | Other organs (colon, spleen, omentum, small bowel) also herniate | Large defect; repair usually advised in fit patients |

Large paraoesophageal hernias may cause postprandial pain, early satiety, dysphagia, anaemia from Cameron erosions and, rarely, acute gastric volvulus. Borchardt's triad of acute volvulus is severe epigastric pain, unproductive retching and inability to pass a nasogastric tube. Acute volvulus is a surgical emergency because of strangulation.`,
        },
        {
          title: `Grading oesophagitis and Barrett's`,
          content: `The Los Angeles classification grades erosive oesophagitis at endoscopy.

| Grade | Endoscopic finding |
| --- | --- |
| A | One or more mucosal breaks no longer than 5 mm, not extending between mucosal fold tops |
| B | At least one break longer than 5 mm, not extending between fold tops |
| C | Breaks continuous between the tops of two or more folds, involving less than 75% of the circumference |
| D | Breaks involving at least 75% of the oesophageal circumference |

The 2018 Lyon consensus regarded grades C and D as conclusive evidence of GORD; the 2023 Lyon 2.0 update added grade B, while grade A is not conclusive on its own. Complications of chronic reflux include peptic stricture, ulceration and bleeding, and Barrett's oesophagus.

Barrett's oesophagus is the replacement of the distal squamous epithelium by metaplastic columnar epithelium visible endoscopically at least 1 cm above the GOJ, confirmed on biopsy (most guidelines require intestinal metaplasia with goblet cells). The extent is described by the Prague C and M criteria (circumferential and maximum length). It is the precursor of oesophageal adenocarcinoma, through low-grade and high-grade dysplasia. Non-dysplastic Barrett's carries a low annual risk of cancer, so surveillance endoscopy with systematic quadrantic biopsies is offered at intervals that depend on length and dysplasia. Confirmed dysplasia or intramucosal cancer is treated endoscopically by resection of visible lesions and radiofrequency ablation of the remaining Barrett's segment, which has replaced oesophagectomy for these early lesions.`,
        },
        {
          title: `Medical management of GORD`,
          content: `- Lifestyle measures: weight loss in the overweight, raising the head of the bed, avoiding meals within 2–3 hours of lying down, stopping smoking and reducing alcohol and trigger foods.
- A PPI once daily 30–60 minutes before breakfast (for example omeprazole 20 mg orally) for eight weeks heals most erosive oesophagitis. Partial responders may take a double dose (before breakfast and before the evening meal).
- After healing, use the lowest effective dose or on-demand therapy for non-erosive disease. Severe oesophagitis (grades C and D) and Barrett's oesophagus usually need maintenance PPI.
- H2 receptor antagonists and alginates are useful for breakthrough night-time or postprandial symptoms.
- When symptoms persist despite PPI, confirm the diagnosis by endoscopy and pH-impedance testing off therapy before escalating; many such patients have functional heartburn, rumination, eosinophilic oesophagitis or achalasia, and fundoplication will not help them.`,
        },
        {
          title: `Antireflux surgery`,
          content: `Indications for surgery include proven GORD with regurgitation or volume reflux not controlled by PPI, intolerance of or unwillingness to take lifelong medication, complications such as recurrent stricture, and a large or symptomatic paraoesophageal hernia. The best predictors of a good outcome are typical symptoms, a good response to PPI (for heartburn) and an abnormal pH study.

Before surgery every patient should have endoscopy, manometry (to exclude achalasia and judge peristaltic reserve) and, unless endoscopy already shows conclusive disease (Los Angeles grade B or worse under Lyon 2.0, long-segment Barrett's or a peptic stricture), ambulatory pH monitoring.

The principles of laparoscopic fundoplication are:

1. Dissection of the hiatus and mobilisation of the oesophagus to obtain at least 2–3 cm of tension-free intra-abdominal oesophagus.
2. Reduction and excision of any hernia sac.
3. Posterior (sometimes anterior) crural repair with non-absorbable sutures.
4. Construction of a wrap around the distal oesophagus using the fundus, after division of the short gastric vessels where needed.

| Procedure | Wrap | Comments |
| --- | --- | --- |
| Nissen | 360° posterior, short and floppy | Most durable reflux control; more dysphagia, gas bloat and inability to belch |
| Toupet | 270° posterior partial | Fewer side effects; reflux control close to Nissen in many trials |
| Dor | 180° anterior partial | Used after Heller myotomy for achalasia |

Complications include dysphagia (usually transient), gas bloat, wrap herniation or slippage, recurrence of hernia and, rarely, oesophageal or gastric perforation, pneumothorax and vagal injury. The magnetic sphincter augmentation device and endoscopic fundoplication are alternatives in selected centres. In obese patients with GORD, Roux-en-Y gastric bypass is a better antireflux operation than fundoplication, and sleeve gastrectomy should generally be avoided because it often worsens reflux.`,
        },
      ],
    },
    {
      title: `Achalasia and Other Motility Disorders`,
      content: `Achalasia is a primary motility disorder characterised by failure of the LOS to relax on swallowing and absent or abnormal peristalsis in the oesophageal body. It results from loss of inhibitory neurons (which use nitric oxide and vasoactive intestinal peptide) in the myenteric plexus, probably as an autoimmune response to an unidentified trigger. Its incidence is roughly one per 100,000 people a year; it affects both sexes and any age, most often 25–60 years. Chagas disease (Trypanosoma cruzi infection) causes an identical picture in South America, and malignancy at the cardia can mimic it (pseudoachalasia).`,
      subsections: [
        {
          title: `Clinical features and diagnosis`,
          content: `- Dysphagia to both solids and liquids, often with a long history and adaptive behaviours such as drinking water or standing to eat
- Regurgitation of undigested food, especially at night, with aspiration, cough and recurrent pneumonia
- Chest pain, especially in early spastic disease
- Weight loss, often modest; rapid weight loss in an older patient with a short history should raise suspicion of pseudoachalasia

Investigation follows a logical sequence. Endoscopy excludes a tumour at the cardia (the scope may "pop" through a tight but non-fibrotic LOS) and shows a dilated oesophagus with retained food. Barium swallow shows a dilated oesophagus with a smooth tapering "bird's beak" at the GOJ, an air-fluid level and, in end-stage disease, a sigmoid tortuous oesophagus. High-resolution manometry confirms the diagnosis: a raised integrated relaxation pressure (IRP) with absent peristalsis. The Chicago classification (version 4.0) recognises three subtypes.

| Subtype | Manometric pattern | Response to treatment |
| --- | --- | --- |
| Type I, classic | No contractility; minimal pressurisation | Intermediate |
| Type II | Pan-oesophageal pressurisation | Best response to any treatment |
| Type III, spastic | Premature (spastic) contractions in the distal oesophagus | Poorest; POEM with a long myotomy is favoured |

The Eckardt score (dysphagia, regurgitation, chest pain and weight loss, each scored 0–3) measures symptom severity and the response to treatment.`,
        },
        {
          title: `Treatment of achalasia`,
          content: `No treatment restores peristalsis; all treatments aim to reduce outflow resistance at the LOS.

| Treatment | Principle | Notes |
| --- | --- | --- |
| Pneumatic dilatation | Controlled tearing of LOS muscle with a 30, 35 or 40 mm balloon | Effective, repeatable; perforation risk about 2%; less effective in young men |
| Laparoscopic Heller myotomy with partial fundoplication | Division of the circular LOS muscle, extended about 2–3 cm onto the stomach, with a Dor or Toupet wrap | Durable; the wrap reduces post-myotomy reflux |
| Peroral endoscopic myotomy (POEM) | Endoscopic submucosal tunnel and myotomy | Results similar to Heller; more reflux because no wrap is added |
| Botulinum toxin injection | Chemical denervation of the LOS | Short-lived effect; reserve for the frail and unfit |
| Calcium channel blockers or nitrates | Smooth muscle relaxation | Poor efficacy and side effects; rarely used |

Heller myotomy and pneumatic dilatation have similar outcomes in randomised comparison at experienced centres. Oesophagectomy is reserved for end-stage, sigmoid oesophagus that fails other treatments. Patients with long-standing achalasia have an increased risk of squamous cell carcinoma, so new or changed symptoms should prompt endoscopy. In Nigerian practice, where manometry and POEM are scarcely available, diagnosis is often made on barium swallow and endoscopy, and open or laparoscopic Heller myotomy with a Dor fundoplication is the usual definitive treatment.`,
        },
        {
          title: `Other motility disorders, diverticula and EoE`,
          content: `- **Distal oesophageal spasm and hypercontractile ("jackhammer") oesophagus** cause chest pain and intermittent dysphagia. Barium may show a corkscrew appearance. Treatment is largely medical; a long myotomy (often by POEM) is considered for refractory cases.
- **Scleroderma (systemic sclerosis)** produces an aperistaltic oesophagus with a hypotensive LOS and severe reflux. A full fundoplication causes dysphagia, so management is medical.
- **Pharyngeal pouch (Zenker's diverticulum)** is a pulsion diverticulum through Killian's dehiscence, the weak area between the oblique thyropharyngeus and the transverse cricopharyngeus fibres of the inferior constrictor. It affects elderly people, causing dysphagia, regurgitation of old food, halitosis, aspiration and a gurgling neck swelling (Boyce's sign). Diagnosis is by barium swallow. Treatment is endoscopic stapled or laser division of the cricopharyngeal bar (stapled diverticulotomy) or open cricopharyngeal myotomy with excision or suspension of the pouch.
- **Eosinophilic oesophagitis** is an allergic, immune-mediated disorder, typically in young atopic men, presenting with solid-food dysphagia and food bolus impaction. Endoscopy may show rings (a "trachealised" oesophagus), linear furrows and white exudates, and the diagnosis requires at least 15 eosinophils per high-power field on biopsies from more than one level. Treatment is a PPI, swallowed topical corticosteroid (such as budesonide) or dietary elimination, with careful dilatation of strictures; deep mucosal tears are common during endoscopy and should be anticipated.
- **Mid-oesophageal (traction) and epiphrenic (pulsion) diverticula** are usually associated with mediastinal inflammation and underlying motility disorders respectively; surgery for an epiphrenic diverticulum must include a myotomy.`,
        },
      ],
    },
    {
      title: `Oesophageal Emergencies`,
      content: `Oesophageal perforation, caustic ingestion and impacted foreign bodies share two features: the oesophagus has no serosa, and contamination of the mediastinum is rapidly lethal. Early recognition and a clear plan save lives.`,
      subsections: [
        {
          title: `Oesophageal perforation`,
          content: `Causes, in approximate order of frequency:

- Iatrogenic, the commonest cause (more than half of cases): endoscopic dilatation, stenting, variceal therapy, endoscopic resection, transoesophageal echocardiography, nasogastric tube insertion and difficult intubation
- Spontaneous (Boerhaave syndrome): barogenic rupture during forceful vomiting against a closed glottis, usually a longitudinal tear of the left posterolateral wall of the distal oesophagus
- Foreign bodies, especially fish and chicken bones and dentures
- Trauma, penetrating more often than blunt
- Malignancy and caustic injury

Mackler's triad of Boerhaave syndrome is vomiting, lower chest pain and subcutaneous emphysema, but all three are present in a minority. Many patients are first misdiagnosed with myocardial infarction, pancreatitis or a perforated ulcer. Signs include tachycardia, fever, surgical emphysema in the neck, a left pleural effusion or hydropneumothorax and, later, septic shock.

Chest X-ray may show pneumomediastinum, a left pleural effusion and the "V sign of Naclerio" (gas outlining the left lower mediastinum and diaphragm). CT of the chest with oral water-soluble contrast is now the key investigation, showing extraluminal gas and contrast, collections and effusions. A water-soluble contrast swallow localises the leak. Diagnostic thoracentesis may show food particles, low pH or raised amylase.`,
        },
        {
          title: `Managing perforation`,
          content: `Immediate measures apply to every patient: nil by mouth, intravenous resuscitation, broad-spectrum antibiotics with antifungal cover, a PPI, drainage of any pleural collection with a large-bore chest drain and early nutritional access (feeding jejunostomy or parenteral nutrition). Definitive management depends on the cause, site, extent of contamination, time since perforation, underlying oesophageal disease and the patient's physiology.

| Situation | Preferred approach |
| --- | --- |
| Small contained iatrogenic perforation, minimal contamination, stable patient | Non-operative: nil by mouth, antibiotics, drainage, nutrition, close observation |
| Cervical perforation | Usually drainage of the neck, with or without repair |
| Thoracic perforation within about 24 hours, healthy oesophagus | Thoracotomy (usually left for distal tears), debridement, extension of the myotomy to see the full mucosal tear, two-layer primary repair, buttress with pleura, intercostal muscle or fundus, wide drainage |
| Late presentation, moderate contamination, stable | Endoscopic stent or clips with drainage of collections, or primary repair if tissue allows |
| Perforated cancer or end-stage benign disease, fit patient | Resection with or without immediate reconstruction |
| Gross mediastinitis with septic shock | Damage control: drainage, exclusion (cervical oesophagostomy, closure of the cardia), gastrostomy and jejunostomy; reconstruct months later |

The timing rule (repair if seen within 24 hours) is a guide, not an absolute; viable tissue and the physiological state matter more than the clock. Mortality remains high, particularly in Boerhaave syndrome and when diagnosis is delayed.`,
        },
        {
          title: `Caustic ingestion`,
          content: `Caustic injury is accidental in young children and usually deliberate in adults, in whom larger volumes cause more severe injury. In Nigeria, caustic soda (sodium hydroxide) used in local soap making and stored in drinks bottles is a well-documented cause of injury in children, and corrosive strictures are a recurring problem in paediatric surgery.

- **Alkalis** cause liquefactive necrosis that penetrates deeply, producing full-thickness oesophageal injury.
- **Acids** cause coagulative necrosis, which limits penetration; injury is often worse in the stomach, especially the antrum.

The Zargar endoscopic grading guides management and predicts outcome.

| Grade | Endoscopic finding | Outcome |
| --- | --- | --- |
| 0 | Normal | Discharge |
| 1 | Oedema and hyperaemia | Heals without stricture |
| 2a | Superficial ulcers, erosions, exudates, blisters | Low stricture risk |
| 2b | 2a plus deep discrete or circumferential ulcers | High stricture risk |
| 3a | Multiple ulcers with small scattered areas of necrosis | Stricture common; risk of perforation |
| 3b | Extensive necrosis | High mortality; perforation and stricture common |

Initial management is airway assessment (stridor and drooling suggest laryngeal injury), resuscitation and analgesia. Do not induce vomiting, attempt neutralisation, or pass a blind nasogastric tube. Endoscopy within 12–48 hours grades the injury; beyond this the oesophagus is soft and perforation risk rises. CT is increasingly used to judge transmural necrosis. Grades 0–2a can be fed early. Higher grades need nutrition support and observation for perforation; transmural necrosis requires emergency resection (oesophagogastrectomy) with delayed reconstruction. Routine corticosteroids are not recommended: trials have not shown a consistent reduction in strictures, although a small paediatric trial suggested benefit in grade 2b injury. Strictures develop from about three weeks onward and are treated with repeated bougie or balloon dilatation; refractory strictures need oesophageal replacement with stomach or colon. Survivors have a greatly increased lifetime risk of squamous carcinoma in the scarred oesophagus.`,
        },
        {
          title: `Foreign bodies and food bolus`,
          content: `Coins are the commonest ingested foreign bodies in children; fish bones, chicken bones, meat boluses and dentures predominate in adults. Lateral neck and chest radiographs locate radio-opaque objects; a coin in the oesophagus appears en face on an anteroposterior film. Button batteries in the oesophagus are emergencies requiring endoscopic removal immediately (ideally within two hours) because they cause liquefactive burns and can erode into the aorta or trachea. Sharp objects and objects lodged more than 24 hours need urgent flexible or rigid endoscopic removal. A food bolus impaction should prompt biopsy after clearance to exclude eosinophilic oesophagitis, stricture or malignancy. Never push a sharp object blindly, and never give a barium swallow before endoscopy for a suspected bone, because barium obscures the view.`,
        },
      ],
    },
    {
      title: `Oesophageal Cancer`,
      content: `Oesophageal cancer is one of the most lethal cancers: GLOBOCAN 2022 ranked it eleventh in incidence but seventh as a cause of cancer death, with about half a million new cases a year and mortality close to incidence because most patients present late. There are two main histological types with different epidemiology.

| Feature | Squamous cell carcinoma (SCC) | Adenocarcinoma |
| --- | --- | --- |
| Global share | Majority of cases worldwide | Rising; predominant type in many Western countries |
| Site | Upper and middle thirds most often | Lower third and GOJ |
| Risk factors | Tobacco, alcohol, very hot beverages, poor diet, nitrosamines, achalasia, caustic stricture, tylosis, Plummer–Vinson syndrome | GORD, Barrett's oesophagus, obesity, male sex, smoking |
| Geography | "Oesophageal cancer belt" from northern Iran to China; East African corridor | North America, northern Europe, Australia |

In Africa there is a striking high-incidence corridor along East and Southern Africa, from Ethiopia and Kenya to Malawi and South Africa. In West Africa, including Nigeria, oesophageal cancer is less common, and most cases in Nigerian series are SCC presenting with advanced dysphagia and weight loss.`,
      subsections: [
        {
          title: `Presentation and staging`,
          content: `Early cancer is often asymptomatic or found in Barrett's surveillance. Most patients present with progressive dysphagia (meaning that at least two thirds of the lumen is already obstructed), weight loss, odynophagia, regurgitation and anaemia. Hoarseness (recurrent laryngeal nerve invasion), cough on swallowing (tracheo-oesophageal fistula), a palpable cervical node, Horner's syndrome and haematemesis indicate advanced, often incurable, disease.

Staging follows the AJCC/UICC TNM system (eighth edition), with separate groupings for SCC and adenocarcinoma.

- T1a invades the lamina propria or muscularis mucosae; T1b the submucosa; T2 the muscularis propria; T3 the adventitia; T4a resectable adjacent structures (pleura, pericardium, azygos vein, diaphragm, peritoneum); T4b unresectable structures (aorta, vertebral body, trachea).
- N is defined by the number of involved regional nodes (N1 1–2, N2 3–6, N3 seven or more).

The staging pathway is endoscopy with biopsy, CT of the chest, abdomen and pelvis, PET-CT, endoscopic ultrasound for T and N stage, bronchoscopy for upper and middle third tumours abutting the airway, and staging laparoscopy for junctional adenocarcinoma. Fitness for surgery (cardiopulmonary reserve, nutrition, performance status) is assessed in parallel.

Junctional tumours are classified by Siewert according to the location of the tumour centre.

| Siewert type | Location of tumour centre | Usual operation |
| --- | --- | --- |
| I | 1–5 cm above the anatomical GOJ | Oesophagectomy |
| II | 1 cm above to 2 cm below the GOJ (true cardia) | Oesophagectomy or extended total gastrectomy |
| III | 2–5 cm below the GOJ | Extended total gastrectomy |`,
        },
        {
          title: `Treatment with curative intent`,
          content: `Treatment is planned by a multidisciplinary team.

- **Early disease (T1a, high-grade dysplasia)**: endoscopic mucosal resection or endoscopic submucosal dissection, with ablation of residual Barrett's mucosa. Nodal metastasis is rare at this depth.
- **T1b–T2 N0**: surgery alone is often appropriate, although practice varies.
- **Locally advanced resectable disease (T3 or N+)**: neoadjuvant therapy followed by surgery. The CROSS trial established neoadjuvant chemoradiotherapy (weekly carboplatin and paclitaxel with 41.4 Gy) before oesophagectomy, improving survival, especially in SCC. For adenocarcinoma, perioperative chemotherapy with FLOT (fluorouracil, leucovorin, oxaliplatin and docetaxel) is the main alternative, and the ESOPEC trial (2025) showed better overall survival with perioperative FLOT than with CROSS chemoradiotherapy, so FLOT is now favoured for fit patients with oesophageal adenocarcinoma; CROSS remains standard for SCC and for patients unable to tolerate FLOT. Adjuvant immunotherapy (nivolumab) is now offered after chemoradiotherapy when residual disease is found in the specimen.
- **SCC of the cervical oesophagus, or patients unfit for surgery**: definitive chemoradiotherapy. For SCC that responds completely to chemoradiotherapy, some centres now offer active surveillance with salvage surgery only for residual or recurrent disease, an approach still being evaluated in trials.`,
        },
        {
          title: `Operative principles of oesophagectomy`,
          content: `| Operation | Approach | Anastomosis | Notes |
| --- | --- | --- | --- |
| Ivor Lewis | Laparotomy (or laparoscopy) then right thoracotomy (or thoracoscopy) | Intrathoracic | Standard for lower third and junctional tumours |
| McKeown (three-stage) | Right thoracotomy, laparotomy and left neck incision | Cervical | Middle and upper third tumours; cervical leaks are easier to manage |
| Transhiatal (Orringer) | Laparotomy and neck incision, blunt mediastinal dissection without thoracotomy | Cervical | Avoids thoracotomy; limited mediastinal lymphadenectomy |
| Minimally invasive or hybrid | Laparoscopy and thoracoscopy, or robotic | Either | Fewer pulmonary complications in randomised trials |

The stomach is the preferred conduit, fashioned as a narrow tube based on the right gastroepiploic arcade, with a pyloric drainage procedure or pyloric botulinum injection in some centres. Colon or jejunum is used when the stomach is unavailable. A feeding jejunostomy is commonly placed. Enhanced recovery protocols, high-volume centres and careful preoperative optimisation lower mortality.

Complications to know:

- Pulmonary complications (pneumonia, respiratory failure), the commonest cause of death
- Anastomotic leak, presenting with fever, tachycardia, pleural effusion or neck wound discharge
- Conduit necrosis, a catastrophic emergency requiring takedown and diversion
- Chylothorax from thoracic duct injury: milky drain output that becomes obvious when enteral feeding starts; treated with drainage, fat-free or parenteral nutrition and, if high output persists, thoracic duct ligation
- Recurrent laryngeal nerve palsy, hoarseness and aspiration, more frequent after cervical anastomosis
- Atrial fibrillation, often a herald of a leak or sepsis
- Late benign anastomotic stricture, delayed gastric emptying and reflux`,
        },
        {
          title: `Palliation of dysphagia`,
          content: `Most patients in resource-limited settings present with incurable disease, and relief of dysphagia is the main goal. Dysphagia is graded from 0 (normal swallowing) to 4 (complete dysphagia, unable to swallow saliva).

- Self-expanding metal stents give rapid relief and are the preferred option for patients with a short life expectancy or a tracheo-oesophageal fistula (using a covered stent).
- Intraluminal brachytherapy gives slower but more durable relief in patients expected to live longer.
- Palliative radiotherapy, with or without chemotherapy, relieves dysphagia and bleeding.
- Dilatation gives short-lived relief and carries a perforation risk.
- Feeding gastrostomy or jejunostomy provides nutrition when stenting is impossible, but does not relieve the distress of being unable to swallow saliva.
- Bypass operations and palliative resections carry high mortality and are rarely justified.`,
        },
      ],
    },
    {
      title: `Peptic Ulcer Disease: Causes and Medical Care`,
      content: `A peptic ulcer is a break in the mucosa of the stomach or duodenum that extends through the muscularis mucosae, caused by acid and pepsin acting on a mucosa whose defences are impaired. Erosions are more superficial. Duodenal ulcers are more common than gastric ulcers in most populations. The two dominant causes are H. pylori infection and NSAIDs, including low-dose aspirin. Other causes include Zollinger–Ellison syndrome (gastrinoma), stress ulceration in critical illness (Curling's ulcer after burns, Cushing's ulcer after head injury), smoking, steroids combined with NSAIDs, and malignancy masquerading as a benign gastric ulcer.

H. pylori is a spiral, urease-producing Gram-negative bacillus that colonises the gastric mucosa. Infection is acquired in childhood and prevalence is very high in Nigeria and other developing countries, often exceeding two thirds of adults in published series, yet only a minority of infected people develop ulcers. Antral-predominant infection raises gastrin and acid output and leads to duodenal ulcer; corpus-predominant infection causes atrophic gastritis, lower acid output, gastric ulcer and an increased risk of gastric cancer. In Nigerian surgical practice the over-the-counter use of NSAIDs and analgesic mixtures, often without food, is a major contributor to ulcer complications, especially perforation in young men.`,
      subsections: [
        {
          title: `Modified Johnson classification of gastric ulcers`,
          content: `| Type | Location | Acid secretion | Classic surgical option (historical) |
| --- | --- | --- | --- |
| I | Lesser curve at the incisura | Normal or low | Distal gastrectomy with Billroth I |
| II | Gastric body with a duodenal ulcer | High | Vagotomy and antrectomy |
| III | Prepyloric | High | Vagotomy and antrectomy |
| IV | High on the lesser curve near the GOJ | Normal or low | Excision with a tailored resection (Csendes or Pauchet procedure) |
| V | Anywhere, associated with NSAIDs | Normal | Stop NSAIDs; medical treatment |

The classification remains a favourite examination question, but elective acid-reducing surgery is now rare. Every gastric ulcer must be biopsied because a malignant ulcer can look benign and may heal temporarily on PPI therapy; a repeat endoscopy after treatment confirms healing.`,
        },
        {
          title: `Diagnosis and eradication of H. pylori`,
          content: `- **Non-invasive tests**: urea breath test and stool antigen test, both reflecting active infection; serology cannot distinguish past from current infection and should not be used to confirm cure.
- **Invasive tests at endoscopy**: rapid urease (CLO) test, histology and culture with sensitivity testing.
- PPIs, antibiotics and bismuth suppress the organism and cause false-negative tests, so PPIs should be stopped two weeks and antibiotics four weeks before testing.

Treatment regimens depend on local antibiotic resistance. The Maastricht VI/Florence consensus recommends 14-day regimens and bismuth quadruple therapy as first line where clarithromycin resistance is high or unknown.

| Regimen | Components (adult, oral) | Notes |
| --- | --- | --- |
| Clarithromycin triple | PPI twice daily, amoxicillin 1 g twice daily, clarithromycin 500 mg twice daily, 14 days | Only where clarithromycin resistance is known to be low |
| Bismuth quadruple | PPI twice daily, bismuth, tetracycline and metronidazole, 10–14 days | Recommended first line in many guidelines; also useful in penicillin allergy |
| Non-bismuth concomitant | PPI, amoxicillin, clarithromycin and metronidazole together, 14 days | Alternative where bismuth is unavailable |

Nigerian studies have reported high rates of metronidazole resistance and variable but often substantial clarithromycin (and even amoxicillin) resistance, although data are limited and methods differ; this threatens the effectiveness of standard triple therapy and supports bismuth quadruple therapy with a test of cure. Confirm eradication with a urea breath or stool antigen test at least four weeks after treatment, particularly after a complicated ulcer. For NSAID ulcers, stop the drug; if it must continue, give a PPI and consider a COX-2 selective drug.`,
        },
      ],
    },
    {
      title: `Perforated Peptic Ulcer`,
      content: `Perforation is the commonest indication for emergency ulcer surgery and carries the highest mortality of the ulcer complications. It occurs most often in the anterior wall of the first part of the duodenum or in the prepyloric and antral stomach. Posterior duodenal ulcers usually bleed rather than perforate, because they erode the gastroduodenal artery; a posterior gastric ulcer may perforate into the lesser sac. In Nigerian series the typical patient is a young or middle-aged man, often with a history of NSAID or analgesic use, smoking or alcohol, and many present more than 24 hours after perforation.`,
      subsections: [
        {
          title: `Clinical features and diagnosis`,
          content: `The classic picture has three phases:

1. Sudden, severe epigastric pain that spreads rapidly over the whole abdomen, sometimes to the shoulder tip, with the patient lying still and breathing shallowly.
2. A deceptive phase of apparent improvement after a few hours, as peritoneal fluid dilutes the chemical irritant.
3. Bacterial peritonitis with fever, distension, vomiting and septic shock if treatment is delayed.

Examination shows generalised tenderness and board-like rigidity, loss of liver dullness, and absent bowel sounds. Elderly, immunosuppressed and steroid-treated patients may have surprisingly few signs.

An erect chest X-ray shows free gas under the diaphragm in about three quarters of cases; a left lateral decubitus film is used if the patient cannot sit up. Absence of free gas does not exclude perforation. CT is the most sensitive test, showing small volumes of free gas and fluid, and is valuable when the diagnosis is uncertain or in the elderly. Check serum amylase (a perforation may modestly raise it), electrolytes, creatinine, full blood count, blood gas and lactate.`,
        },
        {
          title: `Risk stratification`,
          content: `The Boey score uses three factors, each scoring one point: major medical illness, preoperative shock (systolic blood pressure below 100 mmHg) and delay of more than 24 hours from perforation to surgery. Mortality rises steeply with each additional point. The PULP score is a more detailed alternative. Other adverse factors are advanced age, renal failure, hypoalbuminaemia and a high ASA grade. These scores help counselling, triage and audit; they do not decide whether to operate.`,
        },
        {
          title: `Management algorithm`,
          content: `1. Resuscitate: intravenous crystalloid guided by urine output (urethral catheter) and lactate, analgesia, nasogastric decompression and correction of electrolytes.
2. Give broad-spectrum antibiotics (for example ceftriaxone with metronidazole, according to local policy) and an intravenous PPI.
3. Proceed to surgery once resuscitated; source control should not be delayed longer than necessary, because every hour adds to mortality.
4. At operation, perform thorough peritoneal lavage with warm saline.
5. Close a duodenal or prepyloric perforation with an omental patch (Graham patch or omentopexy): interrupted sutures across the perforation, tied over a pedicle of viable omentum without strangulating it. Laparoscopic repair is equivalent in experienced hands.
6. Biopsy or excise the edges of every gastric perforation, because a proportion are malignant; large gastric perforations or perforated cancers may need resection.
7. After surgery, continue PPI, test for and eradicate H. pylori, stop NSAIDs and arrange follow-up endoscopy for gastric ulcers.

Definitive acid-reducing surgery at the time of perforation is now rarely indicated. Giant duodenal perforations (larger than 2–3 cm) may require a jejunal serosal patch, pyloric exclusion with gastrojejunostomy, or distal gastrectomy.

Non-operative management (the Taylor method: nasogastric suction, intravenous fluids, antibiotics and PPI) has been shown in a randomised trial to be safe for selected patients whose perforation has sealed, confirmed by water-soluble contrast study. It is suitable for stable young patients without generalised peritonitis, under close observation, and it fails more often in patients older than 70 years. Any deterioration requires surgery.

Postoperative complications include intra-abdominal and subphrenic abscess, leak from the repair, wound infection and dehiscence, pneumonia and multiple organ failure.`,
        },
      ],
    },
    {
      title: `Upper Gastrointestinal Bleeding`,
      content: `Acute upper GI bleeding arises proximal to the ligament of Treitz and presents with haematemesis (fresh blood or coffee grounds), melaena, or, in massive bleeding, haematochezia with haemodynamic instability. Peptic ulcer is the commonest cause in most series. Variceal bleeding from portal hypertension is important in Africa, where chronic hepatitis B and schistosomal periportal fibrosis are prevalent. Other causes include erosive gastritis and duodenitis, oesophagitis, Mallory–Weiss tears, malignancy, Dieulafoy lesions, angiodysplasia and, rarely, aortoenteric fistula after aortic surgery.`,
      subsections: [
        {
          title: `Initial assessment and risk scores`,
          content: `Assess airway, breathing and circulation; insert two large-bore cannulae, send blood for full count, urea, creatinine, liver tests, coagulation and cross-match, and start resuscitation. A raised urea out of proportion to creatinine supports an upper GI source.

| Score | Timing | Components | Use |
| --- | --- | --- | --- |
| Glasgow-Blatchford | Before endoscopy | Urea, haemoglobin, systolic blood pressure, pulse, melaena, syncope, liver disease, heart failure | A score of 0 or 1 identifies very low-risk patients suitable for outpatient care |
| Pre-endoscopy (clinical) Rockall | Before endoscopy | Age, shock, comorbidity | Triage |
| Full Rockall | After endoscopy | Adds diagnosis and stigmata of recent haemorrhage | Predicts rebleeding and death |
| AIMS65 | Before endoscopy | Albumin, INR, mental status, systolic pressure, age 65 or older | Predicts mortality |

Transfuse red cells using a restrictive threshold of haemoglobin 70 g/L (target 70–90 g/L) in most patients; the landmark trial by Villanueva and colleagues showed better survival and less rebleeding with this strategy than with liberal transfusion. Patients with ischaemic heart disease and those with massive ongoing bleeding need a higher threshold and clinical judgement. Correct coagulopathy and platelet count in actively bleeding patients. Tranexamic acid should not be used routinely: the HALT-IT trial showed no reduction in death and an increase in venous thromboembolism.`,
        },
        {
          title: `Endoscopy and the Forrest classification`,
          content: `Endoscopy should be performed within 24 hours of presentation after resuscitation, and sooner in unstable patients who respond poorly. A pre-endoscopy PPI may downstage the lesion but does not change mortality; an intravenous erythromycin infusion before endoscopy improves the view by emptying the stomach of clot.

| Forrest class | Endoscopic finding | Approximate rebleeding risk without therapy | Endoscopic therapy |
| --- | --- | --- | --- |
| Ia | Active spurting bleeding | Very high | Yes |
| Ib | Active oozing | High | Yes |
| IIa | Non-bleeding visible vessel | High (about half) | Yes |
| IIb | Adherent clot | Intermediate | Consider removing the clot and treating the underlying vessel |
| IIc | Flat pigmented spot | Low | No |
| III | Clean-based ulcer | Very low | No; early feeding and discharge |

Endoscopic haemostasis uses dual therapy: adrenaline injection (diluted 1 in 10,000) combined with a second modality such as thermal coagulation or through-the-scope clips. Adrenaline alone is inadequate. Over-the-scope clips and haemostatic powders are used for difficult or recurrent bleeding. After successful therapy of high-risk stigmata, give high-dose PPI for 72 hours, either as intravenous omeprazole or pantoprazole 80 mg bolus followed by 8 mg per hour infusion, or as intermittent high-dose intravenous boluses, which are considered equivalent by recent guidelines. Then continue oral PPI, test for H. pylori and review NSAID and anticoagulant use.`,
        },
        {
          title: `When endoscopy fails: surgery or embolisation`,
          content: `Rebleeding after initial endoscopic control should usually be treated by a second endoscopic attempt. Failure of endoscopic therapy, or exsanguinating haemorrhage, requires transcatheter arterial embolisation (where interventional radiology is available) or surgery.

Operative principles for a bleeding posterior duodenal ulcer:

1. Longitudinal duodenotomy (or pyloroduodenotomy) over the first part of the duodenum.
2. Control of bleeding with finger pressure.
3. Under-running of the gastroduodenal artery in the ulcer base with non-absorbable sutures placed superiorly and inferiorly, plus a U-stitch to control the transverse pancreatic branch (three-point ligation), taking care not to include the common bile duct.
4. Closure of the duodenotomy transversely as a pyloroplasty to avoid narrowing.
5. Postoperative PPI and H. pylori eradication.

A bleeding gastric ulcer is excised or under-run and biopsied; large lesser curve ulcers eroding the left gastric artery may require ligation of the artery or partial gastrectomy. In resource-limited settings without interventional radiology, surgery remains the rescue option, and decisions must be made early before the patient is exhausted by repeated transfusion.`,
        },
        {
          title: `Variceal and other non-ulcer bleeding`,
          content: `- **Oesophageal varices**: resuscitate cautiously (avoid over-transfusion, which raises portal pressure), give a vasoactive drug (terlipressin 2 mg intravenously every four hours, or octreotide infusion) and prophylactic antibiotics (for example ceftriaxone 1 g intravenously daily), and perform endoscopic band ligation. Balloon tamponade with a Sengstaken–Blakemore or Minnesota tube is a temporary bridge for uncontrolled bleeding. Transjugular intrahepatic portosystemic shunt (TIPS) is used for refractory bleeding. Secondary prophylaxis is with non-selective beta-blockers and repeated banding. Schistosomal portal hypertension (presinusoidal) usually preserves liver function and tolerates bleeding better than cirrhosis.
- **Gastric varices**: injection of cyanoacrylate glue; isolated gastric varices from splenic vein thrombosis are cured by splenectomy.
- **Mallory–Weiss tear**: a mucosal tear at the GOJ after retching; most stop spontaneously.
- **Dieulafoy lesion**: a large calibre submucosal artery, usually high on the lesser curve, bleeding through a small mucosal defect; treated endoscopically.`,
        },
      ],
    },
    {
      title: `Gastric Outlet Obstruction`,
      content: `Gastric outlet obstruction (GOO) is mechanical obstruction at the pylorus, distal antrum or proximal duodenum. Historically, chronic duodenal or pyloric ulcer with fibrosis was the commonest cause in adults. Benign ulcer stenosis is still frequently seen in Nigerian hospitals, but in many settings malignancy (distal gastric cancer, pancreatic head carcinoma, duodenal and ampullary tumours) is now the leading cause and must be excluded in every adult. Other causes include caustic antral stricture, gastric bezoar, annular pancreas and, in infants, hypertrophic pyloric stenosis.`,
      subsections: [
        {
          title: `Clinical and metabolic features`,
          content: `Patients describe early satiety, epigastric fullness and projectile, non-bilious vomiting of large volumes of foul, partly digested food eaten hours or days before. Weight loss and dehydration are common. On examination there may be visible gastric peristalsis moving from left to right, and a succussion splash more than four hours after the last meal.

Persistent vomiting of gastric juice causes a characteristic metabolic disturbance:

1. Loss of hydrogen and chloride ions produces a hypochloraemic metabolic alkalosis.
2. Volume depletion activates aldosterone, so the kidney retains sodium in exchange for potassium and hydrogen ions, producing hypokalaemia.
3. When potassium is depleted, the kidney exchanges hydrogen ions instead, causing paradoxical aciduria despite the systemic alkalosis.
4. Alkalosis lowers ionised calcium and may cause tetany.

The urine chloride is low, which distinguishes this saline-responsive alkalosis from other causes.`,
        },
        {
          title: `Management`,
          content: `1. Resuscitate with intravenous 0.9% sodium chloride and potassium chloride supplementation (added to the infusion, typically 20–40 mmol per litre, never as a bolus), monitoring urine output and electrolytes. Correcting chloride and volume allows the kidney to excrete bicarbonate and correct the alkalosis.
2. Decompress the stomach with a wide-bore nasogastric tube; lavage of retained food may be needed before endoscopy.
3. Give intravenous PPI.
4. Perform endoscopy with biopsy to establish the cause; CT stages suspected malignancy.
5. Correct malnutrition, often with nasojejunal or parenteral feeding.
6. For benign ulcer stenosis, give PPI and H. pylori eradication; oedematous obstruction may resolve. Endoscopic balloon dilatation is effective for short fibrotic strictures but may need repetition.
7. Surgery (gastrojejunostomy, or antrectomy with or without vagotomy) is required when dilatation fails or is unavailable.
8. For malignant GOO, resection is offered where curable; palliation is by laparoscopic or open gastrojejunostomy (more durable for patients with longer survival) or endoscopic duodenal stenting (faster recovery for those with short life expectancy).`,
        },
      ],
    },
    {
      title: `Gastric Cancer`,
      content: `Gastric cancer remains one of the commonest causes of cancer death worldwide; GLOBOCAN 2022 placed it fifth in both incidence and mortality, with close to one million new cases a year. Incidence is highest in East Asia (Korea, Japan and China), Eastern Europe and the Andean region, and has fallen in most countries as H. pylori prevalence, salt preservation of food and smoking have declined. More than 90% are adenocarcinomas. In Nigeria, hospital series describe gastric cancer as one of the commoner GI malignancies, with a large proportion of patients presenting with advanced, often unresectable disease, frequently after a long period of treatment for "ulcer" with antacids.`,
      subsections: [
        {
          title: `Risk factors and pathogenesis`,
          content: `- H. pylori infection, a class I carcinogen, which initiates the Correa cascade: chronic gastritis, atrophic gastritis, intestinal metaplasia, dysplasia and carcinoma
- Diet high in salt, smoked and pickled foods and nitrosamines; low intake of fresh fruit and vegetables
- Smoking, and Epstein–Barr virus infection in a subset of tumours
- Pernicious anaemia and chronic atrophic gastritis
- Previous partial gastrectomy (gastric remnant cancer, typically 15–20 years or more after surgery)
- Gastric adenomatous polyps and Ménétrier's disease
- Hereditary syndromes: hereditary diffuse gastric cancer (germline CDH1 mutation), Lynch syndrome, familial adenomatous polyposis and Peutz–Jeghers syndrome
- Blood group A

Incidence has fallen in many populations as H. pylori and salted foods have declined. Africa illustrates the so-called "African enigma": a very high H. pylori infection rate but a lower than expected gastric cancer incidence. Whether this reflects true incidence or under-diagnosis is debated.`,
        },
        {
          title: `Pathological classifications`,
          content: `| Classification | Categories | Significance |
| --- | --- | --- |
| Lauren | Intestinal, diffuse, mixed | Intestinal: gland forming, older men, H. pylori and the Correa sequence. Diffuse: signet ring cells, younger patients, women, CDH1, submucosal spread and poorer prognosis |
| Borrmann (advanced cancer) | I polypoid, II fungating with clear margins, III ulcerated and infiltrating, IV diffusely infiltrating (linitis plastica) | Type IV has the worst prognosis |
| Japanese early gastric cancer | Type 0 with subtypes I protruding, IIa elevated, IIb flat, IIc depressed, III excavated | Guides endoscopic resection |
| WHO | Tubular, papillary, mucinous, poorly cohesive (including signet ring) | Histological typing |
| Molecular (TCGA) | EBV positive, microsatellite unstable, genomically stable, chromosomally unstable | Emerging role in targeted therapy and immunotherapy |

Early gastric cancer is defined as adenocarcinoma confined to the mucosa or submucosa (T1), irrespective of lymph node status. It is common in Japan and Korea because of screening and rare in Africa.`,
        },
        {
          title: `Presentation and staging`,
          content: `Early disease is asymptomatic or causes vague dyspepsia. Advanced disease causes epigastric pain, early satiety, anorexia, weight loss, iron deficiency anaemia, vomiting (distal tumours causing GOO), dysphagia (proximal tumours), haematemesis or melaena, and an epigastric mass. Signs of incurable spread include:

- A palpable left supraclavicular node (Virchow's node, Troisier's sign)
- An umbilical nodule (Sister Mary Joseph nodule)
- A left axillary node (Irish's node)
- Ascites and a rectal shelf on digital examination (Blumer's shelf) from pelvic peritoneal deposits
- Ovarian metastases (Krukenberg tumours)
- Hepatomegaly and jaundice

Staging uses the AJCC/UICC TNM eighth edition. Endoscopy with multiple biopsies is followed by CT of the chest, abdomen and pelvis to look for liver, lung, nodal and peritoneal disease. Endoscopic ultrasound refines T and N staging. Staging laparoscopy with peritoneal washings is recommended for tumours that appear locally advanced and resectable (T2 or deeper in European guidance, T1b or deeper in some American guidance), because CT misses many peritoneal metastases; positive cytology is classed as M1 disease. HER2 status and mismatch repair status are tested in advanced disease to guide systemic therapy.`,
        },
        {
          title: `Curative treatment`,
          content: `- **Early gastric cancer meeting endoscopic criteria** (classically differentiated, intramucosal, no ulceration, 2 cm or smaller, no lymphovascular invasion): endoscopic submucosal dissection, with expanded criteria in experienced centres.
- **Resectable disease beyond T1**: gastrectomy with D2 lymphadenectomy, combined in most Western and African practice with perioperative chemotherapy. The MAGIC trial established perioperative ECF chemotherapy, and FLOT4 showed FLOT to be superior to ECF/ECX. In East Asia, upfront surgery followed by adjuvant chemotherapy (capecitabine and oxaliplatin, or S-1) is standard, supported by the CLASSIC and ACTS-GC trials.

Operative principles:

1. Distal (subtotal) gastrectomy for tumours of the distal stomach when an adequate proximal margin can be obtained; total gastrectomy for proximal, body and diffuse tumours.
2. Margins: Western guidance has traditionally advised about 5 cm, and wider for diffuse type; Japanese guidelines accept at least 3 cm for expansive and 5 cm for infiltrative T2 or deeper tumours. Frozen section confirms an R0 margin when it is doubtful.
3. D2 lymphadenectomy removes the perigastric nodes and the nodes along the left gastric, common hepatic, coeliac and proximal splenic arteries and the hepatoduodenal ligament (stations 7, 8a, 9, 11p and 12a, plus 11d for total gastrectomy; the splenic hilar station 10 is no longer routine). Routine splenectomy and pancreatectomy are avoided. The 15-year follow-up of the Dutch D1D2 trial showed lower locoregional recurrence and gastric cancer-related death after D2 dissection. At least 16 nodes should be examined for accurate staging, ideally 30 or more.
4. Reconstruction after distal gastrectomy is by Billroth I, Billroth II or Roux-en-Y gastrojejunostomy; after total gastrectomy it is by Roux-en-Y oesophagojejunostomy.
5. Laparoscopic distal gastrectomy is supported by large Asian randomised trials.

Postoperative complications include duodenal stump leak (after Billroth II or Roux-en-Y), anastomotic leak, pancreatic fistula after nodal dissection, intra-abdominal abscess, delayed gastric emptying and pulmonary complications.`,
        },
        {
          title: `Advanced disease and palliation`,
          content: `Most Nigerian patients present with locally advanced or metastatic disease. Systemic chemotherapy (fluoropyrimidine and platinum combinations) prolongs survival in fit patients; trastuzumab is added for HER2-positive tumours, and immune checkpoint inhibitors such as nivolumab improve survival in selected patients, though cost limits their use in Nigeria. Palliative procedures address specific problems: gastrojejunostomy or duodenal stent for outlet obstruction, palliative radiotherapy or endoscopic therapy for bleeding, stenting for proximal obstruction, and palliative gastrectomy only for symptoms such as bleeding or obstruction that cannot be controlled otherwise. Five-year survival is high (over 90%) for early gastric cancer but low for advanced disease, which explains why earlier diagnosis is the main lever for improvement.`,
        },
        {
          title: `Gastric GIST and lymphoma`,
          content: `- **Gastrointestinal stromal tumours (GISTs)** arise from the interstitial cells of Cajal, most often in the stomach. Most express KIT (CD117) and DOG1 and carry KIT or PDGFRA mutations. They present with bleeding, a mass or incidentally. Risk of recurrence depends on size, mitotic rate and site. Treatment is complete resection with clear margins (wedge or partial gastrectomy); lymphadenectomy is unnecessary because nodal spread is rare, and the tumour capsule must not be ruptured. Imatinib is used as adjuvant therapy for high-risk tumours, as neoadjuvant therapy to shrink large tumours and for metastatic disease.
- **Gastric lymphoma**: the stomach is the commonest extranodal site of lymphoma. Low-grade MALT lymphoma is strongly associated with H. pylori and often regresses after eradication alone. Diffuse large B-cell lymphoma is treated with chemotherapy (R-CHOP) rather than surgery; surgery is reserved for complications such as perforation or bleeding.`,
        },
      ],
    },
    {
      title: `Gastric Operations and Their Sequelae`,
      content: `Elective acid-reducing operations are now rarely performed, but surgeons still meet patients who had them decades ago, and examiners continue to ask about them because they illustrate gastric physiology. Partial and total gastrectomy for cancer and bariatric procedures produce the same families of sequelae.`,
      subsections: [
        {
          title: `Classic ulcer operations`,
          content: `| Operation | Principle | Drainage needed | Recurrence and side effects |
| --- | --- | --- | --- |
| Truncal vagotomy with pyloroplasty or gastrojejunostomy | Divides both vagal trunks at the hiatus | Yes, because the pylorus is denervated | Moderate recurrence; diarrhoea and dumping |
| Highly selective (parietal cell) vagotomy | Divides branches to the body and fundus only, preserving the nerves of Latarjet to the antrum and pylorus | No | Fewest side effects; highest recurrence; demands skill |
| Truncal vagotomy with antrectomy | Removes vagal and gastrin drives to acid | Reconstruction as Billroth I or II | Lowest recurrence; most post-gastrectomy symptoms |
| Partial gastrectomy (Billroth I or II) | Resection of antrum and part of the body | Reconstruction | Used for gastric ulcer and for complications |

The criminal nerve of Grassi, a posterior vagal branch to the fundus, is a classic cause of recurrent ulcer when left undivided during vagotomy.`,
        },
        {
          title: `Post-gastrectomy syndromes`,
          content: `| Syndrome | Timing and mechanism | Features | Management |
| --- | --- | --- | --- |
| Early dumping | 15–30 minutes after a meal; rapid entry of hyperosmolar food draws fluid into the small bowel and releases vasoactive peptides | Abdominal cramps, diarrhoea, palpitations, sweating, flushing, faintness | Small frequent dry meals, avoid simple sugars, separate fluids from solids, lie down after meals; octreotide for severe cases |
| Late dumping | 1–3 hours after a meal; rapid glucose absorption triggers excessive insulin release and reactive hypoglycaemia | Sweating, tremor, confusion, syncope | Diet as above; acarbose; octreotide |
| Afferent loop syndrome | Obstruction of the afferent limb after Billroth II | Postprandial pain relieved by bilious vomiting without food; risk of blow-out and pancreatitis in acute form | Revision, usually to Roux-en-Y |
| Bile reflux gastritis | Bile entering the gastric remnant | Burning epigastric pain, bilious vomiting not relieved by vomiting | Roux-en-Y conversion with a long (about 45–60 cm) limb |
| Post-vagotomy diarrhoea | Vagal denervation of biliary tree and gut | Episodic watery diarrhoea | Codeine, loperamide, cholestyramine |
| Small stomach syndrome | Reduced gastric capacity | Early satiety, weight loss | Small frequent meals |
| Roux stasis syndrome | Disordered motility in the Roux limb | Pain, vomiting, food retention | Prokinetics; occasionally further resection |

Nutritional and metabolic consequences are lifelong and often neglected:

- **Vitamin B12 deficiency** (loss of intrinsic factor): after total gastrectomy give hydroxocobalamin 1 mg intramuscularly every three months for life.
- **Iron deficiency anaemia** from reduced acid and bypass of the duodenum.
- **Folate deficiency**, **calcium and vitamin D malabsorption** with osteoporosis and osteomalacia.
- **Weight loss and protein-energy malnutrition**.
- **Gastric remnant carcinoma** many years after partial gastrectomy; new symptoms warrant endoscopy.`,
        },
      ],
    },
    {
      title: `Bariatric and Metabolic Surgery`,
      content: `Obesity is defined in adults as a body mass index (BMI) of 30 kg/m² or more; class III (severe) obesity is a BMI of 40 kg/m² or more. Its prevalence is rising rapidly across Africa, especially among urban Nigerian women, along with type 2 diabetes, hypertension, obstructive sleep apnoea, non-alcoholic fatty liver disease, osteoarthritis and some cancers. Bariatric surgery is the most effective long-term treatment for severe obesity; the Swedish Obese Subjects study showed lower long-term mortality after surgery, and randomised trials such as STAMPEDE showed better glycaemic control than intensive medical therapy in type 2 diabetes. Bariatric surgery is available in only a small number of Nigerian centres, so general surgeons are more likely to meet its complications in patients operated on elsewhere, including abroad.`,
      subsections: [
        {
          title: `Indications`,
          content: `The 1991 NIH consensus criteria (BMI of 40 or more, or 35 or more with serious comorbidity) have been updated by the 2022 ASMBS and IFSO statement:

- Surgery is recommended for BMI of 35 kg/m² or more, regardless of comorbidity.
- Surgery should be considered for BMI of 30–34.9 kg/m² with metabolic disease, particularly type 2 diabetes not controlled medically.
- Lower thresholds apply to Asian populations because of greater metabolic risk at lower BMI.
- Carefully selected adolescents may be offered surgery in specialised centres.

Contraindications include uncontrolled psychiatric illness or substance misuse, inability to comply with lifelong follow-up and supplementation, and prohibitive operative risk. Assessment is multidisciplinary: physician, dietitian, psychologist, anaesthetist and surgeon.`,
        },
        {
          title: `Procedures and their complications`,
          content: `| Procedure | Mechanism | Main advantages | Specific complications |
| --- | --- | --- | --- |
| Sleeve gastrectomy | Restrictive and hormonal (resection of fundus reduces ghrelin); about 80% of stomach removed along a bougie | Commonest operation worldwide; no anastomosis; technically simpler | Staple line leak (usually near the angle of His), stricture, new or worse reflux, Barrett's change |
| Roux-en-Y gastric bypass | Small gastric pouch, Roux limb and biliopancreatic limb; restriction, mild malabsorption and incretin effects | Strong effect on diabetes; treats reflux | Marginal ulcer (worse with smoking and NSAIDs), internal hernia through Petersen's space, dumping, iron, calcium and B12 deficiency |
| One-anastomosis gastric bypass | Long pouch with a single loop gastrojejunostomy | Simpler; good weight loss | Bile reflux, malnutrition with long limbs |
| Biliopancreatic diversion with duodenal switch | Sleeve plus long malabsorptive bypass | Greatest weight loss | Protein and fat-soluble vitamin deficiency |
| Adjustable gastric band | Purely restrictive | Reversible | Slippage, erosion, poor long-term results; now uncommon |

Emergency presentations the general surgeon must recognise:

- **Leak** after sleeve or bypass: tachycardia above 120 per minute may be the only early sign; obesity masks peritonitis. A low threshold for CT or return to theatre saves lives.
- **Internal hernia** after gastric bypass: colicky pain with few signs and sometimes a normal CT ("swirl sign" of the mesentery). Delay causes small bowel infarction, so laparoscopy is indicated when it is suspected.
- **Marginal ulcer** perforation or bleeding at the gastrojejunostomy.
- **Wernicke's encephalopathy** from thiamine deficiency in patients with persistent vomiting; give intravenous thiamine before glucose-containing fluids.

Lifelong follow-up with multivitamin, iron, calcium, vitamin D and B12 supplementation is required after bypass and malabsorptive procedures. Pregnancy should be delayed for 12–18 months after surgery, during the phase of rapid weight loss.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Upper GI disease looks different at the extremes of age and in pregnancy, and the resources available in a Nigerian teaching hospital or district hospital shape what is safe and possible.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Infantile hypertrophic pyloric stenosis** presents at 2–8 weeks of age with projectile non-bilious vomiting, a hungry baby, visible peristalsis and an olive-shaped mass; ultrasound confirms it. Correct the hypochloraemic hypokalaemic alkalosis fully before Ramstedt's pyloromyotomy, which is never an emergency operation.
- **Oesophageal atresia with tracheo-oesophageal fistula** presents at birth with frothing and choking; a nasogastric tube coils in the upper pouch.
- **Caustic ingestion and foreign bodies** (coins and button batteries) are common and preventable. Advocacy for safe storage of caustic soda, never in drinks bottles, is part of the surgeon's role.
- Gastro-oesophageal reflux is physiological in most infants and resolves; surgery is reserved for complications, often in neurologically impaired children.
- Peptic ulcer perforation is uncommon in children and should prompt a search for NSAID use, stress or gastrinoma.`,
        },
        {
          title: `The elderly and pregnancy`,
          content: `Older patients present atypically: a perforated ulcer may cause confusion and few signs, upper GI bleeding is often related to aspirin, NSAIDs or anticoagulants, and malignancy must be excluded in every new dyspepsia, dysphagia or outlet obstruction. Frailty, nutritional status and patient goals should guide decisions about major resections; endoscopic stenting and palliative care are often more appropriate than oesophagectomy in the frail.

In pregnancy, heartburn affects a large proportion of women and is managed with lifestyle advice, antacids and alginates, then H2 receptor antagonists or PPIs (which are considered safe). Hyperemesis gravidarum may cause Mallory–Weiss tears and, rarely, Boerhaave syndrome or Wernicke's encephalopathy. Endoscopy is safe when strongly indicated, with obstetric support and left lateral positioning. A perforated ulcer in pregnancy is rare and easily misdiagnosed; the abdominal signs are blunted by the enlarged uterus, and an X-ray with shielding or ultrasound should not be withheld when the diagnosis is suspected.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `- **Late presentation** is the rule for cancer and for complicated ulcer disease. Community education about dysphagia, weight loss and the dangers of unsupervised analgesic use, and a low threshold for endoscopy, are the most effective interventions available.
- **Endoscopy** is concentrated in tertiary centres and often paid for out of pocket. Where it is unavailable, a barium meal remains useful for diagnosing ulcers, outlet obstruction and tumours, but every suspected cancer must eventually be biopsied.
- **Bleeding** without round-the-clock endoscopy or interventional radiology means surgeons must be prepared to operate early on high-risk ulcer bleeders; blood availability is often the limiting factor, so a restrictive transfusion policy and early decision-making are doubly important.
- **Perforated ulcer** remains a common emergency operation for which simple omental patch repair, thorough lavage and H. pylori eradication are effective and affordable.
- **Cancer care** is limited by access to pathology, staging CT, chemotherapy, radiotherapy and nutrition support. Multidisciplinary discussion, accurate histology and honest counselling about the goals of treatment are possible everywhere. Palliation of dysphagia with stents may not be affordable; feeding gastrostomy and palliative radiotherapy are alternatives.
- **H. pylori treatment** should take local antibiotic resistance into account; bismuth quadruple therapy and a test of cure are preferred where available.
- **Nutrition** is a frequently neglected determinant of outcome. A feeding jejunostomy placed at laparotomy is cheap and transforms recovery in malnourished patients.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The antireflux barrier depends on the LOS, the intra-abdominal oesophagus, the crural pinch and the angle of His; a hiatal hernia disrupts all of them.`,
    `Progressive dysphagia in an adult is malignant until proven otherwise and needs urgent endoscopy and biopsy.`,
    `Before antireflux surgery, prove reflux (endoscopy or pH study) and exclude achalasia with manometry; fundoplication will not help functional heartburn.`,
    `Achalasia is diagnosed by a raised integrated relaxation pressure with absent peristalsis; Heller myotomy with partial fundoplication, pneumatic dilatation and POEM are all effective.`,
    `Suspected oesophageal perforation is investigated with water-soluble contrast and CT, never barium first; management is tailored to cause, contamination, timing and physiology.`,
    `Locally advanced oesophageal cancer is treated with neoadjuvant chemoradiotherapy (CROSS) or perioperative chemotherapy (FLOT) followed by oesophagectomy in fit patients.`,
    `H. pylori and NSAIDs cause most peptic ulcers; eradication with confirmation of cure and NSAID withdrawal prevent recurrence and complications.`,
    `A perforated duodenal ulcer is treated by resuscitation, antibiotics, lavage and an omental patch; every gastric perforation is biopsied.`,
    `In upper GI bleeding, use the Glasgow-Blatchford score, transfuse to a haemoglobin threshold of 70 g/L, endoscope within 24 hours and treat Forrest Ia–IIa lesions with dual therapy.`,
    `Gastric outlet obstruction causes hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria; correct it with saline and potassium before surgery.`,
    `Curative gastric cancer surgery is gastrectomy with D2 lymphadenectomy and clear margins, usually with perioperative chemotherapy, after staging laparoscopy.`,
    `Total gastrectomy requires lifelong vitamin B12 replacement, and patients after any gastric resection or bypass need lifelong nutritional follow-up.`,
  ],

  examTips: [
    `Know the classifications that are almost always asked: Los Angeles (oesophagitis), hiatal hernia types I–IV, Chicago (achalasia subtypes), Siewert (junctional cancer), Zargar (caustic injury), modified Johnson (gastric ulcer), Forrest (bleeding ulcer), Lauren and Borrmann (gastric cancer).`,
    `When asked about a metabolic disturbance in vomiting from gastric outlet obstruction, explain the sequence step by step: hydrogen and chloride loss, aldosterone response, hypokalaemia, then paradoxical aciduria, and finish with treatment (saline and potassium).`,
    `In the clinical examination, a patient with an epigastric mass should prompt you to look for Virchow's node, ascites, hepatomegaly, an umbilical nodule and a rectal shelf, and to state what each implies for resectability.`,
    `For perforated ulcer viva questions, structure the answer as resuscitation, antibiotics, operation (lavage, omental patch, biopsy of gastric ulcer) and postoperative eradication of H. pylori; mention the Boey score.`,
    `Name the landmark trials accurately and what they showed: CROSS, ESOPEC, MAGIC, FLOT4, the Dutch D1D2 trial, and the Villanueva restrictive transfusion trial; examiners reward precise, correct evidence rather than vague references.`,
    `For the Part II examination, be ready to justify choosing between Ivor Lewis, McKeown and transhiatal oesophagectomy, and between distal and total gastrectomy, based on tumour site and histology.`,
  ],

  clinicalPearls: [
    `A posterior duodenal ulcer bleeds (gastroduodenal artery); an anterior one perforates. Remember the three-point ligation and avoid the common bile duct.`,
    `Tachycardia above 120 per minute after a bariatric or oesophageal operation is a leak until proven otherwise, even when the abdomen looks soft.`,
    `New atrial fibrillation after oesophagectomy is often the first sign of an anastomotic leak or chest sepsis.`,
    `Milky chest drain output that appears when enteral feeding starts after oesophagectomy is chylothorax.`,
    `Rapid weight loss and a short history in an older patient with "achalasia" suggests pseudoachalasia from a cardia tumour; look carefully at the cardia on retroflexion.`,
    `A gastric ulcer that heals on PPI may still be a cancer; biopsy at the first endoscopy and repeat endoscopy to confirm healing.`,
    `A Glasgow-Blatchford score of 0 or 1 allows safe outpatient management and saves scarce beds and endoscopy slots.`,
    `In caustic ingestion, the absence of mouth burns does not exclude severe oesophageal injury.`,
  ],

  commonMistakes: [
    `Treating persistent "dyspepsia" in an older patient for months with antacids without endoscopy, so that gastric cancer is diagnosed only when incurable.`,
    `Giving barium for a suspected perforation or before endoscopy for an impacted bone, causing mediastinitis or an obscured endoscopic view.`,
    `Operating on a patient with gastric outlet obstruction before correcting the hypokalaemic alkalosis, risking arrhythmias and postoperative ileus.`,
    `Liberal transfusion to a "normal" haemoglobin in upper GI bleeding, which increases rebleeding and portal pressure in variceal haemorrhage.`,
    `Performing a full Nissen fundoplication without manometry, in a patient who turns out to have achalasia or an aperistaltic oesophagus.`,
    `Closing a gastric perforation without a biopsy of its edge, missing a perforated gastric cancer.`,
    `Forgetting lifelong vitamin B12 replacement after total gastrectomy, leading to megaloblastic anaemia and subacute combined degeneration years later.`,
    `Using tranexamic acid routinely in upper GI bleeding despite trial evidence of no benefit and increased thromboembolism.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Griffin SM, Lamb PJ (eds). Oesophagogastric Surgery: A Companion to Specialist Surgical Practice. 6th ed. Edinburgh: Elsevier; 2018.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
    `Katz PO, Dunbar KB, Schnoll-Sussman FH, Greer KB, Yadlapati R, Spechler SJ. ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease. Am J Gastroenterol. 2022;117(1):27–56.`,
    `Gyawali CP, Kahrilas PJ, Savarino E, et al. Modern diagnosis of GERD: the Lyon Consensus. Gut. 2018;67(7):1351–1362.`,
    `Gyawali CP, Yadlapati R, Fass R, et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut. 2024;73(2):361–371.`,
    `Yadlapati R, Kahrilas PJ, Fox MR, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil. 2021;33(1):e14058.`,
    `Vaezi MF, Pandolfino JE, Yadlapati RH, Greer KB, Kavitt RT. ACG Clinical Guidelines: Diagnosis and Management of Achalasia. Am J Gastroenterol. 2020;115(9):1393–1411.`,
    `Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37(2):165–169.`,
    `van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer. N Engl J Med. 2012;366(22):2074–2084.`,
    `Hoeppner J, Brunner T, Schmoor C, et al. Perioperative chemotherapy or preoperative chemoradiotherapy in esophageal cancer (ESOPEC). N Engl J Med. 2025;392(4):323–335.`,
    `Cunningham D, Allum WH, Stenning SP, et al. Perioperative chemotherapy versus surgery alone for resectable gastroesophageal cancer. N Engl J Med. 2006;355(1):11–20.`,
    `Al-Batran SE, Homann N, Pauligk C, et al. Perioperative chemotherapy with fluorouracil plus leucovorin, oxaliplatin, and docetaxel versus fluorouracil or capecitabine plus cisplatin and epirubicin for locally advanced, resectable gastric or gastro-oesophageal junction adenocarcinoma (FLOT4): a randomised, phase 2/3 trial. Lancet. 2019;393(10184):1948–1957.`,
    `Songun I, Putter H, Kranenbarg EM, Sasako M, van de Velde CJ. Surgical treatment of gastric cancer: 15-year follow-up results of the randomised nationwide Dutch D1D2 trial. Lancet Oncol. 2010;11(5):439–449.`,
    `Japanese Gastric Cancer Association. Japanese Gastric Cancer Treatment Guidelines 2021 (6th edition). Gastric Cancer. 2023;26(1):1–25.`,
    `Malfertheiner P, Megraud F, Rokkas T, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71(9):1724–1762.`,
    `Søreide K, Thorsen K, Harrison EM, et al. Perforated peptic ulcer. Lancet. 2015;386(10000):1288–1298.`,
    `Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Ann Surg. 1987;205(1):22–26.`,
    `Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356(9238):1318–1321.`,
    `Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899–917.`,
    `Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11–21.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.`,
    `Eisenberg D, Shikora SA, Aarts E, et al. 2022 American Society for Metabolic and Bariatric Surgery (ASMBS) and International Federation for the Surgery of Obesity and Metabolic Disorders (IFSO): Indications for Metabolic and Bariatric Surgery. Surg Obes Relat Dis. 2022;18(12):1345–1356.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old woman has had heartburn and regurgitation for eight years. Omeprazole 20 mg daily controls heartburn, but she still has nocturnal regurgitation with cough and wishes to stop medication. Endoscopy shows a 3 cm sliding hiatal hernia and Los Angeles grade B oesophagitis. Before offering laparoscopic fundoplication, which investigation is most important?`,
      options: [
        `Barium meal and follow-through`,
        `CT scan of the chest and abdomen`,
        `High-resolution oesophageal manometry`,
        `Serum gastrin concentration`,
        `Gastric emptying scintigraphy in all patients`,
      ],
      correctAnswer: 2,
      explanation: `Manometry is mandatory before antireflux surgery to exclude achalasia and severe hypomotility, in which a fundoplication would cause severe dysphagia, and to place pH catheters correctly. Grade B oesophagitis supports GORD, and ambulatory pH monitoring may also be used, but manometry is the key safety test. A barium follow-through examines the small bowel and is irrelevant. CT has no role in benign reflux. Serum gastrin is only needed when Zollinger–Ellison syndrome is suspected, and gastric emptying studies are reserved for patients with symptoms of gastroparesis.`,
    },
    {
      id: 'q2',
      question: `A 32-year-old teacher has a three-year history of dysphagia to both solids and liquids, regurgitation of undigested food at night and modest weight loss. Endoscopy shows a dilated oesophagus with retained food and no mucosal lesion; the scope passes the GOJ with gentle pressure. Barium swallow shows a smooth tapering narrowing at the GOJ. Which test confirms the diagnosis?`,
      options: [
        `High-resolution manometry showing raised integrated relaxation pressure with absent peristalsis`,
        `24-hour pH study showing acid exposure time above 6%`,
        `Endoscopic ultrasound showing a thickened muscularis propria`,
        `CT scan showing mediastinal lymphadenopathy`,
        `Serology for Trypanosoma cruzi`,
      ],
      correctAnswer: 0,
      explanation: `The history and bird's beak appearance suggest achalasia, which is confirmed by manometry: incomplete LOS relaxation (raised IRP) with absent peristalsis, also allowing Chicago subtyping. A pH study is designed for reflux; achalasia may give false-positive acid readings from fermentation of retained food. Endoscopic ultrasound and CT help exclude pseudoachalasia in older patients with a short history but do not diagnose achalasia. Chagas serology is relevant only for patients from endemic South American regions.`,
    },
    {
      id: 'q3',
      question: `A 58-year-old man develops severe lower chest and upper abdominal pain after an episode of forceful vomiting following a party. He is sweaty with a pulse of 118 per minute, and crepitus is felt in the left supraclavicular fossa. Chest X-ray shows a left pleural effusion and mediastinal gas. What is the most appropriate next investigation?`,
      options: [
        `Barium swallow`,
        `Urgent flexible endoscopy`,
        `Serum troponin and repeat ECG only`,
        `CT of the chest with oral water-soluble contrast`,
        `Serum amylase and abdominal ultrasound`,
      ],
      correctAnswer: 3,
      explanation: `Vomiting, chest pain and surgical emphysema (Mackler's triad) with a left effusion and pneumomediastinum indicate Boerhaave syndrome. CT with oral water-soluble contrast confirms extraluminal gas and contrast, shows collections and guides drainage or surgery. Barium extravasation causes severe mediastinitis and must not be used first. Endoscopy may enlarge the tear and is not the initial diagnostic test, though it is used in some centres during therapy. Cardiac and pancreatic causes should be considered, but they do not explain mediastinal gas and crepitus.`,
    },
    {
      id: 'q4',
      question: `A 3-year-old boy drank from a soft drink bottle containing caustic soda solution kept for soap making, 6 hours ago. He is drooling but has no stridor; there are no burns in his mouth. Vital signs are stable. What is the most appropriate management?`,
      options: [
        `Induce vomiting and give milk to neutralise the alkali`,
        `Admit, keep nil by mouth, resuscitate and arrange endoscopy within 12–48 hours`,
        `Pass a nasogastric tube blindly to aspirate the stomach contents`,
        `Discharge home because the absence of oral burns excludes significant injury`,
        `Begin oesophageal bougie dilatation on the next day to prevent stricture`,
      ],
      correctAnswer: 1,
      explanation: `Drooling after caustic ingestion suggests significant injury, and the absence of oral burns does not exclude severe oesophageal damage. The child is admitted, kept nil by mouth with intravenous fluids and analgesia, and endoscopy is performed within 12–48 hours to grade the injury (Zargar) and guide feeding. Induced vomiting re-exposes the oesophagus, and neutralisation causes heat injury. Blind tube passage risks perforation. Dilatation is not started during the acute phase, when the wall is softest; strictures form from about the third week.`,
    },
    {
      id: 'q5',
      question: `A 64-year-old man with progressive dysphagia has a biopsy-proven adenocarcinoma whose centre lies 3 cm above the anatomical GOJ, arising in Barrett's mucosa. CT and PET show thickening with two enlarged periesophageal nodes and no distant disease. He is fit. Which is the most appropriate treatment plan?`,
      options: [
        `Endoscopic submucosal dissection`,
        `Palliative self-expanding metal stent`,
        `Total gastrectomy with D2 lymphadenectomy alone`,
        `Definitive radiotherapy alone`,
        `Neoadjuvant chemoradiotherapy or perioperative chemotherapy followed by Ivor Lewis oesophagectomy`,
      ],
      correctAnswer: 4,
      explanation: `This is a Siewert type I junctional adenocarcinoma, locally advanced (node positive) and resectable in a fit patient. Standard care is multimodal: perioperative FLOT (favoured for adenocarcinoma since the ESOPEC trial) or neoadjuvant chemoradiotherapy as in CROSS, followed by oesophagectomy, typically Ivor Lewis with an intrathoracic anastomosis. Endoscopic resection is limited to high-grade dysplasia and T1a disease. Stenting is palliative and inappropriate for curable disease. Total gastrectomy suits Siewert type III tumours. Radiotherapy alone is inferior to multimodal treatment for adenocarcinoma.`,
    },
    {
      id: 'q6',
      question: `On the sixth postoperative day after a McKeown oesophagectomy, nasojejunal feeding with a standard formula is started. The right chest drain output rises to 1,400 mL a day of milky fluid. The patient is otherwise well. What is the most likely diagnosis?`,
      options: [
        `Anastomotic leak`,
        `Chylothorax from thoracic duct injury`,
        `Empyema`,
        `Gastric conduit necrosis`,
        `Pulmonary oedema with transudative effusion`,
      ],
      correctAnswer: 1,
      explanation: `Milky drain output that appears or increases when enteral feeding begins is typical of chylothorax after injury to the thoracic duct during mediastinal dissection. It is confirmed by triglycerides in the fluid (above 1.24 mmol/L) or chylomicrons. Treatment is drainage, fat-free or parenteral nutrition and early thoracic duct ligation if high output persists. A leak produces saliva or feed in the drain with sepsis. Empyema is purulent with fever. Conduit necrosis causes profound sepsis. A transudate is clear.`,
    },
    {
      id: 'q7',
      question: `A 27-year-old commercial motorcyclist presents 30 hours after the sudden onset of severe epigastric pain that spread over the whole abdomen. He has taken diclofenac tablets daily for a week for back pain. He is febrile, blood pressure is 86/50 mmHg, and the abdomen is rigid. Erect chest X-ray shows free gas under both hemidiaphragms. What is his Boey score?`,
      options: [
        `0`,
        `1`,
        `2, because of shock and NSAID use`,
        `2, because of shock and delay of more than 24 hours`,
        `3, because of shock, delay and fever`,
      ],
      correctAnswer: 3,
      explanation: `The Boey score has three components: major medical illness, preoperative shock (systolic pressure below 100 mmHg) and delay of more than 24 hours before surgery. This patient has shock and a delay of 30 hours, scoring 2, with substantially increased mortality compared with a score of 0. NSAID use is an important cause and must be stopped, but it is not a component of the score. Fever reflects peritonitis but is not scored. He has no major medical comorbidity, so 3 is incorrect.`,
    },
    {
      id: 'q8',
      question: `At laparotomy for generalised peritonitis, a 40-year-old man has a 6 mm perforation on the anterior wall of the first part of the duodenum with moderate contamination. He has been resuscitated and is stable. What is the most appropriate procedure?`,
      options: [
        `Peritoneal lavage and omental patch repair, followed by H. pylori eradication`,
        `Truncal vagotomy and pyloroplasty incorporating the perforation`,
        `Highly selective vagotomy and omental patch`,
        `Partial gastrectomy with Billroth II reconstruction`,
        `Lavage and drainage alone, leaving the perforation to seal`,
      ],
      correctAnswer: 0,
      explanation: `A small anterior duodenal perforation is managed by thorough lavage and an omental (Graham) patch, followed by PPI therapy, H. pylori eradication and NSAID avoidance, which make recurrence uncommon. Definitive acid-reducing operations such as vagotomy and pyloroplasty or highly selective vagotomy add morbidity and are rarely justified in the PPI era. Partial gastrectomy is reserved for giant perforations or cancer. Drainage without closing the perforation leaves ongoing contamination; non-operative management applies only to sealed perforations without generalised peritonitis.`,
    },
    {
      id: 'q9',
      question: `A 52-year-old woman is admitted with melaena. Pulse is 96 per minute and blood pressure 118/74 mmHg; haemoglobin is 82 g/L. Endoscopy 10 hours after admission shows a 1.5 cm posterior duodenal ulcer with a non-bleeding visible vessel. What is the most appropriate endoscopic management?`,
      options: [
        `No endoscopic treatment; start oral PPI and feed`,
        `Adrenaline injection alone`,
        `Biopsy of the ulcer edge to exclude malignancy`,
        `Immediate referral for surgery without endoscopic therapy`,
        `Adrenaline injection combined with thermal coagulation or clips, then high-dose PPI for 72 hours`,
      ],
      correctAnswer: 4,
      explanation: `A non-bleeding visible vessel (Forrest IIa) carries a high rebleeding risk and requires endoscopic therapy. Dual therapy, adrenaline injection plus a thermal or mechanical method, is more effective than adrenaline alone, which should not be used as monotherapy. High-dose PPI for 72 hours follows. Oral PPI without endoscopic therapy is appropriate only for low-risk stigmata (IIc and III). Duodenal ulcers are rarely malignant, so routine biopsy is unnecessary. Surgery is reserved for failed endoscopic and radiological therapy.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old man presents with haematemesis. He is haemodynamically stable after 1 litre of crystalloid. Haemoglobin is 84 g/L; he has no cardiac disease. The house officer asks how much blood to transfuse. Which strategy is best supported by evidence?`,
      options: [
        `Transfuse to a target haemoglobin of 120 g/L`,
        `Transfuse two units immediately whatever the haemoglobin`,
        `Do not transfuse now; transfuse if haemoglobin falls below 70 g/L, targeting 70–90 g/L`,
        `Give tranexamic acid instead of transfusion`,
        `Give fresh frozen plasma with each unit of red cells`,
      ],
      correctAnswer: 2,
      explanation: `The Villanueva trial showed that a restrictive threshold of 70 g/L, targeting 70–90 g/L, reduced rebleeding and mortality in upper GI bleeding compared with a liberal threshold, particularly in cirrhosis, where over-transfusion raises portal pressure. Patients with ischaemic heart disease or massive bleeding need individual judgement. A target of 120 g/L and automatic transfusion are liberal strategies. Tranexamic acid showed no mortality benefit and increased thrombosis in HALT-IT. Plasma is given only for coagulopathy or massive transfusion.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old man has vomited large volumes of foul, undigested food for three weeks. He has a succussion splash. Serum sodium is 132 mmol/L, potassium 2.6 mmol/L, chloride 82 mmol/L and bicarbonate 38 mmol/L. His urine is acidic. Which mechanism explains the acidic urine?`,
      options: [
        `Renal exchange of hydrogen ions for sodium when potassium is depleted, under aldosterone drive`,
        `Lactic acidosis from tissue hypoperfusion`,
        `Ketoacidosis from starvation`,
        `Renal tubular acidosis caused by hypokalaemia`,
        `Loss of bicarbonate in the vomitus`,
      ],
      correctAnswer: 0,
      explanation: `In gastric outlet obstruction, loss of hydrogen and chloride ions causes metabolic alkalosis. Volume depletion stimulates aldosterone, so the distal nephron retains sodium in exchange for potassium; once potassium is depleted, hydrogen ions are exchanged instead, producing paradoxical aciduria. Lactic acidosis and ketosis cause systemic acidosis, not the high bicarbonate seen here. Renal tubular acidosis is a different disorder. Gastric vomitus contains acid, not bicarbonate; bicarbonate loss would occur with duodenal or pancreatic fluid losses.`,
    },
    {
      id: 'q12',
      question: `For the patient described in the previous question, what is the most appropriate initial fluid regimen?`,
      options: [
        `5% dextrose to correct the sodium slowly`,
        `Hartmann's solution without added potassium`,
        `0.9% sodium chloride with potassium chloride added to the infusion`,
        `Intravenous sodium bicarbonate`,
        `Oral rehydration salts only`,
      ],
      correctAnswer: 2,
      explanation: `Hypochloraemic hypokalaemic alkalosis is saline responsive. Isotonic sodium chloride replaces volume and chloride, allowing the kidney to excrete bicarbonate, and potassium chloride added to the infusion (not given as a bolus) restores potassium. Dextrose alone provides neither sodium nor chloride. Hartmann's contains lactate, which is metabolised to bicarbonate and worsens alkalosis, and it contains too little potassium. Bicarbonate would be dangerous. A patient with complete outlet obstruction cannot absorb oral fluids reliably.`,
    },
    {
      id: 'q13',
      question: `A 62-year-old woman has early satiety and weight loss. Endoscopy shows a rigid, non-distensible stomach with thickened folds and no discrete ulcer; biopsies show signet ring cells. CT shows diffuse gastric wall thickening without visible metastases. What is the most important next step before planning surgery?`,
      options: [
        `Distal gastrectomy with a 3 cm margin`,
        `H. pylori eradication and repeat endoscopy in eight weeks`,
        `Palliative gastrojejunostomy`,
        `Endoscopic submucosal dissection`,
        `Staging laparoscopy with peritoneal washings`,
      ],
      correctAnswer: 4,
      explanation: `This is diffuse-type (Lauren) gastric cancer with a linitis plastica (Borrmann IV) pattern, which has a high risk of occult peritoneal spread that CT often misses. Staging laparoscopy with washings is recommended before curative treatment; positive cytology is M1 disease. If resectable, total gastrectomy with D2 lymphadenectomy and perioperative chemotherapy is needed, not distal gastrectomy with a narrow margin. Eradication treats MALT lymphoma, not adenocarcinoma. Gastrojejunostomy is palliative. Endoscopic resection is only for small differentiated early cancers.`,
    },
    {
      id: 'q14',
      question: `A 2.5 cm adenocarcinoma of the gastric antrum, staged T3 N1 M0 after negative staging laparoscopy, is treated with perioperative FLOT chemotherapy. Which operation is most appropriate?`,
      options: [
        `Total gastrectomy with D1 lymphadenectomy`,
        `Distal (subtotal) gastrectomy with D2 lymphadenectomy and Roux-en-Y or Billroth reconstruction`,
        `Wedge resection of the tumour with 1 cm margins`,
        `Distal gastrectomy with D2 lymphadenectomy plus routine splenectomy and distal pancreatectomy`,
        `Gastrojejunostomy alone`,
      ],
      correctAnswer: 1,
      explanation: `An antral tumour can be removed by distal gastrectomy with an adequate proximal margin, and a D2 lymphadenectomy is standard; the Dutch D1D2 trial showed fewer locoregional recurrences and cancer-related deaths with D2 when the spleen and pancreas were preserved. Total gastrectomy is unnecessary for distal tumours, and a D1 dissection is inadequate for node-positive disease. Wedge resection suits GISTs, not adenocarcinoma. Routine splenectomy and pancreatectomy increased morbidity and mortality in the trials. Gastrojejunostomy is palliative only.`,
    },
    {
      id: 'q15',
      question: `Two years after a total gastrectomy for cancer, a 58-year-old man has fatigue, numbness of his feet and unsteady gait. Haemoglobin is 88 g/L with a mean cell volume of 112 fL. Which treatment is most appropriate?`,
      options: [
        `Oral iron sulphate 200 mg three times daily`,
        `Oral folic acid 5 mg daily alone`,
        `Blood transfusion and observation`,
        `Intramuscular hydroxocobalamin, then lifelong maintenance every three months`,
        `Oral cyanocobalamin 50 micrograms daily`,
      ],
      correctAnswer: 3,
      explanation: `Total gastrectomy removes all parietal cells and therefore intrinsic factor, so vitamin B12 cannot be absorbed and deficiency develops after liver stores are exhausted. Macrocytic anaemia with peripheral neuropathy and ataxia suggests subacute combined degeneration. Treatment is intramuscular hydroxocobalamin (loading, then 1 mg every three months for life). Folic acid alone can worsen neurological damage. Iron treats microcytic anaemia. Transfusion does not correct the deficiency. Low-dose oral B12 is inadequate without intrinsic factor.`,
    },
    {
      id: 'q16',
      question: `A woman who had a distal gastrectomy with Billroth II reconstruction reports sweating, tremor and confusion about two hours after meals rich in sweet foods. Symptoms resolve when she eats a biscuit. What is the mechanism?`,
      options: [
        `Rapid entry of hyperosmolar chyme drawing fluid into the jejunum`,
        `Obstruction of the afferent loop with accumulation of bile`,
        `Reactive hypoglycaemia from excessive insulin release after rapid glucose absorption`,
        `Bile reflux gastritis`,
        `Vitamin B12 deficiency`,
      ],
      correctAnswer: 2,
      explanation: `Symptoms 1–3 hours after a sugary meal, relieved by eating, describe late dumping: rapid glucose absorption causes hyperglycaemia, excessive insulin and incretin release and then hypoglycaemia. Treatment is dietary modification, acarbose and occasionally octreotide. Hyperosmolar fluid shifts cause early dumping within 30 minutes, with cramps, diarrhoea and vasomotor symptoms. Afferent loop syndrome causes pain relieved by bilious vomiting. Bile reflux gastritis causes burning pain and bilious vomiting. B12 deficiency develops slowly and is unrelated to meals.`,
    },
    {
      id: 'q17',
      question: `A 38-year-old woman had a laparoscopic Roux-en-Y gastric bypass 18 months ago and has lost 40 kg. She presents with intermittent colicky central abdominal pain for two days. Examination shows mild tenderness only. CT shows a swirled appearance of the mesenteric vessels. What is the most appropriate management?`,
      options: [
        `Urgent diagnostic laparoscopy`,
        `Nasogastric decompression and observation for 72 hours`,
        `Upper GI endoscopy to look for a marginal ulcer`,
        `Discharge with analgesia and outpatient review`,
        `Treat as biliary colic and arrange cholecystectomy`,
      ],
      correctAnswer: 0,
      explanation: `Colicky pain with few signs after gastric bypass, especially after major weight loss, suggests an internal hernia through Petersen's space or a mesenteric defect. The mesenteric swirl sign supports it, and a normal CT does not exclude it. Delay can cause infarction of a long segment of bowel, so prompt laparoscopy with reduction and closure of defects is indicated. Conservative management of presumed adhesive obstruction is dangerous in this setting. Marginal ulcer and gallstones occur after bypass but do not explain the CT finding.`,
    },
    {
      id: 'q18',
      question: `A 45-year-old woman with BMI 38 kg/m², type 2 diabetes and severe erosive reflux (Los Angeles grade C) on maximal PPI asks for bariatric surgery. Which operation is most appropriate?`,
      options: [
        `Sleeve gastrectomy`,
        `Adjustable gastric band`,
        `Nissen fundoplication alone`,
        `Roux-en-Y gastric bypass`,
        `Biliopancreatic diversion with duodenal switch`,
      ],
      correctAnswer: 3,
      explanation: `Roux-en-Y gastric bypass is the preferred bariatric operation for patients with significant reflux, because it diverts bile and reduces the acid-producing pouch, and it has a strong effect on type 2 diabetes. Sleeve gastrectomy often worsens reflux and may lead to Barrett's change. Gastric bands have poor long-term results. Fundoplication in a patient with obesity has a higher failure rate and does not treat the obesity or diabetes. Duodenal switch causes more malnutrition and is reserved for very high BMI.`,
    },
    {
      id: 'q19',
      question: `A 35-year-old man has recurrent dyspepsia. Biopsies show a duodenal ulcer and H. pylori infection. He is treated with a 14-day bismuth quadruple regimen. When and how should eradication be confirmed?`,
      options: [
        `H. pylori serology one week after finishing treatment`,
        `Urea breath test at least four weeks after treatment, off PPI for two weeks`,
        `Rapid urease test at endoscopy while still taking PPI`,
        `No testing is needed after a bismuth regimen`,
        `Stool antigen test on the last day of antibiotics`,
      ],
      correctAnswer: 1,
      explanation: `Test of cure should use a test of active infection, the urea breath test or a monoclonal stool antigen test, performed at least four weeks after antibiotics and after PPI has been stopped for two weeks, to avoid false negatives from suppressed bacterial load. Serology remains positive for months after eradication and cannot confirm cure. A urease test on PPI and a stool test on the last day of antibiotics are both prone to false-negative results. Confirmation is recommended for all patients, especially those with ulcers.`,
    },
    {
      id: 'q20',
      question: `A 70-year-old man on aspirin and clopidogrel presents with haematemesis. After endoscopic dual therapy for a bleeding gastric ulcer and 48 hours of stability, he rebleeds with a fall in blood pressure. Interventional radiology is not available. What is the most appropriate next step?`,
      options: [
        `Start tranexamic acid infusion and observe`,
        `Insert a Sengstaken–Blakemore tube`,
        `Increase the PPI infusion rate and transfuse to haemoglobin 120 g/L`,
        `Give terlipressin`,
        `Repeat endoscopic therapy, proceeding to surgery if it fails`,
      ],
      correctAnswer: 4,
      explanation: `Rebleeding after initial endoscopic haemostasis is managed first by a second endoscopic attempt, which controls bleeding in many patients with fewer complications than surgery. If it fails and embolisation is unavailable, surgery to under-run or excise the bleeding ulcer is required, with biopsy because it is gastric. Tranexamic acid is not beneficial. Balloon tamponade and terlipressin are measures for variceal bleeding. Increasing the PPI dose and liberal transfusion do not stop arterial bleeding and delay definitive control.`,
    },
    {
      id: 'q21',
      question: `A 54-year-old man with known hepatitis B cirrhosis vomits fresh blood. Pulse is 120 per minute and blood pressure 90/60 mmHg. After airway assessment and intravenous access, which combination should be started before endoscopy?`,
      options: [
        `Intravenous PPI and tranexamic acid`,
        `Propranolol and oral lactulose`,
        `Vitamin K and fresh frozen plasma to normalise the INR`,
        `Terlipressin and prophylactic intravenous antibiotics`,
        `Immediate Sengstaken–Blakemore tube insertion`,
      ],
      correctAnswer: 3,
      explanation: `Suspected variceal bleeding in cirrhosis is treated with a vasoactive drug (terlipressin 2 mg intravenously four-hourly, or octreotide) and prophylactic antibiotics such as ceftriaxone, which reduce rebleeding, infection and mortality, followed by endoscopic band ligation. Beta-blockers are for secondary prophylaxis and are contraindicated in shock. Tranexamic acid is not recommended. The INR poorly reflects bleeding risk in cirrhosis, and large plasma volumes raise portal pressure. Balloon tamponade is a bridge for uncontrolled bleeding, not first-line therapy.`,
    },
    {
      id: 'q22',
      question: `A 70-year-old woman has postprandial chest pain, early satiety and iron deficiency anaemia. Barium meal shows the GOJ above the diaphragm with most of the stomach lying in the chest beside the oesophagus. How is this hernia classified?`,
      options: [
        `Type III, mixed paraoesophageal hernia`,
        `Type I, sliding hernia`,
        `Type II, pure paraoesophageal hernia`,
        `Type IV hernia`,
        `Morgagni hernia`,
      ],
      correctAnswer: 0,
      explanation: `When both the GOJ and a large part of the stomach lie above the diaphragm, the hernia is type III (mixed), the commonest paraoesophageal type in elderly patients. Iron deficiency may come from Cameron erosions. In a type I sliding hernia only the GOJ and cardia move up. In type II the GOJ stays in place while the fundus herniates. Type IV includes other organs such as colon or spleen. A Morgagni hernia is a congenital anterior retrosternal defect, unrelated to the oesophageal hiatus.`,
    },
    {
      id: 'q23',
      question: `A 48-year-old man had an omental patch repair for a perforated prepyloric ulcer four days ago. Histology of an edge biopsy shows a moderately differentiated adenocarcinoma. What is the most appropriate next step?`,
      options: [
        `Immediate re-laparotomy for total gastrectomy`,
        `H. pylori eradication and repeat endoscopy in six months`,
        `Recovery from the emergency, then full staging and multidisciplinary planning for definitive treatment`,
        `Palliative care only, because a perforated cancer is incurable`,
        `Endoscopic submucosal dissection of the tumour`,
      ],
      correctAnswer: 2,
      explanation: `About one in ten or fewer gastric perforations is malignant, which is why every gastric perforation is biopsied. When cancer is found after a patch repair, the patient should recover from peritonitis, then undergo staging (CT, endoscopy and staging laparoscopy) and multidisciplinary planning, often followed by gastrectomy with D2 lymphadenectomy with or without perioperative chemotherapy. Immediate resection in a recovering septic patient adds risk without staging. Perforation does not by itself make the disease incurable. Endoscopic resection is inappropriate for a perforated tumour.`,
    },
    {
      id: 'q24',
      question: `A 55-year-old woman has a 6 cm smooth submucosal mass in the gastric body found during investigation of melaena. Endoscopic biopsy shows spindle cells positive for CD117 and DOG1. CT shows no metastases. What is the most appropriate surgical treatment?`,
      options: [
        `Total gastrectomy with D2 lymphadenectomy`,
        `Endoscopic enucleation of the mass`,
        `Radiotherapy followed by surveillance`,
        `Chemotherapy with ECF and no surgery`,
        `Complete resection with clear margins, avoiding tumour rupture, without formal lymphadenectomy`,
      ],
      correctAnswer: 4,
      explanation: `CD117 and DOG1 positive spindle cell tumours are GISTs. The aim is complete (R0) resection, usually wedge or partial gastrectomy, with an intact pseudocapsule because rupture greatly increases recurrence. Lymphadenectomy is unnecessary because nodal spread is rare. Adjuvant imatinib is given for high-risk tumours, and a 6 cm tumour may need it depending on mitotic rate. D2 gastrectomy is for adenocarcinoma. Endoscopic enucleation of a large GIST risks rupture and positive margins. GISTs are resistant to radiotherapy and conventional chemotherapy.`,
    },
    {
      id: 'q25',
      question: `An 8-year-old girl is referred with progressive dysphagia six months after accidentally drinking caustic soda. Barium swallow shows a 6 cm stricture in the middle third of the oesophagus. What is the most appropriate first-line treatment?`,
      options: [
        `Immediate colonic interposition`,
        `Serial endoscopic or bougie dilatation, with oesophageal replacement if the stricture proves refractory`,
        `Oesophageal stenting with a permanent metal stent`,
        `High-dose oral steroids to soften the stricture`,
        `Feeding gastrostomy for life without further treatment`,
      ],
      correctAnswer: 1,
      explanation: `Corrosive strictures are treated first with repeated dilatation, using bougies (often over a guidewire, or by retrograde dilatation through a gastrostomy) or balloons. Many children achieve adequate swallowing, although several sessions are usually needed. Oesophageal replacement with stomach or colon is reserved for refractory strictures, perforation or failure of dilatation. Permanent metal stents are unsuitable for benign disease in children. Steroids have not been shown to prevent or soften strictures. Lifelong gastrostomy abandons a treatable child; long-term cancer surveillance is also needed.`,
    },
  ],
};

export default article;
