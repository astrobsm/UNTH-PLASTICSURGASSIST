import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Management of Dysphagia: A Structured Approach to the Patient Who Cannot Swallow',

  overview: `A 62-year-old farmer from a village near Nsukka is brought to the surgical outpatient clinic by his son. For five months he has felt food "stop" behind his breastbone. He began by avoiding yam and meat, then managed only pap (akamu) and soft fufu, and for the past fortnight he has been taking little more than water and soft drinks. His trousers are held up with a rope; he has lost so much weight that his family thought he had "a spiritual problem". He has already been to a patent medicine store, a herbalist and a private clinic that gave him antacids. By the time he sees a surgeon, the question is no longer only "what is the diagnosis?" but also "how do we feed him, how much time do we have, and what can realistically be offered?"

**Dysphagia** is the sensation of difficulty in the passage of food or liquid from the mouth to the stomach. It is a symptom, not a diagnosis, and in an adult it must be treated as an alarm symptom until a cause has been found. The word comes from the Greek dys (difficult) and phagein (to eat). It must be distinguished from **odynophagia**, which is pain on swallowing, from **globus**, the persistent sensation of a lump in the throat without true difficulty in swallowing, and from **aphagia**, complete inability to swallow, which is an emergency when the patient cannot even clear saliva.

Dysphagia sits at the junction of several disciplines. The ear, nose and throat surgeon, the neurologist and the speech and language therapist meet the patient with oropharyngeal dysphagia; the gastroenterologist and general or thoracic surgeon meet the patient with oesophageal dysphagia; the paediatric surgeon meets the child who has swallowed caustic soda or a coin; the oncologist and palliative care team meet the patient whose cancer can no longer be cured but whose swallowing can still be restored. The general surgeon on call is often the first doctor asked to see all of them.

This lecture is built around one practical idea: every patient with dysphagia needs answers to four questions, in this order. First, **is the airway or life threatened now** (complete obstruction, aspiration, perforation, a button battery)? Second, **where is the problem** (oropharyngeal or oesophageal)? Third, **what kind of problem is it** (mechanical or motor, benign or malignant)? Fourth, **what does this patient need to eat and drink safely while the answer is found, and afterwards**? The sections that follow cover the anatomy and physiology of swallowing, a working classification of causes, the history and examination that localise and characterise the problem, the investigations and how to interpret them, and then the management of each important group of causes: oropharyngeal disorders, benign strictures and rings, caustic injury, achalasia and other motility disorders, malignant dysphagia, and acute food bolus and foreign body impaction. Complications of dysphagia and of its treatment, special groups, and practice in resource-limited settings close the lecture.

Detailed treatment of gastro-oesophageal reflux disease, the staging and curative surgery of oesophageal cancer, and oesophageal trauma are covered in other library articles; they appear here only as far as they explain the dysphagic patient in front of you.`,

  learningObjectives: [
    `Define dysphagia and distinguish it from odynophagia, globus, aphagia and regurgitation, and explain why new dysphagia in an adult is an alarm symptom.`,
    `Describe the phases of normal swallowing, the anatomy of the pharyngo-oesophageal segment and lower oesophageal sphincter, and the neural control that explains each major group of causes.`,
    `Use the history to localise dysphagia (oropharyngeal versus oesophageal) and characterise it (mechanical versus motor, intermittent versus progressive), and grade its severity with a standard dysphagia score.`,
    `Choose and interpret investigations, including upper gastrointestinal endoscopy, barium and timed barium swallow, videofluoroscopy, high-resolution manometry using the Chicago Classification version 4.0, and cross-sectional imaging.`,
    `Outline a step-by-step management plan for a patient with dysphagia, including immediate safety, nutritional support, and definitive treatment of the common benign and malignant causes.`,
    `Explain the principles of oesophageal dilatation, myotomy for achalasia, pharyngeal pouch surgery and stent placement, and recognise and manage their complications, especially perforation.`,
    `Manage caustic ingestion and food bolus or foreign body impaction, including the special urgency of button batteries in children.`,
    `Adapt the assessment and management of dysphagia to children, the elderly, pregnant women and to hospitals with limited endoscopic, manometric and nutritional resources.`,
  ],

  sections: [
    {
      title: 'Definitions, Terminology and Epidemiology',
      content: `Precise language matters because each term points to a different differential diagnosis and a different first investigation. When a patient says "my food does not go down", the clinician's first task is to translate the complaint into one of the terms below.`,
      subsections: [
        {
          title: 'Terms that must not be confused',
          content: `| Term | Meaning | What it suggests |
|---|---|---|
| Dysphagia | Difficulty in the passage of food or fluid from mouth to stomach | Structural or motor disorder of pharynx or oesophagus |
| Oropharyngeal (transfer) dysphagia | Difficulty initiating a swallow or moving the bolus out of the mouth and pharynx | Neurological, muscular or upper structural disease |
| Oesophageal dysphagia | Food sticks after it has been swallowed, felt in the neck or chest | Stricture, ring, tumour, motility disorder |
| Odynophagia | Pain on swallowing | Mucosal inflammation or ulceration: candida, viral, pill or caustic injury, advanced cancer |
| Globus | Persistent lump sensation in the throat, between meals, often eased by eating | Usually functional; true dysphagia must be excluded |
| Aphagia | Inability to swallow anything, including saliva | Complete obstruction, usually food bolus; urgent endoscopy |
| Regurgitation | Effortless return of food into the mouth without nausea | Achalasia, pharyngeal pouch, tight distal obstruction, reflux |
| Phagophobia | Fear of swallowing | Psychological, or after a choking episode |

Two points deserve emphasis. First, the level at which a patient localises the hold-up is unreliable: a patient who points to the suprasternal notch may have a lesion at the cardia, because distal lesions are often referred upwards. A patient who points to the lower chest, however, usually does have a distal lesion. Second, odynophagia accompanying dysphagia should make you think of mucosal disease, and in a patient living with HIV it is oesophageal candidiasis until proven otherwise.`,
        },
        {
          title: 'How common is dysphagia?',
          content: `Dysphagia is common, and becomes more common with age. Large community surveys in high-income countries suggest that a substantial minority of adults experience some swallowing difficulty, with the highest rates among older people, residents of nursing homes and patients with neurological disease. After acute stroke, dysphagia is present in a large proportion of patients; a widely cited systematic review found an incidence of roughly 37–78% depending on how it was detected, and showed that dysphagic stroke patients have a much higher risk of pneumonia. In patients with Parkinson disease, motor neurone disease, dementia and after treatment for head and neck cancer, swallowing problems are the rule rather than the exception.

In Nigeria and much of sub-Saharan Africa there are no reliable population figures for dysphagia as a symptom, and it would be wrong to invent them. What is clear from hospital practice and published Nigerian surgical series is the pattern of disease that reaches surgeons:

- **Oesophageal cancer** is a leading cause of progressive dysphagia in adults. In Nigerian series it is predominantly squamous cell carcinoma, more common in men, and most patients present late with advanced dysphagia and weight loss, when only palliation is possible.
- **Caustic (corrosive) ingestion** is an important cause of benign stricture, especially in children who drink caustic soda (sodium hydroxide, used in local soap-making) stored in soft drink bottles, and in adults after deliberate ingestion.
- **Achalasia** is uncommon worldwide (incidence of about 1–2 per 100,000 per year), but it is seen regularly in teaching hospitals and is often misdiagnosed for years as "ulcer" or reflux.
- **Retrosternal goitre** and mediastinal lymphadenopathy (tuberculosis, lymphoma) are relatively common extrinsic causes in our setting.
- **Oesophageal candidiasis** remains an important cause of odynophagia and dysphagia in people living with HIV.
- **Stroke-related oropharyngeal dysphagia** is rising with the burden of hypertension.

Gastro-oesophageal reflux disease and adenocarcinoma of the oesophagus, which dominate textbook discussions written in Europe and North America, are recognised in Nigeria but appear less prominently in local surgical series than squamous cancer and corrosive strictures.`,
        },
        {
          title: 'Why dysphagia is an alarm symptom',
          content: `New dysphagia in an adult is one of the classic **alarm features** of upper gastrointestinal disease, alongside unintentional weight loss, iron deficiency anaemia, persistent vomiting, haematemesis, a palpable epigastric mass and age over about 55 years at onset of new dyspepsia. National referral guidance in the United Kingdom recommends urgent direct-access endoscopy for any patient with dysphagia, and this principle applies equally in Nigeria even where access is slower: the patient with dysphagia should be investigated, not given antacids and sent home.

The reasons are simple. Oesophageal and gastric cardia cancers are curable only when they are small, and by the time a tumour causes dysphagia to solids it has usually narrowed more than half of the lumen. Every month of delay narrows the window for surgery and worsens malnutrition, which in turn increases operative risk. Equally, benign causes such as achalasia, peptic stricture and caustic stricture cause progressive malnutrition and aspiration if left untreated.`,
        },
      ],
    },
    {
      title: 'Anatomy and Physiology of Swallowing',
      content: `Every cause of dysphagia is a failure of one part of a highly coordinated sequence. A clear picture of normal swallowing makes the classification of causes, the choice of investigation and the logic of each operation much easier to remember.`,
      subsections: [
        {
          title: 'The phases of a normal swallow',
          content: `Swallowing is conventionally divided into four phases:

1. The oral preparatory phase is voluntary. Food is chewed, mixed with saliva and formed into a bolus. It requires intact teeth, salivary flow, lip seal (facial nerve), tongue movement (hypoglossal nerve) and jaw movement (mandibular division of the trigeminal nerve).
2. The oral transit phase is also voluntary. The tongue propels the bolus backwards against the hard palate into the oropharynx, which normally takes about one second.
3. The pharyngeal phase is involuntary and very fast, lasting under one second. Once the bolus reaches the faucial pillars, the swallowing reflex fires. The soft palate rises to close the nasopharynx, the larynx rises and moves forwards under the hyoid, the epiglottis tilts over the laryngeal inlet, the vocal folds close, breathing stops briefly (swallow apnoea), the pharyngeal constrictors contract in sequence and the upper oesophageal sphincter relaxes and is pulled open.
4. The oesophageal phase is involuntary and slower. A primary peristaltic wave carries the bolus down the oesophagus in about 8–10 seconds, and the lower oesophageal sphincter relaxes to let it into the stomach. Secondary peristalsis, triggered by distension, clears any residue.

Failure in the first three phases produces **oropharyngeal dysphagia**, with coughing, choking, nasal regurgitation and aspiration. Failure in the fourth produces **oesophageal dysphagia**, with the sensation of food sticking after the swallow.`,
        },
        {
          title: 'Neural control of swallowing',
          content: `The swallowing centre lies in the brainstem, in the medulla, around the nucleus tractus solitarius (sensory input) and the nucleus ambiguus (motor output to the pharynx, larynx and upper oesophagus via the glossopharyngeal and vagus nerves). Cortical areas in both hemispheres initiate and modulate swallowing; this bilateral representation explains why many patients recover swallowing within weeks of a unilateral hemispheric stroke, while brainstem strokes cause severe and lasting dysphagia.

The cranial nerves involved are the trigeminal (V), facial (VII), glossopharyngeal (IX), vagus (X) and hypoglossal (XII). The upper third of the oesophagus is striated muscle under direct vagal motor control from the nucleus ambiguus. The lower two thirds are smooth muscle controlled by the dorsal motor nucleus of the vagus acting through the **myenteric (Auerbach) plexus**, in which excitatory cholinergic neurons cause contraction and inhibitory neurons releasing nitric oxide and vasoactive intestinal peptide cause relaxation. Loss of these inhibitory neurons is the central lesion of achalasia: the lower sphincter can no longer relax and peristalsis fails.`,
        },
        {
          title: 'The upper oesophageal sphincter and weak areas',
          content: `The upper oesophageal sphincter is a high-pressure zone formed mainly by the **cricopharyngeus**, the lowest part of the inferior pharyngeal constrictor, attached to the cricoid cartilage at about the level of the sixth cervical vertebra. It is tonically closed at rest, preventing air entering the oesophagus and refluxed material entering the pharynx, and opens by relaxation combined with the forward pull of the hyoid and larynx.

Above the cricopharyngeus, the oblique fibres of the thyropharyngeus leave a triangular area of thin posterior wall, **Killian's dehiscence**. Raised pressure in the pharynx when the cricopharyngeus fails to open fully pushes mucosa out through this weak area to form a pharyngeal pouch (Zenker diverticulum), which usually projects to the left. Two other weak areas, the Killian–Jamieson area laterally below the cricopharyngeus and Laimer's triangle posteriorly below it, give rise to rarer diverticula.`,
        },
        {
          title: 'The oesophagus and lower sphincter',
          content: `The oesophagus is a muscular tube about 25 cm long that runs from the cricopharyngeus at the level of the sixth cervical vertebra through the posterior mediastinum to the cardia of the stomach at about the level of the eleventh thoracic vertebra. Measured at endoscopy from the incisor teeth, the cricopharyngeus lies at about 15 cm and the gastro-oesophageal junction at about 40 cm. There are four natural narrowings where foreign bodies, caustic injury and pill damage concentrate:

| Narrowing | Distance from incisors | Clinical relevance |
|---|---|---|
| Cricopharyngeus | About 15 cm | Commonest site of impacted coins and foreign bodies in children |
| Aortic arch | About 22–23 cm | Pill oesophagitis; foreign bodies; aorto-oesophageal fistula risk with sharp objects or batteries |
| Left main bronchus | About 27 cm | Tracheo-oesophageal fistula from mid-oesophageal tumours |
| Diaphragmatic hiatus | About 38–40 cm | Food bolus impaction above rings, strictures and tumours |

The oesophagus has no serosa, which is why tumours spread early into adjacent structures and why anastomotic leaks and perforations spread freely into the mediastinum. Its wall has mucosa (stratified squamous epithelium), submucosa, an inner circular and an outer longitudinal muscle layer, and adventitia.

The **lower oesophageal sphincter** is not a discrete anatomical muscle but a 3–4 cm zone of tonically contracted smooth muscle, reinforced by the crural diaphragm, the acute angle of His and the intra-abdominal position of the distal oesophagus. Resting pressure is normally of the order of 10–30 mmHg. It relaxes within seconds of a swallow, under inhibitory nitrergic control, and closes again after the bolus passes. Too little pressure allows reflux; failure to relax, as in achalasia, obstructs the bolus.`,
        },
      ],
    },
    {
      title: 'Classification and Pathophysiology of Causes',
      content: `There are many causes of dysphagia, but they can be organised in a way that matches clinical reasoning. The first division is **anatomical**: oropharyngeal versus oesophageal. The second is **mechanical versus motor**. The third, for mechanical lesions, is **luminal, mural or extrinsic**. A patient's story usually points clearly to one box before any test is ordered.`,
      subsections: [
        {
          title: 'Oropharyngeal dysphagia: causes',
          content: `| Group | Examples |
|---|---|
| Central neurological | Stroke (especially brainstem), traumatic brain injury, Parkinson disease, motor neurone disease (bulbar palsy), multiple sclerosis, dementia, cerebral palsy, brain tumours |
| Peripheral nerve and neuromuscular junction | Cranial nerve palsies, Guillain–Barré syndrome, myasthenia gravis, botulism, diphtheria (polyneuritis), tetanus |
| Muscle | Polymyositis and dermatomyositis, inclusion body myositis, muscular dystrophies (including oculopharyngeal), thyrotoxic myopathy |
| Structural | Pharyngeal pouch, cricopharyngeal bar, postcricoid web, head and neck cancer, cervical osteophytes, retropharyngeal abscess, large goitre |
| After treatment | Head and neck surgery, radiotherapy (fibrosis, xerostomia), anterior cervical spine surgery, tracheostomy |
| Local and other | Poor dentition, xerostomia (drugs, Sjögren syndrome), oral candidiasis, tonsillitis, quinsy, medications that sedate or cause dyskinesia |

The pathophysiology is a failure of bolus propulsion, of airway protection, or of upper sphincter opening. The danger is **aspiration**, which is silent (without cough) in a substantial proportion of neurological patients, so the absence of coughing does not mean the swallow is safe.`,
        },
        {
          title: 'Oesophageal dysphagia: causes',
          content: `| Group | Subgroup | Examples |
|---|---|---|
| Mechanical: luminal | Impaction | Food bolus, coins, bones, button batteries, dentures |
| Mechanical: mural benign | Strictures and rings | Peptic stricture, caustic stricture, post-radiation stricture, anastomotic stricture, Schatzki ring, oesophageal web, eosinophilic oesophagitis |
| Mechanical: mural inflammatory | Oesophagitis | Candida, herpes simplex, cytomegalovirus, pill oesophagitis, severe reflux oesophagitis |
| Mechanical: mural malignant | Tumours | Squamous cell carcinoma, adenocarcinoma of oesophagus or cardia, rarely leiomyoma, GIST, lymphoma |
| Mechanical: extrinsic | Compression | Retrosternal goitre, mediastinal nodes (tuberculosis, lymphoma, metastatic lung cancer), bronchogenic carcinoma, aortic aneurysm, enlarged left atrium (mitral stenosis), aberrant right subclavian artery (dysphagia lusoria), paraoesophageal hernia, cervical osteophytes |
| Motor: primary | Disorders of peristalsis or sphincter | Achalasia (types I–III), oesophagogastric junction outflow obstruction, distal oesophageal spasm, hypercontractile (jackhammer) oesophagus, absent contractility |
| Motor: secondary | Systemic disease | Systemic sclerosis (scleroderma), Chagas disease, diabetic neuropathy, amyloidosis, pseudoachalasia from malignancy at the cardia |

A **mechanical** lesion obstructs solids before liquids, because a liquid bolus passes a narrowing that a solid bolus cannot. Solid dysphagia is almost always present when the lumen is narrowed to about 13 mm or less, and is uncommon when the lumen is wider than about 20 mm; between these figures it depends on the bolus and on how well the food is chewed. A **motor** disorder affects the propulsion of every bolus, so solids and liquids are affected from the start, although liquids may be handled better by gravity with the patient upright.`,
        },
        {
          title: 'Pathophysiology of the key patterns',
          content: `Each major group has a characteristic mechanism that explains its symptoms:

- **Peptic stricture**: repeated acid injury causes submucosal and muscular fibrosis, producing a short, smooth, tapered narrowing just above the squamocolumnar junction. Dysphagia is slowly progressive, usually with a long history of heartburn.
- **Caustic stricture**: alkalis cause liquefactive necrosis that penetrates deeply, while acids cause coagulative necrosis that tends to spare the oesophagus and injure the stomach. Healing by fibrosis over weeks to months produces long, often multiple, strictures.
- **Oesophageal cancer**: the tumour grows into the lumen and through the wall; dysphagia appears late, progresses quickly over weeks to a few months and is accompanied by weight loss out of proportion to intake.
- **Achalasia**: loss of inhibitory myenteric neurons causes failure of lower sphincter relaxation and aperistalsis. The oesophagus slowly dilates above a tight, non-relaxing sphincter, retaining food and fluid.
- **Systemic sclerosis**: smooth muscle atrophy and fibrosis cause weak or absent peristalsis and an incompetent lower sphincter, so severe reflux and peptic stricture follow.
- **Eosinophilic oesophagitis**: allergen-driven eosinophilic inflammation causes rings, narrowing and reduced wall compliance; young atopic men present with intermittent food impaction.
- **Pseudoachalasia**: tumour infiltration of the cardia (often gastric adenocarcinoma) mimics achalasia clinically, radiologically and even manometrically, which is why endoscopy is mandatory before treating achalasia.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment: History and Examination',
      content: `In dysphagia a careful history gives the diagnosis in most patients and almost always tells you which test to order first. The examination is less often diagnostic but is essential for assessing complications, nutrition and fitness for treatment.`,
      subsections: [
        {
          title: 'Questions that localise and characterise',
          content: `Ask, and record, the answers to these questions:

1. Where does the food stick, and does the difficulty begin as the patient tries to swallow (oropharyngeal) or a few seconds after (oesophageal)?
2. Is there coughing, choking, a wet voice or nasal regurgitation during meals (oropharyngeal, aspiration)?
3. Was the difficulty with solids only at first, then solids and liquids (mechanical), or both from the start (motor)?
4. Is it intermittent or constant, and is it progressive? How long has it been present?
5. Has there been weight loss, and how much? What can the patient actually eat today?
6. Is there regurgitation of undigested food, especially at night or when lying down, with a cough or recurrent chest infections?
7. Is there heartburn, chest pain or odynophagia?
8. Is there halitosis, a gurgling noise in the neck, or a lump that comes and goes (pharyngeal pouch)?
9. Has the patient ever swallowed caustic soda, acid or another chemical, or had radiotherapy to the chest or neck?
10. What are the risk factors and associated features: smoking, alcohol, hot beverages, HIV status, iron deficiency, atopy, Raynaud phenomenon and skin tightening, neurological symptoms, drug history (doxycycline, potassium chloride, NSAIDs, bisphosphonates, anticholinergics)?
11. Is there hoarseness (recurrent laryngeal nerve invasion), cough on swallowing liquids (tracheo-oesophageal fistula), or haematemesis?`,
        },
        {
          title: 'Patterns that point to the diagnosis',
          content: `| Pattern | Most likely diagnosis |
|---|---|
| Short history (weeks to months) of progressive dysphagia, solids then liquids, marked weight loss, older smoker or drinker | Oesophageal or cardia cancer |
| Long history of heartburn, slowly progressive solid dysphagia, little weight loss | Peptic stricture |
| Intermittent solid dysphagia, typically with meat or bread, a "steakhouse" episode, no weight loss | Schatzki ring or eosinophilic oesophagitis |
| Young atopic man with recurrent food bolus impaction | Eosinophilic oesophagitis |
| Solids and liquids from the start, regurgitation of undigested food, slow course over years, weight loss, night cough | Achalasia |
| Intermittent dysphagia with severe chest pain mimicking angina | Distal oesophageal spasm or hypercontractile oesophagus |
| Elderly patient, gurgling in the neck, halitosis, regurgitation of food eaten days before, aspiration | Pharyngeal pouch |
| Middle-aged woman with iron deficiency anaemia, koilonychia, glossitis, upper dysphagia | Postcricoid web (Plummer–Vinson syndrome) |
| Dysphagia weeks to months after swallowing caustic soda | Corrosive stricture |
| Odynophagia in a patient with HIV, often with oral thrush | Candida oesophagitis |
| Coughing and choking with meals after a stroke | Neurogenic oropharyngeal dysphagia |
| Heartburn, Raynaud phenomenon, tight skin | Systemic sclerosis |

These patterns are guides, not rules. An older patient with apparent achalasia and a short history is pseudoachalasia from a cardia tumour until proven otherwise.`,
        },
        {
          title: 'Examination',
          content: `Examination should be complete, but focus on four areas.

- **General state and nutrition**: weight, height and body mass index, recent weight change, mid-upper arm circumference, temporal and interosseous wasting, pallor, koilonychia, angular stomatitis, dehydration, oedema. Malnutrition is the commonest serious consequence of dysphagia and the commonest reason operations are delayed.
- **Head and neck**: dentition and dentures, oral candidiasis, tongue movement and fasciculation, palatal movement, gag reflex, dysphonia, a neck mass or goitre, cervical lymph nodes (a hard left supraclavicular node, Virchow node, signals metastatic disease), a pouch that gurgles on palpation (Boyce sign).
- **Chest**: signs of aspiration pneumonia, pleural effusion, and the cardiac findings of mitral stenosis.
- **Abdomen and systemic**: hepatomegaly, epigastric mass, ascites, skin changes of systemic sclerosis, and a focused neurological examination including cranial nerves, bulbar function, fatigability (myasthenia) and signs of Parkinson disease or stroke.

At the bedside, a simple water swallow test (observing the patient drink a small volume of water for coughing, choking, wet voice or drop in oxygen saturation) screens for aspiration risk. It is mandatory before oral intake after a stroke, but a normal result does not exclude silent aspiration.`,
        },
        {
          title: 'Grading severity',
          content: `Grading severity at presentation gives a baseline against which to judge treatment. The most widely used scale in malignant dysphagia is the Mellow–Pinkas score:

| Score | Description |
|---|---|
| 0 | Able to eat a normal diet |
| 1 | Able to swallow some solid food |
| 2 | Able to swallow only semi-solid food |
| 3 | Able to swallow liquids only |
| 4 | Unable to swallow anything, including saliva |

For achalasia, the **Eckardt score** combines symptoms and weight loss and is used to judge both severity and response:

| Points | Dysphagia | Regurgitation | Retrosternal pain | Weight loss |
|---|---|---|---|---|
| 0 | None | None | None | None |
| 1 | Occasional | Occasional | Occasional | Less than 5 kg |
| 2 | Daily | Daily | Daily | 5–10 kg |
| 3 | Every meal | Every meal | Every meal | More than 10 kg |

The total ranges from 0 to 12; a post-treatment score above 3 is generally taken to mean treatment failure.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigation of dysphagia has three aims: to identify the cause (above all, to exclude cancer), to define the anatomy for treatment, and to assess the consequences (malnutrition, anaemia, aspiration). The order of tests depends on the suspected level and type of problem.`,
      subsections: [
        {
          title: 'Choosing the first test',
          content: `For **oesophageal dysphagia**, the first investigation in most guidelines is **upper gastrointestinal endoscopy** (oesophagogastroduodenoscopy). It allows direct inspection, biopsy of any lesion (cancer, eosinophilic oesophagitis, candida), and immediate treatment such as dilatation or removal of a food bolus. Even when endoscopy looks normal, biopsies from the proximal and distal oesophagus should be taken to look for eosinophilic oesophagitis.

A **barium swallow** remains very useful and is often the first test where endoscopy is delayed or unavailable. It is preferred first in suspected pharyngeal pouch (where blind endoscopy risks perforating the pouch), in complex or long strictures (to map length and number before dilatation), in suspected achalasia, and in suspected extrinsic compression or tracheo-oesophageal fistula. If perforation or fistula is suspected, use a **water-soluble contrast** first; barium in the mediastinum causes severe inflammation, while aspirated hyperosmolar water-soluble contrast can cause pulmonary oedema, so low-osmolar agents are preferred when aspiration is possible.

For **oropharyngeal dysphagia**, the key tests assess the swallow itself: **videofluoroscopic swallow study** (modified barium swallow), in which the patient swallows boluses of different consistencies while a radiologist and speech and language therapist watch for aspiration, and **fibreoptic endoscopic evaluation of swallowing** (FEES) through the nose. Nasendoscopy also excludes structural lesions of the pharynx and larynx.`,
        },
        {
          title: 'Reading the barium swallow',
          content: `| Appearance | Interpretation |
|---|---|
| Smooth, tapered narrowing at the gastro-oesophageal junction, dilated oesophagus above, retained food and fluid level, absent stripping waves | Achalasia ("bird beak") |
| Irregular, shouldered narrowing with mucosal destruction ("apple core") | Carcinoma |
| Short, smooth narrowing above a hiatus hernia | Peptic stricture |
| Long, smooth or irregular strictures, sometimes multiple, after corrosive ingestion | Caustic stricture |
| Thin horizontal shelf on the anterior wall of the upper oesophagus | Postcricoid web |
| Thin, symmetrical ring at the squamocolumnar junction above a hiatus hernia | Schatzki ring |
| Contrast-filled sac posterior to the oesophagus at the level of the cricoid, often to the left | Pharyngeal pouch |
| Multiple simultaneous contractions producing a "corkscrew" or "rosary bead" outline | Distal oesophageal spasm |
| Multiple concentric rings ("feline" or "trachealised" oesophagus), narrow calibre | Eosinophilic oesophagitis |
| Smooth extrinsic indentation | Goitre, nodes, vessels, left atrium |
| Dilated, atonic distal oesophagus with patulous sphincter and free reflux | Systemic sclerosis |

A **timed barium oesophagram** is a simple, cheap and objective test in achalasia: the patient drinks a fixed volume of low-density barium (commonly 100–200 mL over about a minute) upright, and films at 1, 2 and 5 minutes record the height of the column. A column persisting at 5 minutes indicates impaired emptying; repeating the test after treatment documents improvement and is valuable where manometry is not available.`,
        },
        {
          title: 'Manometry and the Chicago Classification',
          content: `**High-resolution manometry** (HRM) is the reference test for oesophageal motility. A catheter with closely spaced pressure sensors is passed through the nose into the stomach, and the patient takes a series of wet swallows (usually 10 swallows of 5 mL water supine, with additional upright and provocative swallows). Pressures are displayed as colour topography plots and interpreted using the **Chicago Classification version 4.0** (2021). Its key measurements are the integrated relaxation pressure (IRP), which measures how well the oesophagogastric junction relaxes, the distal contractile integral (DCI), which measures the vigour of contraction, and the distal latency (DL), which identifies premature contractions.

| Diagnosis | Key manometric features (simplified) |
|---|---|
| Achalasia type I (classic) | Raised IRP, 100% failed peristalsis, no pressurisation |
| Achalasia type II | Raised IRP, 100% failed peristalsis, panoesophageal pressurisation in at least 20% of swallows |
| Achalasia type III (spastic) | Raised IRP, no normal peristalsis, premature (spastic) contractions in at least 20% of swallows |
| Oesophagogastric junction outflow obstruction | Raised IRP with preserved peristalsis; needs supporting tests (timed barium, provocative swallows) and symptoms |
| Distal oesophageal spasm | Normal IRP, premature contractions in at least 20% of swallows |
| Hypercontractile (jackhammer) oesophagus | Normal IRP, at least 20% of swallows with DCI above 8000 mmHg·s·cm |
| Absent contractility | Normal IRP, 100% failed peristalsis |
| Ineffective oesophageal motility | More than 70% ineffective or at least 50% failed swallows |

The subtype of achalasia matters: type II responds best to all treatments, type I responds well, and type III responds less well to pneumatic dilatation and Heller myotomy and best to a longer myotomy such as peroral endoscopic myotomy. Manometry should be done after endoscopy has excluded a mechanical cause; it is not used to diagnose strictures or cancer.`,
        },
        {
          title: 'Other investigations',
          content: `- **Blood tests**: full blood count (iron deficiency in Plummer–Vinson syndrome, chronic blood loss from tumours), urea, electrolytes and creatinine (dehydration, refeeding risk), serum albumin and prealbumin (nutrition, prognosis), calcium, magnesium and phosphate before feeding, liver function tests, HIV serology where odynophagia or candida is present, thyroid function in goitre, creatine kinase and acetylcholine receptor antibodies when myositis or myasthenia is suspected.
- **Chest radiograph**: aspiration pneumonia, widened mediastinum, an air-fluid level behind the heart (achalasia, large hiatus hernia), absent gastric bubble (achalasia), radio-opaque foreign bodies, pneumomediastinum after perforation.
- **Ambulatory pH or pH-impedance monitoring**: confirms pathological acid exposure when reflux is suspected and before anti-reflux surgery; interpreted using the Lyon Consensus.
- **Contrast-enhanced CT of the neck, chest and abdomen**: staging of cancer, extrinsic compression, retrosternal goitre, mediastinal nodes, perforation and mediastinitis, vascular anomalies.
- **Endoscopic ultrasound**: local staging of oesophageal cancer, assessment of submucosal lesions, and exclusion of infiltrating tumour at the cardia in suspected pseudoachalasia.
- **PET-CT** where available, for detecting distant metastases before curative cancer surgery.
- **Bronchoscopy** for mid-oesophageal tumours abutting the airway, to exclude tracheobronchial invasion or fistula.`,
        },
      ],
    },
    {
      title: 'The Initial Management Plan and Nutritional Support',
      content: `Definitive treatment depends on the cause, but every patient with dysphagia goes through the same early steps. Doing these well prevents most avoidable deaths: from aspiration, from dehydration and refeeding, from undiagnosed perforation, and from malnutrition that makes a patient unfit for the treatment that could have helped.`,
      subsections: [
        {
          title: 'A step-by-step algorithm',
          content: `1. Assess immediate safety. Can the patient swallow saliva? A drooling patient who cannot clear secretions has complete obstruction and needs urgent endoscopy. Look for signs of perforation (chest or neck pain, fever, tachycardia, surgical emphysema) and of aspiration pneumonia, and ask specifically about button batteries or sharp objects in children.
2. Decide whether the dysphagia is oropharyngeal or oesophageal from the history and examination.
3. For oropharyngeal dysphagia, keep the patient nil by mouth until a bedside screen or formal assessment has been done, involve a speech and language therapist where available, and arrange nasendoscopy and videofluoroscopy. Look for and treat the underlying neurological, muscular or structural cause.
4. For oesophageal dysphagia, arrange urgent endoscopy with biopsy (or barium swallow first in the specific situations described earlier). Treat any lesion that can be treated at the same session, such as a food bolus or a benign stricture.
5. If endoscopy is normal and biopsies exclude eosinophilic oesophagitis, proceed to barium swallow, timed barium oesophagram and manometry to look for a motility disorder.
6. In every patient, assess nutrition and hydration, correct fluid and electrolyte deficits, and start an appropriate route of feeding while investigations proceed.
7. Stage any malignancy and discuss the patient at a multidisciplinary meeting before committing to curative or palliative treatment.
8. Plan follow-up with a defined endpoint: symptom score, weight, and timing of repeat dilatation or surveillance.`,
        },
        {
          title: 'Choosing the route of nutrition',
          content: `Malnutrition is both a consequence of dysphagia and an independent predictor of complications and death. The principle is to use the gut whenever it works, and to choose the least invasive route that will meet needs for the expected duration.

| Situation | Preferred route |
|---|---|
| Can swallow modified textures safely | Oral diet of modified texture plus oral nutritional supplements |
| Unsafe swallow, expected short duration (under about 4 weeks), e.g. early after stroke | Fine-bore nasogastric tube |
| Benign oesophageal obstruction that a tube can pass | Nasogastric tube passed under endoscopic or fluoroscopic guidance |
| Long-term unsafe swallow (neurological disease, head and neck cancer) | Gastrostomy: percutaneous endoscopic, radiological or open surgical |
| Oesophageal cancer being prepared for oesophagectomy | Feeding jejunostomy, or nasojejunal tube; avoid a gastrostomy that would damage the gastric conduit |
| Complete caustic stricture or obstruction that a tube cannot pass | Surgical gastrostomy (which also allows retrograde dilatation) or jejunostomy |
| Gut cannot be used | Parenteral nutrition, a last resort where it is available and safe |

In stroke, the FOOD trial found no advantage of early gastrostomy over nasogastric feeding in the first weeks; if anything, gastrostomy was associated with a trend towards more deaths or poor outcomes. Nasogastric feeding is therefore preferred early, with gastrostomy considered if tube feeding is likely to be needed for more than about four weeks.`,
        },
        {
          title: 'Texture modification and safe swallowing',
          content: `The **International Dysphagia Diet Standardisation Initiative** (IDDSI) framework gives a common language for food textures and drink thickness, which avoids the confusion of terms such as "soft" or "semi-solid" that mean different things on different wards.

| IDDSI level | Drinks | Foods |
|---|---|---|
| 0 | Thin | Not applicable |
| 1 | Slightly thick | Not applicable |
| 2 | Mildly thick | Not applicable |
| 3 | Moderately thick | Liquidised |
| 4 | Extremely thick | Puréed |
| 5 | Not applicable | Minced and moist |
| 6 | Not applicable | Soft and bite-sized |
| 7 | Not applicable | Regular (including easy to chew) |

Thickened fluids slow the bolus and give a weak pharynx time to close the airway. Postural techniques also help: chin tuck narrows the airway entrance, head turn towards a weak side closes it and directs the bolus to the stronger side, and sitting fully upright for meals and for 30 minutes afterwards reduces aspiration. Good oral hygiene reduces the bacterial load of aspirated saliva and lowers pneumonia risk. Local foods can be adapted: pap (akamu), well-cooked pureed beans, soups thickened to the right consistency and blended stews can reach the required textures without expensive commercial thickeners.`,
        },
        {
          title: 'Refeeding syndrome',
          content: `A patient who has eaten little for more than 5 days, has lost much weight or has a low body mass index is at risk of **refeeding syndrome** when feeding restarts. Carbohydrate stimulates insulin release and moves phosphate, potassium and magnesium into cells; the resulting hypophosphataemia, hypokalaemia and hypomagnesaemia can cause arrhythmias, respiratory failure, heart failure, confusion and death, often on the second to fourth day of feeding.

Prevention is straightforward:

- Identify patients at risk before feeding starts.
- Check phosphate, potassium, magnesium and calcium before feeding and daily for the first several days.
- Give thiamine before and during the first days of feeding (oral or intravenous, according to local protocol).
- Start feeding cautiously: NICE guidance suggests no more than 10 kcal/kg/day in high-risk patients and 5 kcal/kg/day in those at extreme risk (for example a body mass index below 14 kg/m² or negligible intake for more than 15 days), increasing over 4–7 days to full requirements.
- Replace electrolytes and monitor fluid balance and the heart.`,
        },
      ],
    },
    {
      title: 'Management of Oropharyngeal Dysphagia',
      content: `Most oropharyngeal dysphagia is neurological and is managed by treating the underlying disease, rehabilitating the swallow and preventing aspiration. Surgeons are involved mainly with structural causes (pharyngeal pouch, cricopharyngeal dysfunction, webs, tumours) and with providing long-term enteral access.`,
      subsections: [
        {
          title: 'Neurogenic dysphagia',
          content: `After an acute stroke, every patient should be kept nil by mouth, including oral medicines, until a validated bedside swallow screen has been performed by a trained person, ideally within hours of admission. Patients who fail the screen should be assessed by a speech and language therapist, given fluids intravenously or subcutaneously, and fed by nasogastric tube if they remain unable to swallow safely. Many recover within 2–4 weeks; when tube feeding is likely to be needed for longer than about four weeks, a gastrostomy should be considered.

Rehabilitation includes compensatory strategies (posture, texture, bolus size, pacing), exercises that strengthen the suprahyoid muscles and improve laryngeal elevation, and treatment of reversible causes. Specific treatments for the underlying condition matter: anticholinesterases and immunotherapy in myasthenia gravis, corticosteroids and immunosuppression in polymyositis, and optimisation of dopaminergic therapy (timing doses before meals) in Parkinson disease. Sedating drugs and anticholinergics that dry the mouth should be reviewed.

In progressive diseases such as motor neurone disease, gastrostomy should be offered early, while respiratory function still allows safe placement, as part of an advance care plan.`,
        },
        {
          title: 'Pharyngeal pouch (Zenker diverticulum)',
          content: `A pharyngeal pouch is a **pulsion diverticulum** of mucosa and submucosa through Killian's dehiscence, caused by incomplete opening (reduced compliance) of the cricopharyngeus. It is a disease of older people, more common in men, and is rare before the age of 50 years.

The clinical picture is characteristic: dysphagia high in the neck, regurgitation of undigested food sometimes eaten hours or days earlier, halitosis, a gurgling noise on swallowing, recurrent aspiration and chest infection, weight loss, and occasionally a soft swelling in the left side of the neck that gurgles on pressure. The diagnosis is made by **barium swallow**. Endoscopy, nasogastric intubation and transoesophageal echocardiography are hazardous because the instrument enters the pouch rather than the oesophagus and may perforate it, so the endoscopist must know of the pouch beforehand.

Treatment is indicated for symptomatic pouches. The essential step in every operation is **division of the cricopharyngeus** (myotomy); removing the sac without a myotomy leads to recurrence and fistula.

| Approach | Technique | Best suited to |
|---|---|---|
| Endoscopic stapled diverticulotomy | Rigid diverticuloscope; a linear stapler divides the common wall between pouch and oesophagus, dividing the cricopharyngeus and sealing the edges | Medium to large pouches (about 3 cm or more) in older or frail patients; short anaesthesia, rapid return to eating |
| Endoscopic laser or flexible endoscopic septotomy | Division of the septum with laser or electrosurgical knife | Selected pouches; flexible technique avoids neck extension |
| Open cricopharyngeal myotomy with diverticulectomy, inversion or diverticulopexy | Left cervical incision; myotomy extended onto the upper oesophagus; the sac excised, inverted or suspended | Small pouches (under about 2–3 cm) where a stapler cannot engage, very large pouches, failed endoscopic treatment, suspicion of carcinoma in the sac |

Complications include perforation and mediastinitis, salivary fistula after open excision, recurrent laryngeal nerve injury and recurrence. Carcinoma arising within a long-standing pouch is rare but recognised.`,
        },
        {
          title: 'Cricopharyngeal bar, webs and Plummer–Vinson',
          content: `A **cricopharyngeal bar** is a posterior indentation of the pharyngo-oesophageal segment on barium swallow caused by a poorly compliant cricopharyngeus. Many are incidental. When a bar is symptomatic and other causes have been excluded, options include dilatation, botulinum toxin injection, or cricopharyngeal myotomy (endoscopic or open), but myotomy should be avoided in patients with severe reflux, because the upper sphincter is then the last barrier against aspiration of refluxed gastric contents.

**Plummer–Vinson syndrome** (Paterson–Brown-Kelly syndrome) is the combination of postcricoid dysphagia, iron deficiency anaemia and an upper oesophageal web, classically in middle-aged women. Glossitis, angular cheilitis and koilonychia may be present. The web is thin and easily missed at endoscopy, so a barium swallow is often more sensitive. Treatment is iron replacement, which alone may relieve the dysphagia, and dilatation of the web, which often ruptures with gentle passage of the endoscope or a bougie. The syndrome is associated with an increased risk of **postcricoid and upper oesophageal squamous cell carcinoma**, so persistent or recurrent dysphagia must be reinvestigated.`,
        },
      ],
    },
    {
      title: 'Benign Strictures, Rings and Oesophagitis',
      content: `Benign mechanical dysphagia is common and very treatable. The tools are treatment of the cause (acid, eosinophilic inflammation, infection) and mechanical dilatation. The commonest mistake is to dilate a stricture that has not been biopsied; every stricture should be considered malignant until biopsy proves otherwise.`,
      subsections: [
        {
          title: 'Peptic stricture and Schatzki ring',
          content: `**Peptic strictures** develop after years of reflux, usually in older patients, and are typically short and smooth at the squamocolumnar junction. Management has two parts: dilatation to relieve the dysphagia, and long-term full-dose **proton pump inhibitor** therapy (for example omeprazole 20–40 mg orally once or twice daily), which reduces the need for repeat dilatation. Patients whose reflux remains uncontrolled, or who need frequent dilatation, may be considered for anti-reflux surgery, which is discussed in the library article on oesophageal surgery.

A **Schatzki ring** is a thin mucosal ring at the squamocolumnar junction, usually above a small sliding hiatus hernia. Rings narrower than about 13 mm cause intermittent dysphagia to solids, classically a sudden food bolus impaction with meat (the "steakhouse syndrome"), with long symptom-free intervals. A single passage of a large-diameter bougie or balloon, which ruptures the ring, is usually curative, often combined with acid suppression.`,
        },
        {
          title: 'Eosinophilic oesophagitis',
          content: `Eosinophilic oesophagitis is a chronic, immune-mediated disease defined by symptoms of oesophageal dysfunction together with at least 15 eosinophils per high-power field on oesophageal biopsy, after other causes of oesophageal eosinophilia are considered. It typically affects young men with atopy (asthma, eczema, allergic rhinitis), and presents with intermittent solid dysphagia and food bolus impaction; children present with feeding difficulty, vomiting and abdominal pain. It is reported less often in Africa, but awareness is low and biopsies are often not taken, so its true frequency in Nigeria is unknown.

Endoscopy may show fixed rings (trachealisation), linear furrows, white exudates, oedema and narrowing, or may look normal, which is why biopsies (the AGREE consensus advises at least six, from at least two levels, typically proximal and distal oesophagus) must be taken in every patient investigated for unexplained dysphagia or food impaction. The fragile mucosa may tear at endoscopy (the "crêpe-paper" oesophagus).

Treatment follows the "three Ds": **drugs** (high-dose proton pump inhibitors, swallowed topical corticosteroids such as budesonide or fluticasone, and biological therapy in refractory disease), **diet** (empirical elimination of common food allergens such as milk and wheat), and **dilatation** of fixed strictures. Dilatation relieves symptoms but does not treat the inflammation.`,
        },
        {
          title: 'Infective and pill oesophagitis',
          content: `**Candida oesophagitis** causes odynophagia and dysphagia in immunocompromised patients, especially those with advanced HIV infection, diabetes, or on steroids and broad-spectrum antibiotics. Oral thrush is often but not always present. Endoscopy shows white plaques that do not wipe away easily. In a patient with HIV, odynophagia and oral thrush, empirical treatment is reasonable: oral **fluconazole 200–400 mg daily for 14–21 days** is recommended by the Infectious Diseases Society of America, with endoscopy reserved for those who do not respond within a few days. Antiretroviral therapy should be started or optimised. Herpes simplex and cytomegalovirus cause ulcers that need biopsy for diagnosis and specific antiviral treatment.

**Pill oesophagitis** follows lodgement of a tablet in the oesophagus, often at the level of the aortic arch, in a patient who takes medication with little water just before lying down. Doxycycline and other tetracyclines, potassium chloride, NSAIDs, iron, quinidine and bisphosphonates are frequent culprits. Sudden odynophagia is typical. Treatment is withdrawal of the drug and acid suppression; prevention is to take tablets upright with a full glass of water.`,
        },
        {
          title: 'Principles of oesophageal dilatation',
          content: `Two types of dilator are used:

- **Bougies** (push-type), such as wire-guided Savary–Gilliard polyvinyl dilators, which exert both radial and shearing (longitudinal) force. They are reusable, cheap and give tactile feedback, and are preferred for long, tight or tortuous strictures.
- **Balloon dilators** (through-the-scope or over-the-wire), which exert purely radial force under direct vision. They are single-use and more expensive.

The key safety principles are:

1. Biopsy the stricture before, or at the first session of, dilatation.
2. Define the anatomy first; for complex strictures, a barium swallow shows length, number and angulation.
3. Pass a guidewire across the stricture into the stomach under endoscopic and, for difficult strictures, fluoroscopic control.
4. Follow the **"rule of three"**: once moderate resistance is felt, pass no more than three successive bougies of increasing size (each 1 mm larger) in one session.
5. Aim for a final diameter of about 15 mm or more for lasting relief of solid dysphagia, reached over several sessions at intervals of 1–2 weeks if necessary.
6. After dilatation, observe the patient for chest, neck or abdominal pain, fever, tachycardia and surgical emphysema before allowing oral intake and discharge.

A stricture is called **refractory** when a diameter of 14 mm cannot be achieved after five sessions at intervals of about two weeks, and **recurrent** when the target diameter cannot be maintained for four weeks. Options for refractory strictures include intralesional corticosteroid injection (for peptic strictures), incisional therapy, temporary fully covered self-expanding or biodegradable stents, and self-dilatation by the patient with a bougie. Surgery, usually resection or bypass, is the last resort.`,
        },
      ],
    },
    {
      title: 'Caustic Ingestion and Corrosive Strictures',
      content: `Caustic injury of the upper gastrointestinal tract is a particularly important cause of dysphagia in Nigeria. Children swallow caustic soda, concentrated bleach or battery acid that has been decanted into soft drink or water bottles; adults ingest such substances in suicide attempts. Kerosene, which children also drink from such bottles, is a hydrocarbon rather than a corrosive: its main danger is aspiration pneumonitis, not oesophageal stricture, and it should not be confused with caustic injury. The acute injury can kill through perforation and mediastinitis; the chronic injury produces some of the most difficult strictures in surgery.`,
      subsections: [
        {
          title: 'Mechanism and acute assessment',
          content: `**Alkalis** (sodium hydroxide, potassium hydroxide, some detergents) are often tasteless and swallowed in large volume. They cause **liquefactive necrosis**: saponification of fats and dissolution of proteins allow deep penetration through the oesophageal wall, and thrombosis of vessels deepens the injury over the first days. **Acids** (battery acid, toilet cleaners) taste bitter and are usually swallowed in smaller volumes. They cause **coagulative necrosis**, which forms an eschar that limits penetration; injury tends to be more severe in the stomach, particularly the antrum and pylorus, and gastric outlet obstruction may follow.

In the acute phase, assess and secure the airway first (stridor, hoarseness and drooling suggest laryngeal and pharyngeal injury and may need early intubation by an experienced anaesthetist). Look for signs of perforation: severe chest or abdominal pain, peritonism, surgical emphysema, shock, fever. Remember that the absence of oral burns does not exclude severe oesophageal injury, and that oral burns do not prove it.

What not to do is as important as what to do:

- Do not induce vomiting; it re-exposes the oesophagus and risks aspiration.
- Do not attempt neutralisation with acid or alkali, milk or "palm oil"; the exothermic reaction worsens the burn and delays care.
- Do not pass a nasogastric tube blindly.
- Do not give oral fluids until injury has been graded, except in trivial exposures.

Chest and erect abdominal radiographs, or CT, look for free air. Endoscopy, performed gently by an experienced endoscopist, is the standard way to grade the injury and is usually done **within the first 12–48 hours**. Endoscopy is generally avoided between about the fifth and fifteenth day, when the healing wall is at its weakest. Many centres now use contrast-enhanced CT to grade transmural necrosis, especially where endoscopy is unavailable or the patient is unstable.`,
        },
        {
          title: 'Zargar endoscopic grading',
          content: `| Grade | Endoscopic finding | Usual course |
|---|---|---|
| 0 | Normal mucosa | Discharge; early feeding |
| 1 | Oedema and hyperaemia | Heals without stricture |
| 2a | Friability, haemorrhage, erosions, blisters, superficial ulcers, whitish membranes | Usually heals; low stricture risk |
| 2b | As 2a plus deep discrete or circumferential ulceration | High risk of stricture |
| 3a | Small scattered areas of necrosis | High risk of stricture |
| 3b | Extensive necrosis | High risk of stricture, perforation and death; may need emergency resection |
| 4 | Perforation | Emergency surgery |

Zargar's original 1991 classification runs from grade 0 to grade 3b; grade 4 (perforation) was added in later modifications and is included here for completeness. Grades 0 to 2a can usually begin oral intake early. Grades 2b and 3 need nutritional support (nasogastric tube passed under vision, gastrostomy or jejunostomy), acid suppression, analgesia and close observation for perforation. Routine systemic corticosteroids are not recommended to prevent stricture, because evidence of benefit is weak and they may mask perforation and increase infection; antibiotics are given when perforation or infection is suspected rather than routinely.`,
        },
        {
          title: 'Managing corrosive strictures',
          content: `Strictures usually become apparent within a few weeks to two months of ingestion, and may involve long segments, be multiple, and coexist with pyloric stenosis after acid ingestion. A barium swallow maps the extent before treatment begins.

**Dilatation** is the first-line treatment. Corrosive strictures need more sessions than peptic strictures and carry a higher perforation risk, so gentle, guidewire-guided, fluoroscopically controlled dilatation is usual, commonly started once the acute phase has passed, at about three to six weeks; practice on the exact timing varies between centres. Where an antegrade guidewire cannot be passed, a **gastrostomy** allows a string to be passed through the stricture (swallowed by the patient and retrieved through the stoma) and used for **retrograde, string-guided dilatation** with tapered dilators, a technique well suited to children and to centres with limited endoscopic equipment. Intralesional corticosteroids, temporary stents and mitomycin C have been tried for refractory strictures with variable results.

**Surgery** is indicated for perforation, complete or impassable strictures, failure of a dilatation programme, and recurrent perforation. The usual operation is **oesophageal replacement**, by colon interposition or gastric pull-up (the stomach may be unusable after acid injury), with or without removal of the damaged oesophagus. Leaving a scarred oesophagus in place avoids a difficult dissection but leaves a long-term cancer risk.

Patients who survive corrosive injury have a markedly increased lifelong risk of **squamous cell carcinoma** in the scarred oesophagus, often appearing decades later. New or changed dysphagia years after a stable corrosive stricture must be biopsied, and many authorities advise endoscopic surveillance starting some years after the injury.`,
        },
        {
          title: 'Prevention',
          content: `Caustic injury in children is almost entirely preventable. Doctors should use every contact to advise families never to store caustic soda, bleach, kerosene, acids or other chemicals in drink bottles or cups, to keep them out of reach and in clearly labelled containers, and to buy household chemicals in child-resistant packaging where possible. Advocacy for regulation of the sale and packaging of concentrated caustic soda, which is widely available in open markets for soap-making, is a legitimate public health role for surgeons.`,
        },
      ],
    },
    {
      title: 'Achalasia and Other Motility Disorders',
      content: `Achalasia is the classic primary motility disorder and the most important one for surgeons, because its treatment is mechanical and durable. Other spastic and hypocontractile disorders are managed largely medically.`,
      subsections: [
        {
          title: 'Achalasia: features and diagnosis',
          content: `Achalasia is a primary motility disorder characterised by **failure of lower oesophageal sphincter relaxation and absent peristalsis**, caused by loss of inhibitory neurons in the myenteric plexus. The cause is unknown; an autoimmune response, possibly triggered by a viral infection in a genetically susceptible person, is the leading hypothesis. **Chagas disease**, caused by Trypanosoma cruzi in Central and South America, produces an identical picture through parasitic destruction of ganglion cells.

It occurs at any age but peaks between about 30 and 60 years, affects men and women equally, and is rare in children. Patients present with dysphagia to solids and liquids, regurgitation of undigested food and saliva (especially at night, staining the pillow), chest pain, heartburn (from fermentation of retained food, not reflux), weight loss, and nocturnal cough or recurrent aspiration. Symptoms often progress slowly over years and are frequently treated as "ulcer" or reflux before the diagnosis is made.

Diagnosis follows a sequence:

1. **Endoscopy**: retained food and fluid in a dilated oesophagus, a tight cardia that "pops" open with gentle pressure; its main role is to exclude pseudoachalasia from a cardia tumour. A retroflexed view of the cardia is essential.
2. **Barium swallow or timed barium oesophagram**: dilated oesophagus with smooth tapering ("bird beak"), air-fluid level, delayed emptying; in long-standing disease the oesophagus becomes tortuous ("sigmoid oesophagus").
3. **High-resolution manometry**: the gold standard, showing raised IRP and absent peristalsis and allowing classification into types I–III.

Endoscopic ultrasound or CT is advised when pseudoachalasia is suspected: age over about 55 at onset, short history (under a year), rapid weight loss, or difficulty passing the endoscope through the cardia.`,
        },
        {
          title: 'Achalasia: choosing treatment',
          content: `No treatment restores peristalsis. All effective treatments work by **disrupting the lower oesophageal sphincter** so that gravity can empty the oesophagus. The choice depends on the achalasia subtype, the patient's age and fitness, local expertise and the patient's preference.

| Treatment | Principle | Strengths | Limitations |
|---|---|---|---|
| Pneumatic dilatation | Endoscopic or fluoroscopic inflation of a 30, 35 then 40 mm balloon across the sphincter, tearing muscle fibres | Outpatient, no incision, effective in types I and II; repeatable | Perforation risk of about 1–2%; often needs repeating; less effective in young men and in type III |
| Laparoscopic Heller myotomy with partial fundoplication | Division of the circular and longitudinal muscle over about 6 cm of oesophagus and 2–3 cm of stomach, plus a Dor (anterior) or Toupet (posterior) fundoplication | Durable; fundoplication limits reflux; good for all types, especially I and II | Requires general anaesthesia and laparoscopic skill; mucosal perforation can occur |
| Peroral endoscopic myotomy (POEM) | Endoscopic submucosal tunnel and myotomy, which can be made as long as needed | Effective in all types and best for type III; no external incision | Higher rate of post-procedure reflux than Heller with fundoplication; needs advanced endoscopic expertise |
| Botulinum toxin injection | 100 units injected into the sphincter (commonly 25 units into each of four quadrants), blocking acetylcholine release | Very safe; useful for frail elderly patients or as a bridge | Effect fades over months; repeated injections cause submucosal fibrosis that makes later myotomy harder |
| Drugs (nifedipine, isosorbide dinitrate before meals) | Smooth muscle relaxation | Non-invasive | Weak, short-lived effect; side-effects (headache, hypotension); reserved for patients unfit for anything else |
| Oesophagectomy | Removal of the oesophagus | Option for end-stage sigmoid oesophagus after failed myotomy | Major operation with significant morbidity |

Randomised trials guide these choices. The European Achalasia Trial found pneumatic dilatation and laparoscopic Heller myotomy to have similar success rates at two years. A later trial comparing POEM with laparoscopic Heller myotomy and Dor fundoplication found POEM non-inferior for symptom control but associated with more reflux oesophagitis. Current guidelines (for example the American College of Gastroenterology 2020 guideline) regard pneumatic dilatation, Heller myotomy and POEM as acceptable first-line options in fit patients, with POEM favoured for type III.

After any treatment, follow-up should include the Eckardt score, weight and, ideally, a timed barium oesophagram. Patients with long-standing achalasia have an increased risk of squamous cell carcinoma, and those treated with myotomy without fundoplication may develop reflux and its complications.`,
        },
        {
          title: 'Heller myotomy: operative principles',
          content: `The operation is usually performed laparoscopically with the patient in reverse Trendelenburg position. Key steps and principles:

1. Divide the gastrohepatic ligament and the phreno-oesophageal membrane over the front of the oesophagus, preserving the anterior vagus nerve.
2. Mobilise the distal oesophagus into the abdomen to obtain enough length; posterior dissection is needed if a Toupet fundoplication is planned.
3. Divide the longitudinal and then circular muscle fibres down to the submucosa on the anterior wall, extending at least about 6 cm onto the oesophagus and about 2–3 cm onto the gastric side, where incomplete myotomy is the commonest cause of failure.
4. Check the mucosa for perforation (intraoperative endoscopy with air insufflation or a leak test); a small mucosal tear is repaired with fine absorbable sutures and covered by the fundoplication.
5. Add a partial fundoplication (Dor anterior or Toupet posterior) to reduce postoperative reflux; a full 360-degree Nissen wrap is avoided because the aperistaltic oesophagus cannot push food through it.

Oral fluids are usually started within a day of surgery (some units first confirm the absence of a leak with a water-soluble contrast swallow), and a soft diet follows.`,
        },
        {
          title: 'Spastic, hypocontractile and secondary disorders',
          content: `**Distal oesophageal spasm** and **hypercontractile (jackhammer) oesophagus** cause intermittent dysphagia and chest pain that can mimic angina; cardiac causes must always be excluded first. Reflux is a common trigger and should be treated. Smooth muscle relaxants (nitrates, calcium channel blockers), phosphodiesterase inhibitors and low-dose antidepressants that reduce visceral pain perception are used, with variable results. Selected patients with severe, refractory symptoms may benefit from botulinum toxin or a long myotomy (POEM).

**Systemic sclerosis** involves the oesophagus in most patients. Peristalsis in the smooth muscle part fails and the lower sphincter becomes incompetent, so severe reflux, peptic stricture and Barrett oesophagus follow. Treatment is high-dose acid suppression, prokinetics, small upright meals, and dilatation of strictures. Fundoplication is used cautiously, if at all, because the aperistaltic oesophagus may not empty through a wrap.

**Oesophagogastric junction outflow obstruction** on manometry must be interpreted with care: it may represent early achalasia, a mechanical lesion (tumour, hernia, ring), opioid effect or an artefact. Opioids are an increasingly recognised cause of spastic motility patterns and outflow obstruction, and should be stopped or reduced before invasive treatment is considered.`,
        },
      ],
    },
    {
      title: 'Malignant Dysphagia',
      content: `For many patients in our setting, dysphagia is the presenting symptom of an oesophageal or cardia cancer that is already beyond cure. Staging and curative treatment are discussed in the library article on oesophageal cancer; this section focuses on recognising malignant dysphagia, deciding promptly whether cure is possible, and relieving dysphagia when it is not.`,
      subsections: [
        {
          title: 'Recognition and early decisions',
          content: `Malignant dysphagia is typically progressive over weeks to a few months, first to solids and then to liquids, with marked weight loss. Associated features include odynophagia, regurgitation, hoarseness from recurrent laryngeal nerve invasion, cough on drinking from a tracheo-oesophageal fistula, haematemesis or melaena, anaemia, back pain, cervical or supraclavicular lymphadenopathy, hepatomegaly and ascites.

After endoscopy and biopsy confirm the diagnosis, the patient needs staging (CT of chest and abdomen as a minimum; endoscopic ultrasound and PET-CT where available) and assessment of physiological fitness and nutrition. The multidisciplinary team then decides between **curative intent** (neoadjuvant chemoradiotherapy or chemotherapy followed by oesophagectomy, or definitive chemoradiotherapy for squamous cancers, particularly in the cervical oesophagus) and **palliation**.

In Nigeria, as in many low- and middle-income countries, most patients present with advanced disease, poor nutrition and limited access to radiotherapy, so palliation of dysphagia is the main treatment for the majority. Good palliation is not a lesser form of care: restoring the ability to swallow saliva and food transforms the last months of life.`,
        },
        {
          title: 'Options for palliating dysphagia',
          content: `| Option | How it works | Advantages | Disadvantages |
|---|---|---|---|
| Self-expanding metal stent (SEMS) | Partially or fully covered stent placed endoscopically or fluoroscopically across the tumour | Rapid relief, often within 24–48 hours; seals tracheo-oesophageal fistulas; single procedure | Chest pain, migration, tumour overgrowth or ingrowth, food bolus obstruction, reflux when placed across the cardia, bleeding, perforation, fistula |
| Intraluminal brachytherapy | High dose-rate radiation delivered from within the lumen | More durable relief and better quality of life than stents in patients expected to live longer | Relief takes weeks; needs specialised facilities; not suitable for very tight strictures without prior dilatation |
| External beam radiotherapy, with or without chemotherapy | Tumour shrinkage | Treats the whole tumour and may palliate pain and bleeding | Slow onset; transient worsening (oesophagitis); limited availability; requires multiple visits |
| Palliative chemotherapy | Systemic tumour control | May improve swallowing and survival in fit patients | Toxicity; needs good performance status |
| Endoscopic dilatation | Bougie or balloon | Immediate, cheap | Short-lived relief; perforation risk; mainly a bridge to other treatment |
| Thermal ablation (laser, argon plasma coagulation) | Destroys intraluminal tumour | Useful for exophytic tumour and stent ingrowth | Repeated sessions; equipment cost |
| Feeding gastrostomy or jejunostomy | Bypasses the obstruction for nutrition | Simple; can be done under local anaesthesia | Does not relieve inability to swallow saliva; patients still drool and aspirate |
| Palliative bypass or resection | Surgical | Rarely appropriate | High morbidity and mortality in this group |

The Dutch SIREC trial compared single-dose brachytherapy with metal stent placement: stents relieved dysphagia faster, but brachytherapy gave better long-term relief and quality of life. The practical rule is that **stents suit patients with short life expectancy, very tight strictures or fistulas, while brachytherapy (where available) suits those expected to live longer**. Many patients receive a stent first and radiotherapy afterwards, an approach that has been studied with mixed results.`,
        },
        {
          title: 'Stent placement principles',
          content: `1. Confirm the diagnosis histologically and define the tumour's length and position at endoscopy, and if necessary with contrast.
2. Choose a stent that extends at least about 2 cm above and below the tumour. For tumours within about 2 cm of the upper sphincter, conventional stents cause pain and globus and may compress the airway; special designs or other treatments are preferred.
3. Pass a stiff guidewire across the tumour, mark the margins (radio-opaque markers or endoscopic landmarks) and deploy the stent under fluoroscopic and endoscopic control.
4. For a tracheo-oesophageal fistula, use a fully or partially covered stent; consider airway stenting if the tumour compresses the trachea.
5. Stents across the cardia cause free reflux and aspiration; advise the patient to sleep propped up, prescribe a proton pump inhibitor and consider a stent with an anti-reflux valve.
6. After placement, give liquids for the first day, then progress to soft food. Advise the patient to chew thoroughly, eat upright and drink fizzy or warm fluids with meals, and avoid bread, fibrous meat and large lumps that can block the stent.

The European Society of Gastrointestinal Endoscopy recommends partially or fully covered self-expanding metal stents for palliation of malignant dysphagia, and advises against the use of rigid plastic tubes, laser therapy alone or dilatation alone as definitive palliation. Placement of a stent before neoadjuvant therapy in a patient being prepared for oesophagectomy is generally discouraged because of complications; a feeding jejunostomy or nasojejunal tube is preferred.`,
        },
      ],
    },
    {
      title: 'Acute Dysphagia: Food Bolus and Foreign Bodies',
      content: `Sudden dysphagia after eating, or after a child is seen to swallow something, is a common surgical emergency. Most ingested objects pass spontaneously, but some must be removed urgently, and a few are among the most dangerous emergencies in paediatric surgery.`,
      subsections: [
        {
          title: 'Food bolus impaction in adults',
          content: `Food bolus impaction typically follows a meal of meat or poorly chewed food in a patient with an underlying lesion: Schatzki ring, peptic stricture, eosinophilic oesophagitis, achalasia or cancer. The patient complains of sudden retrosternal discomfort and inability to swallow, and in complete obstruction cannot swallow saliva and drools or spits.

Management follows timing guidance from the European Society of Gastrointestinal Endoscopy:

- **Complete oesophageal obstruction** (unable to swallow saliva): emergency endoscopy, preferably within 2 hours and at the latest within 6 hours, because of the risk of aspiration and pressure necrosis. The same emergency timing applies to sharp objects and batteries in the oesophagus.
- **Incomplete obstruction**: urgent endoscopy within 24 hours.

At endoscopy the bolus may be gently pushed into the stomach, if the endoscopist can first pass alongside it or is confident there is no tight distal stricture, or retrieved with a net, snare or grasper, using an overtube or intubation to protect the airway if needed. Medical treatments such as intravenous glucagon and smooth muscle relaxants are widely used while waiting but have little proven benefit and must not delay endoscopy. Effervescent drinks and meat tenderisers are not recommended. Blind pushing with a bougie is dangerous.

After clearance, the underlying cause must be sought: biopsies for eosinophilic oesophagitis should be taken at the index endoscopy or at early repeat endoscopy, and strictures and rings treated.`,
        },
        {
          title: 'Foreign bodies in children',
          content: `Children between about six months and six years are most often affected. The commonest object in many settings is a **coin**, which usually lodges at the cricopharyngeus. Symptoms include drooling, refusal to feed, dysphagia, vomiting, chest pain, and stridor or cough if the object compresses the airway; some children are asymptomatic.

Plain radiographs of the neck, chest and abdomen (anteroposterior and lateral) locate radio-opaque objects. A coin in the oesophagus lies flat (en face) on the anteroposterior view, whereas one in the trachea is seen side-on. A **double-ring or "halo" sign** distinguishes a button battery from a coin, and the step-off on lateral view shows which side faces the negative pole.

| Object | Location | Urgency |
|---|---|---|
| Button battery | Oesophagus | Emergency removal, ideally within 2 hours; can cause full-thickness burns, tracheo-oesophageal fistula and aorto-oesophageal fistula within hours |
| Sharp or pointed object (pins, bones, razor blades) | Oesophagus | Emergency removal |
| Magnets (two or more, or with metal) | Anywhere within endoscopic reach | Urgent removal; magnets attract across bowel walls, causing necrosis, perforation and fistula |
| Coin, asymptomatic | Oesophagus | Removal within 24 hours; some will pass into the stomach spontaneously |
| Coin or blunt object | Stomach | Usually pass; observe with stool checks and follow-up radiograph |
| Object longer than about 5–6 cm, or wide | Stomach | Consider removal, as passage through the duodenum is less likely |

Button batteries generate an electric current in the moist oesophageal mucosa that produces hydroxide at the negative pole, causing rapid liquefactive necrosis. Removal must not be delayed for fasting. Where available, giving honey or sucralfate by mouth while awaiting removal, in children over one year with ingestion within the previous 12 hours, has been suggested to slow injury, but this must never delay endoscopy. After removal, the child needs observation for delayed complications, including fistula to the aorta that may present days to weeks later with sentinel bleeding.`,
        },
        {
          title: 'Fish and chicken bones in adults',
          content: `Patients often present with a feeling of a bone stuck in the throat. Most bones lodge in the tonsil, base of tongue or vallecula and are removed under direct or indirect laryngoscopy. A persisting sensation after removal is common, from a mucosal abrasion, and usually settles within 24–48 hours. Lateral neck radiographs miss many fish bones; persistent symptoms, pain on swallowing, fever, neck swelling, surgical emphysema or a bone seen on imaging require endoscopy and, if perforation or abscess is suspected, CT. A bone lodged at the level of the aortic arch is a particular hazard because of the risk of aorto-oesophageal fistula.`,
        },
      ],
    },
    {
      title: 'Complications of Dysphagia and Its Treatment',
      content: `Dysphagia kills mainly through aspiration and malnutrition; its treatments kill mainly through perforation. Every doctor caring for these patients should be able to recognise these complications early.`,
      subsections: [
        {
          title: 'Aspiration and malnutrition',
          content: `**Aspiration pneumonia** is the most important complication of oropharyngeal dysphagia and of achalasia, pharyngeal pouch and tight distal obstruction (overspill of retained material, especially at night). It typically affects the dependent segments: the posterior segments of the upper lobes and the apical (superior) segments of the lower lobes when the patient aspirates lying supine, and the basal segments of the lower lobes when upright, more often on the right. Prevention includes formal swallow assessment, texture modification, upright posture, oral hygiene, treatment of the obstruction, and caution with sedatives. Treatment is with antibiotics covering oral flora according to local guidelines, chest physiotherapy, and a review of the safety of oral intake.

**Malnutrition** increases infection, impairs wound and anastomotic healing, causes muscle wasting and frailty, and increases mortality after surgery. Dehydration causes acute kidney injury. Early nutritional assessment and support, as described above, are therefore part of the treatment of dysphagia rather than an afterthought.`,
        },
        {
          title: 'Iatrogenic perforation',
          content: `Perforation is the most serious complication of dilatation, pneumatic dilatation, stent placement and endoscopic removal of foreign bodies. The risk is highest in corrosive and radiation strictures, long or angulated strictures and pneumatic dilatation for achalasia.

Suspect perforation if, after any oesophageal procedure, the patient develops chest, neck, back or abdominal pain, fever, tachycardia, dyspnoea, surgical emphysema or hypotension. Do not allow oral intake until perforation has been excluded. Investigation is by chest radiograph (pneumomediastinum, pleural effusion, pneumothorax) and **contrast study with water-soluble contrast or CT with oral contrast**.

Management depends on the size, site, containment, time since injury and the condition of the oesophagus:

- **Small, contained perforation recognised early** (for example after dilatation, with contrast draining back into the lumen): nil by mouth, intravenous fluids, broad-spectrum antibiotics, proton pump inhibitor, nutritional support (nasojejunal tube, jejunostomy or parenteral) and close observation. Endoscopic clips or a covered stent may be used.
- **Uncontained perforation with mediastinal or pleural contamination**: drainage of the pleural space, endoscopic stent and drainage in selected cases, or surgical repair with debridement, primary closure, buttressing and wide drainage. Where the oesophagus is diseased (for example cancer, or end-stage achalasia), resection may be necessary.
- **Late presentation with sepsis**: resuscitation, drainage, diversion and feeding, accepting high mortality.

Perforation of the cervical oesophagus is more forgiving and is often managed by drainage alone. Spontaneous perforation after vomiting (Boerhaave syndrome) is discussed with oesophageal emergencies in other library articles.`,
        },
        {
          title: 'Complications specific to each treatment',
          content: `| Treatment | Specific complications |
|---|---|
| Dilatation | Perforation, bleeding, bacteraemia, recurrence of stricture |
| Pneumatic dilatation | Perforation (about 1–2%), chest pain, reflux, recurrence requiring repeat dilatation |
| Heller myotomy | Mucosal perforation, incomplete myotomy (persistent dysphagia), reflux, vagal injury, wrap-related dysphagia |
| POEM | Pneumoperitoneum and capnothorax, mucosal injury, bleeding, reflux oesophagitis |
| Botulinum toxin | Chest pain, short duration, fibrosis complicating later myotomy |
| Self-expanding stent | Migration, chest pain, overgrowth, food bolus obstruction, reflux and aspiration, bleeding, fistula |
| Pharyngeal pouch surgery | Perforation and mediastinitis, salivary fistula, recurrent laryngeal nerve palsy, recurrence |
| Gastrostomy | Wound infection, leakage, tube dislodgement, buried bumper, peritonitis if tube displaced early |
| Nasogastric tube | Misplacement into the airway, sinusitis, nasal ulceration, tube displacement; position must be checked before every feed |

Before feeding through a newly placed nasogastric tube, confirm the position by aspirate pH (below 5.5 is generally accepted) or chest radiograph. Auscultation of insufflated air ("whoosh test") is unreliable and should not be used. Feeding through a tube misplaced into the lung can be fatal.`,
        },
      ],
    },
    {
      title: 'Special Groups, Resource-Limited Practice and Prognosis',
      content: `The principles above apply to all patients, but children, the elderly and pregnant women have different causes, different risks and different priorities, and hospitals with limited resources must adapt how those principles are delivered.`,
      subsections: [
        {
          title: 'Children',
          content: `The causes of dysphagia in children differ by age:

| Age | Important causes |
|---|---|
| Newborn | Oesophageal atresia with or without tracheo-oesophageal fistula, choanal atresia, cleft palate, neurological immaturity in preterm infants |
| Infancy | Congenital oesophageal stenosis, vascular rings, gastro-oesophageal reflux, neurological disease (cerebral palsy) |
| Toddlers and preschool | Foreign bodies (coins, button batteries, magnets), caustic ingestion |
| Older children | Eosinophilic oesophagitis, corrosive strictures, achalasia (rare), anastomotic stricture after atresia repair |

A newborn who drools frothy saliva, chokes and turns blue with feeds, and through whom a nasogastric tube cannot be passed (the tube coils in the upper pouch on radiograph) has oesophageal atresia until proved otherwise; the infant must be nursed head up with continuous suction of the upper pouch and transferred for surgery. Children with neurological disability often have both oropharyngeal dysphagia and reflux, and may benefit from gastrostomy with or without fundoplication. In children with caustic strictures, gastrostomy with string-guided retrograde dilatation is well established, and growth and school attendance are useful measures of success.`,
        },
        {
          title: 'The elderly',
          content: `Ageing itself produces subtle changes in swallowing (presbyphagia): slower oral transit, reduced pharyngeal strength and reduced oesophageal motility. These rarely cause dysphagia alone but lower the reserve, so that a minor illness, sedative drug or stroke tips an older person into unsafe swallowing. In the elderly, consider in particular:

- Stroke, Parkinson disease and dementia.
- Cancer: new dysphagia in an older person is cancer until proved otherwise.
- Pharyngeal pouch and cricopharyngeal dysfunction.
- Drugs: sedatives, antipsychotics, anticholinergics (dry mouth), and pill oesophagitis from medication taken lying down.
- Poor dentition and ill-fitting dentures.
- Cervical osteophytes (including diffuse idiopathic skeletal hyperostosis) and dysphagia lusoria.

Treatment must be matched to frailty and goals. Botulinum toxin for achalasia and endoscopic stapling for pharyngeal pouch were developed partly for elderly patients who would not tolerate more invasive treatment. Decisions about long-term tube feeding in advanced dementia should be made with the family; the evidence does not show that gastrostomy prolongs life or prevents aspiration in advanced dementia, and careful hand feeding is often more appropriate.`,
        },
        {
          title: 'Pregnancy',
          content: `Heartburn is very common in pregnancy because progesterone relaxes the lower oesophageal sphincter and the gravid uterus raises intra-abdominal pressure, but true dysphagia is uncommon and needs investigation. Lifestyle measures, antacids and alginates are first-line; H2 receptor antagonists and proton pump inhibitors are generally considered acceptable when needed. Severe vomiting (hyperemesis gravidarum) can cause Mallory–Weiss tears and, rarely, oesophageal rupture.

When investigation is necessary, endoscopy is preferred to contrast radiology and can be performed safely with appropriate sedation and maternal and fetal monitoring, ideally in the second trimester if it can wait. Pregnancy in a woman with achalasia or a corrosive stricture can cause serious maternal malnutrition, and the nutritional plan, including tube feeding if needed, must be agreed with the obstetric team.`,
        },
        {
          title: 'Resource-limited settings: doing the essentials well',
          content: `Most of the world's patients with dysphagia are treated without immediate access to high-resolution manometry, endoscopic ultrasound, PET-CT, brachytherapy or speech and language therapy. Good care is still possible if the principles are clear and the available tools are used well.

- **History first**: a careful history localises and characterises most dysphagia and directs the scarce tests to the right patients.
- **Barium swallow and timed barium oesophagram**: cheap, widely available and highly informative in achalasia, strictures, pouches and extrinsic compression; a timed study can substitute for manometry in diagnosing and following achalasia when the clinical and endoscopic picture fits.
- **Endoscopy with biopsy**: prioritise endoscopy lists for patients with dysphagia; do not let them wait behind routine dyspepsia. Where no endoscopy is available, refer early rather than treat empirically for months.
- **Reusable equipment**: Savary bougies, rigid oesophagoscopy for foreign bodies, and fluoroscopically guided dilatation remain effective and affordable.
- **Surgical feeding access**: an open Stamm gastrostomy or a Witzel feeding jejunostomy can be performed under local anaesthesia with simple instruments and provides reliable nutrition, which often decides whether a patient survives to definitive treatment.
- **Locally available nutrition**: blended local foods, fortified pap and home-made feeds, prepared hygienically and to a known consistency, can meet nutritional needs where commercial feeds are unaffordable; a dietitian can help design them.
- **Palliation of malignant dysphagia**: self-expanding metal stents are expensive but transform the last months of life; where they are unavailable, careful dilatation, external beam radiotherapy and a feeding gastrostomy remain options, with honest discussion about their limits.
- **Task sharing**: nurses and doctors can be trained to perform bedside swallow screening after stroke where speech and language therapists are few.
- **Prevention and education**: caustic injury prevention, early presentation for dysphagia, and discouraging prolonged herbal or "spiritual" treatment before seeking medical care.`,
        },
        {
          title: 'Prognosis',
          content: `The outlook depends almost entirely on the cause:

| Cause | Typical outcome with good treatment |
|---|---|
| Schatzki ring | Excellent; often a single dilatation, sometimes repeated after years |
| Peptic stricture | Good with dilatation and long-term acid suppression; recurrence common without it |
| Eosinophilic oesophagitis | Chronic relapsing disease; good control with maintenance therapy |
| Achalasia | Good symptomatic control in most patients after myotomy or dilatation; lifelong follow-up for recurrence, reflux and cancer risk |
| Pharyngeal pouch | Good; recurrence after endoscopic treatment may need repeat procedures |
| Corrosive stricture | Prolonged dilatation programmes; some need oesophageal replacement; lifelong cancer risk |
| Stroke-related dysphagia | Many recover within weeks; persistent dysphagia carries a high risk of pneumonia and death |
| Oesophageal cancer presenting with dysphagia | Poor overall; most patients in our setting are treated with palliative intent, and good palliation aims at comfort and swallowing |

Whatever the cause, patients do better when the diagnosis is made early, nutrition is supported from the first contact, and treatment is planned by a team that includes surgeons, physicians, radiologists, dietitians, nurses and, where available, speech and language therapists and oncologists.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Dysphagia is a symptom, not a diagnosis; new dysphagia in an adult is an alarm symptom that needs urgent investigation, above all to exclude cancer.`,
    `The first clinical question is safety: a patient who cannot swallow saliva has complete obstruction, and signs of perforation, aspiration or an ingested button battery demand emergency action.`,
    `Oropharyngeal dysphagia (difficulty starting the swallow, coughing, choking, nasal regurgitation) is usually neurological; oesophageal dysphagia (food sticking seconds after swallowing) is usually mechanical or a motility disorder.`,
    `Mechanical obstruction affects solids before liquids; motility disorders affect solids and liquids from the start.`,
    `Upper gastrointestinal endoscopy with biopsy is the first test for most oesophageal dysphagia; biopsies for eosinophilic oesophagitis should be taken even when the mucosa looks normal.`,
    `Barium swallow comes first for suspected pharyngeal pouch, complex strictures and suspected achalasia; use water-soluble contrast when perforation is suspected.`,
    `High-resolution manometry with the Chicago Classification version 4.0 diagnoses achalasia and classifies it into types I–III, which guides treatment; endoscopy must first exclude pseudoachalasia from a cardia tumour.`,
    `Achalasia is treated by disrupting the lower sphincter: pneumatic dilatation, laparoscopic Heller myotomy with partial fundoplication, or POEM; botulinum toxin is a temporary option for the frail.`,
    `Every stricture must be biopsied before dilatation, dilatation should follow the rule of three, and every patient should be observed for perforation afterwards.`,
    `In caustic ingestion, do not induce vomiting, neutralise or pass a blind nasogastric tube; grade the injury early (Zargar), support nutrition, and dilate strictures with care; survivors carry a lifelong cancer risk.`,
    `Malignant dysphagia is palliated with self-expanding metal stents for rapid relief or brachytherapy and radiotherapy for more durable relief in those expected to live longer.`,
    `Nutritional assessment, a safe feeding route and prevention of refeeding syndrome are part of the treatment of every patient with dysphagia.`,
  ],

  examTips: [
    `In any dysphagia case, state first whether it is oropharyngeal or oesophageal, then mechanical or motor, then benign or malignant; examiners reward this structured approach.`,
    `When asked for the "investigation of choice" in oesophageal dysphagia, say endoscopy with biopsy, but give barium swallow for suspected pharyngeal pouch and know why endoscopy is dangerous there.`,
    `Know the Chicago Classification version 4.0 achalasia subtypes and which responds best (type II) and which responds best to POEM (type III).`,
    `Describe a Heller myotomy precisely: at least about 6 cm on the oesophagus, 2–3 cm onto the stomach, plus a partial (Dor or Toupet) fundoplication, never a full Nissen wrap.`,
    `For a pharyngeal pouch, always mention that cricopharyngeal myotomy is the essential step, and know the difference between endoscopic stapling and open surgery.`,
    `In caustic ingestion, list what not to do (induce vomiting, neutralise, blind nasogastric tube) and give the Zargar grades with their prognostic meaning.`,
    `In paediatric foreign bodies, the button battery in the oesophagus is the emergency: removal within about 2 hours, and know the double-ring sign.`,
  ],

  clinicalPearls: [
    `A patient who points to the throat may have a lesion at the cardia; referred localisation upwards is common, so investigate the whole oesophagus.`,
    `An older patient with a short history of "achalasia" and rapid weight loss has a cardia cancer (pseudoachalasia) until proved otherwise; look carefully at the cardia in retroflexion and consider endoscopic ultrasound or CT.`,
    `Heartburn in achalasia usually comes from fermentation of retained food, not reflux; treating it with a fundoplication alone makes the dysphagia worse.`,
    `The absence of oral burns does not exclude severe oesophageal injury after caustic ingestion, especially with tasteless alkalis swallowed in large volume.`,
    `New or changed dysphagia years after a stable corrosive stricture, or in a patient with long-standing achalasia, is a cancer warning; biopsy it.`,
    `After any dilatation, pain is perforation until proved otherwise; keep the patient nil by mouth and obtain a water-soluble contrast study or CT before giving fluids.`,
    `In a patient with HIV, odynophagia and oral thrush, start fluconazole and reserve endoscopy for those who do not improve within a few days.`,
    `In food bolus impaction, always look for the underlying cause and biopsy for eosinophilic oesophagitis; the bolus is the symptom, not the disease.`,
    `A gastrostomy feeds the patient but does not let them swallow their saliva; in malignant dysphagia, relieving the obstruction is what restores comfort.`,
  ],

  commonMistakes: [
    `Treating new dysphagia in an adult with antacids or proton pump inhibitors without arranging endoscopy, allowing a curable cancer to become incurable.`,
    `Dilating a stricture without first taking a biopsy, so that a malignant stricture is treated as benign.`,
    `Passing an endoscope or nasogastric tube blindly in a patient with a pharyngeal pouch, perforating the sac.`,
    `Diagnosing achalasia on barium swallow and proceeding to dilatation or myotomy without endoscopy to exclude a tumour at the cardia.`,
    `Using barium rather than water-soluble contrast when perforation is suspected after dilatation or caustic ingestion.`,
    `Giving oral fluids after a stroke before a swallow screen, or confirming nasogastric tube position by the "whoosh test".`,
    `Restarting full feeding at once in a severely malnourished dysphagic patient, precipitating refeeding syndrome.`,
    `Delaying removal of a button battery in a child's oesophagus to complete fasting or to wait for the morning list.`,
    `Performing a full Nissen fundoplication with a Heller myotomy, or a myotomy that stops short on the gastric side, leading to persistent dysphagia.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the oesophagus and the pharynx.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on the oesophagus and diaphragmatic hernia.`,
    `Yadlapati R, Kahrilas PJ, Fox MR, et al. Esophageal motility disorders on high-resolution manometry: Chicago Classification version 4.0. Neurogastroenterol Motil. 2021;33(1):e14058.`,
    `Vaezi MF, Pandolfino JE, Yadlapati RH, Greer KB, Kavitt RT. ACG Clinical Guidelines: Diagnosis and Management of Achalasia. Am J Gastroenterol. 2020;115(9):1393–1411.`,
    `Boeckxstaens GE, Annese V, des Varannes SB, et al. Pneumatic dilation versus laparoscopic Heller's myotomy for idiopathic achalasia. N Engl J Med. 2011;364(19):1807–1816.`,
    `Werner YB, Hakanson B, Martinek J, et al. Endoscopic or surgical myotomy in patients with idiopathic achalasia. N Engl J Med. 2019;381(23):2219–2229.`,
    `Spaander MCW, van der Bogt RD, Baron TH, et al. Esophageal stenting for benign and malignant disease: European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2021. Endoscopy. 2021;53(7):751–762.`,
    `Homs MY, Steyerberg EW, Eijkenboom WM, et al. Single-dose brachytherapy versus metal stent placement for the palliation of dysphagia from oesophageal cancer: multicentre randomised trial. Lancet. 2004;364(9444):1497–1504.`,
    `Birk M, Bauerfeind P, Deprez PH, et al. Removal of foreign bodies in the upper gastrointestinal tract in adults: European Society of Gastrointestinal Endoscopy (ESGE) Clinical Guideline. Endoscopy. 2016;48(5):489–496.`,
    `Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37(2):165–169.`,
    `Dellon ES, Liacouras CA, Molina-Infante J, et al. Updated international consensus diagnostic criteria for eosinophilic esophagitis: proceedings of the AGREE conference. Gastroenterology. 2018;155(4):1022–1033.`,
    `Martino R, Foley N, Bhogal S, et al. Dysphagia after stroke: incidence, diagnosis, and pulmonary complications. Stroke. 2005;36(12):2756–2763.`,
    `Dennis MS, Lewis SC, Warlow C; FOOD Trial Collaboration. Effect of timing and method of enteral tube feeding for dysphagic stroke patients (FOOD): a multicentre randomised controlled trial. Lancet. 2005;365(9461):764–772.`,
    `Cichero JAY, Lam P, Steele CM, et al. Development of international terminology and definitions for texture-modified foods and thickened fluids used in dysphagia management: the IDDSI framework. Dysphagia. 2017;32(2):293–314.`,
    `Pappas PG, Kauffman CA, Andes DR, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1–e50.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old retired teacher who has smoked for 40 years gives a three-month history of food sticking behind the lower sternum, first with meat and yam and now with soft foods. He has lost 9 kg. He can still drink water. What is the most appropriate first investigation?`,
      options: [
        `Barium swallow`,
        `Upper gastrointestinal endoscopy with biopsy`,
        `High-resolution oesophageal manometry`,
        `Contrast-enhanced CT of chest and abdomen`,
        `Ambulatory 24-hour pH monitoring`,
      ],
      correctAnswer: 1,
      explanation: `Short, progressive dysphagia to solids then soft foods with major weight loss in an older smoker is malignant until proved otherwise. Endoscopy allows direct inspection and biopsy, which a barium swallow cannot provide; barium is useful but would still need endoscopy to confirm the diagnosis. CT is a staging test once cancer is proven. Manometry is for motility disorders after a mechanical cause has been excluded, and pH monitoring assesses reflux, which does not explain this picture.`,
    },
    {
      id: 'q2',
      question: `A 76-year-old man complains of difficulty swallowing high in the neck, regurgitation of food he ate the previous day, bad breath and a gurgling sound when he swallows. He has had two chest infections this year. What is the most appropriate first investigation?`,
      options: [
        `Flexible upper gastrointestinal endoscopy`,
        `Contrast-enhanced CT of the neck`,
        `High-resolution manometry`,
        `Barium swallow`,
        `Ultrasound of the neck`,
      ],
      correctAnswer: 3,
      explanation: `The story of high dysphagia, regurgitation of old food, halitosis, gurgling and aspiration in an elderly man is classic for a pharyngeal pouch. Barium swallow confirms the diagnosis and shows its size safely. Blind flexible endoscopy risks entering and perforating the pouch, so the endoscopist must know of it in advance. CT and ultrasound may show a neck lesion but are not the standard diagnostic tests, and manometry does not diagnose a pouch.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old woman has had difficulty swallowing both solids and liquids for three years, with regurgitation of undigested food at night and a wet pillow, and she has lost 6 kg. Barium swallow shows a dilated oesophagus with smooth tapering at the gastro-oesophageal junction. Endoscopy shows retained food and no mucosal lesion. Which investigation will confirm the diagnosis?`,
      options: [
        `High-resolution oesophageal manometry`,
        `Endoscopic ultrasound`,
        `Ambulatory pH-impedance monitoring`,
        `Videofluoroscopic swallow study`,
        `Repeat endoscopy with biopsies of the cardia`,
      ],
      correctAnswer: 0,
      explanation: `The picture is achalasia, and high-resolution manometry is the gold standard, showing an elevated integrated relaxation pressure with absent peristalsis and allowing subtyping by the Chicago Classification. Endoscopic ultrasound is useful when pseudoachalasia is suspected, but this young woman with a long history and normal endoscopy is low risk. pH monitoring assesses reflux, videofluoroscopy assesses oropharyngeal swallowing, and repeat biopsy would not demonstrate the motility abnormality.`,
    },
    {
      id: 'q4',
      question: `A 68-year-old man presents with dysphagia to solids and liquids for four months and has lost 14 kg. Barium swallow shows a dilated oesophagus with a smooth "bird beak" narrowing at the cardia, and manometry shows a raised integrated relaxation pressure with absent peristalsis. The endoscope passes the cardia only with firm pressure. What is the most appropriate next step?`,
      options: [
        `Pneumatic dilatation with a 30 mm balloon`,
        `Laparoscopic Heller myotomy with Dor fundoplication`,
        `Peroral endoscopic myotomy`,
        `Botulinum toxin injection into the lower oesophageal sphincter`,
        `Endoscopic ultrasound and CT of the chest and abdomen`,
      ],
      correctAnswer: 4,
      explanation: `Older age, a short history, severe weight loss and resistance to passage of the endoscope are warning features of pseudoachalasia, usually from a tumour infiltrating the cardia, which can mimic achalasia on barium and manometry. Endoscopic ultrasound and CT should be performed to exclude malignancy before any treatment. Dilatation, myotomy, POEM or botulinum toxin given for a missed cancer would delay diagnosis and could cause perforation through tumour.`,
    },
    {
      id: 'q5',
      question: `A 42-year-old man with achalasia is found on high-resolution manometry to have a raised integrated relaxation pressure, no normal peristalsis and premature spastic contractions in more than 20% of swallows. He is fit and wishes to have the most effective treatment for his subtype. Which treatment is most appropriate?`,
      options: [
        `Graded pneumatic dilatation`,
        `Botulinum toxin injection`,
        `Peroral endoscopic myotomy`,
        `Laparoscopic Nissen fundoplication`,
        `Sublingual nifedipine before meals`,
      ],
      correctAnswer: 2,
      explanation: `This is type III (spastic) achalasia, which responds less well to pneumatic dilatation and standard Heller myotomy because the spastic segment extends up the oesophagus. POEM allows a tailored, long myotomy covering the spastic segment and gives the best results in type III. Botulinum toxin and nifedipine give only short-lived relief and suit unfit patients. A Nissen fundoplication alone would worsen obstruction in an aperistaltic oesophagus.`,
    },
    {
      id: 'q6',
      question: `During a laparoscopic Heller myotomy for type II achalasia, the muscle has been divided over 7 cm of the distal oesophagus and 2.5 cm onto the stomach, and the mucosa is intact on leak testing. Which additional step is most appropriate?`,
      options: [
        `Partial fundoplication, for example a Dor anterior wrap`,
        `Complete 360-degree Nissen fundoplication`,
        `Truncal vagotomy and pyloroplasty`,
        `No further procedure`,
        `Extend the myotomy a further 6 cm onto the stomach`,
      ],
      correctAnswer: 0,
      explanation: `After a Heller myotomy, a partial fundoplication (Dor anterior or Toupet posterior) is added to reduce postoperative reflux, which is otherwise common once the sphincter is divided. A complete Nissen wrap is avoided because the aperistaltic oesophagus cannot push food through it, causing dysphagia. Vagotomy is irrelevant and harmful. Omitting a fundoplication increases reflux. The gastric extension of 2–3 cm is already adequate, and a much longer gastric myotomy adds risk without benefit.`,
    },
    {
      id: 'q7',
      question: `A 3-year-old boy is brought to the emergency department two hours after drinking from a soft drink bottle that contained caustic soda solution. He is drooling and crying, with mild hoarseness and no stridor. His mouth shows no visible burns. His mother asks if she should make him vomit or give him palm oil. What is the most appropriate management?`,
      options: [
        `Induce vomiting with syrup of ipecac`,
        `Give milk or palm oil to neutralise the alkali`,
        `Keep nil by mouth, assess the airway, and plan early endoscopy to grade the injury`,
        `Pass a nasogastric tube to aspirate the stomach`,
        `Discharge home because there are no oral burns`,
      ],
      correctAnswer: 2,
      explanation: `After caustic ingestion the priorities are airway assessment, nil by mouth and early grading of injury by endoscopy, usually within 12–48 hours, or by CT. Inducing vomiting re-exposes the oesophagus and risks aspiration. Neutralising agents cause an exothermic reaction and delay care. A blind nasogastric tube may perforate the injured oesophagus. Absence of oral burns does not exclude severe oesophageal injury, and drooling and hoarseness suggest significant injury, so discharge would be unsafe.`,
    },
    {
      id: 'q8',
      question: `Endoscopy 24 hours after a teenager swallowed caustic soda shows deep circumferential ulceration of the mid and distal oesophagus without necrosis or perforation. Which statement best describes the expected course?`,
      options: [
        `The injury will heal completely without risk of stricture`,
        `Systemic corticosteroids should be started to prevent stricture`,
        `Daily endoscopy should be performed for the next 2 weeks`,
        `Immediate oesophagectomy is indicated`,
        `There is a high risk of stricture, so nutritional support and follow-up for dilatation are needed`,
      ],
      correctAnswer: 4,
      explanation: `Deep circumferential ulceration is Zargar grade 2b, which carries a high risk of stricture formation over the following weeks. The patient needs nutritional support, monitoring for perforation and planned follow-up with a barium swallow and dilatation. Grades 0 to 2a usually heal without stricture. Routine corticosteroids lack convincing benefit and may mask perforation. Endoscopy is avoided in the second week when the wall is weakest. Emergency resection is reserved for extensive necrosis or perforation.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old woman presents with upper dysphagia, fatigue and pallor. Examination shows spoon-shaped nails and glossitis. Her haemoglobin is 7.8 g/dL with a low mean cell volume. Barium swallow shows a thin shelf in the upper oesophagus. Which long-term risk is most important to counsel her about?`,
      options: [
        `Adenocarcinoma of the lower oesophagus`,
        `Squamous cell carcinoma of the postcricoid region and upper oesophagus`,
        `Development of achalasia`,
        `Barrett oesophagus`,
        `Pharyngeal pouch`,
      ],
      correctAnswer: 1,
      explanation: `Upper dysphagia, iron deficiency anaemia, koilonychia, glossitis and an upper oesophageal web make up Plummer–Vinson syndrome. It is associated with an increased risk of squamous cell carcinoma of the hypopharynx (postcricoid region) and upper oesophagus, so persistent or recurrent dysphagia must be reinvestigated. Adenocarcinoma and Barrett oesophagus are associated with reflux, not webs. Achalasia and pharyngeal pouch are not recognised consequences of the syndrome. Treatment is iron replacement and dilatation of the web.`,
    },
    {
      id: 'q10',
      question: `A 28-year-old man with asthma and eczema presents for the third time with meat impacted in his oesophagus. After removal, endoscopy shows concentric rings and linear furrows along the oesophagus. What will most reliably confirm the likely diagnosis?`,
      options: [
        `Barium swallow showing a corkscrew oesophagus`,
        `High-resolution manometry showing failed peristalsis`,
        `Ambulatory pH monitoring showing acid exposure above 6%`,
        `Biopsies showing at least 15 eosinophils per high-power field`,
        `Serum immunoglobulin E level`,
      ],
      correctAnswer: 3,
      explanation: `Recurrent food bolus impaction in a young atopic man with rings and furrows suggests eosinophilic oesophagitis, which is diagnosed by oesophageal biopsies showing at least 15 eosinophils per high-power field, with biopsies taken from proximal and distal oesophagus. A corkscrew oesophagus suggests distal oesophageal spasm, and manometry is not diagnostic. pH monitoring assesses reflux, which can coexist but does not confirm the diagnosis. Serum IgE is non-specific.`,
    },
    {
      id: 'q11',
      question: `A 58-year-old man with a peptic stricture undergoes wire-guided bougie dilatation from 9 mm to 13 mm. Two hours later he develops severe retrosternal pain, a temperature of 38.2 °C and a pulse of 118/min. Crepitus is felt above the left clavicle. What is the most appropriate next investigation?`,
      options: [
        `Barium swallow`,
        `Repeat endoscopy with air insufflation`,
        `CT of the chest with water-soluble oral contrast`,
        `Electrocardiogram and troponin only`,
        `Abdominal ultrasound`,
      ],
      correctAnswer: 2,
      explanation: `Pain, fever, tachycardia and surgical emphysema after dilatation indicate oesophageal perforation. CT with water-soluble oral contrast confirms the leak and shows mediastinal or pleural contamination, guiding conservative, endoscopic or surgical treatment. Barium would cause severe mediastinitis if it leaked. Repeat endoscopy with insufflation could enlarge the perforation and worsen contamination, though endoscopy may later be therapeutic. Cardiac tests alone would miss the diagnosis, and abdominal ultrasound is irrelevant.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old woman is admitted with a right hemiparesis from an acute ischaemic stroke. She is alert. The nurse asks whether she can have her oral medicines and a cup of tea. What is the most appropriate instruction?`,
      options: [
        `Keep her nil by mouth until a bedside swallow screen has been performed`,
        `Allow thin fluids but no solids`,
        `Allow oral intake because she is alert and has no cough`,
        `Insert a percutaneous gastrostomy within 24 hours`,
        `Give thickened fluids only, without assessment`,
      ],
      correctAnswer: 0,
      explanation: `Dysphagia is common after acute stroke and aspiration may be silent, so all patients should be kept nil by mouth, including oral medicines, until a validated bedside swallow screen has been done. Being alert and not coughing does not make the swallow safe. Thickened fluids without assessment are guesswork. Gastrostomy is not appropriate in the first days, since many patients recover and early nasogastric feeding is preferred when needed, as shown by the FOOD trial.`,
    },
    {
      id: 'q13',
      question: `A 66-year-old man has an inoperable squamous cell carcinoma of the mid-oesophagus with liver metastases. He coughs violently whenever he drinks, and contrast study shows a fistula from the oesophagus to the left main bronchus. His performance status is poor. What is the most appropriate treatment?`,
      options: [
        `Feeding gastrostomy only`,
        `External beam radiotherapy`,
        `Endoscopic dilatation of the tumour`,
        `Covered self-expanding metal oesophageal stent`,
        `Intraluminal brachytherapy`,
      ],
      correctAnswer: 3,
      explanation: `A malignant tracheo-oesophageal or bronchial fistula causes repeated aspiration and is best palliated with a covered self-expanding metal stent, which seals the fistula and restores swallowing quickly. A gastrostomy feeds the patient but leaves saliva pouring into the airway. Radiotherapy and brachytherapy act slowly and may enlarge the fistula as the tumour shrinks. Dilatation offers no seal, carries perforation risk and gives short-lived relief.`,
    },
    {
      id: 'q14',
      question: `A 61-year-old man with inoperable distal oesophageal squamous cell carcinoma is otherwise well, with a good performance status and expected survival of many months. He can swallow semi-solids. Radiotherapy services including brachytherapy are available. Which option offers the most durable relief of dysphagia with the best quality of life?`,
      options: [
        `Self-expanding metal stent`,
        `Intraluminal brachytherapy`,
        `Repeated bougie dilatation`,
        `Feeding jejunostomy`,
        `Palliative oesophagectomy`,
      ],
      correctAnswer: 1,
      explanation: `In a randomised trial comparing single-dose brachytherapy with stent placement, stents relieved dysphagia faster but brachytherapy gave better long-term relief and quality of life, so brachytherapy is preferred for patients expected to live longer who can still swallow some food. A stent suits those with short life expectancy, very tight strictures or fistulas. Repeated dilatation gives only short-lived relief, a jejunostomy does not restore swallowing, and palliative resection carries high morbidity.`,
    },
    {
      id: 'q15',
      question: `A 2-year-old girl is brought in an hour after her brother saw her swallow something that fell out of a small musical toy. She is drooling and refusing feeds. The chest radiograph shows a round radio-opaque object at the level of the upper oesophagus with a double-ring outline. What is the most appropriate management?`,
      options: [
        `Observe and repeat the radiograph in 24 hours`,
        `Give a laxative and check the stools`,
        `Arrange endoscopic removal on the next elective list after a 6-hour fast`,
        `Give intravenous glucagon to relax the oesophagus`,
        `Arrange emergency endoscopic removal immediately`,
      ],
      correctAnswer: 4,
      explanation: `A double-ring or halo sign identifies a button battery, and a battery lodged in the oesophagus can cause full-thickness burns, tracheo-oesophageal or aorto-oesophageal fistula within hours. It must be removed as an emergency, ideally within 2 hours, without waiting for a full fast. Observation, laxatives and glucagon are inappropriate because the battery will not pass and damage continues. A coin in the oesophagus may be removed within 24 hours, but a battery cannot wait.`,
    },
    {
      id: 'q16',
      question: `A 50-year-old man suddenly cannot swallow anything, including his saliva, after eating beef at a party three hours ago. He is spitting into a bowl and is in mild distress but his airway is clear. He has had two previous milder episodes. What is the most appropriate management?`,
      options: [
        `Intravenous glucagon and discharge if symptoms settle`,
        `Barium swallow to locate the bolus`,
        `Give an effervescent drink and meat tenderiser`,
        `Pass a large-bore bougie blindly to push the bolus down`,
        `Arrange emergency endoscopy to remove the bolus`,
      ],
      correctAnswer: 4,
      explanation: `Inability to swallow saliva indicates complete oesophageal obstruction, for which guidelines advise emergency endoscopy, preferably within 2 hours and at the latest within 6 hours, to prevent aspiration and pressure necrosis. Glucagon has little proven benefit and must not delay endoscopy. Barium coats the bolus, adds aspiration risk and hinders endoscopic view. Effervescent agents and meat tenderisers are not recommended. Blind bougie pushing risks perforation, especially over an underlying stricture or ring, which should be sought once the bolus is cleared.`,
    },
    {
      id: 'q17',
      question: `A 35-year-old man living with HIV, not yet on antiretroviral therapy, presents with pain on swallowing and difficulty swallowing for one week. He has white plaques on his tongue and palate. He is otherwise stable. What is the most appropriate initial management?`,
      options: [
        `Urgent endoscopy before any treatment`,
        `Oral fluconazole for 14–21 days and start or optimise antiretroviral therapy`,
        `Nystatin suspension alone for 7 days`,
        `Oral aciclovir for herpes oesophagitis`,
        `Barium swallow to exclude a stricture`,
      ],
      correctAnswer: 1,
      explanation: `Odynophagia with oral thrush in a patient with HIV is presumed candida oesophagitis, and empirical systemic fluconazole for 14–21 days is recommended, with endoscopy reserved for those who do not improve within a few days. Antiretroviral therapy reduces recurrence. Topical nystatin does not treat oesophageal disease. Aciclovir treats herpes, which is less likely with thrush and needs biopsy. Endoscopy or barium before a trial of treatment adds delay and cost without changing initial management.`,
    },
    {
      id: 'q18',
      question: `A 58-year-old man has a peptic stricture that has been dilated five times at two-week intervals, but the diameter cannot be increased beyond 12 mm. Biopsies are benign. How is this stricture best described?`,
      options: [
        `Refractory stricture`,
        `Recurrent stricture`,
        `Malignant stricture`,
        `Schatzki ring`,
        `Achalasia`,
      ],
      correctAnswer: 0,
      explanation: `A refractory stricture is one in which a diameter of 14 mm cannot be achieved after five sessions at about two-week intervals, which fits this patient. A recurrent stricture is one where the target diameter is reached but cannot be maintained for four weeks. Benign biopsies argue against malignancy, though repeat sampling is wise. A Schatzki ring is a thin ring usually treated with one dilatation, and achalasia is a motility disorder rather than a fibrotic stricture.`,
    },
    {
      id: 'q19',
      question: `A 63-year-old man with oesophageal adenocarcinoma has been accepted for neoadjuvant chemotherapy followed by oesophagectomy with a gastric conduit. He is losing weight and manages only liquids. Which method of nutritional support is most appropriate before surgery?`,
      options: [
        `Self-expanding metal stent across the tumour`,
        `Percutaneous endoscopic gastrostomy`,
        `Feeding jejunostomy or nasojejunal tube`,
        `Total parenteral nutrition through a central line`,
        `Repeated bougie dilatation before every meal`,
      ],
      correctAnswer: 2,
      explanation: `When the stomach will be used as the conduit after oesophagectomy, a gastrostomy should be avoided because it may damage the gastric blood supply and wall. A feeding jejunostomy or nasojejunal tube provides enteral nutrition without compromising the conduit. Stents placed before neoadjuvant therapy carry high complication rates and are generally discouraged. Parenteral nutrition is reserved for when the gut cannot be used. Repeated dilatation is impractical and risks perforation.`,
    },
    {
      id: 'q20',
      question: `A 52-year-old woman with progressive dysphagia and 18 kg weight loss is admitted with a body mass index of 15 kg/m². She has eaten almost nothing for ten days. A fine-bore nasogastric tube is passed. Which feeding plan is most appropriate?`,
      options: [
        `Start feeding at full calculated requirements immediately`,
        `Give intravenous dextrose 10% alone until surgery`,
        `Withhold feeding until the diagnosis is confirmed`,
        `Start at a low rate with thiamine and daily phosphate, potassium and magnesium monitoring`,
        `Feed by bolus syringe without checking tube position`,
      ],
      correctAnswer: 3,
      explanation: `This patient is at high risk of refeeding syndrome. Feeding should start cautiously, commonly around 10 kcal/kg/day in the highest-risk patients, and increase over several days, with thiamine and close monitoring and replacement of phosphate, potassium and magnesium. Full feeding at once can precipitate fatal hypophosphataemia. Dextrose alone also triggers refeeding without providing nutrition. Delaying feeding worsens malnutrition. Tube position must always be checked by aspirate pH or radiograph before use.`,
    },
    {
      id: 'q21',
      question: `An 80-year-old frail man with severe heart failure has manometrically confirmed type II achalasia. Endoscopic ultrasound excluded malignancy. He wants relief of his dysphagia with the least risk. Which treatment is most appropriate?`,
      options: [
        `Botulinum toxin injection into the lower oesophageal sphincter`,
        `Laparoscopic Heller myotomy with Toupet fundoplication`,
        `Peroral endoscopic myotomy under general anaesthesia`,
        `Oesophagectomy`,
        `Pneumatic dilatation with a 40 mm balloon`,
      ],
      correctAnswer: 0,
      explanation: `For a frail patient unfit for general anaesthesia or for managing a perforation, botulinum toxin injection, commonly 100 units divided into four quadrants of the sphincter, is safe and gives symptom relief, though the effect fades over months and injections can be repeated. Heller myotomy and POEM need general anaesthesia. Oesophagectomy is far too major. Pneumatic dilatation carries a perforation risk, and starting with a 40 mm balloon rather than a graded approach increases that risk.`,
    },
    {
      id: 'q22',
      question: `A 74-year-old man with a symptomatic 4 cm pharyngeal pouch is being considered for surgery. Which step is essential to prevent recurrence, whichever technique is used?`,
      options: [
        `Excision of the pouch alone`,
        `Inversion of the pouch into the pharynx`,
        `Suspension of the pouch to the prevertebral fascia without myotomy`,
        `Division of the cricopharyngeus muscle`,
        `Feeding gastrostomy`,
      ],
      correctAnswer: 3,
      explanation: `A pharyngeal pouch forms because a poorly compliant cricopharyngeus raises pressure above it, pushing mucosa through Killian's dehiscence. Division of the cricopharyngeus is therefore the essential step, whether done endoscopically with a stapler (which divides the wall and muscle together) or by open myotomy. Excision, inversion or suspension without myotomy leave the cause untreated and lead to recurrence, and excision without myotomy also increases fistula risk. A gastrostomy does not treat the pouch.`,
    },
    {
      id: 'q23',
      question: `A 47-year-old woman with Raynaud phenomenon and tight, shiny skin over her fingers complains of severe heartburn and progressive dysphagia to solids. Endoscopy shows severe erosive oesophagitis and a short distal stricture. Manometry shows absent contractility in the distal oesophagus with a very low resting sphincter pressure. What is the most likely underlying diagnosis?`,
      options: [
        `Achalasia type I`,
        `Distal oesophageal spasm`,
        `Eosinophilic oesophagitis`,
        `Oesophageal adenocarcinoma`,
        `Systemic sclerosis`,
      ],
      correctAnswer: 4,
      explanation: `Systemic sclerosis causes smooth muscle atrophy and fibrosis, producing absent peristalsis in the distal oesophagus and an incompetent lower sphincter, so severe reflux and peptic stricture follow; Raynaud phenomenon and sclerodactyly support this. Achalasia also has absent peristalsis but with a raised, non-relaxing sphincter pressure. Distal oesophageal spasm shows premature contractions. Eosinophilic oesophagitis affects young atopic patients. Cancer must be excluded by biopsy but does not explain the manometric findings.`,
    },
    {
      id: 'q24',
      question: `A house officer is asked to confirm the position of a newly inserted fine-bore nasogastric feeding tube in a stroke patient with dysphagia before feeding starts. Which method is most appropriate?`,
      options: [
        `Auscultation over the epigastrium while injecting air`,
        `Placing the tube end in water to look for bubbles`,
        `Aspirate pH testing, with chest radiograph if pH cannot confirm position`,
        `Asking the patient to speak`,
        `Checking that the tube was inserted to the 50 cm mark`,
      ],
      correctAnswer: 2,
      explanation: `Tube position should be confirmed by testing aspirate pH, with a value below about 5.5 generally accepted as gastric, or by chest radiograph when aspirate cannot be obtained or the pH is not reassuring. The "whoosh test" and the bubble test are unreliable and have led to fatal feeding into the lung. Being able to speak does not exclude a tube in the airway, especially with fine-bore tubes, and insertion length alone does not confirm position.`,
    },
    {
      id: 'q25',
      question: `A 40-year-old man had a long corrosive stricture of the mid-oesophagus after swallowing caustic soda 25 years ago, kept stable with occasional dilatation. Over the last three months his dysphagia has worsened rapidly and he has lost weight. What is the most likely explanation that must be excluded?`,
      options: [
        `Natural progression of fibrosis needing more frequent dilatation`,
        `Squamous cell carcinoma arising in the stricture`,
        `Achalasia secondary to the corrosive injury`,
        `Eosinophilic oesophagitis`,
        `Reflux oesophagitis from the stricture`,
      ],
      correctAnswer: 1,
      explanation: `Survivors of corrosive injury carry a markedly increased lifelong risk of squamous cell carcinoma in the scarred oesophagus, often decades later. A rapid change in a long-stable stricture with weight loss must be investigated with endoscopy and biopsy. Simply increasing dilatation frequency risks missing the cancer. Corrosive injury does not cause secondary achalasia. Eosinophilic oesophagitis and reflux would not typically cause rapid progression with weight loss in this setting.`,
    },
  ],
};

export default article;
