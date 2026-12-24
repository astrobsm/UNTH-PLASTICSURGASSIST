import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Nasogastric Intubation: Indications, Techniques, and Management`,

  overview: `Passing a nasogastric tube looks like one of the simplest things a doctor does. A plastic tube is lubricated, pushed through a nostril, swallowed, and left draining into a bag. Because it looks simple, it is often delegated, done in a hurry at night, and checked by a method that feels reassuring but proves nothing. Yet the nasogastric tube is one of the few bedside procedures that can kill a patient silently. A fine tube that has slipped into the right lower lobe bronchus and is then used for feeds or medicines can produce pneumonia, lung abscess, empyema or death within hours, and the patient may not have coughed at all when it went in. For this reason, in the United Kingdom, using a misplaced nasogastric tube that was not detected before use is classed as a "never event": an error so preventable that it should never happen if the right checks are followed.

For the surgeon the nasogastric tube is also a therapeutic instrument. It decompresses the obstructed stomach and small bowel, removes the swallowed air that distends a paralysed gut, protects the airway of the vomiting patient, gives a first clue to upper gastrointestinal bleeding, delivers water-soluble contrast in adhesive obstruction, and feeds patients who cannot swallow. The same tube that relieves a patient with malignant gastric outlet obstruction can, if left running for days without measurement, produce severe dehydration and a hypochloraemic, hypokalaemic metabolic alkalosis. Managing the tube is therefore as important as inserting it: measuring and replacing its losses, keeping it patent, confirming its position before every use, recognising when it is no longer needed, and removing it.

Modern practice has also changed the question from "how do I pass a nasogastric tube?" to "does this patient need one at all?". Randomised trials and meta-analyses have shown that routine nasogastric decompression after elective abdominal surgery does not protect anastomoses, does not shorten ileus, and increases chest complications and discomfort. Enhanced recovery programmes now advise against routine tubes after elective colorectal surgery. The skill a house officer needs is judgement: to insert a tube without delay when it is indicated (the vomiting, distended patient with bowel obstruction), to avoid it when it is not, and to choose the right tube for the job.

This lecture builds the subject from first principles. It begins with definitions and the history of the tube, then the applied anatomy of the nose, pharynx and oesophagus that explains both the technique and the dangers. It reviews the physiology of gastrointestinal secretions so that output can be interpreted and replaced. It describes the types and sizes of tube, the indications and contraindications, and gives a step-by-step insertion technique with solutions for the difficult insertion. It then sets out how to confirm position safely, using the national patient safety guidance on pH testing and radiographs, and how to manage the tube on the ward. The later sections cover complications, special groups (neonates, children, older adults, pregnant women and the injured), common surgical scenarios, and practice in a Nigerian teaching hospital where pH strips, radiographs and suction pumps cannot always be taken for granted.`,

  learningObjectives: [
    `Define nasogastric, orogastric, nasoduodenal and nasojejunal intubation and describe the main types and sizes of tube and the purpose each serves`,
    `Relate the applied anatomy of the nasal cavity, pharynx, larynx and oesophagus to the insertion technique and to the common routes of misplacement`,
    `List the indications, absolute contraindications and cautions for nasogastric intubation, and explain the evidence against routine postoperative decompression`,
    `Prepare, insert and secure a nasogastric tube safely in conscious, unconscious and intubated patients, including measurement of the insertion length`,
    `Confirm the position of a tube using pH testing of aspirate and chest radiography according to national patient safety guidance, and explain why auscultation and bubbling tests must not be used`,
    `Measure, interpret and replace nasogastric losses, recognise and correct hypochloraemic hypokalaemic metabolic alkalosis, and decide when a tube can be removed`,
    `Recognise and manage the complications of nasogastric intubation, from epistaxis and sinusitis to pulmonary misplacement and intracranial insertion`,
    `Adapt nasogastric practice to neonates, children, older adults, pregnant women, trauma patients and resource-limited settings`,
  ],

  sections: [
    {
      title: `Foundations: Definitions, History and Purpose`,
      content: `**Nasogastric intubation** is the passage of a flexible tube through a nostril, the nasopharynx, oropharynx and oesophagus into the stomach. When the same tube is passed through the mouth it is **orogastric intubation**. A tube whose tip lies beyond the pylorus in the duodenum is **nasoduodenal**, and one whose tip lies beyond the duodenojejunal flexure is **nasojejunal**. Tubes beyond the pylorus are collectively called **post-pyloric** tubes. The abbreviation NGT is widely used on Nigerian wards and in nursing records, and will be used here.`,
      subsections: [
        {
          title: `A short history`,
          content: `Feeding through tubes passed into the oesophagus was described centuries ago, but the modern nasogastric tube dates from the early twentieth century. Abraham Levin, an American physician, introduced a single-lumen rubber, later plastic, tube passed through the nose in the 1920s, and the plain single-lumen tube still carries his name. Owen Wangensteen in Minnesota showed in the 1930s that continuous suction through such a tube could relieve small bowel obstruction and reduce its mortality, at a time when surgery for obstruction was very dangerous. This "Wangensteen suction" became the foundation of the conservative management of adhesive obstruction that we still call "drip and suck". The double-lumen sump tube, with a second channel that lets air in so that the main lumen does not suck onto the gastric mucosa, followed in the mid twentieth century.

Fine-bore feeding tubes made of polyurethane or silicone, with a guidewire to stiffen them for insertion, became widespread from the 1970s and 1980s. Their arrival made long-term nasogastric feeding comfortable, but their softness and small diameter also made silent misplacement into the airway easier, and most of the serious harm reported from nasogastric tubes since then has come from fine-bore feeding tubes.`,
        },
        {
          title: `The five jobs a tube can do`,
          content: `It helps to think of every tube in terms of the job it is being asked to do, because the job decides the type of tube, the route and the way it is managed.

1. **Decompression**: removing swallowed air and accumulated secretions from an obstructed or paralysed gut, for example in small bowel obstruction or gastric outlet obstruction.
2. **Drainage and airway protection**: keeping the stomach empty in a patient who is vomiting or has a reduced level of consciousness, for example before an emergency anaesthetic.
3. **Feeding and hydration**: delivering enteral nutrition, water and electrolytes to a patient who cannot swallow safely or enough.
4. **Medication**: giving drugs when the oral route cannot be used.
5. **Diagnosis and lavage**: sampling gastric contents (blood, bile, faeculent fluid), giving water-soluble contrast, and, rarely now, gastric lavage in poisoning.

A wide-bore tube is needed to decompress because thick secretions and food residue must pass along it. A fine-bore tube is needed for comfortable long-term feeding. Choosing a wide-bore tube to feed a stroke patient for weeks, or a fine-bore tube to decompress an obstructed stomach, is a common error.`,
        },
        {
          title: `Why safety dominates the subject`,
          content: `Most nasogastric tubes are passed blind. The operator cannot see where the tip goes and relies on anatomy, the patient's swallowing and a confirmation test. The tube can enter the trachea, coil in the pharynx or oesophagus, or very rarely perforate the oesophagus or enter the cranial cavity through a fractured skull base. Large published series of blind feeding tube insertions report that a small but important proportion end in the airway, and many of these produce no cough because the patient is sedated, elderly, neurologically impaired or has an endotracheal tube. In 2005 and again in 2011 the National Patient Safety Agency in England issued alerts on harm from misplaced nasogastric feeding tubes, and in 2016 a further alert reported that deaths and severe harm were still occurring, mostly because radiographs were misinterpreted or because unreliable checks were used. The safety rules taught in this lecture come directly from those investigations.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Route`,
      content: `Every step of a good insertion is applied anatomy. The tube must travel along the floor of the nose, turn downwards in the nasopharynx, pass behind the larynx rather than into it, and then follow the oesophagus through the diaphragm into the stomach. Knowing the landmarks and distances explains why the patient is positioned with the chin down, why the tube is aimed backwards and not upwards, and where misplacement happens.`,
      subsections: [
        {
          title: `The nasal cavity`,
          content: `Each nasal cavity is a tall, narrow passage. Its floor, formed by the palatine process of the maxilla and the horizontal plate of the palatine bone, is flat, wide and runs straight backwards, roughly parallel to the hard palate. The lateral wall carries the inferior, middle and superior turbinates (conchae), with the meatuses beneath them into which the paranasal sinuses and nasolacrimal duct drain. The roof is narrow and, centrally, is formed by the thin cribriform plate of the ethmoid bone, which separates the nose from the anterior cranial fossa.

The practical lessons are these:

- The tube must be directed **straight backwards along the floor**, parallel to the hard palate and towards the ear, not upwards towards the bridge of the nose. Aiming upwards drives the tip into the turbinates, causes pain and bleeding, and in a patient with a fractured skull base points towards the cribriform plate.
- The nasal septum is often deviated, so one side may be much wider than the other. Checking airflow through each nostril before insertion identifies the better side.
- **Little's area** (Kiesselbach's plexus) on the anterior septum is where several arteries anastomose and is the usual source of epistaxis from rough insertion.
- A tube lying for days against the openings of the sinuses and the eustachian tube can obstruct their drainage, which explains sinusitis and otitis media as complications.`,
        },
        {
          title: `The pharynx and larynx`,
          content: `At the back of the nose the tube enters the **nasopharynx** and must turn through roughly a right angle to pass downwards behind the soft palate into the **oropharynx**. This is the point at which most patients feel resistance and discomfort, and where a stiff tube may buckle and coil into the mouth.

Below the oropharynx the airway and the food passage separate. The **laryngeal inlet** lies anteriorly, guarded by the epiglottis, and the **laryngopharynx** continues posteriorly into the oesophagus at the level of the cricoid cartilage, roughly opposite the sixth cervical vertebra. The upper oesophageal sphincter (cricopharyngeus) is closed at rest and opens during swallowing.

Two actions protect the airway and open the oesophagus at the same time: **flexing the neck** (chin towards the chest), which narrows the angle into the larynx and directs the tube posteriorly, and **swallowing**, which elevates the larynx under the epiglottis and relaxes cricopharyngeus. This is why a cooperative patient is asked to sip water and swallow as the tube is advanced, and why the head is never extended during the pharyngeal stage. In the unconscious patient neither protection works, and the tube enters the larynx far more easily.

The piriform fossae lie on either side of the laryngeal inlet. A tube can lodge there, causing pain and failing to advance, and forceful pushing at this point risks perforation.`,
        },
        {
          title: `The oesophagus and stomach`,
          content: `The oesophagus is about 25 cm long in the adult, running from the cricoid to the cardia. Measured from the incisor teeth, the classic endoscopic landmarks are: the cricopharyngeus at about 15 cm, the aortic arch and left main bronchus at about 25 cm, and the oesophagogastric junction at about 40 cm. Through the nose the distances are a few centimetres longer. These figures explain why an adult nasogastric tube usually needs to be inserted 55–65 cm or more for its side holes to lie in the stomach, and why a tube inserted only to 40 cm is in the oesophagus.

The oesophagus passes through the diaphragm at about the level of the tenth thoracic vertebra, slightly to the left of the midline, and enters the stomach at the cardia. The fundus lies above and to the left, under the left hemidiaphragm, and the body and antrum sweep to the right towards the pylorus. On a chest radiograph a correctly placed tube therefore runs down the midline, crosses the diaphragm close to the midline, and curves to the left with its tip below the left hemidiaphragm.

A tube that enters the trachea instead travels down the midline to the carina and then usually into the **right main bronchus**, which is wider, shorter and more vertical than the left. This is why misplaced tubes are most often found in the right lower lobe.`,
        },
        {
          title: `Landmarks for measuring tube length`,
          content: `The traditional bedside estimate of insertion length is the **NEX measurement**: from the tip of the nose to the earlobe, then from the earlobe to the xiphisternum. Studies comparing this with radiographic position have shown that NEX often places the tip near the oesophagogastric junction, leaving some side holes in the oesophagus. Many hospitals therefore add 10 cm or so to the NEX distance in adults, or use a measurement to a point midway between the xiphisternum and the umbilicus. In children, research has favoured the **NEMU** method (nose, earlobe, then to the midpoint between xiphisternum and umbilicus) or age-related height-based formulae over NEX. Whatever method your unit uses, record the length at the nostril in centimetres, because a change in this external mark is the earliest sign that the tube has moved.`,
        },
      ],
    },
    {
      title: `Physiology of Gastrointestinal Secretions`,
      content: `A nasogastric tube drains whatever lies in the stomach: swallowed saliva, gastric juice, and, when the pylorus is open or the bowel is obstructed, refluxed bile, pancreatic juice and small bowel content. To interpret output and replace losses the house officer must know roughly how much fluid the gut secretes and what it contains.`,
      subsections: [
        {
          title: `Daily volumes`,
          content: `An adult secretes about 8–9 litres of fluid into the gut each day, nearly all of which is reabsorbed. Approximate daily volumes are shown below; individual values vary widely.

| Secretion | Approximate volume per day | Main features |
|---|---|---|
| Saliva | 1–1.5 L | Hypotonic, relatively rich in potassium |
| Gastric juice | 1.5–2.5 L | Acid (hydrochloric acid), chloride rich |
| Bile | 0.5–1 L | Alkaline, bicarbonate and bile salts |
| Pancreatic juice | 1–1.5 L | Alkaline, bicarbonate rich |
| Small intestinal juice | 1–2 L | Near isotonic, bicarbonate |

In a patient with complete obstruction, these secretions accumulate above the obstruction instead of being reabsorbed. Several litres can be sequestered within the bowel lumen and wall, which is why patients with obstruction are often far more dehydrated than their vomiting alone suggests, and why the nasogastric output after decompression can initially be large.`,
        },
        {
          title: `What gastric fluid contains`,
          content: `Gastric juice is a mixture of acid secreted by the parietal cells and a non-acid component. Typical concentrations are roughly: sodium 20–80 mmol/L, potassium 5–20 mmol/L, chloride 100–150 mmol/L and hydrogen ion up to about 90 mmol/L when secretion is brisk. The key point is that **chloride and hydrogen ion are lost in excess of sodium**, and potassium is lost directly and, much more importantly, through the kidney.

When large volumes of gastric fluid are lost (vomiting or nasogastric drainage in gastric outlet obstruction), the sequence is:

1. Loss of hydrogen ion leaves bicarbonate behind in the blood, producing a **metabolic alkalosis**.
2. Loss of chloride produces **hypochloraemia**, and chloride depletion makes it hard for the kidney to excrete the excess bicarbonate.
3. Loss of water and sodium produces hypovolaemia, which activates the renin–angiotensin–aldosterone system.
4. Aldosterone makes the distal nephron retain sodium in exchange for potassium and hydrogen ions, so **potassium is lost in the urine** and hypokalaemia worsens.
5. Once potassium is severely depleted, the kidney exchanges hydrogen ions for sodium and the urine becomes acid despite the alkalosis: **paradoxical aciduria**.

The cure is to restore volume and chloride with 0.9% sodium chloride and replace potassium. Once chloride and volume are restored, the kidney excretes the bicarbonate and the alkalosis corrects itself. This same physiology appears in infantile hypertrophic pyloric stenosis, a classic examination topic.`,
        },
        {
          title: `Interpreting the character of the aspirate`,
          content: `The appearance of nasogastric aspirate gives clinical information but never confirms position on its own.

| Appearance | Usual meaning | Action |
|---|---|---|
| Clear, colourless or cloudy white | Gastric juice, mucus or saliva | Continue; still check pH before use |
| Green or yellow | Bile refluxed into the stomach or tube beyond pylorus | Expected in ileus and obstruction |
| Dark brown, granular "coffee grounds" | Blood altered by acid | Assess for upper gastrointestinal bleeding |
| Bright red blood | Fresh bleeding, or trauma from insertion | Urgent assessment, check haemoglobin and vital signs |
| Brown, foul-smelling, faeculent | Stagnant small bowel content in distal obstruction | Suggests established obstruction; senior review |
| Undigested feed | Gastric stasis or feed intolerance | Review feeding rate and gastric emptying |
| Clear, watery fluid that is not acid | Possibly respiratory secretions | Do not use; obtain radiograph |

Respiratory secretions and swallowed saliva can look like gastric juice, and bile-stained fluid can come from a tube in the duodenum. Colour is a clue, not a test.`,
        },
        {
          title: `Gastric pH and why it is useful`,
          content: `The fasting stomach is strongly acid, with a pH usually between 1 and 4, whereas bronchial secretions, saliva, oesophageal content and small bowel fluid are much less acid, usually above pH 6, and this difference is the basis of the pH test for tube position. A pH of 5.5 or below on a properly tested aspirate is accepted in national guidance as indicating gastric placement. The test is less reliable when gastric acid is suppressed by proton pump inhibitors or H2 receptor antagonists, when continuous feeds buffer the gastric contents, in neonates who are receiving milk, and when the aspirate is mixed with blood. A high pH does not prove the tube is in the lung, but it means the tube cannot be used until position is confirmed by another method.`,
        },
      ],
    },
    {
      title: `Types, Sizes and Materials of Tube`,
      content: `Tubes differ in diameter, length, number of lumens, material and whether they carry a guidewire. The choice follows the job the tube must do and the expected duration. Diameter is expressed in French gauge (Fr, or Ch for Charrière). The French size is three times the external diameter in millimetres, so 3 Fr is about 1 mm across and a 16 Fr tube is a little over 5 mm across. The French size says nothing about the internal diameter, which depends on the wall thickness of the material.`,
      subsections: [
        {
          title: `The main tube types`,
          content: `| Tube | Lumens and design | Usual adult size | Main use |
|---|---|---|---|
| Levin (Ryle's type) | Single lumen, side holes near tip | 12–18 Fr | Drainage and intermittent aspiration |
| Salem sump | Double lumen: drainage lumen and a vent lumen (often the blue "pigtail") | 14–18 Fr | Continuous low suction for decompression |
| Fine-bore feeding tube | Single lumen, polyurethane or silicone, guidewire for insertion | 6–12 Fr | Enteral feeding and medicines over weeks |
| Weighted or nasojejunal tube | Fine bore, sometimes weighted tip, placed beyond pylorus | 8–12 Fr | Post-pyloric feeding, for example in gastroparesis or pancreatitis |
| Wide-bore orogastric lavage tube | Very wide, passed through the mouth | 36–40 Fr | Gastric emptying in selected poisoning or clot evacuation |
| Minnesota or Sengstaken–Blakemore | Gastric and oesophageal balloons with aspiration ports | Large | Temporary balloon tamponade of bleeding varices |

The "Ryle's tube" familiar in Nigerian and British wards is a single-lumen PVC tube with a weighted or radio-opaque tip, functionally similar to the Levin tube. Balloon tamponade tubes are specialised devices used only by experienced clinicians in life-threatening variceal bleeding and are not discussed further here.`,
        },
        {
          title: `Materials and duration`,
          content: `**Polyvinyl chloride (PVC)** tubes are cheap and firm enough to pass easily and to resist collapse under suction. At body temperature PVC loses plasticiser, becomes stiff and brittle after about a week, and can cause pressure ulceration of the nose, pharynx and oesophagus. PVC tubes are therefore intended for short-term use, commonly up to about 7–10 days depending on the manufacturer, and are the usual choice for decompression.

**Polyurethane** and **silicone** tubes stay soft, are far more comfortable and are licensed for weeks of use. Their softness is why they need a guidewire for insertion and why they collapse under suction. Silicone is weaker than polyurethane, so for the same outside diameter it needs a thicker wall, has a narrower lumen and collapses more readily. Neither is suitable for decompression.

The practical rule is: **PVC wide bore for drainage and decompression over days; polyurethane fine bore for feeding over weeks.** Always read the manufacturer's stated maximum duration, because a tube left beyond it becomes a pressure hazard.`,
        },
        {
          title: `The sump principle and suction`,
          content: `A single-lumen tube connected to continuous suction will suck the gastric mucosa into its side holes. This blocks the tube, stops drainage and causes mucosal injury and bleeding. Single-lumen tubes are therefore used on free drainage into a bag, with regular syringe aspiration, or with intermittent low suction.

A sump tube has a second, narrower vent lumen open to the atmosphere. Air is drawn down the vent into the stomach, so the pressure at the tip never falls far enough to pull the mucosa into the holes. The sump can therefore be used with continuous low suction, at the pressure the manufacturer specifies. The vent must be kept above the level of the stomach and must never be clamped, used for injection or connected to suction. If gastric fluid refluxes up the vent, the drainage lumen is usually blocked or the suction is inadequate; a small bolus of air down the vent and a flush of the main lumen usually clears it.`,
        },
        {
          title: `Choosing size in adults`,
          content: `For decompression of the stomach in an adult, a 16 Fr tube is the common choice, with 14 Fr for smaller patients and 18 Fr where the aspirate is thick. For feeding, 8–10 Fr fine-bore tubes are comfortable and adequate for most feeds; thicker feeds and blended diets may block them. Fine-bore tubes block easily with crushed tablets, so a slightly wider fine-bore tube may be chosen when many medicines must be given. A larger tube is not always better: it is less comfortable, causes more pressure injury and more reflux across the lower oesophageal sphincter.`,
        },
      ],
    },
    {
      title: `Indications and Use in Surgical Emergencies`,
      content: `The indication should be stated in the notes, because it decides the tube, how it is managed and when it comes out. "Postoperative routine" is not an indication. A useful habit is to write, at the time of insertion, what the tube is for and what would tell you it is no longer needed.`,
      subsections: [
        {
          title: `Indications by purpose`,
          content: `| Purpose | Typical clinical situations |
|---|---|
| Decompression | Small bowel obstruction with vomiting or distension; gastric outlet obstruction (peptic stricture, gastric or pancreatic cancer); acute gastric dilatation; severe paralytic ileus; large bowel obstruction or volvulus when the patient is vomiting or the small bowel is distended |
| Drainage and airway protection | Persistent vomiting with reduced consciousness; before induction for emergency laparotomy in the obstructed patient; ventilated patients with gastric distension |
| Feeding and hydration | Unsafe swallow after stroke or head injury; head and neck cancer or major maxillofacial surgery; severe burns and critical illness; neonatal and paediatric feeding problems; malnourished surgical patients who cannot eat enough |
| Medication | Patients who cannot swallow but have a working gut |
| Diagnosis | Suspected upper gastrointestinal bleeding (nature of aspirate); sampling for toxicology in selected cases |
| Therapy | Water-soluble contrast in adhesive small bowel obstruction; selected gastric lavage; clot evacuation before endoscopy is not routine |

In acute pancreatitis a tube is placed for persistent vomiting or ileus, not routinely; older teaching that "resting the pancreas" with nasogastric suction improves outcome was not supported by trials. When enteral feeding is needed in pancreatitis, nasogastric feeding is generally acceptable, with nasojejunal feeding reserved for those who do not tolerate it.`,
        },
        {
          title: `Bowel obstruction: drip and suck`,
          content: `In mechanical small bowel obstruction the tube relieves vomiting, reduces distension and the risk of aspiration, and allows the bowel wall to recover its blood supply as intraluminal pressure falls. With intravenous fluid resuscitation and correction of electrolytes, many adhesive obstructions resolve without operation. This is "drip and suck": intravenous drip, nasogastric suction (free drainage with regular aspiration), fluid balance charting and repeated clinical review for signs of strangulation.

The tube does not treat strangulation, closed-loop obstruction or an obstructed hernia. Its presence must never delay surgery in a patient with peritonitis, fever, tachycardia, constant pain or a tender irreducible hernia. The World Society of Emergency Surgery (Bologna) guidelines for adhesive small bowel obstruction support giving water-soluble contrast, commonly about 100 mL of diatrizoate (Gastrografin), down the tube after decompression; contrast that reaches the colon on a radiograph within about 24 hours predicts resolution without surgery, and the contrast may also shorten admission.`,
        },
        {
          title: `The evidence against routine postoperative tubes`,
          content: `For decades surgeons left a nasogastric tube after every laparotomy "to protect the anastomosis". The Cochrane review by Verma and Nelson, pooling over 30 randomised trials, found that patients managed without routine nasogastric decompression had an earlier return of bowel function and fewer pulmonary complications such as pneumonia and atelectasis, with no increase in anastomotic leak. A minority of patients without a tube develop vomiting or distension and need one inserted later, but this is outweighed by the benefit to the majority.

The ERAS Society guidelines for elective colorectal surgery therefore recommend that nasogastric tubes should not be used routinely, and that any tube placed during surgery to empty air from the stomach should be removed before the patient wakes. Similar recommendations apply to many elective upper gastrointestinal and gynaecological operations, although practice after oesophagectomy and some gastric resections still varies between units. In emergency laparotomy for obstruction or peritonitis a tube is usually appropriate preoperatively and for a period after surgery, but it should be reviewed daily and removed as soon as output falls and the patient is not vomiting.`,
        },
        {
          title: `Feeding: nasogastric or something else?`,
          content: `A nasogastric tube is the usual first route for enteral nutrition when the gut works but the patient cannot swallow safely or enough. It is meant for short and medium term use. When feeding is expected to be needed for more than about four to six weeks, a gastrostomy (endoscopic, radiological or surgical) is usually more comfortable, more secure and better tolerated. The FOOD trials in stroke suggested that early tube feeding may reduce deaths (the difference was not statistically conclusive) and that, in the first weeks after stroke, early percutaneous gastrostomy was associated with a higher risk of death or poor outcome than nasogastric feeding. The usual practice is therefore nasogastric feeding first, with a gastrostomy considered if dysphagia persists. Feeding decisions in advanced dementia and at the end of life are different: tube feeding in advanced dementia has not been shown to prolong life or prevent aspiration, and decisions should involve the family and the wider team.`,
        },
        {
          title: `Upper gastrointestinal bleeding`,
          content: `A nasogastric tube is not required routinely in upper gastrointestinal bleeding. Aspiration of fresh blood or coffee-ground material supports an upper source and suggests a higher-risk bleed, but a clear aspirate does not exclude bleeding from the duodenum, because the pylorus may be closed. Resuscitation, risk scoring (for example the Glasgow–Blatchford score) and early endoscopy are the priorities. Lavage to clear clot before endoscopy is not routinely recommended; a prokinetic such as intravenous erythromycin is used by some endoscopists instead. In variceal bleeding, balloon tamponade tubes are a temporary bridge to definitive therapy and belong to experienced hands.`,
        },
        {
          title: `Gastric outlet obstruction`,
          content: `Gastric outlet obstruction in Nigerian practice is most often due to gastric cancer or chronic peptic ulcer disease, with less frequent causes such as pancreatic head tumours. Patients present with large-volume non-bilious vomiting of stale food, weight loss and a succussion splash. A wide-bore tube empties the dilated stomach, which may contain several litres of fluid and food residue; repeated lavage with water is sometimes needed to clear debris before endoscopy or surgery. Expect, measure and correct hypochloraemic hypokalaemic metabolic alkalosis and dehydration, and plan nutrition early, often through a fine-bore tube passed beyond the obstruction endoscopically.`,
        },
        {
          title: `Poisoning`,
          content: `Gastric lavage was once routine in poisoning. The position statements of the American Academy of Clinical Toxicology and the European Association of Poisons Centres and Clinical Toxicologists state that it should not be used routinely, because there is no evidence that it improves outcome and it carries risks of aspiration, laryngospasm and oesophageal injury. It may be considered only in the rare patient with a recent, potentially life-threatening ingestion and a protected airway, after discussion with a poisons service. It is contraindicated in caustic and hydrocarbon ingestion. In Nigeria, ingestion of organophosphates and of caustic soda (used in soap making) remains common; caustic ingestion is never an indication for a blind tube.`,
        },
        {
          title: `The postoperative patient`,
          content: `After elective surgery, tubes are not routine. After emergency laparotomy the tube is reviewed daily. When a patient without a tube develops postoperative vomiting and distension, a tube is placed after examining for causes: ileus, early adhesive obstruction, anastomotic leak, intra-abdominal sepsis, electrolyte disturbance (especially hypokalaemia), opioid excess, and acute gastric dilatation. A tube that relieves the symptom must not stop the doctor asking why the gut has stopped working.`,
        },
      ],
    },
    {
      title: `Contraindications and Cautions`,
      content: `Very few contraindications are absolute; many are reasons to choose a different route, a different tube, or a more controlled method of insertion such as under direct vision with a laryngoscope, endoscopy or fluoroscopy.`,
      subsections: [
        {
          title: `Situations where blind nasal insertion is avoided`,
          content: `| Situation | Danger | Safer alternative |
|---|---|---|
| Suspected base of skull fracture or severe mid-face (Le Fort) fracture | Tube passes through cribriform plate into the cranial cavity | Orogastric tube; insertion under direct vision by an experienced operator if a nasal tube is essential |
| Recent nasal, transsphenoidal or skull base surgery | Disruption of repair, intracranial passage | Orogastric tube or surgeon's instruction |
| Caustic ingestion | Perforation of injured oesophagus, induced vomiting | No blind tube; endoscopic assessment |
| Recent oesophageal or gastric anastomosis | Disruption of anastomosis by a tube not placed by the surgeon | Only reposition or replace after discussion with the operating surgeon |
| Known oesophageal stricture, tumour or pharyngeal pouch | Impaction or perforation | Endoscopic or fluoroscopic placement |
| Complete upper airway obstruction or compromised airway | Worsening of obstruction | Secure the airway first |

Clinical signs of base of skull fracture include periorbital bruising ("raccoon eyes"), bruising over the mastoid (Battle's sign), cerebrospinal fluid rhinorrhoea or otorrhoea, and haemotympanum. In an unconscious head-injured patient in whom these signs cannot be excluded, the orogastric route is the safe default.`,
        },
        {
          title: `Cautions`,
          content: `- **Coagulopathy and thrombocytopenia**: increased risk of epistaxis; use generous lubrication, gentle technique and the smallest suitable tube, and correct the coagulopathy if the tube is not urgent.
- **Oesophageal varices**: a soft tube passed gently is often needed, for example for feeding in liver disease, and the evidence that careful placement provokes variceal bleeding is weak; but avoid repeated attempts, and wait after recent band ligation if the tube is not essential, according to the endoscopist's advice.
- **Recent upper gastrointestinal surgery**: never blindly reposition a tube placed across an anastomosis at operation.
- **Severe agitation or confusion**: the patient may pull out the tube; consider the indication carefully, use a nasal bridle where available, and avoid restraint as a substitute for good care.
- **Uncooperative children**: plan with a second person and use age-appropriate explanation.
- **Pregnancy**: not a contraindication, but late pregnancy increases reflux and aspiration risk, so position carefully.`,
        },
        {
          title: `Consent and capacity`,
          content: `Nasogastric insertion is an invasive, uncomfortable procedure. In a conscious patient with capacity, explain why the tube is needed, what it will feel like, how long it is expected to stay and the main risks (discomfort, nosebleed, misplacement, the need for a chest radiograph), and obtain verbal consent, recorded in the notes. A signal such as raising a hand to pause the procedure helps the patient feel in control. When the patient lacks capacity, for example after a stroke or head injury, the tube may be placed in their best interests, involving relatives where possible. A patient who repeatedly removes a feeding tube is sending information: reassess the indication before reinserting.`,
        },
      ],
    },
    {
      title: `Preparation and Equipment`,
      content: `Most failed or traumatic insertions follow poor preparation: the wrong tube, a patient lying flat, no suction ready, no pH strips on the ward, or a nurse summoned in the middle of the procedure to find a syringe. Gather everything before starting.`,
      subsections: [
        {
          title: `Equipment checklist`,
          content: `- The correct tube, in date, with a spare, and the guidewire if it is a fine-bore tube
- Water-soluble lubricant; lidocaine gel where available
- Topical lidocaine spray for the pharynx where local policy allows
- A glass of water and a straw, if the patient can swallow safely
- A 50 or 60 mL enteral syringe (purple or ENFit-type connectors in many systems) that cannot connect to intravenous lines
- pH indicator strips with a range that clearly distinguishes values around 5.5, not litmus paper
- A drainage bag, spigot, or suction apparatus as appropriate
- Adhesive nasal fixation dressing or tape, or a nasal bridle kit
- Gloves, apron, eye protection, a vomit bowl and tissues
- Working suction at the bedside for the unconscious or vomiting patient`,
        },
        {
          title: `Positioning the patient`,
          content: `The conscious patient sits upright, ideally at 45–90 degrees, with the head in a neutral position for the nasal stage and then flexed forwards, chin towards chest, for the pharyngeal stage. Sitting upright uses gravity, eases swallowing and reduces aspiration if the patient vomits. A pillow behind the shoulders, not the head, stops the patient from retreating backwards. The patient who cannot sit, for example after spinal injury, is positioned according to their injury with suction immediately to hand.

The unconscious patient with an unprotected airway is safest in the lateral position, with suction ready, or after the airway has been secured. In a ventilated patient the head is flexed forward and the tube may be guided under direct vision with a laryngoscope and Magill forceps.`,
        },
        {
          title: `Choosing the nostril and measuring`,
          content: `Inspect both nostrils for septal deviation, polyps or crusts, and ask the patient to sniff through each in turn with the other occluded. Use the more patent side. Ask about previous nasal surgery or fractures.

Measure the insertion length with the tube itself, following the method your unit has adopted (see the anatomy section), and note the centimetre marking at the nostril that corresponds to it. For fine-bore tubes, also check that the guidewire moves freely within the tube before insertion, and lubricate it with water if the manufacturer advises.`,
        },
      ],
    },
    {
      title: `Insertion Technique Step by Step`,
      content: `The following sequence is for a conscious, cooperative adult. The principles are the same for all patients: direct the tube backwards along the floor of the nose, use flexion and swallowing to enter the oesophagus, never force against resistance, and confirm position before use.`,
      subsections: [
        {
          title: `The standard technique`,
          content: `1. Confirm identity, indication and consent; wash hands; put on gloves and apron.
2. Position the patient upright with a vomit bowl and tissues on the lap.
3. Measure and note the insertion length.
4. Lubricate the distal 10–15 cm of the tube. Apply lidocaine gel to the nostril and, if used, lidocaine spray to the pharynx a few minutes beforehand.
5. Insert the tip into the chosen nostril and slide it **straight backwards along the floor of the nose**, parallel to the hard palate, aiming towards the ear on that side.
6. At about 10–15 cm the patient will feel the tube reach the nasopharynx and may feel resistance. A slight rotation of the tube usually helps it turn the corner downwards. Do not push hard.
7. Ask the patient to flex the neck, chin towards chest, and to take sips of water and swallow. Advance the tube a few centimetres with each swallow.
8. Watch the patient constantly. Gagging and watery eyes are common. Persistent coughing, choking, inability to speak, stridor or cyanosis mean the tube is in the larynx or trachea: withdraw it at once and allow recovery.
9. Look in the mouth with a torch if progress stops; a tube coiled in the oropharynx must be withdrawn and reinserted.
10. Advance to the measured length.
11. Secure the tube to the nose with a fixation dressing, avoiding pressure on the nostril margin.
12. Confirm position (next section) before any use. For fine-bore tubes, leave the guidewire in until position is confirmed, then remove it and never reinsert it while the tube is in the patient.
13. Record the tube type, size, nostril, external length at the nostril, method of confirmation, result and who confirmed it.`,
        },
        {
          title: `When the tube will not go down`,
          content: `- **Resistance in the nose**: withdraw slightly, re-angle more horizontally, or try the other nostril. Bleeding or severe pain means stop.
- **Coiling in the mouth**: the tube is too soft or the patient is not swallowing. Cooling a PVC tube in clean cold water stiffens it briefly; slightly wider tubes coil less; ensure firm chin flexion.
- **Repeated entry into the larynx**: increase neck flexion, ask the patient to swallow before advancing, and consider turning the head to one side, which can close the piriform fossa on that side and guide the tube to the oesophagus.
- **Severe gagging**: pause, let the patient breathe slowly through the mouth, and use topical anaesthetic. Gagging becomes much worse with each failed attempt, so make the first attempt a good one.

As a rule, after two or three unsuccessful attempts by one operator, stop and ask for someone more experienced or an alternative method, such as placement under direct vision, endoscopic or fluoroscopic guidance.`,
        },
        {
          title: `The unconscious or intubated patient`,
          content: `Without swallowing and with an absent cough reflex, the risk of tracheal entry rises sharply, and an endotracheal tube cuff does not prevent a fine tube from passing alongside into the trachea. Useful techniques include:

- Flexing the neck forward and applying gentle forward pressure on the larynx (lifting it forward) to open the oesophageal inlet.
- Direct laryngoscopy with Magill forceps to guide the tube into the oesophagus under vision, a standard anaesthetic technique.
- Placing a wide-bore tube through the mouth (orogastric) in theatre or intensive care, which is often easier.
- Using a split endotracheal tube or a lubricated introducer as a guide, according to local practice.

Because cough is absent, misplacement must be excluded by aspirate pH or radiograph before any use, and fine-bore tubes in these patients should be checked radiographically.`,
        },
        {
          title: `Securing the tube`,
          content: `Displacement is a common reason for repeated insertion and radiographs. Clean and dry the nose, then apply a purpose-made fixation dressing or tape split into a "trouser leg" shape around the tube. The tube must hang freely from the nostril without pressing on the alar rim or columella, where pressure necrosis develops quickly, especially in patients with oedema or poor perfusion.

A **nasal bridle** is a loop of soft tape passed behind the vomer and tied to the tube. It is used for patients who repeatedly pull out feeding tubes, and studies have shown it reduces accidental removal. It must be placed by trained staff, because a bridle tied too tightly causes septal ulceration. Mark the tube with the length at the nostril and check this mark at every handover.`,
        },
      ],
    },
    {
      title: `Confirming Tube Position Safely`,
      content: `This is the most important section of the lecture. **No tube may be used for anything, including water, medicines, feeds or contrast, until its tip has been confirmed to be in the stomach.** The tests that are recommended, and the tests that must never be used, come from analyses of deaths and severe harm reported to national patient safety bodies.`,
      subsections: [
        {
          title: `First line: pH of aspirate`,
          content: `1. Wait, where possible, about an hour after medicines or feeds before testing.
2. Use an enteral syringe of 50–60 mL capacity; smaller syringes generate high pressures that can collapse fine tubes.
3. Aspirate gently. If nothing comes, the techniques in the next subsection help.
4. Place the aspirate on a CE-marked pH strip designed for gastric aspirate, read at the time stated on the pack, in good light.
5. A pH between 1 and 5.5 indicates gastric placement and the tube may be used. Record the value.
6. If the pH is above 5.5, or no aspirate is obtained, do not use the tube.

Two people should ideally check the reading when there is doubt. Blue litmus paper must not be used, because it does not distinguish the critical range reliably. Patients on acid suppression may have a gastric pH above 5.5, which is why they more often need a radiograph.`,
        },
        {
          title: `When no aspirate is obtained`,
          content: `Fine-bore tubes and tubes whose holes lie in the oesophagus often yield nothing. The following measures are recommended before resorting to a radiograph:

- Turn the patient onto the left side, which moves the tip into the dependent gastric fluid.
- Inject 10–20 mL of air into the tube with an enteral syringe, which moves the tip away from the gastric wall. This is not a test of position; it only helps aspiration.
- If safe, advance or withdraw the tube by 10–20 cm according to local policy and try again.
- Wait 15–30 minutes and try again; in a patient who can swallow safely, a mouthful of water may help where policy permits.

If these fail, or the pH remains above 5.5, a chest radiograph is required. Never "flush to see if it is blocked" before position is confirmed: the first flush could go into the lung.`,
        },
        {
          title: `Second line: the chest radiograph`,
          content: `A radiograph is required when pH testing fails or is unreliable, and many units require it routinely for fine-bore tubes in patients who are unconscious, ventilated or have neurological impairment. The film must include the whole tube from neck to below the diaphragm. National guidance teaches four criteria, all of which should be met:

1. The tube follows the line of the oesophagus, in the midline, and does not follow the contour of a bronchus.
2. It clearly bisects the carina, or the bronchi, rather than diverging into one of them.
3. It crosses the diaphragm in the midline.
4. Its tip is clearly visible below the left hemidiaphragm.

A tube with its tip still above the diaphragm is in the oesophagus and must be advanced and rechecked. A tube that follows a main bronchus is in the airway and must be removed at once. Most deaths after radiographic checks followed misinterpretation, for example a film of a tube that had already moved, a film read by someone untrained, a tip hidden by other lines, or a radiograph taken for another purpose and later assumed to confirm position. The person who reads the film must be competent, must document the four criteria, and must confirm that the film is of this patient, taken after this tube was placed.`,
        },
        {
          title: `Methods that must never be used`,
          content: `| Method | Why it is unsafe |
|---|---|
| Auscultation of injected air ("whoosh test") | Air injected into a bronchus, the oesophagus or pleural space sounds identical over the epigastrium; it has been followed by many deaths |
| Placing the tube end in water and looking for bubbles | Bubbles may come from the stomach as well as the lung, and the patient can inhale water |
| Absence of coughing or respiratory distress | Sedated, elderly, neurologically impaired and intubated patients often do not cough |
| Appearance of aspirate alone | Respiratory secretions and gastric juice can look similar |
| Blue litmus paper | Does not distinguish the critical pH range |
| Inability of the patient to speak, or ability to speak | Fine tubes can pass through the vocal cords and allow speech |

Bedside ultrasound, capnography (detecting carbon dioxide from a tube in the airway) and electromagnetic tracking devices are used in some centres. Capnography can show that a tube is in the airway but cannot prove gastric placement, and these methods should be used only where local policy has validated them.`,
        },
        {
          title: `Rechecking position during use`,
          content: `A tube that was correctly placed can migrate upwards into the oesophagus or be coughed out. Check the external length mark and recheck aspirate pH:

- Before giving each feed or bolus of medicine, and at least once a day during continuous feeding (more often in many policies, for example at each change of feed bottle)
- After vomiting, retching, coughing fits or suctioning
- If the external length has changed or the fixation has come loose
- If the patient develops new cough, breathlessness, desaturation or chest pain during feeding
- After transfer from another ward or hospital

If a tube is found partly out, do not simply push it back and carry on; push it back to the original mark only if local policy permits, and then confirm position again from the beginning.`,
        },
      ],
    },
    {
      title: `Ward Management of the Patient With a Tube`,
      content: `Once the tube is in place, safe management depends on three things: a clear plan for what the tube is doing, an accurate fluid balance chart, and daily review by a doctor of whether it is still needed.`,
      subsections: [
        {
          title: `Drainage and decompression tubes`,
          content: `A decompression tube should be on free drainage into a bag hung below the level of the stomach, with aspiration every 4–6 hours or as prescribed, or on low suction if it is a sump tube. Record the volume and character of each aspirate and the bag contents on the fluid balance chart. Free drainage alone may underestimate gastric content, which is why intermittent aspiration is still used.

If output falls suddenly in a patient who remains distended, suspect a blocked or displaced tube before concluding that the obstruction is resolving. A blocked PVC tube can be flushed with 20–30 mL of water or 0.9% sodium chloride, but only once its position is known. Ice chips and frequent mouth care relieve the dry mouth of the fasting patient; sucking unlimited ice adds water and leaches more electrolytes, so it should be modest.`,
        },
        {
          title: `Replacing nasogastric losses`,
          content: `Losses from the tube are additional to the patient's maintenance needs and must be replaced. For gastric losses the usual approach is to replace volume for volume with 0.9% sodium chloride with potassium chloride added (commonly 20 mmol per litre, adjusted by serum potassium), in addition to maintenance fluid. British guidance on intravenous fluids (NICE CG174 and the earlier GIFTASUP consensus) recommends replacing losses with a fluid of similar composition and monitoring electrolytes at least daily while losses continue.

| Finding | Likely cause | Response |
|---|---|---|
| Rising urea, oliguria, tachycardia | Underestimated losses and third space sequestration | Bolus crystalloid, review fluid chart, catheterise if needed |
| Low chloride and potassium, high bicarbonate | Hypochloraemic hypokalaemic alkalosis | 0.9% sodium chloride and potassium replacement |
| Low sodium | Replacing losses with dextrose or free water | Change to 0.9% sodium chloride; check for oversized hypotonic infusions |
| Low magnesium and phosphate | Prolonged losses, refeeding | Check and replace |

Potassium must be given by infusion, never as a bolus, with concentration and rate within hospital policy, and with cardiac monitoring for higher-rate peripheral or central infusions.`,
        },
        {
          title: `Feeding through the tube`,
          content: `Enteral feeding should be planned with a dietitian where possible. Before starting:

- Confirm position (pH or radiograph) and document it.
- Assess the risk of **refeeding syndrome**. NICE guidance (CG32) classes a patient as high risk with one of: body mass index below 16 kg/m2, unintentional weight loss of more than 15% in the previous three to six months, little or no intake for more than ten days, or low potassium, phosphate or magnesium before feeding; or with two of: body mass index below 18.5 kg/m2, weight loss of more than 10% in three to six months, little or no intake for more than five days, or a history of alcohol misuse or drugs such as insulin, chemotherapy, antacids or diuretics.
- NICE advises that high-risk patients start at no more than 10 kcal/kg/day, increasing slowly to full needs over four to seven days, with thiamine and vitamin B supplementation started before feeding and continued for the first ten days, and close monitoring and replacement of potassium, phosphate and magnesium. In extreme cases (body mass index below 14 kg/m2 or negligible intake for more than 15 days) a start at 5 kcal/kg/day is suggested, with cardiac monitoring.
- Nurse the patient with the head of the bed elevated to 30–45 degrees during feeding and for at least 30 minutes afterwards.
- Flush with at least 30 mL of water before and after feeds and every 4–6 hours during continuous feeding, using an enteral syringe.

Continuous pump feeding is usual in critically ill or fragile patients; bolus feeding by gravity is common on Nigerian wards and is acceptable for stable patients if volumes are increased gradually. Home-prepared blended feeds are widely used in our setting; they are cheaper but thicker, block fine tubes, and their nutritional content and hygiene must be planned with a dietitian.`,
        },
        {
          title: `Gastric residual volume and feed intolerance`,
          content: `Many wards check the **gastric residual volume** (the volume aspirated from the tube before a feed) and stop feeds when it is "high". The evidence behind this habit is weak. Residual volume correlates poorly with aspiration, and stopping feeds for modest residuals is a common reason why patients receive far less nutrition than prescribed. The ASPEN and SCCM guidance for critically ill adults advises that residual volumes should not be used as part of routine care, and that feeds should not be stopped for a residual below 500 mL in the absence of other signs of intolerance. Units that still measure residuals usually return the aspirate to the stomach, because discarding it removes fluid and electrolytes.

Judge tolerance clinically: vomiting, abdominal distension or pain, a firm abdomen, absent flatus and large-volume or rising aspirates. When feeds are not tolerated, look for a cause (opioids, hypokalaemia, sepsis, ileus, early obstruction), reduce the rate rather than stopping completely where possible, sit the patient up, and consider a prokinetic such as metoclopramide or erythromycin once mechanical obstruction has been excluded. Persistent intolerance is the usual reason to move to a post-pyloric tube.

**Acute gastric dilatation** is the extreme form of gastric stasis. It follows abdominal surgery, trauma, diabetic ketoacidosis, eating disorders after binge eating, and immobilisation in a body cast. The patient has upper abdominal distension, effortless large-volume vomiting or regurgitation, and may become shocked; the stomach can perforate or necrose. A wide-bore tube passed promptly may drain several litres and is life-saving, with fluid and electrolyte replacement to follow.`,
        },
        {
          title: `Giving medicines safely`,
          content: `Medicines given through tubes are a common cause of blockage and of drug error. Use liquid preparations or dispersible tablets where they exist; check with a pharmacist before crushing any tablet. Never crush enteric-coated, modified-release, sublingual or cytotoxic preparations. Give each drug separately, flushing with 15–30 mL of water before, between and after each. Consider whether the drug will be absorbed from the tube's tip position: a drug absorbed in the stomach may behave differently through a jejunal tube. Some drugs, such as phenytoin, bind to feeds and need feeds paused around administration. Use only enteral syringes, so that a drug intended for the tube cannot be injected intravenously by mistake.`,
        },
        {
          title: `Daily review and removal`,
          content: `Ask every day: is the indication still present? For a decompression tube, signs that it can come out include falling output (many surgeons use under about 200–300 mL of non-bilious aspirate a day as a guide, though no threshold is absolute), a soft abdomen, passage of flatus and the absence of nausea. A **clamping trial**, where the tube is spigotted for several hours and aspirated to check residual volume and the patient's comfort, is used by some surgeons before removal.

To remove the tube: explain to the patient; stop any feed; flush the lumen with 10–20 mL of air (not water, in case the tip has migrated); remove the fixation; ask the patient to take a breath and hold it; then withdraw the tube steadily in one smooth movement, pinching or spigotting it so that its contents do not drip into the pharynx. Offer tissues and mouth care, record the removal, and observe for nausea and distension over the following hours.`,
        },
      ],
    },
    {
      title: `Complications and Their Management`,
      content: `Complications range from trivial discomfort to death. The serious ones are largely preventable, and most of the rest can be reduced by choosing the right tube, securing it well, and removing it as soon as it is no longer needed.`,
      subsections: [
        {
          title: `Overview of complications`,
          content: `| Timing | Complication | Prevention and management |
|---|---|---|
| During insertion | Epistaxis | Lubrication, correct angle, smaller tube; pressure on the soft nose, remove tube if bleeding persists |
| During insertion | Tracheal or bronchial placement | Watch for cough and distress; confirm position; remove at once if suspected |
| During insertion | Coiling in pharynx or oesophagus | Inspect mouth, radiograph; withdraw and reinsert |
| During insertion | Vomiting and aspiration | Upright position, suction ready; lateral position in obtunded patients |
| During insertion | Intracranial placement | Avoid nasal route with skull base or mid-face fracture |
| During insertion | Pharyngeal or oesophageal perforation | Never force; surgical review if pain, surgical emphysema or fever follow |
| During use | Pneumothorax from bronchial perforation by guidewired tube | Confirm position; chest drain if required |
| During use | Aspiration pneumonia | Head elevation, check position, review feed rate and gastric emptying |
| During use | Tube blockage | Regular flushing, liquid medicines; warm water push–pull; replace if fails |
| During use | Displacement | Secure fixation, bridle if repeated; recheck mark |
| Prolonged use | Pressure necrosis of nostril, columella, pharynx | Correct fixation, soft tube, regular inspection |
| Prolonged use | Sinusitis, otitis media | Remove tube if possible; treat infection |
| Prolonged use | Oesophagitis, ulceration, stricture | Fine-bore tube; consider gastrostomy for long-term feeding |
| Prolonged use | Fluid and electrolyte disturbance | Accurate charting and replacement |`,
        },
        {
          title: `Pulmonary misplacement`,
          content: `A fine-bore tube with a guidewire is stiff enough to pass through the vocal cords and soft enough to cause little cough. It can enter the bronchus, perforate the visceral pleura and produce a pneumothorax, or lie in the lung where feed or medicine causes chemical and infective pneumonitis, abscess and empyema. The patient may become breathless, desaturate, cough or develop fever soon after feeding begins.

If misplacement is suspected:

1. Stop all feeds, fluids and medicines through the tube immediately.
2. Remove the tube, unless it is a thin tube suspected of having perforated the pleura, in which case some specialists advise leaving it until a chest drain can be placed if needed; seek senior advice quickly.
3. Give oxygen, assess airway, breathing and circulation, and obtain a chest radiograph.
4. Treat pneumothorax and aspiration pneumonitis on their merits; antibiotics are given when infection is suspected rather than routinely for chemical pneumonitis.
5. Report the incident, inform the patient or family honestly, and review how the check failed.`,
        },
        {
          title: `Intracranial insertion and perforation`,
          content: `Intracranial insertion is rare but catastrophic. It occurs when a tube is pushed through a fractured cribriform plate or skull base, in patients with severe facial injury, after skull base surgery, or occasionally in neonates. It can also happen after the tube has met resistance and been pushed with force. The radiograph shows the tube curling within the skull. The tube is removed under neurosurgical guidance, and the patient is managed for meningitis and brain injury. Prevention is entirely about remembering the contraindication and choosing the oral route.

Oesophageal and pharyngeal perforation is uncommon and usually follows forceful insertion against resistance, pre-existing disease such as a pharyngeal pouch, stricture or tumour, or reinsertion of a guidewire into a tube already in place. Neck pain, chest pain, subcutaneous emphysema, fever and a pleural effusion after insertion should prompt urgent imaging with water-soluble contrast or computed tomography and surgical review.`,
        },
        {
          title: `Local and long-term complications`,
          content: `Pressure necrosis of the alar rim and columella is common in patients with long-term tubes, especially those in intensive care, with oedema or receiving vasopressors. It causes permanent deformity of the nostril that can need reconstruction, and plastic surgeons are regularly asked to see such patients. Inspect the nose at every shift, keep the tube hanging free, and relocate the fixation daily.

Sinusitis should be suspected in a patient with a long-term tube who develops unexplained fever, particularly in intensive care. Oesophagitis results from reflux across a lower oesophageal sphincter held open by the tube; it is worse with wide-bore tubes and the supine position. Oesophageal stricture is a late, rare complication of prolonged wide-bore intubation. A tube that cannot be removed because it is knotted or adherent should not be pulled with force; a radiograph shows the problem and endoscopic or specialist help is needed.`,
        },
        {
          title: `Systemic complications`,
          content: `Large unreplaced losses produce hypovolaemia, acute kidney injury and the alkalosis described earlier. Refeeding syndrome after tube feeding is started can cause hypophosphataemia, hypokalaemia, hypomagnesaemia, fluid overload, arrhythmia and death in malnourished patients. Diarrhoea during tube feeding is more often due to antibiotics, Clostridioides difficile, sorbitol-containing liquid medicines or contaminated feeds than to the feed itself, and should be investigated rather than treated simply by stopping nutrition.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles are the same in every patient, but the anatomy, the risks and the confirmation methods vary. The groups below are those a house officer will commonly meet.`,
      subsections: [
        {
          title: `Neonates and infants`,
          content: `Neonates are largely obligate nasal breathers for the first weeks of life, so a nasal tube partly obstructs their airway; orogastric tubes are therefore often preferred, especially in preterm infants and those with respiratory distress. Typical sizes are 5–8 Fr. Length is best estimated using the NEMU method or an age-related height-based formula rather than NEX, which tends to underestimate. pH testing is less reliable in babies receiving frequent milk feeds and acid suppression, and neonatal units follow specific confirmation policies.

In surgical neonates the tube has particular roles: a **Replogle tube** (a double-lumen sump) on continuous low suction keeps the upper pouch empty in oesophageal atresia, and failure to pass an orogastric tube beyond about 10 cm, with the tube coiled in the upper pouch on radiograph, is the classic diagnostic sign of that condition. Decompression is also part of the initial management of neonatal intestinal obstruction, malrotation with volvulus, gastroschisis and necrotising enterocolitis. Bile-stained vomiting or aspirate in a neonate is a surgical emergency until malrotation with volvulus has been excluded.`,
        },
        {
          title: `Children`,
          content: `Children need clear explanation pitched to their age, the help of a parent and often a play specialist or second nurse to hold them. Sizes rise with age; a rough guide is 8–10 Fr in toddlers and 10–14 Fr in older children for drainage, with fine-bore tubes for feeding. Measurement by NEMU or height-based charts is preferred. Infantile hypertrophic pyloric stenosis, common at about 2–8 weeks of age, presents with projectile non-bilious vomiting and hypochloraemic hypokalaemic metabolic alkalosis; a nasogastric tube is used to empty the stomach, and the alkalosis must be corrected with 0.9% sodium chloride with added dextrose and potassium before pyloromyotomy. Gastroenteritis is the commonest reason a child is dehydrated, and nasogastric rehydration with oral rehydration solution is an effective alternative to intravenous fluids in moderate dehydration, as recommended in WHO and national diarrhoeal disease guidance.`,
        },
        {
          title: `Older adults`,
          content: `Older patients have a weaker cough, more dysphagia, more cognitive impairment and fragile nasal skin. They are at greater risk of silent pulmonary misplacement, aspiration, pressure ulceration and delirium, and are more likely to pull out the tube. Radiographic confirmation is often needed because acid suppression is common. Discuss tube feeding decisions in frailty and advanced dementia with the patient's family and a senior clinician, focusing on comfort and the patient's previously expressed wishes as well as nutrition.`,
        },
        {
          title: `Pregnancy`,
          content: `Pregnancy is not a contraindication. Progesterone relaxes the lower oesophageal sphincter, gastric emptying slows in labour and the gravid uterus raises intragastric pressure, so aspiration risk is high, particularly in late pregnancy. Use the upright or left lateral tilted position and keep suction ready. Nasal mucosal congestion of pregnancy makes epistaxis more likely, so use generous lubrication and gentle technique. Nasogastric feeding is occasionally used in severe hyperemesis gravidarum when other measures fail. Bowel obstruction in pregnancy, most often from adhesions or volvulus, is managed with the same decompression principles and early senior obstetric and surgical review.`,
        },
        {
          title: `Trauma, burns and critical illness`,
          content: `In the injured patient, follow the primary survey: the tube is inserted after the airway is secured, by the orogastric route if a base of skull or mid-face fracture is possible, and it decompresses gastric distension that otherwise impairs ventilation and increases aspiration risk. Swallowed air in crying children after trauma can cause marked gastric dilatation, which a tube relieves. In major burns, early enteral feeding through a nasogastric tube is a cornerstone of care because of the enormous metabolic demand; facial burns make fixation difficult and a bridle or careful tie is often needed. In the critically ill, intensive care guidelines favour starting enteral nutrition early through a gastric tube and moving to post-pyloric feeding if gastric feeding is not tolerated.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence and guidance above comes from well-resourced health systems. In many Nigerian hospitals, including at times our own, the realities are different: pH strips may be out of stock, the radiography department may be closed at night or the patient unable to pay for a film, power cuts stop suction pumps and feeding pumps, the dietitian covers many wards, and tubes are sometimes reused. Safety rules still apply; they are simply harder to keep.`,
      subsections: [
        {
          title: `Keeping the confirmation rules`,
          content: `- **Stock pH strips on every ward that uses tubes**, as basic consumables. They are cheap compared with a chest radiograph and far cheaper than aspiration pneumonia.
- Where strips are unavailable and a radiograph cannot be obtained, a wide-bore drainage tube used only for drainage carries less risk than a feeding tube, because nothing is put into it. A tube used for feeding or medicines must still be confirmed.
- When a radiograph is taken, ask for the whole tube to be included and record the four criteria in the notes. Do not assume that a chest film taken for another reason confirms a tube placed later.
- The auscultation test remains widely taught and used in many hospitals in the region. Explain to colleagues and students why it is unsafe, kindly but firmly, and help write a ward protocol.`,
        },
        {
          title: `Equipment and supply problems`,
          content: `Single-use tubes should not be reused between patients; in-patient replacement of the same patient's tube with a new one is the standard. Where only PVC tubes are available for feeding, change them within the manufacturer's stated time and inspect the nose daily. When suction pumps fail during power cuts, free drainage with regular syringe aspiration is a safe alternative for decompression. Purpose-made enteral syringes may be scarce; never use a syringe that fits intravenous connections for an enteral tube if an enteral one is available, and label every line clearly to prevent wrong-route errors.`,
        },
        {
          title: `Feeding and fluid balance in practice`,
          content: `Many patients on our wards receive home-prepared feeds made by relatives, such as pap, blended beans or soups, through nasogastric tubes. These can provide good nutrition if prepared with dietetic advice, but thick blends block fine tubes and poor hygiene causes diarrhoea. Wide-bore tubes are often used for blended feeds for this reason, at the cost of comfort and pressure injury. Relatives who give bolus feeds must be taught to sit the patient up, to check the tube mark, to stop if the patient coughs or becomes breathless, and to flush after each feed.

Accurate fluid balance charts are often the weakest link. Measure aspirates in a graduated jug, record bag volumes, and add the totals before the ward round. The house officer who reviews the chart and the electrolytes daily will prevent most of the metabolic complications described in this lecture.`,
        },
        {
          title: `Training and audit`,
          content: `Supervised practice, ideally on a manikin first, followed by direct observation by a senior nurse or doctor, is the way to gain competence. Nurses insert most tubes on the wards, and joint nurse–doctor protocols covering indication, insertion, confirmation and documentation reduce variation. A simple audit, for example the proportion of feeding tubes with a documented pH or radiograph check before first use, is a feasible quality improvement project for house officers and students and frequently reveals gaps worth fixing.`,
        },
      ],
    },
    {
      title: `Putting It Together: A Safe Practice Algorithm`,
      content: `The whole process can be summarised as a sequence of questions that should become automatic.

1. **Is a tube indicated?** State the purpose: decompression, drainage, feeding, medication or diagnosis. If none applies, do not insert one.
2. **Which route and tube?** Exclude base of skull or mid-face fracture, caustic ingestion and recent upper gastrointestinal surgery. Choose wide-bore PVC for decompression, fine-bore polyurethane for feeding.
3. **Is the patient prepared?** Consent, upright position, suction ready, length measured.
4. **Has it been inserted safely?** Along the floor of the nose, chin flexed, swallowing, no force, withdraw for distress.
5. **Is the position confirmed?** pH 5.5 or less, or a radiograph meeting all four criteria, documented with the external length. Never auscultation, bubbles or appearance alone.
6. **Is it being managed?** Fixation, fluid balance, replacement of losses, electrolytes, flushes, recheck before each use.
7. **Is it still needed?** Review daily, remove when the purpose has been achieved, and plan a gastrostomy if long-term feeding is likely.

Each question that is skipped is the starting point of a known category of harm.`,
      subsections: [
        {
          title: `Documentation template`,
          content: `A good entry in the notes after insertion includes:

- Date, time and operator
- Indication and consent
- Tube type, material, size and batch or lot number where available
- Nostril used and number of attempts
- External length at the nostril in centimetres
- Method of confirmation, the pH value or the radiograph criteria, and who confirmed it
- Plan: drainage, suction or feeding regimen, and a review date for the indication`,
        },
        {
          title: `What the medical student should master`,
          content: `By the end of the first surgical posting a student should be able to explain the indications for a tube, list the contraindications, describe and ideally perform an insertion on a manikin or under supervision, state the pH threshold and the four radiograph criteria, explain why the whoosh test is dangerous, and describe how gastric losses cause hypochloraemic hypokalaemic metabolic alkalosis and how to correct it. The house officer must, in addition, be able to make the daily decision on whether a tube is needed, prescribe replacement fluids, manage complications, and teach these rules to others.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A nasogastric tube is placed for a stated purpose (decompression, drainage, feeding, medication or diagnosis), and that purpose decides the tube, its management and when it comes out.`,
    `Wide-bore PVC tubes (Levin or Ryle's, sump) are for decompression over days; fine-bore polyurethane or silicone tubes are for feeding over weeks and collapse under suction.`,
    `A single-lumen tube is used on free drainage or intermittent aspiration; continuous suction needs a sump tube with a patent, unclamped vent kept above the stomach.`,
    `Blind nasal insertion is avoided in suspected base of skull or mid-face fracture, caustic ingestion and after skull base surgery; the orogastric route is the safe default.`,
    `Insert along the floor of the nose towards the ear, then flex the chin and use swallowing to enter the oesophagus; never force, and withdraw at once for coughing, choking or cyanosis.`,
    `No tube is used for anything until gastric position is confirmed: aspirate pH of 5.5 or below, or a radiograph meeting all four criteria with the tip below the left hemidiaphragm.`,
    `Auscultation of injected air, bubbling in water, absence of cough, appearance of aspirate and litmus paper must never be used to confirm position.`,
    `Recheck the external length mark and aspirate pH before each use and after vomiting, coughing or suspected movement.`,
    `Gastric losses cause hypovolaemia and hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria; replace volume for volume with 0.9% sodium chloride plus potassium.`,
    `Routine nasogastric decompression after elective abdominal surgery delays recovery and increases chest complications; ERAS guidance advises against it.`,
    `In bowel obstruction the tube is part of resuscitation and may deliver water-soluble contrast, but must never delay surgery for strangulation or peritonitis.`,
    `If feeding is likely to be needed for more than four to six weeks, plan a gastrostomy; assess refeeding risk before starting any tube feed.`,
  ],

  examTips: [
    `When asked how to confirm tube position, give the pH threshold (5.5 or below), what to do if no aspirate is obtained, and the four radiograph criteria, and state explicitly that the whoosh test is unsafe. Examiners look for this sentence.`,
    `Pyloric stenosis and gastric outlet obstruction questions almost always test the sequence leading to hypochloraemic hypokalaemic metabolic alkalosis with paradoxical aciduria, and its correction with 0.9% sodium chloride and potassium.`,
    `In OSCE stations, verbalise consent, positioning (upright, chin down), measurement, the direction of insertion along the nasal floor, the stop signs (cough, distress, cyanosis) and documentation of the external length.`,
    `Know the contraindications as a list with reasons: base of skull fracture (cribriform plate), caustic ingestion (perforation), recent oesophageal surgery (anastomosis), and know that the orogastric route is the alternative.`,
    `Be ready to discuss the evidence on routine postoperative tubes (Cochrane review, ERAS) and to distinguish this from the clear indication in bowel obstruction.`,
    `Neonatal surgery questions use the tube as a sign: failure to pass beyond about 10 cm in oesophageal atresia, bilious aspirate suggesting malrotation with volvulus.`,
  ],

  clinicalPearls: [
    `A sudden fall in tube output in a patient who is still distended usually means the tube is blocked or displaced, not that the obstruction has resolved.`,
    `If a patient on tube feeds becomes breathless or starts coughing, stop the feed first and think about the tube second; a radiograph comes after the feed is off.`,
    `Turning the patient onto the left side and injecting 10–20 mL of air are the two simplest ways to obtain an aspirate from a reluctant tube.`,
    `A chest film confirms only the position at the moment it was taken; if the external mark has changed since, the film no longer counts.`,
    `Fluid coming back up the blue vent of a sump tube means the main lumen is blocked or the suction too weak; clear the main lumen, then push a little air down the vent.`,
    `Bile in the aspirate shows the tube is in the gut but not where; a tube in the duodenum also drains bile.`,
    `Look at the nostril of every patient with a long-term tube on every ward round; alar pressure necrosis takes days to develop and years to reconstruct.`,
    `In an unconscious head-injured patient with periorbital bruising, pass the tube through the mouth and do not argue about it.`,
  ],

  commonMistakes: [
    `Confirming position by injecting air and listening over the epigastrium, then starting feeds.`,
    `Using a fine-bore silicone feeding tube for decompression, or a wide-bore PVC tube for weeks of feeding.`,
    `Connecting a single-lumen tube to continuous suction, or clamping or flushing the vent of a sump tube.`,
    `Leaving a tube in after elective surgery "out of habit" without a daily review of whether it is still needed.`,
    `Charting nasogastric output without replacing it, or replacing gastric losses with 5% dextrose, leading to hyponatraemia, dehydration and alkalosis.`,
    `Accepting a radiograph that does not show the tip, or one taken before the tube was last moved or for another purpose.`,
    `Reinserting the guidewire into a fine-bore tube already in the patient to unblock or reposition it.`,
    `Pushing a displaced tube back in and using it without repeating the confirmation check.`,
    `Pushing on against resistance after several failed attempts instead of stopping and asking for help.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `National Patient Safety Agency. Reducing the harm caused by misplaced nasogastric feeding tubes in adults, children and infants. Patient Safety Alert NPSA/2011/PSA002. London: NPSA; 2011.`,
    `NHS Improvement. Nasogastric tube misplacement: continuing risk of death and severe harm. Patient Safety Alert NHS/PSA/RE/2016/006. London: NHS Improvement; 2016.`,
    `Verma R, Nelson RL. Prophylactic nasogastric decompression after abdominal surgery. Cochrane Database of Systematic Reviews. 2007;(3):CD004929.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World Journal of Surgery. 2019;43(3):659–695.`,
    `Boullata JI, Carrera AL, Harvey L, et al. ASPEN Safe Practices for Enteral Nutrition Therapy. Journal of Parenteral and Enteral Nutrition. 2017;41(1):15–103.`,
    `ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World Journal of Emergency Surgery. 2018;13:24.`,
    `Sparks DA, Chase DM, Coughlin LM, Perry E. Pulmonary complications of 9931 narrow-bore nasoenteric tubes during blind placement: a critical review. Journal of Parenteral and Enteral Nutrition. 2011;35(5):625–629.`,
    `Metheny NA. Preventing respiratory complications of tube feedings: evidence-based practice. American Journal of Critical Care. 2006;15(4):360–369.`,
    `Benson BE, Hoppu K, Troutman WG, et al. Position paper update: gastric lavage for gastrointestinal decontamination. Clinical Toxicology. 2013;51(3):140–146.`,
    `Dennis MS, Lewis SC, Warlow C; FOOD Trial Collaboration. Effect of timing and method of enteral tube feeding for dysphagic stroke patients (FOOD): a multicentre randomised controlled trial. Lancet. 2005;365(9461):764–772.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital. Clinical guideline CG174. London: NICE; 2013 (updated 2017).`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 58-year-old woman with a dense left hemiplegic stroke has an unsafe swallow. A fine-bore nasogastric feeding tube is inserted with its guidewire. She did not cough during insertion. No aspirate can be obtained after several attempts. What is the most appropriate next step?`,
      options: [
        `Inject 50 mL of air and auscultate the epigastrium for a rush of air`,
        `Start feeds at a low rate and observe for coughing or desaturation`,
        `Turn her onto her left side, inject 10–20 mL of air and try aspirating again`,
        `Remove the guidewire and flush the tube with 30 mL of water to clear it`,
        `Place the tube end in a cup of water and watch for bubbling with breathing`,
      ],
      correctAnswer: 2,
      explanation: `When no aspirate is obtained, guidance advises turning the patient onto the left side and injecting a small volume of air to move the tip away from the gastric wall, then trying again before resorting to a radiograph. Auscultation and the bubbling test are unreliable and have been followed by deaths. Starting feeds or flushing water before position is confirmed risks putting fluid into the lung. Absence of coughing is meaningless after a stroke, so it gives no reassurance.`,
    },
    {
      id: `q2`,
      question: `A 34-year-old motorcyclist is brought in unconscious after a road crash. He has bilateral periorbital bruising and clear fluid dripping from his nose. He is intubated in the emergency department and his abdomen is distended. Which method of gastric decompression is most appropriate?`,
      options: [
        `Orogastric tube passed through the mouth`,
        `Wide-bore nasogastric tube passed through the right nostril`,
        `Fine-bore nasogastric tube with guidewire`,
        `Nasogastric tube passed after chilling to stiffen it`,
        `Nasojejunal tube placed blindly through either nostril`,
      ],
      correctAnswer: 0,
      explanation: `Periorbital bruising and cerebrospinal fluid rhinorrhoea indicate a base of skull fracture. A tube passed through the nose may enter the cranial cavity through the fractured cribriform plate, so the orogastric route is used. Every nasal option, whatever the tube size, stiffness or tip position, carries the same intracranial risk. A stiffened tube would make penetration more, not less, likely. Decompression itself is appropriate because gastric distension impairs ventilation and increases aspiration risk.`,
    },
    {
      id: `q3`,
      question: `A 70-year-old man has had a wide-bore nasogastric tube on drainage for five days for malignant gastric outlet obstruction. He has received 1 litre of 5% dextrose daily. He is lethargic. Serum sodium 128 mmol/L, potassium 2.6 mmol/L, chloride 82 mmol/L, bicarbonate 38 mmol/L, urea raised. Which statement best describes the urine you would expect?`,
      options: [
        `His urine will be alkaline because the kidney is excreting excess bicarbonate`,
        `His urine will contain large amounts of chloride from renal chloride wasting`,
        `His urine will be dilute because the kidney is excreting free water to correct the hyponatraemia`,
        `His urine will be acid because aldosterone and potassium depletion drive hydrogen ion excretion`,
        `His urine will be normal because gastric losses do not affect renal handling of acid`,
      ],
      correctAnswer: 3,
      explanation: `Prolonged gastric losses cause volume and chloride depletion. Aldosterone drives distal sodium retention in exchange for potassium and hydrogen ions, and once potassium is severely depleted, hydrogen ions are excreted instead, producing paradoxical aciduria despite systemic alkalosis. Urine chloride is typically very low, not high, in chloride depletion, and hypovolaemia drives antidiuretic hormone release, so the urine is concentrated rather than dilute. Bicarbonate cannot be excreted effectively until chloride and volume are restored, so the urine is not alkaline. Correction requires 0.9% sodium chloride and potassium replacement.`,
    },
    {
      id: `q4`,
      question: `A 45-year-old man with adhesive small bowel obstruction is managed conservatively. His sump nasogastric tube is on continuous low suction. The nurse reports that gastric fluid is coming back up the blue vent lumen. What is the most appropriate action?`,
      options: [
        `Clamp the vent lumen so that fluid cannot escape`,
        `Flush the main drainage lumen and inject a small bolus of air down the vent`,
        `Connect the vent lumen to the suction to drain the excess fluid`,
        `Increase the suction pressure to the maximum available`,
        `Replace the sump tube with a single-lumen tube on continuous suction`,
      ],
      correctAnswer: 1,
      explanation: `Reflux of fluid up the vent usually means the main drainage lumen is blocked or suction is inadequate. Clearing the main lumen and pushing air down the vent restores the sump effect. Clamping the vent or connecting it to suction defeats the purpose of the sump and allows the mucosa to be sucked into the side holes. High suction injures the mucosa. A single-lumen tube must not be placed on continuous suction for the same reason.`,
    },
    {
      id: `q5`,
      question: `A 62-year-old woman has a fine-bore feeding tube inserted after head and neck surgery. She takes omeprazole and her aspirate has a pH of 7, so a chest radiograph is taken. Which radiographic finding is required to confirm that the tube can be used?`,
      options: [
        `The tube is visible in the neck and upper chest, in the midline`,
        `The tube follows the right main bronchus and its tip lies in the right lower zone`,
        `The tube crosses the diaphragm and its tip lies to the right of the spine`,
        `The tube tip lies at the level of the carina in the midline`,
        `The tube follows the oesophagus, bisects the carina, crosses the diaphragm in the midline and the tip is below the left hemidiaphragm`,
      ],
      correctAnswer: 4,
      explanation: `National guidance requires all four criteria: the tube follows the oesophagus, bisects the carina or bronchi, crosses the diaphragm in the midline, and its tip is clearly below the left hemidiaphragm. A tube following a bronchus is in the airway. A tube with its tip at the carina is still in the oesophagus. A tip to the right of the spine after crossing could be in the duodenum or misplaced and does not meet criteria. Seeing only the upper part of the tube is insufficient.`,
    },
    {
      id: `q6`,
      question: `A 50-year-old man undergoes elective right hemicolectomy within an enhanced recovery programme. A nasogastric tube was passed after induction to deflate the stomach. What is the most appropriate plan for the tube?`,
      options: [
        `Leave it on free drainage until he passes flatus`,
        `Remove it before he wakes from anaesthesia`,
        `Leave it for 48 hours to protect the anastomosis`,
        `Convert it to a feeding tube for early enteral nutrition`,
        `Keep it on continuous suction until bowel sounds return`,
      ],
      correctAnswer: 1,
      explanation: `ERAS Society guidelines advise that nasogastric tubes should not be used routinely after elective colorectal surgery and that any tube placed to empty the stomach during surgery should be removed before reversal of anaesthesia. The Cochrane review found that avoiding routine decompression gave earlier return of bowel function and fewer pulmonary complications without increasing anastomotic leak. Keeping the tube until flatus or bowel sounds, or for 48 hours, applies outdated practice. A decompression tube is not a suitable feeding tube.`,
    },
    {
      id: `q7`,
      question: `A house officer is inserting a nasogastric tube in a conscious 40-year-old man. At 25 cm the patient starts coughing violently, cannot speak and his lips become blue. What should the house officer do?`,
      options: [
        `Advance the tube quickly past the obstruction to reach the stomach`,
        `Pause, then continue advancing while the patient swallows water`,
        `Inject air to check whether the tube has entered the stomach`,
        `Withdraw the tube immediately and allow the patient to recover`,
        `Leave the tube and request an urgent chest radiograph before moving it`,
      ],
      correctAnswer: 3,
      explanation: `Violent coughing, inability to speak and cyanosis indicate that the tube is in the larynx or trachea. It must be withdrawn immediately so the patient can breathe. Advancing further would push it into a bronchus. Swallowing water with a tube in the airway risks aspiration. Injecting air is not a valid test and could cause harm. Leaving a tube in the airway while awaiting a radiograph prolongs hypoxia unnecessarily when the clinical signs are already clear.`,
    },
    {
      id: `q8`,
      question: `A 3-week-old boy presents with projectile non-bilious vomiting after every feed. He is dehydrated. Bloods show chloride 84 mmol/L, potassium 2.9 mmol/L and bicarbonate 34 mmol/L. A nasogastric tube is passed. What is the most appropriate next step?`,
      options: [
        `Correct fluid and electrolytes with 0.9% sodium chloride with dextrose and potassium before pyloromyotomy`,
        `Proceed to pyloromyotomy tonight to relieve the obstruction quickly`,
        `Give intravenous sodium bicarbonate to correct the acid–base disturbance`,
        `Restart breast feeds through the nasogastric tube to correct dehydration`,
        `Give 5% dextrose alone as maintenance until surgery`,
      ],
      correctAnswer: 0,
      explanation: `Infantile hypertrophic pyloric stenosis causes hypochloraemic hypokalaemic metabolic alkalosis. Pyloromyotomy is not an emergency operation; anaesthesia with uncorrected alkalosis risks postoperative apnoea, so electrolytes are corrected first with 0.9% sodium chloride containing dextrose and potassium. Bicarbonate would worsen the alkalosis. Feeding into an obstructed stomach causes more vomiting. Dextrose alone provides no chloride or sodium and would not correct the alkalosis, and may cause hyponatraemia.`,
    },
    {
      id: `q9`,
      question: `A 68-year-old man had a nasogastric tube correctly confirmed in the stomach by radiograph yesterday. This morning the nurse finds the external mark at the nostril is 12 cm shorter than documented, after a coughing fit. What should be done?`,
      options: [
        `Use the tube because yesterday's radiograph confirmed its position`,
        `Push it back 12 cm and resume feeds without further checks`,
        `Inject air and auscultate over the epigastrium before restarting`,
        `Flush with water to see if it is still patent, then resume feeding`,
        `Withhold use, and repeat confirmation by aspirate pH or radiograph`,
      ],
      correctAnswer: 4,
      explanation: `A change in the external length shows the tube has moved, and yesterday's radiograph no longer describes its position. The tube must not be used until position has been reconfirmed, by aspirate pH of 5.5 or below or by a new radiograph. Pushing it back blindly and resuming feeds risks oesophageal or airway placement. Auscultation is unsafe. Flushing water through a tube that may now lie in the oesophagus or airway risks aspiration.`,
    },
    {
      id: `q10`,
      question: `A 55-year-old woman with adhesive small bowel obstruction has had nasogastric decompression and intravenous fluids for 24 hours. She is stable with no peritonism. The consultant wants to test whether surgery will be needed. Which intervention through the tube is supported by guidelines?`,
      options: [
        `Barium sulphate suspension followed by an abdominal radiograph`,
        `Oral rehydration solution 500 mL to stimulate peristalsis`,
        `Water-soluble contrast such as diatrizoate, with a radiograph looking for contrast in the colon`,
        `Liquid paraffin 30 mL to lubricate the adhesions`,
        `Metoclopramide via the tube to promote gastric emptying`,
      ],
      correctAnswer: 2,
      explanation: `The WSES Bologna guidelines support giving water-soluble contrast, commonly about 100 mL of diatrizoate, via the nasogastric tube; contrast reaching the colon within about 24 hours predicts non-operative resolution and may shorten admission. Barium can inspissate above an obstruction and is dangerous if perforation occurs. Oral rehydration solution and liquid paraffin have no diagnostic value. Prokinetics like metoclopramide are avoided in mechanical obstruction and give no information about the need for surgery.`,
    },
    {
      id: `q11`,
      question: `A 72-year-old man with oesophageal cancer is to receive enteral feeding for an expected six months while he undergoes palliative treatment. The tumour is not obstructing completely. What is the most appropriate route?`,
      options: [
        `A wide-bore PVC nasogastric tube changed weekly`,
        `A fine-bore nasogastric tube replaced as needed for six months`,
        `Peripheral parenteral nutrition through a cannula`,
        `A gastrostomy placed endoscopically, radiologically or surgically`,
        `An orogastric tube secured with tape to the cheek`,
      ],
      correctAnswer: 3,
      explanation: `When enteral feeding is likely to be needed for more than about four to six weeks, a gastrostomy is preferred because it is more comfortable, more secure and avoids nasal, pharyngeal and oesophageal complications of prolonged nasal tubes. Placement route depends on the tumour and local expertise. Wide-bore PVC tubes are uncomfortable and cause pressure injury. Even fine-bore tubes are poorly suited for six months. Parenteral nutrition is not indicated with a usable gut, and orogastric tubes are poorly tolerated awake.`,
    },
    {
      id: `q12`,
      question: `A 25-year-old woman is admitted after swallowing caustic soda solution two hours ago. She is drooling and has oral burns but a patent airway. A junior colleague proposes passing a nasogastric tube to wash out the stomach. What is the best response?`,
      options: [
        `Pass a wide-bore orogastric tube for lavage with water`,
        `Pass a fine-bore nasogastric tube to instil milk to neutralise the alkali`,
        `Pass a nasogastric tube to aspirate gastric contents only`,
        `Give an emetic to remove the remaining alkali`,
        `Avoid any blind tube and arrange early endoscopic assessment`,
      ],
      correctAnswer: 4,
      explanation: `Caustic ingestion is a contraindication to blind nasogastric or orogastric intubation and to lavage, because the injured oesophagus may perforate and induced vomiting re-exposes it to the caustic. Assessment of the injury is by early endoscopy by an experienced operator, with airway protection as needed. Neutralising agents and emetics are not recommended. Even simple aspiration through a blind tube carries perforation risk without benefit. Caustic soda ingestion is common in Nigeria because of its use in soap making.`,
    },
    {
      id: `q13`,
      question: `A newborn baby is frothing at the mouth and chokes with the first feed. An orogastric tube cannot be advanced beyond 10 cm. A radiograph shows the tube coiled in the upper chest and gas in the stomach. What is the most appropriate immediate management?`,
      options: [
        `Keep pushing the tube gently until it reaches the stomach`,
        `Start nasogastric feeds through a fine-bore tube`,
        `Place a double-lumen Replogle tube in the upper pouch on continuous low suction`,
        `Remove the tube and resume breast feeding in an upright position`,
        `Pass a wide-bore lavage tube under laryngoscopy`,
      ],
      correctAnswer: 2,
      explanation: `This is oesophageal atresia with a distal tracheo-oesophageal fistula, shown by the coiled tube and gas in the stomach. The upper pouch fills with saliva that the baby aspirates, so a double-lumen Replogle sump tube on continuous low suction keeps it empty while the baby is prepared for surgery. Pushing harder risks perforating the pouch. Any feeding, by tube or breast, will be aspirated. A wide-bore tube cannot pass the atresia and would cause injury.`,
    },
    {
      id: `q14`,
      question: `A 48-year-old man is two days after an emergency laparotomy for perforated duodenal ulcer. His nasogastric output has fallen from 900 mL to 150 mL in 24 hours of non-bilious fluid. He is passing flatus, his abdomen is soft and he is not nauseated. What is the most appropriate action?`,
      options: [
        `Remove the nasogastric tube and allow sips of fluid, increasing as tolerated`,
        `Leave the tube until he has opened his bowels`,
        `Increase the tube to continuous suction to confirm the stomach is empty`,
        `Request an abdominal radiograph before considering removal`,
        `Replace the tube with a fine-bore tube to start feeding`,
      ],
      correctAnswer: 0,
      explanation: `Falling low-volume output, flatus, a soft abdomen and absence of nausea indicate that gastric function has returned, and the tube can be removed with gradual reintroduction of oral intake. Waiting for a bowel action prolongs discomfort and chest complication risk without benefit. A radiograph adds nothing when the clinical picture is clear. Continuous suction is unnecessary and, on a single-lumen tube, injures the mucosa. He is expected to eat soon, so a feeding tube is not needed.`,
    },
    {
      id: `q15`,
      question: `A 60-year-old woman with a nasogastric tube for gastric outlet obstruction has been on free drainage. Over 6 hours the output drops from 300 mL per hour to almost nothing, but she now has upper abdominal distension and nausea. What is the most likely explanation?`,
      options: [
        `The gastric outlet obstruction has resolved spontaneously`,
        `The tube is blocked or has been displaced`,
        `She has developed paralytic ileus of the small bowel`,
        `She has developed acute pancreatitis`,
        `The drainage bag has been hung too low`,
      ],
      correctAnswer: 1,
      explanation: `A sudden fall in output in a patient who is becoming more distended and nauseated strongly suggests the tube is blocked by debris or has migrated, not that the obstruction has resolved. If the obstruction had cleared, distension and nausea would improve rather than worsen. Small bowel ileus does not explain a stomach filling above a fixed obstruction. A bag hung below the stomach assists drainage. Check the external mark, confirm position and flush or replace the tube.`,
    },
    {
      id: `q16`,
      question: `A 77-year-old man receiving continuous nasogastric feeds on a medical ward becomes breathless, coughs and desaturates to 86% on air two hours after a new fine-bore tube was inserted. What is the first action?`,
      options: [
        `Request a chest radiograph and continue the feed until it is reported`,
        `Increase the head of bed elevation and continue feeding at half rate`,
        `Give nebulised salbutamol and review in an hour`,
        `Aspirate the tube and check the pH before deciding`,
        `Stop the feed immediately and give oxygen, then assess the tube position`,
      ],
      correctAnswer: 4,
      explanation: `New respiratory distress during feeding through a recently placed tube suggests pulmonary misplacement or aspiration. The feed must be stopped immediately and oxygen given; the patient is then assessed and the tube position investigated with a radiograph, removing a misplaced tube. Continuing the feed while waiting, even at a lower rate, adds more feed to the lung. Testing pH before stopping wastes time. Salbutamol treats bronchospasm but ignores the probable cause.`,
    },
    {
      id: `q17`,
      question: `A 35-year-old woman with severe malnutrition after months of dysphagia from a benign oesophageal stricture has a fine-bore tube passed endoscopically. Her BMI is 15 kg/m2 and phosphate is low normal. How should feeding begin?`,
      options: [
        `Start at no more than 10 kcal/kg/day with thiamine, increasing slowly while monitoring phosphate, potassium and magnesium`,
        `Start at full calculated requirements to reverse malnutrition quickly`,
        `Start parenteral nutrition instead because enteral feeds cause refeeding syndrome`,
        `Delay feeding until phosphate is above the upper limit of normal`,
        `Give oral rehydration solution only for the first week`,
      ],
      correctAnswer: 0,
      explanation: `She is at high risk of refeeding syndrome. NICE guidance advises starting at no more than 10 kcal/kg/day, increasing slowly over four to seven days, with thiamine and B vitamins and close monitoring and replacement of phosphate, potassium and magnesium. Full feeding at once risks hypophosphataemia, arrhythmia and death. Refeeding syndrome occurs with parenteral as well as enteral nutrition. Delaying feeding worsens malnutrition, and rehydration solution alone provides no meaningful nutrition.`,
    },
    {
      id: `q18`,
      question: `A 42-year-old farmer is brought in 30 minutes after a suspected large ingestion of an organophosphate pesticide. He is drowsy with a protected airway after intubation. A colleague suggests routine gastric lavage. What does current toxicology guidance say?`,
      options: [
        `Lavage is mandatory in all organophosphate ingestions within 6 hours`,
        `Lavage should not be used routinely; consider it only rarely, for recent life-threatening ingestion with a protected airway, after expert advice`,
        `Lavage is contraindicated in all poisonings because it never helps`,
        `Lavage should be performed through a fine-bore nasogastric tube`,
        `Lavage should replace atropine and pralidoxime as first-line treatment`,
      ],
      correctAnswer: 1,
      explanation: `The AACT and EAPCCT position statements say gastric lavage should not be used routinely because no evidence shows improved outcome and it carries real risks. It may be considered only rarely, for a recent, potentially life-threatening ingestion in a patient with a protected airway, ideally after poisons service advice. It is not mandatory, and an absolute ban overstates the evidence. Fine-bore tubes cannot lavage. Antidotes such as atropine remain the priority in organophosphate poisoning.`,
    },
    {
      id: `q19`,
      question: `A 66-year-old man on a surgical ward has had a 16 Fr PVC nasogastric tube for feeding for three weeks after a pharyngeal operation. He complains of a painful nostril. What finding should the house officer specifically look for?`,
      options: [
        `Septal perforation from the guidewire`,
        `Nasal polyps caused by the tube`,
        `Cerebrospinal fluid leak from the cribriform plate`,
        `Pressure necrosis of the alar rim or columella`,
        `Allergic rhinitis to PVC`,
      ],
      correctAnswer: 3,
      explanation: `A wide-bore PVC tube left for weeks stiffens and presses on the alar rim and columella, causing pressure necrosis that can deform the nostril permanently. This is why fine-bore polyurethane tubes are used for long-term feeding and why the nose should be inspected and the fixation moved daily. A PVC tube has no guidewire. Polyps and cerebrospinal fluid leaks are not caused by tubes in this way, and allergy to PVC is not a usual explanation for localised pain.`,
    },
    {
      id: `q20`,
      question: `A 39-year-old man on ventilation in intensive care needs a nasogastric tube. Two blind attempts have coiled in the mouth. What is the most appropriate next technique?`,
      options: [
        `Keep trying blindly with a smaller, softer tube`,
        `Deflate the endotracheal tube cuff to allow the tube to pass`,
        `Extend the neck fully to straighten the pharynx`,
        `Insert the tube under direct laryngoscopy using Magill forceps`,
        `Abandon enteral access and start parenteral nutrition`,
      ],
      correctAnswer: 3,
      explanation: `In unconscious or intubated patients, direct laryngoscopy allows the tube to be guided into the oesophagus with Magill forceps under vision, a standard and safe technique after failed blind attempts. Repeated blind attempts with softer tubes cause trauma and coil more easily. Deflating the cuff increases aspiration risk and does not help. Neck extension opens the larynx rather than the oesophagus. Parenteral nutrition is not justified when an enteral route can be achieved.`,
    },
    {
      id: `q21`,
      question: `A 52-year-old man presents with haematemesis. He is tachycardic and hypotensive. A nasogastric tube passed in the emergency department drains clear fluid without bile. Which interpretation is correct?`,
      options: [
        `A clear aspirate does not exclude upper gastrointestinal bleeding, so resuscitation and early endoscopy proceed`,
        `A clear aspirate excludes an upper source, so colonoscopy should be arranged first`,
        `The tube should be used for repeated iced saline lavage to stop the bleeding`,
        `The clear aspirate means bleeding has stopped and endoscopy can be deferred for a week`,
        `The tube must be removed because it is likely in the trachea`,
      ],
      correctAnswer: 0,
      explanation: `A clear aspirate does not exclude upper gastrointestinal bleeding because a duodenal source may not reflux through a closed pylorus, and bleeding may be intermittent. His haematemesis and shock demand resuscitation, risk scoring and early endoscopy. Nasogastric tubes are not routinely required in this setting. Iced saline lavage has no proven benefit. Deferring endoscopy in a shocked patient is dangerous. A clear aspirate does not indicate tracheal placement, which is judged by pH or radiograph.`,
    },
    {
      id: `q22`,
      question: `A 30-week pregnant woman has adhesive small bowel obstruction from a previous appendicectomy. She is vomiting repeatedly. Regarding nasogastric decompression, which statement is most appropriate?`,
      options: [
        `It is contraindicated in pregnancy because of fetal risk`,
        `It should be delayed until after delivery`,
        `It is appropriate, with upright or left lateral tilt positioning and suction ready because of high aspiration risk`,
        `It should be done only under general anaesthesia`,
        `It must be performed with a fine-bore silicone tube to reduce discomfort`,
      ],
      correctAnswer: 2,
      explanation: `Pregnancy is not a contraindication to nasogastric decompression, and the principles of managing obstruction are the same. Aspiration risk is high because of sphincter relaxation and raised intragastric pressure, so she is positioned upright or with left lateral tilt with suction ready. Delaying treatment endangers mother and fetus. General anaesthesia is not needed for insertion. A fine-bore silicone tube collapses under suction and is unsuitable for decompression; a wide-bore tube is needed.`,
    },
    {
      id: `q23`,
      question: `A nurse on a busy Nigerian surgical ward reports that the pH strips have run out. A patient with dysphagia after stroke needs his first feed through a newly placed fine-bore tube, and the radiology department can take a film in the morning. What is the safest decision?`,
      options: [
        `Confirm by auscultation tonight and start feeds`,
        `Use blue litmus paper from the laboratory instead`,
        `Start feeds slowly and observe for coughing`,
        `Give water first to test the tube, then start feeds if he does not cough`,
        `Withhold use until position is confirmed by radiograph or proper pH strips, giving fluids by another route meanwhile`,
      ],
      correctAnswer: 4,
      explanation: `No tube may be used until position is confirmed. Without suitable pH strips, the patient should not be fed through the tube until a radiograph confirms position, with fluids given intravenously or subcutaneously overnight. Auscultation and the absence of coughing are unreliable, especially after stroke. Blue litmus paper does not distinguish the critical pH range and national guidance prohibits it. Testing with water still puts fluid into a tube whose tip may be in the lung.`,
    },
    {
      id: `q24`,
      question: `A 58-year-old woman with a fine-bore feeding tube has a blocked tube. A colleague proposes reinserting the guidewire to clear it. What is the most appropriate response?`,
      options: [
        `Reinsert the guidewire gently, as it is the most effective method`,
        `Try a warm water push–pull flush with a 50 mL enteral syringe, and replace the tube if it remains blocked`,
        `Use a 2 mL syringe to generate high pressure and force the blockage through`,
        `Inject a carbonated drink and leave for a few hours`,
        `Cut the end of the tube to shorten it and try again`,
      ],
      correctAnswer: 1,
      explanation: `A guidewire must never be reinserted into a tube that is in the patient, because it can exit through a side hole and perforate the oesophagus or stomach. Gentle push–pull flushing with warm water using a large enteral syringe is the first step; if that fails, the tube is replaced. Small syringes generate very high pressures that can rupture fine tubes. Carbonated and acidic drinks may worsen protein precipitation. Cutting the tube does not clear the lumen and risks losing the tube.`,
    },
    {
      id: `q25`,
      question: `A medical student asks why the tube is directed backwards along the nasal floor towards the ear rather than upwards. Which anatomical explanation is most accurate?`,
      options: [
        `Directing it upwards reaches the nasopharynx more directly`,
        `The inferior turbinate lies on the floor and must be avoided by aiming upwards`,
        `The floor of the nose runs straight back parallel to the palate, while upward direction meets the turbinates and the thin cribriform plate`,
        `The eustachian tube opening guides the tube into the oesophagus`,
        `The superior meatus is the widest part of the nasal cavity`,
      ],
      correctAnswer: 2,
      explanation: `The nasal floor is flat, wide and runs straight backwards, parallel to the hard palate, to the nasopharynx. Aiming upwards drives the tip into the turbinates on the lateral wall, causing pain and bleeding, and towards the thin cribriform plate in the roof, which is especially dangerous after skull base fracture. The inferior turbinate is on the lateral wall, not the floor. The eustachian tube opening does not guide tubes, and the superior meatus is narrow.`,
    },
  ],
};

export default article;
