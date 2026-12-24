import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Gastric Cancer: Diagnosis, Staging and Surgical Management`,

  overview: `Gastric cancer is one of the great killers among the solid tumours of the gut. Worldwide it remains among the five commonest cancers and among the five commonest causes of cancer death, with about a million new cases a year. It is a disease of contrasts. In Japan and Korea, where endoscopic screening is national policy, a large share of cancers are found while still confined to the mucosa or submucosa, many are removed endoscopically, and overall survival after treatment is high. In most of Europe, North America and Africa the same disease is usually found after it has penetrated the wall and spread to lymph nodes, and survival is poor.

In Enugu and across Nigeria the typical patient is a middle-aged or elderly adult who has treated "ulcer" or "dyspepsia" with antacids and proton pump inhibitors bought over the counter for months before reaching a surgeon. By the time of endoscopy many have gastric outlet obstruction, an epigastric mass, ascites, anaemia or a hard left supraclavicular node. Resection rates are low, and the surgeon is as often deciding on palliation as on cure. Yet curative surgery is possible in a meaningful minority, and it is in these patients that the quality of the operation and of the multidisciplinary care around it decides the outcome.

This lecture is built around the questions a surgeon must answer for every patient: is this gastric cancer, how far has it spread, can it be cured, what operation and what systemic therapy give the best chance of cure, and how should the patient be supported when cure is not possible. It covers definitions and epidemiology, applied anatomy of the stomach and its lymphatic drainage, risk factors and carcinogenesis, pathological and molecular classifications, clinical features, investigation and staging, the multidisciplinary treatment algorithm, endoscopic resection of early cancer, the conduct of gastrectomy and lymphadenectomy, perioperative chemotherapy and newer targeted and immune therapies, complications and their management, palliation, follow-up and prognosis, special groups, and practice in resource-limited settings. Neighbouring subjects such as benign peptic ulcer disease, gastric lymphoma and gastrointestinal stromal tumour are covered only as far as they enter the differential diagnosis.`,

  learningObjectives: [
    `Describe the global and West African epidemiology of gastric cancer and explain the role of Helicobacter pylori and other risk factors in gastric carcinogenesis.`,
    `Apply the applied anatomy of the stomach, its blood supply and its lymph node stations to the planning of gastrectomy and lymphadenectomy.`,
    `Classify gastric cancer by macroscopic (Borrmann and early cancer types), histological (Lauren and WHO), molecular and anatomical (Siewert) systems, and stage it using the AJCC/UICC eighth edition TNM system.`,
    `Recognise the symptoms, signs and alarm features of gastric cancer and its eponymous signs of metastatic spread, and plan a logical sequence of investigations including endoscopy, CT and staging laparoscopy.`,
    `Construct a stage-based multidisciplinary management plan, including endoscopic resection for early cancer, perioperative chemotherapy, and the choice between distal, total and proximal gastrectomy.`,
    `Explain the definitions and evidence for D1 and D2 lymphadenectomy and the reasons routine splenectomy and pancreatectomy have been abandoned.`,
    `Recognise and manage early and late complications of gastrectomy, including anastomotic and duodenal stump leaks, pancreatic fistula, dumping, afferent loop syndrome and nutritional deficiencies.`,
    `Plan palliation for incurable disease, including management of obstruction, bleeding and ascites, and adapt management to elderly, young, pregnant and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Gastric cancer, in everyday clinical use, means **adenocarcinoma of the stomach**, which accounts for about nine in every ten malignant tumours of the stomach. Other gastric malignancies (lymphoma, gastrointestinal stromal tumour, neuroendocrine tumours and rare sarcomas) behave differently and are treated differently, which is why histological confirmation is the first step in management.

Several terms recur throughout this lecture and in examinations:

- **Early gastric cancer (EGC):** adenocarcinoma confined to the mucosa or submucosa (T1), regardless of lymph node status. The definition is based on depth, not size. EGC carries an excellent prognosis after adequate treatment.
- **Advanced gastric cancer:** tumour invading the muscularis propria or beyond (T2 or deeper).
- **Junctional (oesophagogastric junction, OGJ) cancer:** adenocarcinoma whose epicentre lies close to the junction. Its classification and staging follow special rules discussed later.
- **Curative (R0) resection:** removal of all macroscopic and microscopic tumour, with clear resection margins on histology. R1 means microscopic residual tumour at a margin; R2 means macroscopic residual tumour.
- **Lymphadenectomy (D level):** the extent of lymph node dissection, defined by the Japanese Gastric Cancer Association (JGCA) according to named lymph node stations and the type of gastrectomy performed.
- **Perioperative therapy:** chemotherapy (and now in some settings immunotherapy) given both before and after surgery for resectable disease.

The stomach is treated surgically for cancer with three aims that must be kept separate in the surgeon's mind: cure (R0 resection with adequate lymphadenectomy), palliation of symptoms (obstruction, bleeding) when cure is not possible, and diagnosis and staging (for example staging laparoscopy). Confusing these aims is the root of many poor decisions, such as attempting an extended gastrectomy in a patient with peritoneal metastases.`,
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Gastric cancer remains a major global problem despite a steady fall in incidence over the past half-century in most countries.`,
      subsections: [
        {
          title: `Global and regional burden`,
          content: `- GLOBOCAN estimates for 2022 put gastric cancer at roughly 970,000 new cases and about 660,000 deaths worldwide, making it fifth in both incidence and mortality.
- Incidence is highest in Eastern Asia (Japan, Korea, China), Eastern Europe and parts of Central and South America. It is lower in North America, Western Europe and most of sub-Saharan Africa.
- Men are affected about twice as often as women. The incidence rises steeply after the age of 50, with most patients in their sixties and seventies.
- The fall in incidence over decades is attributed mainly to declining H. pylori infection, refrigeration (less salt-preserved food) and greater intake of fresh fruit and vegetables.
- In contrast to distal (non-cardia) cancer, cancer of the cardia and junction has risen in many Western populations, linked to obesity and gastro-oesophageal reflux.

**Nigeria and West Africa.** Registry data from sub-Saharan Africa show relatively low recorded incidence, although under-diagnosis is likely because endoscopy and histopathology are not universally accessible. The so-called "African enigma" describes the contrast between very high H. pylori prevalence in African populations and the apparently modest burden of gastric cancer; explanations proposed include strain differences, host immune responses (including parasitic co-infection) and diet, but under-ascertainment also contributes. Hospital series from Nigerian teaching hospitals consistently describe late presentation, predominance of advanced (stage III and IV) disease, frequent gastric outlet obstruction and a low rate of curative resection. Precise local incidence figures should be quoted only from published cancer registry reports.`,
        },
        {
          title: `Risk factors`,
          content: `| Category | Risk factor | Comment |
|---|---|---|
| Infection | Helicobacter pylori | Classified as a group 1 carcinogen by IARC; the main cause of non-cardia cancer |
| Infection | Epstein–Barr virus | Associated with a distinct molecular subtype |
| Diet | High salt, salted, smoked and pickled foods | Salt damages mucosa and enhances H. pylori effects |
| Diet | N-nitroso compounds | Formed from nitrates in preserved food and poorly stored water |
| Diet | Low intake of fresh fruit and vegetables | Loss of antioxidant protection |
| Lifestyle | Tobacco smoking | Consistent modest increase in risk |
| Lifestyle | Heavy alcohol intake | Weaker association |
| Lifestyle | Obesity and reflux | Mainly cardia and junctional tumours |
| Precursor conditions | Atrophic gastritis and intestinal metaplasia | Steps in the Correa cascade |
| Precursor conditions | Pernicious anaemia (autoimmune gastritis) | Body-predominant atrophy; also risk of type 1 gastric neuroendocrine tumours |
| Precursor conditions | Previous partial gastrectomy | Remnant (stump) cancer, typically 15 years or more after surgery |
| Precursor conditions | Adenomatous gastric polyps, Ménétrier disease | Low but real risk |
| Genetic | Hereditary diffuse gastric cancer (CDH1, CTNNA1) | Very high lifetime risk of diffuse cancer; lobular breast cancer in women |
| Genetic | Lynch syndrome, FAP, Peutz–Jeghers, juvenile polyposis | Increased risk among other cancers |
| Genetic | Blood group A, first-degree relative with gastric cancer | Modest increase |
| Socioeconomic | Poverty and crowding in childhood | Early acquisition of H. pylori |`,
        },
        {
          title: `Prevention and the H. pylori question`,
          content: `Eradication of H. pylori reduces the risk of gastric cancer, particularly when done before atrophy and intestinal metaplasia are extensive. A randomised trial in Korea showed that eradication in first-degree relatives of gastric cancer patients reduced their subsequent risk of gastric cancer. The Maastricht consensus recommends a "test and treat" strategy in populations at increased risk and eradication in relatives of patients with gastric cancer.

Practical points for the clinic:

- Every patient treated for gastric cancer, and their first-degree relatives, should be offered testing and eradication.
- Over-the-counter use of proton pump inhibitors for months without endoscopy delays diagnosis; alarm features demand endoscopy, not another course of antacids.
- Population endoscopic screening is cost-effective only where incidence is high (Japan, Korea). In low-incidence countries, attention is directed instead at prompt endoscopy for people with alarm features and surveillance of those with extensive intestinal metaplasia or hereditary risk.`,
        },
      ],
    },
    {
      title: `Applied Surgical Anatomy`,
      content: `Gastrectomy for cancer is an operation on the lymphatics as much as on the stomach. A surgeon who cannot name the arteries and the lymph node stations that run with them cannot perform a standard lymphadenectomy.`,
      subsections: [
        {
          title: `The stomach and its relations`,
          content: `The stomach is divided into the cardia, fundus, body (corpus), antrum and pylorus. For cancer planning it is also described in thirds: the upper third (U), middle third (M) and lower third (L), with the oesophagus (E) and duodenum (D) noted when involved. The lesser curvature is attached to the liver by the lesser omentum (hepatogastric and hepatoduodenal ligaments); the greater curvature gives attachment to the greater omentum (gastrocolic ligament), the gastrosplenic ligament and the gastrophrenic ligament.

Posteriorly lie the lesser sac, the pancreas, the splenic artery, the left kidney and adrenal, the transverse mesocolon and the splenic flexure. These relations explain the structures that a locally advanced (T4b) tumour may invade: pancreas, transverse colon and its mesentery, left lobe of liver, spleen, diaphragm and left adrenal.`,
        },
        {
          title: `Blood supply`,
          content: `All the arteries of the stomach arise directly or indirectly from the coeliac trunk:

- **Left gastric artery:** from the coeliac trunk, runs along the upper lesser curvature. Ligated at its origin in a cancer gastrectomy so that station 7 nodes are removed.
- **Right gastric artery:** usually from the proper or common hepatic artery, supplies the lower lesser curvature.
- **Right gastroepiploic artery:** from the gastroduodenal artery, runs along the lower greater curvature.
- **Left gastroepiploic artery:** from the splenic artery, runs along the upper greater curvature.
- **Short gastric arteries:** from the splenic artery to the fundus.
- **Posterior gastric artery:** an inconstant branch of the splenic artery to the posterior fundus.

The rich submucosal arterial network allows the stomach to survive on a single major vessel, which is why a gastric remnant after subtotal gastrectomy remains viable on the short gastric vessels alone. Conversely, a remnant left after division of both the left gastric and short gastric vessels (for example after splenectomy) may necrose, and this must be anticipated when the spleen is removed with a subtotal gastrectomy.`,
        },
        {
          title: `Lymph node stations (JGCA)`,
          content: `The JGCA numbers the regional lymph node stations. Stations 1–6 are perigastric; stations 7–12 lie along named arteries; stations 13 and beyond are regarded as distant in most situations.

| Station | Location |
|---|---|
| 1 | Right paracardial |
| 2 | Left paracardial |
| 3 | Lesser curvature (3a along left gastric branches, 3b along right gastric branches) |
| 4 | Greater curvature (4sa short gastric, 4sb left gastroepiploic, 4d right gastroepiploic) |
| 5 | Suprapyloric |
| 6 | Infrapyloric |
| 7 | Along the trunk of the left gastric artery |
| 8a | Anterosuperior, along the common hepatic artery |
| 9 | Around the coeliac artery |
| 10 | Splenic hilum |
| 11p / 11d | Along the proximal and distal splenic artery |
| 12a | Hepatoduodenal ligament, along the proper hepatic artery |
| 13 | Posterior surface of the pancreatic head |
| 14v | Along the superior mesenteric vein |
| 16 | Para-aortic |

Involvement of nodes beyond the regional stations (for example station 16, para-aortic) is classified as distant metastasis (M1) in the TNM system.`,
        },
        {
          title: `Physiology relevant to gastrectomy`,
          content: `The stomach acts as a reservoir, grinds and mixes food, regulates its delivery to the duodenum through the pylorus, secretes acid and pepsin, and produces intrinsic factor (from parietal cells) needed for vitamin B12 absorption. Acid also aids absorption of iron and calcium. Removing all or part of the stomach therefore has predictable consequences:

- Loss of reservoir function produces early satiety and weight loss.
- Loss of the pylorus allows rapid delivery of hyperosmolar food into the jejunum, causing dumping.
- Loss of intrinsic factor after total gastrectomy causes vitamin B12 deficiency within a few years unless replaced for life.
- Duodenal bypass (Billroth II and Roux-en-Y reconstruction) reduces absorption of iron and calcium, causing iron deficiency anaemia and metabolic bone disease.
- Vagal division during D2 dissection alters gallbladder motility (gallstones) and small bowel transit.`,
        },
      ],
    },
    {
      title: `Pathogenesis and Pathology`,
      content: `Non-cardia intestinal-type gastric cancer develops through a long sequence of mucosal changes, whereas diffuse-type cancer and hereditary forms follow a different path.`,
      subsections: [
        {
          title: `The Correa cascade`,
          content: `Pelayo Correa described a multistep sequence for intestinal-type cancer:

1. Normal mucosa
2. Chronic active (non-atrophic) gastritis, usually due to H. pylori
3. Multifocal atrophic gastritis
4. Intestinal metaplasia (complete, then incomplete)
5. Dysplasia (low grade, then high grade)
6. Invasive adenocarcinoma

H. pylori virulence factors such as CagA and VacA, chronic inflammation, hypochlorhydria with bacterial overgrowth and nitrosamine formation, and dietary salt all drive progression. Eradication arrests inflammation and probably prevents progression in early stages but is less effective once extensive intestinal metaplasia is established. The OLGA and OLGIM staging systems grade the extent of atrophy and metaplasia on mapped biopsies and identify patients who need endoscopic surveillance.

Diffuse-type cancer arises without a recognisable metaplasia–dysplasia sequence; loss of E-cadherin (germline CDH1 mutation in hereditary diffuse gastric cancer, or somatic loss in sporadic cases) causes loss of cell adhesion, and single cells infiltrate the wall.`,
        },
        {
          title: `Macroscopic classification`,
          content: `Advanced cancers are classified by the Borrmann system; early cancers by the JGCA/Paris type 0 system.

| Type | Description | Practical significance |
|---|---|---|
| Borrmann I | Polypoid, well demarcated | Better prognosis; may cause bleeding |
| Borrmann II | Ulcerated with sharply demarcated raised margins (fungating) | Localised; the edge is easier to define |
| Borrmann III | Ulcerated and infiltrating, ill-defined margins | Commonest type in many series; needs wider margins |
| Borrmann IV | Diffusely infiltrating (linitis plastica, "leather bottle stomach") | Poor prognosis; usually total gastrectomy; peritoneal spread common |
| 0-I | Protruded early cancer | Often suitable for endoscopic resection |
| 0-IIa, IIb, IIc | Superficial elevated, flat, depressed | Subtle; need careful endoscopy, chromoendoscopy |
| 0-III | Excavated | Ulceration affects eligibility for endoscopic resection |

Benign and malignant gastric ulcers can look alike. Malignant ulcers tend to have raised, irregular, rolled edges, nodular folds that stop short of the crater or are clubbed and fused, and a dirty necrotic base. Every gastric ulcer must be biopsied and followed to healing with repeat endoscopy.`,
        },
        {
          title: `Histological and molecular classification`,
          content: `| System | Types | Notes |
|---|---|---|
| Lauren | Intestinal, diffuse, mixed | Intestinal: gland-forming, older men, associated with metaplasia, haematogenous spread to liver. Diffuse: poorly cohesive cells, younger patients, equal sex ratio, transmural and peritoneal spread |
| WHO (2019) | Tubular, papillary, mucinous, poorly cohesive (including signet ring cell), mixed, and rarer variants | Grade (well, moderately, poorly differentiated) applies to gland-forming types |
| TCGA molecular | EBV-positive, microsatellite unstable (MSI), genomically stable, chromosomal instability | Genomically stable corresponds largely to diffuse type; MSI-high tumours respond well to immune checkpoint inhibitors |

Biomarkers that now guide treatment and should be requested on the diagnostic biopsy where available:

- **HER2** (immunohistochemistry, with in situ hybridisation for equivocal results): a minority of tumours, more often intestinal type and junctional; positivity opens the use of trastuzumab in advanced disease.
- **Mismatch repair (MMR) protein or MSI status:** MSI-high tumours have a better stage-for-stage prognosis, may derive little benefit from perioperative chemotherapy, and respond to immunotherapy.
- **PD-L1 combined positive score (CPS):** guides first-line immunotherapy in advanced disease.
- **Claudin 18.2:** target for zolbetuximab in advanced HER2-negative disease.`,
        },
        {
          title: `Routes of spread`,
          content: `- **Direct:** through the wall to serosa and adjacent organs; submucosal and subserosal spread beyond the visible edge, especially in diffuse type, is why generous margins are needed.
- **Lymphatic:** to perigastric then arterial nodes, and on to para-aortic nodes and the left supraclavicular node (Virchow node, whose palpation is Troisier sign) via the thoracic duct. Skip metastases to second-tier nodes occur.
- **Transcoelomic (peritoneal):** serosal penetration sheds cells into the peritoneal cavity, producing peritoneal nodules, malignant ascites, deposits in the pouch of Douglas (Blumer shelf on rectal examination) and ovarian metastases (Krukenberg tumours). The peritoneum is the commonest site of recurrence after resection of diffuse-type cancer.
- **Haematogenous:** via the portal vein to the liver, then lungs and bone; more typical of intestinal type.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `Early gastric cancer is usually asymptomatic or causes non-specific dyspepsia indistinguishable from benign disease. Symptoms that bring patients to a surgeon in Nigeria are usually those of advanced disease.`,
      subsections: [
        {
          title: `Symptoms and alarm features`,
          content: `- Epigastric pain or discomfort, often vague and not clearly related to meals
- Early satiety and postprandial fullness, particularly with linitis plastica
- Anorexia and progressive weight loss
- Nausea and vomiting; projectile vomiting of undigested food eaten many hours before suggests gastric outlet obstruction from an antral tumour
- Dysphagia, which suggests a cardia or junctional tumour
- Haematemesis or melaena, more often chronic occult blood loss with iron deficiency anaemia (fatigue, breathlessness)
- Abdominal swelling from ascites

**Alarm features** in a patient with dyspepsia mandate early endoscopy rather than empirical treatment: age over about 55 years with new symptoms (thresholds vary between guidelines and some recommend a lower age in African populations where cancer presents younger), unintentional weight loss, progressive dysphagia, persistent vomiting, evidence of gastrointestinal bleeding or iron deficiency anaemia, an epigastric mass, and a family history of gastric cancer.`,
        },
        {
          title: `Signs, including eponymous signs`,
          content: `General examination may show pallor, wasting, dehydration, and jaundice (from liver metastases or nodes at the porta hepatis). The abdomen may show a hard, irregular epigastric mass, a succussion splash and visible gastric peristalsis in outlet obstruction, hepatomegaly with a nodular edge, and ascites.

| Eponym | Finding | Significance |
|---|---|---|
| Virchow node (Troisier sign) | Enlarged left supraclavicular node | Lymphatic spread via thoracic duct; M1 |
| Sister Mary Joseph nodule | Periumbilical nodule | Peritoneal or lymphatic spread along the falciform ligament |
| Irish node | Left axillary node | Distant lymphatic spread |
| Blumer shelf | Hard shelf felt anteriorly on rectal examination | Peritoneal deposits in the rectovesical or rectouterine pouch |
| Krukenberg tumour | Bilateral ovarian masses | Transcoelomic (or lymphatic) spread of signet ring cancer |
| Leser–Trélat sign | Sudden eruption of many seborrhoeic keratoses | Paraneoplastic |
| Trousseau syndrome | Migratory thrombophlebitis | Paraneoplastic hypercoagulability |

Other paraneoplastic associations include acanthosis nigricans, dermatomyositis and membranous glomerulonephritis. Each eponymous sign of metastasis signals incurable disease, and its presence should redirect investigation towards confirming metastasis (for example fine-needle aspiration of the node) rather than towards planning gastrectomy.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Distinguishing features |
|---|---|
| Benign gastric ulcer | Smooth, regular margins, folds radiate to the crater; biopsy negative; heals on treatment (must be confirmed by repeat endoscopy) |
| Benign pyloric stenosis from duodenal ulcer | Long ulcer history; endoscopy shows scarred duodenum with benign histology |
| Gastric lymphoma (MALT or diffuse large B-cell) | Thickened folds or ulcers; diagnosis on deep biopsies and immunohistochemistry; treated mainly with H. pylori eradication or chemotherapy |
| Gastrointestinal stromal tumour | Submucosal mass with normal overlying mucosa, often central ulceration and bleeding; CD117 and DOG1 positive |
| Gastric neuroendocrine tumour | Small polyps, often with atrophic gastritis and high gastrin |
| Ménétrier disease | Giant rugal folds with protein loss |
| Extrinsic compression or invasion | Pancreatic cancer, transverse colon cancer invading the stomach |
| Metastases to stomach | Melanoma, breast (lobular), lung cancer |`,
        },
      ],
    },
    {
      title: `Investigations and Staging`,
      content: `Investigation has two goals: to confirm the diagnosis histologically and to stage the disease accurately enough to choose between endoscopic resection, surgery with or without perioperative therapy, and palliation. Staging must be completed before any decision on resection.`,
      subsections: [
        {
          title: `Endoscopy and biopsy`,
          content: `Oesophagogastroduodenoscopy (OGD) is the diagnostic investigation of choice.

- Describe the location (distance from the incisors, relationship to the OGJ and pylorus, lesser or greater curvature), length, macroscopic type, and the presence of obstruction.
- Take multiple biopsies (six to eight is commonly recommended) from the edge and base of ulcerated lesions; diffuse infiltrating cancer may need deep or repeated biopsies because the mucosa can look nearly normal.
- Request HER2, MMR/MSI and, where available, PD-L1 status on the biopsy material.
- Image-enhanced endoscopy (narrow-band imaging, chromoendoscopy) improves detection and delineation of early lesions.
- A barium meal may still be the only option in some centres. It can show a filling defect, an irregular ulcer or the rigid, non-distensible "leather bottle" stomach of linitis plastica, but it cannot provide a tissue diagnosis and should be followed by endoscopy whenever possible.`,
        },
        {
          title: `Blood tests and fitness assessment`,
          content: `- Full blood count: iron deficiency anaemia is common; correct before surgery with oral or intravenous iron when time allows, and transfuse only when necessary.
- Urea, electrolytes and creatinine: vomiting from outlet obstruction causes hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria, which must be corrected before anaesthesia.
- Liver function tests, albumin and clotting profile.
- Tumour markers (CEA, CA 19-9, CA 72-4) are neither sensitive nor specific for diagnosis; some centres use raised baseline values to monitor response or recurrence.
- Nutritional screening (weight loss, body mass index, a validated tool such as NRS-2002 or MUST) and assessment of performance status (ECOG), comorbidity and frailty.`,
        },
        {
          title: `Cross-sectional imaging and EUS`,
          content: `- **Contrast-enhanced CT of the chest, abdomen and pelvis** with the stomach distended by water (or effervescent granules) is the standard staging investigation. It shows wall thickening and local invasion, enlarged regional and distant nodes, liver and lung metastases, ascites and sometimes peritoneal nodules. It is poor at detecting small peritoneal deposits and at distinguishing T1 from T2 disease.
- **Endoscopic ultrasound (EUS):** most useful for distinguishing T1a from T1b or T2 when endoscopic resection is being considered, and for proximal tumours; less useful in bulky obstructing cancers.
- **PET-CT:** may detect occult distant metastases in locally advanced disease. Diffuse and signet ring cancers are often not FDG-avid, so a negative PET does not exclude disease. Availability is limited in Nigeria.
- **MRI:** useful to characterise indeterminate liver lesions.
- **Ultrasound** of the abdomen and neck, and ultrasound-guided fine-needle aspiration of a supraclavicular node, are cheap and widely available. A positive neck node aspirate confirms stage IV disease without further expensive imaging.`,
        },
        {
          title: `Staging laparoscopy and peritoneal cytology`,
          content: `CT misses a significant proportion of peritoneal metastases, which are found at laparotomy in patients thought resectable. Staging laparoscopy with peritoneal washings for cytology is recommended by major guidelines for patients with clinically T3 or T4 (and in some guidelines T1b–T2) cancers who are candidates for curative treatment, before starting neoadjuvant chemotherapy.

- Inspect the whole peritoneum, the undersurface of the diaphragm, the liver surface, the omentum, the pelvis and, by opening the lesser sac where indicated, the posterior gastric wall and pancreas.
- Take washings from the upper abdomen and pelvis before any manipulation; biopsy suspicious nodules.
- Positive cytology (CY1) without visible disease is classified as M1. Such patients are not candidates for upfront gastrectomy; some centres re-stage them after chemotherapy and offer surgery only if cytology converts to negative, but this remains an area of debate.

Where laparoscopy is unavailable, careful examination of the peritoneum at the start of an open operation, before any irreversible step, serves the same purpose.`,
        },
        {
          title: `TNM staging (AJCC/UICC eighth edition)`,
          content: `| Category | Definition |
|---|---|
| Tis | Carcinoma in situ or high-grade dysplasia |
| T1a | Invades lamina propria or muscularis mucosae |
| T1b | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Penetrates subserosal connective tissue without invading visceral peritoneum |
| T4a | Invades serosa (visceral peritoneum) |
| T4b | Invades adjacent structures or organs |
| N0 | No regional node metastasis |
| N1 | One to two regional nodes |
| N2 | Three to six regional nodes |
| N3a | Seven to fifteen regional nodes |
| N3b | Sixteen or more regional nodes |
| M1 | Distant metastasis, including positive peritoneal cytology and non-regional nodes |

Pathological stage groups (pTNM):

| Stage | T and N combinations (all M0) |
|---|---|
| IA | T1 N0 |
| IB | T1 N1; T2 N0 |
| IIA | T1 N2; T2 N1; T3 N0 |
| IIB | T1 N3a; T2 N2; T3 N1; T4a N0 |
| IIIA | T2 N3a; T3 N2; T4a N1; T4a N2; T4b N0 |
| IIIB | T1 N3b; T2 N3b; T3 N3a; T4a N3a; T4b N1; T4b N2 |
| IIIC | T3 N3b; T4a N3b; T4b N3a; T4b N3b |
| IV | Any T, any N, M1 |

The eighth edition has separate clinical (cTNM), pathological (pTNM) and post-neoadjuvant (ypTNM) stage groupings. At least 16 lymph nodes, and ideally 30 or more, should be examined for accurate N staging; examining too few nodes causes stage migration and under-treatment.

**Junctional tumours.** In the eighth edition, a tumour whose epicentre lies more than 2 cm distal to the OGJ, or within 2 cm but not involving the junction, is staged as gastric cancer; a tumour with its epicentre within 2 cm of the junction that involves it is staged as oesophageal cancer.`,
        },
        {
          title: `Siewert classification of junctional cancer`,
          content: `| Siewert type | Epicentre relative to the anatomical cardia | Usual operation |
|---|---|---|
| Type I | 1–5 cm above (distal oesophagus) | Oesophagectomy |
| Type II | From 1 cm above to 2 cm below (true cardia) | Oesophagectomy or extended total gastrectomy, depending on oesophageal extent |
| Type III | 2–5 cm below (subcardial) | Extended total gastrectomy with distal oesophagectomy via the hiatus |

The choice for type II tumours depends on the length of oesophageal involvement, the margin achievable, the patient's fitness and the surgeon's expertise; a proximal oesophageal margin must be confirmed clear on frozen section.

For junctional adenocarcinoma, both perioperative chemotherapy (FLOT) and neoadjuvant chemoradiotherapy (the CROSS regimen of carboplatin and paclitaxel with radiotherapy) have been used. The ESOPEC trial in oesophageal and junctional adenocarcinoma reported better overall survival with perioperative FLOT than with CROSS, and practice is moving towards FLOT in fit patients; chemoradiotherapy remains an option for those unfit for a triplet.`,
        },
      ],
    },
    {
      title: `Multidisciplinary Management Algorithm`,
      content: `Every patient should be discussed by a multidisciplinary team (surgeon, gastroenterologist or endoscopist, radiologist, pathologist, medical and radiation oncologist, dietitian, palliative care and specialist nurse) before treatment begins. In units without a formal tumour board, a structured discussion between surgeon, oncologist and pathologist achieves much of the same benefit.`,
      subsections: [
        {
          title: `Stage-based treatment pathway`,
          content: `| Clinical situation | Recommended approach |
|---|---|
| Tis or T1a, meeting endoscopic resection criteria | Endoscopic resection (ESD or EMR); surgery if histology shows non-curative features |
| T1a outside criteria, or T1b, node-negative | Gastrectomy with D1+ lymphadenectomy (laparoscopic or open); no routine neoadjuvant therapy |
| T2 or deeper, or node-positive, M0 (resectable) | Staging laparoscopy, perioperative chemotherapy (FLOT preferred in fit patients), gastrectomy with D2 lymphadenectomy |
| Resectable but unfit for chemotherapy | Upfront gastrectomy; consider adjuvant therapy according to pathology and recovery |
| Locally advanced, borderline resectable | Chemotherapy first, then re-stage; resection with en bloc removal of involved organ if R0 achievable |
| Metastatic (M1), including positive cytology | Systemic therapy guided by HER2, PD-L1, MSI and claudin status; palliation of symptoms; no gastrectomy for cure |
| Obstruction or bleeding with incurable disease | Endoscopic stenting, gastrojejunostomy, radiotherapy, endoscopic haemostasis or palliative resection as appropriate |
| Frail patient, poor performance status | Best supportive care with symptom control |

Patients with established gastric outlet obstruction or significant bleeding at presentation may not be able to wait for neoadjuvant chemotherapy; in such cases upfront surgery, or a period of nasojejunal or jejunostomy feeding during chemotherapy, is decided case by case.`,
        },
        {
          title: `Assessing resectability and operability`,
          content: `Resectability refers to the tumour; operability refers to the patient.

Features that usually indicate unresectable (incurable) disease:

- Peritoneal metastases, including positive cytology
- Liver or lung metastases (selected oligometastatic disease is managed only in specialist centres within trials or protocols)
- Para-aortic (station 16) or other distant nodal disease
- Malignant ascites
- Encasement of the coeliac trunk, common hepatic artery or the root of the mesentery

Invasion of an adjacent organ (pancreatic tail, spleen, transverse colon, left liver lobe) is not in itself a contraindication, provided en bloc R0 resection is possible.

Operability depends on physiological reserve: cardiac and respiratory function, nutritional status, performance status and frailty. Prehabilitation (exercise, nutrition, smoking cessation, correction of anaemia) during neoadjuvant chemotherapy is increasingly used to improve fitness.`,
        },
      ],
    },
    {
      title: `Endoscopic Resection of Early Gastric Cancer`,
      content: `Endoscopic resection preserves the stomach and avoids the morbidity of gastrectomy in early cancers with negligible risk of lymph node metastasis. It is widely practised in Japan and Korea and increasingly elsewhere, but expertise in endoscopic submucosal dissection (ESD) remains scarce in Nigeria.`,
      subsections: [
        {
          title: `Techniques and indications`,
          content: `- **Endoscopic mucosal resection (EMR):** snare resection after submucosal lifting; suitable for small lesions, but larger lesions are removed piecemeal, which compromises histological assessment.
- **Endoscopic submucosal dissection (ESD):** circumferential mucosal incision and dissection through the submucosa, allowing en bloc removal of larger lesions with assessable margins. It is the preferred technique.

In outline, the JGCA guidelines regard endoscopic resection as appropriate for cancers that are confined to the mucosa (cT1a) and have a very low risk of nodal spread: typically differentiated (intestinal-type) adenocarcinoma without ulceration, and, within narrower size limits, ulcerated differentiated lesions and small non-ulcerated undifferentiated lesions. Exact size limits differ between guideline versions and between Eastern and Western guidance, so the current national or JGCA guideline should be consulted for individual decisions.`,
        },
        {
          title: `Histological curability and follow-up`,
          content: `The resected specimen is examined for depth of invasion, histological type, lymphovascular invasion, ulceration, size and margins. The Japanese "eCura" system classifies resections as curative (no further treatment), curative only with a further endoscopic resection or close follow-up for a residual mucosal lesion, or non-curative.

Non-curative features, such as deep submucosal invasion, lymphovascular invasion or a positive vertical margin, carry a risk of lymph node metastasis and require gastrectomy with lymphadenectomy. After curative endoscopic resection, patients need surveillance endoscopy because metachronous cancers arise in the remaining stomach, and H. pylori should be eradicated.`,
        },
      ],
    },
    {
      title: `Principles of Gastrectomy`,
      content: `The goal of curative surgery is an R0 resection of the primary tumour with an appropriate lymphadenectomy and a safe reconstruction. The type of gastrectomy is decided by the location of the tumour, the margin needed and the histological type.`,
      subsections: [
        {
          title: `Choice of operation and resection margins`,
          content: `| Operation | Indication | Reconstruction |
|---|---|---|
| Distal (subtotal) gastrectomy | Tumours of the antrum and distal body where an adequate proximal margin can be achieved | Billroth I, Billroth II (with or without Braun anastomosis) or Roux-en-Y |
| Total gastrectomy | Tumours of the proximal and middle stomach where a distal gastrectomy cannot give an adequate margin; linitis plastica; hereditary diffuse gastric cancer | Roux-en-Y oesophagojejunostomy (Roux limb about 40–50 cm) |
| Proximal gastrectomy | Selected early upper-third cancers | Double-tract reconstruction or oesophagogastrostomy with an antireflux procedure |
| Pylorus-preserving gastrectomy | Selected early middle-third cancers (mainly Eastern practice) | Gastrogastrostomy |
| Extended total gastrectomy | Siewert type III and some type II junctional cancers | Transhiatal distal oesophagectomy with Roux-en-Y reconstruction |

**Margins.** The JGCA recommends a proximal margin of at least 3 cm for T2 or deeper tumours with an expansive growth pattern and at least 5 cm for infiltrative types; for T1 tumours a gross margin of about 2 cm is acceptable. Many Western surgeons aim for about 5 cm macroscopically in all advanced cancers. When the margin is in doubt, especially for diffuse-type tumours, frozen section of the proximal margin should be obtained and the resection extended if positive. The distal margin should include the pylorus and the first 1–2 cm of duodenum for antral tumours.

Subtotal gastrectomy, where oncologically adequate, is preferred to total gastrectomy for distal tumours because survival is equivalent and nutritional outcome and quality of life are better.`,
        },
        {
          title: `Lymphadenectomy: D1, D1+ and D2`,
          content: `The JGCA defines the extent of dissection by the stations removed for each type of gastrectomy.

| Gastrectomy | D1 | D1+ | D2 |
|---|---|---|---|
| Total | Stations 1–7 | D1 plus 8a, 9 and 11p | D1 plus 8a, 9, 11p, 11d and 12a |
| Distal | Stations 1, 3, 4sb, 4d, 5, 6 and 7 | D1 plus 8a and 9 | D1 plus 8a, 9, 11p and 12a |

Station 10 (splenic hilum) is no longer part of a standard D2 total gastrectomy in current JGCA guidance; it is considered for tumours invading the greater curvature of the upper stomach. Station 14v may be added when station 6 is involved, and station 13 when the duodenum is invaded (D2 plus).

Indications in practice:

- **D1 or D1+:** early (cT1N0) cancers not suitable for endoscopic resection, and frail patients.
- **D2:** the standard for potentially curable cT2 or deeper, or node-positive, cancer in fit patients, performed by trained surgeons in centres with adequate volume.

**The evidence.** Early Western randomised trials (the Dutch D1D2 trial and the British MRC trial) showed higher postoperative morbidity and mortality with D2 dissection, largely due to routine splenectomy and distal pancreatectomy and to limited surgical experience, and no early survival benefit. Fifteen-year follow-up of the Dutch trial, however, showed lower locoregional recurrence and lower gastric-cancer-related death after D2 dissection. Since then, spleen- and pancreas-preserving D2 lymphadenectomy has become the international standard, recommended by JGCA, ESMO and NCCN guidance. Extending dissection further to para-aortic nodes (D2 plus para-aortic dissection) did not improve survival in the Japanese JCOG 9501 trial and is not recommended prophylactically.`,
        },
        {
          title: `Spleen, pancreas, omentum and bursa`,
          content: `- **Splenectomy:** not performed routinely. The Japanese JCOG 0110 trial showed that splenectomy to clear station 10 did not improve survival in proximal cancers not invading the greater curvature, and increased morbidity. It is performed when the tumour directly invades the spleen or hilum, or there are bulky hilar nodes.
- **Distal pancreatectomy:** performed only for direct tumour invasion of the pancreas, as part of an en bloc R0 resection.
- **Omentectomy:** total omentectomy is customary for T3 and T4 cancers; for T1 and T2 tumours the omentum more than about 3 cm from the gastroepiploic arcade may be preserved.
- **Bursectomy:** removal of the lining of the lesser sac did not improve survival in the JCOG 1001 trial and is no longer recommended routinely.`,
        },
        {
          title: `Conduct of an open D2 distal gastrectomy`,
          content: `This outline describes the main steps; detailed operative technique is learned in theatre under supervision.

1. Upper midline incision; full laparotomy to exclude peritoneal and liver metastases and assess local resectability before any irreversible step. Take peritoneal washings if not done at laparoscopy.
2. Detach the greater omentum from the transverse colon to enter the lesser sac, preserving the middle colic vessels.
3. Dissect the infrapyloric region: ligate the right gastroepiploic vein and artery at their origins, clearing station 6.
4. Divide the right gastric artery at its origin, clearing station 5, and the duodenum about 2 cm beyond the pylorus with a stapler.
5. Clear station 12a along the proper hepatic artery and 8a along the common hepatic artery.
6. Clear station 9 around the coeliac trunk and 11p along the proximal splenic artery; ligate the left gastric vein (coronary vein) and the left gastric artery at its origin, clearing station 7.
7. Clear the lesser curvature (stations 1 and 3) up to the cardia, and the greater curvature (4sb, 4d) to the level of the planned division.
8. Divide the stomach with an adequate proximal margin; send the proximal margin for frozen section when in doubt.
9. Reconstruct with a Billroth I gastroduodenostomy, a Billroth II gastrojejunostomy or a Roux-en-Y gastrojejunostomy; Roux-en-Y reduces bile reflux.
10. Consider a feeding jejunostomy in malnourished patients; check haemostasis and the duodenal stump, place drains according to local practice, and close the abdomen.

The specimen should be laid out, the lymph node stations separated and labelled by the surgeon, and sent to the pathologist, because station-by-station labelling improves node retrieval and staging.`,
        },
        {
          title: `Total gastrectomy and reconstruction`,
          content: `Total gastrectomy follows the same principles, with mobilisation of the greater curvature including the short gastric vessels (with care to preserve the spleen), clearance of stations 1–7, 8a, 9, 11p, 11d and 12a, division of the oesophagus above the cardia, and Roux-en-Y reconstruction:

- The jejunum is divided about 20–30 cm beyond the duodenojejunal flexure.
- The distal limb is brought up (usually retrocolic) for an end-to-side oesophagojejunostomy, commonly with a circular stapler.
- The proximal (biliopancreatic) limb is joined to the Roux limb about 40–50 cm below the oesophagojejunostomy to prevent bile reflux oesophagitis.
- Some surgeons create a jejunal pouch to improve reservoir function; its long-term benefit is modest.

A feeding jejunostomy is commonly placed beyond the jejunojejunostomy in malnourished patients and where postoperative oral intake may be delayed.`,
        },
        {
          title: `Minimally invasive gastrectomy`,
          content: `Laparoscopic and robotic gastrectomy have been evaluated in large Asian randomised trials:

- **KLASS-01 and JCOG 0912:** laparoscopic distal gastrectomy for stage I cancer was safe with oncological outcomes non-inferior to open surgery.
- **CLASS-01 and KLASS-02:** laparoscopic distal gastrectomy with D2 dissection for locally advanced cancer in experienced centres gave survival comparable to open surgery, with faster recovery.
- Laparoscopic total gastrectomy for early cancer has also been shown to be safe in experienced hands.

Outside high-volume Asian centres the benefit depends on the learning curve. In most Nigerian hospitals open gastrectomy remains standard, and a well-performed open D2 gastrectomy is oncologically superior to a poorly performed laparoscopic one.`,
        },
      ],
    },
    {
      title: `Perioperative and Systemic Therapy`,
      content: `Surgery alone cures only a minority of patients with locally advanced gastric cancer because micrometastatic disease is often present at diagnosis. Systemic therapy before and after surgery improves survival, and the choice of regimen differs between Western and Eastern practice.`,
      subsections: [
        {
          title: `Perioperative chemotherapy`,
          content: `- **MAGIC trial:** perioperative epirubicin, cisplatin and fluorouracil (ECF), three cycles before and three after surgery, improved overall survival compared with surgery alone in resectable gastro-oesophageal adenocarcinoma.
- **FNCLCC/FFCD trial:** perioperative cisplatin and fluorouracil similarly improved survival.
- **FLOT4 trial:** perioperative FLOT (docetaxel, oxaliplatin, leucovorin and fluorouracil) improved overall survival compared with ECF or ECX and is now the preferred regimen for fit patients in Western guidelines.

The FLOT regimen, given every 2 weeks for four cycles before and four cycles after surgery, comprises docetaxel 50 mg/m², oxaliplatin 85 mg/m², leucovorin 200 mg/m² and fluorouracil 2,600 mg/m² as a 24-hour intravenous infusion, all on the first day of each cycle. It is toxic (neutropenia, diarrhoea, neuropathy) and requires a fit patient, an oncology team experienced in its use and reliable supportive care. Doublet regimens (for example a fluoropyrimidine with oxaliplatin) are reasonable alternatives in less fit patients.

Surgery is usually performed about four to six weeks after the last preoperative cycle. Many patients do not complete the postoperative part of perioperative chemotherapy because of slow recovery, which is one argument for giving as much treatment as possible before surgery.

The addition of perioperative immune checkpoint inhibitors to FLOT has been tested in recent trials. The MATTERHORN trial reported improved event-free survival when durvalumab was added to perioperative FLOT, whereas KEYNOTE-585 (pembrolizumab) did not meet its primary survival end point. Guidance is evolving, the drugs are costly and seldom available in Nigeria, and local oncology protocols and current guidelines should be followed. MSI-high tumours may derive little benefit from perioperative chemotherapy, and immunotherapy-based approaches are being evaluated for them.`,
        },
        {
          title: `Adjuvant therapy after upfront surgery`,
          content: `When surgery has been performed first (often in Asian practice, and in patients who present with obstruction or bleeding), adjuvant therapy is given for stage II and III disease:

- **ACTS-GC (Japan):** one year of adjuvant S-1 after D2 gastrectomy improved survival compared with surgery alone.
- **CLASSIC (Korea, China, Taiwan):** adjuvant capecitabine and oxaliplatin (XELOX) for six months after D2 gastrectomy improved disease-free and overall survival.
- **INT-0116 (Macdonald trial, USA):** postoperative chemoradiotherapy improved survival, but most patients had a D0 or D1 resection, so it partly compensated for inadequate surgery. The later CRITICS trial found no benefit from replacing postoperative chemotherapy with chemoradiotherapy after preoperative chemotherapy.

Postoperative chemoradiotherapy is still considered after an R1 resection or a limited lymphadenectomy. Guidelines differ in detail between regions, and decisions should be made with the oncology team.`,
        },
        {
          title: `Systemic therapy for advanced disease`,
          content: `For unresectable or metastatic disease, systemic therapy prolongs survival and relieves symptoms in patients with adequate performance status.

| Setting | Agent added to fluoropyrimidine and platinum chemotherapy | Basis |
|---|---|---|
| HER2-positive | Trastuzumab | ToGA trial: improved overall survival |
| HER2-positive, PD-L1 positive | Trastuzumab with pembrolizumab | KEYNOTE-811 |
| HER2-negative, PD-L1 positive (CPS threshold set by guideline) | Nivolumab or pembrolizumab | CheckMate 649, KEYNOTE-859 |
| Claudin 18.2-positive, HER2-negative | Zolbetuximab | SPOTLIGHT and GLOW trials |
| MSI-high | Immune checkpoint inhibitor | High response rates |
| Second line | Ramucirumab with paclitaxel; trastuzumab deruxtecan for HER2-positive disease after trastuzumab | RAINBOW and DESTINY-Gastric trials |

Many of these agents are expensive and not widely available in Nigeria, and cost often determines what is actually given. A fluoropyrimidine and platinum doublet remains the backbone where targeted drugs are unavailable.

**Gastrectomy in metastatic disease.** The REGATTA trial showed that adding gastrectomy to chemotherapy in patients with a single non-curable factor (such as limited liver or peritoneal disease) did not improve survival. Gastrectomy is therefore not performed for "debulking"; "conversion" surgery after a dramatic response to chemotherapy is an option only in selected patients in specialist centres. Cytoreductive surgery with hyperthermic intraperitoneal chemotherapy (HIPEC) for limited peritoneal disease remains investigational in gastric cancer and should be offered only within trials or specialist protocols.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Complications`,
      content: `Gastrectomy is major surgery in patients who are often elderly, anaemic and malnourished. Careful preparation and enhanced recovery reduce complications, and early recognition of complications saves lives.`,
      subsections: [
        {
          title: `Preoperative preparation and enhanced recovery`,
          content: `- **Nutrition:** patients with severe malnutrition (for example weight loss of more than about 10–15% in six months or a low albumin) benefit from 7–14 days of preoperative nutritional support, preferably enteral (oral supplements or nasojejunal feeding past an obstruction), as recommended by ESPEN.
- **Correction of fluid, electrolyte and acid–base disturbance** in outlet obstruction: intravenous 0.9% saline with potassium supplementation, nasogastric decompression and gastric lavage to reduce gastric oedema and contamination.
- **Anaemia:** iron replacement; blood available for surgery.
- **Thromboprophylaxis:** mechanical and pharmacological, extended after major cancer surgery according to local protocol.
- **Antibiotic prophylaxis** at induction.
- **Enhanced recovery (ERAS) elements:** carbohydrate loading where there is no obstruction, multimodal opioid-sparing analgesia (epidural or rectus sheath catheters), avoidance of routine prolonged nasogastric drainage, early mobilisation, and early oral or enteral feeding as tolerated.`,
        },
        {
          title: `Early complications`,
          content: `| Complication | Typical timing and features | Management |
|---|---|---|
| Haemorrhage | Within 24–48 hours; intra-abdominal (drain blood, shock) or intraluminal (haematemesis, melaena) | Resuscitation; endoscopy for staple-line bleeding; re-laparotomy or angioembolisation for intra-abdominal bleeding |
| Duodenal stump leak | Days 3–7 after Billroth II or Roux-en-Y; sudden right upper quadrant pain, bile in drain, sepsis | Resuscitation, drainage (percutaneous if contained; re-laparotomy with tube duodenostomy and wide drainage if generalised), nutrition support |
| Anastomotic leak (oesophagojejunal or gastrojejunal) | Fever, tachycardia, pleural effusion, drain contamination; confirmed by CT with oral contrast | Contained leak: nil by mouth, drainage, antibiotics, enteral feeding via jejunostomy, endoscopic stent or vacuum therapy; uncontrolled: re-operation |
| Pancreatic fistula | Amylase-rich drain fluid after suprapancreatic dissection; may erode vessels | Drainage, nutrition, monitoring for pseudoaneurysm bleeding |
| Intra-abdominal abscess | Persistent fever, ileus | Image-guided drainage and antibiotics |
| Delayed gastric emptying | Remnant does not empty after distal gastrectomy | Exclude mechanical obstruction; prokinetics, enteral feeding beyond the anastomosis |
| Chyle leak | Milky drain fluid after extensive nodal dissection | Low-fat or medium-chain triglyceride diet, parenteral nutrition if high output |
| Pulmonary complications | Atelectasis, pneumonia | Physiotherapy, analgesia, early mobilisation |
| Venous thromboembolism | Leg swelling, breathlessness | Anticoagulation |

A rising heart rate, new atrial fibrillation, unexplained fever or a failure to progress in the first week after gastrectomy should be presumed to be a leak until proven otherwise. Complications are graded using the Clavien–Dindo classification for audit.`,
        },
        {
          title: `Late (post-gastrectomy) sequelae`,
          content: `| Sequela | Mechanism | Features and management |
|---|---|---|
| Early dumping | Rapid entry of hyperosmolar food into jejunum, fluid shift and vasoactive hormone release | Within 30 minutes of eating: palpitations, sweating, faintness, colic, diarrhoea. Small frequent dry meals, fluids between meals, avoid simple sugars; octreotide in refractory cases |
| Late dumping | Rapid glucose absorption, insulin surge, reactive hypoglycaemia | 1–3 hours after a meal: sweating, tremor, confusion. Dietary change, acarbose in some cases |
| Afferent loop syndrome | Obstruction of the duodenal (afferent) limb after Billroth II | Postprandial pain relieved by bilious vomiting without food; acute form risks duodenal stump blowout or pancreatitis. Surgical revision (usually to Roux-en-Y) |
| Efferent loop obstruction | Kinking, adhesions or internal hernia | Vomiting of food and bile; surgery |
| Bile reflux gastritis or oesophagitis | Bile enters the remnant or oesophagus | Burning pain, bilious vomiting; revision to Roux-en-Y with long limb |
| Roux stasis syndrome | Disordered motility of the Roux limb | Pain, fullness, vomiting; dietary and prokinetic measures |
| Vitamin B12 deficiency | Loss of intrinsic factor | Inevitable after total gastrectomy and common after distal gastrectomy: lifelong hydroxocobalamin 1 mg intramuscularly every 2–3 months after loading doses (schedules vary; high-dose oral cyanocobalamin is an alternative in some guidelines) |
| Iron deficiency anaemia | Loss of acid, duodenal bypass | Oral or intravenous iron |
| Metabolic bone disease | Reduced calcium and vitamin D absorption | Calcium and vitamin D supplements; bone density monitoring |
| Weight loss and malnutrition | Small capacity, early satiety, malabsorption | Dietetic follow-up, pancreatic enzyme replacement if steatorrhoea |
| Gallstones | Vagal and hepatic branch division | Treat if symptomatic |`,
        },
      ],
    },
    {
      title: `Palliation of Advanced Disease`,
      content: `Most patients in Nigerian practice present with incurable disease. Palliation aims to relieve symptoms, maintain nutrition and dignity, and avoid procedures whose burden outweighs their benefit. Early involvement of the palliative care team is good practice.`,
      subsections: [
        {
          title: `Gastric outlet obstruction`,
          content: `Options for malignant gastric outlet obstruction:

- **Endoscopic self-expanding metal stent (SEMS):** quick relief, short hospital stay and lower immediate morbidity; stent occlusion from tumour ingrowth is common with longer survival.
- **Surgical gastrojejunostomy** (open or laparoscopic): more durable relief and fewer re-interventions. The Dutch SUSTENT trial favoured gastrojejunostomy for patients expected to live longer than about two months and stenting for those with shorter expected survival.
- **Palliative distal gastrectomy:** considered occasionally for an obstructing or bleeding antral tumour in a fit patient with limited metastatic disease, when it can be done safely.
- **Venting gastrostomy:** for patients with diffuse peritoneal disease and multilevel obstruction where bypass is impossible.

A gastrojejunostomy for palliation is placed on the greater curvature, away from the tumour, and as far proximally as needed to avoid early re-obstruction by tumour growth.`,
        },
        {
          title: `Bleeding, ascites and other symptoms`,
          content: `- **Bleeding:** endoscopic haemostasis (injection, thermal coagulation, haemostatic powder); palliative radiotherapy is effective for chronic oozing; transarterial embolisation where available; palliative resection rarely. Tranexamic acid is sometimes used, though evidence for benefit in gastrointestinal bleeding is limited.
- **Malignant ascites:** therapeutic paracentesis; indwelling peritoneal catheter for recurrent ascites.
- **Dysphagia from cardia tumours:** oesophageal stenting or palliative radiotherapy.
- **Pain:** WHO analgesic ladder, with opioids titrated to effect; coeliac plexus block for refractory pain.
- **Nutrition:** dietary support; feeding jejunostomy in selected patients with reasonable life expectancy.
- **Psychological and social support:** honest communication about prognosis with the patient and family, involving religious and community support where the patient wishes.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Recurrence`,
      content: `Stage is the strongest predictor of outcome. Other important factors are completeness of resection (R status), number of positive nodes and node ratio, histological type, lymphovascular invasion, response to neoadjuvant therapy (tumour regression grade), MSI status and the patient's nutritional state.`,
      subsections: [
        {
          title: `Prognosis`,
          content: `- Early gastric cancer treated adequately has a five-year survival above 90% in large Asian series.
- Overall five-year survival after diagnosis is much higher in Japan and Korea than in Western countries, mainly because screening finds a larger proportion of early cancers.
- In Western populations and in sub-Saharan Africa most patients present with stage III or IV disease, and overall survival is poor. Stage IV disease treated with chemotherapy has a median survival measured in months to about a year, longer with targeted and immune therapies in selected biomarker-positive patients.
- R1 and R2 resections carry a markedly worse prognosis than R0 resections, which is why margin assessment and proper staging matter.`,
        },
        {
          title: `Follow-up and recurrence`,
          content: `There is no convincing evidence that intensive imaging surveillance after gastrectomy improves survival, and guidelines differ. A reasonable programme includes:

- Clinical review every 3–6 months for the first two years, then every 6–12 months up to five years, focusing on symptoms, weight and nutrition.
- Imaging (CT) and endoscopy guided by symptoms, or at intervals according to local protocol.
- Endoscopic surveillance of the gastric remnant after distal gastrectomy or endoscopic resection, because of metachronous cancer risk.
- Lifelong vitamin B12 after total gastrectomy, and monitoring of iron, folate, calcium and vitamin D.

Recurrence is commonest in the first two to three years and occurs in the peritoneum (especially in diffuse type), locoregional nodes and the anastomosis, and the liver (especially intestinal type). Isolated anastomotic recurrence is rarely resectable for cure.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Some patient groups present particular difficulties in diagnosis and decision-making.`,
      subsections: [
        {
          title: `Elderly and frail patients`,
          content: `Gastric cancer is predominantly a disease of older adults. Chronological age alone should not exclude a patient from curative surgery, but comorbidity and frailty raise the risk of postoperative death and complications. Comprehensive geriatric assessment helps decision-making. In the frail elderly, a D1 or D1+ lymphadenectomy, distal rather than total gastrectomy where oncologically acceptable, a less intensive chemotherapy doublet, or upfront surgery without neoadjuvant chemotherapy may be preferable. For some, palliation is the wisest choice.`,
        },
        {
          title: `Young patients and hereditary cancer`,
          content: `Gastric cancer in patients under about 40 years is more often diffuse type, presents late and carries a poor prognosis. A family history should be taken carefully, and genetic referral considered.

**Hereditary diffuse gastric cancer (HDGC)** is caused mainly by germline CDH1 mutations; carriers face a high lifetime risk of diffuse gastric cancer and, in women, lobular breast cancer. International consensus guidelines recommend prophylactic total gastrectomy for confirmed carriers, usually in early adulthood, with intensive endoscopic surveillance for those who decline or defer surgery. Prophylactic specimens frequently contain microscopic foci of signet ring cancer even when endoscopy was normal.`,
        },
        {
          title: `Children`,
          content: `Gastric adenocarcinoma is very rare in children. A gastric mass in a child is far more likely to be a lymphoma (including Burkitt lymphoma, which should be considered in African children), a gastrointestinal stromal tumour (including SDH-deficient tumours), a teratoma or an inflammatory myofibroblastic tumour. Management is directed by histology and, for adenocarcinoma, follows adult principles with genetic evaluation for a predisposition syndrome.`,
        },
        {
          title: `Pregnancy`,
          content: `Gastric cancer in pregnancy is rare but diagnosed late because nausea, vomiting and epigastric discomfort are attributed to the pregnancy. Persistent vomiting beyond the first trimester, haematemesis, weight loss or anaemia not responding to iron should prompt endoscopy, which is safe in pregnancy. Most reported cases are advanced, often diffuse type with ovarian (Krukenberg) metastases. Management requires an individualised multidisciplinary plan with obstetricians and neonatologists, balancing maternal treatment against fetal maturity; chemotherapy may be given after the first trimester in some cases, and surgery may be timed around delivery.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Gastric cancer care in Nigeria faces predictable obstacles: late presentation after prolonged self-medication, limited access to endoscopy and histopathology, cost of CT and of chemotherapy (paid largely out of pocket), delays in pathology reporting, scarce intensive care beds and blood, and few surgeons trained in D2 gastrectomy or endoscopic resection. Good outcomes are still achievable when care is organised around a few principles.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Shorten the path to endoscopy.** Primary care workers and pharmacists should be taught the alarm features; patients over about 45–55 years with new dyspepsia or any alarm feature should have endoscopy, not repeated courses of antacids.
- **Use cheaper staging tools first.** Clinical examination for eponymous signs, abdominal and neck ultrasound and fine-needle aspiration of a supraclavicular node can establish incurability quickly and avoid futile laparotomy and unnecessary CT costs.
- **Look before committing.** Where staging laparoscopy is unavailable, begin with a careful exploration of the peritoneum and liver before mobilising the stomach.
- **Operate to a standard.** A spleen- and pancreas-preserving D2 lymphadenectomy can be performed with ordinary instruments by trained surgeons; it should be concentrated among surgeons and units that do it regularly. Where expertise is limited, a careful D1+ dissection is preferable to an unsafe D2.
- **Label the nodes.** Separating and labelling node stations improves node counts and staging even without advanced pathology services.
- **Plan nutrition.** Place a feeding jejunostomy in malnourished patients at total gastrectomy; use local energy-dense foods and oral supplements.
- **Choose affordable systemic therapy.** Fluoropyrimidine and platinum doublets (for example capecitabine and oxaliplatin) are more affordable and widely available than triplets or targeted agents; discuss options and costs openly with patients and families.
- **Palliate wisely.** Surgical gastrojejunostomy is cheap and durable where stents are unavailable or unaffordable.
- **Audit outcomes.** Record resection rates, node counts, margin status, complications and survival, and discuss cases in a multidisciplinary meeting.
- **Treat H. pylori.** Eradicate infection in patients and offer testing to their families.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Gastric adenocarcinoma is among the five commonest cancers and causes of cancer death worldwide; most patients in Nigeria present with advanced disease and gastric outlet obstruction is common.`,
    `Helicobacter pylori is the main cause of non-cardia gastric cancer through the Correa cascade; eradication reduces risk and should be offered to patients and first-degree relatives.`,
    `Early gastric cancer is defined by depth (confined to mucosa or submucosa), not size, and selected intramucosal lesions can be cured by endoscopic submucosal dissection.`,
    `Lauren intestinal-type cancer spreads more to the liver; diffuse-type (including signet ring and linitis plastica) spreads transmurally and to the peritoneum and needs wider margins.`,
    `OGD with multiple biopsies confirms the diagnosis; HER2, MMR/MSI and PD-L1 status should be requested on the biopsy.`,
    `CT of chest, abdomen and pelvis is the standard staging test, but it misses peritoneal disease; staging laparoscopy with cytology is recommended for locally advanced cancers before treatment.`,
    `Positive peritoneal cytology and non-regional nodes such as para-aortic nodes are M1 disease; gastrectomy does not improve survival in metastatic disease (REGATTA).`,
    `Perioperative FLOT chemotherapy is the preferred Western standard for fit patients with resectable T2 or deeper, or node-positive, cancer; adjuvant S-1 or XELOX after D2 gastrectomy is the Eastern standard after upfront surgery.`,
    `Subtotal gastrectomy is preferred for distal tumours when an adequate margin is possible; total gastrectomy with Roux-en-Y reconstruction is needed for proximal and diffuse tumours.`,
    `Spleen- and pancreas-preserving D2 lymphadenectomy is the international standard for advanced gastric cancer; routine splenectomy, pancreatectomy, para-aortic dissection and bursectomy are not recommended.`,
    `At least 16 nodes (ideally 30 or more) should be examined for accurate staging.`,
    `Duodenal stump and anastomotic leaks are the most feared early complications; vitamin B12 deficiency is inevitable after total gastrectomy without lifelong replacement.`,
  ],

  examTips: [
    `Define early gastric cancer by depth (T1, any N) rather than size; examiners regularly test this distinction.`,
    `Be able to list the JGCA stations removed in a D1 and a D2 distal and total gastrectomy, and explain why the Dutch and MRC trials initially showed no survival benefit from D2.`,
    `Know the eponymous signs of metastatic gastric cancer (Virchow node, Sister Mary Joseph nodule, Irish node, Blumer shelf, Krukenberg tumour) and say that each signals incurable disease.`,
    `When asked to stage, give a systematic answer: endoscopy and biopsy, CT chest, abdomen and pelvis, EUS for early lesions, staging laparoscopy with cytology for locally advanced lesions, then multidisciplinary discussion.`,
    `For the metabolic picture of gastric outlet obstruction, describe hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria and its correction with 0.9% saline and potassium.`,
    `In the fellowship examination, quote landmark trials accurately (MAGIC, FLOT4, CLASSIC, ACTS-GC, INT-0116, Dutch D1D2, JCOG 9501, JCOG 0110, REGATTA) and relate each to a decision you make in practice.`,
    `Distinguish early and late dumping and afferent loop syndrome clearly by timing, mechanism and treatment.`,
  ],

  clinicalPearls: [
    `Every gastric ulcer is malignant until biopsy and endoscopic follow-up to healing prove otherwise.`,
    `A rigid stomach that will not distend at endoscopy, with apparently normal mucosa and negative superficial biopsies, should raise suspicion of linitis plastica; take deep or repeated biopsies.`,
    `Palpate the left supraclavicular fossa and do a rectal examination in every patient with suspected gastric cancer; a positive finding spares the patient a futile laparotomy.`,
    `Open the peritoneum and look everywhere before doing anything irreversible; peritoneal disease missed on CT is common.`,
    `New tachycardia, atrial fibrillation or a left pleural effusion in the first week after total gastrectomy is an oesophagojejunal leak until proven otherwise.`,
    `When dividing the short gastric vessels during subtotal gastrectomy, protect the remnant's blood supply; if both the left gastric and short gastric vessels are lost, the remnant may need to be removed.`,
    `A feeding jejunostomy placed at total gastrectomy in a malnourished patient is cheap insurance against an anastomotic leak.`,
    `Start lifelong vitamin B12 replacement before discharge after total gastrectomy; it is easily forgotten at follow-up.`,
  ],

  commonMistakes: [
    `Treating persistent dyspepsia with repeated proton pump inhibitor courses in a patient with alarm features, which can mask symptoms and delay diagnosis.`,
    `Proceeding to gastrectomy on the basis of CT alone in a locally advanced cancer, without staging laparoscopy or a careful peritoneal inspection, and discovering peritoneal disease after irreversible steps.`,
    `Performing routine splenectomy or distal pancreatectomy as part of D2 lymphadenectomy, which increases morbidity without improving survival.`,
    `Accepting a narrow or untested proximal margin in diffuse-type cancer rather than obtaining a frozen section.`,
    `Taking the patient with gastric outlet obstruction to theatre without correcting dehydration, hypokalaemia and metabolic alkalosis.`,
    `Sending the gastrectomy specimen without separating and labelling lymph node stations, leading to low node counts and under-staging.`,
    `Performing palliative "debulking" gastrectomy in patients with metastatic disease, which adds morbidity without survival benefit.`,
    `Forgetting lifelong vitamin B12, iron, calcium and vitamin D replacement after gastrectomy.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapter on the stomach and duodenum).`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Japanese Gastric Cancer Association. Japanese gastric cancer treatment guidelines 2018 (5th edition). Gastric Cancer. 2021;24(1):1–21.`,
    `Lordick F, Carneiro F, Cascinu S, et al. Gastric cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2022;33(10):1005–1020.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Gastric Cancer. Current version. Plymouth Meeting, PA: NCCN.`,
    `Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Cunningham D, Allum WH, Stenning SP, et al. Perioperative chemotherapy versus surgery alone for resectable gastroesophageal cancer. N Engl J Med. 2006;355(1):11–20.`,
    `Al-Batran SE, Homann N, Pauligk C, et al. Perioperative chemotherapy with fluorouracil plus leucovorin, oxaliplatin, and docetaxel versus fluorouracil or capecitabine plus cisplatin and epirubicin for locally advanced, resectable gastric or gastro-oesophageal junction adenocarcinoma (FLOT4): a randomised, phase 2/3 trial. Lancet. 2019;393(10184):1948–1957.`,
    `Songun I, Putter H, Kranenbarg EM, Sasako M, van de Velde CJ. Surgical treatment of gastric cancer: 15-year follow-up results of the randomised nationwide Dutch D1D2 trial. Lancet Oncol. 2010;11(5):439–449.`,
    `Sasako M, Sano T, Yamamoto S, et al. D2 lymphadenectomy alone or with para-aortic nodal dissection for gastric cancer. N Engl J Med. 2008;359(5):453–462.`,
    `Sano T, Sasako M, Mizusawa J, et al. Randomized controlled trial to evaluate splenectomy in total gastrectomy for proximal gastric carcinoma. Ann Surg. 2017;265(2):277–283.`,
    `Bang YJ, Kim YW, Yang HK, et al. Adjuvant capecitabine and oxaliplatin for gastric cancer after D2 gastrectomy (CLASSIC): a phase 3 open-label, randomised controlled trial. Lancet. 2012;379(9813):315–321.`,
    `Sakuramoto S, Sasako M, Yamaguchi T, et al. Adjuvant chemotherapy for gastric cancer with S-1, an oral fluoropyrimidine. N Engl J Med. 2007;357(18):1810–1820.`,
    `Macdonald JS, Smalley SR, Benedetti J, et al. Chemoradiotherapy after surgery compared with surgery alone for adenocarcinoma of the stomach or gastroesophageal junction. N Engl J Med. 2001;345(10):725–730.`,
    `Fujitani K, Yang HK, Mizusawa J, et al. Gastrectomy plus chemotherapy versus chemotherapy alone for advanced gastric cancer with a single non-curable factor (REGATTA): a phase 3, randomised controlled trial. Lancet Oncol. 2016;17(3):309–318.`,
    `Bang YJ, Van Cutsem E, Feyereislova A, et al. Trastuzumab in combination with chemotherapy versus chemotherapy alone for treatment of HER2-positive advanced gastric or gastro-oesophageal junction cancer (ToGA): a phase 3, open-label, randomised controlled trial. Lancet. 2010;376(9742):687–697.`,
    `Janjigian YY, Shitara K, Moehler M, et al. First-line nivolumab plus chemotherapy versus chemotherapy alone for advanced gastric, gastro-oesophageal junction, and oesophageal adenocarcinoma (CheckMate 649): a randomised, open-label, phase 3 trial. Lancet. 2021;398(10294):27–40.`,
    `Jeurnink SM, Steyerberg EW, van Hooft JE, et al. Surgical gastrojejunostomy or endoscopic stent placement for the palliation of malignant gastric outlet obstruction (SUSTENT study): a multicenter randomized trial. Gastrointest Endosc. 2010;71(3):490–499.`,
    `Choi IJ, Kim CG, Lee JY, et al. Family history of gastric cancer and Helicobacter pylori treatment. N Engl J Med. 2020;382(5):427–436.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old trader in Enugu has had epigastric discomfort for eight months treated with over-the-counter antacids. He has lost 9 kg and now vomits large volumes of stale food every evening. A succussion splash is present. What is the most appropriate first investigation to establish the diagnosis?`,
      options: [
        `Barium meal and follow-through`,
        `Oesophagogastroduodenoscopy with multiple biopsies after gastric decompression`,
        `Contrast-enhanced CT of the chest, abdomen and pelvis`,
        `Serum CEA and CA 19-9`,
        `Helicobacter pylori stool antigen test`,
      ],
      correctAnswer: 1,
      explanation: `Gastric outlet obstruction with weight loss in an older man is gastric cancer until proven otherwise, and the diagnosis must be made histologically. OGD with multiple biopsies, after nasogastric decompression and lavage to clear food residue, confirms the diagnosis and allows biomarker testing. A barium meal shows the obstruction but gives no tissue. CT is essential for staging but does not provide a histological diagnosis. Tumour markers are neither sensitive nor specific, and an H. pylori test does not diagnose cancer.`,
    },
    {
      id: 'q2',
      question: `The same patient's serum results before surgery show sodium 131 mmol/L, potassium 2.6 mmol/L, chloride 82 mmol/L and bicarbonate 38 mmol/L; urine pH is acidic. Which is the most appropriate initial correction?`,
      options: [
        `Intravenous 5% dextrose alone`,
        `Intravenous sodium bicarbonate`,
        `Oral potassium supplements and early surgery`,
        `Intravenous 0.9% sodium chloride with potassium chloride supplementation`,
        `Intravenous hypertonic (3%) saline`,
      ],
      correctAnswer: 3,
      explanation: `Vomiting of gastric contents produces hypochloraemic, hypokalaemic metabolic alkalosis, with paradoxical aciduria as the kidney conserves sodium at the cost of hydrogen ions. Treatment is volume repletion with 0.9% saline, which supplies chloride, plus potassium chloride added to the infusion. Dextrose alone does not replace chloride or sodium. Bicarbonate would worsen the alkalosis. Oral potassium is inadequate in a vomiting patient and surgery should wait for correction. Hypertonic saline is not indicated for this mild hyponatraemia.`,
    },
    {
      id: 'q3',
      question: `A 58-year-old woman with biopsy-proven gastric adenocarcinoma of the antrum has a hard 2 cm node in the left supraclavicular fossa. CT shows a thickened antrum with perigastric nodes and no liver lesions. What is the most appropriate next step?`,
      options: [
        `Fine-needle aspiration of the supraclavicular node`,
        `Proceed to distal gastrectomy with D2 lymphadenectomy`,
        `Staging laparoscopy and peritoneal cytology`,
        `PET-CT before considering resection`,
        `Perioperative FLOT chemotherapy followed by gastrectomy`,
      ],
      correctAnswer: 0,
      explanation: `A hard left supraclavicular (Virchow) node suggests distant lymphatic spread, which would make the disease M1 and incurable. Fine-needle aspiration is quick, cheap and confirms or excludes this, directly changing management. Gastrectomy or a curative-intent perioperative plan would be inappropriate if metastasis is confirmed. Staging laparoscopy and PET-CT are more invasive or expensive and unnecessary if the node aspirate is positive; they become relevant only if the aspirate is negative.`,
    },
    {
      id: 'q4',
      question: `At endoscopy a 55-year-old man has a 15 mm flat, slightly elevated lesion in the gastric antrum without ulceration. Biopsy shows well-differentiated adenocarcinoma, and EUS suggests it is confined to the mucosa. CT shows no nodes or metastases. What is the most appropriate treatment?`,
      options: [
        `Distal gastrectomy with D2 lymphadenectomy`,
        `Perioperative chemotherapy followed by distal gastrectomy`,
        `Proton pump inhibitor and repeat endoscopy in three months`,
        `Total gastrectomy with D1+ lymphadenectomy`,
        `Endoscopic submucosal dissection`,
      ],
      correctAnswer: 4,
      explanation: `This is a small, non-ulcerated, differentiated, intramucosal (cT1a) cancer with a very low risk of nodal metastasis, meeting criteria for endoscopic resection. ESD removes it en bloc with assessable margins and preserves the stomach. Gastrectomy (distal or total) is overtreatment unless histology after ESD shows non-curative features. Perioperative chemotherapy is reserved for T2 or deeper or node-positive disease. Acid suppression and observation would leave a cancer untreated.`,
    },
    {
      id: 'q5',
      question: `After endoscopic submucosal dissection of an early gastric cancer, the pathology report shows invasion 900 micrometres into the submucosa with lymphovascular invasion; margins are clear. What is the most appropriate management?`,
      options: [
        `Surveillance endoscopy at six and twelve months`,
        `Repeat endoscopic resection of the scar`,
        `Gastrectomy with lymphadenectomy`,
        `Adjuvant chemoradiotherapy without surgery`,
        `H. pylori eradication and annual endoscopy`,
      ],
      correctAnswer: 2,
      explanation: `Deep submucosal invasion and lymphovascular invasion are non-curative features after endoscopic resection because they carry a significant risk of lymph node metastasis that endoscopic treatment cannot address. The standard is gastrectomy with lymphadenectomy (D1+ is usually adequate for T1 disease). Surveillance alone or repeat endoscopic resection leaves nodal disease untreated. Chemoradiotherapy without surgery is not the standard approach. Eradication of H. pylori is advisable but is not the treatment for residual risk.`,
    },
    {
      id: 'q6',
      question: `A fit 52-year-old man has an adenocarcinoma of the gastric body. CT shows a 6 cm tumour with apparent serosal involvement and enlarged perigastric nodes but no distant metastases. Before starting neoadjuvant chemotherapy, which investigation is most appropriate?`,
      options: [
        `Staging laparoscopy with peritoneal washings`,
        `Repeat CT after one month`,
        `Endoscopic ultrasound to determine T stage`,
        `Barium meal to assess gastric distensibility`,
        `Serum CA 72-4 measurement`,
      ],
      correctAnswer: 0,
      explanation: `For a locally advanced (cT3–4, node-positive) tumour, CT frequently misses small peritoneal deposits, and positive peritoneal cytology changes the stage to M1. Staging laparoscopy with washings before neoadjuvant therapy prevents futile curative-intent treatment and guides the plan. EUS adds little once the tumour is clearly advanced on CT. A barium meal and tumour markers do not alter management, and repeating CT delays treatment without detecting peritoneal disease better.`,
    },
    {
      id: 'q7',
      question: `At staging laparoscopy for a cT3N1 gastric antral cancer, no peritoneal nodules are seen, but peritoneal washings contain adenocarcinoma cells. How is this patient staged?`,
      options: [
        `Stage IIA, because cytology does not alter TNM stage`,
        `Stage IIIA, as the cytology upgrades the T category`,
        `Stage IV, because positive cytology is M1`,
        `Stage IIIC, because cytology upgrades the N category`,
        `Unstageable until a peritoneal nodule is biopsied`,
      ],
      correctAnswer: 2,
      explanation: `In the AJCC/UICC eighth edition, positive peritoneal cytology is classified as distant metastasis (M1), so the stage is IV regardless of T and N. This is why washings are taken at staging laparoscopy. Cytology does not alter the T or N category, so the options assigning stage II or III are wrong. A visible nodule is not required for staging once cytology is positive. Such patients are not candidates for upfront curative gastrectomy.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old woman has a diffusely infiltrating (Borrmann type IV) adenocarcinoma involving the whole gastric body, with signet ring cells. Staging shows no metastases. After neoadjuvant chemotherapy, which operation is most appropriate?`,
      options: [
        `Distal gastrectomy with Billroth II reconstruction`,
        `Proximal gastrectomy with double-tract reconstruction`,
        `Pylorus-preserving gastrectomy`,
        `Gastrojejunostomy alone`,
        `Total gastrectomy with D2 lymphadenectomy and Roux-en-Y reconstruction`,
      ],
      correctAnswer: 4,
      explanation: `Diffuse linitis plastica spreads widely in the submucosa beyond the visible edge, so total gastrectomy is required to obtain clear margins, with D2 lymphadenectomy for advanced disease and Roux-en-Y oesophagojejunostomy reconstruction. Distal, proximal and pylorus-preserving gastrectomies are for localised tumours where an adequate margin can be achieved and would almost certainly leave a positive margin here. Gastrojejunostomy alone is palliative and inappropriate for a potentially curable tumour.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man is undergoing D2 total gastrectomy for a T3 cancer of the middle third of the lesser curvature. The spleen and its hilum appear normal and the tumour does not involve the greater curvature. What is the best management of the spleen?`,
      options: [
        `Splenectomy to clear station 10 nodes`,
        `Preserve the spleen`,
        `Splenectomy with distal pancreatectomy`,
        `Splenectomy if more than 15 nodes are palpable`,
        `Partial splenectomy of the upper pole`,
      ],
      correctAnswer: 1,
      explanation: `Routine splenectomy to clear station 10 does not improve survival in proximal and middle-third cancers that do not invade the greater curvature (JCOG 0110) and increases morbidity, such as pancreatic fistula, abscess and infection. The spleen should be preserved. Splenectomy with distal pancreatectomy was abandoned after the Dutch and MRC trials showed that it caused much of the excess D2 morbidity. Palpable node counts and partial splenectomy have no place in this decision.`,
    },
    {
      id: 'q10',
      question: `A surgical registrar is asked which nodal stations must be removed, in addition to the perigastric stations, to complete a standard D2 lymphadenectomy during a distal gastrectomy. What is the correct answer?`,
      options: [
        `8a and 9 only`,
        `10, 11d and 16`,
        `13, 14v and 16`,
        `8a, 9, 11p and 12a`,
        `8a, 9, 10, 11p, 11d and 12a`,
      ],
      correctAnswer: 3,
      explanation: `For a distal gastrectomy, D1 consists of stations 1, 3, 4sb, 4d, 5, 6 and 7, and D2 adds 8a, 9, 11p and 12a. Adding only 8a and 9 defines D1+. Stations 10 and 11d belong to total gastrectomy dissections, and station 10 is no longer part of the standard D2 total gastrectomy. Stations 13, 14v and 16 lie beyond a standard D2; para-aortic (16) involvement is classified as M1.`,
    },
    {
      id: 'q11',
      question: `Long-term results of which trial most strongly support spleen- and pancreas-preserving D2 lymphadenectomy as the Western standard, showing lower locoregional recurrence and gastric-cancer-related death compared with D1?`,
      options: [
        `MAGIC trial`,
        `JCOG 9501 trial`,
        `Dutch D1D2 trial at 15-year follow-up`,
        `INT-0116 (Macdonald) trial`,
        `REGATTA trial`,
      ],
      correctAnswer: 2,
      explanation: `The Dutch D1D2 trial initially showed higher morbidity and mortality with D2 dissection, largely from splenectomy and pancreatectomy, but at 15 years D2 reduced locoregional recurrence and gastric-cancer-related death. MAGIC tested perioperative chemotherapy, not nodal extent. JCOG 9501 compared D2 with D2 plus para-aortic dissection and found no benefit. INT-0116 tested postoperative chemoradiotherapy. REGATTA tested gastrectomy in metastatic disease.`,
    },
    {
      id: 'q12',
      question: `A 54-year-old fit man has a resectable cT3N1M0 adenocarcinoma of the antrum; staging laparoscopy is negative. Which treatment plan is most appropriate in line with current Western guidelines?`,
      options: [
        `Perioperative FLOT chemotherapy with distal gastrectomy and D2 lymphadenectomy`,
        `Distal gastrectomy with D1 lymphadenectomy followed by observation`,
        `Definitive chemoradiotherapy without surgery`,
        `Total gastrectomy with D2 plus para-aortic lymphadenectomy`,
        `Neoadjuvant radiotherapy alone followed by gastrectomy`,
      ],
      correctAnswer: 0,
      explanation: `For fit patients with resectable T2 or deeper or node-positive gastric cancer, perioperative FLOT (four cycles before and four after surgery) improved survival over ECF/ECX in FLOT4 and is the preferred Western standard, combined with gastrectomy and D2 lymphadenectomy. Surgery alone with a D1 dissection under-treats the disease. Definitive chemoradiotherapy is not standard for gastric adenocarcinoma. Para-aortic dissection gives no survival benefit, and a distal tumour does not need total gastrectomy. Radiotherapy alone is not an established neoadjuvant treatment.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old woman presented with a bleeding antral cancer and underwent upfront distal gastrectomy with D2 lymphadenectomy. Pathology is pT3N2M0, R0, with 32 nodes examined. She is recovering well. What is the most appropriate further treatment?`,
      options: [
        `No further treatment because the resection was R0`,
        `Postoperative chemoradiotherapy as in the INT-0116 trial`,
        `Trastuzumab monotherapy`,
        `Adjuvant chemotherapy such as capecitabine and oxaliplatin`,
        `Completion total gastrectomy`,
      ],
      correctAnswer: 3,
      explanation: `After upfront D2 gastrectomy for stage II–III disease, adjuvant chemotherapy improves survival: the CLASSIC trial showed benefit from capecitabine and oxaliplatin, and ACTS-GC from S-1. Observation would forgo this benefit. INT-0116 chemoradiotherapy was tested mostly after D0 or D1 surgery and is reserved now mainly for R1 resections or inadequate lymphadenectomy. Trastuzumab monotherapy has no role here, and completion gastrectomy is unnecessary after an R0 resection.`,
    },
    {
      id: 'q14',
      question: `A 59-year-old man with gastric cancer has three small liver metastases and a fungating, non-bleeding, non-obstructing antral tumour. HER2 is positive. He is fit. What is the most appropriate management?`,
      options: [
        `Distal gastrectomy followed by chemotherapy`,
        `Fluoropyrimidine and platinum chemotherapy with trastuzumab`,
        `Palliative gastrojejunostomy`,
        `Total gastrectomy with hepatic metastasectomy`,
        `Best supportive care only`,
      ],
      correctAnswer: 1,
      explanation: `This is metastatic, HER2-positive disease in a fit patient. The ToGA trial showed that adding trastuzumab to fluoropyrimidine and platinum chemotherapy improves overall survival. Gastrectomy added to chemotherapy did not improve survival in REGATTA, and debulking resection or combined gastric and liver resection is not standard outside selected trial settings. Gastrojejunostomy is for obstruction, which he does not have. Supportive care alone would deny a fit patient effective treatment.`,
    },
    {
      id: 'q15',
      question: `A 70-year-old woman with widespread peritoneal metastases from gastric cancer has persistent vomiting from antral obstruction. Her performance status is poor and her expected survival is a few weeks. A self-expanding metal stent is available. What is the most appropriate management?`,
      options: [
        `Open gastrojejunostomy`,
        `Palliative distal gastrectomy`,
        `Total parenteral nutrition at home`,
        `Laparoscopic gastrojejunostomy with feeding jejunostomy`,
        `Endoscopic duodenal stent placement`,
      ],
      correctAnswer: 4,
      explanation: `For malignant gastric outlet obstruction with short expected survival and poor performance status, an endoscopic self-expanding metal stent gives rapid relief of vomiting with a short hospital stay and less morbidity. The SUSTENT trial favoured gastrojejunostomy, open or laparoscopic, for patients expected to live longer, because its relief is more durable. Palliative gastrectomy carries high morbidity in this setting. Home parenteral nutrition does not relieve vomiting and is rarely appropriate in end-stage disease.`,
    },
    {
      id: 'q16',
      question: `On the fifth day after a Billroth II distal gastrectomy, a 61-year-old man develops sudden severe right upper quadrant pain, tachycardia of 124/min and fever. The drain contains bile-stained fluid. What is the most likely diagnosis?`,
      options: [
        `Acute cholecystitis`,
        `Afferent loop syndrome`,
        `Pancreatic fistula`,
        `Gastrojejunal anastomotic bleeding`,
        `Duodenal stump leak`,
      ],
      correctAnswer: 4,
      explanation: `Sudden right upper quadrant pain, sepsis and bile in the drain several days after a Billroth II or Roux-en-Y gastrectomy is the classic presentation of duodenal stump leak (blowout). Afferent loop obstruction can cause stump blowout but presents with distension and pain before the leak. Pancreatic fistula produces amylase-rich, not bile-stained, fluid. Bleeding presents with shock and blood. Acute cholecystitis would not explain bile in the drain.`,
    },
    {
      id: 'q17',
      question: `Six months after a Billroth II gastrectomy, a patient complains of crampy epigastric pain starting about 30 minutes after meals, relieved by sudden projectile vomiting of bile without food. What is the most likely diagnosis?`,
      options: [
        `Early dumping syndrome`,
        `Chronic afferent loop syndrome`,
        `Efferent loop obstruction`,
        `Bile reflux gastritis`,
        `Recurrent cancer at the anastomosis`,
      ],
      correctAnswer: 1,
      explanation: `Chronic afferent loop syndrome results from partial obstruction of the duodenal limb: bile and pancreatic secretions accumulate after a meal, causing pain that is relieved by forceful bilious vomiting without food. Efferent loop obstruction causes vomiting of food mixed with bile. Bile reflux gastritis causes constant burning pain with bilious vomiting that does not relieve the pain. Early dumping causes vasomotor symptoms and diarrhoea. Recurrence usually causes progressive dysphagia or obstruction.`,
    },
    {
      id: 'q18',
      question: `A 48-year-old woman who had a total gastrectomy three years ago complains of fatigue, paraesthesia in her feet and a sore tongue. Haemoglobin is 8.6 g/dL with an MCV of 112 fL. What is the most appropriate treatment?`,
      options: [
        `Intramuscular hydroxocobalamin for life`,
        `Oral ferrous sulphate`,
        `Oral folic acid alone`,
        `Blood transfusion and observation`,
        `Pancreatic enzyme replacement`,
      ],
      correctAnswer: 0,
      explanation: `Total gastrectomy removes all parietal cells and therefore intrinsic factor; liver stores of B12 are exhausted after a few years, producing macrocytic anaemia, glossitis and neuropathy. Treatment is parenteral hydroxocobalamin (loading then maintenance) for life, which should have been started at discharge. Iron is for microcytic anaemia. Folic acid alone may worsen the neurological damage of B12 deficiency. Transfusion does not correct the cause, and enzyme replacement treats steatorrhoea.`,
    },
    {
      id: 'q19',
      question: `During laparotomy for a potentially curable antral cancer, the surgeon finds several small white nodules on the omentum and the pelvic peritoneum, not seen on the CT scan. The tumour is not bleeding or obstructing. What is the most appropriate action?`,
      options: [
        `Proceed with distal gastrectomy and D2 lymphadenectomy`,
        `Proceed with total gastrectomy and omentectomy`,
        `Perform a gastrojejunostomy`,
        `Biopsy a nodule, avoid resection and close`,
        `Perform peritonectomy with hyperthermic intraperitoneal chemotherapy`,
      ],
      correctAnswer: 3,
      explanation: `Peritoneal metastases make the disease incurable; resection does not improve survival (REGATTA) and adds morbidity. The correct step is to biopsy a nodule to confirm metastasis and close, so that systemic therapy can begin. Gastrectomy, distal or total, is not indicated in the absence of bleeding or obstruction. A prophylactic gastrojejunostomy in a non-obstructed patient is not routinely recommended. Cytoreduction with HIPEC is investigational for gastric cancer and only in specialist trials.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old woman's mother died of diffuse gastric cancer at 38 and her maternal aunt had lobular breast cancer. Genetic testing confirms a pathogenic germline CDH1 variant. Endoscopy with multiple random biopsies is normal. What is the most appropriate recommendation?`,
      options: [
        `Reassure her, because endoscopy is normal`,
        `Annual endoscopy without further intervention, starting at age 40`,
        `Prophylactic total gastrectomy after counselling`,
        `Prophylactic distal gastrectomy`,
        `H. pylori eradication only`,
      ],
      correctAnswer: 2,
      explanation: `Carriers of pathogenic CDH1 variants have a high lifetime risk of hereditary diffuse gastric cancer, which arises throughout the stomach and is often invisible endoscopically; prophylactic specimens frequently contain microscopic signet ring foci despite normal endoscopy. International guidelines recommend prophylactic total gastrectomy, usually in early adulthood, after counselling. Distal gastrectomy leaves at-risk mucosa. Normal endoscopy does not exclude disease. Surveillance is for those who decline surgery and starting at 40 is too late. Eradication alone does not address the genetic risk.`,
    },
    {
      id: 'q21',
      question: `Twenty minutes after eating rice and a sweet drink, a patient who had a distal gastrectomy with Billroth II reconstruction develops palpitations, sweating, faintness, abdominal cramps and diarrhoea. What is the most appropriate first-line management?`,
      options: [
        `Revision to Roux-en-Y gastrojejunostomy`,
        `Subcutaneous octreotide before every meal`,
        `Oral glucose when symptoms occur`,
        `Small frequent meals low in simple sugars, with fluids taken separately from meals`,
        `Long-term proton pump inhibitor therapy`,
      ],
      correctAnswer: 3,
      explanation: `These symptoms within 30 minutes of a meal are early dumping, caused by rapid entry of hyperosmolar food into the jejunum with fluid shift and vasoactive hormone release. Dietary modification (small, frequent, dry meals low in simple carbohydrate, fluids between meals) controls most cases and many improve with time. Octreotide is reserved for refractory cases, and surgical revision is a last resort. Glucose is for the hypoglycaemia of late dumping. Acid suppression does not address the mechanism.`,
    },
    {
      id: 'q22',
      question: `On the sixth day after a total gastrectomy with Roux-en-Y oesophagojejunostomy, a 57-year-old man develops new atrial fibrillation, a temperature of 38.4 °C and a left pleural effusion. He is haemodynamically stable. What is the most appropriate next investigation?`,
      options: [
        `Echocardiography`,
        `Chest radiograph and blood cultures only`,
        `CT pulmonary angiogram only`,
        `Diagnostic pleural aspiration only`,
        `CT of the chest and abdomen with oral water-soluble contrast`,
      ],
      correctAnswer: 4,
      explanation: `New arrhythmia, fever and a left pleural effusion in the first week after total gastrectomy should be presumed to be an oesophagojejunal anastomotic leak. CT with oral water-soluble contrast confirms the leak and shows collections that may need drainage, directing management. Echocardiography, a CT pulmonary angiogram or pleural aspiration may address other possibilities but would miss or delay the diagnosis of the leak. A chest radiograph and cultures alone are insufficient to exclude it.`,
    },
    {
      id: 'q23',
      question: `A pathologist reports a distal gastrectomy specimen for a T3 cancer in which only 9 lymph nodes were examined, all negative. The surgeon did not label the nodal stations. What is the main concern with this report?`,
      options: [
        `The tumour should be restaged as T4a`,
        `The resection should be classified as R1`,
        `The N0 status may be inaccurate, and the patient may be under-staged and under-treated`,
        `The patient must have had a D2 lymphadenectomy`,
        `Fewer nodes indicate a better prognosis`,
      ],
      correctAnswer: 2,
      explanation: `At least 16 nodes (ideally 30 or more) should be examined for reliable N staging. With only 9 nodes, positive nodes may have been missed, so N0 is uncertain, leading to stage migration and possibly withholding adjuvant therapy. Low node counts say nothing about T stage or margin status, so the T4a and R1 options are wrong. A low count suggests a limited dissection or poor retrieval rather than D2. Separating and labelling stations improves node retrieval.`,
    },
    {
      id: 'q24',
      question: `A 64-year-old man has an adenocarcinoma whose epicentre lies 3 cm below the anatomical oesophagogastric junction, with tumour extending up to the junction but not into the oesophagus. Which classification and operation are most appropriate?`,
      options: [
        `Siewert type III, extended total gastrectomy with transhiatal distal oesophagectomy`,
        `Siewert type I, oesophagectomy`,
        `Siewert type II, distal gastrectomy`,
        `Siewert type I, proximal gastrectomy`,
        `Siewert type II, endoscopic resection`,
      ],
      correctAnswer: 0,
      explanation: `An epicentre 2–5 cm below the anatomical cardia defines a Siewert type III (subcardial) tumour, which is treated as gastric cancer with an extended total gastrectomy, transhiatal resection of the distal oesophagus and Roux-en-Y reconstruction. Type I tumours (1–5 cm above the junction) are distal oesophageal cancers treated by oesophagectomy. Type II tumours lie from 1 cm above to 2 cm below the junction. Distal gastrectomy cannot clear a junctional tumour, and endoscopic resection is only for early lesions.`,
    },
    {
      id: 'q25',
      question: `An 84-year-old woman with heart failure (ECOG performance status 3) has a resectable cT3N1 antral cancer causing intermittent but not complete obstruction. She lives with her family and wants to be able to eat. Which approach is most appropriate?`,
      options: [
        `Perioperative FLOT and distal gastrectomy with D2 lymphadenectomy`,
        `Multidisciplinary discussion with geriatric assessment, considering palliative options to maintain oral intake`,
        `Total gastrectomy with D2 lymphadenectomy`,
        `Observation without treatment or follow-up`,
        `Adjuvant chemotherapy without surgery`,
      ],
      correctAnswer: 1,
      explanation: `Advanced age alone is not a contraindication to surgery, but this patient has significant comorbidity and poor performance status, making FLOT and D2 gastrectomy hazardous. A multidisciplinary decision with geriatric assessment, focused on her wishes, may favour palliative measures (stent, gastrojejunostomy or limited resection) and supportive care. Total gastrectomy is excessive for a distal tumour. Observation without follow-up ignores her symptoms. Chemotherapy without surgery is not adjuvant, and it is poorly tolerated at this performance status.`,
    },
  ],
};

export default article;
