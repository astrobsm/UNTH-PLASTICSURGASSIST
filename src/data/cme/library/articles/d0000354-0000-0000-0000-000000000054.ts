import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Peptic Ulcer Disease: From Pathophysiology to Complications',

  overview: `Peptic ulcer disease (PUD) is one of the oldest problems in surgery and one whose management has changed more radically in living memory than almost any other. Forty years ago the surgical registrar at a teaching hospital performed vagotomies and partial gastrectomies on elective lists every week. Since the discovery of Helicobacter pylori by Marshall and Warren in the early 1980s and the arrival of proton pump inhibitors (PPIs), uncomplicated peptic ulcer has become a medical disease that is cured, not merely controlled, by a short course of antibiotics and acid suppression. Elective ulcer surgery has almost vanished.

The surgeon has not left the story, however. The complications of peptic ulcer, namely **bleeding, perforation and gastric outlet obstruction**, still fill our emergency theatres. On our wards the typical patients are familiar: the young trader who presents 36 hours after a sudden epigastric pain with a rigid abdomen and gas under the diaphragm; the elderly man on diclofenac and herbal remedies for knee pain who collapses with melaena; the woman who has vomited undigested food for two months and arrives dehydrated, alkalotic and wasted. Each of these patients needs a surgeon who understands the physiology of acid, the biology of H. pylori and the pharmacology of NSAIDs, and who can choose between endoscopy, radiology and the knife.

This lecture moves from definitions and epidemiology, through the anatomy and physiology of the stomach and duodenum, to the pathogenesis of ulceration. It then covers the classification of ulcers, clinical features, investigations and the medical treatment of uncomplicated disease, including H. pylori eradication. The larger part is devoted to the three surgical complications, with risk scores, management algorithms and operative technique, followed by the classical elective operations and their late sequelae (which still appear in examinations and in our clinics), special groups, and the realities of practice in a resource-limited setting such as ours.`,

  learningObjectives: [
    'Define peptic ulcer disease and describe its global and West African epidemiology, including the changing relative importance of H. pylori and NSAIDs.',
    'Explain the physiology of gastric acid secretion and mucosal defence, and how H. pylori, NSAIDs and gastrinoma disturb this balance to cause ulceration.',
    'Classify gastric ulcers by the modified Johnson system and bleeding ulcers by the Forrest classification, and use the Glasgow–Blatchford, Rockall and Boey scores in clinical decisions.',
    'Select and interpret appropriate investigations, including endoscopy with biopsy and the invasive and non-invasive tests for H. pylori, recognising the causes of false-negative results.',
    'Prescribe evidence-based H. pylori eradication and ulcer-healing regimens, and plan prophylaxis for patients who must continue NSAIDs or antiplatelet agents.',
    'Manage bleeding, perforated and obstructing peptic ulcers using stepwise algorithms that integrate resuscitation, endoscopy, interventional radiology and surgery.',
    'Describe the operative principles of omental patch repair, under-running of a bleeding duodenal ulcer, and the procedures for gastric outlet obstruction.',
    'Recognise the late sequelae of gastric surgery and adapt management to children, the elderly, pregnant women and resource-limited settings.',
  ],

  sections: [
    {
      title: 'Definitions, History and Epidemiology',
      content: `A **peptic ulcer** is a breach in the mucosa of the gastrointestinal tract, exposed to acid and pepsin, that extends through the muscularis mucosae into the submucosa or deeper. This depth criterion separates an ulcer from an **erosion**, which is confined to the mucosa and heals without scarring. Ulcers are usually at least 5 mm in diameter at endoscopy; smaller breaches are generally called erosions.

Peptic ulcers occur wherever acid-secreting mucosa or acid itself is found: the stomach and first part of the duodenum most commonly, but also the lower oesophagus, the jejunum after a gastroenterostomy (stomal or marginal ulcer), the distal duodenum and jejunum in Zollinger–Ellison syndrome, and ectopic gastric mucosa in a Meckel's diverticulum.`,
      subsections: [
        {
          title: 'A short history that explains current practice',
          content: `- In the nineteenth and early twentieth centuries, ulcer was treated by bed rest, milk diets and antacids; perforation was the leading surgical emergency of the upper abdomen.
- Billroth performed the first successful distal gastrectomy for cancer in 1881, and partial gastrectomy became the standard operation for ulcer.
- Dragstedt popularised truncal vagotomy in the 1940s, based on the principle "no acid, no ulcer". Because vagotomy paralyses the pylorus, it was combined with a drainage procedure.
- Highly selective (parietal cell) vagotomy was developed in the late 1960s and early 1970s to denervate only the acid-secreting body while preserving antral motility.
- H2-receptor antagonists (cimetidine, 1970s) and PPIs (omeprazole, late 1980s) made medical healing reliable, but ulcers recurred after stopping therapy.
- In 1982–1984 Marshall and Warren cultured and described H. pylori. Eradication was shown to prevent recurrence, converting PUD into a curable infection. They received the Nobel Prize in 2005.
- The result is that elective ulcer surgery is now rare, and surgery is reserved almost entirely for complications.`,
        },
        {
          title: 'Global epidemiology',
          content: `- The lifetime prevalence of PUD in the general population has been estimated at around 5–10%, with annual incidence falling in high-income countries over the past three decades as H. pylori prevalence declines.
- The proportion of ulcers caused by NSAIDs and aspirin is rising, particularly in older people, and these ulcers are more likely to present with complications rather than pain.
- Complications have not fallen in parallel with uncomplicated disease. Bleeding remains the most common complication and the leading cause of non-variceal upper gastrointestinal haemorrhage; perforation is less common but carries the highest mortality.
- Mortality from complicated PUD is concentrated in the elderly and in patients with major comorbidity.
- H. pylori and NSAID-negative ("idiopathic") ulcers now form a recognisable minority in low-prevalence countries and carry a worse prognosis.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `- H. pylori infection is acquired in childhood, and studies from Nigeria and other West African countries consistently report high prevalence in adults, often well above half of those tested. Reported figures vary widely with the population and test used, so local data should be interpreted cautiously.
- Despite this, the relationship between infection and disease is not simple. The so-called **"African enigma"** describes the observation that a very high prevalence of H. pylori in Africa has not been matched by equally high rates of gastric cancer. Whether this reflects true biology, under-diagnosis or host and strain factors is still debated.
- In our practice, the uncontrolled over-the-counter use of NSAIDs (diclofenac, piroxicam, ibuprofen, aspirin-containing analgesic powders) and of unregulated herbal preparations is an important contributor to ulcer complications.
- Perforated peptic ulcer is a frequent cause of generalised peritonitis in Nigerian surgical series, typically in young and middle-aged men, often presenting late after self-medication. Late presentation is the dominant driver of morbidity and mortality in our setting.
- Endoscopy services are concentrated in tertiary centres, and many patients are treated empirically for "ulcer" without ever having had a diagnosis confirmed. This makes the surgeon's role in diagnosis, as well as treatment, more important.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy of the Stomach and Duodenum',
      content: `A surgeon who manages ulcer complications must know the blood supply, the vagal innervation and the relations of the stomach and duodenum. These determine where ulcers bleed, where they perforate and what structures are at risk at operation.`,
      subsections: [
        {
          title: 'Regions of the stomach',
          content: `- **Cardia** around the gastro-oesophageal junction, **fundus** above it, **body** (corpus) forming the bulk, and the **antrum** and **pylorus** distally. The angular incisura on the lesser curve marks the junction of body and antrum.
- The body and fundus contain the **oxyntic glands**: parietal cells (acid and intrinsic factor), chief cells (pepsinogen) and enterochromaffin-like (ECL) cells (histamine).
- The antrum contains G cells (gastrin) and D cells (somatostatin) and secretes little acid.
- The junction of antral and oxyntic mucosa on the lesser curve is where most benign gastric ulcers arise, because this transitional zone is the most vulnerable to injury.`,
        },
        {
          title: 'Arterial supply and the bleeding ulcer',
          content: `| Artery | Origin | Territory | Ulcer relevance |
|---|---|---|---|
| Left gastric | Coeliac trunk | Upper lesser curve | High lesser curve (Type IV) ulcers |
| Right gastric | Common hepatic or proper hepatic | Lower lesser curve | Lesser curve ulcers |
| Gastroduodenal (GDA) | Common hepatic | Runs behind first part of duodenum | Posterior duodenal ulcers erode it, causing massive bleeding |
| Right gastroepiploic | GDA | Greater curve | Greater curve ulcers |
| Left gastroepiploic and short gastrics | Splenic | Fundus and upper greater curve | Rarely involved |

The **gastroduodenal artery** passes behind the first part of the duodenum, and a posterior duodenal bulb ulcer can erode directly into it. At operation, three structures must be controlled: the GDA above the ulcer, the GDA below it (where it gives the right gastroepiploic artery), and the transverse pancreatic branch medially. Anterior duodenal ulcers, by contrast, have nothing behind them but the peritoneal cavity, so they **perforate**.`,
        },
        {
          title: 'Vagal innervation',
          content: `- The **anterior (left) vagal trunk** lies on the front of the oesophagus and gives a hepatic branch and the anterior nerve of Latarjet along the lesser curve.
- The **posterior (right) vagal trunk** lies behind the oesophagus and gives the coeliac branch and the posterior nerve of Latarjet. The "criminal nerve of Grassi", a high branch of the posterior trunk to the fundus, is a classic cause of incomplete vagotomy.
- The terminal branches of the nerves of Latarjet fan out on the antrum as the **"crow's foot"**, which controls antral motility and pyloric relaxation. Highly selective vagotomy preserves the crow's foot.
- Vagal (acetylcholine) stimulation drives acid secretion directly and through gastrin release, which is why vagotomy reduces acid output.`,
        },
        {
          title: 'The duodenum and its relations',
          content: `- The first part (duodenal bulb) is about 5 cm long and the site of over 90% of duodenal ulcers.
- Posterior relations of the first part include the GDA, the common bile duct and the portal vein. Deep posterior ulcers may penetrate into the pancreas, producing back pain and raised amylase, and scarring may distort the bile duct.
- The first 2–3 cm is intraperitoneal and mobile; beyond that it is retroperitoneal. Kocher's manoeuvre mobilises the second part to allow tension-free repair or pyloroplasty.`,
        },
      ],
    },
    {
      title: 'Physiology of Acid Secretion and Mucosal Defence',
      content: `Ulceration results from an imbalance between **aggressive factors** (acid, pepsin, H. pylori, NSAIDs, bile) and **defensive factors** (mucus, bicarbonate, mucosal blood flow, prostaglandins, epithelial renewal). Duodenal ulcers are usually driven by increased aggression (acid), while gastric ulcers are more often driven by failure of defence.`,
      subsections: [
        {
          title: 'The parietal cell and its stimuli',
          content: `The final step in acid secretion is the **H+/K+ ATPase (proton pump)** on the canalicular membrane of the parietal cell, which exchanges hydrogen ions for potassium. It is the target of PPIs. Three stimuli act on the parietal cell:

| Stimulant | Source | Receptor | Blocked by |
|---|---|---|---|
| Acetylcholine | Vagal and enteric neurons | Muscarinic M3 | Vagotomy, antimuscarinics |
| Gastrin | Antral G cells | CCK-2 (gastrin) receptor, mainly via ECL cells | Antrectomy |
| Histamine | ECL cells in the body | H2 receptor | H2-receptor antagonists |

Gastrin acts largely by releasing histamine from ECL cells, so histamine is the dominant final paracrine pathway. This explains why H2 blockade is effective even though gastrin and acetylcholine are still present.`,
        },
        {
          title: 'Phases of secretion and inhibition',
          content: `- **Cephalic phase**: sight, smell and thought of food act through the vagus, producing about a third of the meal response.
- **Gastric phase**: distension and peptides in the antrum release gastrin, producing the bulk of meal-stimulated secretion.
- **Intestinal phase**: a small stimulatory component, followed by inhibition as acid, fat and hyperosmolar chyme reach the duodenum (secretin, cholecystokinin and other enterogastrones).
- **Somatostatin** from antral D cells is the key brake: when antral pH falls, somatostatin is released and suppresses gastrin. H. pylori antral gastritis damages D cells and removes this brake.`,
        },
        {
          title: 'Mucosal defence',
          content: `- **Mucus–bicarbonate barrier**: a gel layer with bicarbonate secreted beneath it maintains a near-neutral pH at the epithelial surface even when luminal pH is below 2.
- **Prostaglandins (mainly PGE2 and PGI2)** produced by cyclo-oxygenase (COX-1 constitutively) stimulate mucus and bicarbonate secretion, maintain mucosal blood flow and reduce acid secretion.
- **Mucosal blood flow** removes back-diffusing acid and supplies bicarbonate; shock and hypoperfusion therefore cause stress ulceration.
- **Epithelial restitution** allows rapid migration of cells to cover superficial defects within hours.
- The **duodenal mucosa** secretes bicarbonate from Brunner's glands and is protected by alkaline pancreatic and biliary secretion. Patients with duodenal ulcer have reduced proximal duodenal bicarbonate secretion, which H. pylori may contribute to.`,
        },
      ],
    },
    {
      title: 'Aetiology and Pathogenesis',
      content: `Two causes account for the great majority of peptic ulcers: **H. pylori infection** and **NSAID (including low-dose aspirin) use**. Smoking, alcohol and stress modify risk and impair healing, while hypersecretory states and other rare causes must be sought when ulcers are multiple, distal, refractory or recurrent.

| Cause | Mechanism | Clues |
|---|---|---|
| H. pylori | Gastritis, hypergastrinaemia, duodenal gastric metaplasia | Duodenal or antral ulcer, positive tests, recurrence if untreated |
| NSAIDs and aspirin | COX-1 inhibition and topical injury | Drug history, gastric or antral ulcers, often painless, elderly |
| Zollinger–Ellison syndrome | Gastrinoma causing massive acid hypersecretion | Multiple, post-bulbar or jejunal ulcers, diarrhoea, MEN1 |
| Stress (critical illness) | Mucosal ischaemia | ICU, shock, burns (Curling's), head injury (Cushing's) |
| Other drugs | Steroids with NSAIDs, SSRIs, bisphosphonates, potassium chloride, cocaine | Drug history |
| Rare | Crohn's disease, CMV or herpes infection, malignancy, ischaemia | Atypical appearance; biopsy essential |
| Idiopathic | No identified cause | H. pylori and NSAID negative after careful testing |`,
      subsections: [
        {
          title: 'Biology of Helicobacter pylori',
          content: `- A Gram-negative, microaerophilic, spiral, flagellated bacillus that lives beneath the mucus layer on gastric-type epithelium. It is classified by the International Agency for Research on Cancer as a Group 1 (definite) carcinogen.
- **Urease** converts urea to ammonia and carbon dioxide, buffering acid around the organism. This is the basis of the rapid urease test and the urea breath test.
- **Flagella** allow movement through mucus; adhesins bind it to epithelial cells.
- Virulence factors include **CagA** (cytotoxin-associated gene A, delivered into host cells by a type IV secretion system, strongly associated with ulcer and cancer) and **VacA** (vacuolating cytotoxin).
- Transmission is person to person (oral–oral or faecal–oral) and largely in childhood, so prevalence is highest where crowding and poor sanitation are common.`,
        },
        {
          title: 'How H. pylori produces two different ulcers',
          content: `The pattern of gastritis determines the outcome:

- **Antral-predominant gastritis** (the usual pattern in duodenal ulcer): inflammation damages antral D cells, somatostatin falls, gastrin rises and the healthy acid-secreting body produces excess acid. The duodenum responds to the acid load by developing **gastric metaplasia**, which H. pylori then colonises. Duodenitis follows, and ulceration develops.
- **Corpus-predominant (pangastritis) with atrophy**: parietal cell mass is lost, acid output is low or normal, and the inflamed mucosa is vulnerable. This pattern produces **gastric ulcers**, intestinal metaplasia and, in some, gastric adenocarcinoma.
- Only a minority (estimates are around 10–20% over a lifetime) of infected people ever develop an ulcer. Host factors (genetic polymorphisms of inflammatory cytokines), strain virulence (CagA status) and environment (smoking, NSAIDs) decide who does.
- Eradication heals the gastritis, normalises gastrin and acid output in most patients, and reduces the recurrence of duodenal ulcer dramatically.
- Beyond ulcer, chronic infection is linked to **gastric adenocarcinoma** and to low-grade **gastric MALT lymphoma**; localised H. pylori-positive MALT lymphoma regresses after eradication alone in most patients. This is a further reason why every gastric ulcer is biopsied.`,
        },
        {
          title: 'NSAIDs and aspirin',
          content: `- **Systemic effect**: inhibition of COX-1 reduces mucosal prostaglandins, impairing mucus, bicarbonate and blood flow. This is why ulceration occurs even with parenteral or rectal NSAIDs, and why enteric coating does not prevent ulcers.
- **Topical effect**: weak acids are trapped in epithelial cells in the acid stomach, causing direct injury.
- Antiplatelet effect of aspirin (and other NSAIDs) increases the risk that an ulcer will bleed.
- NSAID ulcers are more often gastric (particularly antral), frequently **painless** because of the analgesic effect, and commonly present for the first time with bleeding or perforation.

**Risk factors for NSAID-associated ulcer complications**

- Age over 65 years
- Previous peptic ulcer, especially a complicated one
- High dose or more than one NSAID (including aspirin)
- Concomitant anticoagulants, other antiplatelet agents, corticosteroids or SSRIs
- Serious comorbidity (cardiovascular, renal, hepatic disease)
- Co-existing H. pylori infection, which has an additive effect`,
        },
        {
          title: 'Zollinger–Ellison syndrome',
          content: `- A **gastrinoma** (usually in the pancreas or duodenal wall) secretes gastrin autonomously, causing massive acid hypersecretion. Most lie within the **gastrinoma triangle**, bounded by the junction of cystic and common bile ducts, the junction of the second and third parts of the duodenum, and the junction of the neck and body of the pancreas.
- Roughly one in four patients has **multiple endocrine neoplasia type 1 (MEN1)**, so calcium, parathyroid hormone and prolactin should be checked.
- Suspect it with multiple ulcers, ulcers beyond the duodenal bulb or in the jejunum, ulcers refractory to standard therapy or recurring after surgery, ulcer with chronic diarrhoea (acid inactivates pancreatic enzymes and damages mucosa), prominent gastric folds, or ulcer without H. pylori or NSAIDs.
- Diagnosis: a fasting serum gastrin more than ten times the upper limit of normal with gastric pH below 2 is diagnostic. Equivocal cases need a secretin stimulation test. PPIs raise gastrin and must be interpreted with care; stopping them in a patient with a gastrinoma can be dangerous and should be supervised.
- Localisation: CT, somatostatin receptor imaging (Ga-68 DOTATATE PET where available) and endoscopic ultrasound.
- Treatment: high-dose PPI controls acid; surgical resection offers cure for sporadic localised tumours.`,
        },
        {
          title: 'Smoking, alcohol, diet and stress',
          content: `- **Smoking** increases ulcer incidence, delays healing, increases recurrence and raises the risk of complications. Cessation should be advised to every patient.
- **Alcohol** in high concentration damages gastric mucosa and causes erosions, but its role in chronic ulcer is less certain.
- **Diet**: spicy food, pepper and particular foods have not been shown to cause ulcers. Patients need not follow bland diets; they should avoid foods that provoke their own symptoms.
- **Psychological stress** may aggravate symptoms, but physiological stress (critical illness) is the important cause of acute stress ulceration.`,
        },
      ],
    },
    {
      title: 'Pathology and Classification of Ulcers',
      content: `The classic chronic peptic ulcer is round or oval, punched out, with a clean base, straight walls and flat, slightly raised edges. Mucosal folds radiate to the edge. Histologically, the base has four layers: surface fibrinous exudate and debris, a zone of neutrophilic inflammation, granulation tissue, and fibrous scar replacing the muscularis propria. Arteries in the base may show endarteritis, but an artery exposed in the base of a deep ulcer can be eroded and bleed. Chronic healing with fibrosis causes deformity and stenosis.

A malignant ulcer, by contrast, typically has heaped, irregular, rolled edges, a necrotic and nodular base, and folds that stop short of the edge, are clubbed or fused. **Appearance alone is never sufficient**: every gastric ulcer must be biopsied.`,
      subsections: [
        {
          title: 'Duodenal versus gastric ulcer',
          content: `| Feature | Duodenal ulcer | Gastric ulcer |
|---|---|---|
| Relative frequency | More common (historically around 4 times) | Less common |
| Typical age | 30–50 years | Over 50 years |
| Sex | Male predominance | Less marked |
| Acid output | Normal or increased | Normal or reduced (except Types II and III) |
| H. pylori association | Very strong | Strong, but NSAIDs more prominent |
| Pain and food | Pain when hungry and at night, relieved by food | Pain often provoked by food |
| Weight | Often maintained | Weight loss common (fear of eating) |
| Malignancy | Almost never | A malignant ulcer may mimic a benign one: biopsy every ulcer |
| Follow-up endoscopy | Not routinely needed if uncomplicated and symptoms resolve | Recommended to confirm healing and re-biopsy |
| Typical complication sites | Anterior wall perforates; posterior wall bleeds (GDA) | Lesser curve bleeds (left gastric); can perforate |

The classic symptom distinctions are unreliable in an individual patient; they are useful for examinations and as general tendencies only.`,
        },
        {
          title: 'Modified Johnson classification of gastric ulcer',
          content: `| Type | Site | Acid secretion | Surgical relevance |
|---|---|---|---|
| I | Lesser curve at the incisura (body–antrum junction) | Low or normal | Most common type; distal gastrectomy with Billroth I if surgery needed |
| II | Body of stomach combined with duodenal ulcer | High | Behaves like duodenal ulcer; acid reduction needed |
| III | Prepyloric (within about 2–3 cm of pylorus) | High | Behaves like duodenal ulcer |
| IV | High on lesser curve near the gastro-oesophageal junction | Low or normal | Technically difficult; resection options include the Pauchet procedure or Csendes procedure |
| V | Anywhere in the stomach | Variable | Caused by NSAIDs or aspirin |

The importance of this classification is that Types II and III are acid-driven (so they respond to acid reduction like duodenal ulcer), while Types I and IV are due to impaired mucosal defence.`,
        },
        {
          title: 'Acute stress ulceration',
          content: `- Multiple shallow erosions and ulcers, mainly in the fundus and body, developing within hours to days of major physiological stress.
- **Curling's ulcer**: after major burns, in the stomach or duodenum (classically duodenal).
- **Cushing's ulcer**: after head injury or neurosurgery, associated with vagally mediated acid hypersecretion; these can be deep and can perforate.
- Major risk factors in intensive care are mechanical ventilation for more than 48 hours and coagulopathy; shock, sepsis, renal failure and high-dose steroids add risk.
- Prophylaxis with a PPI or H2-receptor antagonist reduces clinically important bleeding in high-risk ICU patients; trials have not shown a mortality benefit, and prophylaxis should not be continued in low-risk patients or after discharge from intensive care.
- Early enteral feeding is protective.`,
        },
        {
          title: 'Penetration, fistulae and deformity',
          content: `Chronic ulcers that erode through the full thickness of the wall but are walled off by an adjacent organ are said to **penetrate** rather than perforate. This is a fourth, less dramatic complication that still appears in examinations.

- **Posterior duodenal ulcer into the pancreas**: pain becomes constant, radiates to the back and no longer responds to food or antacids; serum amylase may be mildly raised.
- **Gastric ulcer into the left lobe of the liver, the pancreas or the transverse mesocolon**.
- **Fistulae** are rare: choledochoduodenal fistula (air in the biliary tree, often found incidentally), and gastrocolic fistula (classically after a stomal ulcer following gastrojejunostomy, presenting with diarrhoea, weight loss and faeculent eructation or vomiting; carcinoma of the stomach or colon is the more common cause and must be excluded).
- **Deformity from scarring**: the duodenal cap becomes deformed ("trefoil" deformity on barium meal), the pylorus stenoses (gastric outlet obstruction), and a long-standing lesser curve ulcer may contract the body into an **hourglass stomach**.
- Management of penetration is that of the ulcer (PPI, eradication, NSAID withdrawal); fistulae and deformity causing obstruction may require surgery after cancer has been excluded.`,
        },
      ],
    },
    {
      title: 'Clinical Features and Differential Diagnosis',
      content: `Many ulcers, especially NSAID ulcers in the elderly, are silent until a complication occurs. When symptoms are present, the cardinal feature is **epigastric pain**, classically burning or gnawing, periodic and related to meals.`,
      subsections: [
        {
          title: 'Symptoms of uncomplicated ulcer',
          content: `- **Epigastric pain**: localised, often "pointed to" with one finger (pointing sign), burning or gnawing.
- **Periodicity**: episodes lasting weeks, separated by symptom-free months; classical teaching described seasonal exacerbations, but periodicity is an unreliable guide in the individual patient.
- **Relation to food**: duodenal ulcer pain occurs 2–3 hours after meals and at night (waking the patient in the early hours), relieved by food, milk or antacids. Gastric ulcer pain may come on soon after eating.
- **Nausea, bloating and early satiety** are non-specific and overlap with functional dyspepsia.
- **Vomiting** suggests pyloric channel ulcer or obstruction.
- **Back pain** suggests a posterior ulcer penetrating the pancreas.
- **Heartburn** commonly coexists.`,
        },
        {
          title: 'Alarm features',
          content: `The following features in a patient with dyspepsia demand prompt endoscopy to exclude malignancy or complications:

- Age above a locally set threshold (commonly 55–60 years in Western guidelines; many African clinicians use a lower threshold because gastric cancer is often reported at younger ages in African series)
- Unintentional weight loss
- Dysphagia or odynophagia
- Persistent vomiting
- Evidence of bleeding: haematemesis, melaena or iron-deficiency anaemia
- Epigastric mass or abdominal lymphadenopathy (including a Virchow node)
- Family history of upper gastrointestinal cancer
- Jaundice`,
        },
        {
          title: 'Examination',
          content: `- Often normal, apart from epigastric tenderness.
- Look for **pallor** (chronic blood loss), **wasting** and dehydration (obstruction), a **succussion splash** and visible gastric peristalsis moving from left to right (obstruction), and an **epigastric mass** or nodes (carcinoma).
- Check the drug history thoroughly, including over-the-counter analgesics, analgesic powders, steroids, anticoagulants and traditional medicines.`,
        },
        {
          title: 'Differential diagnosis of epigastric pain',
          content: `| Condition | Distinguishing features |
|---|---|
| Functional dyspepsia | Normal endoscopy; symptoms without a structural cause; most common diagnosis in dyspepsia |
| Gastro-oesophageal reflux disease | Retrosternal heartburn, regurgitation, worse lying down |
| Gastric carcinoma | Older, weight loss, anaemia, mass, short history; biopsy of any gastric ulcer |
| Biliary colic and cholecystitis | Right upper quadrant pain radiating to the scapula, after fatty meals; ultrasound shows stones |
| Acute or chronic pancreatitis | Pain radiating to the back, raised amylase or lipase, alcohol or gallstones |
| Myocardial ischaemia | Inferior infarction may present with epigastric pain; always do an ECG in older patients |
| Hepatitis and liver abscess | Tender liver, fever, deranged liver tests |
| Abdominal aortic aneurysm | Elderly, pulsatile mass, back pain |
| Early appendicitis | Periumbilical or epigastric pain migrating to the right iliac fossa |`,
        },
      ],
    },
    {
      title: 'Investigations',
      content: `Investigations aim to confirm the ulcer, exclude malignancy, identify the cause (H. pylori, NSAIDs, hypersecretion) and assess complications.`,
      subsections: [
        {
          title: 'Approach to uninvestigated dyspepsia',
          content: `Most patients with dyspepsia do not have an ulcer, and endoscopy cannot be offered to all of them. A practical algorithm is:

1. Take a full drug history and stop NSAIDs where possible.
2. Look for alarm features (listed in the previous section). Any alarm feature, or age above the locally agreed threshold, means **prompt endoscopy**.
3. In younger patients without alarm features, a **"test and treat"** strategy is recommended by the Maastricht consensus: a non-invasive test for H. pylori (breath test or stool antigen), with eradication if positive. Where H. pylori prevalence is high, as in Nigeria, this is generally preferred to empirical acid suppression alone.
4. If the test is negative, or symptoms persist after successful eradication, give a 4–8 week trial of a PPI.
5. Persistent or recurrent symptoms despite these steps call for endoscopy, partly to reassure and partly to avoid missing an early cancer.

Serology may be used for the initial test where breath or stool tests are unavailable, but it cannot be used to confirm cure.`,
        },
        {
          title: 'Upper gastrointestinal endoscopy',
          content: `- **Oesophagogastroduodenoscopy (OGD)** is the investigation of choice: it is more sensitive than barium studies, allows biopsy and H. pylori testing, and offers treatment for bleeding.
- **Every gastric ulcer must be biopsied**: multiple biopsies (commonly at least 4–6, or more for large ulcers) from the edge and base in all quadrants, because a single biopsy can miss carcinoma or lymphoma.
- Repeat endoscopy at about 8–12 weeks after starting treatment is recommended for gastric ulcers to confirm healing and to re-biopsy any residual ulcer.
- Duodenal ulcers do not usually need biopsy, as malignancy is exceedingly rare.
- During endoscopy, antral and body biopsies can be taken for the rapid urease test and histology.`,
        },
        {
          title: 'Tests for Helicobacter pylori',
          content: `| Test | Type | Strengths | Limitations |
|---|---|---|---|
| Urea breath test (13C or 14C) | Non-invasive | Accurate; detects active infection; test of choice for confirming eradication | False negative with recent PPI, antibiotics or bismuth; 14C involves a small radiation dose |
| Stool antigen test (monoclonal) | Non-invasive | Accurate, cheap, suitable for children; can confirm eradication | Same false negatives; sample handling matters |
| Serology (IgG) | Non-invasive | Not affected by PPI; useful in bleeding or atrophy | Cannot distinguish active from past infection; NOT for test of cure |
| Rapid urease test (CLO test) | Invasive (biopsy) | Quick result in the endoscopy room | False negative in active bleeding and with PPI |
| Histology | Invasive | Shows gastritis, atrophy, metaplasia, lymphoma | Depends on number and site of biopsies |
| Culture and susceptibility | Invasive | Guides therapy after failed eradication | Technically demanding; not widely available |
| Molecular (PCR) | Invasive or stool | Detects clarithromycin resistance mutations | Limited availability |

**Rules to avoid false-negative results**

- Stop PPIs for at least **2 weeks** before testing (H2-receptor antagonists may be used to cover symptoms, ideally stopped shortly before testing).
- Avoid antibiotics and bismuth for at least **4 weeks** before testing.
- Confirm eradication with a breath test or stool antigen at least **4 weeks after** completing antibiotics.
- In acute bleeding, tests may be falsely negative; a negative test during bleeding should be repeated later.`,
        },
        {
          title: 'Blood tests and imaging',
          content: `- **Full blood count**: iron-deficiency anaemia from chronic loss.
- **Urea and electrolytes**: raised urea relative to creatinine in upper gastrointestinal bleeding (protein meal of blood); hypochloraemic hypokalaemic alkalosis in obstruction.
- **Fasting gastrin** when Zollinger–Ellison syndrome is suspected (interpreting with PPI use in mind); calcium for MEN1.
- **Erect chest radiograph** for suspected perforation; CT for equivocal cases and for penetrating or complicated ulcers.
- **Barium meal** has largely been replaced by endoscopy but may still be used where endoscopy is unavailable, and water-soluble contrast studies help assess sealing of perforation or degree of obstruction.`,
        },
      ],
    },
    {
      title: 'Medical Management of Uncomplicated Peptic Ulcer',
      content: `The goals are to relieve symptoms, heal the ulcer, eradicate the cause and prevent recurrence and complications. The two pillars are **acid suppression** and **removal of the cause** (H. pylori eradication and NSAID withdrawal).`,
      subsections: [
        {
          title: 'General measures',
          content: `- Stop NSAIDs and aspirin where possible; if aspirin is essential for secondary cardiovascular prevention, continue it with PPI cover after discussion with the cardiologist.
- Advise smoking cessation and moderation of alcohol.
- No specific diet is required; regular meals and avoidance of individual trigger foods are sufficient.
- Ask about and stop herbal preparations of unknown content.`,
        },
        {
          title: 'Acid suppression',
          content: `- **PPIs** (omeprazole, lansoprazole, pantoprazole, esomeprazole, rabeprazole) irreversibly block the proton pump. They are taken 30–60 minutes before a meal, because they inhibit only actively secreting pumps.
- Typical healing doses: omeprazole 20–40 mg orally once daily (or equivalent) for **4 weeks for duodenal ulcer** and **8 weeks for gastric ulcer**. Longer courses are used for large ulcers or ongoing NSAID use.
- **H2-receptor antagonists** (for example famotidine) are less potent; ranitidine was withdrawn in many countries in 2019–2020 because of N-nitrosodimethylamine (NDMA) contamination, which matters in our setting where older stock may still circulate.
- **Potassium-competitive acid blockers** (for example vonoprazan) are more potent and are incorporated in some newer eradication regimens, but they may not be available or affordable locally.
- Other agents: sucralfate (mucosal coating), misoprostol (prostaglandin analogue, mainly for NSAID prophylaxis; contraindicated in pregnancy), antacids for symptom relief.
- Adverse effects of long-term PPIs that should be weighed against benefit: Clostridioides difficile infection, hypomagnesaemia, possibly fractures and vitamin B12 deficiency, and rebound acid hypersecretion on stopping.`,
        },
        {
          title: 'Helicobacter pylori eradication regimens',
          content: `Choice of regimen should be guided by **local antibiotic resistance**. International consensus (Maastricht VI/Florence, 2022) advises that clarithromycin-based triple therapy should not be used empirically where clarithromycin resistance exceeds about 15% unless susceptibility is known, and recommends **14-day** treatment for most regimens. Resistance to metronidazole has been repeatedly reported as high in Nigerian and other African studies, and clarithromycin resistance is increasing; reliable local surveillance is limited.

| Regimen | Components (adult doses) | Duration | Comments |
|---|---|---|---|
| Bismuth quadruple | PPI twice daily + bismuth (for example tripotassium dicitratobismuthate 120 mg four times daily) + tetracycline 500 mg four times daily + metronidazole 400–500 mg three to four times daily | 10–14 days | Preferred first-line where clarithromycin resistance is high or unknown; also rescue therapy |
| Clarithromycin triple | PPI twice daily + amoxicillin 1 g twice daily + clarithromycin 500 mg twice daily | 14 days | Only where clarithromycin resistance is low or susceptibility proven |
| Metronidazole triple (penicillin allergy) | PPI twice daily + clarithromycin 500 mg twice daily + metronidazole 400–500 mg twice daily | 14 days | Weak where metronidazole resistance is high |
| Non-bismuth quadruple (concomitant) | PPI + amoxicillin + clarithromycin + metronidazole, all twice daily | 14 days | Alternative where bismuth is unavailable |
| Levofloxacin-based rescue | PPI + amoxicillin 1 g twice daily + levofloxacin 500 mg once daily (or 250 mg twice daily) | 10–14 days | Second-line; avoid if prior quinolone use; resistance rising |
| High-dose dual | High-dose PPI (or vonoprazan) + amoxicillin | 14 days | Used in some guidelines as first-line or rescue |

Key points of practice:

- **Adherence** is the most important modifiable factor in success; explain side effects (metallic taste, black stools with bismuth, disulfiram-like reaction to alcohol with metronidazole).
- Do not repeat clarithromycin or levofloxacin after failure of a regimen that contained them.
- **Confirm eradication** in all patients with a complicated ulcer, and preferably in every treated patient, using a breath test or stool antigen at least 4 weeks after therapy and off PPI for 2 weeks.
- Continue PPI after the eradication course until the ulcer is healed (particularly for gastric ulcer or complicated disease).`,
        },
        {
          title: 'Patients who must continue NSAIDs or antiplatelets',
          content: `- Test for and eradicate H. pylori before starting long-term NSAIDs or aspirin in patients with an ulcer history.
- Use the lowest effective dose for the shortest time; consider paracetamol or a topical NSAID.
- Co-prescribe a **PPI** for patients with risk factors.
- A **COX-2 selective inhibitor plus a PPI** gives the greatest protection in very high gastrointestinal risk patients, but COX-2 inhibitors carry cardiovascular risk.
- Misoprostol 200 micrograms two to four times daily is effective but limited by diarrhoea and is contraindicated in pregnancy.
- After a bleeding ulcer in a patient on aspirin for secondary prevention, aspirin should usually be restarted as soon as haemostasis is secure (commonly within a few days and ideally within about a week), with PPI cover, because stopping it increases cardiovascular death.`,
        },
        {
          title: 'Refractory and recurrent ulcer',
          content: `An ulcer is usually termed refractory if it has not healed after 8 weeks (duodenal) or 12 weeks (gastric) of adequate PPI therapy. Work through the following:

1. Poor adherence to PPI or eradication therapy
2. Persistent H. pylori infection (failed eradication or a false-negative test)
3. Continued, often concealed, NSAID or aspirin use, including analgesic powders and herbal preparations
4. Smoking
5. Malignancy (gastric adenocarcinoma, lymphoma) missed on biopsy: repeat multiple biopsies
6. Hypersecretory state: fasting gastrin for Zollinger–Ellison syndrome
7. Rare causes: Crohn's disease, infection (CMV, tuberculosis), ischaemia, rapid PPI metabolism

Only after these are addressed should surgery be considered, and it is now rarely needed.`,
        },
      ],
    },
    {
      title: 'Bleeding Peptic Ulcer',
      content: `Peptic ulcer is the most common cause of acute non-variceal upper gastrointestinal bleeding (UGIB). Most bleeding stops spontaneously, but a minority rebleed, and rebleeding is strongly associated with death. Management is **multidisciplinary**: the physician, endoscopist, surgeon, anaesthetist and (where available) interventional radiologist should agree a plan early, especially for high-risk patients.`,
      subsections: [
        {
          title: 'Clinical assessment and resuscitation',
          content: `- **Presentation**: haematemesis (fresh blood or coffee-ground vomit), melaena (black tarry stool), or, with brisk bleeding, haematochezia with haemodynamic instability.
- **Initial assessment** follows ABC: airway protection in the obtunded or massively vomiting patient, two large-bore cannulae, blood for full blood count, urea and electrolytes, liver function, clotting and group and crossmatch.
- **Fluid resuscitation**: crystalloid initially, then blood. A **restrictive transfusion strategy** (transfuse when haemoglobin falls below about 70 g/L, aiming for 70–90 g/L) improved survival compared with a liberal strategy in the trial by Villanueva and colleagues; a higher threshold (around 80 g/L) is used for patients with cardiovascular disease. Massive haemorrhage requires a major haemorrhage protocol.
- Correct coagulopathy; manage anticoagulants and antiplatelets in discussion with the relevant specialist.
- **Tranexamic acid is not recommended**: the large HALT-IT trial showed no reduction in death from bleeding and an increase in venous thromboembolic events.
- Insert a urinary catheter in shocked patients to monitor output.`,
        },
        {
          title: 'Risk stratification scores',
          content: `**Glasgow–Blatchford score (GBS)** uses pre-endoscopy data: blood urea, haemoglobin, systolic blood pressure, pulse of 100/min or more, melaena, syncope, hepatic disease and cardiac failure. It predicts the need for intervention (transfusion, endoscopic therapy or surgery). Patients with a very low score (0, or 0–1 in some guidelines) can be considered for outpatient endoscopy.

**Rockall score** has a pre-endoscopy (clinical) component and a complete component after endoscopy, and predicts rebleeding and mortality.

| Rockall variable | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Age | Under 60 | 60–79 | 80 or over | – |
| Shock | None (SBP 100 or more, pulse under 100) | Pulse 100 or more, SBP 100 or more | SBP under 100 | – |
| Comorbidity | None major | – | Cardiac failure, ischaemic heart disease, other major | Renal failure, liver failure, disseminated malignancy |
| Diagnosis | Mallory–Weiss, no lesion and no stigmata | All other diagnoses | Upper GI malignancy | – |
| Stigmata of recent haemorrhage | None or dark spot only | – | Blood, adherent clot, visible or spurting vessel | – |

The AIMS65 score (albumin, INR, mental status, systolic pressure, age 65 or over) is a simpler alternative predicting mortality.`,
        },
        {
          title: 'Pharmacotherapy before and after endoscopy',
          content: `- **Pre-endoscopy PPI**: may be given while awaiting endoscopy because it reduces high-risk stigmata, but it does not reduce mortality, rebleeding or surgery and must not delay endoscopy.
- **Post-endoscopy PPI after endoscopic haemostasis of high-risk stigmata**: high-dose PPI for 72 hours, classically omeprazole or esomeprazole 80 mg IV bolus followed by 8 mg/h infusion; high-dose intermittent IV bolus regimens are an accepted alternative. Then oral PPI twice daily, commonly to about 2 weeks, followed by once daily.
- **Erythromycin** 250 mg IV given 30–120 minutes before endoscopy improves the view by promoting gastric emptying of blood, in the absence of contraindications (such as QT prolongation).
- Test for H. pylori in every patient with a bleeding ulcer and eradicate if positive; a negative test during the acute bleed should be repeated later.`,
        },
        {
          title: 'Endoscopy and the Forrest classification',
          content: `Endoscopy should be performed within **24 hours** of presentation after resuscitation (both European and American guidelines). Very early endoscopy (within 6 hours) has not been shown to improve outcome in stable high-risk patients, but unstable patients who do not respond to resuscitation need endoscopy as soon as they are safe.

| Forrest class | Endoscopic finding | Approximate rebleeding risk without endoscopic therapy | Endoscopic treatment |
|---|---|---|---|
| Ia | Active spurting bleeding | High (well over 50%) | Yes |
| Ib | Active oozing bleeding | High | Yes |
| IIa | Non-bleeding visible vessel | About 40–50% | Yes |
| IIb | Adherent clot | About 20–30% | Consider clot removal and treat the underlying vessel |
| IIc | Flat pigmented spot | About 10% | No |
| III | Clean base | Under 5% | No; early feeding and discharge possible |

The rebleeding figures are historical, from the era before routine endoscopic therapy, and vary between series; they are presented to show the gradient of risk.

**Endoscopic haemostatic methods**

- **Adrenaline (epinephrine) injection** (1:10,000) gives temporary control but must **not be used alone**; combine it with a second modality.
- **Thermal coagulation**: bipolar or heater probe (contact coagulation with tamponade).
- **Mechanical**: through-the-scope clips; over-the-scope clips for large or fibrotic ulcers and for recurrent bleeding.
- **Haemostatic powder** (for example TC-325) as temporary or rescue therapy, particularly in diffuse bleeding or malignancy.
- Second-look endoscopy is not routinely recommended but is indicated for clinical evidence of rebleeding.`,
        },
        {
          title: 'Rebleeding and failed endoscopic therapy',
          content: `Signs of rebleeding include fresh haematemesis or melaena, haemodynamic instability, or a fall in haemoglobin of 20 g/L or more after stabilisation.

1. Resuscitate and inform the surgeon and radiologist.
2. Repeat endoscopic therapy: in the trial by Lau and colleagues, endoscopic retreatment for rebleeding controlled bleeding in most patients and caused fewer complications than immediate surgery, without increasing mortality.
3. If the second endoscopic attempt fails, proceed to **transcatheter arterial embolisation (TAE)** of the gastroduodenal or left gastric artery where available, or to **surgery**.
4. TAE is particularly useful in high-risk surgical patients; it has a somewhat higher rebleeding rate than surgery but fewer complications.

**Indications for surgery in bleeding ulcer**

- Haemorrhage not controlled endoscopically (including failure of a second attempt)
- Rebleeding after two endoscopic treatments where TAE is unavailable or has failed
- Massive bleeding with haemodynamic instability despite resuscitation, where endoscopy is unavailable or impossible
- Associated perforation or obstruction
- Practical considerations in our setting: limited blood, no out-of-hours endoscopy and no interventional radiology lower the threshold for operation in a patient who continues to bleed.`,
        },
        {
          title: 'Operation for bleeding duodenal ulcer',
          content: `1. Upper midline incision; nasogastric aspiration; Kocher's manoeuvre if needed.
2. Make a longitudinal **pyloroduodenotomy** across the pylorus, centred on the expected ulcer site (the anterior wall of the first part).
3. Evacuate clot, identify the ulcer (usually posterior) and the bleeding vessel, controlling it initially with finger pressure.
4. **Under-run the vessel** with strong non-absorbable or slowly absorbable sutures on a heavy round-bodied needle: a suture superior and a suture inferior to the bleeding point (controlling the GDA proximally and distally), plus a U-stitch medially to control the **transverse pancreatic branch** (the classic three-point ligation).
5. Avoid deep bites that may catch the common bile duct, which lies posterolateral to the GDA.
6. Close the pyloroduodenotomy **transversely** as a Heineke–Mikulicz pyloroplasty to prevent stenosis.
7. Biopsy any doubtful ulcer and take samples for H. pylori.
8. Postoperatively give PPI, eradicate H. pylori and avoid NSAIDs. A definitive acid-reducing operation (truncal vagotomy) is rarely added now, because eradication and PPI therapy prevent recurrence in most patients.`,
        },
        {
          title: 'Operation for bleeding gastric ulcer',
          content: `- Open the stomach through an anterior gastrotomy; under-run the bleeding vessel.
- **Excise the ulcer** (wedge excision) or at least biopsy it extensively, because of the risk of malignancy.
- A large lesser curve ulcer, or one where malignancy is suspected, may require **distal gastrectomy** with Billroth I or Billroth II (or Roux-en-Y) reconstruction.
- High lesser curve ulcers near the cardia are the most difficult; options include local excision with under-running, or extended resection in experienced hands.
- The left gastric artery may be ligated in continuity for high lesser curve bleeding.`,
        },
      ],
    },
    {
      title: 'Perforated Peptic Ulcer',
      content: `Perforation is the most lethal complication of peptic ulcer. Acid, food and bile spill into the peritoneal cavity, producing an initial **chemical peritonitis** that becomes **bacterial peritonitis** after about 6–12 hours as organisms proliferate. Duodenal perforations (anterior wall of the first part) are more common than gastric perforations, which are more frequent in the elderly and NSAID users. In our setting, many patients present more than 24 hours after perforation, which strongly worsens outcome.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `- **Sudden, severe epigastric pain**, often so abrupt that the patient remembers exactly what they were doing. It rapidly spreads to the whole abdomen; fluid tracking along the right paracolic gutter may cause right iliac fossa pain (mimicking appendicitis), and diaphragmatic irritation causes shoulder-tip pain.
- A history of dyspepsia, NSAID or analgesic powder use is common, but perforation may be the first presentation.
- Three classically described phases: **prodromal or initial** (chemical shock with pallor and sweating), **reaction** (a misleading period of apparent improvement after a few hours), and **diffuse peritonitis** (sepsis, distension, shock).
- Signs: patient lies still, shallow breathing; **board-like rigidity**, generalised tenderness and guarding; loss of liver dullness on percussion (free gas); absent or reduced bowel sounds; later, distension, fever, tachycardia, hypotension and oliguria.
- The **elderly, immunosuppressed and those on steroids** may have minimal signs; a high index of suspicion is required.`,
        },
        {
          title: 'Investigations',
          content: `- **Erect chest radiograph** after the patient has been sitting up for about 10 minutes: free gas under the diaphragm is seen in roughly 70–80% of perforations. Its absence does **not** exclude perforation.
- **Left lateral decubitus abdominal film** if the patient cannot sit up: gas between the liver and the abdominal wall.
- **CT abdomen** is the most sensitive test for small volumes of free gas and fluid and can suggest the site; use it when the diagnosis is uncertain and the patient is stable.
- Bloods: full blood count (leucocytosis), urea and electrolytes and creatinine (acute kidney injury), **serum amylase** (may be moderately raised in perforation; markedly raised levels favour pancreatitis), lactate, arterial blood gas and group and crossmatch.
- Ultrasound may show free fluid and, in experienced hands, free gas.
- Differential diagnoses include acute pancreatitis, perforated typhoid ileal ulcer (common in our setting), perforated appendix, ruptured abdominal aortic aneurysm, mesenteric ischaemia, acute cholecystitis and inferior myocardial infarction.`,
        },
        {
          title: 'Assessing risk: the Boey score',
          content: `| Boey risk factor | Definition |
|---|---|
| Major medical illness | Significant cardiopulmonary, renal, hepatic or other serious comorbidity |
| Preoperative shock | Systolic blood pressure below 100 mmHg |
| Delayed presentation | Perforation present for more than 24 hours |

Each factor scores 1 point (range 0–3). Mortality rises steeply with each additional factor, from very low with a score of 0 to very high with all three. The **PULP score** and ASA grade are alternatives. Delay beyond 24 hours is the factor most within the control of the health system and the public, which is why education about early presentation matters so much in our community.`,
        },
        {
          title: 'Resuscitation and initial management',
          content: `1. Oxygen, two large-bore cannulae, aggressive crystalloid resuscitation guided by pulse, blood pressure, urine output and lactate.
2. **Nasogastric tube** to decompress the stomach and reduce further leakage.
3. **Urinary catheter** and hourly output.
4. **IV PPI** (for example omeprazole or pantoprazole 40 mg IV twice daily).
5. **Broad-spectrum IV antibiotics** covering enteric Gram-negative and anaerobic organisms (for example a third-generation cephalosporin with metronidazole, or as per local antibiogram); add antifungal cover in selected high-risk patients, as Candida is commonly isolated from gastric perforations.
6. Analgesia (opioids); do not withhold analgesia for fear of masking signs once the diagnosis is made.
7. Correct electrolytes and acute kidney injury; consent and plan for theatre without unnecessary delay. Resuscitation should be continued in theatre rather than delaying surgery for hours.`,
        },
        {
          title: 'Operative repair of a perforated ulcer',
          content: `**Open omental patch repair** remains the standard operation:

1. Upper midline laparotomy; aspirate contaminated fluid and take a sample for culture.
2. Identify the perforation, usually on the anterior wall of the first part of the duodenum or prepyloric region. If none is seen, open the lesser sac to inspect the posterior wall of the stomach.
3. For a **gastric perforation, take a biopsy of the edge** (or excise it) to exclude carcinoma.
4. Place three or four interrupted full-thickness sutures across the perforation, leave them untied, lay a viable tongue of **omentum** over the hole, and tie the sutures loosely over it so the omentum plugs the defect without strangulation. The perforation itself is not closed first. Cellan-Jones (1929) described this pedicled omental patch and Graham (1937) a free omental graft; in current usage both are loosely called a "Graham patch" or "modified Graham patch". Primary closure followed by omental reinforcement is also widely practised.
5. Avoid tying sutures so tightly that they cut through oedematous tissue.
6. Perform a **thorough peritoneal lavage** with several litres of warm saline, including the subphrenic and pelvic spaces.
7. Drains are optional; many surgeons place one near the repair.
8. Close the abdomen with mass closure; consider delayed primary closure of the skin in heavily contaminated cases.

**Laparoscopic repair** gives equivalent outcomes in experienced hands, with less pain and fewer wound infections, and is recommended by World Society of Emergency Surgery guidelines for stable patients when expertise is available. Shock, delayed presentation and large perforations favour open repair.`,
        },
        {
          title: 'Giant perforations and definitive surgery',
          content: `Perforations larger than about 2–3 cm ("giant" perforations), or with extensive friable tissue, may not hold an omental patch. Options include:

- Distal gastrectomy (for gastric or juxtapyloric perforations, or where malignancy is likely)
- Omental plug with or without a controlled tube duodenostomy
- Jejunal serosal patch
- Duodenal exclusion (closure plus pyloric exclusion and gastrojejunostomy)

Definitive acid-reducing surgery (vagotomy) at the time of perforation repair has been abandoned in most centres, since eradication of H. pylori and PPIs prevent recurrence. It may still be considered in rare patients with proven H. pylori-negative, NSAID-negative recurrent disease.`,
        },
        {
          title: 'Non-operative (Taylor) management',
          content: `- Described by Taylor in the 1940s: nasogastric suction, IV fluids, antibiotics and acid suppression, relying on the omentum and adjacent organs to seal the perforation.
- Suitable only for carefully selected patients: **young, stable, with localised signs**, presenting early, with no peritonitis, and with a water-soluble contrast study showing that the perforation has sealed.
- Requires close repeated examination by a senior surgeon, and immediate laparotomy if the patient does not improve within about 12–24 hours.
- Older patients (above about 70 years) respond poorly and should generally be operated upon.
- It is also used, by necessity, in patients too unwell or unwilling for surgery.`,
        },
        {
          title: 'Postoperative care and follow-up',
          content: `- Continue IV PPI, antibiotics (duration guided by source control and clinical course), and nasogastric decompression until bowel function returns.
- Early enteral nutrition when appropriate.
- Watch for **complications**: leak from the repair, intra-abdominal abscess (subphrenic and pelvic), wound infection and dehiscence, chest infection, acute kidney injury and sepsis.
- **Test for H. pylori and eradicate** if positive; in perforation, H. pylori tests are often falsely negative early, so serology or delayed testing may be used.
- Stop NSAIDs and advise smoking cessation.
- **Endoscopy at about 6–8 weeks** for all gastric perforations (and many advise it for all) to confirm healing and exclude malignancy.`,
        },
      ],
    },
    {
      title: 'Gastric Outlet Obstruction',
      content: `Gastric outlet obstruction (GOO) is mechanical obstruction to gastric emptying at the pylorus or first part of the duodenum. In peptic disease it results from **oedema and spasm** around an active pyloric or duodenal ulcer (reversible), or from **fibrotic stricture** after repeated cycles of ulceration and healing (requiring dilatation or surgery). With falling peptic ulcer rates, **malignancy (gastric antral carcinoma, pancreatic head cancer) is now the commonest cause of GOO in adults in many series**, although peptic stricture remains an important cause in many African centres. Whatever the local pattern, cancer must be excluded in every case.`,
      subsections: [
        {
          title: 'Causes of gastric outlet obstruction',
          content: `| Category | Examples |
|---|---|
| Peptic | Pyloric channel ulcer, duodenal ulcer scarring |
| Malignant | Antral carcinoma, pancreatic head carcinoma, duodenal or ampullary tumours, lymphoma |
| Infants | Infantile hypertrophic pyloric stenosis |
| Others | Caustic ingestion, gastric bezoar, Crohn's disease, tuberculosis, annular pancreas, adult hypertrophic pyloric stenosis |`,
        },
        {
          title: 'Clinical features',
          content: `- **Large-volume, non-bilious vomiting** (sometimes projectile) of undigested or foul-smelling food eaten hours or even days earlier.
- Epigastric fullness, early satiety, weight loss and dehydration.
- A long history of ulcer pain, which may change or disappear as obstruction develops.
- Signs: wasting, dehydration, a visible distended stomach with **visible peristalsis moving from left to right**, and a **succussion splash** more than about 4 hours after a meal or drink.
- Tetany (from alkalosis reducing ionised calcium) may occur in severe cases.`,
        },
        {
          title: 'The metabolic disturbance',
          content: `Repeated vomiting of gastric juice causes **hypochloraemic, hypokalaemic metabolic alkalosis** with dehydration:

1. Loss of hydrogen and chloride ions in vomit produces alkalosis and hypochloraemia.
2. Volume depletion activates the renin–angiotensin–aldosterone system, so the kidney avidly retains sodium.
3. Initially, bicarbonate is excreted with sodium and potassium, so urine is alkaline.
4. As sodium and chloride stores fall, the kidney exchanges sodium for **potassium and hydrogen ions** in the distal tubule to conserve volume, worsening hypokalaemia and producing a **paradoxical aciduria** (acid urine despite systemic alkalosis).
5. Renal failure from prolonged dehydration may follow.

**Correction**: the key is **0.9% sodium chloride with potassium chloride** (provided urine output is adequate). Restoring chloride and volume allows the kidney to excrete bicarbonate and correct the alkalosis. Correction often takes several days and should be monitored with daily electrolytes and urine output. Acid infusions are almost never needed.`,
        },
        {
          title: 'Investigation and initial management',
          content: `1. Admit, rehydrate and correct electrolytes as above.
2. Insert a **wide-bore nasogastric tube** and aspirate and lavage the stomach to remove food residue; this also allows the gastric wall to recover tone.
3. Start **IV PPI** to reduce oedema and acid secretion.
4. Assess nutritional status; begin nutritional support (nasojejunal feeding beyond the obstruction or parenteral nutrition if malnourished), and watch for refeeding syndrome.
5. **Endoscopy** after lavage: identify the site, take **multiple biopsies** to exclude malignancy, and test for H. pylori.
6. CT where malignancy is suspected, for staging.
7. Eradicate H. pylori if present; obstruction due to oedema may resolve with medical therapy alone.`,
        },
        {
          title: 'Definitive treatment',
          content: `- **Endoscopic balloon dilatation**: an appropriate first option for benign peptic stricture, often needing several sessions with gradually increasing balloon size. Combined with H. pylori eradication and PPI, many patients respond. Risk of perforation exists. Recurrence after dilatation is an indication for surgery.
- **Surgery** for failed or unavailable dilatation, or when malignancy cannot be excluded:
- Surgical option: **Antrectomy (distal gastrectomy) with or without truncal vagotomy** and Billroth I, Billroth II or Roux-en-Y reconstruction: removes the stricture and, if malignancy is found, is a better cancer operation.
- Surgical option: **Truncal vagotomy with gastrojejunostomy**: simpler and safer in frail patients or where the duodenum is very scarred.
- Gastrojejunostomy alone has been used with long-term acid suppression, accepting a risk of stomal ulcer.
- Pyloroplasty is usually unsuitable because of dense scarring.
- Laparoscopic approaches are possible in experienced hands.
- Many surgeons place a **feeding jejunostomy** at operation in a malnourished patient.`,
        },
      ],
    },
    {
      title: 'Elective Ulcer Surgery and Post-Gastrectomy Sequelae',
      content: `Elective operations for uncomplicated ulcer are now rarely performed, but their principles underpin emergency procedures, and patients who had these operations decades ago still present with their late consequences. Both are common in postgraduate examinations.`,
      subsections: [
        {
          title: 'Classical operations',
          content: `| Operation | Principle | Recurrence | Side effects |
|---|---|---|---|
| Truncal vagotomy and drainage (pyloroplasty or gastrojejunostomy) | Removes vagal stimulation; drainage compensates for pyloric denervation | Moderate | Diarrhoea, dumping; moderate frequency |
| Selective vagotomy and drainage | Spares hepatic and coeliac branches | Moderate | Similar to truncal; now historical |
| Highly selective (parietal cell) vagotomy | Denervates body and fundus only; preserves crow's foot and pyloric function | Highest (around 10–15% in many series) | Fewest; no drainage needed |
| Truncal vagotomy and antrectomy | Removes both vagal and gastrin drives | Lowest | Highest; post-gastrectomy syndromes |
| Partial (Billroth II/Polya) gastrectomy | Removes the gastrin-producing antrum and much of the parietal cell mass | Low | Dumping, afferent loop, anaemia, bone disease |

**Reconstruction after distal gastrectomy**

- **Billroth I**: gastroduodenal anastomosis; more physiological.
- **Billroth II (Polya)**: closure of duodenal stump and gastrojejunostomy; risk of duodenal stump blow-out, afferent loop syndrome and bile reflux.
- **Roux-en-Y**: gastrojejunostomy to a Roux limb of at least about 40 cm, which prevents bile reflux but may cause Roux stasis.`,
        },
        {
          title: 'Early complications',
          content: `- **Duodenal stump leakage** after Billroth II, usually on postoperative days 3–7: a serious complication; drainage, control and nutritional support are needed.
- Anastomotic leak and bleeding.
- Delayed gastric emptying (gastric atony), particularly after vagotomy.
- Acute afferent loop obstruction, presenting with severe pain and raised amylase; it is a surgical emergency.
- Pancreatitis, injury to the common bile duct, and splenic injury.`,
        },
        {
          title: 'Late sequelae of gastric surgery',
          content: `| Syndrome | Mechanism | Features | Management |
|---|---|---|---|
| Early dumping | Rapid entry of hyperosmolar chyme into jejunum: fluid shift and vasoactive hormone release | 15–30 minutes after meals: palpitations, sweating, flushing, abdominal cramps, diarrhoea | Small dry frequent meals, avoid simple sugars, fluids separate from meals; octreotide; surgery rarely |
| Late dumping | Rapid glucose absorption, insulin surge, reactive hypoglycaemia | 1–3 hours after meals: sweating, tremor, confusion | Dietary modification; carbohydrate snack; acarbose or octreotide |
| Post-vagotomy diarrhoea | Rapid transit, bile acid malabsorption | Episodic watery diarrhoea | Codeine or loperamide; bile acid sequestrants |
| Bile reflux gastritis | Bile enters the stomach (Billroth II) | Constant burning epigastric pain; bilious vomiting that does not relieve the pain | Medical measures first (bile acid binders, prokinetics); Roux-en-Y conversion if severe |
| Afferent loop syndrome | Obstruction of the duodenal limb | Postprandial pain relieved by projectile bilious vomiting | Surgical revision |
| Efferent loop obstruction | Kinking, adhesions, internal hernia | Bilious vomiting with food | Surgical revision |
| Small stomach syndrome | Reduced reservoir | Early satiety, weight loss | Small frequent meals |
| Nutritional deficiencies | Loss of acid and intrinsic factor, bypass of duodenum | Iron deficiency, vitamin B12 deficiency, folate deficiency, osteoporosis, osteomalacia | Supplements, B12 injections, bone monitoring |
| Recurrent (stomal) ulcer | Inadequate acid reduction, H. pylori, NSAIDs, Zollinger–Ellison syndrome | Pain, bleeding, perforation at the anastomosis | PPI, eradication, check gastrin |
| Gastric stump carcinoma | Chronic bile reflux and atrophy, usually after 15–20 years or more | Dyspepsia, anaemia, weight loss | Endoscopy for new symptoms |`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `Peptic ulcer presents and behaves differently in children, the elderly and pregnant women, and these differences change investigation and treatment.`,
      subsections: [
        {
          title: 'Children',
          content: `- Primary peptic ulcer in children is uncommon; when it occurs it is usually duodenal and associated with H. pylori, typically in older children and adolescents.
- **Secondary ulcers** are more common in younger children: stress ulcers in critical illness, burns, head injury, sepsis, and drug-induced ulcers (NSAIDs, steroids).
- Children present with vague abdominal pain, vomiting, anaemia or bleeding; recurrent abdominal pain alone is usually functional.
- Joint ESPGHAN and NASPGHAN guidelines advise that the goal of diagnostic testing is to find the cause of symptoms, **not simply to detect H. pylori**; a "test and treat" strategy is not recommended in children. Diagnosis should be by endoscopy with biopsy, and eradication regimens should be guided by susceptibility where possible.
- Doses are calculated by weight; tetracycline is avoided in young children because of tooth staining.
- Perforation and bleeding in children are managed on the same principles as in adults.`,
        },
        {
          title: 'The elderly',
          content: `- Rising incidence of complicated ulcer, driven by NSAIDs and aspirin, anticoagulants and comorbidity.
- Ulcers are often painless, and the first presentation is bleeding or perforation.
- **Perforation may produce few abdominal signs**; confusion, tachycardia or unexplained sepsis may be the only clues. Free gas may still be visible on chest radiograph or CT.
- Mortality from bleeding and perforation is much higher, so early senior involvement, careful resuscitation and early decision-making are essential.
- Gastric ulcer in the elderly must always prompt exclusion of malignancy.
- Polypharmacy reviews and deprescribing of unnecessary NSAIDs are part of management.`,
        },
        {
          title: 'Pregnancy',
          content: `- Ulcer symptoms often improve in pregnancy, possibly from reduced acid secretion and increased mucus; complications are rare but occur.
- Dyspepsia in pregnancy is usually reflux; endoscopy is reserved for significant indications such as bleeding.
- Antacids and sucralfate are generally considered safe; **H2-receptor antagonists and PPIs** (omeprazole has the most data) appear safe when needed.
- **Misoprostol is contraindicated** (it causes uterine contraction and miscarriage).
- **H. pylori eradication is usually deferred until after delivery** (and breastfeeding considerations should be checked), because tetracycline and bismuth are contraindicated and the benefit can wait.
- A perforated ulcer in pregnancy is a surgical emergency for which operation should not be delayed; obstetric involvement and fetal monitoring are required, and the uterus displaces abdominal viscera, altering signs.`,
        },
        {
          title: 'Patients in intensive care',
          content: `- Assess risk of stress ulceration on admission.
- Give acid suppression to high-risk patients (mechanical ventilation, coagulopathy, shock), and stop it when risk resolves.
- Encourage early enteral feeding.
- Bleeding from stress ulceration is managed endoscopically; surgery is rarely required.`,
        },
      ],
    },
    {
      title: 'Peptic Ulcer Care in Resource-Limited Settings',
      content: `Much of the published guidance assumes 24-hour endoscopy, interventional radiology and plentiful blood. The principles remain the same in Nigeria, but practice must adapt to what is available while still aiming for the evidence-based standard.`,
      subsections: [
        {
          title: 'Common local challenges',
          content: `- **Late presentation**: patients often try herbal remedies, patent medicine vendors and over-the-counter analgesics before reaching hospital, especially with perforation.
- **Uncontrolled NSAID use**: diclofenac and piroxicam injections and tablets, and analgesic powders, are widely available without prescription.
- **Limited endoscopy**: few centres provide out-of-hours endoscopy; therapeutic accessories (clips, heater probes) may be scarce.
- **No interventional radiology** in most hospitals.
- **Blood shortages** and the cost of blood products to families.
- **Diagnostic constraints**: urea breath tests are not widely available, and serology (which cannot confirm cure) is often used inappropriately.
- **Antibiotic resistance**: high metronidazole resistance and limited surveillance data make empirical regimen choice difficult.
- **Cost**: patients often pay out of pocket for drugs and operations, leading to incomplete eradication courses.`,
        },
        {
          title: 'Practical adaptations',
          content: `- Use a **stool antigen test** where available for diagnosis and test of cure; it is cheaper than a breath test and accurate.
- Prefer **bismuth quadruple therapy** or other locally effective regimens for 14 days where resistance is likely, and counsel patients strongly on adherence.
- In bleeding ulcer without access to endoscopy, careful resuscitation, high-dose PPI and early surgical review are essential; the threshold for surgery is lower when continued bleeding cannot be controlled endoscopically.
- For perforation, **early laparotomy with omental patch repair and thorough lavage** is a reliable, low-technology operation that a well-trained registrar can perform safely.
- In GOO, use nasogastric decompression, saline with potassium, and nutritional support before surgery; a feeding jejunostomy at operation is valuable.
- Build the habit of **taking biopsies** of every gastric ulcer and perforation edge even when histopathology turnaround is slow.
- Engage community health workers and pharmacists in education about NSAID misuse and early presentation for sudden abdominal pain.`,
        },
        {
          title: 'Prognosis',
          content: `- Uncomplicated duodenal ulcer is curable: after successful H. pylori eradication and stopping NSAIDs, recurrence is uncommon.
- Gastric ulcer heals more slowly and needs endoscopic follow-up to exclude malignancy.
- Mortality from bleeding is concentrated in the elderly and those with comorbidity, and is driven largely by rebleeding and comorbid disease rather than exsanguination alone.
- Perforation carries the highest mortality of the complications; age, shock, comorbidity and delay beyond 24 hours (the Boey factors) predict death.
- Recurrence after perforation repair is substantially reduced by H. pylori eradication, so testing and treatment after operation are as important as the operation itself.`,
        },
      ],
    },
  ],

  keyPoints: [
    'A peptic ulcer penetrates the muscularis mucosae; an erosion is confined to the mucosa.',
    'H. pylori and NSAIDs (including low-dose aspirin) cause the great majority of peptic ulcers; look for gastrinoma, stress and rare causes when ulcers are atypical.',
    'Antral-predominant H. pylori gastritis reduces somatostatin, raises gastrin and acid, and causes duodenal ulcer; corpus-predominant atrophic gastritis predisposes to gastric ulcer and cancer.',
    'Every gastric ulcer must be biopsied (multiple biopsies) and followed by repeat endoscopy to confirm healing.',
    'Stop PPIs for 2 weeks and antibiotics and bismuth for 4 weeks before H. pylori testing; serology cannot confirm eradication.',
    'Choose eradication regimens by local resistance; bismuth quadruple therapy for 14 days is preferred where clarithromycin resistance is high or unknown, and eradication should be confirmed.',
    'In bleeding ulcer, resuscitate with a restrictive transfusion threshold, risk-stratify with the Glasgow–Blatchford score, perform endoscopy within 24 hours, and give high-dose PPI for 72 hours after endoscopic haemostasis.',
    'Forrest Ia, Ib and IIa lesions need endoscopic therapy; adrenaline injection must be combined with a second modality.',
    'Rebleeding is treated by repeat endoscopy first, then embolisation or surgery; tranexamic acid is not recommended.',
    'Surgery for bleeding posterior duodenal ulcer is pyloroduodenotomy, three-point under-running of the gastroduodenal artery and its transverse pancreatic branch, and Heineke–Mikulicz closure.',
    'Perforation is diagnosed clinically and by erect chest radiograph (free gas in 70–80%) or CT; omental patch repair with lavage is standard, and gastric perforations must be biopsied.',
    'Gastric outlet obstruction causes hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium; malignancy must always be excluded.',
  ],

  examTips: [
    'Be able to explain paradoxical aciduria step by step; examiners expect the sequence of hydrogen and chloride loss, aldosterone-driven sodium retention, and exchange for potassium and hydrogen ions.',
    'When asked about a bleeding duodenal ulcer, name the gastroduodenal artery, its relation to the first part of the duodenum, and the three-point ligation including the transverse pancreatic branch.',
    'Know the Forrest classification and which classes need endoscopic therapy, and know the components of the Glasgow–Blatchford and Rockall scores.',
    'For the modified Johnson classification, remember that Types II and III behave like duodenal ulcer (high acid), while Types I and IV are low-acid ulcers; Type V is drug-induced.',
    'In a perforation viva, structure your answer: resuscitation, diagnosis, risk (Boey), operation, postoperative care and H. pylori eradication, then endoscopy for gastric ulcers.',
    'State that definitive acid-reducing surgery is no longer routine in perforation or bleeding, and explain why (eradication and PPIs).',
    'Know the post-gastrectomy syndromes in a table: early versus late dumping, afferent loop, bile reflux and nutritional deficiencies.',
  ],

  clinicalPearls: [
    'A patient with "ulcer" who has never had an endoscopy has a presumptive diagnosis only; in older patients with weight loss, think gastric carcinoma until proved otherwise.',
    'In the elderly or patients on steroids, a perforation may produce only confusion and tachycardia; get a CT if the chest radiograph is normal but suspicion is high.',
    'A raised urea with a normal creatinine in a patient with melaena points to upper gastrointestinal bleeding.',
    'Always ask specifically about analgesic powders, injections from patent medicine shops and herbal preparations; patients rarely volunteer them as "drugs".',
    'If an omental patch sutures are tied too tight, they strangulate the omentum and cut through oedematous duodenum; the omentum should plug the hole, not be crushed into it.',
    'A succussion splash heard more than 4 hours after the last drink means the stomach is not emptying.',
    'After a bleeding ulcer in a patient on aspirin for coronary disease, restarting aspirin early with PPI cover saves more lives than it costs.',
    'A negative rapid urease test in a bleeding patient does not exclude H. pylori; send histology or repeat a non-invasive test later.',
  ],

  commonMistakes: [
    'Using serology to confirm eradication of H. pylori, or testing while the patient is still on a PPI, producing false reassurance.',
    'Failing to biopsy a gastric ulcer, or the edge of a gastric perforation, and missing a carcinoma.',
    'Treating with adrenaline injection alone at endoscopy, which carries a higher rebleeding rate than combination therapy.',
    'Giving tranexamic acid routinely for upper gastrointestinal bleeding despite evidence of no benefit and increased thrombosis.',
    'Correcting the alkalosis of gastric outlet obstruction with dextrose alone; chloride (as 0.9% saline) and potassium are what the kidney needs.',
    'Prescribing empirical clarithromycin triple therapy for 7 days without regard to local resistance, and not checking for cure.',
    'Delaying laparotomy for perforated ulcer to "complete resuscitation" for many hours; resuscitation should continue in theatre.',
    'Labelling every epigastric pain as ulcer and missing myocardial infarction, pancreatitis or biliary disease.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the stomach and duodenum.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the stomach.`,
    `Lanas A, Chan FKL. Peptic ulcer disease. Lancet. 2017;390(10094):613–624.`,
    `Malfertheiner P, Megraud F, Rokkas T, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71:1724–1762.`,
    `Chey WD, Leontiadis GI, Howden CW, Moss SF. ACG clinical guideline: treatment of Helicobacter pylori infection. Am J Gastroenterol. 2017;112(2):212–239.`,
    `Gralnek IM, Stanley AJ, Morris AJ, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2021. Endoscopy. 2021;53(3):300–332.`,
    `Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. Am J Gastroenterol. 2021;116(5):899–917.`,
    `Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3.`,
    `Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11–21.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.`,
    `Lau JY, Sung JJ, Lam YH, et al. Endoscopic retreatment compared with surgery in patients with recurrent bleeding after initial endoscopic control of bleeding ulcers. N Engl J Med. 1999;340(10):751–756.`,
    `Blatchford O, Murray WR, Blatchford M. A risk score to triage patients with upper gastrointestinal haemorrhage. Lancet. 2000;356(9238):1318–1321.`,
    `Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38(3):316–321.`,
    `Marshall BJ, Warren JR. Unidentified curved bacilli in the stomach of patients with gastritis and peptic ulceration. Lancet. 1984;1(8390):1311–1315.`,
    `Jones NL, Koletzko S, Goodman K, et al. Joint ESPGHAN/NASPGHAN guidelines for the management of Helicobacter pylori in children and adolescents (update 2016). J Pediatr Gastroenterol Nutr. 2017;64(6):991–1003.`,
    `National Institute for Health and Care Excellence. Acute upper gastrointestinal bleeding in over 16s: management. Clinical guideline CG141. London: NICE; 2012.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man has recurrent epigastric pain that wakes him at night and is relieved by food. Endoscopy shows a 1 cm clean-based anterior duodenal bulb ulcer. The rapid urease test is positive. He takes no NSAIDs. Which mechanism best explains the link between his infection and his ulcer?`,
      options: [
        `Corpus-predominant atrophic gastritis reducing parietal cell mass`,
        `Direct bacterial invasion of normal duodenal villous epithelium`,
        `Antral gastritis reducing somatostatin, raising gastrin and acid output`,
        `Inhibition of mucosal cyclo-oxygenase by bacterial products`,
        `Autoimmune destruction of parietal cells with hypergastrinaemia`,
      ],
      correctAnswer: 2,
      explanation: `In duodenal ulcer, H. pylori typically causes antral-predominant gastritis that damages D cells, lowering somatostatin; gastrin rises and the intact body secretes excess acid. Duodenal gastric metaplasia develops and is then colonised. Corpus-predominant atrophic gastritis lowers acid and favours gastric ulcer and cancer. H. pylori colonises gastric-type epithelium, not normal duodenal villi. COX inhibition is the NSAID mechanism, and autoimmune gastritis causes achlorhydria with pernicious anaemia rather than duodenal ulcer.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman completed 14 days of bismuth quadruple therapy for an H. pylori-positive duodenal ulcer and continues omeprazole 20 mg daily. She is reviewed 2 weeks after finishing the antibiotics and asks to be tested for cure today. What is the most appropriate plan?`,
      options: [
        `Stop omeprazole now and arrange a urea breath test at least 4 weeks after the antibiotics ended, with the PPI stopped for 2 weeks`,
        `Perform serum H. pylori IgG today, as it is unaffected by omeprazole`,
        `Perform a stool antigen test today while she continues omeprazole`,
        `Repeat endoscopy with a rapid urease test today`,
        `No test is needed because bismuth quadruple therapy is almost always successful`,
      ],
      correctAnswer: 0,
      explanation: `A test of cure needs an active-infection test (urea breath test or monoclonal stool antigen) at least 4 weeks after antibiotics and bismuth, with the PPI stopped for 2 weeks to avoid false negatives. Testing now, on PPI and only 2 weeks after treatment, risks false reassurance whether by stool antigen or rapid urease test. Serology remains positive for months after cure and cannot confirm eradication. No regimen is reliably successful, especially with local resistance, so confirmation is recommended.`,
    },
    {
      id: 'q3',
      question: `A 68-year-old man presents with melaena and dizziness. Pulse is 112/min and blood pressure 96/60 mmHg. Haemoglobin is 68 g/L and urea is markedly raised. He has no cardiac history. After initial crystalloid, which transfusion approach is best supported by evidence?`,
      options: [
        `Transfuse to maintain haemoglobin above 100 g/L`,
        `Avoid transfusion until endoscopy has confirmed the source`,
        `Give fresh frozen plasma routinely before red cells`,
        `Give tranexamic acid infusion instead of transfusion`,
        `Transfuse red cells, aiming for a haemoglobin of about 70–90 g/L`,
      ],
      correctAnswer: 4,
      explanation: `A restrictive strategy, transfusing when haemoglobin falls below about 70 g/L and targeting 70–90 g/L, improved survival and reduced rebleeding compared with a liberal threshold of 90 g/L in the trial by Villanueva and colleagues. A target above 100 g/L is liberal and harmful. He is anaemic and shocked, so withholding blood until endoscopy is wrong. Plasma is for coagulopathy, not routine use. Tranexamic acid did not reduce death in HALT-IT and increased venous thrombosis.`,
    },
    {
      id: 'q4',
      question: `At endoscopy for haematemesis, a 2 cm posterior duodenal bulb ulcer has a raised, red, non-bleeding protuberance in its base. There is no active bleeding. What is the Forrest class and the most appropriate endoscopic action?`,
      options: [
        `Forrest Ib; adrenaline injection alone`,
        `Forrest IIa; combination therapy such as adrenaline injection plus clips or thermal coagulation`,
        `Forrest IIc; no endoscopic therapy`,
        `Forrest III; immediate discharge`,
        `Forrest IIb; no therapy because the vessel is not bleeding`,
      ],
      correctAnswer: 1,
      explanation: `A raised protuberance in the base without active bleeding is a non-bleeding visible vessel, Forrest IIa, which carries a high rebleeding risk and needs endoscopic therapy. Adrenaline must be combined with a mechanical or thermal method, as injection alone has a higher rebleeding rate. Ib is active oozing. IIc is a flat pigmented spot, which needs no treatment. III is a clean base. IIb refers to adherent clot, which is a different appearance.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old man had a Forrest Ia duodenal ulcer treated with clips and adrenaline. Twenty hours later he has fresh haematemesis and his pulse rises to 120/min. He is resuscitated and stabilises. Interventional radiology is not available. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy without further endoscopy`,
        `Tranexamic acid infusion and observation`,
        `Double the PPI infusion rate and observe for 24 hours`,
        `Repeat endoscopy with endoscopic retreatment`,
        `Truncal vagotomy and antrectomy as an elective procedure next week`,
      ],
      correctAnswer: 3,
      explanation: `For rebleeding after initial endoscopic control, a second endoscopic treatment is recommended. Lau and colleagues showed that endoscopic retreatment controlled bleeding in most patients with fewer complications than immediate surgery and similar mortality. Surgery (or embolisation) is reserved for failure of the second attempt. Tranexamic acid is not recommended. Increasing the PPI does not stop arterial bleeding. Elective acid-reducing surgery is irrelevant to an acute rebleed.`,
    },
    {
      id: 'q6',
      question: `During laparotomy for an uncontrollable bleeding posterior duodenal ulcer, the surgeon performs a pyloroduodenotomy and sees an artery spurting from the ulcer base. Which approach to haemostasis is most appropriate?`,
      options: [
        `Under-run with sutures above and below the bleeding point plus a U-stitch medially, then close the incision transversely`,
        `Pack the ulcer with oxidised cellulose and close longitudinally`,
        `Ligate the common hepatic artery at its origin`,
        `Place a single figure-of-eight stitch deep into the pancreas and close longitudinally`,
        `Excise the posterior duodenal wall en bloc with the head of the pancreas`,
      ],
      correctAnswer: 0,
      explanation: `The gastroduodenal artery runs behind the first part of the duodenum. Three-point ligation controls it proximally and distally and the medial U-stitch controls the transverse pancreatic branch; transverse (Heineke–Mikulicz) closure avoids stenosis. Packing alone is unreliable. Common hepatic ligation is unnecessary and risky. A single deep stitch may miss branches and risks the common bile duct, and longitudinal closure narrows the lumen. Pancreatoduodenectomy is grossly excessive.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man presents 6 hours after sudden severe epigastric pain that spread across his abdomen. He has board-like rigidity. Erect chest radiograph shows no free gas. Pulse is 110/min and blood pressure is normal. What is the best next step?`,
      options: [
        `Exclude perforation and treat as gastritis`,
        `Barium meal to look for an ulcer`,
        `CT abdomen to look for free gas and fluid`,
        `Discharge with oral PPI and review in a week`,
        `Upper GI endoscopy to identify the perforation`,
      ],
      correctAnswer: 2,
      explanation: `Free gas is absent on the erect chest radiograph in roughly a fifth to a third of perforations, so a normal film does not exclude it. In a stable patient with an uncertain diagnosis, CT is the most sensitive test for small amounts of free gas and fluid. Barium is contraindicated because it causes barium peritonitis if leaked. Endoscopy insufflates air and can enlarge a perforation. Discharge or treatment as gastritis in a patient with rigidity is dangerous.`,
    },
    {
      id: 'q8',
      question: `A 70-year-old woman with heart failure presents 36 hours after the onset of abdominal pain. Blood pressure is 85/50 mmHg despite fluids. Erect chest radiograph shows free gas. What is her Boey score?`,
      options: [
        `0`,
        `1`,
        `2`,
        `Cannot be calculated without serum lactate`,
        `3`,
      ],
      correctAnswer: 4,
      explanation: `The Boey score gives one point each for major medical illness, preoperative shock (systolic pressure below 100 mmHg) and perforation present for more than 24 hours. She has heart failure, systolic pressure of 85 mmHg and a 36-hour delay, scoring 3, which predicts very high mortality. Lactate is not part of the score. Scores of 1 or 2 undercount her factors. Recognising this high risk should prompt senior involvement and frank discussion with the family.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old man undergoes laparotomy for peritonitis. A 6 mm perforation is found on the anterior wall of the gastric antrum, 4 cm from the pylorus, with indurated edges. He is stable. Which step must be included in the operation?`,
      options: [
        `Truncal vagotomy and pyloroplasty`,
        `Biopsy of the perforation edge before omental patch repair`,
        `Total gastrectomy`,
        `Highly selective vagotomy`,
        `Closure without omentum and no further steps`,
      ],
      correctAnswer: 1,
      explanation: `Gastric perforations may be due to carcinoma, so the edge should be biopsied (or the ulcer excised) at repair, and endoscopy should follow at about 6–8 weeks. Omental patch repair is appropriate for a small perforation in a stable patient. Vagotomy is no longer routine because H. pylori eradication and PPIs prevent recurrence. Total gastrectomy is excessive without a diagnosis. Simple closure without omentum is weaker and omits the essential biopsy.`,
    },
    {
      id: 'q10',
      question: `A 24-year-old man presents 4 hours after sudden epigastric pain. He is stable, with tenderness localised to the epigastrium and no generalised peritonitis. CT shows a small amount of free gas, and a water-soluble contrast study shows no leak. He declines surgery. Which management is most appropriate?`,
      options: [
        `Discharge home on oral omeprazole`,
        `Endoscopy to close the perforation with a clip`,
        `Observation without nasogastric tube or antibiotics`,
        `Non-operative management with nasogastric suction, IV fluids, PPI and antibiotics, with close senior review`,
        `Laparotomy against his wishes`,
      ],
      correctAnswer: 3,
      explanation: `The Taylor non-operative approach suits young, stable patients presenting early with localised signs and a sealed perforation on contrast study. It requires nasogastric decompression, IV fluids, PPI and antibiotics with repeated senior review, and laparotomy if he fails to improve within 12–24 hours. Discharge or observation without treatment is unsafe. Endoscopic closure is not standard first-line. Operating against a competent patient's refusal is unlawful and unnecessary when non-operative care is reasonable.`,
    },
    {
      id: 'q11',
      question: `A 50-year-old man has vomited large volumes of undigested food for 6 weeks. He has a succussion splash. Blood tests show sodium 130 mmol/L, potassium 2.6 mmol/L, chloride 78 mmol/L and bicarbonate 38 mmol/L. His urine is acidic. Which statement best explains the acidic urine?`,
      options: [
        `He has a coexisting renal tubular acidosis`,
        `The kidney is excreting excess bicarbonate`,
        `Aldosterone-driven sodium retention exchanges sodium for potassium and hydrogen ions as chloride is depleted`,
        `Vomiting has caused a metabolic acidosis`,
        `Hypercalcaemia is impairing renal concentrating ability`,
      ],
      correctAnswer: 2,
      explanation: `Vomiting of gastric acid causes hypochloraemic hypokalaemic alkalosis. Volume depletion stimulates aldosterone, and with chloride depleted the distal tubule reabsorbs sodium in exchange for potassium and hydrogen ions, producing paradoxical aciduria. Early on, bicarbonate is excreted and urine is alkaline, but not at this stage. He is alkalotic, not acidotic. Renal tubular acidosis and hypercalcaemia do not fit the findings. Correction needs 0.9% saline with potassium.`,
    },
    {
      id: 'q12',
      question: `A 50-year-old man with peptic pyloric stenosis is admitted after weeks of vomiting. He is dehydrated, with potassium 2.6 mmol/L, chloride 78 mmol/L and bicarbonate 38 mmol/L. Which intravenous fluid regimen will best correct his metabolic disturbance?`,
      options: [
        `0.9% sodium chloride with potassium chloride, once urine output is established`,
        `5% dextrose alone`,
        `Sodium bicarbonate 8.4%`,
        `Hartmann's solution without potassium`,
        `Dilute hydrochloric acid infusion as first-line`,
      ],
      correctAnswer: 0,
      explanation: `The alkalosis is chloride and volume responsive. 0.9% saline replaces sodium, chloride and volume, and added potassium corrects hypokalaemia; the kidney can then excrete bicarbonate. Dextrose alone provides no chloride and worsens hyponatraemia. Bicarbonate would worsen alkalosis. Hartmann's contains lactate, metabolised to bicarbonate, and too little chloride, and without potassium it will not correct the deficit. Acid infusion is reserved for extreme, refractory cases and is almost never needed.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old man with gastric outlet obstruction undergoes endoscopy after lavage. There is a tight pyloric stricture with an irregular, nodular ulcer. Biopsies are reported as chronic inflammation only. What is the most appropriate next step?`,
      options: [
        `Balloon dilatation and discharge`,
        `Triple therapy and no further investigation`,
        `Highly selective vagotomy`,
        `Repeat multiple biopsies and CT staging, with resection if malignancy cannot be excluded`,
        `Pyloroplasty`,
      ],
      correctAnswer: 3,
      explanation: `In adults, malignancy is now a leading cause of gastric outlet obstruction, and a single negative biopsy from an irregular nodular ulcer does not exclude carcinoma. Repeat multiple biopsies and CT are needed, and if doubt persists, distal gastrectomy treats both benign and malignant disease. Dilatation of a possible cancer delays diagnosis. Eradication alone ignores the suspicion. Highly selective vagotomy does not relieve obstruction, and pyloroplasty through scarred or malignant tissue is unsuitable.`,
    },
    {
      id: 'q14',
      question: `A 58-year-old woman has an ulcer high on the lesser curve, 2 cm below the gastro-oesophageal junction. Acid secretion is low. According to the modified Johnson classification, what type is this?`,
      options: [
        `Type I`,
        `Type IV`,
        `Type II`,
        `Type III`,
        `Type V`,
      ],
      correctAnswer: 1,
      explanation: `Type IV gastric ulcers lie high on the lesser curve near the gastro-oesophageal junction and are associated with low or normal acid secretion; they are technically difficult to resect. Type I lies at the incisura. Type II is a gastric ulcer combined with duodenal ulcer and Type III is prepyloric; both are acid-driven and behave like duodenal ulcer. Type V can occur anywhere and is NSAID-induced.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man has multiple ulcers in the second part of the duodenum and proximal jejunum, chronic diarrhoea and recurrence after previous ulcer surgery. He is H. pylori negative and takes no NSAIDs. Which investigation is most appropriate first?`,
      options: [
        `Barium follow-through`,
        `Colonoscopy`,
        `Serum H. pylori IgG`,
        `Abdominal ultrasound`,
        `Fasting serum gastrin with simultaneous gastric pH`,
      ],
      correctAnswer: 4,
      explanation: `Multiple post-bulbar and jejunal ulcers, diarrhoea, recurrence after surgery and negative H. pylori and NSAID history suggest Zollinger–Ellison syndrome. A fasting gastrin more than ten times normal with gastric pH below 2 is diagnostic; secretin testing helps in equivocal cases. PPI use must be considered when interpreting gastrin. Serology adds nothing as he is already negative. Barium, colonoscopy and ultrasound do not establish the diagnosis, though imaging is later used to localise the tumour.`,
    },
    {
      id: 'q16',
      question: `A 72-year-old man with stable coronary disease on low-dose aspirin presented with a bleeding gastric ulcer, treated endoscopically 3 days ago. He is now stable and H. pylori positive. What is the most appropriate plan for his aspirin?`,
      options: [
        `Restart aspirin now with PPI cover and eradicate H. pylori`,
        `Stop aspirin permanently`,
        `Replace aspirin with a non-selective NSAID`,
        `Withhold aspirin for 3 months until the ulcer has healed`,
        `Restart aspirin without a PPI once eradication is confirmed`,
      ],
      correctAnswer: 0,
      explanation: `In patients on aspirin for secondary cardiovascular prevention, early resumption (within days, once haemostasis is secure) with PPI co-therapy reduces cardiovascular death and overall mortality despite a small increase in rebleeding. H. pylori eradication further reduces recurrence. Permanent or prolonged cessation increases cardiovascular events. A non-selective NSAID carries greater gastrointestinal risk and no proven cardioprotection. PPI cover should continue even after eradication in such a high-risk patient.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old woman with osteoarthritis has had a previous bleeding peptic ulcer. She now needs regular anti-inflammatory treatment because paracetamol has failed. She has no cardiovascular disease and is H. pylori negative. Which approach gives the greatest gastrointestinal protection?`,
      options: [
        `Enteric-coated diclofenac`,
        `Diclofenac given by intramuscular injection`,
        `Ibuprofen with an H2-receptor antagonist at standard dose`,
        `Naproxen with sucralfate`,
        `A COX-2 selective inhibitor combined with a PPI`,
      ],
      correctAnswer: 4,
      explanation: `In a patient with very high gastrointestinal risk (previous bleeding ulcer) and low cardiovascular risk, a COX-2 selective inhibitor plus a PPI gives the lowest rate of recurrent ulcer complications. Enteric coating and parenteral routes do not prevent ulceration because the main mechanism is systemic prostaglandin inhibition. Standard-dose H2-receptor antagonists protect poorly against gastric ulcer. Sucralfate is not an effective prophylactic agent for NSAID ulcers.`,
    },
    {
      id: 'q18',
      question: `A 46-year-old trader in Enugu has an H. pylori-positive duodenal ulcer. Local data suggest high metronidazole resistance and rising clarithromycin resistance, and susceptibility testing is unavailable. He has no penicillin allergy. Which first-line regimen is most appropriate?`,
      options: [
        `PPI, clarithromycin and metronidazole for 7 days`,
        `PPI and amoxicillin for 5 days`,
        `Bismuth quadruple therapy for 14 days`,
        `PPI alone for 8 weeks`,
        `Clarithromycin and amoxicillin without a PPI for 14 days`,
      ],
      correctAnswer: 2,
      explanation: `Where clarithromycin resistance is high or unknown, consensus guidelines recommend bismuth quadruple therapy for 14 days; the tetracycline and bismuth components are little affected by resistance, and full doses can overcome much metronidazole resistance. A 7-day clarithromycin–metronidazole regimen is weak here. A 5-day dual regimen is too short. PPI alone heals but does not cure the infection, so the ulcer recurs. Antibiotics without acid suppression perform poorly.`,
    },
    {
      id: 'q19',
      question: `A 38-year-old woman presents with dyspepsia. She is 22 weeks pregnant. Endoscopy shows a duodenal ulcer, and the rapid urease test is positive. There is no bleeding. What is the most appropriate management?`,
      options: [
        `Bismuth quadruple therapy immediately`,
        `Omeprazole now, deferring H. pylori eradication until after delivery`,
        `Misoprostol to protect the mucosa`,
        `Clarithromycin triple therapy immediately`,
        `Elective highly selective vagotomy in the second trimester`,
      ],
      correctAnswer: 1,
      explanation: `Acid suppression with a PPI (omeprazole has the most safety data) heals the ulcer in pregnancy. Eradication is usually deferred until after delivery: tetracycline and bismuth are contraindicated and there is no urgency in an uncomplicated ulcer. Misoprostol causes uterine contraction and miscarriage and is contraindicated. Immediate triple therapy exposes the fetus to unnecessary antibiotics. Elective ulcer surgery has no role.`,
    },
    {
      id: 'q20',
      question: `A 79-year-old woman on prednisolone for polymyalgia becomes confused with a pulse of 118/min two days after a fall. Her abdomen is soft with mild epigastric tenderness. Which diagnosis must be actively excluded?`,
      options: [
        `Functional dyspepsia`,
        `Gastro-oesophageal reflux disease`,
        `Biliary colic`,
        `Perforated peptic ulcer`,
        `Early dumping syndrome`,
      ],
      correctAnswer: 3,
      explanation: `In the elderly and in patients on corticosteroids, perforation may cause few abdominal signs because the inflammatory response is blunted; confusion and tachycardia may be the main clues. An erect chest radiograph and, if negative, a CT should be performed. Functional dyspepsia and reflux do not cause tachycardia and confusion. Biliary colic is unlikely to present this way. Dumping occurs only after gastric surgery.`,
    },
    {
      id: 'q21',
      question: `A 60-year-old man had a Billroth II (Polya) gastrectomy 20 years ago. He complains of sweating, palpitations, crampy abdominal pain and diarrhoea 20 minutes after meals. What is the most likely diagnosis and first-line treatment?`,
      options: [
        `Early dumping; small, frequent, dry meals avoiding simple sugars`,
        `Late dumping; immediate revision to Roux-en-Y`,
        `Afferent loop syndrome; urgent laparotomy`,
        `Bile reflux gastritis; cholestyramine`,
        `Stump carcinoma; total gastrectomy`,
      ],
      correctAnswer: 0,
      explanation: `Symptoms within 15–30 minutes of a meal, with vasomotor and abdominal features, are early dumping, caused by rapid entry of hyperosmolar chyme into the jejunum and fluid shifts. Dietary changes (small dry meals, less simple sugar, fluids between meals) are first-line, with octreotide for refractory cases. Late dumping occurs 1–3 hours after meals from hypoglycaemia. Afferent loop syndrome causes pain relieved by bilious vomiting. Bile reflux causes constant pain and bilious vomiting. Nothing suggests carcinoma.`,
    },
    {
      id: 'q22',
      question: `A 35-year-old man with a duodenal ulcer has taken omeprazole 20 mg daily for 10 weeks, yet the ulcer is unhealed at repeat endoscopy. He was treated for H. pylori 3 months ago, but cure was never confirmed. What is the most appropriate next step?`,
      options: [
        `Highly selective vagotomy`,
        `Double the omeprazole dose indefinitely`,
        `Truncal vagotomy and antrectomy`,
        `Change to an H2-receptor antagonist`,
        `Check adherence, hidden NSAID use and H. pylori status`,
      ],
      correctAnswer: 4,
      explanation: `A refractory ulcer demands a search for the cause: poor adherence, persistent H. pylori, hidden NSAIDs or analgesic powders, smoking, malignancy and hypersecretory states such as gastrinoma. Untreated persistent infection is a common reason, so cure must be checked (allowing for PPI-related false negatives). Surgery is premature before causes are excluded. Doubling the PPI without investigation ignores the cause, and switching to a less potent H2-receptor antagonist is illogical.`,
    },
    {
      id: 'q23',
      question: `A 57-year-old woman with a 3 cm benign-looking ulcer on the lesser curve at the incisura has biopsies showing chronic inflammation and H. pylori. She is treated with eradication therapy and a PPI. Which follow-up is most appropriate?`,
      options: [
        `No follow-up once symptoms settle`,
        `Barium meal at 6 months`,
        `Repeat endoscopy at about 8–12 weeks with biopsy of any residual ulcer`,
        `Serology at 4 weeks to confirm cure`,
        `CT abdomen at 12 months`,
      ],
      correctAnswer: 2,
      explanation: `Gastric ulcers carry a risk of malignancy that a single set of biopsies may miss, so repeat endoscopy at about 8–12 weeks is recommended to confirm healing and re-biopsy any residual ulcer. Symptom relief does not exclude cancer, since malignant ulcers may heal partially on PPI. Barium and CT are less sensitive than endoscopy and do not allow biopsy. Serology cannot confirm eradication because antibodies persist after cure.`,
    },
    {
      id: 'q24',
      question: `A 66-year-old man presents with haematemesis. Pulse is 88/min, systolic blood pressure 132 mmHg, haemoglobin 142 g/L and urea normal. He has no melaena, syncope, liver disease or heart failure. How should his risk be interpreted?`,
      options: [
        `High Rockall score; emergency endoscopy within 2 hours`,
        `Very low Glasgow–Blatchford score; he may be considered for early outpatient endoscopy`,
        `Forrest Ia lesion likely; surgery should be planned`,
        `High Boey score; prepare for laparotomy`,
        `AIMS65 score of 4; admit to intensive care`,
      ],
      correctAnswer: 1,
      explanation: `The Glasgow–Blatchford score uses urea, haemoglobin, systolic pressure, pulse, melaena, syncope, liver disease and heart failure. All are normal, giving a score of 0, which identifies patients at very low risk of needing intervention who may be managed as outpatients with early endoscopy. The Rockall score needs endoscopic findings. Forrest is an endoscopic classification and cannot be inferred clinically. Boey applies to perforation. His AIMS65 score is at most 1 (age only).`,
    },
    {
      id: 'q25',
      question: `At laparotomy for a perforated duodenal ulcer presenting after 48 hours, the surgeon finds a 3.5 cm perforation of the first part of the duodenum with friable edges. The patient is stable after resuscitation. Which option is most appropriate?`,
      options: [
        `Standard omental patch repair alone with no further measures`,
        `Highly selective vagotomy with simple closure`,
        `Non-operative management after closing the abdomen`,
        `Omental plug of the defect with pyloric exclusion and gastrojejunostomy`,
        `Total gastrectomy with Roux-en-Y reconstruction`,
      ],
      correctAnswer: 3,
      explanation: `Perforations larger than about 2–3 cm with friable edges often fail a standard omental patch. Plugging the defect and excluding the pylorus with a gastrojejunostomy diverts gastric content away from the repair; tube duodenostomy, a jejunal serosal patch or distal gastrectomy are alternatives, chosen by experience and the patient's condition. Highly selective vagotomy adds time and does not secure the repair. Abandoning repair at laparotomy is unsafe. Total gastrectomy is unnecessary for a duodenal perforation.`,
    },
  ],
};

export default article;
