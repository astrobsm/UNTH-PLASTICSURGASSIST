import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Nutritional Support in Surgery: Enteral and Parenteral Nutrition',

  overview: `Every surgeon operates on the nutritional state of the patient as much as on the diseased organ. Anastomoses leak, wounds dehisce, chest infections develop and patients stay on the ward for weeks not because the operation was technically poor but because the tissues had no substrate with which to heal. On our wards the typical victims are familiar: the man with a gastric outlet obstruction from peptic stricture or antral carcinoma who has vomited for two months, the woman with an enterocutaneous fistula after a laparotomy for typhoid perforation, the child with extensive burns, the elderly patient with an oesophageal cancer who can no longer swallow his own saliva. Each of these patients can be rescued or lost by decisions about feeding that are made by the junior doctor on the ward round.

The central idea of this lecture is simple and has been taught for decades: **if the gut works, use it**. Enteral nutrition (EN) is cheaper, safer and more physiological than parenteral nutrition (PN), and in most surgical patients it is possible far earlier than tradition allowed. Parenteral nutrition remains a life-saving therapy, but it is a drug with serious complications, and it should be given to the right patient, through the right line, with the right monitoring, and for as short a time as possible. Surrounding both is the danger that kills well-meaning doctors' patients every year: the refeeding syndrome.

This lecture covers the definitions and burden of malnutrition in surgical patients; the physiology of starvation and of the metabolic response to injury; screening and assessment of nutritional status, including the GLIM criteria; estimation of energy, protein, fluid and micronutrient requirements; the decision between oral, enteral and parenteral routes; enteral access devices and their insertion; enteral formulas, delivery and monitoring; complications of enteral feeding; parenteral nutrition, its indications, venous access, composition, prescribing and monitoring; the metabolic, infective and hepatic complications of PN; the refeeding syndrome; perioperative nutrition within enhanced recovery programmes and immunonutrition; nutrition in specific surgical conditions such as fistulas, short bowel syndrome, pancreatitis, burns and trauma; children, the elderly and pregnant women; and practical nutrition support in a resource-limited hospital. The metabolic response to trauma, fluid and electrolyte therapy and the management of intestinal fistulas are covered in more detail in other library articles; here they are discussed only as far as they shape feeding decisions.`,

  learningObjectives: [
    `Define malnutrition, nutritional risk, enteral nutrition, parenteral nutrition and intestinal failure, and describe the burden and consequences of malnutrition in surgical patients.`,
    `Contrast the physiology of simple starvation with the catabolic response to surgery, trauma and sepsis, and explain why stressed patients lose lean tissue rapidly.`,
    `Screen and assess a surgical patient for malnutrition using MUST, NRS-2002, Subjective Global Assessment and the GLIM criteria, and interpret anthropometric and laboratory markers correctly.`,
    `Estimate energy, protein, fluid, electrolyte and micronutrient requirements for adult and paediatric surgical patients, and recognise the dangers of overfeeding.`,
    `Choose the appropriate route and device for nutrition support using a stepwise algorithm, and describe the insertion, confirmation and care of nasogastric, nasojejunal, gastrostomy and jejunostomy tubes.`,
    `Prescribe and monitor parenteral nutrition safely, including venous access, composition, and the prevention and management of catheter, metabolic and hepatic complications.`,
    `Identify patients at risk of refeeding syndrome and apply a safe refeeding protocol with thiamine, electrolyte replacement and graded energy intake.`,
    `Apply current evidence on preoperative nutritional optimisation, early postoperative feeding, carbohydrate loading and immunonutrition, and adapt nutrition support for fistulas, short bowel, pancreatitis, burns, children, the elderly, pregnancy and low-resource settings.`,
  ],

  sections: [
    {
      title: 'Definitions, scope and burden',
      content: `Clear definitions prevent the commonest error in this field, which is to treat "nutrition" as a vague ward-round afterthought rather than as a therapy with indications, doses and complications.

| Term | Definition |
|---|---|
| Malnutrition | A state resulting from lack of intake or uptake of nutrition that leads to altered body composition (reduced fat-free mass) and body cell mass, causing diminished physical and mental function and impaired clinical outcome |
| Nutritional risk | The likelihood that a patient will develop malnutrition, or its complications, because of current intake, disease severity and planned treatment |
| Nutrition support | Any intervention beyond a normal hospital diet: food fortification, oral nutritional supplements (ONS), enteral tube feeding or parenteral nutrition |
| Enteral nutrition (EN) | Delivery of nutrients into the gastrointestinal tract; in common usage, feeding through a tube placed in the stomach, duodenum or jejunum |
| Parenteral nutrition (PN) | Intravenous delivery of nutrients (amino acids, glucose, lipid, electrolytes, vitamins, trace elements and water) |
| Total PN (TPN) | PN that provides all of the patient's requirements because the gut is not being used |
| Supplemental PN | PN given to make up a deficit when EN alone cannot meet requirements |
| Intestinal failure | Reduction of gut function below the minimum needed for absorption of macronutrients and/or water and electrolytes, such that intravenous supplementation is required to maintain health or growth |

Malnutrition in surgical practice has two faces. **Undernutrition** (protein–energy malnutrition with or without micronutrient deficiency) is the classic problem. **Sarcopenic obesity** is increasingly common: the obese patient who has lost muscle mass through illness may look well nourished but carries the same risks. Body weight alone misses this, which is why assessment must include muscle mass, function and recent change.`,
      subsections: [
        {
          title: 'How common is malnutrition?',
          content: `International surveys using a range of tools have repeatedly found that roughly a fifth to a half of hospital inpatients are malnourished or at nutritional risk on admission, and that many lose further weight during their stay. Rates are highest in patients with gastrointestinal and head and neck cancers, the elderly, patients with chronic intestinal disease and those admitted to intensive care.

In Nigeria and much of West Africa the problem is compounded by late presentation. Patients with oesophageal, gastric, pancreatic and colorectal cancers frequently reach a surgeon after months of dysphagia, vomiting or anorexia; benign gastric outlet obstruction is often long-standing; and typhoid perforation, tuberculous abdomen and abdominal trauma add a population of young patients who become profoundly catabolic within days. Published Nigerian data on hospital malnutrition are limited and use different tools, so precise local prevalence figures should be quoted cautiously; but every surgeon working here will recognise that the burden is at least as heavy as in the international literature. In children, national surveys have consistently shown that more than a third of Nigerian under-fives are stunted, so a child admitted for surgery often starts with depleted reserves.`,
        },
        {
          title: 'Why malnutrition matters to a surgeon',
          content: `Malnutrition is an independent predictor of poor surgical outcome. Its consequences include:

- **Impaired wound healing**: reduced fibroblast proliferation and collagen synthesis, wound dehiscence, incisional hernia and anastomotic leak.
- **Immune dysfunction**: impaired cell-mediated immunity, neutrophil function and complement; more surgical site infection, pneumonia and urinary infection.
- **Respiratory muscle weakness**: reduced cough, atelectasis, pneumonia and prolonged ventilation.
- **Cardiac**: reduced myocardial mass and cardiac output.
- **Gut**: villous atrophy, reduced brush-border enzymes and increased permeability.
- **Function**: weakness, falls, pressure injury, delayed mobilisation and prolonged length of stay.
- **Pharmacology**: altered drug distribution and binding with low albumin.

The practical lesson is that nutritional status is a modifiable risk factor. For a severely malnourished patient awaiting elective major surgery, a period of nutritional optimisation is often more valuable than an early theatre date.`,
        },
      ],
    },
    {
      title: 'Physiology of starvation and injury',
      content: `To feed patients well you must understand what their bodies are doing with the fuel they already have. The key contrast is between **simple (adaptive) starvation**, in which the body conserves protein, and **stressed starvation** after surgery, trauma, burns or sepsis, in which it burns protein relentlessly despite the lack of intake.

| Feature | Simple starvation | Stressed starvation (injury, sepsis) |
|---|---|---|
| Metabolic rate | Falls (adaptation) | Rises, often by 10–50%, more in major burns |
| Main hormones | Low insulin, modest glucagon rise | High catecholamines, cortisol, glucagon; insulin resistance; cytokines (IL-1, IL-6, TNF-alpha) |
| Main fuel | Fat; ketone bodies used by brain | Mixed; glucose production high despite hyperglycaemia |
| Ketosis | Marked (protein sparing) | Suppressed |
| Protein breakdown | Reduced after the first days | Accelerated; large negative nitrogen balance |
| Response to feeding | Rapid reversal | Only partial; catabolism blunted but not abolished |
| Weight lost | Mainly fat | Disproportionately muscle (lean tissue) |`,
      subsections: [
        {
          title: 'Simple starvation',
          content: `Liver glycogen (about 70–100 g in an adult) supplies glucose for less than a day. Thereafter glucose comes from gluconeogenesis, initially using amino acids from muscle, lactate and glycerol. Within several days of complete starvation the body adapts: insulin falls, lipolysis rises, the liver makes ketone bodies, and the brain switches to using ketones for much of its fuel. This reduces the need for gluconeogenesis and spares muscle protein. Resting energy expenditure falls. A previously healthy adult can survive total starvation (with water) for many weeks, mainly at the expense of fat.

This adaptive state is also the setting for **refeeding syndrome**: when carbohydrate is suddenly reintroduced, insulin surges and drives phosphate, potassium and magnesium into cells.`,
        },
        {
          title: 'The metabolic response to injury',
          content: `Cuthbertson described an early **ebb phase** (the first 24–48 hours, with reduced metabolic rate, hypovolaemia and poor perfusion) and a later **flow phase**, which is the catabolic, hypermetabolic period lasting days to weeks, followed by an anabolic recovery phase.

In the flow phase:

- Counter-regulatory hormones and cytokines produce **insulin resistance** and hyperglycaemia; hepatic glucose output is not suppressed by glucose infusion.
- **Skeletal muscle proteolysis** supplies amino acids (especially alanine and glutamine) for gluconeogenesis, acute-phase protein synthesis, immune cells and wound repair. Urinary nitrogen losses may reach 15–20 g per day or more after major trauma, burns or sepsis, which equates to roughly 0.5 kg of lean tissue each day.
- **Lipolysis** increases, but ketogenesis is suppressed.
- Salt and water are retained (ADH, aldosterone), so weight gain early after surgery is usually fluid, not tissue.

Nutrition cannot abolish this response; it can only blunt the loss and supply substrate. Control of the drivers (source control of sepsis, analgesia, warmth, early mobilisation, minimally invasive surgery and enhanced recovery care) is as important as the feed itself. This also explains why aggressively feeding full calories in the first days of critical illness does not reverse catabolism and may cause harm through hyperglycaemia and overfeeding.`,
        },
        {
          title: 'The gut as an organ',
          content: `The enterocyte draws much of its fuel directly from the lumen. Without luminal nutrients the mucosa atrophies, tight junctions loosen, gut-associated lymphoid tissue shrinks and secretory IgA falls. Animal data strongly support the concept of bacterial translocation; in humans the evidence is less direct, but early enteral feeding is consistently associated with fewer infectious complications than parenteral feeding. Even small volumes of "trophic" enteral feed (for example 10–20 mL per hour) help maintain mucosal integrity when full feeding is not possible.`,
        },
      ],
    },
    {
      title: 'Screening and nutritional assessment',
      content: `Nutrition care follows a sequence: **screen** every patient on admission, **assess** those who screen positive, **diagnose** and grade malnutrition, **plan** and deliver support, and **monitor** and adjust. Screening is quick and done by nurses or junior doctors; assessment is more detailed and ideally involves a dietitian.

| Tool | Components | Interpretation |
|---|---|---|
| MUST (Malnutrition Universal Screening Tool) | BMI score, unplanned weight loss in 3–6 months, acute disease effect (no intake likely for more than 5 days) | Total 0 low risk; 1 medium risk; 2 or more high risk |
| NRS-2002 | Impaired nutritional status score plus disease severity score, with an extra point for age 70 or over | A total of 3 or more means the patient is at nutritional risk and needs a care plan |
| Subjective Global Assessment (SGA) | History (weight change, intake, GI symptoms, function, disease) and examination (fat loss, muscle wasting, oedema, ascites) | A well nourished; B moderately malnourished or suspected; C severely malnourished |
| MNA (Mini Nutritional Assessment) | Designed for older adults | Normal, at risk, or malnourished |
| STRONGkids, STAMP, PYMS | Paediatric screening tools | Low, moderate or high risk |`,
      subsections: [
        {
          title: 'The GLIM criteria',
          content: `The Global Leadership Initiative on Malnutrition (GLIM, 2019) proposed a consensus diagnosis. After screening identifies risk, malnutrition is diagnosed when **at least one phenotypic and at least one aetiological criterion** are present.

| Phenotypic criteria | Aetiological criteria |
|---|---|
| Unintentional weight loss: more than 5% within 6 months, or more than 10% beyond 6 months | Reduced intake: 50% or less of requirement for more than 1 week, any reduction for more than 2 weeks, or a chronic GI condition impairing absorption |
| Low BMI: below 20 if under 70 years, below 22 if 70 or older (lower cut-offs for Asian populations) | Inflammation: acute disease or injury, or chronic disease-related inflammation |
| Reduced muscle mass, measured by a validated method |  |

Severity is then graded (moderate or severe) using the phenotypic criteria; for example, weight loss greater than 10% within 6 months indicates severe malnutrition.`,
        },
        {
          title: 'History and examination',
          content: `The history remains the most powerful assessment tool:

- **Weight history**: usual weight and current weight, and over what period it was lost. Percentage weight loss = (usual weight minus current weight) divided by usual weight, multiplied by 100. A loss of more than 10% in six months is clinically significant. Ask about loose clothing and belts when no scale record exists.
- **Intake**: what and how much the patient has eaten, for how long, and why (anorexia, dysphagia, vomiting, pain, obstruction, poverty, fasting for investigations).
- **Losses**: vomiting, diarrhoea, fistula or stoma output, drains, burns exudate, malabsorption.
- **Function**: grip strength, ability to walk, climb stairs and do daily tasks.
- **Disease and treatment**: the catabolic burden of the disease and the expected period without adequate intake after surgery.

Examination looks for temporal and interosseous muscle wasting, loss of subcutaneous fat over the triceps and ribs, oedema and ascites (which mask weight loss), angular stomatitis, glossitis, cheilosis, skin and hair changes, pressure injuries and signs of specific deficiencies. Mid-upper arm circumference (MUAC) is useful when the patient cannot be weighed, and is the standard field measure in children. Hand-grip dynamometry is a cheap functional measure that predicts complications.`,
        },
        {
          title: 'Laboratory markers and their limits',
          content: `No blood test diagnoses malnutrition. Visceral proteins are **negative acute-phase reactants**: their concentrations fall with inflammation, fluid overload, liver disease and protein-losing states regardless of nutritional intake.

| Marker | Approximate half-life | Comment |
|---|---|---|
| Albumin | About 20 days | Strong prognostic marker of surgical risk, but a poor index of acute nutritional status; falls with inflammation and dilution; albumin infusion does not feed the patient |
| Transferrin | About 8 days | Affected by iron status |
| Prealbumin (transthyretin) | About 2 days | Responds faster, but also falls in inflammation and rises in renal failure |
| Retinol-binding protein | About 12 hours | Rarely available; affected by renal function |
| C-reactive protein | Hours | Helps interpret the above: low albumin with high CRP reflects inflammation |
| Total lymphocyte count | Not applicable | Non-specific marker of immune competence |

Baseline urea, electrolytes, creatinine, glucose, phosphate, magnesium, calcium, liver tests, full blood count and, where indicated, triglycerides, zinc and iron studies are taken before nutrition support begins, both to detect deficiencies and to provide a baseline for monitoring.

**Nitrogen balance** estimates whether protein is being gained or lost. Nitrogen intake (g) = protein intake (g) divided by 6.25. Nitrogen output is approximated as 24-hour urinary urea nitrogen plus about 2–4 g for faecal, skin and non-urea urinary losses. The method is imprecise and unreliable in renal failure or with large fistula or burn losses, but it is useful for showing trends.`,
        },
      ],
    },
    {
      title: 'Estimating nutritional requirements',
      content: `Requirements should be estimated, prescribed and then reviewed against the patient's response. **Indirect calorimetry** is the reference method for energy expenditure, especially in the intensive care unit (ICU), but it is seldom available. In practice, weight-based estimates are used.

| Component | Typical adult requirement | Notes |
|---|---|---|
| Energy | 25–30 kcal/kg/day | Lower in the first days of critical illness and in refeeding risk; higher in burns and recovery |
| Protein | 1.0–1.5 g/kg/day in most surgical patients; 1.2–2.0 g/kg/day in critical illness | Up to 2.0 g/kg/day or more in burns, open abdomen, high fistula losses and renal replacement therapy |
| Water | 25–35 mL/kg/day | Add measured and insensible losses (fever, fistula, drains, burns) |
| Sodium | About 1 mmol/kg/day | Much more with high stoma or fistula losses |
| Potassium | About 1 mmol/kg/day | Higher in refeeding and diarrhoea |
| Phosphate | About 0.3–0.5 mmol/kg/day | Higher in refeeding |
| Magnesium | About 0.1–0.2 mmol/kg/day (parenteral) | Higher with GI losses |
| Micronutrients | Recommended daily vitamins and trace elements | Extra zinc with high GI losses; thiamine before carbohydrate in at-risk patients |

Use **actual body weight** in most patients, an **adjusted or ideal body weight** in obesity, and the **estimated dry weight** when oedema or ascites inflate the scale reading.`,
      subsections: [
        {
          title: 'Energy substrates',
          content: `| Substrate | Energy yield | Respiratory quotient |
|---|---|---|
| Carbohydrate (as glucose) | About 4 kcal/g (3.4 kcal/g as hydrated dextrose in IV solutions) | 1.0 |
| Protein or amino acids | About 4 kcal/g | About 0.8 |
| Fat | About 9 kcal/g (20% lipid emulsion provides about 2 kcal/mL) | 0.7 |
| Alcohol | About 7 kcal/g | About 0.67 |

The respiratory quotient explains why excessive glucose increases carbon dioxide production: a ventilated patient with borderline respiratory reserve may fail to wean when overfed with carbohydrate. Older practice distinguished "non-protein calories" and quoted a non-protein calorie to nitrogen ratio of about 100–150 kcal per gram of nitrogen; modern guidelines simply prescribe energy and protein separately by body weight.`,
        },
        {
          title: 'Critical illness and the danger of overfeeding',
          content: `During the first days of critical illness, the body produces substantial endogenous glucose regardless of what is infused. Adding full exogenous energy at this stage risks overfeeding, with hyperglycaemia, hypertriglyceridaemia, hepatic steatosis, excess carbon dioxide production and fluid overload. The ESPEN ICU guideline recommends progressing to target over the first several days, giving hypocaloric nutrition (not exceeding about 70% of estimated expenditure) early in the illness and increasing to 80–100% after the third day. Protein delivery is increased progressively towards about 1.3 g/kg/day. ASPEN/SCCM guidance differs in detail, so local protocols should state which is followed.

In obese critically ill patients, guidelines recommend a hypocaloric, high-protein approach (energy based on ideal or adjusted weight, protein around 2.0 g/kg ideal body weight per day or more in severe obesity).`,
        },
        {
          title: 'Micronutrients that surgeons forget',
          content: `- **Thiamine (vitamin B1)**: essential cofactor in carbohydrate metabolism. Giving glucose to a thiamine-depleted patient (alcohol misuse, prolonged vomiting, hyperemesis, bariatric surgery) can precipitate Wernicke's encephalopathy or acute cardiac failure (wet beriberi). Give thiamine before carbohydrate.
- **Zinc**: lost in large amounts in small bowel fistula and diarrhoeal fluid; deficiency impairs healing and causes a periorificial dermatitis.
- **Vitamin C**: required for collagen hydroxylation; deficiency causes poor healing and bleeding gums.
- **Vitamin K**: deficiency develops rapidly in patients on antibiotics who are not eating, prolonging the prothrombin time.
- **Selenium, copper, chromium, manganese**: depleted in long-term PN; copper and manganese accumulate in cholestasis.
- **Iron, folate and vitamin B12**: B12 deficiency after gastrectomy or terminal ileal resection; give B12 parenterally.
- **Vitamin D and calcium**: metabolic bone disease in long-term PN and malabsorption.`,
        },
      ],
    },
    {
      title: 'Choosing the route: a decision algorithm',
      content: `The choice of route follows a hierarchy. Move down the ladder only when the step above cannot meet requirements.

1. Ordinary hospital diet, with help to eat, appropriate texture and timing, and protected mealtimes.
2. Food fortification and oral nutritional supplements (ONS).
3. Enteral tube feeding into the stomach (nasogastric for short term, gastrostomy for long term).
4. Post-pyloric enteral feeding (nasojejunal, surgical or endoscopic jejunostomy) when gastric feeding fails or is unsafe.
5. Supplemental parenteral nutrition when EN cannot meet targets.
6. Total parenteral nutrition when the gut cannot be used.

**When to start**: nutrition support should begin when a patient has eaten little or nothing for more than about 5 days, or is likely to do so, or has poor absorptive capacity, high losses or increased needs (NICE CG32). Severely malnourished patients need support sooner.

**Decision questions at the bedside**:

- Is the patient malnourished or at nutritional risk? How long will intake be inadequate?
- Is the gastrointestinal tract functional and safely accessible?
- Can the stomach be used, or is post-pyloric access needed (gastroparesis, high aspiration risk, proximal obstruction or anastomosis)?
- Is the need short term (under about 4–6 weeks: nasal tube) or long term (gastrostomy or jejunostomy)?
- If PN is required, is it short or long term, and what venous access is safe?
- What does the patient want, and what are the goals of care?`,
      subsections: [
        {
          title: 'Enteral versus parenteral nutrition',
          content: `| Feature | Enteral nutrition | Parenteral nutrition |
|---|---|---|
| Physiology | Maintains mucosal structure, gut immunity, bile flow and the enterohepatic circulation | Gut rests; mucosal atrophy |
| Infectious complications | Fewer in most comparisons | More, including catheter-related bloodstream infection |
| Metabolic complications | Fewer; hyperglycaemia less common | Hyperglycaemia, electrolyte and liver disturbances more common |
| Cost | Low, especially with kitchen-prepared feeds | High; requires pharmacy compounding or commercial bags |
| Delivery of target | Often falls short because of interruptions and intolerance | Reliable delivery of target |
| Access | Nasal or percutaneous tube | Central venous catheter, PICC, or peripheral cannula for low-osmolarity PN |
| Main hazards | Aspiration, tube misplacement, diarrhoea | Line sepsis, thrombosis, pneumothorax at insertion, refeeding, liver disease |

Large modern ICU trials have refined this teaching. The CALORIES trial (2014) found no difference in 30-day mortality between early PN and early EN in critically ill adults when PN was given through a central line with careful glucose control; and NUTRIREA-2 (2018) found no mortality advantage of early EN over early PN in ventilated patients with shock, with more gut complications in the enteral group. The principle that EN is preferred stands, because it is cheaper, simpler and physiological, but PN is not inherently lethal when given carefully, and full-dose enteral feeding should not be forced into an ischaemic, shocked gut.`,
        },
        {
          title: 'Contraindications to enteral feeding',
          content: `Absolute or strong contraindications:

- Mechanical intestinal obstruction distal to the feeding site.
- Intestinal ischaemia or uncontrolled shock (escalating vasopressors, rising lactate).
- Severe gastrointestinal haemorrhage that is active.
- Prolonged ileus that has not responded to treatment.
- High-output proximal fistula when feeding cannot be delivered distal to it.
- Peritonitis that has not been source-controlled (feed after source control).

Relative situations in which EN is often still possible include fresh bowel anastomosis (early feeding is safe and encouraged), open abdomen, controlled low-output fistula, acute pancreatitis, bowel sounds that are absent (bowel sounds are not required to start feeding), and moderate vasopressor support once the patient is stable.`,
        },
      ],
    },
    {
      title: 'Enteral access: tubes and techniques',
      content: `| Device | Typical duration | Advantages | Disadvantages |
|---|---|---|---|
| Fine-bore nasogastric (NG) tube (8–12 Fr) | Days to about 4–6 weeks | Bedside insertion; cheap; comfortable | Displacement, misplacement into the airway, blockage, nasal injury, cosmetic and social burden |
| Wide-bore NG (Ryle's) tube | Short term | Allows aspiration and decompression | Uncomfortable; sinusitis, oesophagitis and nasal necrosis if used long term for feeding |
| Nasojejunal (NJ) tube | Short term | Bypasses stomach; feeds below gastric outlet obstruction or an anastomosis | Needs endoscopic, fluoroscopic or guided placement; easily dislodged; continuous feeding only |
| Percutaneous endoscopic gastrostomy (PEG) | Months to years | Long-term, discreet, secure | Endoscopy needed; procedural risks; requires passage of endoscope |
| Radiologically inserted gastrostomy (RIG) | Months to years | Possible when endoscope cannot pass (obstructing tumour) | Needs interventional radiology; smaller tubes |
| Surgical gastrostomy (Stamm, Witzel) | Months to years | Possible during laparotomy or when PEG or RIG unavailable | Requires operation |
| Feeding jejunostomy (needle catheter or Witzel) | Weeks to months | Placed at laparotomy for major upper GI surgery; feeds beyond the anastomosis | Leak, intraperitoneal feed, volvulus or obstruction around the tube, dislodgement |
| PEG with jejunal extension (PEG-J) | Months | Gastric decompression and jejunal feeding | Tube migration and blockage |`,
      subsections: [
        {
          title: 'Inserting and confirming an NG tube',
          content: `1. Explain the procedure and obtain consent; sit the patient upright with the head neutral or slightly flexed.
2. Estimate the length by measuring nose to earlobe to xiphisternum (NEX) and note the mark on the tube.
3. Lubricate the tip and pass it along the floor of the nose, asking the patient to swallow sips of water if safe.
4. Stop and withdraw if the patient coughs, becomes distressed, cyanosed or cannot speak.
5. Secure the tube and record the external length at the nostril.
6. Confirm position before anything is put down the tube.

Confirmation methods:

- **Aspirate pH**: in the UK, a pH of 5.5 or less on indicator paper is accepted as gastric placement (NHS patient safety guidance). Acid-suppressing drugs and recent feeds may raise gastric pH and give a false "fail".
- **Chest X-ray**: the reference standard when aspirate cannot be obtained or the pH is above the threshold. The tube should follow the oesophagus, bisect the carina or bronchi, cross the diaphragm in the midline and have its tip clearly below the left hemidiaphragm.
- **Not acceptable**: the "whoosh" test (auscultation of injected air), absence of coughing, appearance of the aspirate alone, or litmus paper. Feeding through a tube misplaced in the lung has caused deaths repeatedly worldwide, and these "never event" deaths followed reliance on such methods.

Recheck position before each feed or at least daily and after vomiting, coughing bouts or any suspicion of displacement, using the external length mark as a guide.`,
        },
        {
          title: 'Percutaneous endoscopic gastrostomy',
          content: `PEG by the **pull (Ponsky–Gauderer) technique** is the most common method: at endoscopy the stomach is insufflated, the site of maximal transillumination and indentation by finger pressure on the anterior abdominal wall is identified, a cannula is passed into the stomach, a guidewire is grasped and pulled out through the mouth, and the gastrostomy tube is pulled down through the oesophagus and out through the abdominal wall, held by an internal bumper.

Indications include neurological dysphagia (stroke, motor neurone disease), head and neck cancer before or during radiotherapy, and prolonged need for feeding where swallowing will not return within about four weeks.

Contraindications include inability to bring the stomach into apposition with the abdominal wall, uncorrected coagulopathy, peritonitis, gross ascites, previous gastric surgery that precludes it, and, importantly, **limited life expectancy or advanced dementia**, where PEG has not been shown to prolong life or prevent aspiration and carries a high early mortality.

Complications:

- Peristomal infection (reduced by prophylactic antibiotics at insertion).
- Leakage, peritonitis and pneumoperitoneum (a small amount of free air is common and expected).
- **Buried bumper syndrome**: the internal bumper migrates into the gastric wall because of excessive traction; prevented by advancing and rotating the tube regularly once the tract has formed, and by not keeping the external fixator tight.
- Bleeding, colonic or small bowel perforation, and tumour seeding at the stoma in head and neck or oesophageal cancer when the pull technique is used.
- Tube dislodgement: an established tract can close within hours, so a replacement or a Foley catheter should be inserted promptly to keep it open; a tube that falls out within the first weeks, before the tract matures, may cause peritonitis.`,
        },
        {
          title: 'Feeding jejunostomy at laparotomy',
          content: `A feeding jejunostomy is valuable after major upper gastrointestinal surgery (oesophagectomy, total gastrectomy, pancreaticoduodenectomy) and after major abdominal trauma, particularly in malnourished patients and those likely to need adjuvant therapy.

Principles of a Witzel jejunostomy:

- Choose a loop about 20–30 cm distal to the duodenojejunal flexure.
- Insert the catheter into the antimesenteric border through a purse-string suture and tunnel it within a seromuscular channel for several centimetres.
- Fix the jejunum to the anterior abdominal wall around the exit site over a short length to prevent leakage and volvulus.
- Bring the catheter out through a separate stab incision and secure it.

Needle catheter jejunostomy uses a fine catheter tunnelled in the submucosa. Complications include tube dislodgement, leakage with intraperitoneal feeding, small bowel obstruction or volvulus around the fixation, and, rarely, small bowel necrosis in shocked patients fed at high rates; for this reason jejunal feeds should be started slowly and withheld during haemodynamic instability.`,
        },
      ],
    },
    {
      title: 'Enteral formulas, delivery and complications',
      content: `| Formula type | Composition | Typical uses |
|---|---|---|
| Standard polymeric | Intact protein, complex carbohydrate, long-chain fat; about 1 kcal/mL; usually fibre-containing or fibre-free versions | Most patients with normal digestion |
| Energy-dense or high-protein | 1.5–2 kcal/mL or high protein content | Fluid restriction, high requirements |
| Peptide-based (semi-elemental) | Hydrolysed protein, often with medium-chain triglycerides | Malabsorption, pancreatic insufficiency, intolerance of polymeric feeds, short bowel |
| Elemental | Free amino acids, simple sugars, minimal fat | Severe malabsorption; some fistulas; hyperosmolar and costly |
| Disease-specific | Renal (low electrolyte, concentrated), diabetic (modified carbohydrate), hepatic (branched-chain amino acids), pulmonary (higher fat) | Selected cases; evidence of benefit over standard feeds is limited |
| Immune-modulating | Enriched with arginine, omega-3 fatty acids and nucleotides | Perioperative use in major cancer surgery |
| Kitchen-prepared (blenderised) feeds | Locally prepared mixtures of cereals, legumes, milk, eggs, oil and fruit | Low-resource settings; require attention to hygiene, consistency and composition |

Most patients do well on a standard polymeric feed. Disease-specific and specialised feeds are expensive and should be reserved for clear indications.`,
      subsections: [
        {
          title: 'Delivery methods',
          content: `- **Continuous feeding** by pump over 16–24 hours: best tolerated, preferred in critically ill and jejunal feeding.
- **Intermittent or cyclical feeding**: for example over 12–16 hours overnight, allowing daytime mobility and oral intake.
- **Bolus feeding** by syringe or gravity (for example 200–400 mL over 15–30 minutes several times daily): physiological, cheap and convenient for gastric tubes; not suitable for jejunal tubes, which cause dumping-like symptoms with boluses.

A typical gastric regimen in a non-critically ill patient without refeeding risk starts at 30–50 mL per hour and increases every few hours to target over 24–48 hours. In patients at refeeding risk the rate is restricted much more cautiously (see the refeeding section). Water flushes (for example 30 mL before and after each feed and each medication) maintain tube patency and contribute to fluid balance.`,
        },
        {
          title: 'Medicines through feeding tubes',
          content: `Drug administration is the commonest cause of tube blockage and a common cause of diarrhoea and reduced drug absorption.

- Use liquid preparations or dispersible tablets where possible; many elixirs are hyperosmolar or contain sorbitol and cause diarrhoea.
- Never crush modified-release or enteric-coated preparations.
- Give each drug separately and flush between them.
- Phenytoin, ciprofloxacin, levothyroxine and warfarin interact with feeds; phenytoin absorption is markedly reduced, so feeds are usually paused around the dose.
- Drugs absorbed in the stomach or duodenum may be poorly absorbed via a jejunal tube.
- Involve the pharmacist.`,
        },
        {
          title: 'Monitoring enteral nutrition',
          content: `| What to monitor | How often (typical) | Purpose |
|---|---|---|
| Tube position | Before each use and at least daily | Prevent feeding into the airway or oesophagus |
| Feed volume given versus prescribed | Daily | Interruptions often reduce delivery substantially |
| Fluid balance, weight | Daily fluid balance; weight weekly or more often | Overload or dehydration |
| Bowel function, abdominal examination | Daily | Distension, diarrhoea, constipation |
| Glucose | Several times daily initially, more in diabetes or critical illness | Hyperglycaemia |
| Urea, electrolytes, creatinine | Daily until stable, then 1–2 times a week | Dehydration, electrolyte disturbance |
| Phosphate, magnesium | Daily for at least 3 days in refeeding risk | Refeeding syndrome |
| Liver tests, full blood count | Weekly | Trends, anaemia |

Head-of-bed elevation to 30–45 degrees during and after feeding reduces aspiration. Routine measurement of gastric residual volume (GRV) is no longer recommended by ASPEN/SCCM for critically ill patients; where it is measured, feeds should not be stopped for residuals below 500 mL without other signs of intolerance. ESPEN suggests delaying feeding when GRV exceeds 500 mL over 6 hours and considering prokinetics. Clinical signs of intolerance (vomiting, distension, discomfort) matter more than a number.`,
        },
        {
          title: 'Complications of enteral nutrition',
          content: `| Category | Complication | Prevention and management |
|---|---|---|
| Mechanical | Misplacement into the airway | Proper confirmation; never feed without it |
| Mechanical | Displacement, removal by confused patient | Secure tube; nasal bridle; record external length |
| Mechanical | Blockage | Regular water flushes; liquid medicines; warm water or pancreatic enzyme in bicarbonate to clear; never use a guidewire to unblock a tube in situ |
| Mechanical | Nasal erosion, sinusitis, oesophagitis | Fine-bore tubes; convert to gastrostomy for long-term feeding |
| Gastrointestinal | Nausea, vomiting, distension | Slow rate, prokinetics, treat constipation, consider post-pyloric feeding |
| Gastrointestinal | Diarrhoea | See below |
| Gastrointestinal | Constipation | Fluids, fibre-containing feed, laxatives |
| Pulmonary | Aspiration pneumonia | Head up 30–45 degrees, continuous feeding, prokinetics, post-pyloric feeding in high-risk patients |
| Metabolic | Refeeding syndrome | Identify risk; graded feeding; electrolyte and thiamine replacement |
| Metabolic | Hyperglycaemia, dehydration, hypernatraemia, hyponatraemia | Monitoring; adequate free water; insulin as needed |
| Infective | Contaminated feeds | Closed systems; limit hang times; hygiene with kitchen feeds |
| Device | PEG site infection, leakage, buried bumper, jejunostomy obstruction | Antibiotic prophylaxis; stoma care; tube rotation and advancement |`,
        },
        {
          title: 'Diarrhoea in the tube-fed patient',
          content: `Diarrhoea is common and frequently blamed on the feed, leading to needless stopping of nutrition. Work through the causes systematically:

1. Drugs: antibiotics, sorbitol-containing elixirs, magnesium preparations, laxatives still prescribed, prokinetics, metformin.
2. Infection: Clostridioides difficile (send stool), other enteric pathogens, contaminated feed.
3. Feed factors: rapid rate, bolus feeding into the jejunum, hyperosmolar feed, lack of fibre.
4. Underlying disease: malabsorption, pancreatic insufficiency, short bowel, hypoalbuminaemic gut oedema.
5. Faecal impaction with overflow.

Management: treat the cause, rationalise drugs, review the feed rate, consider a fibre-containing or peptide feed, replace fluid and electrolytes, and give antidiarrhoeal agents only after infection is excluded. Stopping the feed altogether is rarely needed.`,
        },
        {
          title: 'Aspiration and pulmonary complications',
          content: `Risk factors include reduced consciousness, sedation, supine position, impaired swallow and cough, gastroparesis, large-bore tubes, bolus feeding, and vomiting. Preventive measures include head elevation, checking tube position, continuous rather than bolus feeding in high-risk patients, prokinetics (metoclopramide 10 mg IV or orally up to three times daily, for no more than about 5 days because of extrapyramidal effects; or erythromycin 100–250 mg IV three times daily for 2–4 days, noting QT prolongation and tachyphylaxis; the two may be combined when either alone fails), and post-pyloric feeding when these fail. Post-pyloric feeding reduces pneumonia modestly in some meta-analyses, but it is harder to establish and it does not protect against aspiration of oropharyngeal secretions.`,
        },
      ],
    },
    {
      title: 'Parenteral nutrition: indications and access',
      content: `PN is indicated when nutritional requirements cannot be met by the enteral route and the patient is, or will become, malnourished. Typical surgical indications are:

- **Intestinal failure type I** (acute, short term, self-limiting): prolonged postoperative ileus, early after major abdominal surgery with complications.
- **Intestinal failure type II** (prolonged acute, in metabolically unstable patients, often septic): intra-abdominal sepsis with fistulas, open abdomen, multiple resections, requiring weeks to months of PN.
- **Intestinal failure type III** (chronic, in stable patients, often needing home PN): short bowel syndrome, chronic intestinal pseudo-obstruction, radiation enteritis.
- Mechanical obstruction not immediately correctable, for example malignant obstruction while awaiting surgery or as part of palliative care in selected patients.
- High-output proximal enterocutaneous fistula.
- Severe acute pancreatitis when enteral feeding is not tolerated or cannot meet targets.
- Severe mucositis, chylothorax refractory to enteral modification, and some cases of severe malabsorption.

**Timing**: in well-nourished patients, ASPEN/SCCM advise withholding PN for about the first 7 days of critical illness when EN is not feasible, while malnourished or high-risk patients should start PN as soon as possible. ESPEN advises supplemental PN when EN fails to reach targets after about a week, considered case by case. The EPaNIC trial (2011) showed that withholding supplemental PN until the eighth ICU day led to fewer infections and faster recovery than early supplemental PN. In surgical wards, PN is usually considered when oral or enteral intake is expected to be inadequate for more than 7 days, or sooner in severely malnourished patients.`,
      subsections: [
        {
          title: 'Venous access for PN',
          content: `| Access | Use | Comments |
|---|---|---|
| Peripheral cannula | Peripheral PN (PPN), osmolarity below about 850–900 mOsm/L, for up to about 1–2 weeks | High phlebitis rate; limited energy because the solution must be dilute and contain more lipid; change sites frequently |
| Non-tunnelled central venous catheter (internal jugular or subclavian) | Short-term inpatient PN | Use a dedicated lumen for PN; strict asepsis; tip at the cavoatrial junction |
| Peripherally inserted central catheter (PICC) | Weeks to months | Avoids neck and chest insertion complications; higher thrombosis risk in some series |
| Tunnelled cuffed catheter (Hickman) or implanted port | Long-term and home PN | Lower infection rate; inserted under image guidance |

Standard PN solutions are typically far above 900 mOsm/L, which is why they require central access. The catheter tip position must be confirmed (chest radiograph or other method) before infusion. A lumen used for PN should not be used for blood sampling, drugs or blood transfusion, because each breach increases infection risk.`,
        },
        {
          title: 'Bags: compounded versus multichamber',
          content: `PN may be supplied as:

- **Individually compounded bags**, made aseptically in a pharmacy to the patient's prescription; flexible but expensive and dependent on pharmacy capacity.
- **Commercial multichamber bags** (two-chamber: amino acids and glucose; three-chamber: with lipid), activated by breaking the seals between compartments before use. They are standardised, widely available, cheaper to manage and reduce compounding errors. **Vitamins and trace elements are not included** and must be added, usually by pharmacy, or given separately.
- "All-in-one" (three-in-one) admixtures are preferred to separate bottles, which raise infection risk and handling errors.

Lipid emulsions differ in their fatty acid source: pure soybean oil (rich in omega-6 fatty acids), mixed emulsions containing medium-chain triglycerides, olive oil and fish oil, and pure fish oil emulsions. Mixed and fish-oil-containing emulsions are associated with less hepatic dysfunction than pure soybean emulsions and are preferred for patients needing prolonged PN.`,
        },
      ],
    },
    {
      title: 'Prescribing and monitoring PN',
      content: `A PN prescription is written in consultation with a nutrition team or pharmacist. It should state the volume, energy, nitrogen or amino acids, glucose, lipid, electrolytes, vitamins and trace elements, the infusion rate, and the access to be used.

| Component | Typical adult provision | Comments |
|---|---|---|
| Amino acids | 1.0–1.5 g/kg/day (up to 2.0 g/kg/day in high catabolism) | Contain about 16% nitrogen |
| Glucose | 2–4 g/kg/day; avoid more than about 4–5 mg/kg/min | Main energy source; causes hyperglycaemia if excessive |
| Lipid | 0.7–1.5 g/kg/day | Usually 30–40% of non-protein energy; check triglycerides |
| Water | 25–35 mL/kg/day | Plus losses |
| Sodium, potassium | About 1 mmol/kg/day each | Adjust to losses and levels |
| Phosphate | About 0.3–0.5 mmol/kg/day | Increase in refeeding |
| Magnesium, calcium | About 0.1–0.2 and 0.1–0.15 mmol/kg/day | Calcium–phosphate precipitation limits quantities in a bag |
| Vitamins, trace elements | Standard daily additions | Never omit; deficiencies develop within weeks |

Start slowly in patients at refeeding risk, and in all patients increase the glucose load over a day or two while monitoring blood glucose. Cyclical PN (for example over 12–16 hours) is used for stable long-term and home patients.`,
      subsections: [
        {
          title: 'Monitoring schedule',
          content: `| Parameter | Frequency at start | Frequency when stable |
|---|---|---|
| Capillary glucose | 4–6 hourly | Daily or less |
| Fluid balance and observations, including temperature | Daily, with 4-hourly observations | Daily |
| Weight | Daily if fluid shifts expected, otherwise 2–3 times weekly | Weekly |
| Urea, electrolytes, creatinine | Daily | Twice weekly |
| Phosphate, magnesium, calcium | Daily for 3–5 days in refeeding risk | Twice weekly to weekly |
| Liver function tests | Twice weekly | Weekly |
| Triglycerides | Within the first week, after lipid starts | Weekly |
| Full blood count, CRP | Twice weekly | Weekly |
| Zinc, copper, selenium, folate, B12, iron | Baseline when indicated | Every 2–6 months in long-term PN |
| Vitamin D, bone densitometry | Not routine initially | Long-term PN |
| Catheter site | Every shift | Every shift |

Target blood glucose in most guidelines is roughly 7.8–10 mmol/L (140–180 mg/dL); insulin should be given when glucose is persistently above about 10 mmol/L, and tight targets (4.4–6.1 mmol/L) are avoided because of hypoglycaemia.`,
        },
        {
          title: 'Catheter-related bloodstream infection',
          content: `Catheter-related bloodstream infection (CRBSI) is the most serious common complication of PN. Organisms are typically coagulase-negative staphylococci, Staphylococcus aureus, Gram-negative bacilli and Candida species.

Prevention:

- Insertion by trained staff with full sterile barrier precautions, chlorhexidine skin preparation and ultrasound guidance.
- A dedicated PN lumen that is not used for other purposes.
- Chlorhexidine–alcohol for hub and site care, transparent dressings, and a "no-touch" technique.
- Daily review of the need for the line.

Suspect CRBSI when a patient on PN develops fever, rigors (especially when the line is flushed or the bag is connected), unexplained hyperglycaemia, or septic shock without another source. Take paired blood cultures from the catheter and a peripheral vein. Short-term catheters with confirmed CRBSI are usually removed, especially with S. aureus, Candida or Pseudomonas infection, septic shock, tunnel infection or persistent bacteraemia. Long-term tunnelled lines in home-PN patients may be salvaged with antibiotics and antibiotic or ethanol lock therapy in selected infections with coagulase-negative staphylococci. Fungal CRBSI requires line removal and systemic antifungal therapy, with fundoscopy to exclude endophthalmitis.`,
        },
        {
          title: 'Metabolic and hepatic complications',
          content: `| Complication | Cause | Management |
|---|---|---|
| Hyperglycaemia | Excess glucose, insulin resistance, sepsis | Reduce glucose; insulin; look for infection |
| Hypoglycaemia | Abrupt stopping of PN with high insulin levels, insulin in bag | Rebound hypoglycaemia is uncommon in adults, but tapering over 1–2 hours is reasonable and is standard in infants; check glucose after stopping and give dextrose if needed |
| Hypertriglyceridaemia | Excess lipid, sepsis, pancreatitis, propofol infusion | Reduce or stop lipid when triglycerides are markedly raised (often above about 4–5 mmol/L) |
| Electrolyte disturbances | Losses, renal function, refeeding | Daily adjustment |
| Essential fatty acid deficiency | Lipid-free PN for several weeks | Dry scaly skin, alopecia; give lipid |
| Overfeeding | Excess total energy | Steatosis, hypercapnia, hyperglycaemia; reduce energy |
| PN-associated liver disease (intestinal failure–associated liver disease) | Overfeeding, soybean lipid, lack of enteral stimulation, sepsis, short bowel | Treat sepsis; avoid overfeeding; reduce or change lipid; cyclical PN; maximise enteral intake |
| Gallbladder sludge and gallstones | Absent enteral stimulation of gallbladder contraction | Enteral feeding when possible |
| Metabolic bone disease | Long-term PN, vitamin D and calcium imbalance | Monitor; replace; bisphosphonates in selected cases |

In adults, liver changes usually begin as raised transaminases and steatosis within weeks; in infants, cholestasis dominates and can progress to cirrhosis, which is why fish-oil-containing emulsions and early enteral stimulation are emphasised in neonatal surgery.`,
        },
        {
          title: 'Weaning from PN to enteral or oral intake',
          content: `PN should be reduced as soon as the gut can take over, not left running "until the patient is eating properly". A practical approach:

1. Start or increase enteral or oral intake as soon as the gut is usable, even while PN continues.
2. Record actual enteral or oral intake daily (food charts, feed volumes) rather than relying on the prescription.
3. Reduce the PN dose in step with the energy and protein delivered enterally, to avoid overfeeding.
4. Stop PN when the enteral or oral route reliably provides more than about 60% of energy and protein requirements (ASPEN/SCCM), or when the patient is clearly tolerating a diet that will soon meet needs.
5. Remove the central line promptly once PN stops, unless it is needed for another reason.

Patients with a high-output stoma or short bowel may still need intravenous fluids and electrolytes after PN energy is withdrawn, so fluid balance and urinary sodium (a value below about 20 mmol/L suggests sodium depletion) continue to be checked.`,
        },
      ],
    },
    {
      title: 'Refeeding syndrome',
      content: `Refeeding syndrome is the potentially fatal shift of fluid and electrolytes that occurs when nutrition (oral, enteral or parenteral) is reintroduced to a malnourished or starved patient. Its hallmark is **hypophosphataemia**, usually with hypokalaemia, hypomagnesaemia, sodium and water retention, glucose intolerance and thiamine deficiency. It typically appears within the first 2–5 days of refeeding.

**Pathophysiology**: during starvation, intracellular stores of phosphate, potassium and magnesium are depleted even though serum levels may be normal. Carbohydrate stimulates insulin release, which drives glucose, phosphate, potassium and magnesium into cells and increases demand for thiamine and phosphate (for ATP and 2,3-diphosphoglycerate). Insulin also causes sodium and water retention. Serum levels then fall abruptly.

| Abnormality | Clinical consequences |
|---|---|
| Hypophosphataemia | Respiratory muscle weakness and failure, cardiac failure, arrhythmia, rhabdomyolysis, haemolysis, confusion, seizures, coma |
| Hypokalaemia | Arrhythmias, ileus, weakness |
| Hypomagnesaemia | Arrhythmias (including torsades de pointes), tetany, seizures, refractory hypokalaemia |
| Thiamine deficiency | Wernicke's encephalopathy, Korsakoff psychosis, wet beriberi, lactic acidosis |
| Sodium and water retention | Oedema, pulmonary oedema, heart failure |
| Hyperglycaemia | Osmotic diuresis, infection risk |`,
      subsections: [
        {
          title: 'Who is at risk? (NICE criteria)',
          content: `NICE CG32 identifies patients at **high risk** of refeeding problems if they have one or more of:

- BMI below 16 kg/m2.
- Unintentional weight loss of more than 15% within the last 3–6 months.
- Little or no nutritional intake for more than 10 days.
- Low levels of potassium, phosphate or magnesium before feeding.

Or two or more of:

- BMI below 18.5 kg/m2.
- Unintentional weight loss of more than 10% within the last 3–6 months.
- Little or no nutritional intake for more than 5 days.
- A history of alcohol misuse or drugs including insulin, chemotherapy, antacids or diuretics.

Surgical patients commonly at risk include those with gastric outlet obstruction, oesophageal cancer with dysphagia, chronic fistulas, short bowel, prolonged postoperative ileus, alcohol-related disease, anorexia nervosa, severe acute malnutrition in children and patients kept nil by mouth for many days on a busy ward. ASPEN published consensus criteria in 2020 that are broadly similar and also grade risk as moderate or significant.`,
        },
        {
          title: 'Safe refeeding protocol',
          content: `1. Identify the patient at risk before feeding starts and measure potassium, phosphate, magnesium, calcium, glucose, urea and creatinine.
2. Give thiamine and a vitamin B preparation before the first feed and continue for the first 10 days. NICE suggests oral thiamine 200–300 mg daily plus vitamin B compound strong, or a full-dose intravenous vitamin B preparation; ASPEN suggests thiamine 100 mg before feeding and daily for 5–7 days or longer in high risk. Give IV thiamine when absorption is doubtful.
3. Start nutrition at no more than 10 kcal/kg/day in high-risk patients (NICE), and at 5 kcal/kg/day in extreme cases (BMI below 14 kg/m2 or negligible intake for more than 15 days). Increase slowly to full requirements over 4–7 days. ASPEN advises starting at 10–20 kcal/kg/day or 100–150 g of dextrose.
4. Provide electrolytes from the start unless the levels are already high: NICE suggests potassium 2–4 mmol/kg/day, phosphate 0.3–0.6 mmol/kg/day and magnesium 0.2 mmol/kg/day intravenously (0.4 mmol/kg/day orally). Correcting deficits before feeding is desirable, but feeding should not be delayed for complete correction.
5. Restore circulating volume carefully and avoid sodium and fluid overload; monitor fluid balance and look for oedema.
6. Monitor phosphate, potassium, magnesium and glucose at least daily for the first 3–5 days and treat falls promptly; slow the feed if levels fall sharply.
7. Monitor pulse, rhythm and respiratory function; consider cardiac monitoring in the highest-risk patients.

Remember that intravenous glucose infusions alone can precipitate refeeding syndrome and Wernicke's encephalopathy in a starved patient. Give thiamine before the dextrose drip as well as before the feed.`,
        },
        {
          title: 'Treating established refeeding syndrome',
          content: `- Reduce the energy delivered (often halving the rate) and then advance more slowly.
- Replace phosphate intravenously when severely low (for example below about 0.3–0.5 mmol/L or with symptoms), using a local protocol; typical regimens give 0.3–0.5 mmol/kg over several hours, adjusted for renal function and calcium levels.
- Replace potassium and magnesium; hypokalaemia is difficult to correct until magnesium is replaced.
- Give thiamine at treatment doses if Wernicke's encephalopathy is suspected (high-dose intravenous thiamine, several times daily, per local protocol).
- Treat heart failure, arrhythmias and respiratory failure supportively, in a high-dependency setting where needed.`,
        },
      ],
    },
    {
      title: 'Perioperative nutrition and immunonutrition',
      content: `Modern perioperative nutrition is part of **enhanced recovery after surgery (ERAS)** care. Its aims are to identify and treat malnutrition before surgery, to minimise preoperative fasting, to reduce the metabolic stress of surgery, and to restart oral intake early.

**Preoperative**:

- Screen all patients for nutritional risk at the surgical outpatient clinic.
- ESPEN defines **severe nutritional risk** as at least one of: weight loss above 10–15% within 6 months, BMI below 18.5 kg/m2, SGA grade C or NRS-2002 score above 5, or serum albumin below 30 g/L without hepatic or renal dysfunction.
- Patients at severe risk should receive nutrition support, ideally for 7–14 days, before major surgery, even if the operation must be delayed (except where delay is dangerous, for example an emergency or an obstructing tumour likely to perforate).
- Use ONS or enteral feeding first; preoperative PN is reserved for severely malnourished patients who cannot be fed enterally.
- Prehabilitation (exercise, nutrition and psychological preparation) is increasingly used before major cancer surgery.

**Fasting and carbohydrate loading**:

- Clear fluids are allowed up to 2 hours and solid food up to 6 hours before anaesthesia in most elective patients.
- A carbohydrate-rich clear drink the evening before and 2–3 hours before surgery reduces postoperative insulin resistance, thirst and anxiety. Its use in insulin-treated diabetes needs caution.
- "Nil by mouth from midnight" is obsolete for most elective patients and adds needless catabolism.`,
      subsections: [
        {
          title: 'Early postoperative feeding',
          content: `After most operations, including colorectal resection with anastomosis, oral intake of fluids and then food can begin within hours to a day of surgery. Meta-analyses of early enteral or oral feeding after gastrointestinal surgery have shown no increase in anastomotic leak and fewer infectious complications and shorter stays compared with traditional delayed feeding. Bowel sounds or the passage of flatus are not prerequisites. ONS are added when intake is inadequate.

Tube feeding should begin within 24 hours in patients who cannot start early oral intake, especially:

- After major head and neck or upper gastrointestinal cancer surgery.
- After severe trauma.
- In obvious malnutrition at the time of surgery.
- When oral intake will be inadequate (below about 50% of requirements) for more than 7 days.

Placement of a nasojejunal tube or needle catheter jejunostomy is recommended by ESPEN for candidates for tube feeding undergoing major upper gastrointestinal and pancreatic surgery.`,
        },
        {
          title: 'Immunonutrition',
          content: `Immune-modulating formulas contain **arginine** (substrate for nitric oxide and T-cell function, supports collagen deposition), **omega-3 fatty acids** (eicosapentaenoic and docosahexaenoic acids, which modulate eicosanoid production towards less inflammatory mediators) and **ribonucleotides** (substrates for rapidly dividing cells). **Glutamine** is sometimes added separately.

- In elective major gastrointestinal cancer surgery, perioperative (especially preoperative, for 5–7 days) immunonutrition has been associated with fewer infectious complications and shorter hospital stay in several meta-analyses. ESPEN recommends perioperative oral nutrition with immunonutrients, or at least postoperative use, in malnourished patients undergoing major cancer surgery; trial quality and industry funding are recurring concerns, and the benefit beyond a standard high-protein feed remains debated.
- In critically ill septic patients, arginine-enriched formulas are not recommended because of theoretical concerns about nitric oxide-mediated vasodilatation.
- High-dose intravenous or enteral glutamine is not recommended in unstable critically ill patients with multiorgan failure; the REDOXS trial (2013) found increased mortality with high-dose glutamine. Selected groups such as burns and trauma may still receive enteral glutamine under some guidelines.`,
        },
      ],
    },
    {
      title: 'Nutrition in specific surgical conditions',
      content: `Some surgical conditions have particular nutritional rules that are frequently examined and frequently mismanaged.

| Condition | Key nutritional principles |
|---|---|
| Enterocutaneous fistula | Correct fluid and electrolyte losses first; control sepsis; low-output distal fistulas can often be fed enterally; high-output proximal fistulas usually need PN; fistuloclysis (feeding into the distal limb) helps selected patients |
| Short bowel syndrome | Phased management: PN, then gradual enteral adaptation; oral rehydration solution; restrict hypotonic fluids; antisecretory and antimotility drugs; B12 replacement after ileal resection |
| Acute pancreatitis | Mild: resume oral diet as pain settles; severe: early EN within 24–72 hours via NG or NJ tube; PN only when EN fails or is not tolerated |
| Major burns | Very high energy and protein needs; start enteral feeding within hours; protein 1.5–2.0 g/kg/day or more; micronutrient replacement |
| Major trauma and head injury | Early EN within 24–48 hours once resuscitated; high protein; avoid overfeeding |
| Liver disease | Do not restrict protein in hepatic encephalopathy; late evening snack; frequent meals; BCAA formulas in selected intolerant patients |
| Renal failure | Do not restrict protein in critically ill patients; increase protein on renal replacement therapy; adjust potassium, phosphate and fluids |
| Head and neck cancer | Prophylactic gastrostomy in selected patients undergoing chemoradiotherapy; early tube feeding after major resection |
| Chylothorax and chyle leak | Low-fat, MCT-based enteral feed; PN with bowel rest if output persists |`,
      subsections: [
        {
          title: 'Enterocutaneous fistula: SNAP',
          content: `The classic framework for managing an enterocutaneous fistula is summarised as **SNAP**: Sepsis control and Skin protection, Nutrition, Anatomy (defining the fistula by imaging), and Planned surgery when the patient is ready.

Fistula output is commonly classified as **low output** (below 200 mL/day), **moderate output** (200–500 mL/day) and **high output** (above 500 mL/day). High-output fistulas cause rapid dehydration, hyponatraemia, hypokalaemia, hypomagnesaemia, zinc loss and malnutrition. Nutrition principles:

- Resuscitate and correct electrolytes before starting nutrition.
- Low-output and distal (ileal or colonic) fistulas often tolerate oral or enteral feeding, sometimes with a low-residue or peptide feed.
- High-output proximal small bowel fistulas generally need PN; oral hypotonic fluids are restricted and replaced with an oral rehydration solution containing about 90 mmol/L or more of sodium.
- Proton pump inhibitors, loperamide (often in high doses) and sometimes codeine or octreotide reduce output.
- Fistuloclysis (feeding chyme or formula into the distal limb) can allow PN to be reduced or stopped.
- Definitive surgery is usually delayed for months until sepsis is controlled, the patient is well nourished and the abdomen is soft (classically at least several months after the last laparotomy).`,
        },
        {
          title: 'Short bowel syndrome and intestinal failure',
          content: `Short bowel syndrome in adults is generally defined as a remaining small bowel length of less than about 200 cm. The risk of permanent PN dependence depends on the remaining length, whether the colon is in continuity, the presence of the ileocaecal valve and the health of the remaining bowel. As a rough guide, patients with an end jejunostomy and less than about 100 cm, or with jejunocolic continuity and less than about 50–60 cm, often need long-term PN.

Management phases:

1. Acute phase (days to weeks): large fluid and electrolyte losses; PN and IV fluids; acid suppression for gastric hypersecretion.
2. Adaptation phase (months to 1–2 years): progressive introduction of enteral feeding to stimulate adaptation; dietary advice depends on whether the colon is present (with a colon: high complex carbohydrate, low oxalate, moderate fat; without: higher fat tolerated, salt added).
3. Maintenance phase: stable on diet, oral rehydration and drugs, or on home PN.

Specialist options include GLP-2 analogues (teduglutide) and intestinal lengthening or transplantation in specialist centres. Complications include renal oxalate stones (with colon in continuity), gallstones, D-lactic acidosis, B12 deficiency and intestinal failure-associated liver disease.`,
        },
        {
          title: 'Acute pancreatitis and burns',
          content: `**Acute pancreatitis**: the old practice of "resting the pancreas" with prolonged nil by mouth and PN has been abandoned. Patients with mild pancreatitis can eat as soon as pain and nausea settle, and a solid low-fat diet is safe. In predicted severe or necrotising pancreatitis, early enteral feeding (within 24–72 hours) reduces infectious complications, organ failure and mortality compared with PN. Nasogastric feeding is generally as safe as nasojejunal feeding, so NJ tubes are used when gastric feeding is not tolerated (for example with gastric outlet compression by a collection). PN is reserved for patients who cannot be fed enterally or who fail to reach targets.

**Burns**: patients with major burns (for example more than 20% total body surface area in adults) have the most intense hypermetabolism seen in surgical practice, lasting months. Start enteral feeding within hours of admission once resuscitation is under way, typically by nasogastric tube; early feeding blunts the hypermetabolic response and preserves gut integrity. Provide protein of about 1.5–2.0 g/kg/day, and estimate energy by indirect calorimetry if available. Older formulas such as the Curreri formula tend to overestimate needs. Supplement trace elements (zinc, copper, selenium) and vitamins. Pharmacological adjuncts such as oxandrolone and propranolol are used in some burn centres.`,
        },
      ],
    },
    {
      title: 'Children, the elderly and pregnancy',
      content: `Special groups have different requirements, different risks and different routes of harm.`,
      subsections: [
        {
          title: 'Children',
          content: `Children have higher energy and protein needs per kilogram, smaller reserves and a need for growth, so they become malnourished faster than adults.

| Age | Approximate energy need | Approximate protein need |
|---|---|---|
| Preterm neonate | 110–135 kcal/kg/day (enteral) | 3.5–4.0 g/kg/day |
| Term infant (0–1 year) | 90–110 kcal/kg/day | 1.5–3.0 g/kg/day depending on age and illness |
| 1–7 years | 75–90 kcal/kg/day | 1.0–2.0 g/kg/day |
| 7–12 years | 60–75 kcal/kg/day | 1.0–2.0 g/kg/day |
| Adolescents | 30–60 kcal/kg/day | About 1.0–1.5 g/kg/day |

Maintenance fluid is commonly estimated by the Holliday–Segar method (100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg and 20 mL/kg/day thereafter). Breast milk remains the best enteral feed for infants, including after surgery where possible. Neonates with gastroschisis, intestinal atresia, necrotising enterocolitis or short bowel need early PN and slow introduction of enteral feeds, ideally expressed breast milk. Intestinal failure-associated liver disease is a major threat in infants on PN. The PEPaNIC trial (2016) found that withholding PN for the first week in critically ill children was associated with fewer infections and shorter ICU stay, though neonates and the severely malnourished need individual judgement.

**Severe acute malnutrition (SAM)** in a child needing surgery should follow WHO principles: treat hypoglycaemia, hypothermia, dehydration (cautiously, with low-sodium rehydration solution), infection and electrolyte and micronutrient deficiencies; begin with F-75 (low protein, about 75 kcal/100 mL) in the stabilisation phase, then F-100 or ready-to-use therapeutic food in rehabilitation. Such children are at very high risk of refeeding syndrome and heart failure from fluid overload. Elective surgery waits for nutritional recovery whenever possible.`,
        },
        {
          title: 'The elderly',
          content: `Older surgical patients are at particular risk because of reduced appetite, poor dentition, dysphagia after stroke, cognitive impairment, polypharmacy, social isolation and sarcopenia. Weight may conceal muscle loss. Use the MNA or MUST, measure grip strength and walking speed where possible, and involve family carers in meals. Protein needs are, if anything, higher (at least 1.0–1.2 g/kg/day in older adults, more when ill). ONS after hip fracture surgery improve recovery in some trials. Before placing a PEG in a frail older patient, consider the goals of care: in advanced dementia, careful hand feeding is recommended over tube feeding, because tube feeding does not prolong survival, prevent aspiration or heal pressure ulcers.`,
        },
        {
          title: 'Pregnancy',
          content: `Energy requirements rise modestly in pregnancy (mainly in the second and third trimesters) and protein needs increase. Surgical problems in pregnancy, such as appendicitis, bowel obstruction or trauma, may require nutrition support, and hyperemesis gravidarum can cause severe malnutrition.

- **Thiamine** is essential before dextrose in hyperemesis; Wernicke's encephalopathy in pregnancy has caused maternal death and permanent disability.
- EN by nasogastric or nasojejunal tube is preferred to PN when oral intake fails.
- PN is possible in pregnancy but carries the usual line risks; glucose control and lipid monitoring require care.
- Folic acid, iron, iodine, calcium and vitamin D needs must be met.
- Positioning (left lateral tilt) and aspiration risk are relevant in late pregnancy.`,
        },
      ],
    },
    {
      title: 'Practice in resource-limited settings',
      content: `In many Nigerian and West African hospitals, commercial feeds, infusion pumps, multichamber PN bags, compounding pharmacies and dietitians may be scarce or unaffordable, and patients often pay out of pocket. Good nutrition support is still possible if the principles are applied.

- **Screen everyone**: a simple tool such as MUST, a weight and MUAC on admission costs almost nothing and identifies those who need help.
- **Use the gut aggressively**: early oral feeding after surgery, family-provided meals of suitable consistency, and ONS where affordable.
- **Kitchen-prepared tube feeds**: blenderised feeds made from locally available foods (for example pap or cereal gruel, soya or milk, eggs, groundnut paste or vegetable oil, sugar, fruit) can provide adequate energy and protein if the recipe is planned by a dietitian. Strain the feed to prevent tube blockage, use wide-bore tubes for thick feeds, prepare fresh feeds each day, keep them covered and refrigerated if possible, discard after a few hours at room temperature, and wash equipment carefully, because contaminated feeds cause diarrhoea and sepsis.
- **Gravity and bolus feeding**: in the absence of pumps, give bolus or gravity-drip feeds into the stomach. Jejunal feeding without a pump needs particular care.
- **Surgical access**: where endoscopy is unavailable, a surgical gastrostomy or feeding jejunostomy placed at laparotomy is a reliable way to feed a patient through a long postoperative course. Consider a feeding jejunostomy whenever a major upper GI operation is done in a malnourished patient.
- **PN with care**: use PN only for clear indications; when multichamber bags are used, remember vitamins and trace elements; dedicate a lumen; insist on asepsis; and monitor electrolytes, glucose and phosphate even when laboratory resources are stretched. A single line infection can cost more than the entire nutrition budget.
- **Refeeding**: the patients who come to us late with obstruction are exactly those at greatest risk; give thiamine and check phosphate before and after feeding.
- **Teams**: a nutrition support team (surgeon, dietitian, pharmacist, nurse) improves outcomes and reduces inappropriate PN even in modest form, for example a weekly nutrition ward round.`,
      subsections: [
        {
          title: 'A worked example',
          content: `A 58-year-old man presents with gastric outlet obstruction from an antral carcinoma. He has vomited for 6 weeks and has lost 14 kg from a usual weight of 70 kg (20% loss). His BMI is 17 kg/m2. Potassium is 2.9 mmol/L and phosphate is low normal.

1. Screening: MUST score is high; NICE criteria place him at high refeeding risk.
2. Resuscitate: nasogastric decompression, intravenous fluids with potassium and correction of the hypochloraemic, hypokalaemic metabolic alkalosis.
3. Thiamine and vitamin B preparation before any dextrose-containing fluid or feed.
4. Route: the stomach is obstructed, so either a nasojejunal tube passed endoscopically beyond the obstruction, or PN through a central line if NJ placement fails.
5. Dose: start at about 10 kcal/kg/day (about 560 kcal), with potassium, phosphate and magnesium supplementation, and increase over 4–7 days to about 25–30 kcal/kg/day and protein about 1.2–1.5 g/kg/day.
6. Monitor phosphate, potassium, magnesium and glucose daily for the first week.
7. Plan surgery after about 7–14 days of nutritional support if the tumour is resectable, and consider a feeding jejunostomy at operation.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Malnutrition affects a large proportion of surgical inpatients and independently increases wound complications, infections, anastomotic leak, length of stay and mortality; it is a modifiable risk factor.`,
    `Screen every patient on admission (MUST, NRS-2002) and diagnose malnutrition with at least one phenotypic and one aetiological GLIM criterion.`,
    `Albumin is a prognostic marker but a poor measure of acute nutritional status because it falls with inflammation and dilution; albumin infusions do not feed patients.`,
    `Stressed starvation after injury or sepsis is hypermetabolic and protein-wasting, unlike adaptive simple starvation; feeding blunts but cannot abolish catabolism.`,
    `Typical adult targets are 25–30 kcal/kg/day and 1.2–2.0 g/kg/day of protein in critical illness, approached gradually in the first days to avoid overfeeding.`,
    `If the gut works, use it: enteral nutrition is preferred to parenteral nutrition because it is cheaper, more physiological and associated with fewer infections; bowel sounds are not required to start.`,
    `NG tube position must be confirmed by aspirate pH (5.5 or less) or chest X-ray before any feed; auscultation of injected air is unsafe.`,
    `Parenteral nutrition is indicated when the gut cannot be used or cannot meet needs; it requires central access for standard solutions, a dedicated lumen, strict asepsis and close metabolic monitoring.`,
    `Refeeding syndrome, with hypophosphataemia as its hallmark, can be fatal; identify high-risk patients, give thiamine before carbohydrate, start at about 10 kcal/kg/day (5 kcal/kg/day in extreme cases) and replace potassium, phosphate and magnesium.`,
    `Avoid prolonged preoperative fasting, use carbohydrate loading, feed early after surgery, and delay major elective surgery for 7–14 days of nutrition support in severely malnourished patients.`,
    `In severe acute pancreatitis, early enteral feeding (NG or NJ) is superior to parenteral nutrition.`,
    `High-output fistulas and short bowel syndrome need meticulous fluid and electrolyte management; restrict hypotonic oral fluids and use an oral rehydration solution with high sodium content.`,
  ],

  examTips: [
    `In vivas, structure any nutrition question as screen, assess, estimate requirements, choose route, deliver, monitor and anticipate complications; examiners reward a system more than a list of facts.`,
    `Know the NICE refeeding risk criteria and the starting energy dose (10 kcal/kg/day, 5 kcal/kg/day in extreme cases) and always say "thiamine before glucose".`,
    `Be ready to compare enteral and parenteral nutrition in a table, and to cite the modern nuance from CALORIES and EPaNIC rather than claiming PN is always dangerous.`,
    `For a fistula question, use SNAP and classify output as low (below 200 mL/day), moderate (200–500) or high (above 500 mL/day); mention fluid and electrolyte correction before nutrition.`,
    `When asked about NG tube confirmation, state the accepted methods (pH 5.5 or less, chest X-ray) and explicitly reject the whoosh test; this is a recognised patient safety issue.`,
    `Explain why albumin is a poor nutritional marker using its half-life and its behaviour as a negative acute-phase reactant; candidates often lose marks by treating hypoalbuminaemia with albumin infusion.`,
    `In Part II clinical cases of gastric outlet obstruction or oesophageal cancer, discuss preoperative nutritional optimisation and a feeding jejunostomy at operation.`,
  ],

  clinicalPearls: [
    `A patient who has lost 10% of body weight and has low albumin is not ready for an elective gastrectomy; 10 to 14 days of feeding often does more for the anastomosis than any suture technique.`,
    `The patient most likely to die of refeeding syndrome on a surgical ward is the starved, vomiting patient who is given a litre of dextrose followed by full-strength feeds with no thiamine and no phosphate check.`,
    `Hypokalaemia that will not correct despite large doses of potassium is often due to unrecognised hypomagnesaemia; replace magnesium first.`,
    `Unexplained hyperglycaemia in a stable patient on PN is a warning sign of line sepsis; look at the line before increasing the insulin.`,
    `A PEG that falls out leaves a tract that can close within hours; put in a Foley catheter or replacement tube immediately rather than waiting for the morning list.`,
    `Diarrhoea in a tube-fed patient is more often caused by antibiotics, sorbitol-containing elixirs or C. difficile than by the feed itself; review the drug chart before stopping nutrition.`,
    `When you open the abdomen of a malnourished patient for a major upper GI operation, ask before closing whether a feeding jejunostomy will be needed; it is far easier to place now than later.`,
    `Weight gain in the first days after surgery is fluid; true nutritional recovery shows in function, grip strength and wound healing.`,
  ],

  commonMistakes: [
    `Keeping postoperative patients nil by mouth until flatus or bowel sounds return, despite evidence that early feeding is safe and beneficial after most operations, including bowel anastomosis.`,
    `Confirming NG tube position by injecting air and listening over the epigastrium, or by the appearance of the aspirate, instead of pH testing or chest radiography.`,
    `Starting full-rate feeding or high-glucose PN in a starved patient without assessing refeeding risk, giving thiamine or measuring phosphate and magnesium.`,
    `Using albumin concentration to diagnose malnutrition or to judge the response to feeding, or infusing albumin to "improve nutrition".`,
    `Starting PN in a patient with a functioning gut because enteral feeding is inconvenient, or continuing PN after the gut has recovered.`,
    `Using the PN lumen for blood sampling, drug administration or transfusion, and leaving central lines in place without a daily review of their need.`,
    `Forgetting to add vitamins and trace elements to multichamber PN bags, leading to deficiency syndromes during prolonged therapy.`,
    `Encouraging patients with a high-output stoma or fistula to drink large volumes of water or tea, which increases sodium loss and output.`,
    `Stopping enteral feeds for every episode of diarrhoea or for modest gastric residual volumes, so that patients receive only a fraction of their prescribed nutrition.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on nutrition and fluid therapy.`,
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650.`,
    `Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48–79.`,
    `McClave SA, Taylor BE, Martindale RG, et al. Guidelines for the provision and assessment of nutrition support therapy in the adult critically ill patient: Society of Critical Care Medicine (SCCM) and American Society for Parenteral and Enteral Nutrition (A.S.P.E.N.). JPEN J Parenter Enteral Nutr. 2016;40(2):159–211.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
    `Cederholm T, Jensen GL, Correia MITD, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. Clin Nutr. 2019;38(1):1–9.`,
    `Casaer MP, Mesotten D, Hermans G, et al. Early versus late parenteral nutrition in critically ill adults. N Engl J Med. 2011;365(6):506–517.`,
    `Harvey SE, Parrott F, Harrison DA, et al. Trial of the route of early nutritional support in critically ill adults (CALORIES). N Engl J Med. 2014;371(18):1673–1684.`,
    `da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178–195.`,
    `Pironi L, Arends J, Baxter J, et al. ESPEN endorsed recommendations: definition and classification of intestinal failure in adults. Clin Nutr. 2015;34(2):171–180.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World J Surg. 2019;43(3):659–695.`,
    `World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Geneva: WHO; 2013.`,
    `Heyland D, Muscedere J, Wischmeyer PE, et al. A randomized trial of glutamine and antioxidants in critically ill patients (REDOXS). N Engl J Med. 2013;368(16):1489–1497.`,
    `Reignier J, Boisramé-Helms J, Brisard L, et al. Enteral versus parenteral early nutrition in ventilated adults with shock: a randomised, controlled, multicentre, open-label, parallel-group study (NUTRIREA-2). Lancet. 2018;391(10116):133–143.`,
    `Fivez T, Kerklaan D, Mesotten D, et al. Early versus late parenteral nutrition in critically ill children (PEPaNIC). N Engl J Med. 2016;374(12):1111–1122.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old woman is admitted for elective right hemicolectomy for caecal carcinoma. Her usual weight was 68 kg and she now weighs 58 kg after 5 months of anorexia. BMI is 21 kg/m2, CRP is 35 mg/L and serum albumin is 31 g/L. Using the GLIM criteria, which is the best interpretation?`,
      options: [
        `She is not malnourished because her BMI is above 20 kg/m2`,
        `She has severe malnutrition: weight loss above 10% within 6 months with disease-related inflammation`,
        `She has moderate malnutrition because albumin is between 30 and 35 g/L`,
        `Malnutrition cannot be diagnosed without measuring muscle mass by CT`,
        `She is at risk but malnutrition can only be confirmed after a 3-day food chart`,
      ],
      correctAnswer: 1,
      explanation: `She has lost 10 kg of 68 kg (about 15%) within 6 months, which is a phenotypic criterion and grades as severe; cancer-related inflammation (raised CRP) is an aetiological criterion. GLIM needs one of each, so severe malnutrition is diagnosed. A normal BMI does not exclude malnutrition when other phenotypic criteria are met. Albumin is not a GLIM criterion. Muscle mass measurement is only one of three phenotypic options, and a food chart is not required when inflammation is present.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old man with a 7-week history of vomiting from pyloric stenosis due to peptic ulcer disease weighs 47 kg (BMI 15.8 kg/m2). He has eaten almost nothing for 12 days. A nasojejunal tube is placed endoscopically. What is the most appropriate initial feeding plan?`,
      options: [
        `Full target feed at 30 kcal/kg/day from the start to reverse catabolism quickly`,
        `Start at 20 kcal/kg/day and increase to target within 24 hours`,
        `Delay all feeding until potassium, phosphate and magnesium have been fully normal for 3 days`,
        `Thiamine before feeding, start at no more than 10 kcal/kg/day with potassium, phosphate and magnesium, and increase over 4–7 days`,
        `Start total parenteral nutrition because jejunal feeding is unsafe in refeeding risk`,
      ],
      correctAnswer: 3,
      explanation: `BMI below 16 and negligible intake for more than 10 days each place him at high refeeding risk by NICE criteria. Safe practice is thiamine and B vitamins before feeding, a starting dose of no more than 10 kcal/kg/day, electrolyte supplementation from the outset and gradual increase over 4–7 days with daily monitoring. Full or rapidly advanced feeding provokes hypophosphataemia. Feeding should not be postponed until electrolytes are perfect. PN carries the same refeeding risk plus line hazards and is not indicated when the jejunum is accessible.`,
    },
    {
      id: 'q3',
      question: `A fine-bore nasogastric tube is passed in a drowsy 70-year-old man after a stroke. The nurse cannot obtain any aspirate despite repositioning the patient and waiting. What is the correct next step before feeding?`,
      options: [
        `Request a chest X-ray to confirm the tube position`,
        `Inject 20 mL of air and auscultate over the epigastrium`,
        `Begin feeding at a slow rate and watch for coughing`,
        `Flush the tube with 50 mL of water and observe for respiratory distress`,
        `Test the tube contents with blue litmus paper`,
      ],
      correctAnswer: 0,
      explanation: `When no aspirate can be obtained, or the pH is above 5.5, a chest X-ray interpreted by a competent person is required before anything is put down the tube. The whoosh test is unreliable because air in the airway or oesophagus can produce similar sounds, and absence of coughing is not reassuring in drowsy patients with poor cough reflexes. Flushing water or starting a slow feed before confirmation risks instilling fluid into the lung. Litmus paper does not measure pH accurately enough and is not acceptable.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old man has a laparotomy for typhoid ileal perforation with primary repair. On the first postoperative day he is alert, haemodynamically stable, has no nausea and has no bowel sounds. What is the most appropriate nutritional plan?`,
      options: [
        `Keep nil by mouth until flatus is passed, with intravenous dextrose-saline`,
        `Start total parenteral nutrition to protect the repair`,
        `Insert a nasojejunal tube and feed beyond the repair`,
        `Keep nil by mouth for 5 days and then start oral fluids`,
        `Allow oral fluids and progress to diet as tolerated, with oral supplements if intake is poor`,
      ],
      correctAnswer: 4,
      explanation: `Early oral feeding after bowel repair or anastomosis is safe in stable patients and is associated with fewer infections and shorter stays; bowel sounds and flatus are not prerequisites. Prolonged nil by mouth adds catabolism with no protective benefit to the repair. PN is not indicated in a patient whose gut can be used. A nasojejunal tube adds discomfort and cost without benefit in a patient who can drink. Watch for vomiting and distension, and slow down if intolerance develops.`,
    },
    {
      id: 'q5',
      question: `A patient on parenteral nutrition through a non-tunnelled internal jugular catheter for 10 days develops rigors when the new bag is connected, with a temperature of 39.2°C and a rise in blood glucose from 8 to 16 mmol/L. There is no other clinical source. Which is the most appropriate immediate action?`,
      options: [
        `Increase the insulin infusion and continue PN unchanged`,
        `Give paracetamol and repeat observations in 4 hours`,
        `Take paired blood cultures from the catheter and a peripheral vein, start empirical antibiotics and plan catheter removal`,
        `Flush the catheter with heparin and continue PN through it`,
        `Stop the lipid component only, because it causes febrile reactions`,
      ],
      correctAnswer: 2,
      explanation: `Rigors on connecting the bag, fever and new hyperglycaemia strongly suggest catheter-related bloodstream infection. Paired cultures confirm the diagnosis, empirical antibiotics are started, and a short-term non-tunnelled catheter should generally be removed, particularly in a septic patient. Treating the glucose alone ignores the cause. Waiting with antipyretics delays treatment of possible bacteraemia. Heparin flushing does not treat infection. Lipid reactions are uncommon and would not explain this pattern linked to the line.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old woman has a small bowel enterocutaneous fistula 10 days after adhesiolysis. The output is 1,400 mL/day, she is thirsty and drinks several litres of water and tea daily, and her serum sodium is 129 mmol/L. Which intervention will most directly reduce her fluid and sodium losses?`,
      options: [
        `Restrict oral hypotonic fluids and give an oral rehydration solution with about 90 mmol/L sodium or more`,
        `Encourage her to drink more water to correct her thirst`,
        `Start a high-fibre polymeric feed orally`,
        `Give intravenous albumin to correct the low oncotic pressure`,
        `Urgent re-laparotomy to close the fistula`,
      ],
      correctAnswer: 0,
      explanation: `Hypotonic fluids such as water and tea draw sodium into the proximal bowel lumen and increase output and sodium loss. Restricting them and using a high-sodium oral rehydration solution, with IV fluids and drugs such as PPIs and loperamide, reduces losses. Drinking more water worsens hyponatraemia. Fibre does not reduce high proximal output. Albumin does not address losses. Early re-laparotomy in a hostile abdomen carries high morbidity; definitive surgery is delayed until sepsis is controlled and nutrition restored.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man has predicted severe acute alcoholic pancreatitis. He is haemodynamically stable after resuscitation on day two, with moderate nausea. What is the recommended nutritional approach?`,
      options: [
        `Nil by mouth and total parenteral nutrition to rest the pancreas`,
        `Nil by mouth for at least 7 days, then a fat-free diet`,
        `Parenteral nutrition with high-dose intravenous glutamine`,
        `Surgical feeding jejunostomy at early laparotomy`,
        `Early enteral nutrition through a nasogastric tube, using a nasojejunal tube if gastric feeding is not tolerated`,
      ],
      correctAnswer: 4,
      explanation: `In severe acute pancreatitis, early enteral feeding within 24–72 hours reduces infections, organ failure and mortality compared with PN. Nasogastric feeding is generally as safe as nasojejunal feeding, which is reserved for gastric intolerance. "Resting the pancreas" with prolonged nil by mouth and PN is outdated. High-dose glutamine has no proven role and may harm unstable patients. Early laparotomy in acute pancreatitis is harmful and is not done merely to place a feeding tube.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old man is 6 days into parenteral nutrition after a complicated laparotomy. His albumin has fallen from 30 to 24 g/L despite delivery of full energy and protein targets. CRP is 210 mg/L. What is the most likely explanation of the falling albumin?`,
      options: [
        `The PN prescription contains too little protein`,
        `The acute inflammatory response and fluid redistribution, rather than inadequate feeding`,
        `Liver failure caused by parenteral nutrition`,
        `Protein-losing enteropathy`,
        `Laboratory error, because albumin rises within days of feeding`,
      ],
      correctAnswer: 1,
      explanation: `Albumin is a negative acute-phase reactant with a half-life of about 20 days. During severe inflammation, hepatic synthesis is reprogrammed towards acute-phase proteins, capillary leak redistributes albumin and fluid dilutes it, so the level falls whatever the nutritional intake. A high CRP supports this. Increasing protein would not raise albumin quickly. PN-associated liver disease usually presents with raised liver enzymes and cholestasis, not isolated hypoalbuminaemia. Albumin does not rise quickly with feeding.`,
    },
    {
      id: 'q9',
      question: `On the third day of enteral feeding, a severely malnourished 35-year-old woman with a chronic fistula becomes breathless and confused with ankle oedema. Serum phosphate is 0.28 mmol/L, potassium 3.0 mmol/L and magnesium 0.5 mmol/L. What is the most appropriate management?`,
      options: [
        `Continue the feed at the same rate and give oral phosphate only`,
        `Stop all nutrition for 7 days`,
        `Increase the feed rate to provide more phosphate`,
        `Reduce the feed rate, give intravenous phosphate, potassium, magnesium and thiamine, and monitor in a high-dependency setting`,
        `Give intravenous furosemide and continue full feeding`,
      ],
      correctAnswer: 3,
      explanation: `This is established refeeding syndrome with severe hypophosphataemia, hypokalaemia, hypomagnesaemia, fluid retention and confusion. Management is to reduce (not stop indefinitely) energy delivery, replace phosphate intravenously with potassium and magnesium, give thiamine and monitor closely, with cardiac and respiratory support as needed. Oral phosphate alone is too slow and poorly tolerated at this severity. Stopping nutrition for a week adds starvation. Increasing feeds worsens the shift. Diuretics alone ignore the electrolyte emergency.`,
    },
    {
      id: 'q10',
      question: `A 66-year-old man is to undergo elective subtotal oesophagectomy for a lower third adenocarcinoma. He is moderately malnourished and can swallow soft food. Which perioperative nutritional measure is most strongly supported?`,
      options: [
        `Total parenteral nutrition for 14 days before surgery`,
        `Postoperative nil by mouth with intravenous fluids alone for 10 days`,
        `Placement of a feeding jejunostomy or nasojejunal tube at operation for early postoperative enteral feeding`,
        `High-dose intravenous glutamine during the ICU stay`,
        `Routine postoperative gastrostomy`,
      ],
      correctAnswer: 2,
      explanation: `After major upper gastrointestinal surgery, early postoperative enteral feeding via a needle catheter jejunostomy or nasojejunal tube is recommended by ESPEN, especially in malnourished patients, because oral intake will be limited for days or longer. Preoperative PN is reserved for severe malnutrition when enteral routes fail; he can swallow, so ONS are preferred. Prolonged intravenous fluids alone worsen catabolism. High-dose glutamine is not recommended. A gastrostomy is unsuitable because the stomach becomes the conduit.`,
    },
    {
      id: 'q11',
      question: `A 72-year-old woman with advanced dementia, bedbound and no longer recognising her family, has recurrent aspiration pneumonia and poor oral intake. Her son asks for a PEG tube to stop the aspiration. What is the best advice?`,
      options: [
        `PEG will prevent further aspiration and should be inserted urgently`,
        `PEG is unlikely to prolong life or prevent aspiration; careful hand feeding focused on comfort is generally recommended`,
        `A surgical gastrostomy is safer than PEG and will solve the problem`,
        `Long-term parenteral nutrition should be started instead`,
        `A nasojejunal tube should be placed permanently`,
      ],
      correctAnswer: 1,
      explanation: `In advanced dementia, tube feeding has not been shown to prolong survival, prevent aspiration pneumonia or heal pressure ulcers, and PEG carries significant early mortality; careful hand feeding with attention to comfort is recommended, after a goals-of-care discussion. Aspiration of oral secretions and refluxed feed continues with a gastrostomy, whether endoscopic or surgical. Long-term PN adds line risks with no benefit. A nasojejunal tube is uncomfortable, frequently dislodged and does not change the prognosis.`,
    },
    {
      id: 'q12',
      question: `A 4-year-old child weighing 16 kg needs nutrition support after a laparotomy for intussusception with bowel resection. Using the Holliday–Segar method, what is the approximate maintenance fluid requirement?`,
      options: [
        `800 mL/day`,
        `1,000 mL/day`,
        `1,100 mL/day`,
        `1,200 mL/day`,
        `1,300 mL/day`,
      ],
      correctAnswer: 4,
      explanation: `Holliday–Segar gives 100 mL/kg for the first 10 kg (1,000 mL) plus 50 mL/kg for the next 10 kg; 6 kg times 50 mL is 300 mL, totalling 1,300 mL/day. The figure of 1,000 mL counts only the first 10 kg. 1,100 and 1,200 mL arise from using 20 or 30 mL/kg for the second band in error. 800 mL is the result of using 50 mL/kg for all 16 kg. Feed and drug volumes, losses and the clinical state then modify the figure.`,
    },
    {
      id: 'q13',
      question: `A 29-year-old woman at 11 weeks' gestation with hyperemesis gravidarum has vomited for 3 weeks and is admitted dehydrated. She is to receive intravenous 5% dextrose with saline. What must be given first?`,
      options: [
        `Intravenous thiamine`,
        `Intravenous iron`,
        `Oral folic acid 5 mg`,
        `Intravenous albumin`,
        `Intravenous vitamin K`,
      ],
      correctAnswer: 0,
      explanation: `Prolonged vomiting depletes thiamine, and glucose infusion increases demand, which can precipitate Wernicke's encephalopathy with permanent neurological damage and fetal and maternal harm. Thiamine should be given before or with dextrose-containing fluids. Folic acid is important in pregnancy but is not the urgent priority before dextrose. Iron and vitamin K have no immediate role. Albumin does not treat dehydration or nutritional deficiency. Electrolytes, including potassium and magnesium, also need correction.`,
    },
    {
      id: 'q14',
      question: `A 60-kg patient needs parenteral nutrition, and the only available venous access is a peripheral cannula in the forearm. Which feature of peripheral parenteral nutrition is correct?`,
      options: [
        `Standard central PN solutions can be given peripherally if the infusion is slow`,
        `It can provide full requirements for several months`,
        `It requires a low-osmolarity solution (below about 850–900 mOsm/L), usually lipid-rich, for short-term use`,
        `It eliminates the risk of thrombophlebitis`,
        `It is preferred to enteral nutrition when the gut is functional`,
      ],
      correctAnswer: 2,
      explanation: `Peripheral veins tolerate solutions only up to roughly 850–900 mOsm/L, so peripheral PN uses dilute, lipid-rich mixtures and is suitable only for short periods, typically up to 1–2 weeks. Slowing the infusion does not reduce the osmolarity at the vein wall. Peripheral PN usually cannot meet full requirements for prolonged periods. Thrombophlebitis remains common, so sites are changed often. Enteral nutrition remains preferred whenever the gut is functional.`,
    },
    {
      id: 'q15',
      question: `A ventilated trauma patient receiving enteral feed has a gastric residual volume of 250 mL at 6 hours, with a soft abdomen, no vomiting and normal stools. What is the most appropriate action?`,
      options: [
        `Stop the feed for 24 hours`,
        `Change to total parenteral nutrition`,
        `Replace the tube with a nasojejunal tube immediately`,
        `Continue the feed at the current rate with head-of-bed elevation and clinical monitoring`,
        `Reduce the feed to 10 mL per hour permanently`,
      ],
      correctAnswer: 3,
      explanation: `Residual volumes below 500 mL without other signs of intolerance should not lead to stopping feeds; routine GRV monitoring is no longer recommended by ASPEN/SCCM because it reduces delivered nutrition without preventing pneumonia. Continue the feed with head-up positioning and clinical review. Stopping the feed, reducing it to trophic levels or converting to PN are unnecessary. Post-pyloric feeding or prokinetics are considered only when there is genuine intolerance or high aspiration risk.`,
    },
    {
      id: 'q16',
      question: `A 26-year-old man with 45% total body surface area flame burns is admitted. Resuscitation is under way and he is haemodynamically stable at 6 hours. What is the best nutritional strategy?`,
      options: [
        `Withhold feeding for 72 hours until fluid shifts have settled`,
        `Start parenteral nutrition as the primary route`,
        `Oral clear fluids only for the first week`,
        `Begin nasogastric enteral feeding within hours with high protein provision (about 1.5–2.0 g/kg/day)`,
        `Start a low-protein feed to avoid uraemia`,
      ],
      correctAnswer: 3,
      explanation: `Major burns cause the most intense and prolonged hypermetabolism in surgery. Early enteral feeding, started within hours by nasogastric tube once resuscitation is under way, blunts hypermetabolism, preserves gut integrity and reduces infection. High protein (about 1.5–2.0 g/kg/day) is needed. Delaying feeding for days worsens catabolism. PN is reserved for those who cannot be fed enterally. Clear fluids provide no nutrition. Protein restriction is wrong; renal function is supported with adequate fluids.`,
    },
    {
      id: 'q17',
      question: `A patient with a long-standing PEG tube presents because the tube no longer rotates or advances, the feed leaks around it and there is a tender swelling at the site. Endoscopy shows mucosa growing over the internal bumper. What is the most important preventive measure for this complication?`,
      options: [
        `Avoiding excessive tension on the external fixator and regular rotation and advancement of the tube once the tract has formed`,
        `Routine replacement of the tube every 2 weeks`,
        `Using a wider-bore tube at insertion`,
        `Prophylactic antibiotics at the time of insertion`,
        `Bolus rather than continuous feeding`,
      ],
      correctAnswer: 0,
      explanation: `This is buried bumper syndrome: the internal bumper migrates into the gastric wall because of excessive traction between internal and external fixators. Prevention is to keep the external fixator loose (with a small gap), and to rotate and advance the tube regularly once the tract has matured. Routine replacement every 2 weeks is unnecessary and risky. Tube size is not the main factor. Prophylactic antibiotics reduce peristomal infection, not buried bumper. Feeding method does not cause bumper migration.`,
    },
    {
      id: 'q18',
      question: `A 47-year-old woman with a high-output jejunostomy needs parenteral nutrition for an expected 2–3 weeks. Three-chamber commercial PN bags are available on the ward. Which statement about their use is correct?`,
      options: [
        `They contain all required vitamins and trace elements`,
        `They can be infused through a peripheral cannula at full strength`,
        `Vitamins and trace elements must be added or given separately, or deficiency will develop`,
        `Lipid must not be given for at least 2 weeks`,
        `The PN lumen can be used for blood sampling if flushed afterwards`,
      ],
      correctAnswer: 2,
      explanation: `Commercial multichamber bags contain amino acids, glucose, lipid and some electrolytes but not vitamins or trace elements, which must be added aseptically or given separately; omission causes deficiencies such as thiamine and zinc deficiency, especially with high GI losses. Most standard central bags are too hyperosmolar for peripheral veins. Lipid is generally included from the start to supply energy and essential fatty acids. The PN lumen should be dedicated, not used for sampling, to reduce infection.`,
    },
    {
      id: 'q19',
      question: `A 52-year-old man has had 220 cm of small bowel resected for mesenteric ischaemia, leaving about 80 cm of jejunum ending in an end jejunostomy. The colon has been removed. What is the most likely long-term nutritional outcome?`,
      options: [
        `Full oral nutrition within 2 weeks without supplements`,
        `Oral diet with vitamin B12 injections only`,
        `Need for a low-fat diet only`,
        `Intestinal adaptation within one month allowing normal diet`,
        `Probable long-term dependence on parenteral nutrition and/or intravenous fluids`,
      ],
      correctAnswer: 4,
      explanation: `With an end jejunostomy, remaining small bowel of less than about 100 cm usually means type III intestinal failure requiring long-term parenteral nutrition and/or fluids, because there is no colon to absorb fluid and salvage energy. Full oral autonomy within weeks is unrealistic. B12 replacement will be needed but is not sufficient. Fat restriction matters more when the colon is present (oxalate stones). Intestinal adaptation occurs over 1–2 years and is limited without a colon.`,
    },
    {
      id: 'q20',
      question: `A 48-year-old patient with a poorly controlled fistula is receiving parenteral nutrition containing glucose at 7 mg/kg/min and no lipid. After 3 weeks his transaminases are rising, ultrasound shows a fatty liver, and his PaCO2 is high as he fails to wean from the ventilator. What is the most appropriate change?`,
      options: [
        `Increase the glucose infusion to improve energy delivery`,
        `Reduce the glucose load, introduce a lipid emulsion and review total energy against requirements`,
        `Stop all nutrition until the liver tests normalise`,
        `Add intravenous albumin`,
        `Change to a pure soybean lipid emulsion at 3 g/kg/day`,
      ],
      correctAnswer: 1,
      explanation: `Glucose above about 4–5 mg/kg/min exceeds oxidative capacity, causing lipogenesis, hepatic steatosis and excess carbon dioxide production, which hampers weaning. Reducing glucose, using lipid to supply part of the energy, and avoiding overfeeding are correct. Increasing glucose worsens all problems. Stopping nutrition entirely adds starvation. Albumin does not address overfeeding. Lipid above about 1.5 g/kg/day is excessive, and pure soybean emulsions are associated with more liver dysfunction than mixed emulsions.`,
    },
    {
      id: 'q21',
      question: `A 68-year-old woman with a body mass index of 17.5 kg/m2 and 12% weight loss in 6 months is listed for elective pancreaticoduodenectomy for a periampullary tumour. Bilirubin is normal after stenting and she can eat. What is the best preoperative plan?`,
      options: [
        `Proceed with surgery without delay; nutrition can be addressed afterwards`,
        `Give intravenous albumin before surgery to raise the serum level`,
        `Provide oral nutritional supplements (ideally including immunonutrition) for about 7–14 days before surgery, delaying the operation if needed`,
        `Give 14 days of total parenteral nutrition before surgery`,
        `Cancel surgery because she is too malnourished for a resection`,
      ],
      correctAnswer: 2,
      explanation: `Her weight loss above 10–15% within 6 months and BMI below 18.5 kg/m2 indicate severe nutritional risk by ESPEN criteria. She should receive 7–14 days of preoperative nutrition support, using the oral route because she can eat, and perioperative immunonutrition is recommended in malnourished patients undergoing major cancer surgery. Albumin infusion does not feed her. PN is reserved for those who cannot be fed enterally. Malnutrition is a modifiable risk, not a reason to abandon curative surgery.`,
    },
    {
      id: 'q22',
      question: `A 58-year-old man with a fine-bore nasogastric tube on a surgical ward develops 6 loose stools a day on the fourth day of feeding. He is receiving intravenous ceftriaxone and metronidazole, lactulose and a liquid potassium supplement. What is the most appropriate first step?`,
      options: [
        `Stop the feed and start parenteral nutrition`,
        `Give loperamide immediately and continue all drugs`,
        `Change to an elemental formula`,
        `Replace the tube with a nasojejunal tube`,
        `Review and stop unnecessary drugs such as lactulose, send stool for Clostridioides difficile and continue feeding`,
      ],
      correctAnswer: 4,
      explanation: `Diarrhoea in tube-fed patients is most often due to drugs (antibiotics, laxatives, hyperosmolar or sorbitol-containing liquids) or infection, especially C. difficile, rather than the feed. The first step is to rationalise drugs, send stool and continue feeding while correcting fluids. Stopping the feed and starting PN is unnecessary. Antidiarrhoeal drugs should not be given until infection is excluded. An elemental feed is costly and rarely needed. Post-pyloric feeding does not address the causes.`,
    },
    {
      id: 'q23',
      question: `A 3-year-old child with severe acute malnutrition (oedematous) and a large perianal abscess is admitted. After treating hypoglycaemia and hypothermia and giving antibiotics, how should nutrition be started?`,
      options: [
        `Ready-to-use therapeutic food in full portions from the first day`,
        `F-75 formula in small, frequent feeds in the stabilisation phase, moving to F-100 or RUTF in rehabilitation`,
        `Intravenous dextrose 10% at full maintenance plus normal saline boluses`,
        `F-100 formula at 200 kcal/kg/day immediately`,
        `Parenteral nutrition through a central line`,
      ],
      correctAnswer: 1,
      explanation: `WHO protocols for severe acute malnutrition begin with F-75, a low-protein, low-sodium formula given in small, frequent feeds during stabilisation, because these children have depleted intracellular electrolytes and weak hearts and are prone to refeeding syndrome and heart failure. F-100 or RUTF follows in the rehabilitation phase once appetite returns and oedema resolves. Starting high-energy feeds early is dangerous. Large IV fluid and sodium loads risk heart failure. PN is not indicated.`,
    },
    {
      id: 'q24',
      question: `A 63-year-old man with septic shock after anastomotic leak is on escalating noradrenaline (0.5 microgram/kg/min) with a rising lactate of 6 mmol/L on the day of relaparotomy. He was well nourished before admission. What is the best nutritional plan at this stage?`,
      options: [
        `Defer full enteral feeding until shock is controlled, then start low-dose enteral nutrition and advance gradually`,
        `Start full-target enteral feeding into the jejunum immediately`,
        `Start full-target parenteral nutrition immediately at 35 kcal/kg/day`,
        `Give an arginine-enriched immunonutrition formula at full rate`,
        `Withhold all nutrition for 3 weeks`,
      ],
      correctAnswer: 0,
      explanation: `In uncontrolled shock with escalating vasopressors and rising lactate, enteral feeding risks non-occlusive bowel ischaemia, so EN is delayed until shock is controlled, then started at low dose and advanced. Full early jejunal feeding is dangerous in this state. Early full PN in a well-nourished patient risks overfeeding, and early supplemental PN increased infections in EPaNIC. Arginine-enriched formulas are not recommended in septic shock. Withholding nutrition for weeks causes avoidable lean tissue loss; supplemental PN is considered after about a week if EN fails.`,
    },
    {
      id: 'q25',
      question: `A 31-year-old man has had nothing by mouth for 5 days after a laparotomy for abdominal trauma. He was well nourished. On day five he has a prolonged ileus but is expected to tolerate oral intake within the next 2–3 days. What is the most appropriate plan?`,
      options: [
        `Start total parenteral nutrition immediately through a new central line`,
        `Insert a surgical feeding jejunostomy at a second operation`,
        `Give intravenous albumin daily until oral intake resumes`,
        `Continue intravenous fluids with daily review, and start enteral or oral feeding as soon as the ileus resolves`,
        `Give peripheral parenteral nutrition for 4 weeks`,
      ],
      correctAnswer: 3,
      explanation: `In a previously well-nourished patient expected to resume eating within a total of about 7 days, PN brings line and metabolic risks without clear benefit; guidelines advise withholding PN for about 7 days in well-nourished patients. Continue fluids, correct electrolytes, review daily and feed enterally as soon as possible. A second operation purely for feeding access is unjustified. Albumin does not provide nutrition. Four weeks of peripheral PN is inappropriate when recovery is expected within days.`,
    },
  ],
};

export default article;
