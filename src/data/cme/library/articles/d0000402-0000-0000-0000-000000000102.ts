import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Oesophageal Surgery: From Benign Disease to Cancer Management",
  overview: `The oesophagus is a muscular tube about 25 cm long whose only job is to carry swallowed food and fluid from the pharynx to the stomach, and to stop gastric contents coming back. Its diseases therefore declare themselves through a small number of symptoms: dysphagia, odynophagia, regurgitation, heartburn, chest pain and weight loss. Behind those few symptoms lies a wide range of pathology, from functional disorders of motility such as achalasia, through mechanical problems such as hiatal hernia, diverticula and strictures, to emergencies such as perforation, caustic injury and impacted foreign bodies, and finally to oesophageal cancer, which remains one of the most lethal solid tumours in the world.

Oesophageal surgery has a reputation for difficulty, and it is deserved. The organ runs through three body compartments (neck, chest and abdomen), lies against the aorta, the airway, the pericardium and the spine, has no serosal coat to hold sutures, and has a segmental blood supply that makes anastomoses fragile. A leak from the thoracic oesophagus contaminates the mediastinum, and mediastinitis kills quickly. For these reasons the outcome of oesophageal disease depends heavily on early recognition, accurate investigation and careful selection of the right operation for the right patient at the right time.

Practice has changed substantially in the last two decades. High-resolution manometry and the Chicago Classification have reorganised the diagnosis of motility disorders; peroral endoscopic myotomy (POEM) now competes with laparoscopic Heller myotomy for achalasia; endoscopic resection and ablation treat early Barrett neoplasia that once required oesophagectomy; covered stents and endoscopic vacuum therapy have changed the management of perforations and leaks; and multimodal therapy, built on trials such as CROSS, CheckMate 577 and ESOPEC, has become the standard for locally advanced cancer. Minimally invasive oesophagectomy has reduced pulmonary complications in experienced centres.

In Nigeria and much of West Africa the picture is different in important ways. Most patients with oesophageal cancer present late, with absolute dysphagia, cachexia and unresectable disease, and squamous cell carcinoma predominates over adenocarcinoma in hospital series. Caustic soda ingestion, accidental in children and deliberate in adults, is a recurring cause of benign stricture. Endoscopy, manometry, PET-CT and radiotherapy are concentrated in a few centres, and many patients cannot afford stents or chemotherapy. The surgeon in this setting must know the international standard, and must also know how to deliver the best achievable care with the resources at hand: careful contrast studies, safe dilatation, feeding jejunostomy, good nutrition, honest counselling and well-chosen palliation.

This lecture covers the surgical anatomy and physiology of the oesophagus, the approach to dysphagia, achalasia and other motility disorders, gastro-oesophageal reflux disease and hiatal hernia, Barrett's oesophagus, diverticula, perforation, caustic injury and strictures, foreign bodies, and the full pathway of oesophageal cancer from epidemiology and staging through oesophagectomy, complications and palliation. It is pitched at the final MBBS examination, with the depth that residents need for the WACS and NPMCN Part I and Part II examinations.`,
  learningObjectives: [
    "Describe the surgical anatomy of the oesophagus, including its constrictions, blood supply, lymphatic drainage and relations, and explain how they influence disease spread and operative strategy.",
    "Take a focused history and plan investigations for a patient with dysphagia, distinguishing oropharyngeal from oesophageal and mechanical from motility causes.",
    "Classify achalasia using the Chicago Classification version 4.0 and compare pneumatic dilatation, laparoscopic Heller myotomy and POEM.",
    "State the indications, preoperative work-up, technique and complications of antireflux surgery and hiatal hernia repair.",
    "Recognise oesophageal perforation and caustic injury early, grade their severity and outline step-by-step management.",
    "Stage oesophageal cancer using the AJCC 8th edition TNM system and Siewert classification, and select patients for endoscopic therapy, neoadjuvant treatment, oesophagectomy, definitive chemoradiotherapy or palliation.",
    "Compare the Ivor Lewis, McKeown, transhiatal and left thoracoabdominal oesophagectomy, and the gastric, colonic and jejunal conduits.",
    "Diagnose and manage the major complications of oesophagectomy, including anastomotic leak, conduit necrosis, chylothorax and recurrent laryngeal nerve palsy.",
    "Plan realistic care for oesophageal disease in a resource-limited Nigerian hospital, including nutrition, dilatation and palliation of malignant dysphagia."
  ],
  sections: [
    {
      title: "Surgical Anatomy of the Oesophagus",
      content: `The oesophagus begins at the lower border of the cricoid cartilage, opposite the sixth cervical vertebra, where it continues from the pharynx at the cricopharyngeus. It descends through the superior and posterior mediastinum, passes through the oesophageal hiatus of the diaphragm at about the tenth thoracic vertebra, and joins the stomach at the cardia opposite the eleventh thoracic vertebra. In the adult it is about 25 cm long. Endoscopists measure position from the upper incisor teeth, and these distances are worth memorising because endoscopy reports, staging and operative planning all use them.

| Landmark | Distance from incisors (adult) | Clinical relevance |
|---|---|---|
| Cricopharyngeus (upper sphincter) | About 15 cm | Narrowest point; site of coin impaction and of Zenker's diverticulum just above it |
| Aortic arch | About 22–25 cm | Second constriction; aortic compression; site of impacted foreign bodies |
| Left main bronchus | About 27 cm | Third constriction; tumours here may invade the airway |
| Diaphragmatic hiatus and cardia | About 38–40 cm | Lower sphincter; site of reflux injury, Barrett's and junctional cancer |

The oesophagus is conventionally divided into the cervical oesophagus (cricopharyngeus to the thoracic inlet, about 15–20 cm from the incisors), the upper thoracic (thoracic inlet to the lower border of the azygos vein, about 20–25 cm), the middle thoracic (azygos vein to the inferior pulmonary vein, about 25–30 cm) and the lower thoracic and abdominal oesophagus (inferior pulmonary vein to the junction, about 30–40 cm). These divisions are used in the AJCC staging system because tumour location affects the choice of treatment.`,
      subsections: [
        {
          title: "Wall structure and relations",
          content: `The wall has four layers: mucosa (non-keratinised stratified squamous epithelium, lamina propria and muscularis mucosae), submucosa, muscularis propria (inner circular and outer longitudinal layers) and adventitia. **There is no serosa.** This has three consequences. Sutures hold poorly unless they include the strong submucosa, anastomotic leaks are commoner than in serosa-covered bowel, and tumours spread early into surrounding mediastinal structures. The upper third of the muscularis propria is striated muscle, the lower third is smooth muscle, and the middle third is mixed; this explains why myasthenia and dermatomyositis affect the upper oesophagus while scleroderma and achalasia affect the smooth muscle segment.

The important relations are the trachea and left recurrent laryngeal nerve anteriorly in the neck and upper chest, the aortic arch and left main bronchus at the mid level, the left atrium and pericardium in front of the lower oesophagus, the descending aorta to the left and behind, the azygos vein and thoracic duct to the right and behind, and the vertebral bodies posteriorly. Through most of its thoracic course the oesophagus lies against the right pleura, which is why the right chest gives the best access to the middle third. The lower oesophagus inclines to the left, which is why Boerhaave rupture usually enters the left pleural cavity.`
        },
        {
          title: "Blood supply, venous and lymphatic drainage",
          content: `The arterial supply is segmental. The cervical oesophagus is supplied by the inferior thyroid arteries, the thoracic oesophagus by small branches of the aorta and the bronchial arteries, and the abdominal oesophagus by the left gastric and left inferior phrenic arteries. The vessels enter the wall and form a rich submucosal network, which is why the oesophagus can be mobilised bluntly from the hiatus to the neck in a transhiatal operation without ischaemia of the remaining stump, but also why the vessels are small and tear easily.

Venous drainage follows the arteries: inferior thyroid veins above, azygos and hemiazygos veins in the chest, and the left gastric vein below. The left gastric vein drains to the portal system and the azygos to the systemic system, so the lower oesophagus is a site of portosystemic anastomosis and of varices in portal hypertension.

The lymphatics form a dense longitudinal plexus in the submucosa. Lymph can travel a long way up or down the wall before draining to nodes, so tumours produce **skip lesions and nodal metastases far from the primary**, and even superficial T1b tumours carry a substantial risk of nodal spread. Cervical tumours drain to deep cervical and supraclavicular nodes, thoracic tumours to paraoesophageal, subcarinal and paratracheal nodes, and lower tumours to left gastric and coeliac nodes. The thoracic duct ascends from the cisterna chyli through the aortic hiatus and then runs up the posterior mediastinum between the aorta and the azygos vein, crosses to the left behind the oesophagus at about the fifth thoracic vertebra and drains into the left venous angle; it is at risk in any thoracic oesophageal dissection.`
        },
        {
          title: "Physiology of swallowing and the antireflux barrier",
          content: `Swallowing has an oral (voluntary) phase, a pharyngeal phase in which the larynx elevates, the epiglottis covers the airway and the upper oesophageal sphincter relaxes, and an oesophageal phase in which a primary peristaltic wave carries the bolus to the stomach. Peristalsis is coordinated by the vagus nerves and the intrinsic myenteric (Auerbach) plexus, whose inhibitory neurones release nitric oxide and vasoactive intestinal peptide to produce deglutitive inhibition and relaxation of the lower sphincter.

The lower oesophageal sphincter is a physiological high-pressure zone 3–4 cm long rather than a discrete anatomical structure. The antireflux barrier depends on several components working together:

- The intrinsic lower oesophageal sphincter, with a resting tone that relaxes on swallowing.
- The crural diaphragm, which acts as an external sphincter that tightens during inspiration and straining.
- An adequate length of intra-abdominal oesophagus exposed to positive abdominal pressure.
- The acute angle of His between the oesophagus and the fundus, with its flap-valve effect.
- The phreno-oesophageal ligament, which anchors the junction below the diaphragm.

Transient lower oesophageal sphincter relaxations, unrelated to swallowing and triggered by gastric distension, are the main mechanism of reflux in most patients. A hiatal hernia destroys several components at once by separating the sphincter from the crura and abolishing the angle of His. Antireflux surgery works by restoring intra-abdominal length, recreating the angle and closing the crura, and by the fundoplication acting as a valve.`
        }
      ]
    },
    {
      title: "Clinical Approach to Dysphagia and Investigations",
      content: `Dysphagia is difficulty in swallowing; odynophagia is pain on swallowing. Dysphagia in an adult is an alarm symptom: it must be investigated, and malignancy excluded, in every case. The history alone correctly localises the problem in most patients.

The first question is whether the dysphagia is **oropharyngeal** or **oesophageal**. Oropharyngeal dysphagia is difficulty initiating a swallow, with coughing, choking, nasal regurgitation or a sense of food sticking in the throat immediately; it is usually neurological (stroke, motor neurone disease, Parkinson's disease, myasthenia) or due to a pharyngeal pouch or cricopharyngeal dysfunction. Oesophageal dysphagia is a sensation of food sticking a few seconds after swallowing, felt behind the sternum. Patients localise high lesions reasonably accurately, but a distal obstruction is often referred to the suprasternal notch, so the site of sensation is not reliable for distal lesions.

The second question is whether the cause is **mechanical** or a **motility** disorder:

- Progressive dysphagia, first to solids and then to liquids, over weeks to months with weight loss suggests carcinoma.
- Slowly progressive dysphagia to solids over years with longstanding heartburn suggests a peptic stricture.
- Intermittent dysphagia to a solid bolus (for example meat) with normal swallowing between episodes suggests a ring (Schatzki) or eosinophilic oesophagitis.
- Dysphagia to solids and liquids from the onset, with regurgitation of undigested food and weight loss over months to years, suggests achalasia.
- Intermittent dysphagia with severe chest pain suggests a spastic motility disorder.

Examination looks for cachexia, anaemia, supraclavicular lymph nodes (Virchow's node in the left fossa), hepatomegaly, ascites, signs of aspiration in the chest, and features of systemic disease such as scleroderma.`,
      subsections: [
        {
          title: "Investigations and how to interpret them",
          content: `| Investigation | Main uses | Key interpretation points |
|---|---|---|
| Upper GI endoscopy with biopsy | First-line test for dysphagia; diagnosis of tumours, oesophagitis, Barrett's, strictures | Biopsy every stricture and every mass; at least six biopsies for suspected cancer; biopsies along the oesophagus for eosinophilic oesophagitis |
| Barium swallow | Motility disorders, diverticula, strictures, fistulae; roadmap before surgery | Bird's beak in achalasia; corkscrew in spasm; shouldered irregular stricture in cancer; smooth tapered stricture in peptic disease |
| Water-soluble contrast swallow | Suspected perforation or anastomotic leak | Use first when a leak is possible; follow with dilute barium if negative and suspicion remains |
| High-resolution manometry | Motility disorders; mandatory before antireflux surgery or myotomy | Integrated relaxation pressure (IRP) and peristaltic pattern; interpreted by the Chicago Classification |
| 24-hour pH or pH-impedance monitoring | Confirms reflux before surgery when endoscopy is normal or doubtful | Acid exposure time above 6% is conclusive for GORD; below 4% is normal (Lyon Consensus) |
| CT of chest and abdomen | Staging of cancer; diagnosis of perforation and its collections | T4 invasion, nodes, liver and lung metastases; extraluminal air and contrast |
| Endoscopic ultrasound | T and N staging of cancer; fine-needle aspiration of nodes | Best test for depth of invasion and regional nodes; limited by tight strictures |
| PET-CT | Detects distant metastases before radical treatment | Changes management in a meaningful minority of patients by revealing occult metastases |
| Bronchoscopy | Upper and middle third tumours near the airway | Excludes tracheobronchial invasion and fistula |

In a Nigerian hospital without manometry or pH monitoring, a good barium swallow, endoscopy with biopsy and a careful history still allow most diagnoses to be made. Surgery for achalasia or reflux should, however, ideally be preceded by manometry, and patients may need referral to a centre that has it.`
        },
        {
          title: "Eosinophilic oesophagitis, rings, webs and tears",
          content: `Several benign mucosal conditions cause dysphagia or bleeding and appear regularly in examinations.

| Condition | Key features | Management |
|---|---|---|
| Eosinophilic oesophagitis | Young adults (often atopic men) and children; intermittent solid dysphagia and food bolus impaction; endoscopy shows rings (trachealisation), longitudinal furrows, white exudates, oedema and strictures; diagnosis needs at least 15 eosinophils per high-power field on biopsy | PPI, swallowed topical corticosteroids (budesonide or fluticasone), elimination diets; biological therapy in refractory cases; gentle dilatation of strictures |
| Schatzki (lower oesophageal mucosal) ring | Thin ring at the squamocolumnar junction, usually with a sliding hiatal hernia; intermittent bolus obstruction ("steakhouse syndrome") | Single large-bore dilatation and PPI |
| Plummer–Vinson (Paterson–Brown-Kelly) syndrome | Postcricoid web, iron deficiency anaemia, glossitis and koilonychia, mostly in middle-aged women | Iron replacement and dilatation of the web; endoscopic follow-up because of the risk of postcricoid squamous carcinoma |
| Mallory–Weiss tear | Mucosal tear at the gastro-oesophageal junction after retching, presenting with haematemesis | Resuscitation and PPI; most stop bleeding spontaneously; endoscopic clips, adrenaline injection or thermal therapy for active bleeding |

The difference between a Mallory–Weiss tear and Boerhaave syndrome is depth: a Mallory–Weiss tear involves only the mucosa and presents with bleeding, whereas Boerhaave syndrome is a full-thickness rupture that presents with pain, mediastinal air and sepsis.`
        }
      ]
    },
    {
      title: "Achalasia and Other Motility Disorders",
      content: `Achalasia is a primary motility disorder characterised by **failure of the lower oesophageal sphincter to relax on swallowing and absence of normal peristalsis** in the oesophageal body. It results from loss of inhibitory neurones of the myenteric plexus, probably through an autoimmune process triggered in genetically susceptible people. Its incidence is roughly one per 100,000 per year in Western series, with equal sex distribution and a peak in middle age, though it occurs in children and the elderly. Chagas disease, caused by Trypanosoma cruzi in South America, produces an identical picture together with megacolon and cardiomyopathy.

The classical symptoms are dysphagia to both solids and liquids, regurgitation of undigested food (often at night, with aspiration and cough), retrosternal chest pain, and weight loss. Many patients are first treated for reflux for years. Severity and response to treatment are measured with the **Eckardt score**, which scores dysphagia, regurgitation, chest pain and weight loss from 0 to 3 each, giving a total of 0 to 12; a post-treatment score above 3 indicates treatment failure.

Barium swallow shows a dilated oesophagus, an air–fluid level, absence of the gastric air bubble and a smooth tapering of the distal oesophagus, the **bird's beak**. In longstanding disease the oesophagus becomes tortuous and sigmoid (megaoesophagus). Endoscopy is mandatory to exclude **pseudoachalasia**, which is usually due to carcinoma of the cardia infiltrating the sphincter; suspect it in an older patient with a short history, rapid weight loss and difficulty passing the endoscope through the junction. High-resolution manometry confirms the diagnosis and subtypes it.`,
      subsections: [
        {
          title: "Chicago Classification of achalasia",
          content: `The Chicago Classification version 4.0 defines achalasia by an elevated median integrated relaxation pressure together with 100% failed peristalsis or spasm, and divides it into three types with different responses to treatment.

| Type | Manometric pattern | Treatment response |
|---|---|---|
| Type I (classic) | Elevated IRP, 100% failed peristalsis, no pan-oesophageal pressurisation | Good response to myotomy or dilatation, less good than type II |
| Type II | Elevated IRP, 100% failed peristalsis, pan-oesophageal pressurisation in at least 20% of swallows | Best response to all treatments |
| Type III (spastic) | Elevated IRP, no normal peristalsis, premature (spastic) contractions in at least 20% of swallows | Poorest response to dilatation and standard myotomy; POEM allows a long tailored myotomy and is often preferred |

Other disorders in the classification include oesophagogastric junction outflow obstruction (elevated IRP with preserved peristalsis, which needs further evaluation for a mechanical cause before any myotomy), distal oesophageal spasm, hypercontractile (jackhammer) oesophagus, absent contractility and ineffective oesophageal motility. Scleroderma causes absent contractility with a weak, incompetent sphincter, severe reflux and stricture, and is a relative contraindication to a full fundoplication.`
        },
        {
          title: "Treatment options for achalasia",
          content: `No treatment restores peristalsis. All effective treatments reduce the resistance of the lower sphincter so that the oesophagus empties by gravity. The choice depends on the subtype, the patient's fitness and preference, and local expertise.

| Treatment | Method | Strengths | Limitations |
|---|---|---|---|
| Pharmacological (nifedipine, nitrates) | Smooth muscle relaxation | Non-invasive | Poor and short-lived effect; side effects; reserved for those unfit for anything else |
| Botulinum toxin injection | Endoscopic injection into the sphincter | Safe; useful in the frail elderly or as a bridge | Effect fades within months; repeated injections cause fibrosis that makes later myotomy harder |
| Pneumatic dilatation | Graded balloon dilatation (30, 35, then 40 mm) under fluoroscopy or endoscopy | Effective, especially in types I and II; outpatient | Perforation in a small percentage; often needs repeating; less durable in young men |
| Laparoscopic Heller myotomy with partial fundoplication | Division of the sphincter muscle, about 6 cm on the oesophagus and 2–3 cm onto the stomach, with Dor or Toupet wrap | Durable; adds antireflux protection | Requires laparoscopic skills; myotomy length limited for type III |
| Peroral endoscopic myotomy (POEM) | Submucosal tunnel and myotomy from inside the lumen | No incisions; myotomy length can be tailored; best for type III | Higher rate of post-procedure reflux because no fundoplication is added |
| Oesophagectomy | Resection of end-stage sigmoid megaoesophagus | Last resort when the oesophagus no longer empties | Major operation with significant morbidity |

A randomised trial (Werner and colleagues, 2019) showed that POEM was not inferior to laparoscopic Heller myotomy with Dor fundoplication for symptom control at two years, but that reflux oesophagitis was more common after POEM. A partial rather than complete fundoplication is added to a Heller myotomy because a 360° wrap around an aperistaltic oesophagus causes dysphagia.

The key operative steps of a laparoscopic Heller myotomy are: division of the phreno-oesophageal ligament and anterior mobilisation of the junction, preserving the anterior vagus; identification of the circular muscle fibres; division of all the muscle layers down to the mucosa for about 6 cm above and 2–3 cm below the junction (the gastric extension is essential because the sling fibres contribute to the obstruction); a check for mucosal perforation with air or methylene blue under endoscopy, with repair of any hole; and an anterior (Dor) or posterior (Toupet) partial fundoplication.

Patients with achalasia have an increased lifetime risk of squamous cell carcinoma from chronic stasis, so new or changed symptoms after successful treatment must be investigated.`
        }
      ]
    },
    {
      title: "Gastro-oesophageal Reflux Disease and Hiatal Hernia",
      content: `The Montreal definition describes gastro-oesophageal reflux disease (GORD) as a condition that develops when the reflux of stomach contents causes troublesome symptoms or complications. Typical symptoms are heartburn and regurgitation; atypical or extra-oesophageal symptoms include chest pain, chronic cough, hoarseness, asthma and dental erosion. Complications are oesophagitis, peptic stricture, Barrett's oesophagus and adenocarcinoma. GORD is common worldwide; it is increasingly recognised in Nigerian endoscopy practice, where dyspepsia is a frequent indication for endoscopy.

Most patients are managed medically: weight loss, smoking cessation, elevating the head of the bed, avoiding late meals, and a proton pump inhibitor such as omeprazole 20–40 mg orally once daily before breakfast. Severity of oesophagitis at endoscopy is graded with the Los Angeles classification.

| LA grade | Endoscopic finding |
|---|---|
| A | One or more mucosal breaks, each no longer than 5 mm, not extending between the tops of two mucosal folds |
| B | At least one mucosal break longer than 5 mm, not extending between the tops of two folds |
| C | Mucosal breaks continuous between the tops of two or more folds, involving less than 75% of the circumference |
| D | Mucosal breaks involving at least 75% of the circumference |

By the original Lyon Consensus (2018), LA grade C or D oesophagitis, long-segment Barrett's or a peptic stricture is conclusive evidence of GORD. The updated Lyon Consensus 2.0 (2024) also accepts LA grade B oesophagitis and biopsy-proven Barrett's as conclusive. Grade A oesophagitis is not sufficient on its own and should be supported by pH monitoring, ideally performed off PPI therapy.`,
      subsections: [
        {
          title: "Indications and work-up for antireflux surgery",
          content: `Surgery is considered for patients with objective evidence of reflux who have one of the following:

- Persistent troublesome regurgitation or volume reflux despite adequate PPI therapy (PPIs control acid but not volume reflux).
- Good symptom response to PPIs but unwillingness or inability to take lifelong medication, including intolerance.
- Complications such as recurrent stricture, or extra-oesophageal symptoms clearly linked to reflux on monitoring.
- A large or paraoesophageal hiatal hernia causing symptoms.

The best predictor of a good surgical result is typical symptoms that respond to PPIs, with abnormal acid exposure on pH monitoring. Poor responders to PPIs with atypical symptoms and normal pH studies do badly after surgery, because their symptoms are often not due to reflux. Before any antireflux operation the surgeon needs endoscopy (to grade oesophagitis and exclude Barrett's neoplasia and cancer), pH or pH-impedance monitoring when the diagnosis is not already conclusive, and manometry to exclude achalasia and absent contractility, both of which would make a standard Nissen wrap disastrous. A barium swallow defines the size and type of any hernia and shows a short oesophagus.`
        },
        {
          title: "Fundoplication: technique and choice of wrap",
          content: `Laparoscopic fundoplication is the standard operation. The steps of a Nissen fundoplication are:

1. Patient in reverse Trendelenburg with the liver retracted; division of the gastrohepatic omentum, preserving a replaced left hepatic artery if present.
2. Dissection of both crura and circumferential mobilisation of the oesophagus, preserving both vagus nerves, to obtain at least 2–3 cm of tension-free intra-abdominal oesophagus.
3. Reduction and excision of any hernia sac.
4. Posterior crural closure with non-absorbable sutures, with or without mesh reinforcement for large defects.
5. Division of the short gastric vessels as needed to mobilise the fundus.
6. A short (about 2 cm), loose (floppy) 360° wrap of the fundus around the lower oesophagus, calibrated over a bougie, and sutured to itself and to the oesophagus.

| Wrap | Description | Typical use |
|---|---|---|
| Nissen | 360° posterior total fundoplication | Standard for GORD with normal peristalsis |
| Toupet | 270° posterior partial fundoplication | Weak peristalsis; with Heller myotomy; to reduce dysphagia and bloating |
| Dor | 180° anterior partial fundoplication | With Heller myotomy; covers the myotomy |

Total and partial posterior wraps give similar long-term reflux control in most trials, with partial wraps causing less dysphagia and gas bloating. Side effects of fundoplication include early dysphagia (usually temporary), gas-bloat syndrome, inability to belch or vomit, increased flatus and diarrhoea. Failures result from wrap disruption, herniation of the wrap into the chest, a slipped wrap (the stomach herniates upward so that the wrap encircles the stomach), or a wrap that is too tight or too long. A short oesophagus that cannot be brought below the diaphragm despite mediastinal mobilisation may require a Collis gastroplasty, which creates a neo-oesophagus from the lesser curve. The magnetic sphincter augmentation device is an alternative in some high-income centres but has not been widely available in West Africa.`
        },
        {
          title: "Hiatal hernia types and paraoesophageal hernia",
          content: `| Type | Description | Comment |
|---|---|---|
| I (sliding) | Gastro-oesophageal junction migrates above the diaphragm | Commonest (about 95%); associated with reflux |
| II (pure paraoesophageal) | Junction stays in place; fundus herniates alongside the oesophagus | Rare; risk of volvulus and strangulation |
| III (mixed) | Junction and fundus both herniate | Most paraoesophageal hernias are type III |
| IV | Another organ (colon, spleen, omentum, small bowel) herniates with the stomach | Large defect; complex repair |

Large paraoesophageal hernias may cause postprandial pain, fullness, dysphagia, anaemia from Cameron erosions, and breathlessness. The feared complication is acute **gastric volvulus**, suggested by **Borchardt's triad**: severe epigastric pain, retching without vomiting, and inability to pass a nasogastric tube. This is a surgical emergency because the stomach may strangulate and perforate. Decompression, resuscitation and urgent reduction, sac excision, crural repair and gastropexy or fundoplication are required. Symptomatic paraoesophageal hernias should be repaired electively; the management of asymptomatic hernias in the elderly is individualised, because the annual risk of emergency presentation is low and elective repair carries risk in frail patients.`
        }
      ]
    },
    {
      title: "Barrett's Oesophagus",
      content: `Barrett's oesophagus is the replacement of the normal stratified squamous epithelium of the distal oesophagus by metaplastic columnar epithelium, seen at endoscopy and confirmed on biopsy. American guidelines require intestinal metaplasia with goblet cells and a segment of at least 1 cm; British guidelines accept columnar metaplasia of at least 1 cm and record whether intestinal metaplasia is present. Barrett's is a response to chronic reflux and is the main precursor of oesophageal adenocarcinoma. Risk factors include long-standing GORD, male sex, age over 50, white ethnicity, central obesity, smoking and a family history. It appears uncommon in Nigerian endoscopy series, consistent with the low incidence of adenocarcinoma, but it is found and must be recognised.

The extent is described with the **Prague C and M criteria**: C is the circumferential extent and M the maximum extent of the columnar segment above the top of the gastric folds, both in centimetres. Systematic biopsies (four-quadrant every 2 cm, plus targeted biopsies of any visible lesion) are taken. Two pathologists, one an expert in gastrointestinal pathology, should confirm any dysplasia.

The annual risk of progression of non-dysplastic Barrett's to cancer is low, in the order of a few tenths of one per cent per year, and is higher for long segments and with dysplasia.

| Finding | Usual management |
|---|---|
| Non-dysplastic Barrett's | PPI therapy; endoscopic surveillance at intervals of several years, determined by segment length and guidelines |
| Indefinite for dysplasia | Optimise PPI therapy and repeat endoscopy with biopsies |
| Low-grade dysplasia (confirmed) | Endoscopic ablation (for example radiofrequency ablation) or close surveillance |
| High-grade dysplasia or intramucosal carcinoma | Endoscopic resection of any visible lesion, then ablation of the remaining Barrett's |
| Submucosal invasion or high-risk features after resection | Oesophagectomy, or definitive treatment in the unfit |

Endoscopic eradication therapy has replaced oesophagectomy for high-grade dysplasia and most intramucosal (T1a) cancers in centres that offer it, because the risk of lymph node metastasis in these lesions is very low. Antireflux surgery controls symptoms but has not been shown to prevent progression to cancer more reliably than medical therapy, and patients still need surveillance after a fundoplication.`
    },
    {
      title: "Oesophageal Diverticula",
      content: `A diverticulum is an outpouching of the wall. Oesophageal diverticula are classified by location and mechanism. **Pulsion** diverticula are false diverticula (mucosa and submucosa only) caused by raised intraluminal pressure against an obstruction or uncoordinated sphincter; **traction** diverticula are true diverticula (all layers) pulled out by adherent inflamed mediastinal nodes.

| Type | Site | Mechanism | Association |
|---|---|---|---|
| Pharyngeal pouch (Zenker's) | Posterior pharynx, above cricopharyngeus | Pulsion through Killian's dehiscence | Cricopharyngeal dysfunction; elderly |
| Mid-oesophageal | Near the carina | Traction (or pulsion) | Tuberculous or histoplasma lymphadenitis; motility disorder |
| Epiphrenic | Distal 10 cm, usually on the right | Pulsion | Underlying motility disorder, often achalasia or spasm |`,
      subsections: [
        {
          title: "Pharyngeal pouch (Zenker's diverticulum)",
          content: `Zenker's diverticulum arises through **Killian's dehiscence**, a triangular weak area in the posterior pharyngeal wall between the oblique thyropharyngeus and the transverse cricopharyngeus fibres of the inferior constrictor. Failure of the cricopharyngeus to relax properly raises the pressure above it and the mucosa herniates posteriorly, usually turning to the left. It is a disease of the elderly.

Patients describe dysphagia, regurgitation of undigested food eaten hours or days earlier, gurgling in the neck, halitosis, chronic cough and aspiration pneumonia, with weight loss in advanced cases. A swelling in the left side of the neck that gurgles on pressure (Boyce's sign) is occasionally found. A barium swallow is the diagnostic test. Endoscopy and blind nasogastric intubation are hazardous because the instrument enters the pouch preferentially and can perforate it; endoscopy, if needed, should be done carefully under direct vision.

Small asymptomatic pouches can be observed. Symptomatic pouches are treated by:

- Endoscopic division of the common wall between pouch and oesophagus (stapled or flexible endoscopic septotomy), which divides the cricopharyngeus at the same time; this suits frail elderly patients and medium-sized pouches.
- Open operation through a left cervical incision, with **cricopharyngeal myotomy** in every case plus diverticulectomy (for large pouches) or diverticulopexy (suspending the pouch upwards).

The essential principle is that the cricopharyngeal myotomy treats the cause; excising the pouch without dividing the muscle leads to recurrence and to leaks from the suture line. Rarely, squamous carcinoma develops in a longstanding pouch.`
        },
        {
          title: "Mid-oesophageal and epiphrenic diverticula",
          content: `Mid-oesophageal diverticula were classically traction lesions caused by mediastinal tuberculosis; in a country with a high burden of tuberculosis this remains relevant. Most are small, wide-necked and asymptomatic, and need no treatment. They may occasionally form a fistula to the airway.

Epiphrenic diverticula lie just above the diaphragm and are almost always associated with a motility disorder, which must be identified by manometry. Asymptomatic ones are left alone. Symptomatic ones are treated by diverticulectomy combined with a long myotomy on the opposite wall extending onto the stomach, and a partial fundoplication, by thoracoscopic, laparoscopic or open approach. Removing the diverticulum without treating the underlying obstruction invites a staple-line leak, which is the most serious complication of this operation.`
        }
      ]
    },
    {
      title: "Oesophageal Perforation",
      content: `Oesophageal perforation is one of the most lethal injuries of the gastrointestinal tract. Mortality rises steeply when diagnosis is delayed beyond about 24 hours, because the mediastinum and pleura become infected. The surgeon's task is to suspect it early, confirm it quickly and choose a strategy that controls contamination.

**Causes:**

- Iatrogenic injury is the commonest cause in most series: dilatation of strictures or achalasia, endoscopy, transoesophageal echocardiography, nasogastric tubes, and operations near the oesophagus (thyroid, spine, lung and hiatal surgery).
- Spontaneous rupture after forceful vomiting (**Boerhaave syndrome**), usually a longitudinal tear of the left posterolateral wall of the distal oesophagus, 2–3 cm above the junction.
- Foreign bodies, especially sharp objects and impacted bones; and button batteries.
- Penetrating trauma (stab and gunshot wounds of the neck and chest) and, rarely, blunt trauma.
- Caustic ingestion, and perforation through tumours or after radiotherapy.

**Clinical features** depend on site and time. Cervical perforation causes neck pain, dysphagia, crepitus and fever. Thoracic perforation causes severe retrosternal or epigastric pain, often after vomiting, with dyspnoea, tachycardia and rapid progression to sepsis and shock. **Mackler's triad** of vomiting, lower chest pain and subcutaneous emphysema is classical for Boerhaave syndrome but is present in only a minority. Hamman's sign is a crunching sound synchronous with the heartbeat caused by mediastinal air. Boerhaave syndrome is frequently misdiagnosed as myocardial infarction, perforated peptic ulcer, pancreatitis, aortic dissection or pneumothorax.`,
      subsections: [
        {
          title: "Diagnosis of perforation",
          content: `A chest radiograph may show pneumomediastinum, surgical emphysema, a left pleural effusion or hydropneumothorax, widening of the mediastinum, and the **V sign of Naclerio** (air outlining the lower mediastinum and left hemidiaphragm). It can be normal early. An erect film also helps exclude a perforated viscus below the diaphragm.

**CT of the chest and upper abdomen with oral water-soluble contrast** is the most useful single investigation in the stable patient: it shows extraluminal air and contrast, mediastinal and pleural collections, and alternative diagnoses. A water-soluble contrast swallow can confirm and localise the leak; if it is negative but suspicion remains, dilute barium is more sensitive. Barium should not be the first contrast because it causes mediastinal inflammation if it escapes. Endoscopy is useful in experienced hands, particularly when endoscopic therapy is planned. A pleural tap yielding fluid with food particles, low pH or high amylase strongly supports the diagnosis.`
        },
        {
          title: "Management of oesophageal perforation",
          content: `The principles are the same whatever the cause: **stop oral intake, control sepsis, drain contamination, close or exclude the defect, protect the airway and provide nutrition.** All patients receive resuscitation, nil by mouth, intravenous broad-spectrum antibiotics covering oral flora (with antifungal cover in many units), a proton pump inhibitor, and early enteral nutrition through a feeding jejunostomy or a carefully placed nasojejunal tube, or parenteral nutrition when enteral feeding is not possible.

| Situation | Preferred approach |
|---|---|
| Small, contained perforation draining back into the lumen, minimal symptoms, no sepsis (often iatrogenic) | Non-operative: nil by mouth, antibiotics, nutrition, close observation, repeat imaging |
| Cervical perforation | Usually drainage through a neck incision, with repair if the hole is easily found; most heal |
| Early thoracic perforation (within about 24 hours) with healthy tissue | Thoracotomy (left for distal Boerhaave), debridement, two-layer primary repair after extending the myotomy to expose the full mucosal tear, buttress with intercostal muscle, pleura or fundus, wide drainage |
| Suitable defect in a centre with endoscopic expertise | Covered stent, clips or endoscopic vacuum therapy, combined with drainage of collections |
| Late perforation with severe mediastinitis and unhealthy tissue | Drainage with repair over a T-tube to create a controlled fistula, or exclusion and diversion (cervical oesophagostomy, gastrostomy, feeding jejunostomy) with later reconstruction |
| Perforation through cancer, end-stage achalasia, or caustic necrosis | Oesophagectomy if the patient can tolerate it, otherwise stent and drainage |

The time limit of 24 hours is a guide, not an absolute rule: a healthy-looking oesophagus can be repaired later, and a necrotic one cannot be repaired at any time. Iatrogenic perforations after pneumatic dilatation for achalasia, recognised immediately, are often managed by repair with myotomy on the opposite wall and partial fundoplication.

In a Nigerian district setting without CT or stents, a high index of suspicion, a chest radiograph, a water-soluble contrast swallow, prompt chest tube drainage, antibiotics, a feeding jejunostomy and early referral can save lives.`
        }
      ]
    },
    {
      title: "Caustic Injury and Benign Strictures",
      content: `Caustic ingestion is an important and preventable cause of oesophageal disease in Nigeria. Sodium hydroxide (caustic soda, used in local soap-making and drain cleaning) is commonly stored in reused soft drink or water bottles, and toddlers drink it accidentally; adolescents and adults ingest it deliberately, often in larger volumes. Alkalis cause **liquefactive necrosis**, which penetrates deeply and damages the oesophagus most; acids cause **coagulative necrosis**, which forms an eschar that limits penetration, and tend to injure the stomach more severely, especially the antrum.

The injury evolves in phases: acute necrosis with thrombosis in the first days; ulceration and granulation, during which the wall is weakest (roughly the first two weeks); and then collagen deposition and contraction, with stricture formation from about three weeks onward and over the following months.`,
      subsections: [
        {
          title: "Acute assessment and the Zargar classification",
          content: `Assess the airway first: stridor, drooling and hoarseness indicate laryngeal oedema and may require intubation. Look for signs of perforation (chest pain, surgical emphysema, peritonitis) and shock. Record the substance, volume and intent, and obtain psychiatric assessment in deliberate ingestion. **Do not induce vomiting, do not attempt neutralisation and do not pass a blind nasogastric tube.** Oral lesions do not reliably predict oesophageal injury; children with no symptoms after ingestion may still have injury, although significant injury is unlikely in a completely asymptomatic child.

Early endoscopy, within 12–48 hours, grades the injury and guides management. Endoscopy between about five and fifteen days after ingestion is avoided because the wall is softest then. CT is increasingly used as an alternative or complement to endoscopy for assessing transmural necrosis.

| Zargar grade | Endoscopic finding | Usual course |
|---|---|---|
| 0 | Normal | Discharge when eating |
| 1 | Oedema and hyperaemia of the mucosa | Heals without stricture |
| 2a | Friability, haemorrhage, erosions, blisters, whitish membranes, superficial ulcers | Usually heals without stricture |
| 2b | Grade 2a plus deep discrete or circumferential ulceration | High risk of stricture |
| 3a | Small scattered areas of necrosis | Stricture likely; some risk of perforation |
| 3b | Extensive necrosis | High risk of perforation, stricture and death |
| 4 | Perforation | Emergency surgery |

Grades 0–2a can start oral intake early. Grades 2b and 3 need admission, nutritional support (consider feeding gastrostomy or jejunostomy), PPI and close watch for perforation. Corticosteroids have not been shown to prevent stricture in a reliable way and are not recommended routinely. Full-thickness necrosis or perforation requires emergency resection, typically oesophagogastrectomy with cervical oesophagostomy and feeding jejunostomy, with reconstruction months later.`
        },
        {
          title: "Management of caustic and peptic strictures",
          content: `Strictures are treated first by dilatation. Bougie dilators (for example Savary–Gilliard over a guidewire) and through-the-scope balloon dilators are used under endoscopic or fluoroscopic control, increasing diameter gradually at each session (the traditional "rule of three" advises no more than three successive sizes per session). Caustic strictures are long, multiple and fibrotic, need many dilatations and carry a higher risk of perforation than peptic strictures. In children with a gastrostomy, **retrograde string-guided dilatation** with Tucker dilators passed upwards from the stomach is safe and still widely used in African practice.

Refractory strictures may respond to intralesional steroid injection, temporary stenting or incisional therapy. When dilatation fails, when the stricture is very long or the patient cannot attend regularly, **oesophageal replacement** is required, usually with colon (often the left colon on the left colic artery, placed isoperistaltically) or with a gastric pull-up, routed retrosternally or through the posterior mediastinum. Whether to remove the scarred oesophagus is debated: leaving it avoids a difficult dissection but leaves a lifelong cancer risk and the risk of a mucocoele.

Caustic strictures carry a markedly increased risk of squamous cell carcinoma, often appearing decades after the injury, so a change in symptoms in an adult with an old caustic stricture must be investigated with endoscopy and biopsy.

Peptic strictures are short, smooth and in the distal oesophagus. They are treated with dilatation and long-term high-dose PPI therapy, which reduces recurrence; malignancy must be excluded by biopsy. Antireflux surgery is considered for recurrent strictures in fit patients.`
        },
        {
          title: "Foreign bodies in the oesophagus",
          content: `In children the commonest foreign bodies are coins, which lodge at the cricopharyngeus; in adults, food boluses (often meat) impacted above a ring, stricture or eosinophilic oesophagitis, and bones, and in Nigerian practice dentures are a frequent and dangerous impacted object in adults because their wires and edges perforate. Clinical features are dysphagia, drooling, inability to swallow saliva, chest pain and, in children, refusal to feed, stridor or wheeze.

Plain radiographs of the neck, chest and abdomen (anteroposterior and lateral) locate radio-opaque objects. A coin in the oesophagus lies flat (en face) on the anteroposterior view, whereas one in the trachea lies edge-on. A **button battery** shows a double-ring (halo) on the AP film and a step-off on the lateral film; it causes liquefactive necrosis within hours and must be removed endoscopically as an emergency, ideally within two hours, because delay can lead to perforation, aortoenteric or tracheo-oesophageal fistula and death. Some poison-centre guidelines recommend giving honey (before arrival) or sucralfate (in hospital) to children over one year who swallowed the battery within the previous 12 hours, to coat the battery and reduce injury while removal is arranged; this must never delay endoscopy.

Complete obstruction (inability to swallow saliva), sharp objects, batteries and magnets need emergency removal; blunt objects and food boluses without complete obstruction can be removed within 24 hours. Flexible endoscopy suits most cases; rigid oesophagoscopy under general anaesthesia remains valuable for objects at the cricopharyngeus and is widely available in Nigerian ENT and surgical units. Pushing a bolus blindly into the stomach is risky when there is an underlying stricture. After removal, the oesophagus is inspected for injury and underlying disease.`
        }
      ]
    },
    {
      title: "Oesophageal Cancer: Epidemiology, Pathology and Presentation",
      content: `Oesophageal cancer is among the ten commonest cancers worldwide and one of the leading causes of cancer death. GLOBOCAN 2020 estimated about 600,000 new cases and over 500,000 deaths in that year, and the close similarity between incidence and mortality reflects how lethal the disease is. There are striking geographical differences. High-incidence regions for squamous cell carcinoma include parts of northern China and Central Asia, and the **African oesophageal cancer corridor**, which runs along eastern Africa from Ethiopia and Kenya through Tanzania, Malawi and Mozambique to South Africa. West Africa, including Nigeria, has a lower recorded incidence, but hospital series from Nigerian teaching hospitals consistently describe late presentation with advanced disease, a predominance of squamous cell carcinoma, and low rates of curative treatment.

The two main histological types differ in cause, site and behaviour.

| Feature | Squamous cell carcinoma | Adenocarcinoma |
|---|---|---|
| Global distribution | Commonest type worldwide; dominant in Asia and Africa | Dominant type in North America, Western Europe and Australia |
| Usual site | Upper and middle thirds | Lower third and gastro-oesophageal junction |
| Precursor | Squamous dysplasia | Barrett's oesophagus with dysplasia |
| Main risk factors | Tobacco, alcohol, very hot beverages, poor diet, nitrosamines, polycyclic hydrocarbons, achalasia, caustic stricture, tylosis, Plummer–Vinson syndrome, previous head and neck cancer | GORD, Barrett's, obesity, male sex, tobacco; Helicobacter pylori infection is inversely associated |
| Response to chemoradiotherapy | More radiosensitive; higher pathological complete response rate | Lower pathological complete response; perioperative chemotherapy also effective |

Less common tumours include gastrointestinal stromal tumours, leiomyomas (the commonest benign tumour, which is submucosal and should be enucleated rather than biopsied if surgery is planned), neuroendocrine tumours, melanoma and lymphoma.`,
      subsections: [
        {
          title: "Clinical presentation",
          content: `Early cancer is usually asymptomatic or causes vague retrosternal discomfort; it is found mainly in screening or surveillance programmes in high-income or high-incidence regions. The typical presenting symptom is **progressive dysphagia**, first to solids and then to semisolids and liquids, because the oesophagus distends easily and symptoms appear only when about two-thirds of the lumen is obstructed. Weight loss is often severe and is an important prognostic factor. Other features are odynophagia, regurgitation, aspiration and cough (suggesting a tracheo-oesophageal fistula when coughing follows drinking), hoarseness from recurrent laryngeal nerve invasion, haematemesis, anaemia, back pain from coeliac or vertebral invasion, and Horner's syndrome. Supraclavicular nodes, hepatomegaly and ascites indicate metastatic disease.

The severity of dysphagia is recorded with a simple grading such as the Mellow–Pinkas score, which runs from grade 0 (able to eat a normal diet) to grade 4 (complete dysphagia, unable to swallow saliva). This score is used to assess the need for, and the result of, palliation.

In Nigerian practice many patients reach the surgeon after months of traditional or herbal treatment, with grade 3 or 4 dysphagia, cachexia and dehydration. The first priorities are rehydration, correction of electrolytes, and a route for nutrition, before staging and decisions about treatment.`
        }
      ]
    },
    {
      title: "Staging of Oesophageal Cancer and Treatment Selection",
      content: `Accurate staging determines whether a patient can be cured, and which treatment offers the best chance. It also prevents futile major surgery in patients with occult metastases. The AJCC 8th edition TNM system stages squamous cell carcinoma and adenocarcinoma separately and provides clinical (cTNM), pathological (pTNM) and post-neoadjuvant (ypTNM) groupings.

| Category | Definition |
|---|---|
| Tis | High-grade dysplasia |
| T1a | Invades lamina propria or muscularis mucosae |
| T1b | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades adventitia |
| T4a | Invades pleura, pericardium, azygos vein, diaphragm or peritoneum (resectable) |
| T4b | Invades aorta, vertebral body or airway (unresectable) |
| N0 | No regional node metastasis |
| N1 | Metastasis in one or two regional nodes |
| N2 | Metastasis in three to six regional nodes |
| N3 | Metastasis in seven or more regional nodes |
| M1 | Distant metastasis |

Histological grade also enters the pathological stage groupings for both histological types, and tumour location enters them for squamous cell carcinoma.

Tumours of the gastro-oesophageal junction are described by the **Siewert classification**, based on the location of the tumour epicentre: type I lies 1–5 cm above the anatomical junction (distal oesophageal adenocarcinoma, often from Barrett's); type II lies from 1 cm above to 2 cm below the junction (true cardia carcinoma); type III lies 2–5 cm below the junction (subcardial gastric carcinoma). Under AJCC 8th edition, tumours whose epicentre is no more than 2 cm into the proximal stomach are staged as oesophageal cancers, and those further distal are staged as gastric cancers. Siewert type I and most type II tumours are treated by oesophagectomy; type III tumours are usually treated by extended total gastrectomy.`,
      subsections: [
        {
          title: "Staging pathway",
          content: `1. Endoscopy with multiple biopsies, recording the distance of the upper and lower limits from the incisors and the relation to the junction.
2. Contrast-enhanced CT of the chest, abdomen and pelvis (and neck for upper tumours) to look for metastases and gross local invasion.
3. If CT shows no metastases and the patient is a candidate for radical treatment, PET-CT to detect occult distant disease.
4. Endoscopic ultrasound for T and N staging, with fine-needle aspiration of suspicious nodes when the result would change management; endoscopic resection is the best staging tool for small early lesions.
5. Bronchoscopy for upper and middle third tumours to exclude airway invasion.
6. Staging laparoscopy for junctional and Siewert type II/III tumours to detect peritoneal disease.
7. Assessment of fitness: performance status, nutrition, cardiac and respiratory function, and frailty.

Every case should be discussed in a multidisciplinary team meeting with surgeon, gastroenterologist, oncologist, radiologist, pathologist, dietitian and specialist nurse. In many Nigerian centres PET-CT and EUS are unavailable or unaffordable; a careful CT, endoscopy, bronchoscopy for proximal tumours and clinical assessment still allow reasonable selection, accepting that some patients will be understaged.`
        },
        {
          title: "Treatment by stage",
          content: `| Stage and setting | Usual treatment |
|---|---|
| High-grade dysplasia and T1a without high-risk features | Endoscopic resection (EMR or ESD), followed by ablation of residual Barrett's |
| T1b, or T1a with high-risk features (poor differentiation, lymphovascular invasion, positive deep margin) | Oesophagectomy with lymphadenectomy in the fit; endoscopic or definitive chemoradiotherapy in selected unfit patients |
| T2 N0 | Surgery alone in selected small lesions; many centres give neoadjuvant therapy, especially for larger tumours |
| Locally advanced resectable (T3–T4a or N+), squamous cell carcinoma | Neoadjuvant chemoradiotherapy (CROSS regimen) then oesophagectomy; definitive chemoradiotherapy is an alternative, with salvage surgery for residual disease |
| Locally advanced resectable adenocarcinoma | Perioperative FLOT chemotherapy around oesophagectomy (increasingly preferred since ESOPEC); neoadjuvant chemoradiotherapy (CROSS) remains an accepted alternative, for example in patients unfit for FLOT |
| Cervical oesophageal squamous carcinoma | Definitive chemoradiotherapy (surgery would usually mean pharyngolaryngo-oesophagectomy) |
| Residual disease in the resection specimen after neoadjuvant chemoradiotherapy | Adjuvant nivolumab for one year (CheckMate 577), where available |
| T4b, metastatic disease or unfit patients | Palliative systemic therapy, radiotherapy, stent or brachytherapy, and supportive care |

The **CROSS trial** (van Hagen and colleagues, 2012) randomised patients to five weeks of weekly carboplatin and paclitaxel with 41.4 Gy of radiotherapy before surgery versus surgery alone. Neoadjuvant chemoradiotherapy increased R0 resection rates and improved overall survival, with the largest benefit in squamous cell carcinoma, where about half of the patients had a pathological complete response. The **ESOPEC trial** (published 2025) compared perioperative FLOT chemotherapy (5-fluorouracil, leucovorin, oxaliplatin and docetaxel) with CROSS in resectable oesophageal adenocarcinoma and found better overall survival with FLOT; guidelines are being updated, and practice still differs between centres and countries. **CheckMate 577** showed that adjuvant nivolumab improved disease-free survival in patients with residual pathological disease after neoadjuvant chemoradiotherapy and resection.

Definitive chemoradiotherapy can cure a proportion of patients with squamous cell carcinoma, and trials comparing it with surgery have shown similar overall survival with better local control after surgery. Surveillance with salvage oesophagectomy for persistent or recurrent local disease is an option in selected patients. Doses and schedules of all these regimens should follow the current protocol of the treating oncology unit.`
        }
      ]
    },
    {
      title: "Oesophagectomy: Approaches and Conduits",
      content: `Oesophagectomy aims to remove the tumour with clear longitudinal and circumferential (radial) margins, together with the regional lymph nodes, and to restore continuity with a well-vascularised conduit under no tension. A longitudinal margin of at least 5 cm is traditionally sought on the oesophagus because of submucosal spread; the circumferential margin is the more important predictor of local recurrence. Two-field lymphadenectomy (abdominal and mediastinal) is the standard in most Western and African centres; three-field lymphadenectomy, adding the cervical nodes, is practised for squamous carcinoma in some Asian centres and increases the risk of recurrent laryngeal nerve injury.

| Operation | Incisions | Anastomosis | Main indications | Advantages | Disadvantages |
|---|---|---|---|---|---|
| Ivor Lewis (two-stage) | Laparotomy (or laparoscopy) and right thoracotomy (or thoracoscopy) | Intrathoracic, at or above the azygos | Middle and lower third tumours | Excellent exposure and mediastinal lymphadenectomy; shorter conduit with good blood supply | A leak in the chest causes mediastinitis; inadequate proximal margin for high tumours |
| McKeown (three-stage) | Right thoracotomy, laparotomy and left neck incision | Cervical | Upper and middle third tumours; long tumours | Longest proximal margin; cervical leak is easier to manage | Higher rate of recurrent laryngeal nerve palsy and anastomotic stricture |
| Transhiatal (Orringer) | Laparotomy and left neck incision, no thoracotomy | Cervical | Lower third and junctional tumours; patients with poor lung function | Avoids thoracotomy | Blind mediastinal dissection; limited lymphadenectomy; risk of airway and azygos injury |
| Left thoracoabdominal | Single incision across the costal margin | Intrathoracic, usually below the aortic arch | Junctional and lower third tumours | Excellent junctional exposure through one incision | Painful; divides the costal margin and diaphragm; limited proximal reach because of the aortic arch |

A Dutch randomised trial (Hulscher and colleagues, 2002) comparing transhiatal with extended transthoracic resection for adenocarcinoma found lower early morbidity after transhiatal resection, with a trend to better long-term survival after transthoracic resection, particularly in patients with a limited number of positive nodes. The **TIME trial** (Biere and colleagues, 2012) showed that minimally invasive oesophagectomy reduced postoperative pulmonary infection compared with open surgery. Hybrid operations, for example laparoscopic abdominal and open thoracic phases, combine some of the benefits.`,
      subsections: [
        {
          title: "The gastric conduit",
          content: `The stomach is the preferred conduit because it is robust, reaches the neck, needs only one anastomosis and has a reliable blood supply. It is fashioned into a tube 4–5 cm wide along the greater curvature, removing the lesser curve with the left gastric nodes.

The vessels are handled as follows:

- The **right gastroepiploic artery** is the main supply to the conduit and must be preserved meticulously, keeping the dissection well away from the gastroepiploic arcade.
- The right gastric artery is usually preserved.
- The left gastric artery is divided at its origin with the nodes, and the short gastric vessels are divided.
- The tip of the conduit, the fundus, is supplied only through the intramural network and is the area most at risk of ischaemia, which is why many leaks and conduit necroses start there.

Some surgeons perform a pyloroplasty, pyloromyotomy or endoscopic pyloric botulinum injection to reduce delayed conduit emptying after vagotomy; others do nothing routinely, and the evidence is mixed. Indocyanine green fluorescence angiography, where available, helps choose a well-perfused site for the anastomosis. Some centres perform ischaemic conditioning by dividing the left gastric artery at laparoscopy days or weeks before resection.

The usual route is the **posterior mediastinum** (the bed of the resected oesophagus), which is the shortest and most direct. The **retrosternal** route is used when the posterior mediastinum is unsuitable, for example after a palliative bypass or when the oesophagus is left in place in caustic disease. The subcutaneous route is now rarely used.`
        },
        {
          title: "Colon and jejunum as conduits",
          content: `When the stomach is unavailable (previous gastrectomy, gastric involvement by tumour, caustic damage of the stomach), the colon or jejunum is used.

| Conduit | Blood supply | Uses | Disadvantages |
|---|---|---|---|
| Stomach | Right gastroepiploic and right gastric arteries | First choice in most adults | Reflux into the conduit; delayed emptying; tip ischaemia |
| Left or transverse colon (isoperistaltic) | Ascending branch of the left colic artery, through the marginal artery | Gastric conduit unavailable; caustic strictures; children | Three anastomoses; needs preoperative colonic assessment (and angiography in older patients); redundancy over time |
| Right colon with terminal ileum | Middle colic artery | Alternative colonic option | Less reliable vascular pattern |
| Jejunum (pedicled, often supercharged) | Jejunal arcades with microvascular augmentation | Long-segment replacement in specialist centres | Mesentery limits length; needs microvascular skills |
| Free jejunal graft | Microvascular anastomosis to neck vessels | Pharyngo-oesophageal and cervical oesophageal defects | Specialist reconstructive surgery |

Colon interposition remains a mainstay of oesophageal replacement for caustic strictures in Nigerian paediatric and adult practice, and residents should know its vascular basis, the need for bowel preparation and the importance of an isoperistaltic arrangement.`
        }
      ]
    },
    {
      title: "Perioperative Care and Complications of Oesophagectomy",
      content: `Oesophagectomy is one of the highest-risk elective operations in general surgery, and outcomes improve with hospital and surgeon volume. Careful selection and preparation are as important as technique.

**Preoperative preparation:**

- Nutrition: most patients are malnourished. Enteral feeding through a nasogastric tube passed under endoscopic guidance, or a **feeding jejunostomy**, is preferred. A gastrostomy is avoided in potentially resectable patients because it can damage the gastroepiploic arcade and compromise the gastric conduit.
- Prehabilitation: exercise, breathing exercises, incentive spirometry and smoking and alcohol cessation.
- Cardiopulmonary assessment, including spirometry and, where available, cardiopulmonary exercise testing; optimisation of diabetes, anaemia and comorbidities.
- Counselling about the operation, its risks, the change in eating pattern afterwards and the prognosis.

**Postoperative care** follows enhanced recovery principles: thoracic epidural or paravertebral analgesia, early extubation, early mobilisation, chest physiotherapy, head-up nursing to reduce aspiration, early jejunal feeding, careful fluid balance, and a planned step-up of oral intake. Many units obtain a contrast study or endoscopy only when a leak is clinically suspected rather than routinely. The Esophagectomy Complications Consensus Group (ECCG, 2015) standardised the definitions of complications so that results can be compared between centres.`,
      subsections: [
        {
          title: "Anastomotic leak and conduit necrosis",
          content: `Anastomotic leak is the most feared surgical complication. Its incidence varies widely between centres and definitions, from under 10% to over 20%. Risk factors include **conduit ischaemia** (the dominant cause), tension, poor technique, malnutrition, diabetes, cardiovascular disease, smoking and neoadjuvant therapy in some series. Leaks usually present between about the third and tenth postoperative days with fever, tachycardia, atrial fibrillation, chest pain, rising inflammatory markers, a new pleural effusion or saliva in the drains.

The ECCG grades leaks by management: **type I** needs no change in therapy or only dietary modification; **type II** needs interventional but not surgical treatment (radiological drainage, stent, endoscopic vacuum therapy); **type III** needs surgical treatment.

| Leak | Management |
|---|---|
| Cervical leak | Open the neck wound, drain, nil or limited oral intake, jejunal feeding; most heal, but stricture often follows |
| Small contained intrathoracic leak, patient stable | Antibiotics, nil by mouth, jejunal feeding, drainage of collections, and covered stent or endoscopic vacuum therapy |
| Large intrathoracic leak with sepsis | Endoscopy to assess the conduit; re-thoracotomy, debridement and drainage; repair or stent if the conduit is viable |
| Conduit necrosis | Emergency resection of the necrotic conduit, cervical oesophagostomy and feeding jejunostomy; reconstruction months later |

Every septic patient after oesophagectomy should have **endoscopy to check conduit viability**, because the management of a leak from a viable conduit differs completely from that of a necrotic conduit, and a contrast study cannot show necrosis.`
        },
        {
          title: "Other important complications",
          content: `| Complication | Features and recognition | Management |
|---|---|---|
| Pneumonia and respiratory failure | Commonest complication; aspiration, atelectasis, ARDS | Physiotherapy, antibiotics, bronchoscopy for secretions; prevention by analgesia and minimally invasive approach |
| Atrial fibrillation | Common in the first postoperative week; may herald a leak | Rate or rhythm control; always search for a leak or sepsis |
| Chylothorax | Milky high-volume chest drain output once feeding starts; triglycerides raised, chylomicrons present | Stop enteral fat or use medium-chain triglyceride feeds, or TPN; octreotide is used by some; early reoperation and thoracic duct ligation for high output (for example above 1 L per day) or failure to settle |
| Recurrent laryngeal nerve palsy | Hoarseness, weak cough, aspiration; commonest after cervical anastomosis and three-field dissection | Speech therapy, aspiration precautions, vocal cord medialisation; most temporary palsies recover |
| Delayed conduit emptying | Vomiting, early satiety, dilated conduit on X-ray | Prokinetics such as erythromycin, pyloric dilatation or botulinum injection |
| Anastomotic stricture | Dysphagia weeks to months after surgery; commoner after leak and cervical anastomosis | Endoscopic dilatation; biopsy to exclude recurrence if late |
| Reflux and regurgitation | Loss of sphincter; worse when lying flat | Head-up sleeping, PPI, small meals |
| Dumping, diarrhoea and weight loss | Vagotomy and gastric tube effects | Dietary advice, small frequent meals, dietitian follow-up |
| Diaphragmatic (hiatal) herniation of bowel | Late pain or obstruction | Surgical repair |
| Tracheobronchial injury and airway–conduit fistula | Air leak, cough with feeding | Endoscopic or surgical repair; may need stents |

Operative mortality in experienced high-volume units is low, often around 2–5%, but it is considerably higher where volume is small and critical care resources are limited. Units in resource-limited settings should audit their own outcomes honestly and use them when counselling patients.`
        },
        {
          title: "Prognosis and follow-up",
          content: `Overall five-year survival for oesophageal cancer is poor, about 20% in high-income countries and far lower in sub-Saharan Africa, where most patients present with incurable disease. For patients treated with curative intent, prognosis depends mainly on stage, especially nodal status, the circumferential resection margin and the response to neoadjuvant therapy; patients with a pathological complete response do best. Early cancers confined to the mucosa have excellent survival after endoscopic or surgical treatment.

Follow-up after curative treatment focuses on nutrition, weight, dysphagia, reflux and psychological support, with investigation of new symptoms. Routine intensive imaging surveillance has not been shown clearly to improve survival in all settings, and practice varies; patients who could receive further treatment for recurrence, such as salvage surgery after definitive chemoradiotherapy, need closer follow-up.`
        }
      ]
    },
    {
      title: "Palliation of Malignant Dysphagia",
      content: `Most patients with oesophageal cancer, especially in Nigeria, cannot be cured. The aims of palliation are to restore swallowing (at least of saliva and liquids), maintain nutrition, control pain and bleeding, treat fistulae, and support the patient and family, while avoiding interventions whose burden outweighs their benefit. Life expectancy, performance status, tumour site and length, presence of a fistula, cost and local availability guide the choice.

| Method | Speed of relief | Best use | Problems |
|---|---|---|---|
| Self-expanding metal stent (covered) | Immediate | Short life expectancy; tracheo-oesophageal fistula (covered stent seals it) | Migration, tumour overgrowth, pain, bleeding, reflux when across the junction; cost |
| Intraluminal brachytherapy | Gradual over weeks | Patients expected to live several months | Requires brachytherapy facilities; fistula and stricture |
| External beam radiotherapy, with or without chemotherapy | Gradual | Good performance status; also controls bleeding and pain | Requires repeated attendance; oesophagitis during treatment |
| Endoscopic dilatation | Immediate but brief | Bridge to stent or radiotherapy | Short-lived; perforation risk |
| Laser or argon plasma ablation | Rapid | Exophytic tumours; stent overgrowth | Repeated sessions; specialist equipment |
| Feeding jejunostomy or gastrostomy | Restores nutrition, not swallowing | Patients unable to swallow and unsuitable for stent; during radiotherapy | Does not relieve inability to swallow saliva |
| Palliative resection or bypass | Durable if survived | Very rarely justified | High morbidity and mortality for limited benefit |

A Dutch randomised trial (Homs and colleagues, 2004) found that stents relieved dysphagia faster, whereas single-dose brachytherapy gave better long-term dysphagia relief with fewer complications in patients who lived longer. This supports the principle: stent for those expected to live a short time or with a fistula, radiotherapy-based treatment for those with longer expected survival.`,
      subsections: [
        {
          title: "Palliative care in the Nigerian setting",
          content: `In many Nigerian hospitals stents and brachytherapy are unavailable or unaffordable, and radiotherapy involves long travel and waiting times. A realistic plan often includes:

- Rehydration and correction of electrolytes on admission.
- A feeding jejunostomy (or gastrostomy if surgery is never contemplated) for patients who cannot swallow liquids, with family training in blenderised feeds.
- Endoscopic or fluoroscopic dilatation as a bridge.
- Referral for palliative external beam radiotherapy where accessible.
- Analgesia following the WHO ladder, with liquid or rectal morphine preparations when swallowing is poor.
- Management of saliva (positioning, suction, anticholinergic agents) and of aspiration.
- Early involvement of palliative care, spiritual support and honest communication with the family about prognosis.

Historically, rigid plastic tubes such as the Celestin and Atkinson tubes were pushed through tumours at laparotomy or endoscopy; they have been replaced by metal stents because of high perforation and migration rates, but residents may still encounter them in older literature and examinations.`
        }
      ]
    },
    {
      title: "Special Groups and Resource-Limited Practice",
      content: `Children, the elderly and pregnant women present particular problems in oesophageal disease, and the realities of the Nigerian health system shape what can be offered to all patients.`,
      subsections: [
        {
          title: "Children",
          content: `Oesophageal disease in children is dominated by congenital and accidental conditions. **Oesophageal atresia with or without tracheo-oesophageal fistula** occurs in about one in 3,000–4,500 live births and is classified by Gross: type C (proximal atresia with distal fistula) accounts for about 85% of cases. It presents with polyhydramnios, drooling, choking on the first feed and inability to pass a nasogastric tube, which coils in the upper pouch on X-ray; air in the stomach indicates a distal fistula. Associated anomalies (VACTERL) must be sought. Treatment is division of the fistula and primary anastomosis, with staged procedures or replacement for long gaps. Late complications include anastomotic stricture, reflux and tracheomalacia. This condition is covered in detail elsewhere in the paediatric surgery curriculum.

Caustic ingestion and foreign bodies, especially coins and button batteries, are the other major paediatric problems in Nigeria. Prevention through public education (never store caustic soda in drink bottles, keep batteries away from children) is the most effective intervention. Children with caustic strictures often need years of dilatation, a gastrostomy for nutrition and string-guided dilatation, and some need colonic or gastric replacement. Achalasia occurs in children and is treated with dilatation, Heller myotomy or POEM in specialist centres.`
        },
        {
          title: "The elderly",
          content: `Pharyngeal pouch, paraoesophageal hernia, achalasia and cancer are common in older patients. Age alone is not a contraindication to surgery; physiological fitness, frailty, nutrition and the patient's wishes matter more. For frail elderly patients less invasive options are preferred: endoscopic septotomy for pharyngeal pouch, botulinum injection or dilatation for achalasia, definitive chemoradiotherapy or palliation for cancer, and conservative management of asymptomatic hiatal hernias. Oesophagectomy in the elderly carries higher mortality and pulmonary morbidity, so selection must be rigorous.`
        },
        {
          title: "Pregnancy",
          content: `Heartburn is very common in pregnancy because of progesterone-mediated relaxation of the lower sphincter and rising intra-abdominal pressure. It is managed with lifestyle measures, antacids and alginates, then H2-receptor antagonists and, when needed, PPIs, which are considered acceptable in pregnancy. Surgery for reflux is deferred until after delivery. Severe hyperemesis gravidarum can rarely cause Mallory–Weiss tears or Boerhaave rupture, which must be considered in a vomiting pregnant woman with chest pain. Oesophageal cancer and achalasia in pregnancy are rare; their management requires obstetric, surgical and oncological collaboration and depends on gestation and stage.`
        },
        {
          title: "Practice in resource-limited settings",
          content: `In Nigeria the main barriers to good oesophageal care are late presentation, cost (out-of-pocket payment for endoscopy, CT, chemotherapy and stents), limited access to radiotherapy, few units performing oesophagectomy regularly, and limited intensive care capacity. Practical responses include:

- Treat adult dysphagia as cancer until proven otherwise, and refer early for endoscopy rather than giving repeated empirical treatment.
- Use the barium or water-soluble contrast swallow well; it remains a valuable and affordable test.
- Concentrate oesophagectomy in units with adequate volume, anaesthesia, critical care and nursing experience, and audit outcomes.
- Prioritise nutrition: a feeding jejunostomy is cheap, safe and transforms the condition of many patients before any definitive decision.
- Master safe dilatation, rigid oesophagoscopy and string-guided dilatation, which treat many benign strictures and foreign bodies without expensive equipment.
- Engage in prevention: education on caustic soda storage, tobacco and alcohol control, and button battery safety.
- Integrate palliative care early and communicate honestly about prognosis and cost.`
        }
      ]
    }
  ],
  keyPoints: [
    "The oesophagus has no serosa, a segmental blood supply and a longitudinal submucosal lymphatic plexus; these features explain fragile anastomoses, early local spread and skip nodal metastases.",
    "Adult dysphagia is an alarm symptom: every patient needs endoscopy with biopsy of any stricture or mass.",
    "Achalasia is failure of lower sphincter relaxation with absent peristalsis; endoscopy must exclude pseudoachalasia from cardia cancer before treatment.",
    "Chicago Classification type II achalasia responds best to treatment; type III responds poorly to dilatation and standard myotomy and is well suited to POEM.",
    "Heller myotomy must extend 2–3 cm onto the stomach and is combined with a partial (Dor or Toupet) fundoplication, never a full Nissen.",
    "Antireflux surgery gives the best results in patients with typical symptoms, a good PPI response and objective evidence of reflux; manometry before surgery excludes achalasia and absent contractility.",
    "Oesophageal perforation is a time-critical emergency: CT with oral water-soluble contrast confirms it, and management rests on nil by mouth, antibiotics, drainage, closure or exclusion of the defect and nutrition.",
    "Caustic soda ingestion is a major preventable cause of stricture in Nigeria; grade with early endoscopy (Zargar), avoid emesis and neutralisation, and remember the long-term cancer risk.",
    "Button batteries in the oesophagus are an emergency requiring removal within hours.",
    "Squamous cell carcinoma predominates in Africa and Asia; adenocarcinoma arising from Barrett's predominates in the West.",
    "Staging uses AJCC 8th edition TNM; T4b (aorta, vertebra, airway) and M1 disease are unresectable.",
    "Locally advanced resectable cancer is treated with neoadjuvant chemoradiotherapy (CROSS) or, for adenocarcinoma, perioperative FLOT, followed by oesophagectomy; cervical squamous cancer is treated with definitive chemoradiotherapy.",
    "The gastric conduit depends on the right gastroepiploic artery; its tip is the most ischaemia-prone part.",
    "Any septic patient after oesophagectomy needs endoscopy to assess conduit viability; necrosis demands resection and diversion.",
    "Palliation should match life expectancy: stents for short survival or fistula, radiotherapy-based approaches for longer survival, and feeding jejunostomy when swallowing cannot be restored."
  ],
  examTips: [
    "When asked about dysphagia, structure your answer: oropharyngeal versus oesophageal, mechanical versus motility, then progressive versus intermittent; examiners reward this framework.",
    "Know the four endoscopic distances (15, 25, 27 and 40 cm) and the three anatomical constrictions; they are favourite viva questions and explain where foreign bodies lodge.",
    "For achalasia, always mention the need to exclude pseudoachalasia by endoscopy, and quote the Chicago Classification types with their treatment implications.",
    "For Boerhaave syndrome, give Mackler's triad, the left posterolateral distal site, the V sign of Naclerio, the choice of water-soluble contrast first, and the importance of the 24-hour window.",
    "For oesophagectomy, be ready to compare Ivor Lewis, McKeown and transhiatal operations in a table, including the site of anastomosis and the consequences of a leak at each site.",
    "Quote landmark trials by name and finding (CROSS, CheckMate 577, ESOPEC, TIME, Hulscher's transhiatal trial) but do not invent numbers you are unsure of.",
    "In the clinical examination, look for supraclavicular nodes, hepatomegaly, ascites and cachexia in a patient with dysphagia; their presence changes the plan from cure to palliation.",
    "In Nigerian contexts, examiners expect discussion of caustic strictures, late presentation, feeding jejunostomy and realistic palliation."
  ],
  clinicalPearls: [
    "An older patient with apparent achalasia, a short history and rapid weight loss has cancer of the cardia until proven otherwise.",
    "Atrial fibrillation in the first week after oesophagectomy is an anastomotic leak until proven otherwise; look for it before simply controlling the rate.",
    "Do not place a gastrostomy in a patient who may later need oesophagectomy; use a feeding jejunostomy to protect the gastroepiploic arcade.",
    "In Boerhaave syndrome, the mucosal tear is longer than the muscle tear; extend the myotomy until both ends of the mucosal defect are seen before repairing it.",
    "Never pass a blind nasogastric tube in a patient with a pharyngeal pouch or a recent caustic ingestion.",
    "A coin seen en face on the anteroposterior film is in the oesophagus; a double-ring halo means a button battery and an emergency.",
    "Milky chest drain fluid that appears when enteral feeding starts after oesophagectomy is chylothorax; check triglycerides and stop fat.",
    "A cervical anastomotic leak is usually managed by opening the neck wound; an intrathoracic leak can kill within hours and needs urgent control."
  ],
  commonMistakes: [
    "Treating adult dysphagia empirically with antacids or PPIs for months without endoscopy, so that a cancer becomes unresectable.",
    "Performing a full 360° Nissen fundoplication with a Heller myotomy or in a patient with absent peristalsis, producing severe postoperative dysphagia.",
    "Using barium as the first contrast agent when a perforation or leak is suspected.",
    "Excising a pharyngeal pouch or epiphrenic diverticulum without dividing the underlying obstructing muscle, leading to leak and recurrence.",
    "Inducing vomiting or attempting neutralisation after caustic ingestion, or performing first endoscopy in the second week when the wall is weakest.",
    "Relying on a contrast swallow to exclude conduit necrosis in a septic patient after oesophagectomy instead of performing endoscopy.",
    "Offering oesophagectomy without proper staging, or to patients with T4b or metastatic disease, exposing them to major risk without benefit.",
    "Delaying removal of an oesophageal button battery for a routine list."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the oesophagus.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.",
    "Yadlapati R, Kahrilas PJ, Fox MR, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil. 2021;33:e14058.",
    "Vaezi MF, Pandolfino JE, Yadlapati RH, Greer KB, Kavitt RT. ACG Clinical Guidelines: diagnosis and management of achalasia. Am J Gastroenterol. 2020;115:1393–1411.",
    "Werner YB, Hakanson B, Martinek J, et al. Endoscopic or surgical myotomy in patients with idiopathic achalasia. N Engl J Med. 2019;381:2219–2229.",
    "Gyawali CP, Kahrilas PJ, Savarino E, et al. Modern diagnosis of GERD: the Lyon Consensus. Gut. 2018;67:1351–1362.",
    "Gyawali CP, Yadlapati R, Fass R, et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut. 2024;73:361–371.",
    "Fitzgerald RC, di Pietro M, Ragunath K, et al. British Society of Gastroenterology guidelines on the diagnosis and management of Barrett's oesophagus. Gut. 2014;63:7–42.",
    "Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37:165–169.",
    "Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71:209–249.",
    "Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.",
    "van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer (CROSS). N Engl J Med. 2012;366:2074–2084.",
    "Kelly RJ, Ajani JA, Kuzdzal J, et al. Adjuvant nivolumab in resected esophageal or gastroesophageal junction cancer (CheckMate 577). N Engl J Med. 2021;384:1191–1203.",
    "Hoeppner J, Brunner T, Schmoor C, et al. Perioperative chemotherapy or preoperative chemoradiotherapy in esophageal cancer (ESOPEC). N Engl J Med. 2025.",
    "Hulscher JB, van Sandick JW, de Boer AG, et al. Extended transthoracic resection compared with limited transhiatal resection for adenocarcinoma of the esophagus. N Engl J Med. 2002;347:1662–1669.",
    "Biere SS, van Berge Henegouwen MI, Maas KW, et al. Minimally invasive versus open oesophagectomy for patients with oesophageal cancer: a multicentre, open-label, randomised controlled trial (TIME). Lancet. 2012;379:1887–1892.",
    "Low DE, Alderson D, Cecconello I, et al. International consensus on standardization of data collection for complications associated with esophagectomy: Esophagectomy Complications Consensus Group (ECCG). Ann Surg. 2015;262:286–294.",
    "Homs MY, Steyerberg EW, Eijkenboom WM, et al. Single-dose brachytherapy versus metal stent placement for the palliation of dysphagia from oesophageal cancer: multicentre randomised trial. Lancet. 2004;364:1497–1504.",
    "National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Esophageal and Esophagogastric Junction Cancers. Current version."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 38-year-old teacher has an 18-month history of dysphagia to both solids and liquids, nocturnal regurgitation of undigested food and a 6 kg weight loss. Barium swallow shows a dilated oesophagus with a smooth distal taper. Endoscopy shows retained food but no mucosal lesion, and the scope passes the junction with gentle pressure. What is the most appropriate next investigation before definitive treatment?",
      options: [
        "24-hour ambulatory pH monitoring",
        "Endoscopic ultrasound of the gastro-oesophageal junction",
        "High-resolution oesophageal manometry",
        "Contrast-enhanced CT of the chest and abdomen",
        "Gastric emptying scintigraphy"
      ],
      correctAnswer: 2,
      explanation: "The picture is classical achalasia in a young patient with a long history, and endoscopy has already excluded an obvious mucosal cause. High-resolution manometry confirms the diagnosis and gives the Chicago subtype, which predicts the response to dilatation, Heller myotomy or POEM. pH monitoring is for reflux and may be falsely positive from stasis. CT and endoscopic ultrasound are used when pseudoachalasia is suspected, for example in an older patient with a short history and rapid weight loss. Gastric emptying studies do not answer the question."
    },
    {
      id: "q2",
      question: "A 45-year-old man with achalasia undergoes laparoscopic Heller myotomy. Manometry before surgery showed elevated integrated relaxation pressure with 100% failed peristalsis and no pressurisation. Which addition to the myotomy is most appropriate?",
      options: [
        "A partial (Dor or Toupet) fundoplication",
        "A 360° Nissen fundoplication calibrated over a bougie",
        "A pyloroplasty to aid gastric emptying",
        "Routine highly selective vagotomy",
        "No antireflux procedure, because the oesophagus is aperistaltic"
      ],
      correctAnswer: 0,
      explanation: "Dividing the lower sphincter abolishes the antireflux barrier, so a fundoplication is added to reduce postoperative reflux; trials support adding one. Because the oesophagus is aperistaltic, a 360° Nissen wrap creates an obstruction the oesophagus cannot overcome and causes severe dysphagia, so a partial anterior Dor or posterior Toupet wrap is used. Omitting any antireflux procedure leads to more reflux, which is the main drawback of POEM. Pyloroplasty and vagotomy have no role in a Heller myotomy."
    },
    {
      id: "q3",
      question: "A 50-year-old woman has manometry showing elevated integrated relaxation pressure, no normal peristalsis and premature spastic contractions in 40% of swallows, with severe chest pain and dysphagia. Which treatment is most likely to give a durable result?",
      options: [
        "Oral nifedipine before meals",
        "Endoscopic botulinum toxin injection repeated every six months",
        "Graded pneumatic dilatation to 30 mm",
        "Laparoscopic Nissen fundoplication",
        "Peroral endoscopic myotomy with a long myotomy tailored to the spastic segment"
      ],
      correctAnswer: 4,
      explanation: "This is type III (spastic) achalasia by the Chicago Classification. The spastic segment extends well up the oesophageal body, so a standard short Heller myotomy or pneumatic dilatation, which address only the sphincter, give the poorest results in this subtype. POEM allows a long myotomy tailored to the length of the spastic segment shown on manometry. Nifedipine and botulinum toxin give only temporary relief. A Nissen fundoplication would worsen obstruction and has no role in achalasia."
    },
    {
      id: "q4",
      question: "A 72-year-old man presents with dysphagia diagnosed as achalasia elsewhere. His symptoms began four months ago and he has lost 12 kg. Barium swallow shows a narrowed distal oesophagus. At endoscopy there is marked resistance at the junction, and retroflexion shows an irregular cardia. What is the most likely diagnosis?",
      options: [
        "Type II achalasia with secondary candidiasis",
        "Pseudoachalasia from carcinoma of the cardia",
        "Peptic stricture with Barrett's oesophagus",
        "Paraoesophageal hiatal hernia",
        "Distal oesophageal spasm"
      ],
      correctAnswer: 1,
      explanation: "Older age, a short history, rapid and marked weight loss, resistance to passage of the endoscope and an abnormal cardia all point to pseudoachalasia, usually caused by adenocarcinoma of the cardia infiltrating the sphincter and its nerve supply. Deep biopsies, CT and endoscopic ultrasound are needed. Primary achalasia usually has a longer history and the scope passes with little resistance. A peptic stricture follows longstanding reflux and is smooth. Distal spasm causes intermittent symptoms and chest pain without an irregular cardia."
    },
    {
      id: "q5",
      question: "A 42-year-old man has typical heartburn and regurgitation that respond to omeprazole but return whenever he stops it. He wishes to avoid lifelong medication. Endoscopy shows LA grade C oesophagitis and a 3 cm sliding hiatal hernia. Before laparoscopic fundoplication, which investigation is most important to add?",
      options: [
        "24-hour pH monitoring to confirm reflux",
        "Gastric emptying scintigraphy",
        "Endoscopic ultrasound",
        "High-resolution oesophageal manometry",
        "PET-CT"
      ],
      correctAnswer: 3,
      explanation: "LA grade C oesophagitis is already conclusive evidence of GORD by the Lyon Consensus, so pH monitoring adds little here. Manometry is needed before any fundoplication to exclude achalasia and absent contractility, for example in scleroderma, which would make a full wrap dangerous and would change the operation to a partial wrap or another approach. Gastric emptying studies are only needed if gastroparesis is suspected. Endoscopic ultrasound and PET-CT are cancer staging tests with no role in benign reflux."
    },
    {
      id: "q6",
      question: "A 70-year-old woman with a known large hiatal hernia presents with severe epigastric pain, repeated retching without producing vomitus, and the house officer cannot pass a nasogastric tube. Chest radiograph shows a large gas-filled viscus behind the heart. What is the most likely diagnosis?",
      options: [
        "Acute gastric volvulus in a paraoesophageal hernia",
        "Boerhaave syndrome",
        "Acute myocardial infarction",
        "Perforated duodenal ulcer",
        "Mallory–Weiss tear"
      ],
      correctAnswer: 0,
      explanation: "Borchardt's triad of severe epigastric pain, retching without vomiting and inability to pass a nasogastric tube, in a patient with a large hiatal hernia and a retrocardiac gas-filled viscus, indicates acute gastric volvulus within a paraoesophageal hernia. It is a surgical emergency because the stomach can strangulate. Boerhaave syndrome follows forceful vomiting and gives pneumomediastinum or effusion. Myocardial infarction does not prevent tube passage. A perforated ulcer gives free subdiaphragmatic gas. A Mallory–Weiss tear causes haematemesis after vomiting."
    },
    {
      id: "q7",
      question: "A 55-year-old man with a 15-year history of reflux has a 6 cm segment of Barrett's oesophagus. Biopsies show high-grade dysplasia confirmed by two pathologists, and there is a 1 cm nodule within the segment. CT is normal. What is the most appropriate management?",
      options: [
        "High-dose PPI and repeat endoscopy in three years",
        "Laparoscopic Nissen fundoplication",
        "Endoscopic resection of the nodule followed by ablation of the remaining Barrett's",
        "Immediate transthoracic oesophagectomy",
        "Definitive chemoradiotherapy"
      ],
      correctAnswer: 2,
      explanation: "High-grade dysplasia with a visible nodule is managed by endoscopic resection of the nodule, which also stages it accurately, followed by ablation of the remaining Barrett's. Oesophagectomy is reserved for submucosal invasion or high-risk features found in the resection specimen. Surveillance alone is inappropriate because the risk of progression with high-grade dysplasia is high. Fundoplication controls reflux but does not treat dysplasia. Chemoradiotherapy is not a treatment for dysplasia and carries needless toxicity."
    },
    {
      id: "q8",
      question: "An 80-year-old frail man has halitosis, gurgling in the neck, regurgitation of food eaten the previous day and recurrent chest infections. Barium swallow shows a 4 cm posterior pharyngeal pouch. He has significant cardiac disease. What is the most appropriate treatment?",
      options: [
        "Open diverticulectomy alone without myotomy",
        "Observation with a soft diet",
        "Blind nasogastric tube feeding",
        "Thoracoscopic diverticulectomy",
        "Endoscopic division of the common wall between pouch and oesophagus"
      ],
      correctAnswer: 4,
      explanation: "This is a symptomatic Zenker's diverticulum causing aspiration, so treatment is needed. In a frail elderly patient, endoscopic stapled or flexible septotomy divides the common wall and the cricopharyngeus together, with short anaesthesia and quick recovery. Diverticulectomy without cricopharyngeal myotomy leaves the cause untreated and risks leak and recurrence. Observation leaves him at risk of aspiration pneumonia. Blind nasogastric intubation can enter and perforate the pouch. The pouch is cervical, so thoracoscopy is inappropriate."
    },
    {
      id: "q9",
      question: "A 48-year-old man develops severe lower chest pain after a bout of heavy vomiting following a party. He is tachycardic and has crepitus in the neck. Chest radiograph shows pneumomediastinum and a small left pleural effusion. Which is the most appropriate next investigation?",
      options: [
        "Barium swallow",
        "Upper GI endoscopy under sedation in the ward",
        "Serum troponin and observation",
        "CT of chest and upper abdomen with oral water-soluble contrast",
        "Abdominal ultrasound"
      ],
      correctAnswer: 3,
      explanation: "The history and radiograph strongly suggest Boerhaave syndrome. CT with oral water-soluble contrast confirms extraluminal air and contrast, shows mediastinal and pleural collections and excludes other diagnoses, so it guides the choice between operative and non-operative management. Barium should not be the first contrast because extravasated barium inflames the mediastinum. Ward endoscopy under sedation in a septic patient is unsafe and is best done in theatre when needed. Troponin and ultrasound would delay a time-critical diagnosis."
    },
    {
      id: "q10",
      question: "A 52-year-old man is diagnosed with Boerhaave syndrome 10 hours after onset. CT shows a distal oesophageal tear with a left pleural collection. He is septic but stable after resuscitation, and the tissues are expected to be healthy. What is the most appropriate definitive management?",
      options: [
        "Nil by mouth and intravenous antibiotics alone",
        "Left thoracotomy, debridement, primary two-layer repair with buttress, and wide drainage",
        "Emergency transhiatal oesophagectomy",
        "Cervical oesophagostomy and gastrostomy without thoracic drainage",
        "Laparotomy and Nissen fundoplication"
      ],
      correctAnswer: 1,
      explanation: "Early Boerhaave rupture into the left chest with healthy tissue is best managed by left thoracotomy, extending the muscle split to expose the full mucosal tear, two-layer repair, buttressing with intercostal muscle, pleura or fundus, and wide drainage, together with antibiotics and jejunal feeding. Antibiotics alone suit only small contained leaks without a pleural collection. Oesophagectomy is reserved for underlying cancer or unrepairable tissue. Diversion without drainage leaves the sepsis untreated. Fundoplication alone does not close or drain the thoracic tear."
    },
    {
      id: "q11",
      question: "A 3-year-old boy drank caustic soda solution stored in a soft drink bottle six hours ago. He is drooling but has no stridor, his chest radiograph is normal, and his vital signs are stable. What is the most appropriate next step?",
      options: [
        "Give syrup of ipecac to induce vomiting",
        "Upper GI endoscopy within 12–48 hours to grade the injury",
        "Give dilute vinegar orally to neutralise the alkali",
        "Pass a nasogastric tube and lavage the stomach",
        "Discharge home with a soft diet because there is no stridor"
      ],
      correctAnswer: 1,
      explanation: "A symptomatic child (drooling) after caustic soda ingestion needs early endoscopy, ideally within 12–48 hours, to grade the injury by the Zargar classification and guide feeding and follow-up. Induced vomiting re-exposes the oesophagus and risks aspiration. Neutralisation produces an exothermic reaction and worsens injury. Blind nasogastric intubation and lavage risk perforation and vomiting. Drooling indicates likely injury, so discharge without evaluation is unsafe, even without stridor."
    },
    {
      id: "q12",
      question: "A 25-year-old woman ingested caustic soda in a suicide attempt. Endoscopy at 24 hours shows deep circumferential ulceration of the mid-oesophagus without necrosis. She is stable. Which statement about her management is most accurate?",
      options: [
        "Systemic corticosteroids reliably prevent stricture and should be given",
        "Repeat endoscopy and dilatation should start on the tenth day after ingestion",
        "She can be discharged on a normal diet once she swallows saliva",
        "She is at high risk of stricture and needs nutritional support and follow-up contrast studies",
        "Immediate oesophagectomy is indicated"
      ],
      correctAnswer: 3,
      explanation: "Deep circumferential ulceration without necrosis is Zargar grade 2b, which carries a high risk of stricture. She needs admission, nutritional support (often a feeding tube or jejunostomy), PPI, psychiatric care and a contrast study at about three weeks to detect stricture. Steroids have not reliably prevented strictures. Instrumentation around days 5–15 is avoided because the wall is weakest. Early discharge on a normal diet ignores the stricture risk. Oesophagectomy is reserved for full-thickness necrosis or perforation."
    },
    {
      id: "q13",
      question: "A 2-year-old girl is brought in after possibly swallowing an object from a television remote control two hours ago. She is drooling. The anteroposterior chest radiograph shows a round radio-opaque object in the upper oesophagus with a double-ring outline. What is the most appropriate management?",
      options: [
        "Emergency endoscopic removal without delay",
        "Repeat radiograph in 24 hours to see if it has passed",
        "Elective endoscopy on the next routine list",
        "Oral laxative and stool inspection",
        "Glucagon injection to relax the oesophagus"
      ],
      correctAnswer: 0,
      explanation: "The double-ring or halo sign identifies a button battery. In the oesophagus it generates hydroxide at the negative pole and causes liquefactive necrosis within hours, leading to perforation, tracheo-oesophageal fistula and fatal aortoenteric fistula. It must be removed endoscopically as an emergency, ideally within two hours. Waiting for spontaneous passage or placing it on a routine list is dangerous. Laxatives apply only once a battery is beyond the stomach in selected cases. Glucagon is sometimes tried for food bolus impaction, not batteries."
    },
    {
      id: "q14",
      question: "A 62-year-old man from Enugu has progressive dysphagia over four months, now to liquids, and has lost 15 kg. He smokes and drinks heavily. Endoscopy shows an ulcerated mass at 28–33 cm from the incisors. Which histological type is most likely, and why?",
      options: [
        "Adenocarcinoma, because it is now the commonest type worldwide",
        "Adenocarcinoma, because middle third tumours arise from Barrett's",
        "Leiomyosarcoma, because the mass is ulcerated",
        "Gastrointestinal stromal tumour, because of the rapid weight loss",
        "Squamous cell carcinoma, because of the mid-oesophageal site and tobacco and alcohol use"
      ],
      correctAnswer: 4,
      explanation: "A middle third tumour in a smoker and heavy drinker in Nigeria is most likely squamous cell carcinoma, which predominates in Africa and Asia and is associated with tobacco, alcohol and hot beverages. Adenocarcinoma dominates in Western countries, typically affects the lower third and arises from Barrett's, so neither adenocarcinoma option fits. Leiomyosarcoma and GIST are rare submucosal tumours; ulceration and weight loss do not point to them. Biopsy confirms the type."
    },
    {
      id: "q15",
      question: "A 58-year-old man has a lower third oesophageal squamous cell carcinoma. CT and PET-CT show no distant metastases. EUS shows invasion into the adventitia with two enlarged paraoesophageal nodes (cT3 N1). He is fit. What is the most appropriate treatment?",
      options: [
        "Endoscopic submucosal dissection",
        "Immediate oesophagectomy without neoadjuvant therapy",
        "Neoadjuvant chemoradiotherapy followed by oesophagectomy",
        "Palliative self-expanding metal stent",
        "Palliative chemotherapy alone"
      ],
      correctAnswer: 2,
      explanation: "This is locally advanced but resectable disease in a fit patient. The CROSS trial showed that neoadjuvant carboplatin and paclitaxel with 41.4 Gy radiotherapy before surgery improved R0 resection and overall survival compared with surgery alone, with the greatest benefit in squamous cell carcinoma. Endoscopic resection is only for intramucosal disease. Surgery alone gives worse survival in node-positive T3 disease. Stenting and palliative chemotherapy are for unresectable, metastatic or unfit patients, not for those with curable disease."
    },
    {
      id: "q16",
      question: "During staging of a mid-oesophageal squamous carcinoma, bronchoscopy and CT show the tumour invading the posterior wall of the left main bronchus. There are no distant metastases. How is this tumour classified for treatment purposes?",
      options: [
        "T3, resectable by Ivor Lewis oesophagectomy",
        "T4a, resectable with en bloc pleura",
        "T4b, unresectable",
        "M1a, metastatic",
        "T2, resectable after neoadjuvant therapy"
      ],
      correctAnswer: 2,
      explanation: "Under AJCC 8th edition, invasion of the airway, aorta or vertebral body is T4b, which is considered unresectable; treatment is usually definitive chemoradiotherapy or palliation, with attention to the risk of tracheo-oesophageal fistula. T4a covers invasion of pleura, pericardium, azygos vein, diaphragm or peritoneum, which can be resected en bloc. T3 means invasion of the adventitia only, and T2 the muscularis propria. Direct local invasion of the airway is a T category, not M disease."
    },
    {
      id: "q17",
      question: "A 60-year-old woman has a squamous cell carcinoma at 17–20 cm from the incisors, just below the cricopharyngeus. Staging shows no metastases. What is the preferred primary treatment?",
      options: [
        "Ivor Lewis oesophagectomy",
        "Transhiatal oesophagectomy",
        "Endoscopic submucosal dissection",
        "Self-expanding metal stent",
        "Definitive chemoradiotherapy"
      ],
      correctAnswer: 4,
      explanation: "Cervical oesophageal squamous cell carcinoma is usually treated with definitive chemoradiotherapy, because surgery would often require pharyngolaryngo-oesophagectomy with loss of the larynx, and squamous cancers are radiosensitive. An Ivor Lewis operation places the anastomosis in the chest and cannot give an adequate proximal margin for a cervical tumour. A transhiatal approach also does not resolve the cervical margin problem. Endoscopic dissection is only for superficial disease. A stent near the cricopharyngeus is poorly tolerated and is palliative."
    },
    {
      id: "q18",
      question: "During an Ivor Lewis oesophagectomy, the surgeon fashions a greater curvature gastric tube. Which vessel must be preserved because it is the principal blood supply of the conduit?",
      options: [
        "Right gastroepiploic artery",
        "Left gastric artery",
        "Short gastric arteries",
        "Left gastroepiploic artery",
        "Left inferior phrenic artery"
      ],
      correctAnswer: 0,
      explanation: "The gastric conduit is based on the right gastroepiploic artery, with a contribution from the right gastric artery. The left gastric artery is divided at its origin with its nodal basin, and the short gastric and left gastroepiploic vessels are divided to mobilise the fundus and greater curve. The left inferior phrenic artery supplies the abdominal oesophagus and diaphragm, not the conduit. Injury to the right gastroepiploic arcade is a leading cause of conduit ischaemia and leak."
    },
    {
      id: "q19",
      question: "A 66-year-old man with a lower third adenocarcinoma and poor lung function (FEV1 55% predicted) is to undergo resection. The surgeon wants to avoid a thoracotomy. Which operation fits this aim, and what is its main oncological limitation?",
      options: [
        "Ivor Lewis oesophagectomy; risk of mediastinitis from a thoracic leak",
        "Transhiatal oesophagectomy; limited mediastinal lymphadenectomy",
        "McKeown oesophagectomy; high rate of recurrent laryngeal nerve palsy",
        "Left thoracoabdominal oesophagectomy; limited proximal reach",
        "Total gastrectomy; inadequate oesophageal margin"
      ],
      correctAnswer: 1,
      explanation: "Transhiatal oesophagectomy uses abdominal and cervical incisions without a thoracotomy, which suits patients with poor respiratory reserve and lower third tumours. Its main oncological limitation is that the mediastinal dissection is blind and limited, so lymphadenectomy is less complete. Ivor Lewis, McKeown and left thoracoabdominal operations all need a thoracic incision, so they do not meet the aim, although each limitation listed for them is real. Total gastrectomy is for Siewert type III tumours, not lower third oesophageal cancers."
    },
    {
      id: "q20",
      question: "On the fifth day after an Ivor Lewis oesophagectomy, a patient develops fever, new atrial fibrillation and a right pleural effusion. CT shows a small amount of extraluminal contrast near the anastomosis. Before deciding on treatment, which investigation is most important?",
      options: [
        "Repeat CT in 48 hours",
        "Echocardiography",
        "Barium swallow",
        "Endoscopy to assess viability of the gastric conduit",
        "Blood cultures alone"
      ],
      correctAnswer: 3,
      explanation: "An intrathoracic anastomotic leak is confirmed. Its management depends on whether the conduit is viable: a viable conduit with a small leak may be treated with drainage, stent or endoscopic vacuum therapy, whereas conduit necrosis needs urgent resection and diversion. Only endoscopy reliably shows the mucosa of the conduit. Delaying imaging wastes time while mediastinitis progresses. Echocardiography and blood cultures do not change the surgical decision. Barium is inappropriate with a known leak and cannot show necrosis."
    },
    {
      id: "q21",
      question: "On the fourth day after a McKeown oesophagectomy, jejunal feeding was increased. Over the next day the right chest drain output rose to 1.5 litres of milky fluid. Fluid triglycerides are high. What is the most appropriate initial management?",
      options: [
        "Increase the rate of standard enteral feeding",
        "Remove the chest drain to reduce losses",
        "Start empirical antifungal therapy",
        "Stop enteral fat, use medium-chain triglyceride feeds or TPN, and plan early thoracic duct ligation if output stays high",
        "Immediate re-anastomosis in the neck"
      ],
      correctAnswer: 3,
      explanation: "Milky high-volume drainage with raised triglycerides after feeding begins is chylothorax from thoracic duct injury. Initial treatment is to stop long-chain fat (medium-chain triglyceride feeds or TPN), replace fluid, protein and lymphocytes, and consider octreotide. High output, often quoted as over 1 litre per day, or failure to settle favours early thoracic duct ligation, because prolonged chyle loss causes malnutrition and immunosuppression. More feeding increases chyle flow, removing the drain causes tension effusion, and this is not an anastomotic problem."
    },
    {
      id: "q22",
      question: "A 70-year-old man with metastatic oesophageal squamous carcinoma and an estimated survival of about six weeks develops coughing every time he drinks. Contrast study confirms a tracheo-oesophageal fistula. What is the most appropriate palliation?",
      options: [
        "Intraluminal brachytherapy",
        "Covered self-expanding metal stent in the oesophagus",
        "Palliative oesophageal bypass using the colon",
        "Repeated bougie dilatation",
        "Laser recanalisation"
      ],
      correctAnswer: 1,
      explanation: "A covered self-expanding metal stent seals a malignant tracheo-oesophageal fistula and relieves dysphagia immediately, which is the priority with a short life expectancy; occasionally an airway stent is also needed. Brachytherapy works slowly and can worsen a fistula. A surgical bypass carries high morbidity and mortality for little benefit in metastatic disease. Dilatation and laser recanalisation do not close the fistula and may enlarge it."
    },
    {
      id: "q23",
      question: "A 65-year-old woman has an unresectable lower oesophageal carcinoma with grade 3 dysphagia. She is ambulant, with an expected survival of more than six months, and lives near a centre offering brachytherapy. According to the Dutch randomised trial comparing palliative options, which approach gives better long-term dysphagia relief with fewer complications?",
      options: [
        "Self-expanding metal stent",
        "Feeding gastrostomy alone",
        "Repeated balloon dilatation",
        "Celestin tube insertion",
        "Single-dose intraluminal brachytherapy"
      ],
      correctAnswer: 4,
      explanation: "Homs and colleagues showed that stents relieve dysphagia faster, but single-dose brachytherapy gives better long-term relief with fewer complications in patients who survive longer. With an expected survival of over six months and access to brachytherapy, it is the better choice. Stents suit short life expectancy or fistula. A gastrostomy restores nutrition but not swallowing. Repeated dilatation gives brief relief. Rigid plastic tubes such as the Celestin tube have been abandoned because of perforation and migration."
    },
    {
      id: "q24",
      question: "A 59-year-old man with a resectable lower third oesophageal carcinoma has lost 14% of his weight and can swallow only liquids. He will receive neoadjuvant therapy before planned oesophagectomy with a gastric conduit. Which nutritional route is most appropriate?",
      options: [
        "Feeding jejunostomy",
        "Open Stamm gastrostomy",
        "Percutaneous endoscopic gastrostomy through the tumour",
        "Long-term parenteral nutrition through a peripheral line",
        "Oral sip feeds only, because the stomach must be rested"
      ],
      correctAnswer: 0,
      explanation: "A feeding jejunostomy gives reliable enteral nutrition during neoadjuvant therapy and after surgery without damaging the stomach that will become the conduit. A gastrostomy, whether open or percutaneous, can injure the gastroepiploic arcade and the greater curve, compromising the conduit, and a PEG through a tumour also risks implantation metastasis. Parenteral nutrition is more expensive, carries line sepsis and is not suitable through a peripheral line for weeks. Oral sip feeds alone are inadequate in a patient with major weight loss."
    },
    {
      id: "q25",
      question: "A 34-year-old woman had a caustic oesophageal stricture treated with dilatations in childhood and now swallows normally between occasional dilatations. She attends with new dysphagia and weight loss over two months. What is the most important consideration?",
      options: [
        "Increase the frequency of dilatation without further tests",
        "Start a PPI because reflux has caused a new peptic stricture",
        "Endoscopy with biopsy because of the increased risk of squamous cell carcinoma in caustic strictures",
        "Botulinum toxin injection into the stricture",
        "Arrange colon interposition without further investigation"
      ],
      correctAnswer: 2,
      explanation: "Caustic strictures carry a markedly increased lifetime risk of squamous cell carcinoma, often decades after the injury. A change in symptoms with weight loss demands endoscopy and biopsy before any further dilatation. Dilating blindly could miss or perforate a cancer. A peptic stricture is possible, but it should not be assumed. Botulinum toxin has no role in fibrotic strictures. Oesophageal replacement may eventually be needed, but only after the nature and extent of the disease have been established."
    }
  ]
};

export default article;
