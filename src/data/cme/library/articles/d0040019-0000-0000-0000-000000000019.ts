import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Oesophageal Cancer: Diagnosis, Staging and Surgical Management`,

  overview: `Oesophageal cancer is one of the most lethal solid tumours. Worldwide it is among the ten commonest cancers and one of the leading causes of cancer death, and in most series fewer than one patient in five is alive five years after diagnosis. The reasons are anatomical and biological. The oesophagus is a distensible tube with no serosa, a rich longitudinal submucosal lymphatic network and close relations to the airway, aorta, pericardium and spine. Dysphagia to solids, the cardinal symptom, usually appears only when more than half to two thirds of the lumen is narrowed, by which time the tumour has often penetrated the wall and spread to lymph nodes.

Two histological types dominate and they behave as almost separate diseases. Squamous cell carcinoma (SCC) arises in the upper and middle oesophagus, is linked to tobacco, alcohol, very hot drinks, dietary carcinogens, poverty and previous caustic injury, and remains the commonest type in Africa and Asia. Adenocarcinoma arises in the distal oesophagus and the oesophagogastric junction (OGJ), develops through the gastro-oesophageal reflux, Barrett oesophagus, dysplasia and carcinoma sequence, and has become the dominant type in North America, Western Europe and Australia. The two differ in their response to chemoradiotherapy, in the operations used and in the evidence that guides treatment.

At the University of Nigeria Teaching Hospital, Enugu, as in most West African centres, the typical patient is a middle-aged or elderly adult who presents months after the onset of progressive dysphagia, having lost a great deal of weight, often with a tumour that is already locally advanced or metastatic. Curative surgery is therefore offered to a minority, and a large part of the surgeon's work is accurate staging, nutritional rescue and good palliation of dysphagia. For the selected patient who is fit and has resectable disease, multimodal therapy (neoadjuvant chemoradiotherapy or perioperative chemotherapy followed by a radical oesophagectomy with two-field lymphadenectomy) offers the best chance of cure.

This lecture covers definitions and epidemiology, the applied anatomy that explains the operations and their complications, aetiology and pathology, the AJCC/UICC eighth edition staging system, clinical features, investigations and their interpretation, multidisciplinary decision making, endoscopic therapy for early cancer, neoadjuvant and perioperative treatment, the choice and conduct of oesophagectomy, postoperative care and complications, palliation, prognosis, special groups and practice in resource-limited settings. It is pitched at final MBBS level with the extra depth required for the WACS and NPMCN Part II examinations.`,

  learningObjectives: [
    `Describe the epidemiology, risk factors and molecular pathways of oesophageal squamous cell carcinoma and adenocarcinoma, and explain why they behave as different diseases.`,
    `Apply the surgical anatomy of the oesophagus (segments, distances from the incisors, blood supply, lymphatic drainage and relations) to staging, choice of operation and recognition of complications.`,
    `Stage oesophageal cancer using the AJCC/UICC eighth edition TNM system and the Siewert classification of junctional tumours, and choose and interpret endoscopy, endoscopic ultrasound, CT, PET-CT, bronchoscopy and laparoscopy appropriately.`,
    `Construct a stage-directed management plan, including endoscopic resection for early disease, neoadjuvant chemoradiotherapy (CROSS) or perioperative chemotherapy (FLOT), definitive chemoradiotherapy and adjuvant immunotherapy, citing the landmark trials.`,
    `Compare transhiatal, Ivor Lewis, McKeown and minimally invasive oesophagectomy, and describe the principles of conduit preparation, anastomosis and lymphadenectomy.`,
    `Recognise, prevent and manage the major complications of oesophagectomy, especially anastomotic leak, conduit necrosis, pulmonary complications, chylothorax and recurrent laryngeal nerve injury.`,
    `Plan nutritional support and palliation of malignant dysphagia and tracheo-oesophageal fistula, adapting management to elderly patients and to resource-limited settings such as ours.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `Oesophageal cancer means a primary malignant tumour arising from the oesophageal epithelium or wall. More than 95% are carcinomas, either squamous cell carcinoma or adenocarcinoma. Rare primary malignancies include small cell (neuroendocrine) carcinoma, adenosquamous and adenoid cystic carcinoma, carcinosarcoma, melanoma, leiomyosarcoma, gastrointestinal stromal tumour and lymphoma. Secondary involvement by direct invasion from lung or thyroid cancer, or compression by malignant mediastinal nodes, can mimic primary disease and must be excluded.

Several terms recur throughout this lecture and in examinations.

- **Oesophagogastric junction (OGJ) cancer** is an adenocarcinoma whose epicentre lies within 5 cm of the anatomical junction. Under the AJCC eighth edition, a tumour whose epicentre is no more than 2 cm into the proximal stomach is staged as oesophageal; one whose epicentre is more than 2 cm distal to the junction is staged as gastric.
- **Barrett oesophagus** is replacement of the normal stratified squamous lining of the distal oesophagus by metaplastic columnar epithelium (intestinal metaplasia with goblet cells in most definitions) extending at least 1 cm above the OGJ.
- **High-grade dysplasia** (HGD) is neoplasia confined to the epithelium; it is the Tis category in the TNM system.
- **Early and superficial oesophageal cancer**: in the Japanese Esophageal Society definitions, **early** cancer is confined to the mucosa (T1a) and **superficial** cancer is confined to the mucosa or submucosa (T1a or T1b), in both cases whatever the nodal status. Western writers often use "early" loosely for any T1 tumour, so define your terms in an examination.
- **Locally advanced** disease is T2 or deeper, or any node-positive disease, without distant metastasis.
- **Oesophagectomy** is resection of the oesophagus with reconstruction, usually with a gastric conduit, and a regional lymphadenectomy.
- **R0 resection** means no tumour at any margin on microscopy; R1 means microscopic tumour at a margin (including the circumferential radial margin); R2 means macroscopic residual disease.
- **Pathological complete response (pCR)** means no viable tumour in the resected oesophagus or nodes after neoadjuvant therapy (ypT0N0).

This article concentrates on surgical management of carcinoma. Benign strictures, achalasia, caustic injury and gastric cancer are covered elsewhere in the library and appear here only as risk factors or differential diagnoses.`,
      subsections: [
        {
          title: `Global burden and distribution`,
          content: `According to GLOBOCAN 2020 estimates, oesophageal cancer accounted for about 604,000 new cases and about 544,000 deaths worldwide in 2020, placing it seventh in incidence and sixth in cancer mortality. The ratio of deaths to new cases, close to 0.9, tells its own story about the lethality of the disease.

Incidence varies more than for almost any other cancer, which points strongly to environmental causes.

- **The Asian belt** runs from northern Iran through Central Asia to northern China. China alone accounts for roughly half of all cases in the world, nearly all of them SCC.
- **The African oesophageal cancer corridor** runs along the eastern side of the continent, from Ethiopia and Kenya through Uganda, Tanzania, Malawi and Mozambique to South Africa. Rates here are among the highest recorded anywhere and the disease affects comparatively young adults. SCC predominates.
- **Western countries** have seen a fall in SCC with reduced smoking, and a marked rise in adenocarcinoma since the 1970s, driven by obesity and reflux disease. In the United States, United Kingdom and Australia adenocarcinoma is now the commoner type.

Men are affected two to four times more often than women for SCC, and up to six to eight times more often for adenocarcinoma. Incidence rises steeply after the age of 50.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Oesophageal cancer is much less common in West Africa than in the eastern corridor, and it does not appear among the leading cancers in Nigerian cancer registry reports. Reliable population-based incidence figures are scarce, so you should avoid quoting precise local rates in examinations. What hospital series from Nigerian teaching hospitals consistently describe is the following pattern.

- SCC is the predominant histological type, mostly in the middle and lower thirds.
- Patients present late, frequently with complete dysphagia, marked weight loss and anaemia, and many are already unresectable or unfit for surgery at first contact.
- A substantial proportion are managed with palliative procedures (feeding gastrostomy or jejunostomy, intubation or stenting) rather than resection.
- Access to endoscopic ultrasound, PET-CT and radiotherapy is limited and unevenly distributed, which shapes what is realistic.

The rise in obesity and reflux disease in urban Nigeria makes it likely that adenocarcinoma of the distal oesophagus and junction will become more common over the coming decades, and Barrett oesophagus is now diagnosed regularly at endoscopy in our larger centres.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy Applied to Cancer`,
      content: `The oesophagus is a muscular tube about 25 cm long that begins at the lower border of the cricoid cartilage, opposite C6, and ends at the cardia, opposite T11. Endoscopists describe positions by distance from the upper incisor teeth, and this is the language of staging and operative planning.`,
      subsections: [
        {
          title: `Segments and endoscopic landmarks`,
          content: `| Segment (AJCC) | Distance from incisors | Boundaries | Usual operative approach |
|---|---|---|---|
| Cervical | 15–20 cm | Cricopharyngeus to sternal notch | Often definitive chemoradiotherapy; pharyngolaryngo-oesophagectomy if resected |
| Upper thoracic | 20–25 cm | Sternal notch to azygos vein | McKeown (three-stage) oesophagectomy |
| Middle thoracic | 25–30 cm | Azygos vein to inferior pulmonary vein | Ivor Lewis or McKeown |
| Lower thoracic and abdominal | 30–40 cm | Inferior pulmonary vein to the OGJ | Ivor Lewis; transhiatal in selected patients |

The three natural constrictions are at the cricopharyngeus (about 15 cm), where the aortic arch and left main bronchus cross (about 22–27 cm) and at the hiatus (about 40 cm). Tumours at the level of the carina lie in direct contact with the left main bronchus and the membranous trachea, which is why bronchoscopy is needed for upper and middle third tumours, and why a tracheo-oesophageal fistula is a typical late event.`,
        },
        {
          title: `Wall structure and absence of serosa`,
          content: `The wall consists of mucosa (epithelium, lamina propria and muscularis mucosae), submucosa, muscularis propria (inner circular and outer longitudinal layers) and adventitia. There is no serosa except for the short intra-abdominal segment. Two consequences follow.

- There is no barrier to radial spread into the mediastinum, so T3 and T4 disease is common at presentation and the circumferential resection margin matters.
- Anastomoses lack the strong serosal layer that helps bowel anastomoses heal, which contributes to the higher leak rate.

The submucosa contains a dense longitudinal lymphatic plexus. Lymph can travel long distances within the wall before entering nodes, so submucosal skip lesions and nodal metastases far from the primary are common. Even T1b tumours (into the submucosa) have nodal metastases in roughly a fifth to nearly half of cases, depending on the depth of invasion, which is why most T1b lesions need oesophagectomy rather than endoscopic resection alone.`,
        },
        {
          title: `Blood supply and the gastric conduit`,
          content: `The oesophagus receives segmental arterial branches: the inferior thyroid arteries to the cervical part, bronchial and direct aortic branches to the thoracic part, and the left gastric and left inferior phrenic arteries to the abdominal part. These vessels are small and the oesophagus tolerates mobilisation poorly over long distances, which is why the oesophagus itself is rarely used for reconstruction.

The stomach is the conduit of choice because it reaches the neck easily and has a robust blood supply. Once the left gastric artery and the short gastric vessels are divided, the conduit depends on the **right gastroepiploic artery**, with a contribution from the right gastric artery. The surgeon must protect the gastroepiploic arcade along the greater curve throughout mobilisation. The tip of the conduit (the old fundus) is the least well perfused part and is the usual site of ischaemic leak or necrosis. Colon (based on the left colic or middle colic vessels) and jejunum (often as a supercharged pedicled loop or free graft) are the alternatives when the stomach is unavailable.`,
        },
        {
          title: `Lymphatic drainage and nerves`,
          content: `Regional lymph nodes for oesophageal cancer, in the eighth edition, extend from the periesophageal nodes of the neck to the coeliac axis. They are grouped into three fields.

- **Abdominal field**: paracardial, lesser curve, left gastric, common hepatic, splenic and coeliac nodes.
- **Thoracic (mediastinal) field**: paraoesophageal, subcarinal, tracheobronchial, aortopulmonary, posterior mediastinal and recurrent laryngeal nerve chain nodes.
- **Cervical field**: deep cervical, supraclavicular and recurrent laryngeal nerve nodes in the neck.

Upper third tumours tend to drain upwards and middle third tumours in both directions; lower third and junctional tumours drain mainly to the abdominal field. Two-field lymphadenectomy (abdominal plus mediastinal) is standard in Western practice; three-field dissection adds the neck and is used mainly by Japanese and Chinese surgeons for upper and middle third SCC.

Both **recurrent laryngeal nerves** run in the tracheo-oesophageal grooves, close to the nodes that matter most in SCC, and can be injured during upper mediastinal or cervical dissection, causing hoarseness, ineffective cough and aspiration. The **thoracic duct** ascends between the aorta and the azygos vein on the right of the oesophagus and crosses to the left at about T5; injury causes chylothorax. The **vagus nerves** form the oesophageal plexus and are divided at oesophagectomy, which removes pyloric relaxation and explains delayed conduit emptying.`,
        },
      ],
    },
    {
      title: `Aetiology, Risk Factors and Pathology`,
      content: `The two main histological types have different causes, precursors, sites and behaviour. Examiners expect a comparative answer.`,
      subsections: [
        {
          title: `Comparison of the two main types`,
          content: `| Feature | Squamous cell carcinoma | Adenocarcinoma |
|---|---|---|
| Usual site | Upper and middle thirds | Lower third and OGJ |
| Major risk factors | Tobacco, alcohol, hot drinks, nitrosamines, poor diet, caustic injury, achalasia | Reflux disease, Barrett oesophagus, central obesity, tobacco |
| Precursor lesion | Squamous dysplasia | Barrett metaplasia then dysplasia |
| Predominant regions | Africa, Asia, worldwide overall | North America, Western Europe, Australia |
| Common molecular changes | TP53, CDKN2A, NOTCH1 and squamous lineage genes (SOX2, TP63) | TP53, ERBB2 (HER2) and other receptor tyrosine kinase amplifications |
| Response to chemoradiotherapy | High; pCR in about half after CROSS | Lower; pCR in about a quarter after CROSS |
| Role of definitive chemoradiotherapy | Accepted alternative to surgery in selected patients | Generally inferior to surgery |
| Lymph node spread | Cervical, mediastinal and abdominal | Mainly mediastinal and abdominal |`,
        },
        {
          title: `Risk factors for squamous cell carcinoma`,
          content: `- **Tobacco and alcohol** act synergistically; together they account for most SCC in Western countries. Acetaldehyde, the toxic metabolite of alcohol, accumulates in people with inactive ALDH2 variants, which are common in East Asia.
- **Very hot beverages**: the International Agency for Research on Cancer classifies drinking very hot beverages (above 65 °C) as probably carcinogenic, and this is thought to contribute in East Africa, Iran and South America.
- **Dietary factors**: N-nitroso compounds, fungal contamination of stored grain, deficiency of fruit and vegetables, zinc and selenium.
- **Polycyclic aromatic hydrocarbons** from indoor wood and charcoal smoke and from smoked foods.
- **Caustic (lye) stricture**: carcinoma develops decades after childhood ingestion, often at the level of the tracheal bifurcation. Long-term endoscopic surveillance is advised.
- **Achalasia**: chronic stasis and fermentation give a markedly raised risk of SCC, usually 15 or more years after onset.
- **Plummer–Vinson (Paterson–Brown-Kelly) syndrome**: iron deficiency, glossitis and a postcricoid web; associated with postcricoid carcinoma, mainly in women.
- **Tylosis (focal non-epidermolytic palmoplantar keratoderma)**: a rare autosomal dominant condition with a very high lifetime risk of SCC, caused by RHBDF2 mutations.
- **Previous head and neck SCC or mediastinal radiotherapy** (field cancerisation).
- The role of human papillomavirus is uncertain and varies by region; it is not an established cause in most populations.`,
        },
        {
          title: `Barrett oesophagus and adenocarcinoma`,
          content: `Chronic gastro-oesophageal reflux injures the squamous epithelium and, in some patients, healing occurs with columnar metaplasia. The progression is reflux, Barrett metaplasia, low-grade dysplasia, high-grade dysplasia and invasive adenocarcinoma. Risk factors are male sex, central obesity, long-standing reflux, older age, white ethnicity, smoking and a family history. Colonisation with Helicobacter pylori is associated with a lower risk, probably because atrophic gastritis reduces acid output.

The annual risk of cancer in non-dysplastic Barrett oesophagus is low, in the order of 0.1–0.5% per year in modern series, but it rises steeply with dysplasia. Management in brief:

- Non-dysplastic Barrett: acid suppression with a proton pump inhibitor and endoscopic surveillance with the Seattle biopsy protocol (four-quadrant biopsies every 1–2 cm plus targeted biopsy of any visible lesion), at intervals guided by segment length.
- Low-grade dysplasia confirmed by a second expert gastrointestinal pathologist: endoscopic ablation, usually radiofrequency ablation, or close surveillance.
- High-grade dysplasia or intramucosal cancer: endoscopic resection of any visible lesion followed by ablation of the remaining Barrett segment. Oesophagectomy for HGD is now reserved for failure of endoscopic therapy.`,
        },
        {
          title: `Macroscopic and microscopic pathology`,
          content: `Macroscopically, tumours may be fungating (polypoid), ulcerative, infiltrating (stenosing) or mixed. Early lesions are graded by the Paris classification of superficial neoplasia (protruding 0-I, flat 0-II and excavated 0-III), which predicts depth of invasion and guides endoscopic resection.

The pathologist's report after resection should state histological type and grade, depth of invasion, lymphovascular and perineural invasion, proximal, distal and circumferential margins, number of nodes examined and involved, and, after neoadjuvant therapy, the tumour regression grade (for example the Mandard grade, from TRG 1, complete regression, to TRG 5, no regression). HER2 status and mismatch repair status should be tested in advanced adenocarcinoma and PD-L1 expression in advanced disease of either type, because they determine eligibility for targeted therapy and immunotherapy.

Spread occurs by direct extension (to trachea, bronchus, aorta, pericardium, pleura, vertebrae and recurrent laryngeal nerves), by lymphatics (including skip metastases) and by the bloodstream (liver, lungs, bone, adrenal glands and brain). Transcoelomic spread to the peritoneum is a feature of junctional adenocarcinoma.`,
        },
      ],
    },
    {
      title: `Staging and Classification`,
      content: `Staging uses the eighth edition of the AJCC/UICC TNM system (2017), which has separate clinical (cTNM), pathological (pTNM) and post-neoadjuvant pathological (ypTNM) stage groupings, and separate groupings for SCC and adenocarcinoma. Grade and, for SCC, tumour location also enter some stage groups. You must know the T, N and M definitions exactly; the full stage grouping tables are best looked up.`,
      subsections: [
        {
          title: `TNM definitions (AJCC eighth edition)`,
          content: `| Category | Definition |
|---|---|
| Tis | High-grade dysplasia confined to the epithelium |
| T1a | Invades lamina propria or muscularis mucosae |
| T1b | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades adventitia |
| T4a | Invades pleura, pericardium, azygos vein, diaphragm or peritoneum (resectable structures) |
| T4b | Invades aorta, vertebral body or trachea (unresectable structures) |
| N0 | No regional lymph node metastasis |
| N1 | Metastasis in 1–2 regional nodes |
| N2 | Metastasis in 3–6 regional nodes |
| N3 | Metastasis in seven or more regional nodes |
| M0 | No distant metastasis |
| M1 | Distant metastasis |

Two points are commonly examined. First, nodal category depends on the number of involved regional nodes, not their location, and coeliac nodes are regional (in older editions they were M1a). Regional nodes run from the cervical periesophageal nodes to the coeliac nodes whatever the site of the primary; supraclavicular and other more distant nodes are interpreted differently between centres and, for a distal tumour, are usually treated as distant disease. Second, the distinction between T4a and T4b is the distinction between resectable and unresectable local invasion.`,
        },
        {
          title: `Simplified clinical stage groups`,
          content: `For practical decision making, most multidisciplinary teams think in the following groups, which correspond broadly to the eighth edition stages.

| Group | TNM | Usual treatment intent |
|---|---|---|
| Very early | Tis, T1a N0 | Endoscopic resection and ablation |
| Early | T1b N0 | Oesophagectomy (endoscopic resection in carefully selected low-risk superficial T1b) |
| Locally advanced, resectable | T2–T4a, any N, or any T with N+, M0 | Neoadjuvant chemoradiotherapy or perioperative chemotherapy, then surgery; or definitive chemoradiotherapy for SCC |
| Locally advanced, unresectable | T4b, M0 | Definitive chemoradiotherapy; selected responders reconsidered for surgery |
| Metastatic | Any T, any N, M1 | Systemic therapy and palliation |

T2N0 disease is a grey area. Small, well-differentiated T2N0 lesions may go straight to surgery in some centres, whereas most clinicians give neoadjuvant treatment because clinical staging frequently understages nodal disease.`,
        },
        {
          title: `Siewert classification of junctional tumours`,
          content: `The Siewert classification divides adenocarcinomas whose centre lies within 5 cm of the anatomical cardia (the Z-line or top of the gastric folds) into three types. It guides the operation.

| Type | Location of tumour centre | Typical operation |
|---|---|---|
| I | 1–5 cm above the OGJ (distal oesophageal adenocarcinoma, often Barrett related) | Transthoracic (Ivor Lewis) oesophagectomy |
| II | From 1 cm above to 2 cm below the OGJ (true cardia cancer) | Ivor Lewis oesophagectomy or extended total gastrectomy with distal oesophagectomy; both accepted |
| III | 2–5 cm below the OGJ (subcardial gastric cancer infiltrating upwards) | Extended total gastrectomy via a transhiatal abdominal approach |

Remember the staging rule above: tumours with an epicentre more than 2 cm into the stomach are staged as gastric cancers, even if they involve the junction.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `Early oesophageal cancer is usually asymptomatic and is found at endoscopy for reflux symptoms or during Barrett surveillance. Symptomatic disease is usually advanced.`,
      subsections: [
        {
          title: `Symptoms`,
          content: `- **Progressive dysphagia**, first to solids (meat and bread, often "eba" and other swallows in our patients), then to semi-solids and finally to liquids and saliva. The patient often points to the level of obstruction, although referred sensation is common and localisation is imperfect. A short history of relentlessly progressive dysphagia in a middle-aged or elderly patient is cancer until proved otherwise.
- **Weight loss** is almost universal and is often severe; loss of more than 10% of body weight is a strong predictor of postoperative complications.
- **Odynophagia** suggests ulceration or mediastinal invasion; constant chest or back pain suggests invasion of the prevertebral tissues or aorta.
- **Regurgitation** of undigested food and saliva, especially at night, with aspiration pneumonia.
- **Hoarseness** means recurrent laryngeal nerve invasion (usually left) and indicates unresectable or advanced disease in most cases.
- **Coughing on swallowing** suggests tracheo-oesophageal or bronchial fistula, or aspiration due to vocal cord palsy.
- **Haematemesis or melaena**, and symptoms of anaemia. Massive haemorrhage may herald an aorto-oesophageal fistula.
- **Hiccups** may indicate phrenic nerve or diaphragmatic involvement.`,
        },
        {
          title: `Dysphagia grading`,
          content: `A simple dysphagia score, such as the commonly used Mellow and Pinkas (Ogilvie) scale, documents severity, nutritional risk and the response to palliation.

| Score | Ability to swallow |
|---|---|
| 0 | Able to eat a normal diet |
| 1 | Able to swallow some solid foods |
| 2 | Able to swallow only semi-solid foods |
| 3 | Able to swallow liquids only |
| 4 | Unable to swallow anything, including saliva |`,
        },
        {
          title: `Examination`,
          content: `Examination is often normal apart from wasting, but look carefully for evidence of advanced disease and for fitness for surgery.

- General: cachexia, pallor, dehydration, temporal and limb muscle wasting, performance status.
- Neck: supraclavicular lymph nodes (Virchow node on the left), hoarseness, cervical mass.
- Chest: signs of aspiration pneumonia, pleural effusion, signs of chronic lung disease from smoking.
- Abdomen: hepatomegaly, ascites, epigastric mass, periumbilical nodule (Sister Mary Joseph nodule).
- Rectal examination: a Blumer shelf from pelvic peritoneal deposits.
- Assess fitness: cardiorespiratory reserve, alcohol withdrawal risk, dentition and oral hygiene.

Always document performance status (ECOG or WHO 0–4) because it drives every later decision.`,
        },
        {
          title: `Differential diagnosis of progressive dysphagia`,
          content: `| Condition | Distinguishing features |
|---|---|
| Benign peptic stricture | Long reflux history, smooth tapering stricture, biopsy benign |
| Achalasia | Dysphagia to solids and liquids from the start, long history, "bird beak" on barium, manometry diagnostic |
| Pseudoachalasia | Achalasia picture in an older patient with short history and weight loss; caused by cardia cancer, so always biopsy |
| Caustic stricture | History of ingestion, long irregular stricture, often in the young |
| Leiomyoma or GIST | Smooth submucosal filling defect with intact mucosa; EUS shows origin from muscularis propria |
| Extrinsic compression | Bronchial carcinoma, mediastinal nodes, thoracic aortic aneurysm, enlarged left atrium |
| Pharyngeal pouch | Elderly, regurgitation of old food, gurgling neck swelling, halitosis |
| Postcricoid web | Iron deficiency anaemia, women, high dysphagia |
| Eosinophilic oesophagitis | Young atopic patient, food bolus impaction, rings and furrows at endoscopy |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigation has three aims: to confirm the diagnosis, to stage the disease accurately and to assess fitness for treatment. Do not proceed to radical treatment without all three.`,
      subsections: [
        {
          title: `Confirming the diagnosis`,
          content: `**Upper gastrointestinal endoscopy with multiple biopsies** is the essential first test. The endoscopist records the distance of the upper and lower tumour margins from the incisors, the relationship to the OGJ and the cricopharyngeus, the length and circumference, Siewert type, and the length of any Barrett segment (Prague C and M criteria). At least six to eight biopsies improve diagnostic yield. Lugol iodine chromoendoscopy (unstained areas are suspicious) or narrow-band imaging helps detect synchronous squamous lesions.

**Barium swallow** is still useful where endoscopy is delayed, and it maps the length of a stricture and shows fistulae. Cancer typically produces an irregular stricture with shouldering ("apple-core"), mucosal destruction and proximal dilatation. It does not replace biopsy. Never give barium to a patient suspected of having a fistula with the airway; use water-soluble contrast with caution, because hyperosmolar agents such as gastrografin cause severe pneumonitis if aspirated.`,
        },
        {
          title: `Staging investigations`,
          content: `| Investigation | Main role | Points of interpretation |
|---|---|---|
| Contrast CT of chest, abdomen and pelvis | First staging test; detects distant metastases and gross local invasion | Loss of fat plane with aorta (contact more than 90 degrees of circumference suggests invasion), airway indentation, nodes larger than 10 mm short axis are suspicious but size is unreliable |
| PET-CT (FDG) | Detects occult distant metastases in patients who appear curable on CT | Changes management in a meaningful minority; false positives from inflammation and stents; poor for T staging |
| Endoscopic ultrasound (EUS) | Most accurate test for T and N staging | Distinguishes T1 to T3 by layer; EUS-guided fine needle aspiration of suspicious nodes; may be impossible through a tight stricture |
| Bronchoscopy | Excludes airway invasion for tumours at or above the carina | Bulging or invasion of the posterior membranous wall makes the tumour T4b |
| Staging laparoscopy | Detects peritoneal and small liver metastases in junctional and Siewert II–III adenocarcinoma | Peritoneal washings for cytology; positive cytology is treated as M1 |
| Neck ultrasound with FNA | Assesses cervical and supraclavicular nodes | Useful and cheap; widely available |
| Endoscopic resection as staging | Definitive T staging of small visible lesions | Depth of invasion and lymphovascular invasion decide further treatment |

EUS dilatation of a tight stricture to complete staging carries a risk of perforation; if the scope cannot pass, the tumour is usually at least T3. Restaging after neoadjuvant therapy uses CT or PET-CT to exclude interval metastases; EUS is unreliable after radiotherapy because fibrosis and tumour look alike.`,
        },
        {
          title: `Assessing fitness for treatment`,
          content: `Oesophagectomy is one of the most physiologically demanding operations in general surgery. Assessment includes:

- Performance status (ECOG 0–1 is usually required for radical treatment), frailty and cognitive state.
- Full blood count, renal and liver function, albumin, clotting, glucose, HbA1c and nutritional screening tools such as the Malnutrition Universal Screening Tool or NRS 2002.
- Electrocardiogram and echocardiography where indicated, and spirometry. Very poor lung function (for example an FEV1 well below 1.5 L or diffusion capacity markedly reduced) predicts pulmonary complications.
- Cardiopulmonary exercise testing where available; a low anaerobic threshold predicts complications.
- Alcohol history, with a plan to prevent withdrawal.
- Dental and oral hygiene, smoking cessation and prehabilitation (exercise, inspiratory muscle training and nutrition) for at least the weeks available before surgery.`,
        },
      ],
    },
    {
      title: `Multidisciplinary Decision Making`,
      content: `Every patient should be discussed by a multidisciplinary team that includes an upper gastrointestinal surgeon, gastroenterologist or endoscopist, radiologist, pathologist, clinical and radiation oncologists, dietitian and specialist nurse. At UNTH this is the gastrointestinal oncology tumour board. The decision rests on four questions: what is the histology, what is the stage, is the patient fit, and what does the patient want?`,
      subsections: [
        {
          title: `Stage-directed treatment algorithm`,
          content: `1. Confirm the histology and complete staging (CT, then PET-CT and EUS where available; bronchoscopy for tumours at or above the carina; laparoscopy for junctional adenocarcinoma).
2. If there is distant metastasis (M1), treat with systemic therapy and palliation of dysphagia; resection has no routine role.
3. If the tumour is Tis or T1a without high-risk features, perform endoscopic resection (EMR or ESD) and ablate any residual Barrett mucosa.
4. If the tumour is T1b N0, offer oesophagectomy to fit patients; consider endoscopic resection followed by surveillance or chemoradiotherapy for superficial, low-risk lesions or unfit patients.
5. If the tumour is locally advanced and resectable (T2–T4a or N+), and the patient is fit, give neoadjuvant therapy and then operate. For SCC use neoadjuvant chemoradiotherapy (CROSS) or, where centres follow Japanese practice, neoadjuvant chemotherapy. For adenocarcinoma use perioperative FLOT chemotherapy (preferred after the ESOPEC trial) or CROSS.
6. For SCC, offer definitive chemoradiotherapy as an alternative to surgery, particularly for cervical tumours, unfit patients and those who decline surgery; reserve salvage oesophagectomy for persistent or recurrent local disease.
7. If the tumour is T4b, give definitive chemoradiotherapy and reassess.
8. After surgery, offer adjuvant nivolumab to patients who received CROSS and still have residual disease in the specimen (not ypT0N0) and who had an R0 resection.
9. If the patient is unfit for any radical treatment, palliate dysphagia and maintain nutrition.`,
        },
        {
          title: `Criteria for resectability and operability`,
          content: `**Resectability** is a property of the tumour. A tumour is unresectable if it invades the aorta, vertebral body or trachea (T4b), or if there are distant metastases, including non-regional nodes, malignant pleural effusion or peritoneal disease. Recurrent laryngeal nerve palsy at presentation usually indicates extensive nodal or local invasion.

**Operability** is a property of the patient. Relative contraindications include ECOG 2 or worse, severe cardiopulmonary disease, decompensated cirrhosis with portal hypertension, severe frailty, and ongoing heavy alcohol use with poor support. Age alone is not a contraindication; physiological age, comorbidity and the patient's wishes matter more.`,
        },
      ],
    },
    {
      title: `Endoscopic Therapy for Early Cancer`,
      content: `Endoscopic therapy has transformed the treatment of dysplasia and intramucosal cancer, sparing patients an oesophagectomy whose mortality would exceed the risk from the cancer itself.`,
      subsections: [
        {
          title: `Techniques`,
          content: `- **Endoscopic mucosal resection (EMR)** uses a cap and band ligation or a snare to remove lesions up to about 15–20 mm en bloc; larger lesions are removed piecemeal, which is acceptable for Barrett neoplasia but limits histological assessment.
- **Endoscopic submucosal dissection (ESD)** dissects through the submucosa with a needle knife to remove larger lesions en bloc, giving accurate margins. It is preferred for squamous lesions and larger adenocarcinomas, but takes longer and carries more risk of perforation.
- **Ablation**, usually radiofrequency ablation, eradicates the residual Barrett mucosa after resection of visible lesions, reducing metachronous neoplasia. Cryotherapy and argon plasma coagulation are alternatives.

Complications include bleeding, perforation and stricture; extensive circumferential resections (more than three quarters of the circumference) frequently stricture and may need steroid prophylaxis and repeated dilatation.`,
        },
        {
          title: `When endoscopic resection is curative`,
          content: `The resected specimen is the final arbiter. Endoscopic resection is considered curative when all of the following apply.

- Tumour confined to the mucosa (T1a) or, for adenocarcinoma, superficial submucosal invasion (sm1, less than 500 micrometres) in selected low-risk lesions.
- Well or moderately differentiated.
- No lymphovascular invasion.
- No tumour budding or other high-risk feature reported by the pathologist.
- Deep margin clear (R0).

Lesion size matters less than depth, differentiation and lymphovascular invasion, although large lesions are more likely to harbour deeper invasion.

If any high-risk feature is present (deep submucosal invasion, poor differentiation, lymphovascular invasion or a positive deep margin), the risk of nodal metastasis is high and oesophagectomy, or chemoradiotherapy in the unfit, is recommended. For squamous lesions, invasion into the muscularis mucosae (m3) or superficial submucosa already carries an appreciable nodal risk, so the criteria are stricter.`,
        },
      ],
    },
    {
      title: `Neoadjuvant, Perioperative and Adjuvant Therapy`,
      content: `Surgery alone cures fewer than a third of patients with locally advanced disease. Multimodal therapy is now the standard of care, and the main trials are favourite examination material.`,
      subsections: [
        {
          title: `Neoadjuvant chemoradiotherapy: CROSS`,
          content: `The Dutch CROSS trial (van Hagen and colleagues, 2012) randomised 366 patients with resectable T1N1 or T2–T3 N0–N1 tumours (sixth edition staging) to surgery alone or to weekly carboplatin and paclitaxel with concurrent radiotherapy followed by surgery.

- Regimen: carboplatin at a dose calculated to an area under the curve (AUC) of 2 mg/mL per minute and paclitaxel 50 mg/m², both intravenously on days 1, 8, 15, 22 and 29, with 41.4 Gy in 23 fractions over 5 weeks. In the trial, surgery followed preferably 4–6 weeks after completion; many centres now wait 6–12 weeks.
- R0 resection rose from about 69% to 92%.
- pCR was achieved in 29% overall, about 49% of SCC and 23% of adenocarcinoma.
- Median overall survival roughly doubled, from 24 months to 49 months, with no increase in postoperative mortality; long-term follow-up confirmed a durable benefit, greatest in SCC.

The regimen is well tolerated, which explains its wide adoption. In China the NEOCRTEC5010 trial confirmed the benefit of neoadjuvant chemoradiotherapy (vinorelbine and cisplatin) for locally advanced SCC.`,
        },
        {
          title: `Perioperative chemotherapy: FLOT and ESOPEC`,
          content: `For adenocarcinoma of the stomach and OGJ, the German FLOT4 trial (Al-Batran and colleagues, 2019) showed that four preoperative and four postoperative two-weekly cycles of FLOT improved median overall survival compared with the older ECF/ECX regimen (50 against 35 months).

- FLOT, every 14 days: docetaxel 50 mg/m² IV, oxaliplatin 85 mg/m² IV, leucovorin 200 mg/m² IV and fluorouracil 2,600 mg/m² IV as a 24-hour infusion, all on the first day of each cycle.
- It is more toxic than CROSS (neutropenia, diarrhoea, neuropathy) and requires reliable haematological monitoring and support; many patients do not complete the postoperative cycles.

The ESOPEC trial (Hoeppner and colleagues, 2025) randomised 438 patients with resectable oesophageal adenocarcinoma to perioperative FLOT or to CROSS. Three-year overall survival was about 57% with FLOT against about 51% with CROSS (hazard ratio 0.70), with better progression-free survival and fewer distant recurrences, while locoregional control was similar. By contrast, the earlier Irish-led Neo-AEGIS trial, comparing CROSS with perioperative chemotherapy (the older ECF/ECX regimens or FLOT), found no significant survival difference, so the two regimens are not yet universally regarded as unequal. Many guidelines now prefer FLOT for fit patients with adenocarcinoma, while CROSS remains reasonable for those unsuitable for FLOT. Guidelines and local practice are still evolving, so check the current ESMO or NCCN version. For SCC, the Japanese JCOG1109 (NExT) trial favoured neoadjuvant docetaxel, cisplatin and fluorouracil, but CROSS remains the most widely used Western standard.`,
        },
        {
          title: `Definitive chemoradiotherapy`,
          content: `RTOG 85-01 (Herskovic and colleagues, 1992) showed that concurrent cisplatin and fluorouracil with radiotherapy was clearly superior to radiotherapy alone, establishing chemoradiotherapy as a curative non-surgical option. Common modern regimens give 50–50.4 Gy in 1.8–2 Gy fractions with cisplatin and fluorouracil or with carboplatin and paclitaxel.

For SCC, two European trials (Stahl and colleagues, 2005; Bedenne and colleagues, FFCD 9102, 2007) showed that adding surgery after chemoradiotherapy improved local control but did not significantly improve overall survival, at the cost of higher treatment-related mortality. Definitive chemoradiotherapy with surveillance and salvage oesophagectomy for residual or recurrent disease is therefore an accepted strategy for SCC, particularly in good responders. It is the standard for cervical oesophageal SCC, where surgery would require laryngectomy. Salvage oesophagectomy after full-dose radiotherapy is technically demanding and carries higher morbidity, so it belongs in experienced centres.

For adenocarcinoma, definitive chemoradiotherapy is reserved for patients unfit for or declining surgery, because local failure rates are higher.`,
        },
        {
          title: `Organ preservation and active surveillance`,
          content: `About a quarter of adenocarcinomas and half of SCCs show no viable tumour in the specimen after CROSS, which raises the question of whether every such patient needs an oesophagectomy. The Dutch SANO trial studied **active surveillance** for patients judged to be in clinical complete response after CROSS: repeated endoscopy with deep (bite-on-bite) biopsies, EUS with measurement of tumour thickness and fine needle aspiration of suspicious nodes, and PET-CT, with oesophagectomy reserved for those whose tumour reappears. Its reported results suggest that overall survival is broadly comparable to planned surgery, while many patients avoid or postpone oesophagectomy.

Important cautions apply. Clinical response assessment misses residual tumour in a substantial minority of patients, surveillance demands frequent high-quality endoscopy and imaging, and the patient must accept that salvage surgery may be needed at short notice. At present this approach belongs in experienced centres and clinical trials, and should be discussed openly with the patient by the multidisciplinary team. In settings without reliable access to repeated endoscopy, EUS and PET-CT, planned surgery after neoadjuvant therapy remains the safer standard.`,
        },
        {
          title: `Adjuvant immunotherapy and systemic therapy`,
          content: `The CheckMate 577 trial (Kelly and colleagues, 2021) randomised patients who had residual pathological disease after CROSS-type neoadjuvant chemoradiotherapy and an R0 resection to nivolumab or placebo for up to one year. Median disease-free survival doubled, from about 11 months to about 22 months. However, the final overall survival analysis, presented in 2025 after at least five years of follow-up, favoured nivolumab numerically but did not reach statistical significance, so some clinicians now weigh cost and toxicity more carefully; it remains in major guidelines for this group. Its role after perioperative FLOT, rather than chemoradiotherapy, is not established. The usual schedule is nivolumab 240 mg IV every 2 weeks for 16 weeks, then 480 mg IV every 4 weeks, to a total of one year.

In metastatic disease, first-line treatment is platinum and fluoropyrimidine chemotherapy, with trastuzumab for HER2-positive adenocarcinoma and with an immune checkpoint inhibitor (nivolumab or pembrolizumab) for tumours expressing PD-L1, according to current guidelines. Availability and cost severely limit these options in Nigeria, which makes accurate selection of curable patients even more important.`,
        },
      ],
    },
    {
      title: `Oesophagectomy: Choice of Operation`,
      content: `The aims of oesophagectomy are an R0 resection with adequate longitudinal margins (generally at least 5 cm proximally and distally, more for SCC because of submucosal spread), an adequate lymphadenectomy (at least 15 nodes is the commonly quoted minimum for accurate staging), and a safe reconstruction that restores swallowing. Outcomes are strongly related to surgeon and hospital volume, which is the argument for centralising this surgery.`,
      subsections: [
        {
          title: `Comparison of the main approaches`,
          content: `| Operation | Incisions and anastomosis | Best suited to | Advantages | Disadvantages |
|---|---|---|---|---|
| Ivor Lewis (two-stage) | Laparotomy then right thoracotomy; intrathoracic anastomosis at or above the azygos | Middle and lower third tumours, Siewert I–II | Full mediastinal lymphadenectomy under vision; lower recurrent laryngeal nerve injury | Intrathoracic leak is more dangerous; inadequate proximal margin for high tumours |
| McKeown (three-stage) | Right thoracotomy, laparotomy and left neck incision; cervical anastomosis | Upper and middle third tumours, SCC | Longer proximal margin; cervical leak is easier to manage; allows three-field dissection | More recurrent laryngeal nerve palsy; higher leak and stricture rates |
| Transhiatal (Orringer) | Laparotomy and left neck incision; blunt mediastinal dissection; cervical anastomosis | Lower third and junctional tumours, patients with poor lung function | Avoids thoracotomy; shorter operation | Blind dissection; limited mediastinal lymphadenectomy; risk of bleeding and airway injury |
| Left thoracoabdominal | Single left thoracoabdominal incision | Lower third and junctional tumours | Excellent exposure of the hiatus | Aortic arch limits proximal reach; morbidity of a combined incision |
| Minimally invasive (MIE) or hybrid | Thoracoscopy and laparoscopy (or laparotomy), possibly robotic | Same indications as open; experienced centres | Fewer pulmonary complications; faster recovery | Long learning curve; specialised equipment |

The Dutch trial by Hulscher and colleagues (2002) compared transhiatal with extended transthoracic resection for adenocarcinoma. The transhiatal approach had lower early morbidity; survival was not significantly different overall, with a trend favouring transthoracic resection, particularly for patients with a limited number of positive nodes. The TIME trial (Biere and colleagues, 2012) showed that totally minimally invasive oesophagectomy reduced pulmonary infection compared with open surgery, and the French MIRO trial (Mariette and colleagues, 2019) showed that hybrid oesophagectomy (laparoscopic abdominal stage and open thoracotomy) reduced major intraoperative and postoperative complications, mainly pulmonary, without compromising survival.`,
        },
        {
          title: `Key operative steps`,
          content: `The following outline describes an Ivor Lewis oesophagectomy, the commonest operation for middle and lower third tumours.

1. **Abdominal phase**: examine the peritoneum and liver for metastases. Mobilise the stomach, preserving the right gastroepiploic arcade, dividing the short gastric vessels and the left gastric artery at its origin with clearance of the coeliac, left gastric, common hepatic and splenic artery nodes. Kocherise the duodenum so the conduit reaches without tension. Widen the hiatus and begin mediastinal dissection.
2. **Conduit formation**: fashion a gastric tube about 4–5 cm wide along the greater curve by stapling from the lesser curve, removing the lesser curve, cardia and its nodes. A narrow tube empties better than the whole stomach and reaches further.
3. **Pyloric drainage**: practice varies (pyloroplasty, pyloromyotomy, botulinum toxin injection or no drainage); there is no consensus.
4. **Feeding access**: place a feeding jejunostomy in most patients, so that enteral nutrition can start early and continue if a leak occurs.
5. **Thoracic phase**: through a right posterolateral thoracotomy (fifth intercostal space) or thoracoscopy, divide the azygos vein, mobilise the oesophagus en bloc with its surrounding nodes and tissue, ligate the thoracic duct where indicated, and complete the mediastinal lymphadenectomy including subcarinal nodes.
6. **Anastomosis**: deliver the conduit into the chest and construct the oesophagogastric anastomosis (hand-sewn, linear stapled or circular stapled), keeping it well perfused and tension free. Indocyanine green fluorescence angiography, where available, helps identify the well-perfused part of the conduit.
7. **Closure**: place chest drains, position a nasogastric tube through the anastomosis to decompress the conduit, and close.

In a McKeown operation the thoracic phase comes first, followed by laparotomy and a left cervical incision along the anterior border of sternocleidomastoid, through which the oesophagus is divided and the conduit is anastomosed in the neck.`,
        },
        {
          title: `Route of reconstruction and alternative conduits`,
          content: `The conduit can travel through the **posterior mediastinum** (the oesophageal bed, the shortest route and the standard), the **retrosternal** route (often used after a palliative or delayed reconstruction, or when the posterior bed is to be irradiated) or, rarely, a **subcutaneous** antethoracic route, which is the longest and is now used mainly in salvage situations.

When the stomach cannot be used (previous gastrectomy, gastric involvement or conduit necrosis), the colon is the usual alternative. The left colon based on the ascending branch of the left colic artery is preferred by many surgeons because of its size and reliable arcade, and the vascular anatomy must be confirmed by angiography or intraoperative clamp testing beforehand. A colonic interposition requires three anastomoses and has higher morbidity. Pedicled or free jejunum with microvascular "supercharging" is used for short segments and in specialised centres.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Nutrition`,
      content: `Good outcomes after oesophagectomy depend at least as much on preparation and postoperative care as on operative technique. Enhanced recovery after surgery (ERAS) guidelines specific to oesophagectomy were published by the ERAS Society in 2019 and are the best summary of current practice.`,
      subsections: [
        {
          title: `Nutritional assessment and support`,
          content: `Most of our patients are malnourished at presentation. Malnutrition increases anastomotic leak, pneumonia, wound infection and mortality.

- Screen every patient and involve a dietitian at diagnosis.
- Oral nutritional supplements suffice for those who can swallow semi-solids.
- If oral intake is inadequate, feed enterally. A fine-bore nasogastric tube passed under endoscopic guidance, or a surgical feeding jejunostomy, is preferred before planned oesophagectomy. A percutaneous endoscopic gastrostomy may damage the gastroepiploic arcade and the future conduit; if gastrostomy is unavoidable it should be placed after discussion with the operating surgeon.
- Avoid stenting the oesophagus as a "bridge to surgery" in potentially curable patients where possible, because stents are associated with migration, perforation and possibly worse oncological outcome.
- Watch for **refeeding syndrome** in severely malnourished patients: start feeds slowly, give thiamine before feeding, and monitor phosphate, potassium and magnesium daily for the first several days.`,
        },
        {
          title: `Enhanced recovery and early postoperative care`,
          content: `- Prehabilitation, smoking and alcohol cessation, and optimisation of anaemia and diabetes.
- Thoracic epidural or paravertebral analgesia, allowing early extubation, coughing and mobilisation.
- Goal-directed, restrictive fluid therapy; fluid overload worsens pulmonary complications and anastomotic oedema.
- Lung-protective ventilation during one-lung ventilation.
- Early extubation, chest physiotherapy, incentive spirometry and mobilisation on the first postoperative day.
- Nasogastric decompression of the conduit, head-of-bed elevation to at least 30 degrees and prevention of aspiration.
- Early jejunal feeding, usually within 24–48 hours.
- Venous thromboembolism prophylaxis with low molecular weight heparin, for example enoxaparin 40 mg subcutaneously once daily, plus mechanical prophylaxis, continued after discharge in many centres.
- Atrial fibrillation is common; treat it, and regard new-onset atrial fibrillation as a possible early sign of leak or sepsis until proved otherwise.
- Oral intake is introduced gradually, commonly after clinical assessment around the end of the first postoperative week; routine contrast swallow before feeding is no longer universal.`,
        },
      ],
    },
    {
      title: `Complications of Oesophagectomy`,
      content: `Oesophagectomy carries major complications in roughly a third to a half of patients in most series, and postoperative mortality of about 2–5% in high-volume centres, higher in low-volume units. The Esophagectomy Complications Consensus Group (ECCG, 2015) has standardised definitions so that centres can compare results. Pulmonary complications are the commonest; anastomotic leak and conduit necrosis are the most feared.`,
      subsections: [
        {
          title: `Anastomotic leak and conduit necrosis`,
          content: `Leak rates range widely, roughly 5–20%, and are higher for cervical than for intrathoracic anastomoses, although intrathoracic leaks are more dangerous. Causes include conduit ischaemia, tension, poor technique, malnutrition, prior radiotherapy, diabetes and steroid use.

Presentation is usually between the third and seventh postoperative days: fever, tachycardia, new atrial fibrillation, rising inflammatory markers, chest pain, saliva or turbid fluid in the chest drain, pleural effusion, or redness and discharge from the neck wound. Diagnosis is by CT with oral contrast and, importantly, by **endoscopy**, which assesses the extent of the defect and the viability of the conduit.

| ECCG type | Definition | Management |
|---|---|---|
| I | Local defect needing no change in therapy, or managed medically or with dietary modification | Nil by mouth, jejunal feeding, antibiotics |
| II | Localised defect needing interventional but not surgical therapy | Radiological drainage, endoscopic stent or endoscopic vacuum therapy, opening the neck wound |
| III | Localised defect needing surgical therapy | Re-operation: drainage, decortication, repair or conduit takedown |

**Management principles:**

1. Resuscitate, give broad-spectrum antibiotics and antifungals, and stop oral intake.
2. Drain all collections: a cervical leak is usually managed by opening the neck wound and packing; an intrathoracic leak needs effective chest drainage, radiological drainage or thoracoscopic or open washout.
3. Assess conduit viability at endoscopy. A small leak with a healthy conduit can be treated with a covered stent or endoscopic vacuum therapy.
4. Maintain nutrition through the jejunostomy.
5. **Conduit necrosis** is a surgical emergency: take down the conduit, return the viable stomach to the abdomen, perform a cervical oesophagostomy (spit fistula) and feed through the jejunostomy. Delayed reconstruction, usually with colon, is considered months later.`,
        },
        {
          title: `Pulmonary and cardiac complications`,
          content: `Pneumonia, atelectasis, aspiration, acute respiratory distress syndrome and respiratory failure are the leading causes of death after oesophagectomy. Risk factors include smoking, chronic lung disease, open thoracotomy, recurrent laryngeal nerve palsy, conduit distension and fluid overload. Prevention relies on prehabilitation, minimally invasive or hybrid approaches, good analgesia, early mobilisation, physiotherapy and aspiration precautions. Atrial fibrillation affects up to about one in five patients and is associated with leak, pneumonia and higher mortality.`,
        },
        {
          title: `Chylothorax`,
          content: `Injury to the thoracic duct or its tributaries produces a milky chest drain output that rises when enteral feeding starts. The diagnosis is confirmed by pleural fluid triglycerides above about 110 mg/dL (1.24 mmol/L) or the presence of chylomicrons. Large losses cause malnutrition, lymphopenia, immunosuppression and dehydration.

- **Conservative treatment**: stop enteral fat (fat-free or medium-chain triglyceride feeds, or parenteral nutrition), drain the chest, replace fluid and protein; octreotide is sometimes added.
- **Surgical treatment**: early re-operation with thoracic duct ligation (often by thoracoscopy, at the hiatus just above the diaphragm, between the aorta and azygos vein) is advised for high-output leaks, commonly quoted as more than 1 L per day, or failure of several days of conservative treatment. Feeding cream through the jejunostomy before surgery helps identify the leak. Thoracic duct embolisation by interventional radiology is an alternative where available.

Many surgeons ligate the thoracic duct prophylactically at oesophagectomy, although the evidence is not conclusive.`,
        },
        {
          title: `Other early and late complications`,
          content: `| Complication | Features | Management |
|---|---|---|
| Recurrent laryngeal nerve palsy | Hoarseness, weak cough, aspiration; commoner after cervical anastomosis and three-field dissection | Speech and swallowing assessment, thickened fluids, injection medialisation of the cord if persistent |
| Delayed conduit emptying | Early: conduit distension, vomiting, aspiration | Nasogastric decompression, prokinetics (erythromycin), endoscopic pyloric dilatation or botulinum toxin |
| Anastomotic stricture | Dysphagia weeks to months later; commoner after leak and cervical anastomosis | Endoscopic balloon or bougie dilatation; biopsy to exclude recurrence |
| Reflux and regurgitation | Bile and acid reflux into the conduit, nocturnal aspiration | Proton pump inhibitor, head elevation, avoiding late meals |
| Dumping syndrome | Postprandial sweating, palpitations, diarrhoea or late hypoglycaemia | Small frequent meals, avoid simple sugars, separate liquids from solids |
| Diaphragmatic (hiatal) herniation | Bowel herniates beside the conduit into the chest | Surgical repair, urgent if obstructed |
| Tracheobronchial injury | Air leak, ventilation difficulty | Recognise intraoperatively and repair; consider coverage with muscle flap |
| Weight loss and malnutrition | Persistent, often 10% or more of body weight | Dietetic follow-up, supplements, jejunostomy feeds |`,
        },
      ],
    },
    {
      title: `Palliation of Advanced Disease`,
      content: `Most patients seen in Nigerian practice cannot be cured. Palliation aims to restore swallowing, maintain nutrition, control pain and bleeding, and support the patient and family. The choice depends on life expectancy, performance status, tumour position, fistula and local resources.`,
      subsections: [
        {
          title: `Options for malignant dysphagia`,
          content: `| Method | Advantages | Disadvantages | Best use |
|---|---|---|---|
| Self-expanding metal stent (partially or fully covered) | Rapid relief within days; seals fistulae | Migration, chest pain, reflux (for junctional stents), tumour ingrowth or overgrowth, bleeding, perforation | Short life expectancy, tracheo-oesophageal fistula |
| Brachytherapy (intraluminal radiotherapy) | Durable relief; fewer complications than stents | Slow onset over weeks; limited availability | Life expectancy of several months or more |
| External beam radiotherapy with or without chemotherapy | Good durable palliation and possible survival benefit | Slow onset; course takes weeks; needs fit patient | Fitter patients with locally advanced disease |
| Systemic chemotherapy | Improves dysphagia and may prolong survival | Toxicity, cost | Fit patients with metastatic disease |
| Endoscopic dilatation | Simple, cheap, immediate | Short-lived benefit; perforation risk | Bridge to definitive palliation |
| Laser or argon plasma recanalisation | Restores lumen for exophytic tumours | Repeated sessions; limited availability | Selected exophytic tumours |
| Feeding gastrostomy or jejunostomy | Secures nutrition | Does not relieve inability to swallow saliva | Complete obstruction where stenting is impossible |
| Palliative bypass or resection | Occasionally lasting relief | High mortality in frail patients; rarely justified | Exceptional cases |

The Dutch SIREC trial (Homs and colleagues, 2004) showed that stents relieved dysphagia faster, whereas single-dose brachytherapy gave better long-term relief and quality of life with fewer complications. Rigid plastic tubes placed endoscopically or at laparotomy (Celestin and Atkinson tubes) have largely been replaced by metal stents because of their high perforation rate.`,
        },
        {
          title: `Tracheo-oesophageal fistula`,
          content: `Malignant tracheo-oesophageal or bronchial fistula causes coughing on swallowing, recurrent aspiration pneumonia and rapid deterioration, and median survival without treatment is measured in weeks. Management is to stop oral intake, treat pneumonia, and seal the fistula with a covered oesophageal stent; an airway stent is added (double stenting) if the fistula is large or the airway is compressed, and the airway stent is usually inserted first. Feeding should continue through a gastrostomy or jejunostomy if sealing fails. Radiotherapy is not a contraindication but may enlarge the fistula as the tumour regresses.`,
        },
        {
          title: `Symptom control and end of life care`,
          content: `- Pain: follow the WHO analgesic ladder; liquid morphine or transdermal preparations help when swallowing is poor.
- Excess saliva: hyoscine butylbromide or glycopyrronium, suction, positioning.
- Bleeding: tranexamic acid, radiotherapy, endoscopic haemostasis.
- Anorexia and nausea: small frequent semi-solid meals, antiemetics, corticosteroids in selected patients.
- Psychological, spiritual and financial support; early involvement of the palliative care team and the family, with honest discussion of goals of care.`,
        },
      ],
    },
    {
      title: `Prognosis and Follow-up`,
      content: `Overall five-year survival in most population registries is around 20% or less, reflecting late presentation. Outcome after treatment depends chiefly on stage. Patients with T1a disease treated endoscopically have excellent survival. After CROSS and surgery, long-term follow-up of the trial showed five-year survival of roughly 47%, compared with about a third after surgery alone. Patients who achieve pCR do best; those with persistent nodal disease after neoadjuvant therapy (ypN+) do worst.

Adverse prognostic factors include advanced T and N category, number of positive nodes, R1 or R2 resection, poor differentiation, lymphovascular invasion, poor response to neoadjuvant therapy, severe weight loss and poor performance status. Postoperative complications, especially anastomotic leak, are associated with worse long-term survival as well as early mortality.

Most recurrences occur within the first two years, and both locoregional and distant patterns are seen. There is no strong evidence that intensive imaging surveillance improves survival after oesophagectomy, so follow-up is mainly clinical, with attention to nutrition, dysphagia (stricture or recurrence), reflux and dumping, supported by endoscopy or CT when symptoms arise. Patients on definitive chemoradiotherapy for SCC need endoscopic surveillance so that salvage surgery can be offered for isolated local failure.`,
    },
    {
      title: `Special Groups and Resource-Limited Settings`,
      content: `Oesophageal cancer is overwhelmingly a disease of middle and older adulthood, but special situations arise and examiners often ask how the principles should be adapted to our environment.`,
      subsections: [
        {
          title: `Elderly patients`,
          content: `Age alone does not determine eligibility for oesophagectomy, but older patients have more pulmonary and cardiac complications and higher postoperative mortality. Use a comprehensive geriatric assessment, frailty scales and performance status. For the fit older patient, a minimally invasive or hybrid approach and careful ERAS care are reasonable. For the frail patient, definitive or palliative chemoradiotherapy, a stent or brachytherapy may give a better balance of benefit and burden. Involve the patient and family in shared decision making.`,
        },
        {
          title: `Children, young adults and pregnancy`,
          content: `Oesophageal carcinoma is exceptionally rare in children. The paediatric surgeon's relevance is prevention: caustic ingestion in childhood, a recurrent problem in Nigeria because of lye and other corrosives stored in drink bottles, predisposes to SCC decades later. Such patients need lifelong awareness of new dysphagia and endoscopic surveillance in adult life.

Young adults in the East African corridor develop SCC at unusually young ages, which is a reminder not to dismiss dysphagia because a patient is young.

Oesophageal cancer in pregnancy is very rare. Diagnosis is often delayed because nausea, vomiting and reflux are attributed to the pregnancy. Endoscopy is safe in pregnancy. Treatment requires a multidisciplinary team including obstetricians and neonatologists: surgery can be considered in the second trimester, chemotherapy is avoided in the first trimester, radiotherapy is generally deferred until after delivery, and timing of delivery is planned around maternal treatment.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Much of the evidence comes from high-income centres with EUS, PET-CT, modern radiotherapy and intensive care. In a setting such as ours the principles remain the same, but practice must be adapted honestly.

- **Diagnosis**: flexible endoscopy with biopsy is the cornerstone; where it is unavailable, barium swallow followed by referral, or rigid oesophagoscopy under anaesthesia, still allows histological diagnosis.
- **Staging**: contrast CT of chest and abdomen, neck ultrasound with fine needle aspiration of nodes, bronchoscopy for upper and middle third tumours and laparoscopy for junctional tumours provide most of the information needed. Accept that clinical staging will understage some patients.
- **Selection**: offer resection only to patients who are fit, nutritionally optimised and have no evidence of irresectability, and only where the team has the experience, intensive care, blood and nursing support to manage complications. Referral to a regional centre is better than occasional oesophagectomy.
- **Operation**: the transhiatal approach without thoracotomy is still widely used where single-lung ventilation and thoracic intensive care are limited, accepting a less complete mediastinal lymphadenectomy. A cervical anastomosis is safer where postoperative monitoring is limited, because a cervical leak is rarely fatal.
- **Neoadjuvant therapy**: radiotherapy capacity in Nigeria is limited and waiting lists are long. Where chemoradiotherapy is unavailable or delayed, perioperative chemotherapy is a reasonable choice for fit patients, but treatment delays must not be allowed to convert a resectable tumour into an unresectable one.
- **Nutrition**: a feeding jejunostomy (Witzel technique) is cheap, effective and safe; it supports patients through neoadjuvant therapy and complications.
- **Palliation**: covered metal stents are effective but expensive; gastrostomy or jejunostomy feeding, dilatation and palliative radiotherapy remain important. Avoid futile major surgery in patients with metastatic disease.
- **Prevention and early detection**: public education on the dangers of storing corrosives in drink bottles, tobacco and heavy alcohol use, and prompt referral for endoscopy of any adult with progressive dysphagia.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Oesophageal cancer is highly lethal: fewer than one in five patients survive five years, mainly because most present with advanced disease after dysphagia has developed.`,
    `Squamous cell carcinoma (upper and middle thirds; tobacco, alcohol, hot drinks, caustic injury, achalasia) predominates in Africa and Asia; adenocarcinoma (lower third and OGJ; reflux, Barrett oesophagus, obesity) predominates in the West and is rising.`,
    `The oesophagus has no serosa and a longitudinal submucosal lymphatic plexus, which explains early radial spread, skip lesions and nodal metastases even from T1b tumours.`,
    `In the AJCC eighth edition, N category depends on the number of involved regional nodes (N1 1–2, N2 3–6, N3 seven or more), and T4a (pleura, pericardium, azygos, diaphragm, peritoneum) is resectable while T4b (aorta, vertebra, trachea) is not.`,
    `Endoscopy with biopsy confirms the diagnosis; CT and PET-CT exclude metastases; EUS is the most accurate test for T and N stage; bronchoscopy is needed for tumours at or above the carina; laparoscopy for junctional adenocarcinoma.`,
    `Tis and low-risk T1a lesions are treated by endoscopic resection with ablation of residual Barrett mucosa; most T1b lesions need oesophagectomy.`,
    `For locally advanced resectable disease, neoadjuvant chemoradiotherapy (CROSS: weekly carboplatin and paclitaxel with 41.4 Gy) roughly doubled median survival; for adenocarcinoma, perioperative FLOT is now preferred by many after the ESOPEC trial.`,
    `Definitive chemoradiotherapy is an accepted curative option for SCC, and the standard for cervical oesophageal SCC, with salvage oesophagectomy for residual or recurrent disease.`,
    `Adjuvant nivolumab doubles disease-free survival in patients with residual pathological disease after neoadjuvant chemoradiotherapy and R0 resection (CheckMate 577), although the final overall survival difference did not reach statistical significance.`,
    `The stomach, based on the right gastroepiploic artery, is the standard conduit; the conduit tip is the least well perfused part and the usual site of leak or necrosis.`,
    `Anastomotic leak presents with fever, tachycardia, new atrial fibrillation and changing drain output; endoscopy assesses conduit viability, and conduit necrosis requires takedown, cervical oesophagostomy and jejunal feeding.`,
    `Pulmonary complications are the commonest cause of death after oesophagectomy; minimally invasive and hybrid approaches reduce them (TIME and MIRO trials).`,
    `Palliation should match life expectancy: stents for rapid relief and fistulae, brachytherapy or radiotherapy for durable relief, and feeding access when the lumen cannot be restored.`,
  ],

  examTips: [
    `When asked about risk factors, always separate squamous cell carcinoma from adenocarcinoma and link each to its site and geography; a single undivided list loses marks.`,
    `Quote the AJCC eighth edition T and N definitions precisely, and state that nodal category is by number of nodes, with coeliac nodes counted as regional.`,
    `For "how would you investigate", structure your answer as diagnosis (endoscopy and biopsy), staging (CT, PET-CT, EUS, bronchoscopy, laparoscopy) and fitness (performance status, nutrition, cardiopulmonary assessment), then mention the multidisciplinary team meeting.`,
    `Know the landmark trials by name, comparison and key result: CROSS, FLOT4, ESOPEC, CheckMate 577, RTOG 85-01, Hulscher's transhiatal versus transthoracic trial, TIME and MIRO.`,
    `Be able to draw the Siewert classification and state the operation for each type, and know the 2 cm staging rule for junctional tumours.`,
    `In a vivo on complications, start with anastomotic leak: timing, clinical clues (including atrial fibrillation), investigation by CT and endoscopy, ECCG grading and stepwise management, ending with conduit necrosis.`,
    `In a Nigerian clinical case, examiners reward realistic answers: say what you would do with full resources, then what you would do at UNTH with the resources available, and why.`,
  ],

  clinicalPearls: [
    `A short history of progressive dysphagia in an adult over 45 is cancer until proved otherwise; achalasia diagnosed for the first time in an elderly patient with rapid weight loss is pseudoachalasia from cardia cancer until a careful endoscopic biopsy says otherwise.`,
    `Hoarseness in a patient with oesophageal cancer usually means left recurrent laryngeal nerve involvement and advanced disease; examine the cords before planning resection.`,
    `New atrial fibrillation on the third to seventh day after oesophagectomy is an anastomotic leak until proved otherwise; look before you simply rate-control it.`,
    `Never place a PEG in a potentially resectable patient without speaking to the operating surgeon; the gastroepiploic arcade is the future conduit's lifeline.`,
    `Milky chest drain fluid that appears or increases when jejunal feeds start is chylothorax; check triglycerides and stop enteral fat.`,
    `If the endoscope cannot pass a stricture for EUS, the tumour is usually at least T3; do not force the dilatation to complete a test whose answer you already know.`,
    `Severely malnourished patients with complete dysphagia are at high risk of refeeding syndrome: give thiamine first, feed slowly and check phosphate daily.`,
    `Coughing every time the patient drinks suggests a tracheo-oesophageal fistula; do not give barium, and plan a covered stent rather than further investigations.`,
  ],

  commonMistakes: [
    `Treating new dysphagia as "reflux" or "ulcer" with antacids for months without endoscopy, which converts curable disease into incurable disease.`,
    `Proceeding to oesophagectomy without excluding metastases by CT (and PET-CT or laparoscopy where indicated), resulting in a non-therapeutic major operation.`,
    `Interpreting EUS after chemoradiotherapy as accurate restaging; fibrosis cannot be distinguished from residual tumour, so restaging relies on CT or PET-CT and the resected specimen.`,
    `Operating on a severely malnourished patient without a period of nutritional optimisation, or forgetting the feeding jejunostomy at oesophagectomy.`,
    `Damaging the right gastroepiploic arcade during gastric mobilisation, or creating a conduit under tension, both leading to ischaemic leak or necrosis.`,
    `Managing an intrathoracic leak with antibiotics alone, without adequate drainage and early endoscopy to assess conduit viability.`,
    `Using a rigid plastic tube or palliative bypass operation where a covered metal stent, brachytherapy or feeding access would be safer.`,
    `Giving barium to a patient with a suspected tracheo-oesophageal fistula, or hyperosmolar water-soluble contrast to a patient at high risk of aspiration.`,
  ],

  references: [
    `Rice TW, Ishwaran H, Ferguson MK, Blackstone EH, Goldstraw P. Cancer of the esophagus and esophagogastric junction: an eighth edition staging primer. J Thorac Oncol. 2017;12(1):36–42.`,
    `van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer (CROSS). N Engl J Med. 2012;366(22):2074–2084.`,
    `Shapiro J, van Lanschot JJB, Hulshof MCCM, et al. Neoadjuvant chemoradiotherapy plus surgery versus surgery alone for oesophageal or junctional cancer (CROSS): long-term results of a randomised controlled trial. Lancet Oncol. 2015;16(9):1090–1098.`,
    `Al-Batran SE, Homann N, Pauligk C, et al. Perioperative chemotherapy with fluorouracil plus leucovorin, oxaliplatin, and docetaxel versus fluorouracil or capecitabine plus cisplatin and epirubicin for locally advanced, resectable gastric or gastro-oesophageal junction adenocarcinoma (FLOT4). Lancet. 2019;393(10184):1948–1957.`,
    `Hoeppner J, Brunner T, Schmoor C, et al. Perioperative chemotherapy or preoperative chemoradiotherapy in esophageal cancer (ESOPEC). N Engl J Med. 2025;392(4):323–335.`,
    `Kelly RJ, Ajani JA, Kuzdzal J, et al. Adjuvant nivolumab in resected esophageal or gastroesophageal junction cancer (CheckMate 577). N Engl J Med. 2021;384(13):1191–1203.`,
    `Herskovic A, Martz K, al-Sarraf M, et al. Combined chemotherapy and radiotherapy compared with radiotherapy alone in patients with cancer of the esophagus. N Engl J Med. 1992;326(24):1593–1598.`,
    `Hulscher JB, van Sandick JW, de Boer AG, et al. Extended transthoracic resection compared with limited transhiatal resection for adenocarcinoma of the esophagus. N Engl J Med. 2002;347(21):1662–1669.`,
    `Biere SS, van Berge Henegouwen MI, Maas KW, et al. Minimally invasive versus open oesophagectomy for patients with oesophageal cancer: a multicentre, open-label, randomised controlled trial (TIME). Lancet. 2012;379(9829):1887–1892.`,
    `Mariette C, Markar SR, Dabakuyo-Yonli TS, et al. Hybrid minimally invasive esophagectomy for esophageal cancer (MIRO). N Engl J Med. 2019;380(2):152–162.`,
    `Low DE, Alderson D, Cecconello I, et al. International consensus on standardization of data collection for complications associated with esophagectomy: Esophagectomy Complications Consensus Group (ECCG). Ann Surg. 2015;262(2):286–294.`,
    `Low DE, Allum W, De Manzoni G, et al. Guidelines for perioperative care in esophagectomy: Enhanced Recovery After Surgery (ERAS) Society recommendations. World J Surg. 2019;43(2):299–330.`,
    `Obermannová R, Alsina M, Cervantes A, et al. Oesophageal cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2022;33(10):992–1004.`,
    `Homs MY, Steyerberg EW, Eijkenboom WM, et al. Single-dose brachytherapy versus metal stent placement for the palliation of dysphagia from oesophageal cancer: multicentre randomised trial (SIREC). Lancet. 2004;364(9444):1497–1504.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Esophageal and Esophagogastric Junction Cancers. Current version, available at nccn.org.`,
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th edition. CRC Press; 2023. Chapter on the oesophagus.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery. 21st edition. Elsevier; 2022. Chapter on the oesophagus.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man from Enugu has had progressive dysphagia to solids for 4 months and has lost 12 kg. He smokes 20 cigarettes a day and drinks palm wine and spirits heavily. Endoscopy shows an ulcerated stricture 26–30 cm from the incisors. Which histological type and associated risk profile is most likely?`,
      options: [
        `Adenocarcinoma arising in Barrett oesophagus`,
        `Gastrointestinal stromal tumour of the muscularis propria`,
        `Squamous cell carcinoma related to tobacco and alcohol`,
        `Primary oesophageal lymphoma`,
        `Small cell neuroendocrine carcinoma`,
      ],
      correctAnswer: 2,
      explanation: `A mid-oesophageal tumour (25–30 cm from the incisors is middle thoracic) in a heavy smoker and drinker in sub-Saharan Africa is classically squamous cell carcinoma; tobacco and alcohol act synergistically. Adenocarcinoma arises mostly in the distal oesophagus and OGJ from Barrett metaplasia and is linked with reflux and obesity. GIST presents as a smooth submucosal mass, not an ulcerated stricture. Lymphoma and small cell carcinoma are rare primaries and would not be the most likely diagnosis.`,
    },
    {
      id: 'q2',
      question: `A 64-year-old woman has a biopsy-proven squamous cell carcinoma at 30 cm from the incisors. CT shows no metastases. EUS shows the tumour invading through the muscularis propria into the adventitia with three enlarged peritumoural nodes, and EUS-guided aspiration of one node confirms carcinoma. What is her clinical T and N category?`,
      options: [
        `T3 N2`,
        `T2 N1`,
        `T3 N1`,
        `T4a N2`,
        `T4b N3`,
      ],
      correctAnswer: 0,
      explanation: `Invasion of the adventitia is T3 in the AJCC eighth edition; T2 is limited to the muscularis propria and T4a involves resectable adjacent structures such as pleura or pericardium. Nodal category depends on the number of involved regional nodes: 1–2 nodes is N1, 3–6 nodes N2, seven or more N3. Three suspicious nodes, one confirmed, are staged clinically as N2. T4b requires invasion of aorta, vertebra or trachea, which is not described.`,
    },
    {
      id: 'q3',
      question: `A 61-year-old man with long-standing reflux has a 2 cm nodule within a 6 cm Barrett segment. Endoscopic mucosal resection shows a well-differentiated adenocarcinoma invading the lamina propria, with clear deep and lateral margins and no lymphovascular invasion. CT is normal. What is the most appropriate next step?`,
      options: [
        `Ivor Lewis oesophagectomy with two-field lymphadenectomy`,
        `Neoadjuvant chemoradiotherapy followed by oesophagectomy`,
        `Definitive chemoradiotherapy`,
        `Proton pump inhibitor therapy alone with surveillance in 5 years`,
        `Ablation of the remaining Barrett mucosa and endoscopic surveillance`,
      ],
      correctAnswer: 4,
      explanation: `A completely resected, well-differentiated T1a adenocarcinoma without lymphovascular invasion has a very low risk of nodal metastasis, so endoscopic resection is curative. The remaining Barrett mucosa carries a high risk of metachronous neoplasia and should be ablated, usually with radiofrequency ablation, followed by surveillance. Oesophagectomy, with or without neoadjuvant therapy, would expose him to major morbidity for little gain. Chemoradiotherapy is unnecessary. Acid suppression alone with infrequent surveillance ignores the residual high-risk Barrett segment.`,
    },
    {
      id: 'q4',
      question: `A fit 55-year-old man has adenocarcinoma of the distal oesophagus, staged as T3 N1 M0 after CT, PET-CT and EUS. Which treatment plan is best supported by current trial evidence?`,
      options: [
        `Immediate oesophagectomy followed by observation`,
        `Perioperative FLOT chemotherapy with oesophagectomy`,
        `Definitive chemoradiotherapy with surgery only for recurrence`,
        `Self-expanding metal stent and palliative chemotherapy`,
        `Endoscopic submucosal dissection`,
      ],
      correctAnswer: 1,
      explanation: `For fit patients with locally advanced resectable adenocarcinoma, multimodal therapy is standard. FLOT4 showed perioperative FLOT outperformed ECF/ECX, and ESOPEC showed better overall survival with perioperative FLOT than with CROSS chemoradiotherapy in oesophageal adenocarcinoma. Surgery alone gives inferior survival. Definitive chemoradiotherapy is an accepted alternative for squamous cell carcinoma but has higher local failure in adenocarcinoma. Stenting is palliative, and endoscopic resection is only for superficial (Tis or T1) disease.`,
    },
    {
      id: 'q5',
      question: `A surgical registrar is preparing a patient for the CROSS regimen before oesophagectomy for squamous cell carcinoma. Which description of the regimen is correct?`,
      options: [
        `Cisplatin and fluorouracil with 50.4 Gy over 6 weeks`,
        `Three-weekly epirubicin, cisplatin and capecitabine, three cycles before and three after surgery`,
        `Two-weekly docetaxel, oxaliplatin, leucovorin and fluorouracil, four cycles before and four after surgery`,
        `Weekly carboplatin and paclitaxel for 5 weeks with 41.4 Gy in 23 fractions`,
        `Single-dose brachytherapy of 12 Gy followed by surgery`,
      ],
      correctAnswer: 3,
      explanation: `CROSS used weekly carboplatin (AUC 2) and paclitaxel 50 mg/m² for 5 weeks with concurrent 41.4 Gy in 23 fractions, followed by surgery. Cisplatin and fluorouracil with about 50 Gy describes definitive chemoradiotherapy regimens such as RTOG 85-01. Epirubicin, cisplatin and capecitabine is the older perioperative ECX regimen. The two-weekly four-drug regimen is FLOT. Single-dose brachytherapy is a palliative treatment for dysphagia, not neoadjuvant therapy.`,
    },
    {
      id: 'q6',
      question: `A 66-year-old man has squamous cell carcinoma at 22–26 cm from the incisors. Which additional staging investigation is most important before deciding on resection?`,
      options: [
        `Bronchoscopy to assess the trachea and left main bronchus`,
        `Staging laparoscopy with peritoneal washings`,
        `Oesophageal manometry`,
        `MRI of the pelvis`,
        `24-hour pH monitoring`,
      ],
      correctAnswer: 0,
      explanation: `Tumours at or above the carina lie against the membranous trachea and left main bronchus; airway invasion makes the tumour T4b and unresectable, so bronchoscopy is essential. Staging laparoscopy is most valuable for junctional and gastric-type adenocarcinoma, where peritoneal metastases are common. Manometry and pH monitoring evaluate motility and reflux, not cancer stage. Pelvic MRI has no routine role in staging oesophageal cancer.`,
    },
    {
      id: 'q7',
      question: `On the fourth day after an Ivor Lewis oesophagectomy, a 60-year-old man develops new atrial fibrillation, fever of 38.6 °C and a rising white cell count. The right chest drain output has become turbid. He is haemodynamically stable. What is the most appropriate next investigation?`,
      options: [
        `Echocardiography to look for a left atrial thrombus`,
        `Repeat chest radiograph in 24 hours`,
        `CT with oral contrast and upper gastrointestinal endoscopy`,
        `Barium swallow`,
        `Blood cultures alone and observe on antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `New atrial fibrillation, fever and turbid drain output in the first week after oesophagectomy strongly suggest anastomotic leak. CT with oral contrast shows the leak and collections, and endoscopy assesses the size of the defect and, crucially, conduit viability, which determines management. Treating the arrhythmia alone or waiting for a repeat radiograph delays diagnosis. Barium should not be used where a leak into the mediastinum or pleura is suspected. Antibiotics without imaging and drainage are inadequate.`,
    },
    {
      id: 'q8',
      question: `A patient has endoscopy on the fifth day after McKeown oesophagectomy for a cervical wound discharge. The gastric conduit mucosa is black and non-bleeding over its upper 6 cm. He is septic despite antibiotics. What is the most appropriate management?`,
      options: [
        `Covered self-expanding metal stent across the anastomosis`,
        `Endoscopic vacuum therapy`,
        `Open the neck wound and pack, continuing jejunal feeding`,
        `Intravenous antibiotics and repeat endoscopy in 48 hours`,
        `Conduit takedown, cervical oesophagostomy and jejunal feeding`,
      ],
      correctAnswer: 4,
      explanation: `Extensive black, non-bleeding conduit mucosa with sepsis indicates conduit necrosis, which is a surgical emergency. The necrotic conduit must be resected, the viable stomach returned to the abdomen, a cervical oesophagostomy fashioned and nutrition maintained through the jejunostomy, with delayed reconstruction later. Stents and vacuum therapy suit small leaks with a viable conduit. Opening the neck suffices for a simple cervical leak but not for necrosis. Waiting 48 hours risks death from mediastinitis.`,
    },
    {
      id: 'q9',
      question: `A gastric conduit has been fashioned for oesophagectomy after division of the left gastric artery and short gastric vessels. On which artery does the conduit chiefly depend?`,
      options: [
        `Left gastroepiploic artery`,
        `Right gastroepiploic artery`,
        `Left inferior phrenic artery`,
        `Posterior gastric artery`,
        `Splenic artery`,
      ],
      correctAnswer: 1,
      explanation: `The right gastroepiploic artery, running along the greater curve from the gastroduodenal artery, is the principal supply of the gastric conduit, supplemented by the right gastric artery. The left gastroepiploic, short gastric and posterior gastric arteries arise from the splenic system and are divided during mobilisation. The left inferior phrenic artery supplies the abdominal oesophagus and cardia, not the conduit. Protecting the gastroepiploic arcade is therefore essential.`,
    },
    {
      id: 'q10',
      question: `A 59-year-old man has an adenocarcinoma whose centre lies 1.5 cm below the anatomical oesophagogastric junction and which crosses the junction. Which Siewert type is it and how is it staged in the AJCC eighth edition?`,
      options: [
        `Siewert type I; staged as oesophageal cancer`,
        `Siewert type III; staged as gastric cancer`,
        `Siewert type III; staged as oesophageal cancer`,
        `Siewert type II; staged as oesophageal cancer`,
        `Siewert type II; staged as gastric cancer`,
      ],
      correctAnswer: 3,
      explanation: `Siewert type II tumours have their centre between 1 cm above and 2 cm below the junction, so a centre 1.5 cm below is type II (true cardia cancer). Type I lies 1–5 cm above, and type III 2–5 cm below. In the eighth edition, tumours whose epicentre is no more than 2 cm into the proximal stomach are staged as oesophageal cancers, so this tumour is staged as oesophageal, not gastric. Only an epicentre more than 2 cm distal to the junction would be staged as gastric.`,
    },
    {
      id: 'q11',
      question: `A 63-year-old woman has a squamous cell carcinoma of the cervical oesophagus, 17–21 cm from the incisors, with no metastases. She is fit. What is the preferred primary treatment?`,
      options: [
        `Transhiatal oesophagectomy with cervical anastomosis`,
        `Definitive chemoradiotherapy`,
        `Endoscopic submucosal dissection`,
        `Perioperative FLOT chemotherapy and Ivor Lewis oesophagectomy`,
        `Self-expanding metal stent`,
      ],
      correctAnswer: 1,
      explanation: `Cervical oesophageal SCC is usually treated with definitive chemoradiotherapy, because resection often requires pharyngolaryngo-oesophagectomy with loss of the larynx, and SCC responds well to chemoradiotherapy. A transhiatal or Ivor Lewis operation cannot achieve an adequate proximal margin for a cervical tumour. FLOT is used for adenocarcinoma. ESD is only for superficial disease, and a stent close to the cricopharyngeus is poorly tolerated and is a palliative, not curative, option.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old man completed neoadjuvant chemoradiotherapy (CROSS) and had an R0 Ivor Lewis oesophagectomy for adenocarcinoma. Histology shows ypT2 N1 residual disease. He has recovered well. What is the most appropriate adjuvant management?`,
      options: [
        `No further treatment; clinical follow-up only`,
        `Further external beam radiotherapy to the mediastinum`,
        `Six cycles of adjuvant capecitabine`,
        `Trastuzumab regardless of HER2 status`,
        `Adjuvant nivolumab for up to one year`,
      ],
      correctAnswer: 4,
      explanation: `CheckMate 577 showed that adjuvant nivolumab for up to one year roughly doubled disease-free survival in patients with residual pathological disease after neoadjuvant chemoradiotherapy and R0 resection; the overall survival gain was not statistically significant. Further radiotherapy adds toxicity without proven benefit after full neoadjuvant treatment. Adjuvant capecitabine has evidence in other settings, not this one. Trastuzumab is only for HER2-positive advanced disease and is never given regardless of HER2 status.`,
    },
    {
      id: 'q13',
      question: `On the sixth day after oesophagectomy, shortly after jejunal feeding was increased, a patient's right chest drain output rises to 1.5 L per day of milky fluid. Pleural fluid triglycerides are 450 mg/dL. Which is the most appropriate initial management?`,
      options: [
        `Stop enteral fat, use parenteral nutrition, drain the chest and plan early thoracic duct ligation if output stays high`,
        `Remove the chest drain and continue normal jejunal feeds`,
        `Start an intravenous antifungal for suspected empyema`,
        `Immediate conduit takedown`,
        `Instil talc pleurodesis on the ward`,
      ],
      correctAnswer: 0,
      explanation: `Milky drain fluid rising with enteral feeding and triglycerides above 110 mg/dL confirm chylothorax. Initial treatment stops enteral long-chain fat (parenteral nutrition or medium-chain triglyceride feeds) with drainage and fluid and protein replacement. High-output leaks, commonly above 1 L per day, or failure of conservative measures warrant early thoracic duct ligation or embolisation. Removing the drain would cause a tension effusion. Antifungals and conduit takedown address a leak, not chyle. Pleurodesis does not stop high-output chyle flow.`,
    },
    {
      id: 'q14',
      question: `A 76-year-old man with metastatic oesophageal squamous cell carcinoma (liver deposits) has complete dysphagia, ECOG performance status 3 and an estimated life expectancy of weeks. What is the most appropriate way to relieve his dysphagia?`,
      options: [
        `Palliative oesophagectomy`,
        `Single-dose brachytherapy`,
        `Weekly endoscopic dilatation`,
        `Covered self-expanding metal stent`,
        `Radical chemoradiotherapy to 50.4 Gy`,
      ],
      correctAnswer: 3,
      explanation: `For a frail patient with a short life expectancy, a covered self-expanding metal stent gives rapid relief of dysphagia, usually within days. Brachytherapy gives more durable relief with fewer late complications, but its benefit takes weeks to appear, so it suits patients expected to live several months. Repeated dilatation gives only brief relief with perforation risk. Palliative resection carries prohibitive mortality, and radical chemoradiotherapy is inappropriate with metastases and poor performance status.`,
    },
    {
      id: 'q15',
      question: `A 54-year-old man with mid-oesophageal squamous cell carcinoma treated with chemoradiotherapy 4 months ago now coughs violently every time he drinks water. Chest radiograph shows right lower lobe consolidation. What is the most appropriate management?`,
      options: [
        `Barium swallow to confirm the diagnosis, then review`,
        `Further external beam radiotherapy to the fistula`,
        `Nil by mouth, antibiotics and a covered oesophageal stent, with an airway stent if needed`,
        `Surgical repair of the fistula through a right thoracotomy`,
        `Oral intake of thickened fluids and chest physiotherapy`,
      ],
      correctAnswer: 2,
      explanation: `Coughing on drinking with aspiration pneumonia after chemoradiotherapy indicates a malignant tracheo-oesophageal or bronchial fistula. Treatment is to stop oral intake, treat pneumonia and seal the fistula with a covered oesophageal stent, adding an airway stent (double stenting) if the fistula is large or the airway compressed. Barium aspirated through a fistula causes harm and delays treatment. Further radiotherapy may enlarge the fistula. Surgical repair carries prohibitive risk, and thickened fluids will still be aspirated.`,
    },
    {
      id: 'q16',
      question: `A 68-year-old man with a lower-third oesophageal adenocarcinoma is fit for surgery but has an FEV1 of 1.3 L and the hospital has limited thoracic intensive care and no facility for one-lung ventilation. Which operation offers a resection without entering the pleural cavity through the chest wall?`,
      options: [
        `Ivor Lewis oesophagectomy`,
        `McKeown three-stage oesophagectomy`,
        `Left thoracoabdominal oesophagectomy`,
        `Transhiatal oesophagectomy with cervical anastomosis`,
        `Totally thoracoscopic oesophagectomy in the prone position`,
      ],
      correctAnswer: 3,
      explanation: `Transhiatal oesophagectomy uses a laparotomy and a neck incision, mobilising the thoracic oesophagus bluntly through the hiatus, so no thoracotomy or one-lung ventilation is needed and a cervical anastomosis leak is easier to manage. It suits lower third tumours, accepting a less complete mediastinal lymphadenectomy. Ivor Lewis, McKeown and left thoracoabdominal operations all require a thoracotomy. A totally thoracoscopic approach avoids a thoracotomy wound but still enters the chest through the chest wall, usually needs lung isolation and demands advanced equipment and expertise, so it does not meet this patient's constraints.`,
    },
    {
      id: 'q17',
      question: `A 45-year-old woman swallowed caustic soda from a soft drink bottle as a child and has had dilatations for a stricture since. She now reports worsening dysphagia and weight loss over 3 months. What is the most important concern and next step?`,
      options: [
        `Squamous cell carcinoma in the caustic stricture; endoscopy with biopsies`,
        `Recurrent benign stricture; repeat bougie dilatation without biopsy`,
        `Achalasia; oesophageal manometry`,
        `Eosinophilic oesophagitis; trial of topical steroids`,
        `Pharyngeal pouch; barium swallow`,
      ],
      correctAnswer: 0,
      explanation: `Childhood caustic injury markedly raises the lifetime risk of squamous cell carcinoma, typically decades later. A change in symptom pattern, with progressive dysphagia and weight loss, demands endoscopy with multiple biopsies of the stricture. Dilating blindly risks missing cancer and perforating a malignant stricture. Achalasia, eosinophilic oesophagitis and pharyngeal pouch are possible causes of dysphagia but do not fit this history and do not reflect the main danger in a long-standing caustic stricture.`,
    },
    {
      id: 'q18',
      question: `A 57-year-old man has squamous cell carcinoma at 31–36 cm, staged T3 N1 M0. He has completed neoadjuvant chemoradiotherapy and his dysphagia has resolved. Surgery is planned in 6 weeks. Which statement about restaging at this point is correct?`,
      options: [
        `EUS reliably distinguishes residual tumour from radiation fibrosis`,
        `Negative endoscopic biopsies exclude residual tumour`,
        `CT or PET-CT is mainly used to detect interval distant metastases before surgery`,
        `Resolution of dysphagia indicates a pathological complete response`,
        `Restaging is unnecessary because surgery is planned regardless of the result`,
      ],
      correctAnswer: 2,
      explanation: `The main purpose of restaging before surgery is to exclude interval distant metastases, found in a meaningful minority, which would make oesophagectomy futile; CT or PET-CT does this. EUS cannot reliably separate fibrosis and oedema from residual tumour after radiotherapy. Superficial biopsies often miss residual tumour lying deep in the wall, so a negative biopsy does not exclude it. Relief of dysphagia reflects luminal response, not pathological complete response. Skipping restaging risks a non-therapeutic major operation.`,
    },
    {
      id: 'q19',
      question: `A 62-year-old man is listed for oesophagectomy after neoadjuvant therapy. He has lost 15% of his body weight and can take only liquids. The ward team proposes a percutaneous endoscopic gastrostomy for preoperative feeding. What is the best advice?`,
      options: [
        `Proceed with PEG; it is the safest feeding route before oesophagectomy`,
        `Insert a covered stent to allow oral feeding before surgery`,
        `Give total parenteral nutrition for 6 weeks as the first choice`,
        `Delay all feeding until after surgery`,
        `Prefer a feeding jejunostomy or endoscopically placed nasojejunal tube, and discuss any gastrostomy with the operating surgeon`,
      ],
      correctAnswer: 4,
      explanation: `The stomach will become the conduit, and a gastrostomy can damage the gastroepiploic arcade and complicate conduit formation, so a jejunostomy or nasoenteric tube is preferred and any gastrostomy should be planned with the surgeon. Enteral feeding is better than parenteral nutrition when the gut works. Stenting as a bridge to surgery risks migration and perforation and may worsen outcome. Withholding nutrition from a severely malnourished patient increases complications and risks refeeding syndrome later.`,
    },
    {
      id: 'q20',
      question: `Three months after a McKeown oesophagectomy with cervical anastomosis, a patient who had a small cervical leak that healed now has dysphagia to solids. He has gained weight and CT shows no recurrence. Endoscopy shows a short, smooth anastomotic narrowing. What is the most appropriate management?`,
      options: [
        `Revisional surgery with a new anastomosis`,
        `Endoscopic balloon dilatation, with biopsy if the appearance is atypical`,
        `Palliative chemotherapy`,
        `Permanent covered metal stent`,
        `Feeding jejunostomy and nil by mouth`,
      ],
      correctAnswer: 1,
      explanation: `Benign anastomotic stricture is common after cervical anastomosis, especially following a leak. A short, smooth narrowing with no evidence of recurrence is treated with endoscopic balloon or bougie dilatation, repeated as needed, and biopsy when recurrence is possible. Revisional surgery is reserved for refractory strictures. Chemotherapy is not indicated without recurrence. Permanent stents are not appropriate for benign strictures, and making the patient nil by mouth ignores a simple, effective endoscopic treatment.`,
    },
    {
      id: 'q21',
      question: `A trial compared hybrid minimally invasive oesophagectomy (laparoscopic abdominal phase and open thoracotomy) with fully open oesophagectomy. Which outcome did this trial (MIRO) principally show?`,
      options: [
        `Higher rates of anastomotic leak with the hybrid approach`,
        `Improved five-year survival with the open approach`,
        `No difference in any outcome`,
        `Better pathological complete response with the hybrid approach`,
        `Fewer major complications, mainly pulmonary, with the hybrid approach`,
      ],
      correctAnswer: 4,
      explanation: `MIRO showed that hybrid minimally invasive oesophagectomy reduced major intraoperative and postoperative complications, particularly pulmonary complications, compared with open oesophagectomy, without compromising survival. It did not show more leaks with the hybrid approach or better survival with open surgery. Pathological complete response depends on neoadjuvant therapy, not on the operative approach. The TIME trial similarly showed fewer pulmonary infections with totally minimally invasive surgery.`,
    },
    {
      id: 'q22',
      question: `A 72-year-old woman presents with 6 weeks of dysphagia to solids and liquids, 9 kg weight loss and a barium swallow showing a smooth "bird beak" narrowing at the cardia. Manometry suggests achalasia. What is the most appropriate next step?`,
      options: [
        `Pneumatic dilatation of the cardia`,
        `Careful endoscopy with retroflexion and deep biopsies of the cardia, plus CT`,
        `Laparoscopic Heller myotomy with partial fundoplication`,
        `Botulinum toxin injection to the lower oesophageal sphincter`,
        `Calcium channel blocker therapy and review in 3 months`,
      ],
      correctAnswer: 1,
      explanation: `An older patient with a short history, marked weight loss and an achalasia-like picture has pseudoachalasia until proved otherwise, most often caused by adenocarcinoma of the cardia infiltrating the lower sphincter. Careful endoscopy with retroflexion, deep biopsies and CT should precede any achalasia treatment. Pneumatic dilatation, Heller myotomy, botulinum toxin and calcium channel blockers are treatments for primary achalasia and would delay the diagnosis of cancer.`,
    },
    {
      id: 'q23',
      question: `At a tumour board, a 60-year-old man has a distal oesophageal adenocarcinoma that is T3 N1 on EUS. PET-CT shows an FDG-avid 2 cm lesion in the right lobe of the liver, confirmed as metastatic adenocarcinoma on biopsy. He has ECOG performance status 1. What is the most appropriate plan?`,
      options: [
        `Neoadjuvant chemoradiotherapy then oesophagectomy with liver resection`,
        `Immediate Ivor Lewis oesophagectomy`,
        `Definitive chemoradiotherapy to the primary`,
        `Systemic therapy guided by HER2, PD-L1 and mismatch repair status, with palliation of dysphagia as needed`,
        `Best supportive care only`,
      ],
      correctAnswer: 3,
      explanation: `Biopsy-proven liver metastasis makes this stage IV disease, for which oesophagectomy has no routine role. A fit patient should receive systemic therapy, selected by biomarkers: platinum and fluoropyrimidine chemotherapy, trastuzumab if HER2-positive and immunotherapy according to PD-L1 and mismatch repair status, with dysphagia palliated as required. Resection of primary and metastasis is not standard practice. Definitive chemoradiotherapy treats only local disease. Supportive care alone denies a fit patient treatment that prolongs survival.`,
    },
    {
      id: 'q24',
      question: `After a McKeown oesophagectomy with three-field lymphadenectomy, a patient has a weak, breathy voice, an ineffective cough and coughs when drinking thin fluids. What is the most likely cause?`,
      options: [
        `Recurrent laryngeal nerve injury`,
        `Tracheo-oesophageal fistula at the anastomosis`,
        `Phrenic nerve palsy`,
        `Delayed conduit emptying`,
        `Chylothorax`,
      ],
      correctAnswer: 0,
      explanation: `Recurrent laryngeal nerve injury is a recognised complication of cervical anastomosis and of upper mediastinal and cervical node dissection along the nerve chains. Vocal cord palsy causes a breathy voice, weak cough and aspiration of thin fluids. A tracheo-oesophageal fistula causes coughing with all swallows and air in the oesophagus but not hoarseness. Phrenic palsy raises the hemidiaphragm. Delayed emptying causes vomiting and regurgitation, and chylothorax causes milky drain output, not voice change.`,
    },
    {
      id: 'q25',
      question: `A 65-year-old man with middle-third oesophageal squamous cell carcinoma, T3 N1, has severe COPD and declines surgery. He is otherwise fit for chemotherapy. Which treatment offers him a chance of cure?`,
      options: [
        `Self-expanding metal stent alone`,
        `Radiotherapy alone to 50 Gy`,
        `Definitive concurrent chemoradiotherapy`,
        `Palliative chemotherapy alone`,
        `Endoscopic submucosal dissection`,
      ],
      correctAnswer: 2,
      explanation: `Definitive concurrent chemoradiotherapy is an accepted curative treatment for oesophageal squamous cell carcinoma, especially in patients unfit for or declining surgery. RTOG 85-01 showed concurrent chemoradiotherapy was clearly superior to radiotherapy alone, which gave very few long-term survivors. A stent and chemotherapy alone are palliative. Endoscopic submucosal dissection treats only superficial, node-negative lesions and cannot cure T3 N1 disease.`,
    },
  ],
};

export default article;
