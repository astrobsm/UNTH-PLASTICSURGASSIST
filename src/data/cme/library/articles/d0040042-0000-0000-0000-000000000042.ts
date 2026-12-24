import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Management of Peptic Ulcer Disease: Perforation, Bleeding, Obstruction and Definitive Operations`,

  overview: `Peptic ulcer disease (PUD) is a break in the mucosa of the stomach or duodenum, extending through the muscularis mucosae, produced by the corrosive action of acid and pepsin on a mucosa whose defences have been weakened. Two causes account for the great majority of ulcers worldwide: infection with Helicobacter pylori and the use of non-steroidal anti-inflammatory drugs (NSAIDs), including low-dose aspirin. The disease was once the bread and butter of the general surgeon, who performed vagotomies and partial gastrectomies in large numbers for intractable pain. That era ended with the arrival of H2-receptor antagonists in the 1970s, proton pump inhibitors (PPIs) in the late 1980s and, above all, the recognition that eradicating H. pylori cures most ulcers permanently.

Surgery has not disappeared from the story; it has changed its place in it. Today the surgeon meets peptic ulcer disease mainly as an emergency: the young man with a perforated duodenal ulcer and generalised peritonitis, the elderly woman on aspirin who is vomiting blood and whose bleeding the endoscopist cannot stop, or the patient with weeks of projectile vomiting from a scarred pylorus. Elective "definitive" ulcer surgery is now rare and is reserved for obstruction, for ulcers that will not heal despite proper medical treatment, and for suspicion of malignancy that cannot be resolved by biopsy. A generation of surgeons has therefore trained with little exposure to vagotomy and gastric resection, yet these operations are still needed, and the complications of operations done decades ago still present to the clinic.

In Nigeria and across West Africa the picture differs from that in high-income countries in important ways. H. pylori infection is acquired early in life and is highly prevalent, over-the-counter NSAIDs are easily bought and widely used for pain and fever, and patients often present late, after self-medication or visits to traditional healers. Perforation in particular is commonly seen in young and middle-aged men who arrive more than a day after the onset of pain, already septic. Endoscopy is available in teaching hospitals but often not around the clock, interventional radiology is scarce, and blood for transfusion may be limited. The Nigerian surgeon must therefore know the international standard of care and also how to deliver safe, effective surgery when the ideal resources are missing.

This lecture covers the definitions, epidemiology and aetiology of PUD, the surgical anatomy and physiology of the stomach and duodenum, classification of ulcers, investigation, the medical treatment that every surgeon must prescribe after operating, and then the three surgical complications (perforation, bleeding and gastric outlet obstruction) in detail. It closes with the definitive ulcer operations, their long-term sequelae, special patient groups, and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe the aetiology and pathophysiology of peptic ulcer disease, including the roles of H. pylori, NSAIDs, acid and mucosal defence, and the rarer causes such as Zollinger–Ellison syndrome.`,
    `Apply the surgical anatomy of the stomach, duodenum and vagus nerves to the operative control of ulcer bleeding and to the design of vagotomy and gastric resection.`,
    `Diagnose and risk-stratify perforated peptic ulcer using clinical features, imaging and the Boey score, and plan resuscitation, operative repair (open or laparoscopic) and selective non-operative management.`,
    `Manage upper gastrointestinal bleeding from peptic ulcer using the Glasgow–Blatchford and Rockall scores, the Forrest classification, endoscopic haemostasis, PPI therapy, transcatheter embolisation and surgery, and state the indications for each.`,
    `Assess and treat gastric outlet obstruction from peptic ulcer, including correction of hypochloraemic hypokalaemic metabolic alkalosis, exclusion of malignancy, endoscopic balloon dilatation and operative drainage or resection.`,
    `Compare the definitive ulcer operations (truncal, selective and highly selective vagotomy; antrectomy; Billroth I, Billroth II and Roux-en-Y reconstructions) and recognise and manage their long-term complications.`,
    `Prescribe appropriate H. pylori eradication and confirm its success after every ulcer operation, and adapt management to children, the elderly, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and the Changing Role of Surgery`,
      content: `A peptic ulcer is a defect of the gastric or duodenal mucosa at least 5 mm across (by endoscopic convention) that penetrates the muscularis mucosae. A shallower defect confined to the mucosa is an erosion; erosions do not scar and rarely bleed seriously. Ulcers occur wherever acid and pepsin bathe the mucosa: the stomach, the first part of the duodenum, the lower oesophagus, the jejunum at a gastrojejunal anastomosis (stomal or marginal ulcer), and heterotopic gastric mucosa in a Meckel's diverticulum.

The surgeon is concerned with three acute complications and one chronic indication, summarised below.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `- **Duodenal ulcer (DU):** almost always in the first part of the duodenum (the duodenal bulb, or cap), within 2–3 cm of the pylorus. Anterior ulcers tend to perforate; posterior ulcers tend to bleed (from the gastroduodenal artery) or penetrate the pancreas.
- **Gastric ulcer (GU):** commonest on the lesser curve near the incisura angularis, at the junction of acid-secreting body mucosa and antral mucosa. Every gastric ulcer must be biopsied because a gastric cancer can look like a benign ulcer and may even heal temporarily on PPI.
- **Refractory ulcer:** an ulcer that fails to heal after 8–12 weeks of adequate PPI therapy, or recurs despite eradication of H. pylori and withdrawal of NSAIDs.
- **Complicated ulcer:** an ulcer that has perforated, bled, penetrated a neighbouring organ or caused gastric outlet obstruction.
- **Stress ulceration:** acute, usually multiple, mucosal ulceration in critically ill patients, classically after major burns (Curling's ulcer) or head injury (Cushing's ulcer).`
        },
        {
          title: `Where surgery fits today`,
          content: `| Era | Main treatment | Role of surgery |
| --- | --- | --- |
| Before 1975 | Antacids, bland diet, rest | Elective vagotomy or gastrectomy for intractable pain was common |
| 1975–1990 | H2-receptor antagonists, then PPIs | Elective surgery declined sharply; emergency surgery unchanged |
| After 1990 | H. pylori eradication, PPIs | Surgery mainly for perforation, bleeding not controlled endoscopically, obstruction and suspected malignancy |

Three practical lessons follow from this history. First, an emergency operation for a complicated ulcer should usually be the simplest operation that saves life (patch the perforation, under-run the bleeding vessel), because eradication therapy afterwards will cure most ulcers. Second, the surgeon owns the patient's long-term outcome: failing to test for and treat H. pylori after a patch repair is a common cause of recurrent perforation. Third, definitive acid-reducing operations still have a place in carefully selected patients, particularly where H. pylori is absent, NSAIDs cannot be stopped, follow-up is unreliable, or obstruction has destroyed the pylorus.`
        }
      ]
    },
    {
      title: `Epidemiology and Aetiology`,
      content: `Peptic ulcer disease has a lifetime prevalence in the general population estimated at 5–10%, and its incidence has fallen in many high-income countries as H. pylori infection has declined with improved living conditions. In contrast, the proportion of ulcers caused by NSAIDs and aspirin has risen, especially in older people taking aspirin for cardiovascular prevention, often with anticoagulants or antiplatelet agents. The rate of complications, particularly bleeding in the elderly, has fallen much less than the rate of uncomplicated ulcers.`,
      subsections: [
        {
          title: `Helicobacter pylori`,
          content: `H. pylori is a spiral, flagellated, Gram-negative, microaerophilic bacterium that lives beneath the mucus layer of the gastric antrum. It produces urease, which splits urea into ammonia and carbon dioxide, buffering acid around the organism; this enzyme is the basis of the rapid urease (CLO) test and the urea breath test.

Antral-predominant infection suppresses somatostatin-producing D cells, which releases G cells from inhibition; gastrin rises, parietal cell mass and acid output increase, and acid spills into the duodenum. The duodenal bulb responds with gastric metaplasia, which H. pylori then colonises, and the inflamed metaplastic mucosa ulcerates. This is the mechanism of most duodenal ulcers. Corpus-predominant infection, by contrast, causes atrophic gastritis, low acid output, gastric ulcer and, in the long term, gastric adenocarcinoma and MALT lymphoma.

Infection is usually acquired in childhood by the faecal–oral or oral–oral route and persists for life unless treated. Prevalence is highest in low- and middle-income countries. Studies from Nigeria, using serology, stool antigen or biopsy, consistently report that a large majority of adults have been infected, although rates vary with the population and test used. Only a minority of infected people ever develop an ulcer, which reflects bacterial strain (for example cagA-positive strains), host genetics and environmental factors such as smoking.`
        },
        {
          title: `NSAIDs and aspirin`,
          content: `NSAIDs inhibit cyclo-oxygenase-1 (COX-1) in the gastric mucosa, reducing prostaglandins that maintain mucus and bicarbonate secretion, mucosal blood flow and epithelial renewal. They also injure the epithelium directly. The risk of an ulcer complication rises with:

- age over 65 years
- previous ulcer or ulcer bleeding (the strongest single predictor)
- high dose or more than one NSAID, including aspirin
- concurrent anticoagulants, antiplatelet agents, corticosteroids or selective serotonin reuptake inhibitors
- serious comorbidity
- coexisting H. pylori infection, which adds to the NSAID risk

NSAID ulcers are often silent until they bleed or perforate, because the drug also masks pain. In Nigerian practice, diclofenac, ibuprofen, piroxicam and combination analgesics are bought without prescription and taken for long periods for joint pains, back pain and fever; patients may not mention them unless asked specifically, so the history must name the drugs and ask about "pain tablets" and herbal preparations.`
        },
        {
          title: `Other causes and contributors`,
          content: `| Cause | Comment |
| --- | --- |
| Zollinger–Ellison syndrome | Gastrinoma (duodenum or pancreas); multiple, distal or recurrent ulcers, diarrhoea; about a quarter have MEN1 |
| Stress ulceration | Burns, head injury, sepsis, shock, mechanical ventilation, coagulopathy |
| Smoking | Impairs healing and increases recurrence and perforation; a strong association with perforation |
| Drugs other than NSAIDs | Corticosteroids (mainly with NSAIDs), bisphosphonates, potassium chloride tablets, some chemotherapy |
| Crack cocaine and methamphetamine | Juxtapyloric perforations in young users through vasoconstriction |
| Rare | Crohn's disease, cytomegalovirus or herpes infection in the immunosuppressed, systemic mastocytosis, idiopathic (H. pylori-negative, NSAID-negative) ulcer |

The idiopathic ulcer is becoming relatively more common as H. pylori declines; it is harder to heal, recurs more often and may justify long-term PPI therapy or, in selected patients, an acid-reducing operation.`
        }
      ]
    },
    {
      title: `Surgical Anatomy and Physiology`,
      content: `Successful ulcer surgery depends on precise anatomy: the arteries that bleed, the relations that make a posterior ulcer dangerous, and the vagal branches that the surgeon divides or preserves.`,
      subsections: [
        {
          title: `Blood supply of the stomach and duodenum`,
          content: `The stomach is supplied by all three branches of the coeliac trunk and has a rich anastomotic network, which is why it survives ligation of most of its named vessels.

- **Lesser curve:** the left gastric artery (from the coeliac trunk) and the right gastric artery (usually from the common or proper hepatic artery). Lesser-curve gastric ulcers bleed from branches of the left gastric artery.
- **Greater curve:** the right gastroepiploic (gastro-omental) artery, a terminal branch of the gastroduodenal artery, and the left gastroepiploic artery from the splenic artery.
- **Fundus:** the short gastric arteries from the splenic artery.
- **Gastroduodenal artery (GDA):** arises from the common hepatic artery, passes behind the first part of the duodenum, and divides into the right gastroepiploic and the superior pancreaticoduodenal arteries. A posterior duodenal ulcer erodes into the GDA and can bleed torrentially. Because the vessel is fed from above (hepatic) and below (pancreaticoduodenal arcade from the superior mesenteric artery), and has a transverse pancreatic branch, a single ligature is not enough: the three-point ligation described later is needed.`
        },
        {
          title: `Relations of the duodenal bulb`,
          content: `The first part of the duodenum is intraperitoneal for its first 2–3 cm (the bulb), then becomes retroperitoneal. Anteriorly lie the liver and gallbladder; posteriorly the GDA, the common bile duct and the head of the pancreas. A chronic posterior ulcer may therefore penetrate the pancreas, causing back pain and a raised amylase, and scarring may distort the bile duct. During a difficult duodenal closure or resection the common bile duct and ampulla are at risk, which is one reason why aggressive resection of a scarred duodenum is avoided in the emergency setting.`
        },
        {
          title: `Vagal anatomy for the ulcer surgeon`,
          content: `The vagi form the oesophageal plexus and pass through the hiatus as the anterior (left) and posterior (right) vagal trunks. Recall them by rotation of the gut: the left vagus becomes anterior, the right becomes posterior (the mnemonic "LARP").

- The anterior trunk gives a hepatic branch, which supplies the liver, gallbladder and pylorus, and the anterior nerve of Latarjet along the lesser curve.
- The posterior trunk gives a coeliac branch to the midgut and the posterior nerve of Latarjet.
- The nerves of Latarjet end in a "crow's foot" of branches at the incisura that supplies the antrum and pylorus and controls gastric emptying.
- The "criminal nerve of Grassi" is a branch of the posterior trunk to the fundus, high near the angle of His; missing it is a classic cause of incomplete vagotomy and ulcer recurrence.

Truncal vagotomy divides both trunks at the hiatus, removing vagal supply to the whole stomach (and the liver and midgut), so the pylorus fails to relax and a drainage procedure is essential. Highly selective vagotomy divides only the branches to the acid-secreting body and fundus, preserving the crow's foot so that antral motility and pyloric function are maintained.`
        },
        {
          title: `Physiology of acid secretion`,
          content: `Parietal cells in the body and fundus secrete hydrochloric acid through the H+/K+ ATPase (the proton pump), the final common pathway that PPIs block irreversibly. Three stimuli act on the parietal cell: acetylcholine (vagal, via M3 receptors), gastrin (from antral G cells, acting mainly indirectly via histamine release from enterochromaffin-like cells), and histamine (via H2 receptors). Somatostatin from D cells inhibits acid secretion when the antral pH falls.

Secretion occurs in cephalic (vagal), gastric (distension and protein stimulating gastrin) and intestinal phases. This physiology explains the logic of the classical operations: vagotomy removes the cephalic drive and reduces the parietal cell response to gastrin, while antrectomy removes the source of gastrin. Combining them (vagotomy and antrectomy) gives the lowest recurrence of any ulcer operation, at the price of more side effects.

Mucosal defence depends on the mucus–bicarbonate layer, tight epithelial junctions, rapid cell renewal, mucosal blood flow and prostaglandins. An ulcer forms when aggressive factors (acid, pepsin, bile) overcome these defences, which is why both acid suppression and removal of the injurious agent (H. pylori, NSAID) are needed.`
        }
      ]
    },
    {
      title: `Pathology and Classification of Ulcers`,
      content: `Chronic peptic ulcers have a characteristic structure: a punched-out defect with a floor of necrotic slough, beneath which lie a zone of granulation tissue and then dense fibrous scar that may replace the muscle coat. Arteries in the base become exposed and can erode (bleeding); full-thickness necrosis leads to perforation; and repeated cycles of healing and scarring near the pylorus cause stenosis.

Gastric ulcers are classified by the modified Johnson classification, which links site to acid output and therefore to the choice of operation when surgery is needed.`,
      subsections: [
        {
          title: `Modified Johnson classification`,
          content: `| Type | Site | Acid secretion | Operative implication |
| --- | --- | --- | --- |
| I | Lesser curve near the incisura, at the antrum–body junction | Normal or low | Distal gastrectomy including the ulcer; vagotomy not required |
| II | Gastric body ulcer with a coexisting duodenal ulcer | High | Distal gastrectomy with vagotomy |
| III | Prepyloric, within 2–3 cm of the pylorus | High | Behaves like DU; distal gastrectomy with vagotomy |
| IV | High on the lesser curve, near the gastro-oesophageal junction | Low | Excision with a tongue of lesser curve (Pauchet or Csendes type procedure) or local excision |
| V | Anywhere in the stomach | Variable | NSAID-induced; stop NSAID, medical therapy; surgery only for complications |

Types II and III behave as "acid" ulcers, like duodenal ulcers; types I and IV arise on a background of gastritis with low or normal acid.`
        },
        {
          title: `Duodenal versus gastric ulcer`,
          content: `| Feature | Duodenal ulcer | Gastric ulcer |
| --- | --- | --- |
| Typical age | Younger adults | Older adults |
| Acid output | Often high | Normal or low (types I and IV) |
| Pain pattern | Epigastric, relieved by food, wakes the patient at night | Epigastric, often worse with food; weight loss common |
| Risk of malignancy | Essentially nil | Must exclude cancer by multiple biopsies |
| Follow-up endoscopy | Not routinely needed if symptoms settle | Repeat endoscopy with biopsy to confirm healing |
| Common complication | Perforation (anterior), bleeding (posterior), stenosis | Bleeding (lesser curve), perforation |

A useful rule: a duodenal ulcer is never malignant, but a gastric ulcer is malignant until biopsy proves otherwise. A "benign-looking" gastric ulcer still needs several biopsies from the margins and base.`
        },
        {
          title: `The complications in outline`,
          content: `| Complication | Mechanism | Typical presentation | First-line treatment |
| --- | --- | --- | --- |
| Perforation | Full-thickness necrosis, usually anterior DU or prepyloric GU | Sudden severe epigastric pain, board-like rigidity | Resuscitation and operative closure |
| Bleeding | Erosion of an artery in the ulcer base | Haematemesis, melaena, shock | Endoscopic haemostasis and high-dose PPI |
| Penetration | Ulcer erodes into pancreas, liver or biliary tree | Constant back pain, loss of periodicity | Medical therapy; rarely surgery |
| Gastric outlet obstruction | Oedema, spasm and fibrotic stenosis of pylorus or bulb | Non-bilious vomiting, succussion splash, alkalosis | Decompression, correction, endoscopy, then dilatation or surgery |

Bleeding is the commonest complication; perforation carries the highest mortality of the common complications.`
        }
      ]
    },
    {
      title: `Clinical Assessment and Investigations`,
      content: `Uncomplicated PUD presents with dyspepsia: epigastric pain or burning, often related to meals and at night, with bloating and nausea. Clinical features cannot reliably separate ulcer from functional dyspepsia, gastritis or early cancer, so investigation is guided by age and by alarm features.`,
      subsections: [
        {
          title: `Alarm features that demand endoscopy`,
          content: `- unintentional weight loss
- dysphagia or odynophagia
- persistent vomiting
- gastrointestinal bleeding (haematemesis, melaena) or iron-deficiency anaemia
- an epigastric mass
- new dyspepsia in an older patient; the age threshold differs between guidelines (commonly 55 or 60 years in high-income guidance), and many clinicians in sub-Saharan Africa use a lower threshold because gastric cancer presents younger and later
- family history of upper gastrointestinal cancer

Patients without alarm features may be managed by a "test and treat" strategy for H. pylori, provided they are followed up and endoscoped if symptoms persist.`
        },
        {
          title: `Tests for H. pylori`,
          content: `| Test | Type | Strengths | Limitations |
| --- | --- | --- | --- |
| Urea breath test (13C or 14C) | Non-invasive | Most accurate non-invasive test; confirms eradication | Equipment cost; false negatives on PPI or antibiotics |
| Stool antigen test (monoclonal) | Non-invasive | Accurate, cheap, widely available; confirms eradication | False negatives on PPI, bismuth or antibiotics; active bleeding reduces accuracy |
| Serology (IgG) | Non-invasive | Unaffected by PPI or bleeding; useful after perforation or bleeding | Cannot distinguish past from current infection; useless to confirm eradication |
| Rapid urease (CLO) test | Endoscopic biopsy | Quick, cheap | False negatives on PPI, during bleeding, and with atrophy |
| Histology | Endoscopic biopsy | Also shows gastritis, atrophy, metaplasia, cancer | Requires pathologist; sampling error |
| Culture and sensitivity | Endoscopic biopsy | Guides antibiotics after treatment failure | Technically demanding; rarely available |

PPIs should be stopped for 2 weeks and antibiotics or bismuth for 4 weeks before a breath, stool or urease test, otherwise false negatives are common. In the bleeding or perforated patient, a negative test does not exclude infection; either repeat the test later or use serology.`
        },
        {
          title: `Endoscopy and other investigations`,
          content: `Oesophagogastroduodenoscopy (OGD) is the definitive investigation. It locates the ulcer, measures it, assesses stigmata of bleeding, allows biopsy of every gastric ulcer (at least four to seven biopsies from the margins and base), and obtains antral and body biopsies for H. pylori.

Other investigations depend on the presentation:

- **Full blood count:** iron-deficiency anaemia suggests chronic blood loss.
- **Urea, electrolytes and creatinine:** a raised urea out of proportion to creatinine suggests upper gastrointestinal bleeding (protein digestion and absorption); hypokalaemic hypochloraemic alkalosis suggests outlet obstruction.
- **Serum amylase or lipase:** to exclude pancreatitis in acute epigastric pain, remembering that amylase may be moderately raised in perforation.
- **Fasting serum gastrin:** for multiple, distal, refractory or recurrent ulcers, ulcers with diarrhoea, and before any elective acid-reducing operation, to exclude Zollinger–Ellison syndrome (taken off PPI where it is safe to do so, because PPIs raise gastrin).
- **Calcium:** hypercalcaemia suggests hyperparathyroidism and MEN1.
- **Contrast studies and CT:** used for perforation and obstruction, as described in later sections.`
        }
      ]
    },
    {
      title: `Medical Treatment Every Surgeon Must Prescribe`,
      content: `Medical treatment is part of surgical management. An emergency operation for a complicated ulcer deals with the complication; eradication of H. pylori, withdrawal of NSAIDs and acid suppression deal with the ulcer. Several randomised trials have shown that after simple closure of a perforated duodenal ulcer, eradicating H. pylori greatly reduces ulcer recurrence, so the old argument for adding a definitive operation at the emergency procedure has largely disappeared.`,
      subsections: [
        {
          title: `Acid suppression`,
          content: `- **Healing doses:** omeprazole 20–40 mg, lansoprazole 30 mg, pantoprazole 40 mg or esomeprazole 40 mg orally once daily, taken 30–60 minutes before breakfast, for 4–8 weeks (duodenal ulcer) or 8–12 weeks (gastric ulcer, large ulcers, or ulcers in patients who must continue NSAIDs).
- **After endoscopic haemostasis:** high-dose PPI, discussed in the bleeding section.
- **Maintenance:** long-term PPI for patients who must continue aspirin, antiplatelets or NSAIDs, those with idiopathic ulcers, and those whose H. pylori cannot be eradicated.
- **H2-receptor antagonists** heal ulcers less effectively and are now second-line.

Where an NSAID is unavoidable, use the lowest effective dose with a PPI; a COX-2 selective inhibitor plus PPI carries the lowest gastrointestinal risk but must be weighed against cardiovascular risk.`
        },
        {
          title: `Helicobacter pylori eradication`,
          content: `Choice of regimen depends on local antibiotic resistance. Clarithromycin resistance is rising worldwide and metronidazole resistance is reported to be high in Nigeria and many other African countries. The Maastricht VI/Florence consensus (2022) recommends 14-day regimens and favours bismuth quadruple therapy where clarithromycin resistance is high or unknown.

| Regimen | Components (adult doses) | Duration |
| --- | --- | --- |
| Bismuth quadruple | PPI twice daily + bismuth subcitrate 120 mg four times daily (or 240 mg twice daily) + tetracycline 500 mg four times daily + metronidazole 400–500 mg three or four times daily | 10–14 days |
| Clarithromycin triple | PPI twice daily + amoxicillin 1 g twice daily + clarithromycin 500 mg twice daily | 14 days; only where clarithromycin resistance is low or susceptibility proven |
| Amoxicillin-metronidazole triple | PPI twice daily + amoxicillin 1 g twice daily + metronidazole 400–500 mg twice daily | 14 days; in clarithromycin-resistant areas where bismuth is unavailable |
| Levofloxacin triple (rescue) | PPI twice daily + amoxicillin 1 g twice daily + levofloxacin 500 mg once daily (or 250 mg twice daily) | 10–14 days; second-line |

Penicillin-allergic patients receive a regimen without amoxicillin, for example bismuth quadruple therapy. Compliance is the commonest reason for failure, so explain the side effects (metallic taste, dark stools with bismuth, nausea) and the importance of completing the course.

Eradication must be confirmed with a urea breath test or monoclonal stool antigen test at least 4 weeks after finishing antibiotics and at least 2 weeks after stopping the PPI. Serology cannot be used for this purpose because antibodies persist for months to years.`
        },
        {
          title: `Refractory and recurrent ulcers`,
          content: `Before labelling an ulcer refractory and considering surgery, work through a checklist:

1. Was the patient taking the PPI correctly, at the right dose and time?
2. Has H. pylori truly been eradicated? Retest with breath or stool test.
3. Is the patient secretly taking NSAIDs or aspirin, or smoking?
4. Is the ulcer actually a cancer, lymphoma or Crohn's disease? Rebiopsy.
5. Is there a hypersecretory state? Measure fasting gastrin and, if needed, perform a secretin stimulation test.

Zollinger–Ellison syndrome should be suspected when ulcers are multiple, lie beyond the duodenal bulb or in the jejunum, recur after surgery, or are accompanied by diarrhoea or hypercalcaemia. A fasting gastrin more than ten times the upper limit of normal with a gastric pH below about two is strongly suggestive. Most gastrinomas lie in the "gastrinoma triangle" (bounded by the cystic and common bile duct junction, the junction of the second and third parts of the duodenum, and the junction of the neck and body of the pancreas). Treatment is high-dose PPI and, for sporadic localised tumours, surgical excision.`
        }
      ]
    },
    {
      title: `Perforated Peptic Ulcer: Diagnosis and Risk`,
      content: `Perforation is the most lethal common complication of PUD. Most perforations are anterior duodenal or prepyloric ulcers; gastric perforations are less common, occur in older patients and carry a higher mortality. Many patients have no prior history of dyspepsia, particularly NSAID users. In Nigerian and other West African series, perforated duodenal ulcer occurs predominantly in young and middle-aged men, and late presentation, often more than 24 hours after onset, is a recurring theme that drives much of the morbidity and mortality.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The classic presentation passes through three phases, although they blur in practice:

1. Chemical peritonitis (first hours): sudden, severe, constant epigastric pain, often remembered to the minute, spreading across the abdomen. The patient lies still, breathing shallowly. The abdomen is rigid ("board-like") with generalised tenderness, and shoulder-tip pain may occur from diaphragmatic irritation.
2. Apparent improvement (after some hours): peritoneal fluid dilutes the acid, pain may ease slightly and the patient may look deceptively better, a dangerous phase for the unwary.
3. Bacterial peritonitis and sepsis (after 12–24 hours): distension, ileus, fever, tachycardia, hypotension, oliguria and organ failure.

Signs include loss of liver dullness on percussion (free gas), absent bowel sounds, and, if fluid tracks down the right paracolic gutter, right iliac fossa tenderness that mimics appendicitis (Valentino's syndrome). Elderly patients, those on steroids and those who are obtunded may have remarkably few abdominal signs.`
        },
        {
          title: `Imaging`,
          content: `- **Erect chest radiograph:** the patient should sit upright for about 10 minutes before the film to allow gas to rise. Free gas under the diaphragm is seen in about three-quarters of perforations; its absence does not exclude the diagnosis. A left lateral decubitus abdominal film is an alternative in a patient who cannot sit up.
- **Supine abdominal film signs:** Rigler's sign (gas outlining both sides of the bowel wall), the falciform ligament sign and the football sign.
- **CT of the abdomen:** the most sensitive test; shows small volumes of free gas, free fluid, extraluminal oral contrast if given, and often the site of perforation (thickened duodenal wall with adjacent gas bubbles). It also excludes mimics such as pancreatitis and ruptured aortic aneurysm. It should be requested when the diagnosis is uncertain but must not delay surgery in a patient with obvious peritonitis and free gas.
- **Ultrasound:** in skilled hands detects free gas (enhanced peritoneal stripe with reverberation artefact) and free fluid, and is useful in pregnancy and in hospitals without CT.
- **Water-soluble contrast meal:** shows whether a perforation has sealed and is used when non-operative management is contemplated.`
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Distinguishing points |
| --- | --- |
| Acute pancreatitis | Pain radiating to the back, markedly raised lipase or amylase, no free gas |
| Acute cholecystitis | Right upper quadrant pain, Murphy's sign, ultrasound findings |
| Perforated appendix | Pain began periumbilically and moved to right iliac fossa; free gas uncommon |
| Ruptured abdominal aortic aneurysm | Older patient, shock, pulsatile mass, back pain |
| Inferior myocardial infarction | ECG changes, troponin; always do an ECG in epigastric pain |
| Perforated gastric cancer | Older patient, weight loss; diagnosed only by biopsy at surgery |
| Typhoid ileal perforation | Fever for 1–3 weeks before (perforation typically in the second or third week), perforation in the terminal ileum; common in Nigeria |

Typhoid perforation is an important differential in West Africa; the history of prolonged fever and the site of tenderness help, but both conditions produce free gas and peritonitis and both need laparotomy.`
        },
        {
          title: `Risk scoring`,
          content: `The Boey score assigns one point each for: major medical illness, preoperative shock (systolic blood pressure below 100 mmHg), and duration of perforation longer than 24 hours. Mortality rises steeply with each additional point, from very low with no risk factors to very high with all three. The Peptic Ulcer Perforation (PULP) score adds age, specific comorbidities (active malignancy or AIDS, cirrhosis, steroid use), ASA grade, raised creatinine, shock and delay, and performed somewhat better than Boey in its Danish derivation cohort, although validation elsewhere has been mixed. The ASA grade alone is also a strong predictor.

Delay is the most modifiable risk factor. A Danish nationwide cohort study found that each hour of delay from hospital admission to surgery was associated with a measurable fall in the probability of survival. Delays in Nigerian practice are often before arrival, but in-hospital delays (waiting for a radiograph, a theatre space or blood) must also be minimised.`
        }
      ]
    },
    {
      title: `Perforated Peptic Ulcer: Management`,
      content: `Management follows the sepsis principles of resuscitation, antibiotics and source control, then attention to the ulcer itself. The World Society of Emergency Surgery (WSES) guidelines (2020) provide a practical framework.`,
      subsections: [
        {
          title: `Resuscitation and preoperative care`,
          content: `1. Assess airway, breathing and circulation; give oxygen.
2. Insert two large-bore cannulae; send blood for full blood count, urea and electrolytes, creatinine, glucose, lactate, amylase, clotting, and group and save (or cross-match).
3. Give balanced crystalloid fluid to restore perfusion, guided by pulse, blood pressure, capillary refill, urine output and lactate.
4. Insert a urinary catheter and a nasogastric tube.
5. Give intravenous broad-spectrum antibiotics early, for example a third-generation cephalosporin with metronidazole, or amoxicillin-clavulanate, adjusted to local resistance patterns. Antifungal therapy may be considered in immunocompromised or very ill patients but is not routine.
6. Start intravenous PPI (for example pantoprazole or omeprazole 40 mg twice daily).
7. Provide analgesia; opioids do not mask signs enough to justify withholding them.
8. Obtain consent and proceed to theatre as soon as the patient is adequately resuscitated; do not wait for "complete" correction in a patient with ongoing sepsis.`
        },
        {
          title: `Operative repair of a duodenal perforation`,
          content: `Open repair through an upper midline incision remains standard in most Nigerian hospitals.

1. Aspirate the peritoneal fluid, send a sample for culture, and identify the perforation, usually an anterior, punched-out hole in the first part of the duodenum just beyond the pyloric vein of Mayo.
2. If the hole is small (generally below about 2 cm), place three or four interrupted full-thickness absorbable sutures (for example 2/0 or 3/0 polyglactin) across the perforation, passing well back from the friable edge and in the long axis of the duodenum so as not to narrow it.
3. Bring a pedicle of well-vascularised omentum over the perforation and tie the sutures loosely over it to hold it in place (the omental patch). Tying them too tightly strangles the omentum and cuts through the oedematous duodenum.
4. Test the repair, for example by instilling air or dilute methylene blue through the nasogastric tube.
5. Carry out a thorough peritoneal lavage with several litres of warm saline, clearing the subphrenic, subhepatic, paracolic and pelvic spaces.
6. Drains are commonly placed near the repair, although the evidence that they improve outcome is weak.
7. Close the abdomen with a mass closure; in gross contamination consider delayed primary closure of the skin.

Historically, Cellan-Jones described a pedicled omental repair in 1929, and Graham described plugging the hole with a free omental graft in 1937. In everyday language "Graham patch" is used for both, and either technique is acceptable.`
        },
        {
          title: `Gastric and giant perforations`,
          content: `A perforated gastric ulcer must be biopsied (or excised as a wedge) because a proportion are perforated carcinomas. Options include biopsy of the edge and omental patch repair, wedge excision and primary closure, or distal gastrectomy for large antral or prepyloric ulcers in a stable patient. If biopsy later shows cancer, a staged cancer resection can be planned once the patient has recovered.

Giant duodenal perforations (more than about 2–3 cm) cannot be closed safely by simple patch, and the leak rate is high. Options, chosen according to the patient's physiology and the surgeon's experience, include:

- an omental plug pushed into the lumen and secured with sutures
- a jejunal serosal patch
- pyloric exclusion (closure of the pylorus) with gastrojejunostomy, diverting gastric content from the repair
- distal gastrectomy with closure of the duodenal stump and Billroth II or Roux-en-Y reconstruction
- tube duodenostomy with wide drainage, as a damage-control manoeuvre

In a physiologically exhausted patient, damage-control principles apply: control contamination quickly, leave drains, and return to definitive surgery when the patient is stable.`
        },
        {
          title: `Laparoscopic repair`,
          content: `Laparoscopic repair with sutures and omental patch, followed by lavage, is now commonly performed in centres with expertise. Randomised trials and meta-analyses suggest less postoperative pain, fewer wound infections and a shorter hospital stay, with similar leak and mortality rates when performed by experienced surgeons, but operating times are longer and conversion is not uncommon.

Laparoscopy is best suited to haemodynamically stable patients with a Boey score of 0 or 1, a perforation smaller than about 1 cm and presentation within about 24 hours. Shock, a large perforation, dense adhesions, very late presentation and a posterior or gastric ulcer of uncertain nature favour open surgery. Pneumoperitoneum is poorly tolerated by patients in septic shock. The approach should be chosen by expertise and physiology, not fashion.`
        },
        {
          title: `Non-operative management`,
          content: `Many perforations seal spontaneously with omentum or the liver. In a randomised trial published in 1989, Crofts and colleagues treated patients initially with nasogastric aspiration, intravenous fluids, antibiotics and acid suppression (the Taylor method), and operated only on those who did not improve within 12 hours; about a quarter eventually required surgery, overall mortality was similar to immediate surgery, but patients over 70 years did poorly without surgery.

Non-operative management may therefore be considered in a carefully selected patient:

- young, fit and haemodynamically stable
- presenting early, with localised rather than generalised peritonitis
- with a water-soluble contrast study showing no leak
- in a hospital where frequent reassessment and immediate surgery are available

It is also a pragmatic choice in a patient who presents very late with a localised, walled-off collection and who is improving. Any deterioration (rising pulse, spreading peritonism, fever, rising lactate) mandates surgery. Non-operative management is a poor choice for the elderly, the septic and those with a gastric ulcer, which may be malignant.`
        },
        {
          title: `Postoperative care and follow-up`,
          content: `- Continue intravenous PPI until oral intake is established, then oral PPI for 8 weeks.
- Remove the nasogastric tube and resume oral intake as gastric function returns, often after 2–3 days; routine prolonged nil-by-mouth is unnecessary.
- Complete a short course of antibiotics in established peritonitis (about 4 days after adequate source control is supported by trial evidence in complicated intra-abdominal infection).
- Test for H. pylori (serology is acceptable in this setting, or biopsy at later endoscopy) and treat; studies show that eradication greatly reduces recurrent ulceration after patch repair.
- Stop NSAIDs; advise on smoking and alcohol.
- Arrange endoscopy at about 6–8 weeks for gastric ulcers to confirm healing and obtain biopsies.

Complications include leak from the repair (fever, peritonism, sepsis on the third to fifth postoperative days, needing reoperation or, rarely, percutaneous drainage of a localised collection), intra-abdominal abscess, wound infection and dehiscence, chest infection and, in the elderly, multiorgan failure.`
        }
      ]
    },
    {
      title: `Bleeding Peptic Ulcer`,
      content: `Peptic ulcer is the commonest cause of acute upper gastrointestinal bleeding (UGIB), which presents as haematemesis, coffee-ground vomit or melaena, or, with very brisk bleeding, as fresh blood per rectum with shock. About four in five ulcer bleeds stop spontaneously, but those that continue or rebleed carry a significant mortality, which is concentrated in elderly patients with comorbidity. Management is multidisciplinary: physician, endoscopist, surgeon, anaesthetist, haematology and, where available, interventional radiology.`,
      subsections: [
        {
          title: `Resuscitation and initial risk assessment`,
          content: `1. Resuscitate first: oxygen, two large-bore cannulae, crystalloid, and blood when indicated.
2. Use a restrictive transfusion strategy: transfuse red cells at a haemoglobin below about 7 g/dL, targeting 7–9 g/dL, with a higher threshold (about 8 g/dL) for patients with cardiovascular disease. The landmark trial by Villanueva and colleagues (2013) showed better survival and less rebleeding with this restrictive approach than with a liberal one, though patients with massive exsanguinating bleeding were excluded and need blood immediately.
3. Correct coagulopathy; manage anticoagulants and antiplatelets in discussion with the prescribing team (aspirin for secondary prevention is usually restarted early, as stopping it increases cardiovascular death).
4. Calculate the **Glasgow–Blatchford score** (urea, haemoglobin, systolic blood pressure, pulse, melaena, syncope, liver disease, cardiac failure) before endoscopy. A score of 0 (or 0–1 in some guidelines) identifies patients who can be managed as outpatients; higher scores predict the need for intervention.
5. Calculate the **Rockall score**, which uses age, shock and comorbidity before endoscopy and adds the endoscopic diagnosis and stigmata afterwards, to predict rebleeding and death.
6. Intravenous tranexamic acid is not recommended: the HALT-IT trial (2020) found no reduction in death and an increase in venous thromboembolic events.
7. Pre-endoscopic intravenous PPI may downstage lesions and is reasonable while waiting for endoscopy, but it must not delay endoscopy.
8. Intravenous erythromycin (250 mg given 30–120 minutes before endoscopy) improves visualisation by emptying the stomach of blood.`
        },
        {
          title: `Glasgow–Blatchford and Rockall scores in detail`,
          content: `Examiners expect candidates to know the components of both scores and when each is used.

| Glasgow–Blatchford item | Finding | Points |
| --- | --- | --- |
| Blood urea (mmol/L) | 6.5–7.9 / 8.0–9.9 / 10.0–24.9 / 25 or more | 2 / 3 / 4 / 6 |
| Haemoglobin, men (g/dL) | 12.0–12.9 / 10.0–11.9 / below 10 | 1 / 3 / 6 |
| Haemoglobin, women (g/dL) | 10.0–11.9 / below 10 | 1 / 6 |
| Systolic pressure (mmHg) | 100–109 / 90–99 / below 90 | 1 / 2 / 3 |
| Other markers | Pulse 100/min or more; melaena | 1 each |
| Other markers | Syncope; hepatic disease; cardiac failure | 2 each |

The Glasgow–Blatchford score (maximum 23) uses only clinical and laboratory data, so it is calculated at presentation. Its main value is at the low end: a score of 0 or 1 identifies patients who can usually be discharged for outpatient endoscopy.

| Rockall item | 0 points | 1 point | 2 points | 3 points |
| --- | --- | --- | --- | --- |
| Age | Below 60 years | 60–79 years | 80 years or more | Not used |
| Shock | None | Pulse over 100/min, systolic 100 mmHg or more | Systolic below 100 mmHg | Not used |
| Comorbidity | None major | Not used | Cardiac failure, ischaemic heart disease, other major illness | Renal failure, liver failure, disseminated malignancy |
| Diagnosis | Mallory–Weiss tear or no lesion | All other diagnoses | Upper gastrointestinal malignancy | Not used |
| Stigmata of recent haemorrhage | None or dark spot only | Not used | Blood, adherent clot, visible or spurting vessel | Not used |

The first three items give the pre-endoscopic Rockall score (maximum 7); adding the endoscopic items gives the complete score (maximum 11), which predicts rebleeding and mortality. The Glasgow–Blatchford score is better at predicting the need for intervention, and the complete Rockall score is better at predicting death.`
        },
        {
          title: `Endoscopy and the Forrest classification`,
          content: `Endoscopy should be performed within 24 hours of presentation, after resuscitation. Earlier is not automatically better: in a randomised trial by Lau and colleagues (2020), endoscopy within 6 hours in high-risk patients (Glasgow–Blatchford score 12 or more) did not reduce mortality compared with endoscopy at 6–24 hours, and ESGE advises against very early endoscopy before resuscitation. Patients who cannot be stabilised need immediate endoscopy, or radiological or surgical control, as part of resuscitation. Endoscopy identifies the lesion, defines the risk of rebleeding by the stigmata of recent haemorrhage, and delivers treatment.

| Forrest class | Endoscopic finding | Approximate rebleeding risk without endoscopic therapy | Endoscopic therapy |
| --- | --- | --- | --- |
| Ia | Active spurting bleeding | High (most continue to bleed) | Yes |
| Ib | Active oozing bleeding | High | Yes |
| IIa | Non-bleeding visible vessel | About 40–50% | Yes |
| IIb | Adherent clot | About 20–30% | Consider clot removal and treat underlying stigma |
| IIc | Flat pigmented spot | About 10% | No |
| III | Clean ulcer base | Below 5% | No; early feeding and discharge |

Endoscopic haemostasis uses dual therapy: dilute adrenaline injection (1:10,000) to slow bleeding, which must never be used alone, combined with a second modality, either thermal coagulation (heater probe, bipolar electrocoagulation) or mechanical through-the-scope clips. Over-the-scope clips and haemostatic powders (for example Hemospray) are used for difficult or recurrent bleeding, the powder as a temporary bridge.`
        },
        {
          title: `Post-endoscopic PPI and rebleeding`,
          content: `After successful endoscopic treatment of high-risk stigmata, give high-dose PPI for 72 hours: either an intravenous bolus of 80 mg (omeprazole, esomeprazole or pantoprazole) followed by an infusion of 8 mg per hour, or intermittent high-dose dosing (for example 40 mg intravenously twice daily or more often). Guidelines differ on whether infusion is superior; meta-analyses suggest intermittent high-dose PPI is not inferior. Then continue oral PPI twice daily for 2 weeks and once daily to complete healing.

Rebleeding (fresh haematemesis or melaena, falling haemoglobin, haemodynamic instability) occurs in a minority of patients. Risk factors include shock at presentation, a large ulcer (more than about 2 cm), a posterior duodenal ulcer (gastroduodenal artery) or a high lesser-curve gastric ulcer (left gastric artery), active bleeding at endoscopy, a low haemoglobin and serious comorbidity.

Management of rebleeding:

1. Resuscitate and repeat endoscopy with further haemostasis. A randomised trial by Lau and colleagues (1999) showed that repeat endoscopic treatment controlled bleeding in most patients with fewer complications than immediate surgery.
2. If repeat endoscopy fails, proceed to transcatheter arterial embolisation (TAE) where available, or surgery.
3. Routine "second-look" endoscopy is not recommended for all patients but may be used selectively.`
        },
        {
          title: `Embolisation versus surgery`,
          content: `Transcatheter arterial embolisation selectively catheterises the gastroduodenal or left gastric artery and occludes it with coils, particles or glue, often empirically if no extravasation is seen at the time of the study. It avoids laparotomy and is particularly valuable in elderly, comorbid patients. Observational studies and meta-analyses suggest similar mortality to surgery, with a higher rate of rebleeding but fewer complications. Ischaemia of the duodenum or stomach is rare because of the collateral circulation, but is more likely after previous gastric surgery.

**Indications for surgery** in bleeding peptic ulcer:

- haemodynamic instability despite vigorous resuscitation (exsanguinating bleeding), when endoscopy or TAE is not immediately available or has failed
- failure of endoscopic therapy, usually after two attempts, when TAE is not available or has failed
- perforation coexisting with bleeding
- a continued high transfusion requirement; older texts quote more than six units, but modern guidelines rely on the failure of endoscopic and radiological measures rather than a fixed number

In most Nigerian hospitals TAE is not available, so the surgeon must be ready to operate when endoscopy fails, and a timely decision is safer than a desperate operation on a patient who has had multiple rebleeds.`
        },
        {
          title: `Operating on a bleeding duodenal ulcer`,
          content: `1. Upper midline laparotomy; mobilise the duodenum by Kocher's manoeuvre.
2. Make a longitudinal incision across the pylorus into the first part of the duodenum (pyloroduodenotomy), keeping it short.
3. Control bleeding with a finger on the ulcer, clear the clot and identify the bleeding gastroduodenal artery in the posterior ulcer base.
4. Under-run the vessel using strong non-absorbable or slowly absorbable sutures on a heavy round-bodied needle: a suture superior and a suture inferior to the bleeding point, deep in the ulcer base, to ligate the GDA above and below, and a U-shaped suture medially to control the transverse pancreatic branch (three-point ligation). Take care not to pass sutures so deep that they catch the common bile duct, which lies close behind and to the right.
5. Close the pyloroduodenotomy transversely as a Heineke–Mikulicz pyloroplasty to avoid narrowing.
6. Take biopsies for H. pylori if not already done.

With effective eradication therapy and PPI, adding a vagotomy is generally unnecessary. In the rare patient with a giant posterior ulcer that cannot be secured, or uncontrolled rebleeding after under-running, partial gastrectomy with exclusion of the ulcer and careful duodenal stump closure may be required, but this carries a high mortality in the emergency setting.`
        },
        {
          title: `Operating on a bleeding gastric ulcer`,
          content: `Through an anterior gastrotomy, the ulcer is identified and the bleeding vessel under-run, and the ulcer is either excised (wedge excision of the lesser curve with biopsy) or, for a large antral or lesser-curve ulcer in a fit patient, included in a distal gastrectomy. A high lesser-curve ulcer bleeding from the left gastric artery may be controlled by under-running and ligation of the left gastric artery. Every gastric ulcer excised in this way must go for histology.

Other causes of upper gastrointestinal bleeding found at laparotomy should be remembered: Dieulafoy lesion (a large calibre submucosal artery, often high on the lesser curve, bleeding through a tiny mucosal defect), Mallory–Weiss tear, varices, and malignancy. On-table endoscopy helps if the source cannot be found.`
        }
      ]
    },
    {
      title: `Gastric Outlet Obstruction`,
      content: `Gastric outlet obstruction (GOO) results from a chronic duodenal or pyloric channel ulcer that has healed and scarred repeatedly, narrowing the pylorus or duodenal bulb, sometimes made worse by acute oedema and spasm from active ulceration. In high-income countries malignancy (gastric or pancreatic cancer) has overtaken peptic ulcer as the commonest cause of GOO in adults. In Nigerian practice both causes are common, and gastric cancer must always be excluded.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `- vomiting of large volumes of foul, non-bile-stained, partly digested food, often eaten a day or more earlier, with relief of fullness after vomiting
- a long history of ulcer-type pain, though pain may lessen as obstruction develops
- early satiety, weight loss, dehydration and malnutrition
- visible gastric peristalsis moving from left to right across the upper abdomen
- a succussion splash heard more than about 4 hours after the last meal or drink
- in established obstruction, tetany from alkalosis (Chvostek's and Trousseau's signs)

Weight loss and a short history favour malignancy; a long ulcer history favours benign stenosis, but the distinction can only be made reliably by endoscopy and biopsy.`
        },
        {
          title: `The metabolic disturbance`,
          content: `Repeated vomiting of gastric juice causes a **hypochloraemic, hypokalaemic metabolic alkalosis** with dehydration.

1. Loss of hydrogen and chloride ions in vomit produces alkalosis and hypochloraemia.
2. Initially the kidney excretes the excess bicarbonate as sodium bicarbonate, producing an alkaline urine.
3. As dehydration worsens, aldosterone drives sodium reabsorption in the distal tubule in exchange for potassium and hydrogen ions. Potassium is lost (hypokalaemia), and hydrogen ions are excreted despite systemic alkalosis, producing an acid urine: **paradoxical aciduria**.
4. Alkalosis reduces ionised calcium, causing tetany.

Correction requires intravenous 0.9% sodium chloride (which supplies the chloride the kidney needs to excrete bicarbonate) with generous potassium chloride added once urine output is established, guided by serial electrolytes. The alkalosis will not correct until the chloride and potassium deficits are replaced. Surgery should not proceed until the patient is rehydrated and the biochemistry is near normal.`
        },
        {
          title: `Investigation and initial treatment`,
          content: `1. Admit, rehydrate and correct electrolytes as above.
2. Pass a wide-bore nasogastric tube and aspirate and wash out the stomach (gastric lavage) to remove food residue; continue decompression for several days, which allows the atonic, dilated stomach to recover tone and the acute oedematous element of the stenosis to settle.
3. Give intravenous PPI.
4. Start nutritional support: nasojejunal feeding passed through the stenosis endoscopically, or parenteral nutrition where available, for malnourished patients.
5. Perform endoscopy once the stomach is clean, with biopsies from the stenosis and any ulcer to exclude malignancy, and test for H. pylori.
6. A barium meal or CT may define the anatomy; CT also stages a malignancy and shows extrinsic compression (for example by a pancreatic mass).

Some patients improve considerably with decompression, PPI and eradication alone when oedema rather than fibrosis is the main cause.`
        },
        {
          title: `Endoscopic dilatation and surgery`,
          content: `Endoscopic balloon dilatation of a benign stenosis is the first-line intervention in many centres. Several sessions are often needed, and long-term success is better when H. pylori is eradicated and NSAIDs are stopped. Perforation is the main complication. Long, tight or tortuous stenoses and those that recur after two or three dilatations respond poorly and should be offered surgery.

| Operation | Principle | Comment |
| --- | --- | --- |
| Truncal vagotomy and gastrojejunostomy | Bypasses the stenosis and reduces acid | Simple, avoids the scarred duodenum; open or laparoscopic |
| Truncal vagotomy and antrectomy | Removes the stenosis and the gastrin source | Lowest recurrence; Billroth I if duodenum allows, otherwise Billroth II or Roux-en-Y |
| Gastrojejunostomy alone | Bypass only | Reasonable with reliable PPI and eradication, but risk of stomal ulcer |
| Pyloroplasty (Finney or Jaboulay) | Widens the outlet | Difficult when the bulb is densely scarred |

Highly selective vagotomy with dilatation has been used but has a high failure rate in established stenosis. In the presence of a scarred, inflamed duodenum, gastrojejunostomy is often safer than resection, which risks a difficult duodenal stump closure and injury to the bile duct.`
        }
      ]
    },
    {
      title: `Definitive Ulcer Operations`,
      content: `Definitive operations aim to reduce acid secretion permanently, remove the ulcer-bearing area, or both. Although rarely performed now, they must be understood because they are still needed in selected patients and because their consequences are encountered for decades after the original operation.

Current indications for elective definitive surgery include: gastric outlet obstruction not responding to dilatation; refractory ulcers after exclusion of non-compliance, persisting H. pylori, NSAID use and hypersecretory states; gastric ulcers in which malignancy cannot be excluded; and, occasionally, recurrent complications in patients who cannot take long-term medical therapy.`,
      subsections: [
        {
          title: `Vagotomy`,
          content: `| Procedure | Nerves divided | Drainage needed? | Ulcer recurrence (classical figures) | Side effects |
| --- | --- | --- | --- | --- |
| Truncal vagotomy | Both trunks at the hiatus | Yes (pyloroplasty or gastrojejunostomy) | Around 10% | Diarrhoea, dumping, gallstones |
| Selective vagotomy | All gastric branches, sparing hepatic and coeliac branches | Yes | Similar to truncal | Less diarrhoea; rarely performed |
| Highly selective (proximal gastric, parietal cell) vagotomy | Branches to body and fundus only; crow's foot preserved | No | About 10–15%, operator-dependent | Fewest side effects; lesser-curve necrosis rare |
| Truncal vagotomy and antrectomy | Both trunks plus resection of antrum | Reconstruction | About 1–2% | Highest operative risk and more post-gastrectomy symptoms |

The trade-off is classic: the operations with the lowest recurrence carry the highest risk of side effects and operative mortality, and those with the fewest side effects recur most often. Posterior truncal vagotomy with anterior seromyotomy (the Taylor procedure) and laparoscopic vagotomy are variants used by enthusiasts.`
        },
        {
          title: `Gastric resection and reconstruction`,
          content: `Distal gastrectomy removes the antrum (antrectomy, about 30–40% of the stomach) or more (subtotal gastrectomy). Reconstruction restores continuity in one of three ways:

- **Billroth I:** gastroduodenal anastomosis. Most physiological, with less dumping and no afferent loop, but requires a mobile, healthy duodenum and is unsuitable when the bulb is scarred.
- **Billroth II (Polya):** closure of the duodenal stump and gastrojejunostomy with a loop of jejunum, creating afferent and efferent limbs. Used when the duodenum is scarred; allows wider resection. Complications include duodenal stump leak, afferent and efferent loop syndromes, and bile reflux gastritis.
- **Roux-en-Y gastrojejunostomy:** the jejunum is divided, the distal limb anastomosed to the stomach, and the proximal limb joined to the jejunum about 40–60 cm downstream. Prevents bile reflux but can cause Roux stasis syndrome and predisposes to stomal ulceration if vagotomy is incomplete.

The duodenal stump in a Billroth II or Roux reconstruction is the most dangerous point: leak causes peritonitis and fistula. Where the duodenum is severely scarred, options include a Nissen-type closure of the stump onto the ulcer base, or tube duodenostomy to create a controlled fistula.`
        },
        {
          title: `Operative principles common to all ulcer surgery`,
          content: `- Resuscitate and correct metabolic derangement before elective or semi-urgent surgery.
- Biopsy every gastric ulcer and every stenosis.
- In emergencies, choose the operation that controls the problem with the lowest risk; definitive surgery can follow if needed.
- Avoid dissecting a densely scarred, inflamed duodenum; bypass or exclusion is often safer.
- Protect the common bile duct, the ampulla and the pancreas.
- Check vagotomy completeness by inspecting the oesophagus for residual nerve fibres, especially posteriorly (criminal nerve of Grassi).
- Ensure H. pylori eradication and NSAID avoidance afterwards whatever operation is done.`
        }
      ]
    },
    {
      title: `Complications of Ulcer Surgery`,
      content: `Early complications include those of any laparotomy (bleeding, wound infection, chest infection, venous thromboembolism) and some that are specific: anastomotic or duodenal stump leak, delayed gastric emptying, and, after highly selective vagotomy, lesser-curve necrosis. Late sequelae are numerous and were a major burden in the era of frequent gastric surgery; patients from that era still attend clinics.`,
      subsections: [
        {
          title: `Dumping syndromes`,
          content: `| Feature | Early dumping | Late dumping |
| --- | --- | --- |
| Timing | Within about 30 minutes of a meal | About 1–3 hours after a meal |
| Mechanism | Rapid entry of hyperosmolar chyme into the small bowel draws fluid into the lumen; release of vasoactive gut hormones | Rapid carbohydrate absorption causes hyperglycaemia, an exaggerated insulin response and then reactive hypoglycaemia |
| Symptoms | Abdominal fullness, cramps, diarrhoea, palpitations, sweating, flushing, faintness | Sweating, tremor, confusion, hunger, faintness |
| Management | Small frequent dry meals, fluids between meals, avoid simple sugars, lie down after meals; octreotide for severe cases | Dietary measures, complex carbohydrates, eat sugar when symptoms start; acarbose or octreotide |

Most patients improve with time and dietary advice. Surgical revision (for example conversion to Roux-en-Y or reversal of a gastrojejunostomy) is reserved for rare intractable cases.`
        },
        {
          title: `Loop syndromes and bile reflux`,
          content: `- **Afferent loop syndrome** occurs after Billroth II when the afferent limb kinks, is too long or is obstructed. Acute complete obstruction is a closed-loop emergency with pain, raised amylase and risk of perforation or duodenal stump blow-out. Chronic partial obstruction causes postprandial pain relieved by projectile bilious vomiting without food. Treatment is surgical: conversion to Roux-en-Y or enteroenterostomy (Braun).
- **Efferent loop obstruction** causes bilious vomiting containing food and is often due to adhesions or internal herniation.
- **Bile reflux gastritis** causes constant epigastric burning pain and bilious vomiting not relieved by vomiting, with endoscopic evidence of bile-stained, inflamed mucosa. Medical treatment (ursodeoxycholic acid, prokinetics) is usually disappointing; the definitive treatment is conversion to a Roux-en-Y with a long Roux limb (about 45–60 cm).`
        },
        {
          title: `Other late sequelae`,
          content: `- **Post-vagotomy diarrhoea:** episodic and sometimes severe, after truncal vagotomy; codeine, loperamide or cholestyramine help.
- **Recurrent (stomal or marginal) ulcer:** consider incomplete vagotomy, retained antrum, persistent H. pylori, NSAIDs, smoking and gastrinoma. Investigate with endoscopy, gastrin measurement and H. pylori testing.
- **Nutritional deficiencies:** iron-deficiency anaemia (reduced acid and duodenal bypass), vitamin B12 deficiency (loss of intrinsic factor after extensive resection), folate deficiency, osteoporosis and osteomalacia from calcium and vitamin D malabsorption, and weight loss. Monitor blood count, B12, ferritin and bone health.
- **Gallstones:** more frequent after truncal vagotomy because of gallbladder denervation.
- **Gastric stump carcinoma:** the risk rises after 15–20 years, especially after Billroth II; investigate new dyspepsia, anaemia or weight loss in such patients by endoscopy.`
        }
      ]
    },
    {
      title: `Special Patient Groups`,
      content: `Peptic ulcer complications in children, the elderly and pregnant women differ in cause, presentation and management, and each group has its own traps.`,
      subsections: [
        {
          title: `Children`,
          content: `Peptic ulcers are uncommon in children. Primary ulcers in older children and adolescents are mostly duodenal and associated with H. pylori, whose prevalence is high among Nigerian children. Secondary ulcers occur in neonates and sick children with sepsis, burns, head injury or shock, and with NSAIDs or corticosteroids. Children present with vague abdominal pain, vomiting, anaemia or bleeding; perforation is rare but well described, and diagnosis is often delayed.

Management follows the adult principles with paediatric doses: endoscopy by an experienced paediatric endoscopist, weight-based PPI and eradication regimens (tetracycline is avoided under 8 years), and conservative surgery (simple patch for perforation, under-running for bleeding). Major gastric resection is almost never indicated. Remember that "hypertrophic pyloric stenosis" in infancy is a different, non-ulcer cause of gastric outlet obstruction and also causes hypochloraemic alkalosis.`
        },
        {
          title: `The elderly`,
          content: `Older patients bear most of the mortality from ulcer bleeding and perforation. They are more likely to take NSAIDs, aspirin, anticoagulants and antiplatelets, to have serious cardiac, respiratory and renal disease, and to present atypically: perforation may cause little pain or guarding, and bleeding may present as collapse, confusion or angina. Free gas may be the only clue, so imaging should be liberal.

Practical points:

- decide early and involve senior surgeons and anaesthetists
- prefer endoscopic and radiological control of bleeding when possible, but do not allow repeated rebleeding without a decision on surgery
- non-operative management of perforation does poorly in those over 70 years
- weigh frailty, the patient's wishes and realistic outcomes; palliative care is appropriate for some
- restart cardioprotective aspirin early, with PPI cover, after bleeding has been controlled`
        },
        {
          title: `Critically ill patients and stress ulceration`,
          content: `Stress-related mucosal damage occurs in patients with shock, sepsis, major burns, head injury, coagulopathy or prolonged mechanical ventilation, and is the commonest reason surgeons meet upper gastrointestinal bleeding on the intensive care unit. Clinically important bleeding is now uncommon with modern resuscitation and early enteral feeding.

Pharmacological prophylaxis with a PPI or H2-receptor antagonist reduces clinically important bleeding in high-risk patients, but large trials (for example SUP-ICU, 2018, and REVISE, 2024) have not shown a reduction in mortality, and concerns about pneumonia and Clostridioides difficile infection have not been settled. A reasonable approach is to give prophylaxis to high-risk patients (mechanical ventilation, coagulopathy, shock, major burns or head injury, previous ulcer bleeding), to stop it when the risk has passed, and not to continue it routinely after discharge from the unit. Established bleeding from stress ulceration is managed endoscopically; surgery is a last resort because the lesions are diffuse.`
        },
        {
          title: `Pregnancy`,
          content: `Peptic ulcer symptoms often improve in pregnancy, and complicated ulcers are rare, but when they occur diagnosis is delayed because nausea, vomiting and epigastric pain are attributed to pregnancy, hyperemesis or pre-eclampsia (HELLP syndrome). Perforation in pregnancy carries a high maternal and fetal mortality, largely because of this delay.

- Endoscopy is safe in pregnancy when indicated, with fetal monitoring and left lateral tilt in later pregnancy.
- An erect chest radiograph with abdominal shielding gives a very small fetal dose and should not be withheld when perforation is suspected; ultrasound and MRI are alternatives.
- PPIs (omeprazole has the most data) and H2-receptor antagonists are considered acceptable when needed.
- Defer H. pylori eradication until after delivery (tetracycline and bismuth are avoided).
- Surgical principles are unchanged: resuscitate, operate, patch or under-run, with the obstetric team present and the uterus displaced to the left.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on peptic ulcer surgery comes from well-resourced health systems. In many Nigerian and West African hospitals, the surgeon must make sound decisions with limited endoscopy, no interventional radiology, a scarce blood supply and patients who present late and pay out of pocket.`,
      subsections: [
        {
          title: `Perforation in low-resource practice`,
          content: `- Diagnosis is usually clinical plus an erect chest radiograph; ultrasound helps where CT is unavailable or unaffordable.
- Most patients present late with established bacterial peritonitis, often with acute kidney injury. Aggressive resuscitation, early antibiotics and surgery without avoidable delay save lives.
- Simple closure with an omental patch and thorough lavage is the operation of choice. Definitive surgery at the time of perforation adds risk and is rarely justified.
- Non-operative management is unsafe where close monitoring and rapid return to theatre cannot be guaranteed.
- Because breath and stool tests may be unavailable or costly, serology or empirical eradication therapy after perforation is reasonable in a high-prevalence population, accepting that confirmation of eradication may be impossible.
- Counsel on NSAIDs and smoking, and use the opportunity to educate patients about over-the-counter analgesics.`
        },
        {
          title: `Bleeding and obstruction without full resources`,
          content: `- Use the Glasgow–Blatchford score to identify low-risk patients and conserve beds and blood.
- Organise endoscopy within 24 hours where at all possible, even if this means transfer; liaise early with the endoscopy unit.
- Where endoscopy fails or is unavailable and the patient continues to bleed, surgery is the definitive option; operate before the patient is in extremis.
- Blood is often scarce: use restrictive transfusion thresholds, encourage family donation through the blood bank, and correct coagulopathy.
- For gastric outlet obstruction, prolonged nasogastric decompression and correction of electrolytes in the ward are achievable everywhere; biopsy is essential before surgery because gastric cancer is common. Truncal vagotomy with gastrojejunostomy is a reliable, relatively safe operation that a general surgeon can perform with basic instruments.
- Nutritional rehabilitation before elective surgery reduces complications in the wasted patient.`
        },
        {
          title: `Systems and prevention`,
          content: `Reducing the burden of complicated ulcer in Nigeria depends as much on prevention as on surgery. Useful steps include regulating over-the-counter NSAID sales, educating patients and pharmacists about NSAID risks, prescribing PPI cover for high-risk NSAID users, wider access to H. pylori testing and appropriate eradication regimens, and earlier referral from primary care. Locally, hospitals can improve outcomes by agreeing a pathway for the acute abdomen that reduces in-hospital delay, a rota for emergency endoscopy, and audit of mortality and complications using standard scores such as Boey and Rockall.`
        }
      ]
    },
    {
      title: `Prognosis and Summary of Management Pathways`,
      content: `The outlook for uncomplicated peptic ulcer is excellent: eradication of H. pylori and avoidance of NSAIDs cure most patients. The prognosis of complicated ulcer depends mainly on the patient's age and comorbidity, the presence of shock, and delay to treatment. Mortality from perforation and from bleeding remains substantial in elderly, comorbid patients and in those who present late, and these are precisely the factors that surgeons can influence by prompt decision-making.`,
      subsections: [
        {
          title: `Pathways at a glance`,
          content: `| Problem | First steps | Definitive measure | After discharge |
| --- | --- | --- | --- |
| Perforated DU | Resuscitation, antibiotics, PPI, erect chest film or CT | Omental patch repair (open or laparoscopic) and lavage | Eradicate H. pylori, stop NSAIDs, PPI 8 weeks |
| Perforated GU | As above | Biopsy or excise ulcer with repair, or resection | Histology review, endoscopy to confirm healing |
| Bleeding ulcer | Resuscitation, Glasgow–Blatchford score, restrictive transfusion | Endoscopic dual therapy, high-dose PPI; TAE or surgery for failure | Eradicate H. pylori, review antithrombotics |
| Outlet obstruction | Rehydration with saline and potassium, nasogastric decompression, PPI | Endoscopy and biopsy, balloon dilatation; surgery if dilatation fails | Eradicate H. pylori, nutrition |
| Refractory ulcer | Check compliance, H. pylori, NSAIDs, malignancy, gastrin | Medical therapy; surgery in selected cases | Long-term follow-up |`
        }
      ]
    }
  ],

  keyPoints: [
    `H. pylori infection and NSAIDs (including aspirin) cause most peptic ulcers; eradicating H. pylori and stopping NSAIDs cures most ulcers, so emergency surgery should usually be the simplest operation that deals with the complication.`,
    `Anterior duodenal ulcers tend to perforate; posterior duodenal ulcers tend to bleed from the gastroduodenal artery or penetrate the pancreas.`,
    `Every gastric ulcer must be biopsied, at endoscopy and at operation, because a gastric cancer can mimic a benign ulcer.`,
    `An erect chest radiograph shows free gas in about three-quarters of perforations; CT is more sensitive and should be used when the diagnosis is uncertain but must not delay surgery for obvious peritonitis.`,
    `The Boey score (major medical illness, shock, perforation over 24 hours) predicts mortality in perforated ulcer; delay to surgery is the most modifiable risk factor.`,
    `Omental patch repair with thorough peritoneal lavage is the standard operation for perforated duodenal ulcer; laparoscopic repair suits stable, early patients with small perforations.`,
    `Non-operative management of perforation is reserved for stable, young patients with a sealed perforation in hospitals able to operate at once if they deteriorate; it does poorly in patients over 70 years.`,
    `In ulcer bleeding, resuscitate with a restrictive transfusion strategy (haemoglobin threshold about 7 g/dL, higher in cardiovascular disease), score with Glasgow–Blatchford and Rockall, and endoscope within 24 hours.`,
    `Forrest Ia, Ib and IIa lesions need endoscopic dual therapy followed by high-dose PPI for 72 hours; adrenaline injection must never be used alone.`,
    `Failure of endoscopic therapy after two attempts leads to transcatheter embolisation or surgery; for a bleeding posterior DU the operation is pyloroduodenotomy and three-point ligation of the gastroduodenal artery.`,
    `Gastric outlet obstruction causes a hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium chloride before any intervention; malignancy must be excluded by biopsy.`,
    `Every patient operated on for a peptic ulcer complication needs H. pylori testing and treatment, with eradication confirmed by breath or stool test where possible.`,
  ],

  examTips: [
    `When asked about a perforated duodenal ulcer, structure the answer as resuscitation, diagnosis, risk stratification, operation and postoperative eradication therapy; examiners penalise candidates who omit H. pylori treatment.`,
    `Draw the arterial supply of the stomach and duodenum, and be able to explain why the gastroduodenal artery needs ligation above, below and medially (transverse pancreatic branch) and which structure (the common bile duct) is at risk.`,
    `Explain paradoxical aciduria step by step, and state why saline with potassium, not dextrose, corrects the alkalosis; this is a favourite viva question.`,
    `Know the Forrest classification with management for each class, and the components of the Glasgow–Blatchford and Rockall scores, including which score is used before and which after endoscopy.`,
    `Be able to compare vagotomies in a table (nerves divided, need for drainage, recurrence, side effects) and to describe Billroth I, Billroth II and Roux-en-Y reconstructions with their specific complications.`,
    `In the fellowship examination, discuss how you would manage these conditions in a Nigerian hospital without CT, interventional radiology or 24-hour endoscopy; examiners expect a safe, pragmatic plan, not only the textbook ideal.`,
  ],

  clinicalPearls: [
    `A patient who looks "better" a few hours after sudden severe epigastric pain may be in the lull between chemical and bacterial peritonitis; reassess rather than send home.`,
    `Right iliac fossa pain and tenderness with free gas on the chest film may be a perforated duodenal ulcer, with fluid tracking down the right paracolic gutter, rather than appendicitis.`,
    `Always perform an ECG in an older patient with epigastric pain: inferior myocardial infarction mimics perforation, and a laparotomy is dangerous in a patient with acute coronary syndrome.`,
    `When tying the omental patch sutures, tie them just tight enough to hold the omentum; strangling the omentum or cutting through the oedematous duodenum causes leaks.`,
    `A urea that has risen out of proportion to creatinine in a patient with melaena suggests a significant upper gastrointestinal bleed even when the haemoglobin has not yet fallen.`,
    `In a bleeding posterior duodenal ulcer, a finger pressed into the ulcer base buys time to clear the field and place accurate sutures; blind deep stitching risks the common bile duct.`,
    `Recurrent ulcer after any ulcer operation should prompt a fasting gastrin: Zollinger–Ellison syndrome often reveals itself by defeating previous surgery.`,
    `In gastric outlet obstruction, a wide-bore nasogastric tube and gastric washouts for several days make endoscopy possible and safe, and allow the atonic stomach to recover tone before surgery.`,
  ],

  commonMistakes: [
    `Excluding perforation because the erect chest radiograph shows no free gas; about a quarter of perforations show none, and CT or a contrast study is needed if suspicion remains.`,
    `Delaying surgery in a patient with obvious peritonitis while waiting for additional imaging or for complete correction of physiology, when ongoing sepsis can only be controlled in theatre.`,
    `Discharging a patient after patch repair or under-running without testing for and treating H. pylori and without stopping NSAIDs, leading to recurrent ulceration and complications.`,
    `Closing a perforated gastric ulcer without biopsy, missing a perforated gastric carcinoma.`,
    `Using adrenaline injection alone for a bleeding ulcer, which has a high rebleeding rate compared with dual therapy.`,
    `Giving tranexamic acid routinely for upper gastrointestinal bleeding, which the HALT-IT trial showed does not reduce death and increases venous thromboembolism.`,
    `Correcting the metabolic alkalosis of gastric outlet obstruction with dextrose or without adequate potassium, or rushing to surgery before the biochemistry is corrected.`,
    `Attempting an extensive dissection of a densely scarred duodenum in an emergency, risking stump leak and bile duct injury, when a simpler bypass or exclusion would be safer.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the stomach and duodenum.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Lanas A, Chan FKL. Peptic ulcer disease. Lancet. 2017;390(10094):613–624.`,
    `Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World Journal of Emergency Surgery. 2020;15:3.`,
    `Malfertheiner P, Megraud F, Rokkas T, et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut. 2022;71:1724–1762.`,
    `Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. American Journal of Gastroenterology. 2021;116(5):899–917.`,
    `Gralnek IM, Stanley AJ, Morris AJ, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): European Society of Gastrointestinal Endoscopy (ESGE) Guideline, update 2021. Endoscopy. 2021;53(3):300–332.`,
    `Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. New England Journal of Medicine. 2013;368:11–21.`,
    `HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395:1927–1936.`,
    `Lau JYW, Sung JJY, Lam YH, et al. Endoscopic retreatment compared with surgery in patients with recurrent bleeding after initial endoscopic control of bleeding ulcers. New England Journal of Medicine. 1999;340:751–756.`,
    `Crofts TJ, Park KGM, Steele RJC, Chung SSC, Li AKC. A randomized trial of nonoperative treatment for perforated peptic ulcer. New England Journal of Medicine. 1989;320:970–973.`,
    `Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Annals of Surgery. 1987;205(1):22–26.`,
    `Ng EKW, Lam YH, Sung JJY, et al. Eradication of Helicobacter pylori prevents recurrence of ulcer after simple closure of duodenal ulcer perforation: randomized controlled trial. Annals of Surgery. 2000;231(2):153–158.`,
    `Buck DL, Vester-Andersen M, Møller MH. Surgical delay is a critical determinant of survival in perforated peptic ulcer. British Journal of Surgery. 2013;100(8):1045–1049.`,
    `Lau JYW, Yu Y, Tang RSY, et al. Timing of endoscopy for acute upper gastrointestinal bleeding. New England Journal of Medicine. 2020;382:1299–1308.`,
    `Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356:1318–1321.`,
    `Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38:316–321.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old okada rider presents 30 hours after sudden severe epigastric pain. He has taken diclofenac tablets for back pain for months. Pulse is 124/min, blood pressure 86/50 mmHg despite 2 L of crystalloid, and the abdomen is rigid. He has no known chronic illness. What is his Boey score?`,
      options: [
        `1`,
        `2`,
        `3`,
        `0`,
        `4`
      ],
      correctAnswer: 1,
      explanation: `The Boey score gives one point each for major medical illness, preoperative shock (systolic pressure below 100 mmHg) and perforation lasting more than 24 hours. This man has shock and a 30-hour history, but no major medical illness, so he scores 2. NSAID use and tachycardia are not components of the score. A score of 3 would require a major comorbidity, and the maximum possible score is 3, so 4 is impossible. His score predicts substantial mortality, mandating rapid resuscitation and surgery.`
    },
    {
      id: 'q2',
      question: `A 42-year-old man has had sudden epigastric pain for 6 hours with a rigid abdomen. He sat upright for only one minute for an erect chest radiograph, which shows no free gas. Lipase is normal and the ECG is normal. What is the most appropriate next step?`,
      options: [
        `Discharge with oral PPI and review in clinic`,
        `Admit for observation and repeat the chest film in 24 hours`,
        `Perform an urgent upper endoscopy to look for an ulcer`,
        `Obtain a CT scan of the abdomen`,
        `Start a nasogastric tube and treat conservatively without imaging`
      ],
      correctAnswer: 3,
      explanation: `About a quarter of perforations show no free gas on the erect chest film, especially if the patient has not sat up long enough. With a rigid abdomen and a normal lipase and ECG, CT is the most sensitive way to confirm free gas and identify the site. Discharge is dangerous. Waiting 24 hours allows bacterial peritonitis to develop. Endoscopy insufflates air and can worsen a perforation, so it is contraindicated when perforation is suspected. Conservative treatment without a diagnosis is unsafe.`
    },
    {
      id: 'q3',
      question: `At laparotomy for perforated duodenal ulcer in a 28-year-old man, you find a 6 mm anterior perforation in the first part of the duodenum with moderate contamination. He is stable. Which operation is most appropriate?`,
      options: [
        `Suture closure with an omental patch and thorough peritoneal lavage`,
        `Truncal vagotomy and antrectomy with Billroth I reconstruction`,
        `Highly selective vagotomy and omental patch`,
        `Pyloric exclusion and gastrojejunostomy`,
        `Distal gastrectomy with Billroth II reconstruction`
      ],
      correctAnswer: 0,
      explanation: `A small anterior duodenal perforation is best managed by suture closure with an omental patch and thorough lavage, followed by H. pylori eradication and NSAID avoidance, which prevent most recurrences. Definitive acid-reducing operations such as vagotomy with antrectomy or highly selective vagotomy add risk without benefit in the eradication era. Pyloric exclusion and distal gastrectomy are reserved for giant perforations that cannot be closed safely, not a 6 mm defect.`
    },
    {
      id: 'q4',
      question: `A 65-year-old woman undergoes patch repair of a perforated prepyloric ulcer. Five days later she is discharged on oral omeprazole. Six months later she perforates again. What omission most likely contributed to the recurrence?`,
      options: [
        `Failure to place an abdominal drain at the first operation`,
        `Failure to perform a truncal vagotomy at the first operation`,
        `Failure to give intravenous PPI for longer than 72 hours`,
        `Failure to use non-absorbable sutures for the repair`,
        `Failure to test for and eradicate H. pylori and to stop NSAIDs`
      ],
      correctAnswer: 4,
      explanation: `Randomised evidence shows that eradicating H. pylori after simple closure of a perforated ulcer markedly reduces recurrence, and NSAID withdrawal removes the other major cause. Discharging the patient without testing and treating is the commonest avoidable reason for recurrence. Adding vagotomy at emergency surgery is no longer recommended because eradication achieves the same with less risk. Drains, the duration of intravenous PPI and suture material do not determine late recurrence of ulceration.`
    },
    {
      id: 'q5',
      question: `A 25-year-old fit student presents 8 hours after sudden epigastric pain. He is stable, with tenderness confined to the epigastrium. CT shows a small amount of free gas, and a water-soluble contrast study shows no leak. The hospital has a surgeon and theatre available at all times. After counselling, he asks to avoid an operation if that can be done safely. Which management is most appropriate?`,
      options: [
        `Immediate laparoscopic repair regardless of findings`,
        `Discharge home on oral PPI and eradication therapy`,
        `Non-operative management with nasogastric aspiration, intravenous fluids, antibiotics and PPI with close reassessment`,
        `Emergency truncal vagotomy and pyloroplasty`,
        `Endoscopic clip closure of the perforation`
      ],
      correctAnswer: 2,
      explanation: `A young, stable patient presenting early with localised signs and a sealed perforation on contrast study is a suitable candidate for the Taylor method of non-operative management, provided he can be reassessed frequently and operated on at once if he deteriorates. Repair is a reasonable default, but "surgery regardless of findings" ignores his informed wish when a safe alternative exists. Discharging him is unsafe. Vagotomy and pyloroplasty is unnecessary. Endoscopic clipping of perforations is not standard practice and insufflation risks reopening the leak.`
    },
    {
      id: 'q6',
      question: `A 70-year-old man with a perforated lesser-curve gastric ulcer is found at laparotomy to have a 1.5 cm perforation with indurated edges. He is stable. What is the most important additional step during the operation?`,
      options: [
        `Biopsy or excise the ulcer edge for histology`,
        `Perform a truncal vagotomy`,
        `Ligate the gastroduodenal artery`,
        `Perform a Kocher manoeuvre`,
        `Perform a feeding jejunostomy in every case`
      ],
      correctAnswer: 0,
      explanation: `A proportion of perforated gastric ulcers are perforated carcinomas, particularly in older patients with indurated edges. Biopsy or wedge excision of the ulcer is essential so that a cancer is not missed and a staged resection can be planned. Truncal vagotomy is not needed for a type I lesser-curve ulcer, which has normal or low acid. The gastroduodenal artery is relevant to bleeding posterior duodenal ulcers. A Kocher manoeuvre and routine feeding jejunostomy do not address the key risk here.`
    },
    {
      id: 'q7',
      question: `A 59-year-old man presents with melaena. Pulse 98/min, systolic pressure 112 mmHg, haemoglobin 8.2 g/dL. He has no cardiovascular disease. Endoscopy is planned for the next morning. What transfusion policy is most appropriate?`,
      options: [
        `Transfuse to keep haemoglobin above 10 g/dL`,
        `Transfuse 2 units now regardless of haemoglobin`,
        `Transfuse when haemoglobin falls below about 7 g/dL, aiming for 7–9 g/dL`,
        `Avoid transfusion entirely and give intravenous iron`,
        `Give fresh frozen plasma with every unit of red cells`
      ],
      correctAnswer: 2,
      explanation: `In upper gastrointestinal bleeding, a restrictive strategy (transfuse below about 7 g/dL, target 7–9 g/dL) improved survival and reduced rebleeding compared with a liberal threshold in the trial by Villanueva and colleagues. Patients with cardiovascular disease warrant a higher threshold of about 8 g/dL. A liberal target above 10 g/dL was associated with more rebleeding (and, in cirrhosis, higher portal pressure). Refusing transfusion when needed is unsafe, and plasma is only indicated for coagulopathy or massive transfusion.`
    },
    {
      id: 'q8',
      question: `A 63-year-old woman has a haematemesis. At endoscopy a 1.5 cm posterior duodenal ulcer has a raised, red, non-bleeding protuberance in its base. What is this lesion's Forrest classification and the correct management?`,
      options: [
        `Forrest IIc; no endoscopic therapy`,
        `Forrest III; early feeding and discharge`,
        `Forrest Ib; adrenaline injection alone`,
        `Forrest IIb; observe without therapy`,
        `Forrest IIa; dual endoscopic therapy followed by high-dose PPI`
      ],
      correctAnswer: 4,
      explanation: `A non-bleeding visible vessel is Forrest IIa, which carries a high risk of rebleeding (around 40–50% without treatment) and needs endoscopic dual therapy, such as adrenaline injection combined with clips or thermal coagulation, followed by high-dose PPI for 72 hours. Forrest IIc (flat pigmented spot) and III (clean base) are low-risk and need no endoscopic therapy. Forrest Ib is active oozing, and adrenaline alone is inadequate for any high-risk lesion. Forrest IIb is an adherent clot.`
    },
    {
      id: 'q9',
      question: `After successful endoscopic dual therapy for a spurting duodenal ulcer, which acid suppression regimen is recommended?`,
      options: [
        `Oral omeprazole 20 mg once daily from the first day`,
        `High-dose PPI for 72 hours, either bolus and infusion or intermittent high-dose intravenous dosing`,
        `Intravenous ranitidine 50 mg three times daily`,
        `No acid suppression until H. pylori status is known`,
        `Sucralfate suspension four times daily`
      ],
      correctAnswer: 1,
      explanation: `After endoscopic treatment of high-risk stigmata, high-dose PPI for 72 hours reduces rebleeding: classically an 80 mg intravenous bolus followed by 8 mg per hour, although meta-analyses suggest intermittent high-dose dosing is not inferior, and guidelines differ on this point. Standard once-daily oral dosing is insufficient in the first 72 hours. H2-receptor antagonists are less effective because of tolerance. Withholding acid suppression is wrong, and sucralfate does not maintain the high gastric pH needed for clot stability.`
    },
    {
      id: 'q10',
      question: `A 72-year-old man rebleeds 36 hours after endoscopic clipping of a posterior duodenal ulcer. He is resuscitated and remains stable. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy and partial gastrectomy`,
        `Intravenous tranexamic acid and observation`,
        `Increase the PPI dose and transfuse to a haemoglobin of 12 g/dL`,
        `Repeat endoscopy with further endoscopic haemostasis`,
        `Start octreotide infusion and wait`
      ],
      correctAnswer: 3,
      explanation: `In a stable patient who rebleeds after initial endoscopic control, repeat endoscopy with further haemostasis controls bleeding in most patients with fewer complications than surgery, as shown by Lau and colleagues. Surgery or embolisation follows if the second endoscopic attempt fails. Tranexamic acid does not reduce death and increases thromboembolism. Transfusing to 12 g/dL is harmful. Octreotide is used for variceal bleeding, not ulcer bleeding. Immediate gastrectomy is excessive in a stable patient.`
    },
    {
      id: 'q11',
      question: `At laparotomy for a bleeding posterior duodenal ulcer that failed two endoscopic attempts, a pyloroduodenotomy reveals a spurting vessel in the ulcer base. Which technique is most appropriate?`,
      options: [
        `A single figure-of-eight suture through the vessel`,
        `Ligation of the left gastric artery`,
        `Three-point ligation: sutures above and below the bleeding point and a U-stitch medially`,
        `Packing the duodenum and closing`,
        `Ligation of the splenic artery`
      ],
      correctAnswer: 2,
      explanation: `A posterior duodenal ulcer bleeds from the gastroduodenal artery, which fills from the common hepatic artery above and the pancreaticoduodenal arcade below and has a transverse pancreatic branch. Ligation above and below the bleeding point plus a medial U-stitch (three-point ligation) is required; a single suture often fails because of collateral flow. The left gastric and splenic arteries do not supply this ulcer. Packing is not definitive. The pyloroduodenotomy is then closed as a pyloroplasty.`
    },
    {
      id: 'q12',
      question: `While under-running the gastroduodenal artery in a posterior duodenal ulcer, which structure is most at risk from deep sutures placed too far to the right and posteriorly?`,
      options: [
        `The common bile duct`,
        `The portal vein`,
        `The right gastric artery`,
        `The inferior vena cava`,
        `The superior mesenteric artery`
      ],
      correctAnswer: 0,
      explanation: `The common bile duct runs behind the first part of the duodenum, close to the gastroduodenal artery and to the right of it, so deep sutures in a posterior ulcer base can ligate or injure it, causing obstructive jaundice or a biliary fistula. The portal vein also lies behind the first part but deeper and more medially, and is rarely reached. The right gastric artery runs along the lesser curve above the pylorus. The inferior vena cava lies far deeper, and the superior mesenteric artery lies behind the pancreatic neck, medial and caudal to the field.`
    },
    {
      id: 'q13',
      question: `A 55-year-old man presents with melaena. Before endoscopy, which score is most useful to decide whether he could safely be managed as an outpatient?`,
      options: [
        `Full Rockall score`,
        `Forrest classification`,
        `Boey score`,
        `Glasgow–Blatchford score`,
        `Child–Pugh score`
      ],
      correctAnswer: 3,
      explanation: `The Glasgow–Blatchford score uses urea, haemoglobin, blood pressure, pulse, melaena, syncope, liver disease and cardiac failure, all available before endoscopy, and a score of 0 (0–1 in some guidelines) identifies patients safe for outpatient care. The full Rockall score needs endoscopic findings. The Forrest classification describes endoscopic stigmata. The Boey score is for perforated ulcer. The Child–Pugh score grades chronic liver disease, not bleeding risk.`
    },
    {
      id: 'q14',
      question: `A 48-year-old man has vomited large volumes of food daily for three weeks. He has a long history of ulcer pain. Results: sodium 132, potassium 2.6, chloride 78 mmol/L, bicarbonate 40 mmol/L, and the urine pH is 5.0. Which explains the urine finding?`,
      options: [
        `Renal tubular acidosis`,
        `Aldosterone-driven distal exchange of sodium for hydrogen and potassium in a volume-depleted patient`,
        `Diabetic ketoacidosis complicating starvation`,
        `Urinary tract infection with urea-splitting organisms`,
        `Excessive intake of antacids`
      ],
      correctAnswer: 1,
      explanation: `In gastric outlet obstruction, loss of acid causes metabolic alkalosis. With dehydration, aldosterone drives distal sodium reabsorption in exchange for potassium and hydrogen ions, and chloride depletion limits bicarbonate excretion, so the urine becomes acid despite systemic alkalosis: paradoxical aciduria. Renal tubular acidosis and ketoacidosis cause systemic acidosis, not alkalosis. Urea-splitting infections make urine alkaline. Antacids could raise bicarbonate but would not explain an acid urine with hypokalaemia.`
    },
    {
      id: 'q15',
      question: `For the patient in the previous question, which intravenous fluid regimen is most appropriate to correct his metabolic disturbance?`,
      options: [
        `5% dextrose alone`,
        `Sodium bicarbonate 8.4%`,
        `Hartmann's solution without added potassium`,
        `0.18% saline with 4% dextrose without potassium`,
        `0.9% sodium chloride with potassium chloride added once urine output is established`
      ],
      correctAnswer: 4,
      explanation: `The alkalosis of gastric outlet obstruction is chloride- and potassium-responsive. Isotonic 0.9% saline restores volume and supplies chloride, allowing the kidney to excrete bicarbonate, and generous potassium chloride, given once urine output is confirmed and guided by serial electrolytes, corrects hypokalaemia. Dextrose alone or hypotonic dextrose-saline does not replace the deficits and risks hyponatraemia. Bicarbonate would worsen the alkalosis. Hartmann's contains lactate, a bicarbonate precursor, and too little chloride.`
    },
    {
      id: 'q16',
      question: `After decompression and correction of electrolytes, a 52-year-old woman with gastric outlet obstruction undergoes endoscopy. A tight, fibrotic pyloric stenosis is seen with no ulcer. What is the most important step at this endoscopy?`,
      options: [
        `Immediate placement of a self-expanding metal stent`,
        `No intervention; schedule gastrectomy`,
        `Injection of botulinum toxin into the pylorus`,
        `Biopsies of the stenosis to exclude malignancy`,
        `Argon plasma coagulation of the stenosis`
      ],
      correctAnswer: 3,
      explanation: `Gastric and pancreatic malignancy are now common causes of gastric outlet obstruction, and in Nigerian practice gastric cancer often presents with obstruction. Biopsy of the stenosis is essential before deciding on dilatation or surgery. Self-expanding metal stents are a palliative treatment for malignant obstruction and are not used for benign peptic stenosis. Scheduling gastrectomy without histology is premature. Botulinum toxin and argon plasma coagulation have no role in fibrotic peptic stenosis.`
    },
    {
      id: 'q17',
      question: `A 46-year-old man with benign peptic pyloric stenosis has had three balloon dilatations, each followed by recurrence within weeks. H. pylori has been eradicated. The duodenal bulb is densely scarred. Which operation is most appropriate?`,
      options: [
        `Truncal vagotomy and gastrojejunostomy`,
        `Highly selective vagotomy alone`,
        `Total gastrectomy with Roux-en-Y reconstruction`,
        `Heineke–Mikulicz pyloroplasty through the scar`,
        `Billroth I gastrectomy with gastroduodenal anastomosis`
      ],
      correctAnswer: 0,
      explanation: `For benign stenosis that recurs after repeated dilatation with a densely scarred bulb, truncal vagotomy with gastrojejunostomy bypasses the obstruction and reduces acid without dissecting the scarred duodenum. Highly selective vagotomy alone does nothing for the outlet and the stomach cannot empty. Total gastrectomy is excessive for benign disease. Pyloroplasty through dense scar is technically difficult and prone to failure. Billroth I requires a healthy, mobile duodenum to anastomose, which this patient lacks.`
    },
    {
      id: 'q18',
      question: `Which vagotomy preserves the nerves of Latarjet supplying the antrum and pylorus, so that no drainage procedure is required?`,
      options: [
        `Truncal vagotomy`,
        `Selective vagotomy`,
        `Highly selective (proximal gastric) vagotomy`,
        `Truncal vagotomy with antrectomy`,
        `Posterior truncal vagotomy alone`
      ],
      correctAnswer: 2,
      explanation: `Highly selective vagotomy divides only the branches supplying the acid-secreting body and fundus and preserves the terminal crow's foot branches of the nerves of Latarjet to the antrum and pylorus, so gastric emptying is preserved and no drainage is required. Truncal and selective vagotomies denervate the whole stomach, causing pyloric dysfunction, so they need pyloroplasty or gastrojejunostomy. Antrectomy removes the antrum entirely. Posterior truncal vagotomy alone also denervates the pylorus posteriorly and is not a recognised standalone procedure.`
    },
    {
      id: 'q19',
      question: `A 60-year-old man had a Billroth II gastrectomy 20 years ago. He now has episodes of severe postprandial epigastric pain relieved by projectile vomiting of bile without food. What is the most likely diagnosis?`,
      options: [
        `Early dumping syndrome`,
        `Bile reflux gastritis`,
        `Efferent loop obstruction`,
        `Recurrent stomal ulcer`,
        `Chronic afferent loop syndrome`
      ],
      correctAnswer: 4,
      explanation: `In chronic afferent loop syndrome, biliary and pancreatic secretions accumulate in a partially obstructed afferent limb after a meal, causing pain that is relieved when the loop empties suddenly into the stomach, producing projectile bilious vomiting without food. Bile reflux gastritis causes constant burning pain not relieved by vomiting. Efferent loop obstruction causes vomiting of food mixed with bile. Early dumping produces vasomotor symptoms after meals. Stomal ulcer causes pain and bleeding rather than this pattern.`
    },
    {
      id: 'q20',
      question: `A woman who had a partial gastrectomy describes sweating, tremor, confusion and hunger about 2 hours after meals rich in sugar. Blood glucose at the time is 2.8 mmol/L. Which mechanism explains her symptoms?`,
      options: [
        `Hyperosmolar chyme drawing fluid into the small bowel`,
        `Reactive hypoglycaemia from an exaggerated insulin response to rapid carbohydrate absorption`,
        `Obstruction of the afferent loop`,
        `Vitamin B12 deficiency from loss of intrinsic factor`,
        `Bacterial overgrowth in a blind loop`
      ],
      correctAnswer: 1,
      explanation: `Late dumping occurs 1–3 hours after a meal. Rapid delivery and absorption of carbohydrate cause hyperglycaemia, an exaggerated insulin response and then hypoglycaemia, producing adrenergic and neuroglycopenic symptoms. Hyperosmolar fluid shifts explain early dumping within about 30 minutes. Afferent loop obstruction causes bilious vomiting. B12 deficiency causes anaemia and neuropathy, not episodic postprandial hypoglycaemia. Bacterial overgrowth causes diarrhoea and malabsorption. Dietary change, with acarbose or octreotide if severe, is the treatment.`
    },
    {
      id: 'q21',
      question: `A 38-year-old woman has recurrent duodenal ulcers despite PPI therapy and confirmed H. pylori eradication. She takes no NSAIDs. Endoscopy shows ulcers in the second and third parts of the duodenum, and she has chronic diarrhoea. What is the most appropriate next investigation?`,
      options: [
        `Repeat urea breath test`,
        `Barium meal and follow-through`,
        `Colonoscopy with biopsies`,
        `Serum amylase`,
        `Fasting serum gastrin`
      ],
      correctAnswer: 4,
      explanation: `Multiple ulcers beyond the duodenal bulb, refractory to PPI despite eradication and without NSAIDs, and accompanied by diarrhoea, strongly suggest Zollinger–Ellison syndrome. A fasting gastrin, ideally with gastric pH, is the first test; a markedly raised gastrin with acid gastric contents is strongly suggestive, and secretin testing and imaging follow. Repeat breath testing adds little after confirmed eradication. Barium studies and colonoscopy do not identify the cause. Amylase is irrelevant. Serum calcium should also be checked for MEN1.`
    },
    {
      id: 'q22',
      question: `A patient who is to undergo testing for H. pylori to confirm eradication has been taking omeprazole daily. What instruction is correct before a urea breath test?`,
      options: [
        `Continue omeprazole; it does not affect the test`,
        `Stop omeprazole for 24 hours before the test`,
        `Stop omeprazole for at least 2 weeks and wait at least 4 weeks after antibiotics`,
        `Use serology instead, which confirms eradication best`,
        `Test immediately after finishing the antibiotics`
      ],
      correctAnswer: 2,
      explanation: `PPIs suppress H. pylori and its urease activity, causing false-negative breath and stool antigen tests. The PPI should be stopped for at least 2 weeks, and testing should be at least 4 weeks after completing antibiotics or bismuth. A 24-hour pause is insufficient. Serology cannot confirm eradication because antibodies persist for months to years after successful treatment. Testing immediately after antibiotics risks false negatives from temporarily suppressed but surviving organisms.`
    },
    {
      id: 'q23',
      question: `A 29-year-old woman at 30 weeks' gestation presents with sudden severe epigastric pain, a rigid abdomen and tachycardia. Blood pressure and urine protein are normal. Which management is most appropriate?`,
      options: [
        `Resuscitate, obtain an erect chest radiograph with abdominal shielding or ultrasound, and proceed to laparotomy if perforation is confirmed, with the obstetric team`,
        `Treat as hyperemesis gravidarum with antiemetics and fluids`,
        `Avoid all imaging until after delivery`,
        `Give bismuth quadruple therapy immediately`,
        `Induce labour before any surgical assessment`
      ],
      correctAnswer: 0,
      explanation: `Perforated ulcer in pregnancy is rare, but delay in diagnosis drives the high maternal and fetal mortality. A rigid abdomen with normal blood pressure and no proteinuria argues against HELLP. An erect chest film with shielding delivers a very small fetal dose, and ultrasound or MRI are alternatives; imaging must not be withheld. Confirmed perforation needs laparotomy with obstetric support. Hyperemesis does not cause peritonism. Tetracycline and bismuth are avoided in pregnancy, and labour induction does not treat peritonitis.`
    },
    {
      id: 'q24',
      question: `A 67-year-old woman with a 4 cm giant posterior duodenal ulcer bleeds again after two endoscopic attempts. She has severe heart failure. The hospital has an interventional radiology service available. What is the most appropriate next step?`,
      options: [
        `Partial gastrectomy with Billroth II reconstruction`,
        `Continue PPI infusion and transfuse as needed`,
        `Intravenous tranexamic acid`,
        `Transcatheter arterial embolisation of the gastroduodenal artery`,
        `Third attempt at adrenaline injection alone`
      ],
      correctAnswer: 3,
      explanation: `After failure of two endoscopic attempts, the choice lies between transcatheter embolisation and surgery. In an elderly patient with severe heart failure, embolisation avoids laparotomy and has mortality similar to surgery in observational studies, with fewer complications though more rebleeding. Emergency gastrectomy carries a high mortality in such a patient. Continued medical therapy and tranexamic acid do not control arterial bleeding from a giant ulcer. Adrenaline injection alone is inadequate monotherapy.`
    },
    {
      id: 'q25',
      question: `A 70-year-old man who had a Billroth II gastrectomy for duodenal ulcer 25 years ago presents with three months of dyspepsia, weight loss and iron-deficiency anaemia. What is the most appropriate investigation?`,
      options: [
        `Serum vitamin B12 measurement only`,
        `Upper gastrointestinal endoscopy with biopsies of the gastric remnant`,
        `Faecal occult blood testing`,
        `Hydrogen breath test for bacterial overgrowth`,
        `Trial of iron supplements and review in three months`
      ],
      correctAnswer: 1,
      explanation: `The risk of gastric stump carcinoma rises 15–20 years after partial gastrectomy, especially after Billroth II reconstruction. New dyspepsia, weight loss and anaemia are alarm features requiring endoscopy with biopsies of the remnant and anastomosis. Iron and B12 deficiency are common after gastrectomy, but assuming a nutritional cause and treating empirically risks missing cancer. Faecal occult blood testing adds nothing when anaemia is already proven. Bacterial overgrowth does not explain weight loss with anaemia and dyspepsia adequately.`
    }
  ],
};

export default article;
