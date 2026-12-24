import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Gastric Surgery: From Peptic Ulcer Disease to Gastric Cancer",
  overview: `The stomach is a capacious, muscular reservoir that stores a meal, begins protein digestion with acid and pepsin, grinds and mixes food, and releases it into the duodenum at a rate the small bowel can handle. Its surgical diseases fall into two great families. The first is peptic ulcer disease and its complications: perforation, bleeding and gastric outlet obstruction. The second is neoplasia: adenocarcinoma, which is by far the commonest malignant tumour, together with gastrointestinal stromal tumours (GIST), lymphoma and neuroendocrine tumours. A third group of problems, the postgastrectomy syndromes, is created by the surgeon and must be understood by anyone who operates on the stomach.

Gastric surgery has changed more than almost any other area of general surgery in the last half century. In the 1970s elective operations for duodenal ulcer, vagotomy and drainage, highly selective vagotomy or partial gastrectomy, were among the commonest procedures in any general surgical unit. The discovery that Helicobacter pylori causes most peptic ulcers, together with H2-receptor antagonists and then proton pump inhibitors (PPIs), has made elective ulcer surgery rare. What remains for the surgeon are the emergencies: the perforated ulcer, the bleeding ulcer that endoscopy cannot control, and the scarred pylorus that will not open. These are still common, still lethal when managed late, and still examined heavily.

Gastric cancer has followed a different path. Its incidence is falling in most of the world, but it remains one of the leading causes of cancer death globally, and outcomes are dominated by stage at presentation. In East Asia, where screening endoscopy is widespread, many cancers are found early and cured by endoscopic resection or limited surgery. In most of sub-Saharan Africa, including Nigeria, patients usually present with weight loss, anaemia, a palpable mass or gastric outlet obstruction, when cure is often no longer possible. Modern curative treatment rests on accurate staging, radical gastrectomy with adequate (D2) lymphadenectomy, and perioperative chemotherapy, while palliation aims to restore swallowing or gastric emptying, control bleeding and relieve symptoms.

This lecture works through the surgical anatomy and physiology of the stomach, the pathogenesis and medical treatment of peptic ulcer disease, the emergency management of its complications, the classical acid-reducing operations and reconstructions, gastric cancer from aetiology to palliation, GIST and other tumours, the technical principles of gastrectomy, the long-term consequences of gastric surgery, and the realities of practising gastric surgery in a resource-limited setting such as ours. Throughout, the emphasis is on clinical reasoning: what to do first, what to measure, and how to choose between operations.`,
  learningObjectives: [
    "Describe the surgical anatomy of the stomach, including its blood supply, lymphatic drainage and vagal innervation, and relate them to the conduct of gastrectomy and vagotomy.",
    "Explain the pathogenesis of peptic ulcer disease, including the roles of Helicobacter pylori, NSAIDs and hypersecretory states, and prescribe appropriate eradication therapy.",
    "Assess and resuscitate a patient with a perforated peptic ulcer, use risk scores such as the Boey score, and perform or plan an omental patch repair.",
    "Manage an acute upper gastrointestinal bleed from a peptic ulcer using risk stratification (Glasgow-Blatchford, Rockall), the Forrest classification, endoscopic therapy, and appropriately timed radiological or surgical intervention.",
    "Recognise and correct the metabolic consequences of gastric outlet obstruction and plan definitive treatment after excluding malignancy.",
    "Classify, stage and plan the treatment of gastric adenocarcinoma, including endoscopic resection criteria, extent of gastrectomy and lymphadenectomy, and perioperative chemotherapy.",
    "Describe the diagnosis, risk stratification and treatment of gastric GIST, including the place of imatinib.",
    "Recognise, investigate and treat the postgastrectomy syndromes and long-term nutritional consequences of gastric surgery.",
    "Adapt the principles of gastric surgery to resource-limited practice in Nigeria and similar settings."
  ],
  sections: [
    {
      title: "Surgical Anatomy and Physiology of the Stomach",
      content: `The stomach lies in the left upper quadrant and epigastrium, between the gastro-oesophageal junction (GOJ) at about the level of the eleventh thoracic vertebra and the pylorus, which lies just to the right of the midline at the transpyloric plane. It is described in parts: the cardia around the GOJ; the fundus, which bulges above the level of the GOJ under the left hemidiaphragm; the body, the largest part; the antrum, which begins roughly at the incisura angularis on the lesser curve; and the pylorus, a thickened ring of circular muscle. The lesser curve is short and faces up and to the right; the greater curve is long and faces down and to the left.

The stomach wall has four layers: mucosa, submucosa, muscularis propria and serosa. The muscularis propria has three coats, an inner oblique, a middle circular and an outer longitudinal layer. The submucosa is the strongest layer and is the one that must be included in every anatomical suture of the stomach or duodenum. The mucosa of the fundus and body contains the oxyntic glands (parietal and chief cells); the antrum contains the G cells that secrete gastrin.

| Relation | Structures |
|---|---|
| Anterior | Left lobe of liver, anterior abdominal wall, diaphragm |
| Posterior (stomach bed) | Lesser sac, pancreas, left kidney and adrenal, splenic artery, transverse mesocolon, spleen |
| Lesser curve | Lesser omentum (hepatogastric ligament), left and right gastric vessels |
| Greater curve | Greater omentum, gastroepiploic vessels, gastrosplenic ligament with short gastric vessels |

The posterior relations explain two clinical facts: a posterior gastric ulcer can penetrate the pancreas and cause back pain or hyperamylasaemia, and a posterior duodenal ulcer can erode the gastroduodenal artery and bleed torrentially.`,
      subsections: [
        {
          title: "Arterial supply and venous drainage",
          content: `The stomach has a rich, anastomotic blood supply, all ultimately from the coeliac trunk. This is why the stomach tolerates extensive devascularisation and why a gastric remnant usually survives on a single arcade.

| Artery | Origin | Territory |
|---|---|---|
| Left gastric | Coeliac trunk | Upper lesser curve, gives oesophageal branches |
| Right gastric | Common or proper hepatic artery | Lower lesser curve |
| Right gastroepiploic | Gastroduodenal artery | Lower greater curve |
| Left gastroepiploic | Splenic artery | Upper greater curve |
| Short gastric arteries | Splenic artery | Fundus |
| Posterior gastric (inconstant) | Splenic artery | Posterior fundus and body |

The gastroduodenal artery runs behind the first part of the duodenum. It is the vessel most often responsible for life-threatening bleeding from a posterior duodenal ulcer, and it must be controlled at three points (superior, inferior and a U-stitch for the transverse pancreatic branch) during operative haemostasis.

Venous drainage follows the arteries into the portal system. The left gastric (coronary) vein drains into the portal or splenic vein and communicates with oesophageal veins, so it becomes a portosystemic collateral in portal hypertension. In a patient with cirrhosis, gastric surgery is therefore hazardous.`
        },
        {
          title: "Lymphatic drainage and lymph node stations",
          content: `Lymph from the stomach follows the arteries to nodes along the lesser and greater curves, then to nodes around the left gastric, common hepatic, splenic and coeliac arteries, and finally to para-aortic nodes. The Japanese Gastric Cancer Association (JGCA) has numbered these into stations, which form the language of lymphadenectomy.

| Stations | Location | Usual tier |
|---|---|---|
| 1–6 | Perigastric: right and left cardia, lesser curve, greater curve, suprapyloric, infrapyloric | D1 |
| 7 | Along the left gastric artery | D1 (included in modern D1) |
| 8a, 9, 11p, 12a | Common hepatic, coeliac, proximal splenic, hepatoduodenal ligament | D2 |
| 11d | Distal splenic artery | D2 for total gastrectomy |
| 10 | Splenic hilum | No longer routine in D2 (JGCA 5th edition onward); selected proximal greater-curve tumours |
| 16 | Para-aortic | Beyond D2, regarded as distant (M1) disease |

A D1 dissection removes the perigastric nodes with station 7; a D2 dissection adds the nodes along the named branches of the coeliac axis. The exact stations differ for total and distal gastrectomy, and the JGCA guidelines specify them.`
        },
        {
          title: "Vagal innervation",
          content: `The anterior (left) vagal trunk lies on the front of the abdominal oesophagus and the posterior (right) trunk lies behind it, often a little to the right. The anterior trunk gives a hepatic branch, which also supplies the pylorus, and continues as the anterior nerve of Latarjet along the lesser curve. The posterior trunk gives a coeliac branch and continues as the posterior nerve of Latarjet. Each nerve of Latarjet ends in a spray of branches to the antrum and pylorus, the so-called crow's foot, which controls antral grinding and pyloric relaxation.

The so-called criminal nerve of Grassi is a branch of the posterior vagus that runs to the fundus. If it is missed during vagotomy it leaves acid-secreting fundus innervated and is blamed for recurrent ulceration. Division of both vagal trunks (truncal vagotomy) abolishes the cephalic phase of acid secretion but also paralyses antral motility and pyloric relaxation, so a drainage procedure is required. Highly selective vagotomy divides only the branches to the parietal cell mass and preserves the crow's foot, so no drainage is needed.`
        },
        {
          title: "Physiology relevant to gastric surgery",
          content: `An understanding of acid secretion and gastric emptying explains both the logic of ulcer treatment and the problems that follow gastric operations.

The parietal cell secretes hydrochloric acid through the hydrogen–potassium ATPase (the proton pump) on its canalicular membrane. Three stimuli act on it: acetylcholine from vagal fibres (muscarinic M3 receptors), gastrin from antral G cells (acting directly and, more importantly, by releasing histamine from enterochromaffin-like cells), and histamine acting on H2 receptors. Somatostatin from antral D cells inhibits gastrin release and is itself released when antral pH falls, providing negative feedback. The parietal cell also secretes intrinsic factor, which is essential for vitamin B12 absorption in the terminal ileum. Chief cells secrete pepsinogen, which acid converts to pepsin.

Acid secretion occurs in three phases:
- **Cephalic phase**: sight, smell and thought of food act through the vagus; abolished by vagotomy.
- **Gastric phase**: distension and peptides in the antrum release gastrin; the largest phase, reduced by antrectomy.
- **Intestinal phase**: a small stimulatory component, with inhibition through secretin, cholecystokinin and other enterogastrones once acid and fat enter the duodenum.

The mucosa defends itself with a mucus–bicarbonate layer, tight junctions, rapid epithelial restitution and a good mucosal blood flow. Prostaglandins (made by cyclo-oxygenase-1) support all of these, which is why NSAIDs, by blocking cyclo-oxygenase, predispose to ulceration irrespective of whether they are swallowed or given parenterally.

Gastric emptying depends on receptive relaxation of the fundus (vagally mediated), antral peristalsis that grinds solids to particles of about 1–2 mm, and controlled pyloric opening. Liquids empty rapidly and solids more slowly. Removal of the pylorus or vagal denervation of the stomach accelerates the emptying of liquids and hyperosmolar loads, which is the basis of dumping, while vagotomy without drainage, or a Roux limb, can delay the emptying of solids.`
        }
      ]
    },
    {
      title: "Peptic Ulcer Disease: Aetiology and Pathology",
      content: `A peptic ulcer is a break in the gastric or duodenal mucosa that extends through the muscularis mucosae into the submucosa or deeper, in an area exposed to acid and pepsin. An erosion, by contrast, does not breach the muscularis mucosae and heals without scarring. Peptic ulcers occur in the stomach, the first part of the duodenum, the lower oesophagus, a gastroenterostomy stoma, and a Meckel diverticulum containing ectopic gastric mucosa.

The underlying principle is an imbalance between aggressive factors (acid, pepsin, bile) and mucosal defence. Acid is necessary, the old dictum being "no acid, no ulcer", but in most patients it is not sufficient; Helicobacter pylori or NSAIDs tip the balance.`,
      subsections: [
        {
          title: "Helicobacter pylori",
          content: `H. pylori is a spiral, flagellated, urease-producing Gram-negative organism that lives beneath the mucus layer of the gastric epithelium. Urease splits urea into ammonia and carbon dioxide, buffering the acid around the organism; this is the basis of the urea breath test and the rapid urease (CLO) test. Infection is usually acquired in childhood, by faecal–oral or oral–oral spread, and persists for life unless treated.

The pattern of gastritis determines the clinical outcome:
- **Antral-predominant gastritis** reduces somatostatin, increases gastrin and acid output, and leads to duodenal ulcer.
- **Corpus-predominant (pangastritis)** with atrophy reduces acid output and leads to gastric ulcer, intestinal metaplasia and gastric adenocarcinoma.
- **Chronic lymphoid stimulation** leads to mucosa-associated lymphoid tissue (MALT) lymphoma.

Strains carrying the cagA and vacA virulence factors are associated with greater inflammation and higher cancer risk. Seroprevalence of H. pylori in Nigerian adults is high in published series, and most adults in many parts of Africa are infected. Despite this, gastric cancer incidence in sub-Saharan Africa is relatively low, a discrepancy known as the African enigma; it is probably explained by differences in bacterial strains, host genetics, diet, co-infection and under-ascertainment, and should not reassure a clinician faced with an individual patient with alarm features.`
        },
        {
          title: "NSAIDs, aspirin and other causes",
          content: `NSAIDs and aspirin are the second major cause of peptic ulcer and the commonest cause in H. pylori-negative patients. Risk is increased by age over 65 years, a previous ulcer or ulcer bleed, high doses, combination with corticosteroids, anticoagulants or selective serotonin reuptake inhibitors, and serious comorbidity. NSAID ulcers are often painless and present with a complication. In Nigeria, over-the-counter analgesic use, including unregulated combination preparations, is common, and a careful drug history is essential.

Less common causes include:
- **Zollinger–Ellison syndrome**: a gastrin-secreting neuroendocrine tumour (gastrinoma), usually in the duodenum or pancreas within the gastrinoma triangle, causing multiple, recurrent or unusually sited ulcers, often with diarrhoea. About a quarter of cases occur as part of multiple endocrine neoplasia type 1 (MEN1). A markedly raised fasting gastrin with a gastric pH below 2 is strongly suggestive; the secretin test helps when results are equivocal.
- **Stress ulceration** in critically ill patients with shock, burns (Curling ulcer), head injury (Cushing ulcer), sepsis or prolonged ventilation.
- **Smoking**, which impairs healing and increases recurrence.
- **Others**: Crohn disease, cytomegalovirus, ischaemia, hyperparathyroidism and malignancy (always remember that a gastric ulcer may be a cancer).`
        },
        {
          title: "Classification of gastric ulcers",
          content: `The modified Johnson classification of gastric ulcers is still asked in examinations, because it links site to acid secretion and therefore to the choice of operation in the pre-PPI era.

| Type | Site | Acid secretion | Classical operation |
|---|---|---|---|
| I | Lesser curve body, near the incisura | Normal or low | Distal gastrectomy including the ulcer, Billroth I |
| II | Gastric body ulcer with a duodenal ulcer | High | Distal gastrectomy with or without vagotomy |
| III | Prepyloric | High | Distal gastrectomy with vagotomy |
| IV | High on the lesser curve, near the GOJ | Normal or low | Resection of the ulcer (Pauchet or Csendes procedures) |
| V | Anywhere, related to NSAIDs | Variable | Medical treatment, stop NSAID |

Duodenal ulcers are almost always in the first part (the cap or bulb), anterior or posterior. Anterior ulcers tend to perforate; posterior ulcers tend to bleed (gastroduodenal artery) or penetrate the pancreas. Kissing ulcers on both walls can do both. Ulcers beyond the first part of the duodenum should raise suspicion of Zollinger–Ellison syndrome.`
        }
      ]
    },
    {
      title: "Diagnosis and Medical Treatment of Peptic Ulcer",
      content: `Typical dyspepsia is epigastric pain, often burning, which may be related to meals. Classically duodenal ulcer pain occurs when the stomach is empty and at night and is relieved by food or antacids, whereas gastric ulcer pain is brought on by food; in practice these patterns are unreliable. Many ulcers, especially NSAID ulcers in the elderly, are silent until they bleed or perforate.

Alarm features that mandate early endoscopy include:
- Unintentional weight loss
- Progressive dysphagia or persistent vomiting
- Evidence of gastrointestinal bleeding or iron deficiency anaemia
- An epigastric mass or abnormal imaging
- New dyspepsia in an older patient (thresholds of 55–60 years are used in different guidelines; in African populations, where cancer may present younger, many clinicians use a lower threshold)
- A family history of gastric cancer

For a young patient without alarm features, a test-and-treat strategy for H. pylori is acceptable. Endoscopy is the definitive investigation: it shows the ulcer, allows biopsy and rapid urease testing, and identifies stigmata of bleeding. Every gastric ulcer must be biopsied (several biopsies from the rim and base) and re-endoscoped after treatment to confirm healing, because some gastric cancers ulcerate and partially heal on acid suppression. Duodenal ulcers are rarely malignant and do not routinely need biopsy or repeat endoscopy.`,
      subsections: [
        {
          title: "Tests for Helicobacter pylori",
          content: `| Test | Type | Comments |
|---|---|---|
| Urea breath test | Non-invasive, active infection | Highly accurate; stop PPIs 2 weeks and antibiotics 4 weeks before |
| Stool antigen (monoclonal) | Non-invasive, active infection | Accurate, cheap, suitable for test of cure |
| Serology | Non-invasive, exposure | Cannot distinguish past from present infection; not for test of cure |
| Rapid urease (CLO) test | Endoscopic biopsy | Quick; false negatives with recent PPI, antibiotics or bleeding |
| Histology and culture | Endoscopic biopsy | Histology shows gastritis pattern; culture gives antibiotic sensitivity |

Because seroprevalence is so high in our population, a positive serology test in a Nigerian adult carries little diagnostic weight. Tests of active infection (breath test, stool antigen or biopsy) are preferred where available.`
        },
        {
          title: "Eradication therapy and acid suppression",
          content: `Eradication heals ulcers and almost abolishes recurrence in H. pylori-positive patients. The Maastricht VI/Florence consensus recommends that regimens be chosen according to local antibiotic resistance, and that treatment last 14 days.

| Regimen | Components (adult doses, oral) | When to use |
|---|---|---|
| Clarithromycin triple therapy | Standard-dose PPI twice daily (for example omeprazole 20 mg), clarithromycin 500 mg twice daily, amoxicillin 1 g twice daily, for 14 days | Only where clarithromycin resistance is known to be low |
| Bismuth quadruple therapy | PPI twice daily, bismuth salt, tetracycline 500 mg four times daily, metronidazole 400–500 mg three or four times daily, for 14 days | First line where clarithromycin resistance is high or unknown |
| Non-bismuth quadruple (concomitant) | PPI, amoxicillin, clarithromycin and metronidazole together, for 14 days | Alternative where bismuth is unavailable |
| Levofloxacin-containing therapy | PPI, amoxicillin, levofloxacin | Second line after failure, guided by resistance data |

Nigerian studies have reported high rates of resistance to metronidazole and, increasingly, to clarithromycin, so single courses of cheap triple therapy frequently fail. Penicillin allergy, adherence and cost must be discussed with the patient. Eradication should be confirmed with a breath test or stool antigen test at least 4 weeks after finishing treatment and at least 2 weeks off PPIs.

Acid suppression with a PPI heals most duodenal ulcers within 4 weeks and gastric ulcers within 8 weeks. Patients who must continue NSAIDs or aspirin should receive long-term PPI co-therapy, and the need for the NSAID should be questioned. A COX-2 selective drug plus a PPI carries the lowest gastrointestinal risk where an anti-inflammatory is essential, balanced against cardiovascular risk.`
        }
      ]
    },
    {
      title: "Perforated Peptic Ulcer",
      content: `Perforation is the commonest indication for emergency ulcer surgery in many African centres and carries a substantial mortality, much of it related to delay. Anterior duodenal ulcers account for most perforations; prepyloric and gastric perforations are less common and must be regarded as possibly malignant.

The classical presentation is the sudden onset of severe epigastric pain that rapidly becomes generalised, often with shoulder-tip pain from diaphragmatic irritation. The patient lies still; the abdomen is rigid (board-like) with generalised tenderness, absent bowel sounds and loss of liver dullness. Early on, the chemical peritonitis may produce relatively stable vital signs; after 6–12 hours bacterial peritonitis, fluid sequestration and sepsis supervene, with tachycardia, fever, hypotension and oliguria. Elderly patients, those on steroids and the immunosuppressed may show little peritonism.

In Nigeria, perforated peptic ulcer is seen most often in young and middle-aged men, frequently with a history of analgesic use, alcohol or smoking, and many patients reach hospital more than 24 hours after perforation. The principal local differential diagnosis of a perforated hollow viscus in the young adult is typhoid ileal perforation, which typically follows a febrile illness of one to two weeks.`,
      subsections: [
        {
          title: "Investigation and risk assessment",
          content: `An erect chest radiograph showing free gas under the diaphragm confirms a perforated viscus in most cases, but it is absent in a significant minority (figures of 10–25% are commonly quoted), so a normal film does not exclude perforation. If the patient cannot sit up, a left lateral decubitus abdominal film shows gas over the liver. CT of the abdomen is the most sensitive test, shows small volumes of free gas and fluid, often localises the site, and excludes alternative diagnoses such as acute pancreatitis; it should be used whenever the diagnosis is uncertain and it is available without dangerous delay. A raised serum amylase can occur with perforation, but very high levels point towards pancreatitis.

Baseline investigations include full blood count, urea, electrolytes and creatinine, blood glucose, blood group and crossmatch, arterial blood gases and lactate where available, and HIV and hepatitis screening according to local policy.

The **Boey score** is a simple prognostic tool, with one point for each of:
- Major medical illness (significant cardiopulmonary disease, uncontrolled diabetes, cirrhosis and similar)
- Preoperative shock (systolic blood pressure below 100 mmHg)
- Duration of perforation longer than 24 hours

Mortality and morbidity rise steeply with each point. The PULP score and the ASA grade are alternatives. These scores inform counselling, the choice of operation and the level of postoperative care.`
        },
        {
          title: "Resuscitation and the decision to operate",
          content: `Management begins with resuscitation, which should run in parallel with diagnosis and must not delay operation by more than a few hours:
1. Oxygen, two large-bore cannulae, and crystalloid resuscitation guided by pulse, blood pressure, capillary refill and urine output.
2. Urinary catheter with hourly urine output, and nasogastric tube on free drainage.
3. Analgesia, usually intravenous opioid titrated to effect (analgesia does not mask the signs enough to justify withholding it).
4. Intravenous PPI (for example omeprazole or pantoprazole 40 mg twice daily).
5. Broad-spectrum intravenous antibiotics covering Gram-negative organisms and anaerobes, with antifungal cover considered in gastric perforation, prolonged contamination or immunosuppression.
6. Correction of electrolytes and early senior and anaesthetic review.

Non-operative management (the Taylor method: nasogastric suction, antibiotics, PPI and close observation) is reasonable only in a carefully selected stable patient with a sealed perforation shown by water-soluble contrast study, without generalised peritonitis, ideally under 70 years, in a unit that can operate immediately if the patient deteriorates. It is not a strategy for the patient who presents late with established peritonitis.`
        },
        {
          title: "Operative repair",
          content: `The standard operation for a perforated duodenal ulcer is simple closure with an omental patch, followed by H. pylori eradication. Definitive acid-reducing surgery at the emergency operation is now rarely indicated.

Steps of an open repair through an upper midline incision:
1. Aspirate peritoneal fluid and send it for microscopy, culture and sensitivity.
2. Identify the perforation, usually on the anterior surface of the duodenal cap just distal to the pyloric vein of Mayo.
3. Place three or four interrupted absorbable sutures across the perforation, taking healthy tissue well away from the friable edges.
4. Lay a pedicle of well-vascularised omentum over the perforation and tie the sutures gently over it so that the omentum plugs and seals the hole without strangulating it (the Graham patch). Some surgeons first close the perforation primarily and then cover it with omentum (a modified Graham repair). The eponyms Graham and Cellan-Jones are used inconsistently in textbooks, so describe what you do rather than rely on the name.
5. Perform thorough peritoneal lavage with several litres of warm saline, including the subphrenic, subhepatic and pelvic spaces.
6. Close the abdomen; leave drains according to local practice and degree of contamination.

Laparoscopic repair is equivalent in experienced hands and offers less pain and fewer wound infections, but it is avoided in shocked patients and is limited by equipment availability in many Nigerian hospitals.

Perforated gastric ulcers should be biopsied or excised (wedge excision) because of the risk of malignancy. Very large duodenal perforations (often taken as larger than 2–3 cm), which cannot be patched safely, may need a partial gastrectomy with closure of the duodenal stump, a jejunal serosal patch, or pyloric exclusion with gastrojejunostomy. A perforated malignant ulcer in an unstable patient is best patched, with oncological resection deferred until the patient is staged and fit.

After surgery, continue PPI, start eradication therapy when oral intake resumes (or test and treat), stop NSAIDs, and arrange follow-up. Complications include leak from the repair, intra-abdominal and subphrenic abscess, wound infection and dehiscence, pneumonia, and multiorgan failure from sepsis.`
        }
      ]
    },
    {
      title: "Bleeding Peptic Ulcer",
      content: `Peptic ulcer is the commonest cause of acute non-variceal upper gastrointestinal bleeding. Patients present with haematemesis (fresh blood or coffee-ground vomit), melaena, or, with brisk bleeding, haematochezia with haemodynamic instability. The history should cover NSAIDs, aspirin, anticoagulants and antiplatelet drugs, alcohol and liver disease (to consider varices), previous ulcer or surgery, and comorbidity. In our setting, ask specifically about herbal and over-the-counter analgesic preparations.`,
      subsections: [
        {
          title: "Resuscitation and risk stratification",
          content: `Resuscitate first: airway protection in the vomiting or obtunded patient, large-bore access, crystalloid, and blood transfusion. A restrictive transfusion strategy (transfuse when haemoglobin falls below 7 g/dL, aiming for 7–9 g/dL) improved survival compared with a liberal strategy in the trial by Villanueva and colleagues; a higher threshold of about 8 g/dL is used in patients with cardiovascular disease, and the massively bleeding patient is transfused on clinical grounds, not by numbers. Correct coagulopathy and discuss reversal of anticoagulants with the relevant team. Tranexamic acid is not recommended routinely, since the HALT-IT trial showed no reduction in death and an increase in venous thrombotic events.

| Score | Timing | Components | Use |
|---|---|---|---|
| Glasgow-Blatchford | Before endoscopy | Urea, haemoglobin, systolic pressure, pulse, melaena, syncope, hepatic disease, cardiac failure | Identifies very low-risk patients suitable for outpatient care (ESGE uses a score of 0–1; NICE uses 0) |
| Pre-endoscopy (clinical) Rockall | Before endoscopy | Age, shock, comorbidity | Estimates mortality |
| Complete Rockall | After endoscopy | Adds diagnosis and stigmata of recent haemorrhage | Estimates rebleeding and mortality |

Endoscopy should be performed within 24 hours of presentation for most patients, and urgently (after resuscitation) in those who remain unstable. A pre-endoscopy intravenous erythromycin dose improves views in selected patients. A high-dose PPI before endoscopy may downstage the lesion but does not replace endoscopic therapy.`
        },
        {
          title: "The Forrest classification and endoscopic therapy",
          content: `| Forrest class | Endoscopic finding | Risk of rebleeding without therapy | Action |
|---|---|---|---|
| Ia | Spurting arterial bleeding | Very high | Endoscopic therapy |
| Ib | Oozing bleeding | High | Endoscopic therapy |
| IIa | Non-bleeding visible vessel | High | Endoscopic therapy |
| IIb | Adherent clot | Intermediate | Consider clot removal and treat the underlying lesion |
| IIc | Flat pigmented spot | Low | PPI, no endoscopic therapy |
| III | Clean base | Very low | PPI, early feeding and discharge |

Endoscopic haemostasis uses combination therapy: adrenaline injection (dilute 1 in 10,000) should never be used alone but combined with a second modality, either thermal coagulation (heater probe or bipolar) or mechanical clips. Over-the-scope clips and haemostatic powders are newer options for refractory bleeding.

After successful endoscopic haemostasis of a high-risk lesion, give a high-dose PPI for 72 hours. The classical regimen is an 80 mg intravenous bolus of omeprazole or esomeprazole followed by an infusion of 8 mg per hour; the American College of Gastroenterology guideline accepts high-dose intermittent dosing as an alternative. Then continue oral PPI twice daily for about two weeks and once daily thereafter until healing and eradication are confirmed. Test for H. pylori in every patient; tests taken during acute bleeding may be falsely negative, so repeat negative tests later.`
        },
        {
          title: "Rebleeding, embolisation and surgery",
          content: `Rebleeding after initial endoscopic control should usually be treated with a second endoscopic attempt; a randomised trial from Hong Kong (Lau and colleagues) showed that repeat endoscopy controlled most rebleeds with fewer complications than immediate surgery.

Indications for intervention beyond endoscopy include:
- Exsanguinating haemorrhage that endoscopy cannot control
- Failure of two endoscopic attempts
- Rebleeding with shock after endoscopic therapy in a patient unlikely to tolerate a further bleed

Transcatheter arterial embolisation (TAE) of the gastroduodenal or left gastric artery is the preferred next step where interventional radiology is available, especially in elderly, high-risk patients. Few Nigerian centres offer emergency embolisation, so surgery remains the main salvage option for most of our patients.

Operation for a bleeding duodenal ulcer:
1. Upper midline incision; Kocherise the duodenum.
2. Longitudinal duodenotomy (or pyloroduodenotomy) across the pylorus over the bleeding point.
3. Control the bleeding with finger pressure, then under-run the gastroduodenal artery with non-absorbable sutures placed above and below the ulcer, plus a U-stitch to catch the transverse pancreatic branch (three-point ligation), avoiding the common bile duct.
4. Close the duodenotomy transversely as a Heineke–Mikulicz pyloroplasty to avoid narrowing.
5. Postoperative high-dose PPI and H. pylori eradication.

For a bleeding gastric ulcer, the options are under-running with biopsy, wedge excision of the ulcer, or partial gastrectomy for a large ulcer or suspected cancer. Vagotomy is now rarely added.`
        },
        {
          title: "Differential diagnosis of upper GI bleeding",
          content: `Not every upper gastrointestinal bleed is an ulcer, and the cause changes management.

| Cause | Clues | Key management point |
|---|---|---|
| Peptic ulcer | NSAIDs, dyspepsia, H. pylori | Endoscopic combination therapy, PPI, eradication |
| Oesophageal or gastric varices | Chronic liver disease, schistosomiasis, splenomegaly, ascites | Terlipressin or octreotide, antibiotics, band ligation; balloon tamponade as a bridge |
| Mallory–Weiss tear | Bleeding after repeated retching or vomiting, often alcohol | Usually stops spontaneously; endoscopic therapy if active |
| Dieulafoy lesion | Large-calibre submucosal artery, usually high on the lesser curve, with a tiny mucosal defect; massive recurrent bleeding | Easily missed; endoscopic clips or band ligation, mark with a tattoo; wedge excision if endoscopy fails |
| Erosive gastritis and stress ulceration | Critical illness, burns, alcohol, NSAIDs | PPI; correct the underlying illness |
| Gastric cancer or GIST | Weight loss, anaemia, mass, ulcer with rolled edges | Biopsy and stage; haemostasis then planned resection |
| Portal hypertensive gastropathy and vascular ectasia | Cirrhosis; watermelon stomach in the elderly | Treat portal pressure; argon plasma coagulation |

In Nigeria, portal hypertension from chronic hepatitis B or C and from hepatosplenic schistosomiasis is an important cause of haematemesis, so the history and examination must look for liver disease and splenomegaly before an ulcer is assumed. Stress ulcer prophylaxis with a PPI or H2-receptor antagonist is reserved for critically ill patients at genuine risk, such as those on prolonged mechanical ventilation or with coagulopathy, and is not given to every inpatient.`
        }
      ]
    },
    {
      title: "Gastric Outlet Obstruction",
      content: `Gastric outlet obstruction (GOO) results from mechanical obstruction at the pylorus or first part of the duodenum. Historically chronic duodenal or pyloric ulceration with fibrosis was the main cause; with effective ulcer treatment, malignancy (gastric antral cancer and pancreatic head cancer) is now the commonest cause in many series, so every adult with GOO must be assumed to have cancer until proved otherwise. Other causes include adult hypertrophic pyloric stenosis, caustic ingestion with antral stricture, gastric polyps prolapsing into the pylorus, gastric bezoars, and annular pancreas. In infants, the cause is usually infantile hypertrophic pyloric stenosis, covered elsewhere in the library.

Patients describe effortless projectile vomiting of large volumes of stale, undigested food without bile, often eaten a day or more earlier, with early satiety, weight loss and dehydration. On examination there may be visible gastric peristalsis passing from left to right and a succussion splash more than four hours after the last meal or drink.`,
      subsections: [
        {
          title: "Metabolic consequences and their correction",
          content: `Persistent vomiting of gastric juice produces a **hypochloraemic, hypokalaemic metabolic alkalosis**, a classic examination topic. The sequence is:
1. Loss of hydrogen and chloride ions in vomitus causes alkalosis and hypochloraemia.
2. Volume depletion stimulates aldosterone, and the kidney conserves sodium in exchange for potassium and hydrogen ions.
3. Initially the urine is alkaline as bicarbonate is excreted; as volume and chloride depletion worsen, the kidney retains sodium at all costs, exchanging hydrogen ions and producing a **paradoxical aciduria** despite systemic alkalosis.
4. Total body potassium falls, and hypokalaemia worsens the alkalosis.

The alkalosis can reduce ionised calcium and cause tetany. Correction requires 0.9% sodium chloride with generous potassium supplementation (added to infusions at a safe rate, with monitoring), guided by serum electrolytes and urine output. Chloride replacement is the key: once chloride and volume are restored, the kidney excretes the excess bicarbonate. Surgery should not be undertaken until the metabolic state is corrected.

Large-bore nasogastric decompression, with lavage of retained food through a wide tube, allows the stomach to regain tone and facilitates endoscopy. Nutritional status is often poor, and preoperative feeding (nasojejunal or parenteral) may be needed.`
        },
        {
          title: "Investigation and definitive management",
          content: `Endoscopy after gastric lavage, with multiple biopsies, is the key investigation. CT of the abdomen shows the distended stomach, the site of obstruction and any mass, nodes or metastases. A water-soluble contrast meal may help define anatomy where endoscopy is unavailable.

For benign ulcer-related stenosis:
- Treat H. pylori and give PPIs, since oedema may resolve.
- Endoscopic balloon dilatation, often repeated, succeeds in a proportion of patients, especially with short strictures.
- Surgery for failure: options include gastrojejunostomy (with or without truncal vagotomy), antrectomy with vagotomy and Billroth reconstruction, or pyloroplasty where the duodenum is pliable. Laparoscopic gastrojejunostomy is increasingly used.

For malignant obstruction the choice depends on stage. Resectable antral cancer is treated by distal gastrectomy. For unresectable disease, options are surgical gastrojejunostomy (preferred when life expectancy is longer than a few months), endoscopic self-expanding metallic stenting (quicker recovery but more frequent re-obstruction), or EUS-guided gastroenterostomy in specialist centres.`
        },
        {
          title: "Gastric volvulus and bezoars",
          content: `**Gastric volvulus** is an abnormal rotation of the stomach of more than 180 degrees, causing closed-loop obstruction that can strangulate.
- **Organoaxial** volvulus rotates around the long axis joining the GOJ and pylorus; it is the commoner type in adults and is often associated with a para-oesophageal hernia or diaphragmatic defect.
- **Mesenteroaxial** volvulus rotates around an axis at right angles to the curvatures; it is more common in children and is often intermittent.
- **Borchardt triad** of acute volvulus is severe epigastric pain with distension, unproductive retching, and inability to pass a nasogastric tube.
- Diagnosis is by erect chest and abdominal radiographs (a large gas-filled viscus in the chest or upper abdomen) or contrast CT.
- Acute volvulus is a surgical emergency: decompress if a tube will pass, resuscitate, then reduce the stomach, resect any necrotic portion, repair the hiatal or diaphragmatic defect, and fix the stomach by gastropexy or gastrostomy. Endoscopic reduction is an option in frail patients without ischaemia.

**Bezoars** are concretions of indigestible material: phytobezoars (vegetable fibre, more common after vagotomy or gastrectomy and in diabetic gastroparesis) and trichobezoars (hair, usually in young women with trichotillomania, sometimes extending into the small bowel as the Rapunzel syndrome). Small phytobezoars may dissolve with enzymatic or cola lavage or be fragmented endoscopically; large trichobezoars need gastrotomy.`
        }
      ]
    },
    {
      title: "Acid-Reducing Operations and Reconstructions",
      content: `Although elective ulcer surgery is now uncommon, the classical operations remain important. They are still occasionally needed for intractable or complicated disease, the patients who had them decades ago still present with their late effects, and the reconstructions are the same ones used after gastrectomy for cancer.

| Operation | What is divided or removed | Drainage needed | Recurrence | Side effects |
|---|---|---|---|---|
| Truncal vagotomy and drainage | Both vagal trunks at the hiatus | Yes (pyloroplasty or gastrojejunostomy) | Moderate | Dumping, diarrhoea, bile reflux |
| Selective vagotomy | Gastric branches, sparing hepatic and coeliac branches | Yes | Moderate | Fewer than truncal |
| Highly selective vagotomy | Branches to parietal cell mass only, sparing the crow's foot | No | Highest of the vagotomies | Fewest; low mortality |
| Truncal vagotomy and antrectomy | Vagal trunks and the gastrin-producing antrum | Reconstruction | Lowest | Highest morbidity and mortality |
| Partial (Polya or Billroth) gastrectomy | Distal stomach | Reconstruction | Low | Dumping, anaemia, weight loss, remnant cancer |

Highly selective vagotomy (also called parietal cell or proximal gastric vagotomy) has the lowest operative mortality and the fewest side effects, but its recurrence rate depends heavily on surgical skill. Truncal vagotomy with antrectomy removes both the cephalic and gastric phases and has the lowest recurrence, at the cost of greater morbidity.`,
      subsections: [
        {
          title: "Pyloroplasty and gastrojejunostomy",
          content: `A drainage procedure overcomes the pyloric dysfunction produced by truncal vagotomy.
- **Heineke–Mikulicz pyloroplasty**: a longitudinal incision across the pylorus closed transversely; the commonest drainage procedure.
- **Finney pyloroplasty**: a U-shaped gastroduodenostomy for a scarred, deformed duodenum.
- **Jaboulay gastroduodenostomy**: a side-to-side anastomosis that bypasses the pylorus.
- **Gastrojejunostomy**: a side-to-side anastomosis between the dependent greater curve of the stomach and a proximal jejunal loop, either antecolic or retrocolic; preferred when the duodenum is too scarred for pyloroplasty.`
        },
        {
          title: "Billroth I, Billroth II and Roux-en-Y",
          content: `After distal gastrectomy, continuity is restored in one of three ways:

| Reconstruction | Anatomy | Advantages | Disadvantages |
|---|---|---|---|
| Billroth I | Gastric remnant joined directly to the duodenum | Physiological; one anastomosis; duodenum remains accessible to ERCP | Needs a mobile duodenum and adequate remnant; tension; limits resection margin in cancer |
| Billroth II (Polya) | Duodenal stump closed; remnant joined to a jejunal loop | Easy; tension-free; allows wide resection | Duodenal stump leak; afferent and efferent loop syndromes; bile reflux gastritis; ERCP difficult |
| Roux-en-Y | Duodenal stump closed; remnant joined to a Roux limb of about 40–60 cm with a downstream jejunojejunostomy | Prevents bile reflux; standard after total gastrectomy | Two anastomoses; Roux stasis syndrome; marginal ulcer; internal hernia |

A Braun enteroenterostomy (side-to-side anastomosis between the afferent and efferent limbs of a Billroth II loop) diverts some bile and reduces the risk of afferent loop problems. After total gastrectomy, a Roux-en-Y oesophagojejunostomy is the standard reconstruction worldwide.`
        }
      ]
    },
    {
      title: "Gastric Cancer: Epidemiology, Aetiology and Pathology",
      content: `Gastric cancer causes close to one million new cases and about 660,000 deaths each year, ranking fifth worldwide for both incidence and cancer mortality in GLOBOCAN 2022. Incidence varies roughly tenfold between regions: it is highest in East Asia (Korea, Japan, China), Eastern Europe and the Andean countries of South America, and lower in North America, Western Europe and sub-Saharan Africa. Incidence of distal (non-cardia) cancer has fallen steadily with declining H. pylori infection, refrigeration and less salt-preserved food, while cancers of the cardia and GOJ have become relatively more common in Western countries, associated with obesity and reflux.

In Nigeria, published hospital series describe gastric cancer as an important cause of upper gastrointestinal malignancy that presents predominantly at an advanced stage, often in patients younger than their Western counterparts, with many deemed unresectable at presentation. True population incidence is uncertain because cancer registration is incomplete and endoscopic diagnosis is unevenly available.

Over 90% of gastric malignancies are adenocarcinomas. Other tumours include lymphoma, GIST, neuroendocrine tumours and, rarely, squamous or adenosquamous carcinoma.`,
      subsections: [
        {
          title: "Risk factors and the Correa cascade",
          content: `**Environmental and acquired**:
- H. pylori infection, classified as a group 1 carcinogen by the International Agency for Research on Cancer
- Diets high in salt, smoked and preserved foods and nitrosamines; low intake of fresh fruit and vegetables
- Tobacco smoking
- Previous partial gastrectomy (remnant cancer, typically 15 or more years after surgery)
- Pernicious anaemia and autoimmune atrophic gastritis
- Epstein–Barr virus (a distinct molecular subtype)
- Obesity and reflux (for cardia and GOJ tumours)

**Hereditary**:
- Hereditary diffuse gastric cancer due to germline CDH1 (E-cadherin) mutations, with a very high lifetime risk of diffuse cancer and an increased risk of lobular breast cancer in women; prophylactic total gastrectomy is offered to carriers
- Lynch syndrome, familial adenomatous polyposis, Peutz–Jeghers syndrome and Li–Fraumeni syndrome

The Correa cascade describes the stepwise progression of intestinal-type cancer: chronic active gastritis, then atrophic gastritis, intestinal metaplasia, dysplasia, and finally invasive carcinoma. H. pylori eradication before atrophy and metaplasia develop reduces cancer risk, and endoscopic surveillance is advised for patients with extensive atrophy or intestinal metaplasia (OLGA/OLGIM stages III–IV) according to European guidance.`
        },
        {
          title: "Pathological classification",
          content: `| System | Categories | Clinical significance |
|---|---|---|
| Lauren | Intestinal; diffuse; mixed | Intestinal: older men, high-incidence areas, gland-forming, follows the Correa cascade. Diffuse: younger patients, equal sex ratio, signet-ring cells, poor cohesion, infiltrative, worse prognosis |
| WHO (2019) | Tubular, papillary, mucinous, poorly cohesive (including signet-ring), mixed and rarer types | Standard histological reporting |
| Borrmann (advanced cancer) | I polypoid; II fungating (ulcerated with raised margins); III ulcerated and infiltrating; IV diffusely infiltrating (linitis plastica) | Type IV has the worst prognosis and wide submucosal spread |
| Japanese macroscopic type 0 (early cancer) | 0-I protruded; 0-IIa, IIb, IIc superficial elevated, flat, depressed; 0-III excavated | Guides endoscopic resection |
| Molecular (TCGA) | EBV-positive; microsatellite unstable; genomically stable; chromosomally unstable | Informs targeted and immune therapy |

**Early gastric cancer** is defined as adenocarcinoma confined to the mucosa or submucosa (T1), irrespective of lymph node status. It has an excellent prognosis after adequate treatment.

Biomarkers now required before systemic treatment of advanced disease are HER2 status (overexpressed in a minority, more often in intestinal and GOJ tumours), PD-L1 combined positive score, and mismatch repair or microsatellite instability status. Claudin 18.2 is a newer target.`
        }
      ]
    },
    {
      title: "Gastric Cancer: Presentation, Diagnosis and Staging",
      content: `Early gastric cancer is usually asymptomatic or causes vague dyspepsia, which is why it is found early only where screening endoscopy is practised. Advanced disease presents with epigastric pain, anorexia, early satiety, weight loss, iron deficiency anaemia, upper gastrointestinal bleeding, vomiting from outlet obstruction (antral tumours), or dysphagia (cardia tumours).

Physical signs usually indicate advanced or incurable disease:
- Epigastric mass, cachexia and pallor
- **Virchow node** (left supraclavicular node; Troisier sign)
- **Sister Mary Joseph nodule** (periumbilical metastasis)
- **Blumer shelf** (peritoneal deposits in the rectovesical or rectouterine pouch on rectal examination)
- **Krukenberg tumours** (ovarian metastases, often bilateral, from signet-ring carcinoma)
- **Irish node** (left axillary)
- Hepatomegaly, ascites and jaundice
- Paraneoplastic features: acanthosis nigricans, the sign of Leser–Trélat (sudden multiple seborrhoeic keratoses), and migratory thrombophlebitis (Trousseau sign)`,
      subsections: [
        {
          title: "Diagnostic and staging investigations",
          content: `| Investigation | Purpose | Points of interpretation |
|---|---|---|
| Upper GI endoscopy with multiple biopsies | Diagnosis, site, distance from GOJ and pylorus | At least six to eight biopsies; linitis plastica may need deep or repeated biopsies because it spreads in the submucosa |
| CT chest, abdomen and pelvis with contrast | T stage, nodes, liver, lung and peritoneal metastases | Insensitive for small peritoneal deposits |
| Endoscopic ultrasound | T and N staging, especially for early cancer | Distinguishes T1a from T1b; guides endoscopic resection |
| Staging laparoscopy with peritoneal washings | Detects occult peritoneal disease and positive cytology | Recommended for potentially resectable tumours beyond T1, as it changes management in a meaningful proportion |
| PET-CT | Occult distant disease | Less useful in diffuse and mucinous tumours, which are often not avid |
| Blood tests | Anaemia, renal and liver function, albumin | Tumour markers (CEA, CA 19-9) are not diagnostic |

The commonest error is to stage only the liver and miss the peritoneum. Positive peritoneal cytology is classified as M1 disease.`
        },
        {
          title: "TNM staging (AJCC 8th edition)",
          content: `| Category | Definition |
|---|---|
| Tis | Carcinoma in situ, intraepithelial, no invasion of lamina propria |
| T1a | Invades lamina propria or muscularis mucosae |
| T1b | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Penetrates subserosal connective tissue without invading visceral peritoneum |
| T4a | Invades serosa (visceral peritoneum) |
| T4b | Invades adjacent structures (spleen, colon, liver, pancreas, diaphragm and others) |
| N0 | No regional node metastasis |
| N1 | 1–2 regional nodes |
| N2 | 3–6 regional nodes |
| N3a | 7–15 regional nodes |
| N3b | 16 or more regional nodes |
| M1 | Distant metastasis, including positive peritoneal cytology and para-aortic nodes |

At least 16 nodes should be examined for accurate N staging, and more are harvested in a good D2 dissection. The AJCC 8th edition has separate clinical, pathological and post-neoadjuvant stage groupings.

Tumours of the GOJ are classified by Siewert: type I has its centre 1–5 cm above the anatomical GOJ (distal oesophageal adenocarcinoma), type II from 1 cm above to 2 cm below (true cardia), and type III from 2–5 cm below (subcardial gastric). In the AJCC 8th edition, tumours with their epicentre within 2 cm of the GOJ that involve it are staged as oesophageal cancers.`
        }
      ]
    },
    {
      title: "Gastric Cancer: Treatment",
      content: `Treatment should be planned by a multidisciplinary team of surgeons, oncologists, radiologists, pathologists, gastroenterologists, dietitians and palliative care. The first question is whether the intention is curative or palliative, which depends on stage, fitness and the patient's wishes.

| Stage group | Usual treatment |
|---|---|
| Early cancer meeting endoscopic criteria | Endoscopic submucosal dissection (ESD) or endoscopic mucosal resection (EMR) |
| Early cancer outside endoscopic criteria | Gastrectomy with D1-plus lymphadenectomy (D2 if nodes suspected) |
| Locally advanced (cT2 or higher, or node positive), resectable | Perioperative chemotherapy and gastrectomy with D2 lymphadenectomy, or upfront surgery with adjuvant chemotherapy |
| Unresectable locally advanced or metastatic | Systemic therapy guided by HER2, PD-L1 and MMR status; palliative procedures for bleeding or obstruction; best supportive care |`,
      subsections: [
        {
          title: "Endoscopic resection of early cancer",
          content: `Endoscopic resection is curative when the risk of lymph node metastasis is negligible. The Japanese guidelines define absolute indications broadly as differentiated (intestinal-type) intramucosal (cT1a) cancers without ulceration of any size, differentiated cT1a cancers with ulceration up to 3 cm, and undifferentiated cT1a cancers without ulceration up to 2 cm. ESD allows en bloc resection of larger lesions than EMR and therefore accurate histological assessment.

The resected specimen determines whether the resection is curative: depth of invasion, lymphovascular invasion, histological type and margins. Non-curative resection (for example deep submucosal invasion or lymphovascular invasion) requires surgical gastrectomy with lymphadenectomy. After curative resection, continued endoscopic surveillance and H. pylori eradication are needed because of metachronous cancer risk.`
        },
        {
          title: "Extent of gastrectomy and margins",
          content: `The aim is an R0 resection: microscopically clear margins with adequate lymphadenectomy.
- **Distal (subtotal) gastrectomy** is preferred for antral and distal body tumours when an adequate proximal margin can be obtained, because function and quality of life are better than after total gastrectomy and survival is equivalent.
- **Total gastrectomy** is needed for proximal and mid-body tumours, linitis plastica and hereditary diffuse cancer, and when a distal resection cannot achieve a clear margin.
- **Proximal gastrectomy** is an option for selected early upper-third tumours in specialist centres.
- **Margins**: the JGCA recommends a proximal margin of at least 3 cm for tumours with an expansive growth pattern and at least 5 cm for infiltrative tumours, with frozen section where the margin is doubtful; Western guidance generally advises about 5 cm. Diffuse tumours spread widely beneath intact mucosa.
- **Splenectomy** is not performed routinely, because it increases morbidity without improving survival for tumours not invading the greater curve (JCOG 0110); it is reserved for direct invasion or bulky splenic hilar nodes.
- **Multivisceral resection** (for example distal pancreas, transverse colon or left lobe of liver) is justified for T4b tumours only when R0 resection is achievable.

Laparoscopic distal gastrectomy is non-inferior to open surgery for early cancer (KLASS-01) and for locally advanced cancer in experienced centres (CLASS-01), and robotic gastrectomy is expanding. These approaches require specialist training and equipment.`
        },
        {
          title: "Lymphadenectomy: the D1 versus D2 debate",
          content: `D2 lymphadenectomy is the standard in East Asia and is now recommended in Western guidelines for resectable cancer in fit patients treated in high-volume centres. The Dutch D1D2 trial initially showed higher postoperative morbidity and mortality with D2 dissection and no overall survival advantage at 11 years; however, the 15-year follow-up (Songun and colleagues, 2010) showed lower locoregional recurrence and gastric cancer-related death with D2 dissection. Much of the early excess mortality was due to routine splenectomy and distal pancreatectomy, which are now avoided.

The key lessons are that D2 dissection is beneficial when it is done without pancreaticosplenectomy and by trained surgeons, that extended para-aortic (D2 plus) dissection does not improve survival (JCOG 9501), and that node harvest is itself a quality marker. In units starting gastric cancer surgery, a careful D1-plus dissection with an adequate node count is better than an unsafe D2.`
        },
        {
          title: "Perioperative and adjuvant therapy",
          content: `Surgery alone cures a minority of locally advanced cancers, so multimodal therapy is standard.

| Trial | Strategy | Key result |
|---|---|---|
| MAGIC (Cunningham, 2006) | Perioperative ECF chemotherapy versus surgery alone | Improved 5-year survival with perioperative chemotherapy |
| FLOT4 (Al-Batran, 2019) | Perioperative FLOT (docetaxel, oxaliplatin, fluorouracil, leucovorin) versus ECF or ECX | FLOT improved overall survival and became the Western standard for fit patients |
| ACTS-GC (Sakuramoto, 2007) | Adjuvant S-1 after D2 gastrectomy | Improved survival; standard in Japan |
| CLASSIC (Bang, 2012) | Adjuvant capecitabine and oxaliplatin after D2 gastrectomy | Improved disease-free survival |
| INT-0116 (Macdonald, 2001) | Adjuvant chemoradiotherapy after mostly D0 or D1 surgery | Improved survival, largely compensating for inadequate surgery |

Thus, for a fit patient with a cT2 or higher, or node-positive, resectable cancer, the Western standard is perioperative FLOT (four cycles before and four after surgery), while East Asian practice often uses D2 surgery followed by adjuvant chemotherapy. Patients with dMMR or MSI-high tumours respond poorly to perioperative chemotherapy and are increasingly treated with immunotherapy, an area evolving rapidly. Immunotherapy is also moving into the perioperative setting: the MATTERHORN trial reported improved event-free survival when durvalumab was added to perioperative FLOT, and practice is likely to change where these drugs are available. In Nigeria, access to FLOT, docetaxel and growth factor support varies, and many units use platinum and fluoropyrimidine doublets.

For advanced disease, first-line therapy is a fluoropyrimidine and platinum doublet; trastuzumab is added for HER2-positive tumours (ToGA trial), and nivolumab or pembrolizumab for PD-L1-positive tumours (for example CheckMate 649).`
        },
        {
          title: "Palliation of advanced gastric cancer",
          content: `Many of our patients present with incurable disease, and good palliation matters greatly to them and their families.
- **Gastric outlet obstruction**: gastrojejunostomy (open or laparoscopic) or endoscopic duodenal stenting.
- **Dysphagia from cardia tumours**: self-expanding oesophageal stent, palliative radiotherapy.
- **Bleeding**: endoscopic therapy, palliative radiotherapy, transarterial embolisation, or occasionally palliative gastrectomy.
- **Malignant ascites**: paracentesis; indwelling catheters where available.
- **Symptoms**: analgesia following the WHO ladder, antiemetics, nutritional support, treatment of anaemia, and psychosocial and spiritual care.

Palliative gastrectomy for asymptomatic patients with metastatic disease does not improve survival (REGATTA trial) and should not be offered for that purpose alone.`
        }
      ]
    },
    {
      title: "Gastrointestinal Stromal Tumours and Other Neoplasms",
      content: `GISTs are the commonest mesenchymal tumours of the gastrointestinal tract and arise from the interstitial cells of Cajal, the pacemaker cells of gut motility. The stomach is the most common site (about 60%), followed by the small intestine. Most occur in middle-aged and older adults. They present with bleeding (from mucosal ulceration over the tumour), a mass, abdominal pain, or as an incidental finding at endoscopy or CT. At endoscopy they appear as smooth submucosal lesions, sometimes with central ulceration.

Most GISTs carry activating mutations in KIT (most commonly in exon 11) or in PDGFRA. Immunohistochemistry shows CD117 (KIT) positivity in the great majority and DOG1 positivity, which helps in KIT-negative tumours. A minority, particularly in children and young adults, lack KIT and PDGFRA mutations and are succinate dehydrogenase (SDH) deficient; these may spread to lymph nodes and respond poorly to imatinib.`,
      subsections: [
        {
          title: "Risk stratification and surgery",
          content: `Malignant potential depends on tumour size, mitotic count (per 5 mm², equivalent to about 50 high-power fields), site (gastric tumours behave better than small-bowel tumours of the same size), and tumour rupture. These variables form the modified NIH (Joensuu) and the Miettinen (AFIP) risk classifications.

| Feature | Lower risk | Higher risk |
|---|---|---|
| Size | 2 cm or less to 5 cm | Over 10 cm |
| Mitotic count | 5 or fewer per 5 mm² | More than 5 per 5 mm² (especially over 10) |
| Site | Stomach | Small bowel, rectum |
| Rupture | Absent | Present (high risk regardless of other features) |

Surgical principles:
- Aim for R0 resection with an intact pseudocapsule. Wide margins are unnecessary, so wedge or sleeve resection of the stomach often suffices.
- Handle the tumour gently; rupture causes peritoneal dissemination and changes prognosis.
- Routine lymphadenectomy is not required, because nodal spread is rare (except in SDH-deficient GIST).
- Very small (under 2 cm) gastric GISTs without high-risk endoscopic ultrasound features may be kept under surveillance.
- Preoperative biopsy (preferably by EUS-guided fine-needle sampling) is advised when neoadjuvant therapy is being considered or the diagnosis is uncertain; percutaneous biopsy of a resectable tumour risks seeding.`
        },
        {
          title: "Imatinib and targeted therapy",
          content: `Imatinib, a tyrosine kinase inhibitor, transformed GIST management.
- **Adjuvant**: imatinib 400 mg orally daily for 3 years after resection of high-risk GIST improved recurrence-free and overall survival compared with 1 year (SSG XVIII/AIO trial, Joensuu and colleagues, 2012).
- **Neoadjuvant**: for large tumours or those requiring extensive resection (for example total gastrectomy), imatinib for several months can shrink the tumour and permit organ-preserving surgery; maximal response usually takes 6–12 months.
- **Metastatic**: imatinib 400 mg daily is first line; patients with KIT exon 9 mutations benefit from 800 mg daily. Sunitinib, regorafenib and ripretinib are later-line options.
- **Mutational analysis** guides therapy: the PDGFRA D842V mutation is resistant to imatinib and responds to avapritinib.

In resource-limited settings, mutational analysis is often unavailable and cost is a major barrier. Patient-assistance programmes have made imatinib available to many patients in low-income countries; the oncology team should be involved early.`
        },
        {
          title: "Lymphoma, neuroendocrine tumours and polyps",
          content: `- **Gastric MALT lymphoma**: low-grade B-cell lymphoma driven by H. pylori. Localised H. pylori-positive disease often regresses after eradication alone; the t(11;18) translocation predicts resistance. Radiotherapy is used for persistent disease. Surgery is now reserved for complications such as perforation or bleeding.
- **Diffuse large B-cell lymphoma** of the stomach is treated with immunochemotherapy (R-CHOP) rather than gastrectomy.
- **Gastric neuroendocrine tumours**: type 1 (with autoimmune atrophic gastritis and hypergastrinaemia, usually small and indolent), type 2 (with Zollinger–Ellison syndrome and MEN1), and type 3 (sporadic, normal gastrin, behaves aggressively and is treated like adenocarcinoma).
- **Polyps**: fundic gland polyps (often PPI-associated, very low risk), hyperplastic polyps (associated with gastritis; larger ones can harbour dysplasia) and adenomas (premalignant, should be resected).`
        }
      ]
    },
    {
      title: "Principles of Gastrectomy and Early Complications",
      content: `Gastrectomy is major surgery in patients who are often malnourished and anaemic. Preparation strongly influences outcome.

Preoperative preparation:
- Nutritional assessment and support: patients with severe weight loss benefit from 7–14 days of preoperative nutrition, enteral where possible.
- Correction of anaemia (iron, transfusion when indicated), dehydration and electrolyte disturbance, particularly in outlet obstruction.
- Optimisation of comorbidity; cardiopulmonary assessment; smoking cessation.
- Thromboprophylaxis, antibiotic prophylaxis at induction, and enhanced recovery principles where feasible.
- Informed consent covering leaks, bleeding, death, nutritional consequences and the possibility of an open and close operation if the cancer is found to be unresectable.`,
      subsections: [
        {
          title: "Operative sequence for gastrectomy",
          content: `A typical open radical distal gastrectomy follows these steps:
1. Upper midline incision and full laparotomy to exclude peritoneal and liver metastases, with peritoneal washings if not already done.
2. Separate the greater omentum from the transverse colon to enter the lesser sac, and assess posterior fixation.
3. Divide the right gastroepiploic vessels at their origin and clear the infrapyloric nodes (station 6).
4. Divide the right gastric artery and clear the suprapyloric nodes (station 5); divide the duodenum about 2 cm beyond the pylorus and close or staple the stump.
5. Clear the nodes along the common hepatic artery, coeliac axis, proximal splenic artery and hepatoduodenal ligament, and divide the left gastric artery and vein at their origins.
6. Clear the lesser curve to the planned level of division and transect the stomach with an adequate proximal margin; send the specimen and check margins.
7. Reconstruct by Billroth I, Billroth II or Roux-en-Y; place a feeding jejunostomy in malnourished patients or after total gastrectomy where appropriate.

For total gastrectomy, the short gastric vessels and left gastroepiploic vessels are also divided, the oesophagus is transected above the GOJ, and a Roux-en-Y oesophagojejunostomy is fashioned, usually with a circular stapler.`
        },
        {
          title: "Early postoperative complications",
          content: `| Complication | Features | Management |
|---|---|---|
| Duodenal stump leak (blow-out) | Sudden pain, sepsis, bile in drain, usually within the first postoperative week | Resuscitate, CT, percutaneous or operative drainage; controlled fistula with a tube duodenostomy; nutrition; most close with time |
| Anastomotic leak | Fever, tachycardia, pain, leak on CT or contrast study | Small contained leaks: drainage, antibiotics, nutrition, endoscopic stent or vacuum therapy; large leaks: reoperation |
| Intra-abdominal bleeding | Haemodynamic instability, drain blood | Resuscitate; return to theatre; endoscopy for intraluminal anastomotic bleeding |
| Pancreatic fistula and pancreatitis | Amylase-rich drain fluid after suprapancreatic dissection | Drainage, nutrition, somatostatin analogues sometimes used |
| Delayed gastric emptying | Vomiting, high nasogastric output | Exclude mechanical obstruction; prokinetics; nutritional support |
| Acute afferent loop obstruction | Severe pain, vomiting without bile, raised amylase after Billroth II | Emergency surgery |
| Pulmonary complications and venous thromboembolism | Common after upper abdominal surgery | Physiotherapy, early mobilisation, prophylaxis |

The leaking duodenal stump is one of the most feared complications of Billroth II and Roux-en-Y reconstruction. Prevention depends on a tension-free, well-perfused closure, avoidance of an obstructed afferent loop, and, where the duodenum is severely scarred, elective tube duodenostomy.`
        }
      ]
    },
    {
      title: "Postgastrectomy Syndromes and Long-Term Sequelae",
      content: `Most patients adapt well after gastric surgery, but a proportion develop troublesome symptoms. These are best understood as consequences of losing the reservoir, the pylorus, the vagal innervation or the parietal cell mass, or of the reconstruction itself.`,
      subsections: [
        {
          title: "Early and late dumping",
          content: `| Feature | Early dumping | Late dumping |
|---|---|---|
| Timing after a meal | Within 15–30 minutes | 1–3 hours |
| Mechanism | Rapid entry of hyperosmolar chyme into the small bowel draws fluid into the lumen and releases vasoactive peptides | Rapid glucose absorption causes an exaggerated insulin (and GLP-1) response and reactive hypoglycaemia |
| Gastrointestinal symptoms | Bloating, cramps, nausea, explosive diarrhoea | Usually few |
| Systemic symptoms | Palpitations, sweating, flushing, dizziness, desire to lie down | Sweating, tremor, confusion, hunger, syncope (neuroglycopenic and adrenergic) |
| First-line management | Small frequent dry meals; fluids 30 minutes away from meals; avoid simple sugars; more protein and fat | Same dietary measures; acarbose to slow carbohydrate absorption |
| Refractory cases | Somatostatin analogues (octreotide) | Somatostatin analogues; rarely surgical revision |

Most dumping improves with time and dietary advice. Revisional surgery (for example conversion to Roux-en-Y) is reserved for the rare intractable case.`
        },
        {
          title: "Loop, reflux and motility syndromes",
          content: `- **Afferent loop syndrome** (after Billroth II): the duodenal limb obstructs from kinking, adhesions, internal hernia or recurrent cancer. The acute form is a closed-loop obstruction that can cause duodenal stump blow-out or pancreatitis and needs urgent surgery. The chronic form causes postprandial epigastric pain relieved by sudden projectile bilious vomiting that contains no food. Treatment is surgical: Braun enteroenterostomy or conversion to Roux-en-Y.
- **Efferent loop obstruction**: obstruction of the outflow limb, causing bilious vomiting mixed with food; contrast or CT shows the obstruction.
- **Bile reflux (alkaline reflux) gastritis**: persistent burning epigastric pain that is not relieved by bilious vomiting, and endoscopic evidence of bile-stained, inflamed mucosa. Medical therapy (ursodeoxycholic acid, sucralfate, prokinetics) helps a few; the definitive treatment is conversion to a Roux-en-Y with a long limb of about 45–60 cm.
- **Roux stasis syndrome**: delayed emptying of the remnant through the Roux limb, with pain, fullness and vomiting; partly due to ectopic pacemakers in the Roux limb. Prokinetics or completion gastrectomy in severe cases.
- **Post-vagotomy diarrhoea**: episodic, sometimes explosive diarrhoea, often improved with codeine or loperamide; bile salt sequestrants help some patients.
- **Small stomach syndrome**: early satiety and weight loss after extensive resection; managed with small frequent meals and nutritional supplements.`
        },
        {
          title: "Nutritional and metabolic consequences",
          content: `- **Vitamin B12 deficiency**: inevitable after total gastrectomy (loss of intrinsic factor) and common after partial gastrectomy; give lifelong intramuscular hydroxocobalamin, typically 1 mg every 3 months, after an initial loading course. Megaloblastic anaemia and subacute combined degeneration of the cord are preventable.
- **Iron deficiency**: reduced acid impairs reduction of ferric iron, and duodenal bypass removes the main site of absorption; monitor and replace iron, sometimes intravenously.
- **Folate deficiency**: monitor and supplement.
- **Calcium and vitamin D malabsorption**: osteoporosis and osteomalacia after duodenal bypass; supplement calcium and vitamin D and consider bone densitometry.
- **Weight loss and protein–energy malnutrition**: from reduced intake, early satiety, rapid transit and pancreatic–biliary asynchrony; dietitian review is essential.
- **Gallstones**: more common after truncal vagotomy and gastrectomy.
- **Remnant (stump) cancer**: increased risk 15 or more years after partial gastrectomy for benign disease, related to bile reflux and atrophy; new dyspepsia, anaemia or weight loss in such a patient needs endoscopy.
- **Recurrent ulceration (marginal or stomal ulcer)**: from incomplete vagotomy, retained antrum, H. pylori, NSAIDs, smoking or Zollinger–Ellison syndrome; measure gastrin if recurrence is unexplained.`
        }
      ]
    },
    {
      title: "Special Groups and Resource-Limited Practice",
      content: `The principles above apply everywhere, but their application must be adapted to the patient and to the facilities available.`,
      subsections: [
        {
          title: "Children, pregnancy and the elderly",
          content: `**Children**: peptic ulcer is uncommon in children; when it occurs it is usually duodenal and H. pylori-related in older children, or secondary to stress, burns, steroids or NSAIDs in younger ones. Eradication regimens use weight-based doses and paediatric guidance. Gastric adenocarcinoma is very rare; GISTs in children are often SDH-deficient and multifocal. Persistent non-bilious vomiting in an infant points towards hypertrophic pyloric stenosis, and older children with caustic ingestion may develop antral stricture.

**Pregnancy**: dyspepsia is common, but complicated peptic ulcer is rare. Perforation is often diagnosed late because symptoms are attributed to pregnancy and the enlarged uterus alters signs. Ultrasound and, where needed, MRI or a single erect chest film with shielding are acceptable; a necessary investigation should not be withheld. Most PPIs and H2-receptor antagonists are considered acceptable in pregnancy when clearly indicated; tetracycline and bismuth are avoided, so H. pylori eradication is usually deferred until after delivery. Gastric cancer in pregnancy is rare and tends to present late with a poor prognosis; management requires joint obstetric and oncological decisions.

**The elderly**: NSAID and anticoagulant use is common, ulcers are often painless, perforation may present with confusion or mild abdominal signs, and mortality from perforation and bleeding is much higher. Early CT, a low threshold for intensive care, and careful assessment of frailty and the patient's goals are essential. Age alone is not a contraindication to gastrectomy, but physiological fitness must be assessed.`
        },
        {
          title: "Practice in Nigeria and similar settings",
          content: `Gastric surgery in Nigeria is shaped by late presentation, limited diagnostic facilities, cost borne largely by patients, and limited access to oncology and interventional radiology.
- **Late presentation**: perforations frequently present after 24 hours and cancers at an advanced stage. Community education, prompt referral and early surgery for perforation save lives.
- **Diagnosis without CT**: careful clinical assessment, an erect chest radiograph, abdominal ultrasound for free fluid and liver metastases, and diagnostic laparotomy when signs are clear. Endoscopy is increasingly available in teaching hospitals and should be used for every patient with dyspepsia and alarm features.
- **H. pylori**: use active-infection tests where possible, choose regimens that account for high local resistance, and confirm eradication when affordable.
- **Bleeding without embolisation**: the surgeon must be ready to perform duodenotomy and under-running of the gastroduodenal artery, which is why this operation remains in our curricula and examinations.
- **Gastric cancer**: perform staging laparoscopy where feasible to spare patients futile laparotomy; aim for R0 resection with a node count of at least 16; work with oncology colleagues to provide perioperative chemotherapy; and offer effective palliation, such as gastrojejunostomy for outlet obstruction, to patients who cannot be cured.
- **Nutrition**: many patients are severely malnourished. Feeding jejunostomy, home-prepared enteral feeds and dietetic input reduce complications.
- **Follow-up**: arrange lifelong B12 after total gastrectomy and educate patients and families about dumping and nutritional supplements, since loss to follow-up is common.
- **Histopathology and records**: every resected stomach and every gastric ulcer biopsy should be sent for histology, and outcomes should be audited locally.`
        }
      ]
    }
  ],
  keyPoints: [
    "The stomach has a rich anastomotic blood supply from the coeliac axis; the gastroduodenal artery behind the first part of the duodenum is the source of major bleeding from posterior duodenal ulcers.",
    "H. pylori and NSAIDs cause most peptic ulcers; antral-predominant gastritis leads to duodenal ulcer while corpus-predominant atrophic gastritis leads to gastric ulcer and cancer.",
    "Eradication regimens should be chosen according to local resistance and given for 14 days; bismuth quadruple therapy is preferred where clarithromycin resistance is high or unknown, and cure should be confirmed with an active-infection test.",
    "Every gastric ulcer must be biopsied and its healing confirmed endoscopically, because gastric cancer can ulcerate and partially heal on acid suppression.",
    "Perforated duodenal ulcer is managed by resuscitation, omental patch repair, peritoneal lavage and H. pylori eradication; the Boey score (shock, major illness, delay over 24 hours) predicts mortality.",
    "Bleeding peptic ulcer is managed by resuscitation with restrictive transfusion, risk scoring, endoscopy within 24 hours with combination haemostasis for Forrest Ia–IIa lesions, and high-dose PPI; embolisation or surgery is for failure of endoscopic control.",
    "Gastric outlet obstruction causes hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium before surgery; malignancy must be excluded.",
    "Early gastric cancer is confined to the mucosa or submucosa regardless of nodes; selected lesions are cured by endoscopic submucosal dissection.",
    "Curative treatment of locally advanced gastric cancer combines staging including laparoscopy, gastrectomy with R0 margins and D2 lymphadenectomy without routine splenectomy, and perioperative chemotherapy such as FLOT.",
    "GISTs arise from interstitial cells of Cajal, are CD117 and DOG1 positive, are resected with clear margins without lymphadenectomy, and high-risk tumours receive adjuvant imatinib 400 mg daily for 3 years.",
    "Postgastrectomy syndromes include early and late dumping, afferent and efferent loop syndromes, bile reflux gastritis and Roux stasis; total gastrectomy requires lifelong vitamin B12 replacement.",
    "In Nigerian practice, late presentation dominates outcomes; prompt surgery for perforation, readiness to under-run a bleeding gastroduodenal artery, and effective palliation of advanced cancer are core surgical skills."
  ],
  examTips: [
    "When asked about the metabolic effects of gastric outlet obstruction, explain the sequence from chloride loss to aldosterone-driven potassium and hydrogen loss and paradoxical aciduria, and state that saline with potassium is the correction.",
    "Know the Forrest classification with the action for each class, and the Glasgow-Blatchford versus Rockall distinction (pre-endoscopy need for intervention versus post-endoscopy mortality and rebleeding).",
    "For a perforated ulcer viva, describe resuscitation before the operation, then the steps of a Graham patch, and finish with H. pylori eradication and NSAID avoidance; examiners penalise candidates who omit the medical follow-through.",
    "Draw the stomach with its arteries and nerves of Latarjet; be able to compare truncal, selective and highly selective vagotomy in terms of drainage need, recurrence and side effects.",
    "Know TNM 8th edition N categories for gastric cancer (N1 1–2, N2 3–6, N3a 7–15, N3b 16 or more) and that at least 16 nodes are needed for accurate staging.",
    "Be able to quote the landmark trials: MAGIC and FLOT4 for perioperative chemotherapy, the Dutch D1D2 trial for lymphadenectomy, ToGA for trastuzumab, and SSG XVIII for 3 years of adjuvant imatinib in GIST.",
    "Tabulate early versus late dumping, and distinguish afferent loop syndrome (bilious vomiting without food that relieves pain) from bile reflux gastritis (bilious vomiting that does not relieve pain)."
  ],
  clinicalPearls: [
    "A normal erect chest radiograph does not exclude a perforated ulcer; if clinical suspicion is high and CT is unavailable, a left lateral decubitus film or diagnostic laparotomy is justified.",
    "Place patch sutures through healthy tissue well away from the perforation edge; tying them too tightly strangulates the omentum and invites a leak.",
    "In a bleeding posterior duodenal ulcer, finger pressure through the duodenotomy buys time for anaesthetic resuscitation before you place your three-point sutures.",
    "Projectile vomiting of food eaten the previous day in an adult is malignancy until proved otherwise, even with a long ulcer history.",
    "Linitis plastica can give falsely negative superficial biopsies; a stiff, non-distensible stomach at endoscopy warrants deep or repeated biopsies and EUS.",
    "Never biopsy a resectable GIST percutaneously; rupture or seeding converts a curable tumour into a high-risk one.",
    "A patient years after partial gastrectomy with new anaemia, dyspepsia or weight loss needs endoscopy for remnant cancer, not just iron tablets.",
    "Feeding jejunostomy at the time of gastrectomy is cheap insurance against a leak in a malnourished patient."
  ],
  commonMistakes: [
    "Delaying operation for a perforated ulcer while waiting for investigations or attempting non-operative management in a patient with generalised peritonitis.",
    "Discharging a patient after ulcer surgery or bleeding without testing for and eradicating H. pylori, or without stopping NSAIDs.",
    "Treating a gastric ulcer with PPIs without biopsy and without repeat endoscopy to confirm healing.",
    "Using adrenaline injection alone for endoscopic haemostasis instead of combining it with thermal or mechanical therapy.",
    "Rushing a patient with gastric outlet obstruction to theatre before correcting alkalosis, hypokalaemia and dehydration.",
    "Performing laparotomy and gastrectomy for gastric cancer without staging the peritoneum, then discovering carcinomatosis at operation.",
    "Performing routine splenectomy or distal pancreatectomy as part of D2 lymphadenectomy, which adds morbidity without survival benefit.",
    "Forgetting lifelong vitamin B12 replacement after total gastrectomy."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.",
    "Malfertheiner P, Megraud F, Rokkas T, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71:1724–1762.",
    "Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. Am J Gastroenterol. 2021;116:899–917.",
    "Gralnek IM, Stanley AJ, Morris AJ, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2021. Endoscopy. 2021;53:300–332.",
    "Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3.",
    "Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Ann Surg. 1987;205:22–26.",
    "Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356:1318–1321.",
    "Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368:11–21.",
    "Japanese Gastric Cancer Association. Japanese gastric cancer treatment guidelines 2021 (6th edition). Gastric Cancer. 2023;26:1–25.",
    "Lordick F, Carneiro F, Cascinu S, et al. Gastric cancer: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2022;33:1005–1020.",
    "Amin MB, Edge SB, Greene FL, et al, eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.",
    "Songun I, Putter H, Kranenbarg EM, Sasako M, van de Velde CJ. Surgical treatment of gastric cancer: 15-year follow-up results of the randomised nationwide Dutch D1D2 trial. Lancet Oncol. 2010;11:439–449.",
    "Cunningham D, Allum WH, Stenning SP, et al. Perioperative chemotherapy versus surgery alone for resectable gastroesophageal cancer. N Engl J Med. 2006;355:11–20.",
    "Al-Batran SE, Homann N, Pauligk C, et al. Perioperative chemotherapy with fluorouracil plus leucovorin, oxaliplatin, and docetaxel versus fluorouracil or capecitabine plus cisplatin and epirubicin for locally advanced, resectable gastric or gastro-oesophageal junction adenocarcinoma (FLOT4): a randomised, phase 2/3 trial. Lancet. 2019;393:1948–1957.",
    "Bang YJ, Van Cutsem E, Feyereislova A, et al. Trastuzumab in combination with chemotherapy versus chemotherapy alone for treatment of HER2-positive advanced gastric or gastro-oesophageal junction cancer (ToGA). Lancet. 2010;376:687–697.",
    "Joensuu H, Eriksson M, Sundby Hall K, et al. One vs three years of adjuvant imatinib for operable gastrointestinal stromal tumor: a randomized trial. JAMA. 2012;307:1265–1272."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 32-year-old man presents to the emergency department of a Nigerian teaching hospital 30 hours after sudden severe epigastric pain that became generalised. He takes analgesics for back pain. Pulse is 124/min, blood pressure 90/60 mmHg, and the abdomen is rigid. Erect chest radiograph shows free subdiaphragmatic gas. He has no other illness. What is his Boey score?",
      options: [
        "0",
        "2",
        "1",
        "3",
        "4"
      ],
      correctAnswer: 1,
      explanation: "The Boey score gives one point each for major medical illness, preoperative shock (systolic pressure below 100 mmHg) and perforation lasting more than 24 hours. This man is shocked and has presented after 30 hours, scoring 2, but has no major medical illness. A score of 3 would need significant comorbidity as well. The maximum possible score is 3, so 4 is impossible. A score of 2 predicts a substantially increased mortality, which should be explained to the family and should prompt postoperative high-dependency care."
    },
    {
      id: "q2",
      question: "At laparotomy for a perforated anterior duodenal ulcer of 6 mm in a 40-year-old man with 8 hours of symptoms and modest contamination, what is the most appropriate procedure?",
      options: [
        "Truncal vagotomy and pyloroplasty incorporating the perforation",
        "Highly selective vagotomy and simple closure",
        "Distal gastrectomy with Billroth II reconstruction",
        "Omental patch repair with peritoneal lavage, followed by H. pylori eradication",
        "Pyloric exclusion with gastrojejunostomy"
      ],
      correctAnswer: 3,
      explanation: "A small perforated duodenal ulcer is best treated by simple omental patch repair and thorough lavage, with postoperative PPI therapy and H. pylori eradication, which prevents recurrence in most patients. Definitive acid-reducing operations such as vagotomy add operating time and morbidity without benefit in the H. pylori era. Distal gastrectomy and pyloric exclusion are reserved for giant perforations that cannot be patched safely, or for other specific situations, not for a 6 mm hole with limited contamination."
    },
    {
      id: "q3",
      question: "A 68-year-old woman on diclofenac for osteoarthritis presents with melaena and a pulse of 110/min. After resuscitation, endoscopy shows a 1.5 cm posterior duodenal ulcer with a non-bleeding visible vessel. What is the best immediate management?",
      options: [
        "Adrenaline injection combined with clips or thermal coagulation, followed by high-dose PPI",
        "Adrenaline injection alone, followed by oral PPI",
        "High-dose intravenous PPI alone without endoscopic therapy",
        "Immediate laparotomy with under-running of the gastroduodenal artery",
        "Tranexamic acid infusion and repeat endoscopy in 24 hours"
      ],
      correctAnswer: 0,
      explanation: "A non-bleeding visible vessel is Forrest IIa, with a high risk of rebleeding, and requires endoscopic haemostasis. Adrenaline must be combined with a second modality, clips or thermal coagulation, because adrenaline alone is less effective. High-dose PPI after haemostasis reduces rebleeding but does not replace endoscopic therapy. Surgery is for failure of endoscopic control, not first-line treatment. Tranexamic acid is not recommended routinely, as HALT-IT showed no mortality benefit and more venous thrombosis."
    },
    {
      id: "q4",
      question: "Which pre-endoscopy score is best suited to identifying patients with upper gastrointestinal bleeding who can be safely managed as outpatients without urgent endoscopy?",
      options: [
        "Complete Rockall score",
        "Boey score",
        "Forrest classification",
        "Child–Pugh score",
        "Glasgow-Blatchford score"
      ],
      correctAnswer: 4,
      explanation: "The Glasgow-Blatchford score uses urea, haemoglobin, systolic pressure, pulse, melaena, syncope, liver disease and cardiac failure to predict the need for intervention before endoscopy, and a score of 0 or 1 identifies very low-risk patients suitable for outpatient care. The complete Rockall score needs endoscopic findings and predicts mortality and rebleeding. The Forrest classification is an endoscopic description. The Boey score applies to perforated ulcer, and the Child–Pugh score grades liver disease."
    },
    {
      id: "q5",
      question: "A 55-year-old man has vomited large volumes of undigested food daily for two weeks. Serum sodium is 132 mmol/L, potassium 2.6 mmol/L, chloride 82 mmol/L, bicarbonate 38 mmol/L, and urine pH is acidic. What is the best explanation for the acid urine?",
      options: [
        "Lactic acidosis from hypovolaemia",
        "Starvation ketoacidosis",
        "Renal hydrogen ion excretion as the kidney conserves sodium under aldosterone drive with chloride depletion",
        "Primary renal tubular acidosis",
        "Excess intravenous dextrose administration"
      ],
      correctAnswer: 2,
      explanation: "In gastric outlet obstruction, loss of hydrochloric acid causes hypochloraemic metabolic alkalosis. Volume depletion stimulates aldosterone, and with chloride depleted the kidney reabsorbs sodium in exchange for potassium and hydrogen ions, producing a paradoxical aciduria despite systemic alkalosis. Lactic acidosis and starvation ketosis would lower serum bicarbonate rather than raise it. Renal tubular acidosis causes a systemic acidosis. The treatment is 0.9% saline with potassium, which restores chloride and volume and allows bicarbonate excretion."
    },
    {
      id: "q6",
      question: "The patient in the previous scenario is resuscitated. Endoscopy after lavage shows a stenosed pylorus with an ulcerated, irregular antral lesion. What is the most important next step before planning definitive treatment?",
      options: [
        "Multiple biopsies of the lesion and contrast CT of the chest, abdomen and pelvis",
        "Endoscopic balloon dilatation of the pylorus at the same sitting",
        "Empirical H. pylori eradication and review in three months",
        "Truncal vagotomy and gastrojejunostomy",
        "Serum gastrin measurement"
      ],
      correctAnswer: 0,
      explanation: "Malignancy is now a common cause of adult gastric outlet obstruction, and an irregular ulcerated antral lesion must be considered cancer until histology says otherwise. Multiple biopsies and staging CT determine whether a radical distal gastrectomy, palliative bypass or stent is appropriate. Dilatation of a possible cancer risks perforation and delays diagnosis. Eradication and review would waste months. Vagotomy and gastrojejunostomy is an operation for benign stenosis. Gastrin is relevant to unusual or recurrent ulcers."
    },
    {
      id: "q7",
      question: "A 45-year-old woman has dyspepsia. Endoscopy shows a benign-looking 2 cm ulcer on the lesser curve near the incisura. Rapid urease test is positive. What is the most appropriate management?",
      options: [
        "Eradication therapy only, with no further endoscopy",
        "Distal gastrectomy with Billroth I reconstruction",
        "PPI for 4 weeks, then stop",
        "Highly selective vagotomy",
        "Biopsies from rim and base, eradication therapy and PPI, then repeat endoscopy to confirm healing"
      ],
      correctAnswer: 4,
      explanation: "A lesser curve gastric ulcer near the incisura is a Johnson type I ulcer. All gastric ulcers must be biopsied, because some cancers ulcerate and appear benign, and healing must be confirmed by repeat endoscopy, typically after about eight weeks of treatment, with further biopsies of any residual ulcer. Eradication and PPI are needed for healing. Surgery is reserved for complications, non-healing or malignancy. A short course without follow-up endoscopy risks missing a cancer."
    },
    {
      id: "q8",
      question: "In a region with high clarithromycin resistance, which H. pylori eradication regimen is most appropriate as first-line treatment for an adult without penicillin allergy, according to the Maastricht VI consensus?",
      options: [
        "PPI, clarithromycin and amoxicillin for 7 days",
        "PPI, bismuth, tetracycline and metronidazole for 14 days",
        "PPI and amoxicillin for 5 days",
        "Metronidazole alone for 14 days",
        "PPI, clarithromycin and metronidazole for 7 days"
      ],
      correctAnswer: 1,
      explanation: "Where clarithromycin resistance is high or unknown, Maastricht VI recommends bismuth quadruple therapy for 14 days as first-line treatment. Clarithromycin-based triple therapy should be used only where resistance is known to be low, and 7-day courses are less effective than 14-day courses. Short dual therapy and antibiotic monotherapy have unacceptable failure rates. Metronidazole resistance is common in Nigeria, but in bismuth quadruple therapy it is partly overcome by the regimen and full dosing."
    },
    {
      id: "q9",
      question: "A 50-year-old man has persistent bleeding from a posterior duodenal ulcer despite two endoscopic attempts and is becoming unstable. Interventional radiology is unavailable. At operation, after duodenotomy, what is the correct haemostatic technique?",
      options: [
        "Simple omental patch over the ulcer",
        "Ligation of the common hepatic artery",
        "Total gastrectomy",
        "Under-running the gastroduodenal artery above and below the ulcer plus a U-stitch for the transverse pancreatic branch, then closing as a pyloroplasty",
        "Ligation of the left gastric artery"
      ],
      correctAnswer: 3,
      explanation: "A bleeding posterior duodenal ulcer usually erodes the gastroduodenal artery. The standard technique is three-point ligation: sutures above and below the bleeding point and a U-stitch to control the transverse pancreatic branch, taking care to avoid the common bile duct, with closure of the duodenotomy transversely as a Heineke–Mikulicz pyloroplasty. An omental patch does not stop arterial bleeding. Common hepatic or left gastric artery ligation misses the bleeding vessel. Total gastrectomy is unnecessary and dangerous."
    },
    {
      id: "q10",
      question: "Which vagotomy has the lowest operative mortality and fewest side effects but the highest ulcer recurrence rate of the vagotomy operations?",
      options: [
        "Truncal vagotomy with pyloroplasty",
        "Selective vagotomy with gastrojejunostomy",
        "Highly selective vagotomy",
        "Truncal vagotomy with antrectomy",
        "Thoracoscopic truncal vagotomy without drainage"
      ],
      correctAnswer: 2,
      explanation: "Highly selective vagotomy divides only the branches to the parietal cell mass and preserves the nerves of Latarjet to the antrum and pylorus, so no drainage procedure is needed and dumping and diarrhoea are uncommon. Its recurrence rate is the highest of the vagotomies and depends on surgical skill. Truncal vagotomy with antrectomy has the lowest recurrence but the highest morbidity. Truncal vagotomy without drainage causes gastric stasis and is not acceptable for ulcer surgery."
    },
    {
      id: "q11",
      question: "A 60-year-old man had a Billroth II gastrectomy 10 years ago. He now has epigastric pain after meals that is relieved by sudden projectile vomiting of bile containing no food. What is the most likely diagnosis?",
      options: [
        "Bile reflux gastritis",
        "Early dumping syndrome",
        "Efferent loop obstruction",
        "Gastric remnant cancer",
        "Chronic afferent loop syndrome"
      ],
      correctAnswer: 4,
      explanation: "In chronic afferent loop syndrome, bile and pancreatic secretions accumulate in a partially obstructed duodenal limb after a meal, causing pain that is relieved when the loop suddenly empties into the stomach and the patient vomits bile without food. In bile reflux gastritis, bilious vomiting does not relieve the constant burning pain. Efferent loop obstruction produces vomiting of bile mixed with food. Dumping causes vasomotor and diarrhoeal symptoms. Remnant cancer must be excluded endoscopically but does not produce this pattern."
    },
    {
      id: "q12",
      question: "A woman who had a distal gastrectomy describes palpitations, sweating, bloating, cramps and diarrhoea within 20 minutes of eating. What is the most appropriate first-line treatment?",
      options: [
        "Small frequent meals low in simple sugars, with fluids taken away from meals",
        "Immediate conversion to Roux-en-Y reconstruction",
        "Subcutaneous octreotide before every meal from the outset",
        "Oral glucose when symptoms occur",
        "High-carbohydrate liquid supplements"
      ],
      correctAnswer: 0,
      explanation: "Symptoms within 15–30 minutes of eating indicate early dumping, caused by rapid entry of hyperosmolar food into the small intestine with fluid shifts and release of vasoactive peptides. Dietary modification is first line and effective in most patients: small frequent dry meals, avoidance of simple sugars, more protein and fat, and fluids taken separately. Octreotide is for refractory cases and surgery for intractable symptoms. Oral glucose treats late dumping hypoglycaemia acutely, and high-carbohydrate liquids worsen early dumping."
    },
    {
      id: "q13",
      question: "Endoscopic ultrasound of a gastric adenocarcinoma shows invasion into the submucosa without involvement of the muscularis propria. What is its T category in the AJCC 8th edition?",
      options: [
        "Tis",
        "T1a",
        "T1b",
        "T2",
        "T3"
      ],
      correctAnswer: 2,
      explanation: "T1b denotes invasion of the submucosa. T1a is invasion of the lamina propria or muscularis mucosae, Tis is intraepithelial carcinoma, T2 involves the muscularis propria and T3 the subserosa. The distinction between T1a and T1b matters practically, because submucosal invasion carries a higher risk of lymph node metastasis and most T1b cancers need gastrectomy with lymphadenectomy rather than endoscopic resection. Both T1a and T1b are early gastric cancer regardless of nodal status."
    },
    {
      id: "q14",
      question: "A 58-year-old man has a biopsy-proven adenocarcinoma of the gastric antrum. CT shows thickening with perigastric nodes and no liver or lung metastases. He is fit. Before committing to curative treatment, which investigation is most important to add?",
      options: [
        "Serum CEA and CA 19-9",
        "Staging laparoscopy with peritoneal washings",
        "Barium meal",
        "Bone scan",
        "Repeat CT after 3 months"
      ],
      correctAnswer: 1,
      explanation: "CT is insensitive for small peritoneal deposits, and positive peritoneal cytology is M1 disease. Staging laparoscopy with washings is recommended for potentially resectable gastric cancers beyond T1, and it changes management in a meaningful proportion of patients by sparing them a futile laparotomy or perioperative chemotherapy aimed at cure. Tumour markers are neither diagnostic nor reliable for staging. Barium meal and bone scan add little, and delaying with repeat CT is inappropriate."
    },
    {
      id: "q15",
      question: "For the fit patient in the previous question, staging laparoscopy is negative and the tumour is staged cT3 N1 M0. Which treatment plan is best supported by evidence in Western practice?",
      options: [
        "Distal gastrectomy with D1 lymphadenectomy alone",
        "Definitive chemoradiotherapy without surgery",
        "Total gastrectomy with routine splenectomy and distal pancreatectomy",
        "Perioperative FLOT chemotherapy with distal gastrectomy and D2 lymphadenectomy",
        "Endoscopic submucosal dissection"
      ],
      correctAnswer: 3,
      explanation: "For locally advanced resectable gastric cancer in a fit patient, perioperative FLOT chemotherapy (FLOT4 trial) combined with gastrectomy and D2 lymphadenectomy is the Western standard. A distal tumour with an adequate margin can be treated by distal gastrectomy. Surgery alone has inferior survival. Definitive chemoradiotherapy is not standard for gastric cancer. Routine splenectomy and pancreatectomy increased mortality in the Dutch trial without survival benefit. Endoscopic resection is only for early cancers with negligible nodal risk."
    },
    {
      id: "q16",
      question: "The Dutch D1D2 trial is often cited in discussions of gastric cancer surgery. Which statement best summarises its long-term findings?",
      options: [
        "D2 dissection improved early postoperative mortality",
        "At 15 years, D2 dissection reduced locoregional recurrence and gastric cancer-related death, despite higher early morbidity",
        "D1 dissection was superior to D2 at all time points",
        "Para-aortic dissection improved overall survival",
        "Routine splenectomy improved survival in D2 patients"
      ],
      correctAnswer: 1,
      explanation: "The Dutch trial initially showed higher postoperative morbidity and mortality with D2 dissection, much of it related to splenectomy and pancreatectomy. At 15-year follow-up, however, D2 was associated with fewer locoregional recurrences and fewer gastric cancer-related deaths. D2 therefore became recommended when performed without routine pancreaticosplenectomy by trained surgeons. Para-aortic dissection did not improve survival in JCOG 9501, and splenectomy adds morbidity without benefit for most tumours."
    },
    {
      id: "q17",
      question: "A 38-year-old woman with a family history of gastric cancer in her father and an aunt at young ages is found to carry a germline CDH1 mutation. Endoscopic biopsies are normal. What is the most appropriate recommendation?",
      options: [
        "Reassurance because her biopsies are normal",
        "H. pylori eradication only",
        "Distal gastrectomy",
        "Annual CT of the abdomen",
        "Counselling for prophylactic total gastrectomy, with breast surveillance"
      ],
      correctAnswer: 4,
      explanation: "Germline CDH1 mutations cause hereditary diffuse gastric cancer with a very high lifetime risk of diffuse (signet-ring) cancer, which is often multifocal and invisible at endoscopy, and women also have an increased risk of lobular breast cancer. Normal biopsies do not exclude microscopic foci. Prophylactic total gastrectomy, after genetic counselling, is recommended, and breast surveillance is needed. Distal gastrectomy leaves at-risk mucosa. Eradication and CT do not prevent or detect early diffuse cancer."
    },
    {
      id: "q18",
      question: "A 62-year-old man has a 7 cm gastric submucosal tumour causing anaemia. Resection shows a spindle cell tumour positive for CD117 and DOG1 with 12 mitoses per 5 mm² and no rupture. What is the most appropriate further management?",
      options: [
        "Adjuvant imatinib 400 mg daily for 3 years",
        "No further treatment, as gastric GISTs are benign",
        "Completion D2 lymphadenectomy",
        "Adjuvant FLOT chemotherapy",
        "Adjuvant radiotherapy to the gastric bed"
      ],
      correctAnswer: 0,
      explanation: "A gastric GIST larger than 5 cm with more than 5 mitoses per 5 mm² is high risk. The SSG XVIII trial showed that 3 years of adjuvant imatinib 400 mg daily improved recurrence-free and overall survival compared with 1 year. GISTs rarely spread to lymph nodes, so lymphadenectomy is unnecessary. Conventional chemotherapy such as FLOT is ineffective for GIST, and radiotherapy has no routine role. Mutational analysis is ideal, because some mutations such as PDGFRA D842V do not respond to imatinib."
    },
    {
      id: "q19",
      question: "A 50-year-old woman has a localised, H. pylori-positive gastric MALT lymphoma confined to the stomach wall. What is the first-line treatment?",
      options: [
        "Total gastrectomy",
        "R-CHOP immunochemotherapy",
        "H. pylori eradication therapy with endoscopic follow-up",
        "Radiotherapy to the stomach",
        "Distal gastrectomy with D2 lymphadenectomy"
      ],
      correctAnswer: 2,
      explanation: "Low-grade gastric MALT lymphoma is driven by chronic H. pylori stimulation, and localised H. pylori-positive disease frequently regresses after eradication alone, so this is first-line treatment with endoscopic and histological follow-up. The t(11;18) translocation predicts poor response. Radiotherapy is used for persistent or eradication-resistant disease. R-CHOP is for diffuse large B-cell lymphoma or advanced disease. Gastrectomy is now reserved for complications such as perforation or bleeding."
    },
    {
      id: "q20",
      question: "A patient who had a total gastrectomy for cancer two years ago develops fatigue, glossitis, a macrocytic anaemia and reduced vibration sense in the feet. What should have prevented this?",
      options: [
        "Oral iron supplements",
        "Oral folic acid alone",
        "Long-term PPI therapy",
        "Lifelong intramuscular hydroxocobalamin",
        "Pancreatic enzyme supplements"
      ],
      correctAnswer: 3,
      explanation: "Total gastrectomy removes all parietal cells and therefore intrinsic factor, so vitamin B12 deficiency is inevitable without replacement. Megaloblastic anaemia and subacute combined degeneration of the cord are preventable with lifelong intramuscular hydroxocobalamin, commonly 1 mg every 3 months after loading. Folic acid alone may correct the anaemia but allows the neurological damage to progress. Iron deficiency causes microcytosis. PPIs have no role after total gastrectomy, and pancreatic enzymes address steatorrhoea, not B12."
    },
    {
      id: "q21",
      question: "On the fifth day after a Billroth II gastrectomy, a patient develops sudden severe right upper quadrant pain, tachycardia and fever, and bile appears in the subhepatic drain. What is the most likely diagnosis?",
      options: [
        "Duodenal stump leak",
        "Acute cholecystitis",
        "Early dumping syndrome",
        "Bile reflux gastritis",
        "Efferent loop obstruction"
      ],
      correctAnswer: 0,
      explanation: "Duodenal stump leak (blow-out) typically occurs within the first postoperative week after Billroth II or Roux-en-Y reconstruction, with sudden pain, sepsis and bile in the drain or peritoneum. Management includes resuscitation, CT and drainage, often with a tube duodenostomy to create a controlled fistula, and nutritional support. Acute cholecystitis does not cause bile in the drain. Dumping occurs once eating resumes and causes no sepsis. Bile reflux gastritis is a late condition, and efferent loop obstruction causes vomiting."
    },
    {
      id: "q22",
      question: "A 26-year-old woman at 30 weeks of gestation presents with sudden severe epigastric pain, guarding and tachycardia. She has taken ibuprofen for headaches. What is the most appropriate approach?",
      options: [
        "Attribute the pain to pregnancy and observe without imaging",
        "Avoid all radiography and treat with antacids",
        "Investigate promptly (ultrasound, a shielded erect chest film or MRI as needed) and operate with obstetric support if perforation is confirmed",
        "Induce labour before any investigation",
        "Give bismuth quadruple therapy immediately"
      ],
      correctAnswer: 2,
      explanation: "Perforated ulcer in pregnancy is rare and often diagnosed late because symptoms are attributed to pregnancy and the enlarged uterus alters signs. Necessary imaging should not be withheld: ultrasound, a single shielded erect chest film, or MRI can be used, and confirmed perforation requires operation with obstetric and anaesthetic involvement. Observation or antacids risk maternal and fetal death. Induction of labour does not treat the condition. Bismuth and tetracycline are avoided in pregnancy, so eradication is usually deferred."
    },
    {
      id: "q23",
      question: "A 70-year-old man has unresectable gastric antral cancer with peritoneal metastases. He is vomiting all oral intake but has a performance status allowing him to walk about and an expected survival of several months. What is the best palliative option?",
      options: [
        "Total gastrectomy with D2 lymphadenectomy",
        "Long-term nasogastric drainage",
        "Palliative gastrectomy for survival benefit",
        "Percutaneous gastrostomy for feeding",
        "Gastrojejunostomy or endoscopic duodenal stenting"
      ],
      correctAnswer: 4,
      explanation: "For malignant gastric outlet obstruction, surgical gastrojejunostomy (open or laparoscopic) or endoscopic stenting restores oral intake. Surgical bypass gives more durable relief in patients expected to live more than a few months, while stenting offers faster recovery for those with shorter life expectancy. Radical or palliative gastrectomy offers no survival benefit in metastatic disease, as shown by the REGATTA trial. Nasogastric drainage is not a long-term solution, and a gastrostomy does not bypass the obstruction for feeding."
    },
    {
      id: "q24",
      question: "A 45-year-old man has recurrent ulceration after previous surgery, with multiple ulcers in the second part of the duodenum and chronic diarrhoea. He is H. pylori negative and takes no NSAIDs. What is the most useful next investigation?",
      options: [
        "Repeat urea breath test",
        "Barium follow-through",
        "Colonoscopy",
        "Fasting serum gastrin with simultaneous gastric pH, off PPI if it is safe to stop",
        "Serum amylase"
      ],
      correctAnswer: 3,
      explanation: "Multiple or recurrent ulcers, ulcers beyond the first part of the duodenum and diarrhoea in an H. pylori-negative patient who takes no NSAIDs suggest Zollinger–Ellison syndrome. A markedly raised fasting gastrin with gastric pH below 2 supports the diagnosis, and the secretin test helps when results are equivocal. PPIs raise gastrin and must be interpreted carefully. About a quarter of cases occur with MEN1, so calcium should be checked. The other tests do not address the likely cause."
    },
    {
      id: "q25",
      question: "A 34-year-old man with a perforated duodenal ulcer underwent omental patch repair. Before discharge, which plan best reduces the risk of further ulcer complications?",
      options: [
        "Lifelong H2-receptor antagonist without H. pylori testing",
        "Test for H. pylori, eradicate if positive and confirm cure, stop NSAIDs and smoking",
        "Elective highly selective vagotomy at 6 weeks",
        "Serology to confirm cure of H. pylori after treatment",
        "Routine repeat laparotomy at 3 months"
      ],
      correctAnswer: 1,
      explanation: "After repair, recurrence is prevented mainly by eradicating H. pylori, confirming cure with a breath or stool antigen test, avoiding NSAIDs, and stopping smoking. Long-term acid suppression without eradication leaves the cause untreated. Elective vagotomy is rarely needed in the H. pylori era. Serology remains positive for a long time after successful eradication and cannot be used as a test of cure, especially in a population with high seroprevalence. Routine relaparotomy has no role."
    }
  ]
};

export default article;
