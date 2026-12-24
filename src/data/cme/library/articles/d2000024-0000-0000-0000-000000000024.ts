import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Nutrition in Surgery: Assessment, Metabolic Response and Nutritional Support",
  overview: `Every surgeon operates on a patient's metabolism as well as on an organ. A well-fed patient heals an anastomosis, fights off a wound infection and walks out of hospital; a starved one leaks, becomes septic, develops pressure injuries and pneumonia, and stays on the ward for weeks. Malnutrition is common at admission to surgical wards, it is frequently missed, and it often worsens during the hospital stay because patients are kept nil by mouth for investigations, operations and ileus that nobody questions. In Nigerian teaching hospitals the problem is magnified by late presentation: patients arrive with long-standing gastric outlet obstruction, oesophageal cancer, enterocutaneous fistulae, chronic osteomyelitis, extensive burns or advanced malignancy after weeks or months of poor intake, often having exhausted their money before reaching a specialist.

This lecture is written for medical students on the Surgery 2 posting, for house officers who write the daily ward orders and for junior residents preparing for the WACS and NPMCN Part I examinations. It begins with the physiology of energy and protein metabolism, the changes of simple starvation and the very different metabolic response to surgery, injury and sepsis, because nutritional decisions only make sense once these are understood. It then covers nutritional screening and assessment, including the tools a house officer can apply at the bedside and the Global Leadership Initiative on Malnutrition (GLIM) criteria, and explains why serum albumin is a marker of illness rather than of nutrition.

The practical core of the lecture is the planning of nutritional support: estimating energy, protein, fluid and micronutrient requirements; preoperative optimisation and prehabilitation; modern fasting rules and carbohydrate loading; early postoperative feeding within enhanced recovery pathways; the choice between oral supplements, tube feeding and parenteral nutrition; and the prescription, monitoring and complications of each. Refeeding syndrome is given a section of its own because it kills patients who are fed enthusiastically after a period of starvation. Specific surgical problems are then discussed: enterocutaneous fistula, short bowel syndrome, acute pancreatitis, burns and trauma, liver and kidney disease, obesity and cancer cachexia. Children, older adults and pregnant women are considered separately, and the final sections address practice where commercial feeds, parenteral nutrition and dietitians are scarce, including the safe use of kitchen-prepared feeds.`,
  learningObjectives: [
    "Define malnutrition, undernutrition, cachexia, sarcopenia and nutritional risk, and explain why malnutrition increases postoperative morbidity and mortality.",
    "Describe the metabolic changes of simple starvation and contrast them with the neuroendocrine, inflammatory and metabolic response to surgery, trauma and sepsis.",
    "Screen and assess a surgical patient for malnutrition using history, examination, anthropometry, validated tools (MUST, NRS-2002, SGA) and the GLIM criteria, and interpret laboratory markers correctly.",
    "Estimate energy, protein, fluid, electrolyte and micronutrient requirements for adult and paediatric surgical patients, and calculate nitrogen balance.",
    "Plan preoperative nutritional optimisation, modern preoperative fasting and carbohydrate loading, and early postoperative feeding within an enhanced recovery pathway.",
    "Select the appropriate route of nutritional support (oral, enteral tube or parenteral), choose a feeding tube, and prescribe, monitor and troubleshoot enteral and parenteral nutrition.",
    "Identify patients at risk of refeeding syndrome and prevent, recognise and treat it.",
    "Manage the nutritional aspects of enterocutaneous fistula, short bowel syndrome, acute pancreatitis, burns, trauma, liver and kidney disease, obesity and cancer cachexia.",
    "Adapt nutritional care to children, older adults and pregnant women, and to resource-limited settings, including safe preparation of kitchen-blended tube feeds.",
  ],
  sections: [
    {
      title: "Definitions and Why Nutrition Matters in Surgery",
      content: `**Malnutrition** is a state resulting from lack of intake or uptake of nutrition that leads to altered body composition (decreased fat-free mass) and body cell mass, causing diminished physical and mental function and impaired clinical outcome from disease. In surgical practice the word almost always means **undernutrition**, although overnutrition (obesity) and specific micronutrient deficiencies are also forms of malnutrition and frequently coexist with undernutrition, for example in the obese patient with sarcopenia after a long illness.

Several related terms must be used precisely:

| Term | Definition | Surgical relevance |
|---|---|---|
| Undernutrition | Deficient intake or absorption of energy, protein or both, with loss of body mass | Commonest form in surgical wards; impairs healing and immunity |
| Nutritional risk | Likelihood that nutritional status will worsen or that poor nutrition will worsen outcome | Identified by screening; triggers assessment and a plan |
| Cachexia | Multifactorial syndrome of weight and muscle loss driven by inflammation, not fully reversed by feeding | Cancer, chronic sepsis, heart and kidney failure |
| Sarcopenia | Loss of skeletal muscle mass and strength or function | Older adults, cancer; predicts complications and mortality |
| Frailty | Reduced physiological reserve across systems | Overlaps with sarcopenia; predicts poor surgical outcome |
| Disease-related malnutrition with inflammation | GLIM aetiological category for acute illness or injury and chronic inflammatory disease | Most surgical patients with sepsis, cancer or trauma |
| Starvation-related malnutrition | Pure deficit of intake without inflammation | Benign obstruction, poverty, anorexia nervosa |

**Nutritional support** is the provision of nutrients by any route to a patient who cannot meet requirements from a normal diet: fortified food and oral nutritional supplements, enteral tube feeding, or parenteral nutrition.`,
      subsections: [
        {
          title: "Burden in surgical patients",
          content: `Studies across Europe, North America, Asia and Africa consistently find that a substantial minority of patients admitted for surgery are malnourished or at nutritional risk, with higher rates in older patients, patients with gastrointestinal cancer and patients with long-standing obstruction or sepsis. Rates rise further during admission, because illness, fasting for procedures, pain, nausea and unpalatable hospital food all reduce intake. Nigerian hospital studies have similarly reported that malnutrition is common among surgical inpatients and is under-recognised, but figures vary widely with the tool used and the population studied, so no single local prevalence figure should be quoted as definitive.

The association between weight loss and surgical death has been known for nearly a century. Studley, writing in 1936 about patients having surgery for chronic peptic ulcer, showed that those who had lost more than about a fifth of their body weight had a dramatically higher operative mortality than those who had not. That observation has been confirmed repeatedly with modern tools: malnutrition independently predicts wound infection, anastomotic leak, pneumonia, pressure injury, longer hospital stay, readmission, higher cost and death.`,
        },
        {
          title: "How malnutrition harms the surgical patient",
          content: `- **Impaired wound and anastomotic healing**: collagen synthesis needs amino acids, vitamin C, zinc, iron and adequate perfusion; the fibroblast and the enterocyte are among the first casualties of protein deficiency.
- **Immune dysfunction**: reduced lymphocyte count and function, impaired neutrophil killing and complement activity, and loss of gut barrier integrity predispose to wound, chest and line infections.
- **Respiratory muscle weakness**: diaphragmatic and intercostal muscle loss reduces cough strength and vital capacity, causing atelectasis, pneumonia and difficult weaning from ventilation.
- **Cardiac and renal effects**: myocardial mass falls, and severe starvation causes bradycardia, hypotension and reduced renal concentrating ability.
- **Skin and soft tissue**: thin skin and loss of subcutaneous padding cause pressure injuries, wound dehiscence and incisional hernia.
- **Gastrointestinal effects**: villous atrophy, reduced enzyme secretion and slowed motility worsen tolerance of feeding, creating a vicious circle.
- **Psychological effects**: apathy, depression and fatigue reduce mobilisation and engagement with rehabilitation.
- **Pharmacological effects**: low albumin and altered body composition change the distribution of highly protein-bound and lipid-soluble drugs.`,
        },
      ],
    },
    {
      title: "Physiology of Energy and Protein Metabolism",
      content: `The body needs energy to maintain membrane pumps, protein synthesis, organ work and temperature, and to support physical activity. **Resting energy expenditure** (REE) accounts for most daily expenditure in a hospitalised patient; in a healthy adult it is roughly 20–25 kcal/kg/day, and total expenditure including activity is higher. Energy is provided by three macronutrients:

| Substrate | Energy yield | Body store in a 70 kg adult (approximate) | Notes |
|---|---|---|---|
| Carbohydrate (glucose) | About 4 kcal/g (dextrose monohydrate in IV solutions 3.4 kcal/g) | Liver and muscle glycogen, a few hundred grams, lasting under a day of fasting | Brain, red cells and renal medulla depend on glucose |
| Fat | About 9 kcal/g | Adipose tissue, many kilograms; the main energy reserve | Fatty acids cannot be converted to glucose |
| Protein | About 4 kcal/g | Body protein, mostly skeletal muscle; every gram is functional | No storage form; loss means loss of function |

**Protein** is not a storage fuel. Every gram lost comes from muscle, gut, immune cells, plasma proteins or enzymes. Protein contains about 16% nitrogen, so 6.25 g of protein contains 1 g of nitrogen. Losing roughly a third to a half of body protein is incompatible with survival.

**Micronutrients** (vitamins and trace elements) are needed as cofactors in energy metabolism, antioxidant defence and tissue repair. Thiamine is essential for carbohydrate metabolism; zinc, vitamin C and vitamin A for wound healing; selenium for antioxidant enzymes; and phosphate, magnesium and potassium are the major intracellular ions whose demand rises sharply when anabolism begins.`,
      subsections: [
        {
          title: "The fed and the fasted state",
          content: `After a meal, insulin rises, glucose is taken up by muscle, liver and fat, glycogen is synthesised, fat is stored and amino acids are used for protein synthesis. In the early fasted state, insulin falls and glucagon rises: hepatic glycogenolysis maintains blood glucose for the first 12–24 hours, and adipose tissue begins to release free fatty acids.

Once glycogen is exhausted, glucose must be made by **gluconeogenesis** from lactate, glycerol and amino acids, mainly alanine and glutamine released from muscle. Early in fasting this costs a considerable amount of muscle protein each day.`,
        },
        {
          title: "Adaptation to simple starvation",
          content: `In uncomplicated starvation the body adapts within a few days to protect protein:

1. Insulin stays low and the liver converts fatty acids into **ketone bodies** (acetoacetate and beta-hydroxybutyrate).
2. The brain progressively switches to ketones as its main fuel, so the need for gluconeogenesis, and therefore for muscle breakdown, falls.
3. Resting energy expenditure falls, thyroid hormone activity decreases (low T3) and physical activity declines.
4. Urinary nitrogen loss falls to a fraction of its early level, so protein is conserved.

This adaptation allows a healthy, well-nourished adult to survive many weeks of total starvation, provided water is available. The key surgical point is that **adaptation to starvation is abolished by injury and inflammation**, which is why a septic or injured patient wastes far faster than a starving healthy person.`,
        },
      ],
    },
    {
      title: "The Metabolic Response to Surgery, Injury and Sepsis",
      content: `Surgery, trauma, burns and sepsis provoke a coordinated **neuroendocrine, inflammatory and metabolic response**. It evolved to mobilise substrate for healing and defence and to conserve salt and water after injury, but after major surgery or prolonged sepsis it becomes a major cause of muscle wasting and organ dysfunction.

The response is driven by afferent nerve signals from the injured area, by cytokines released from damaged tissue and immune cells (interleukin-1, interleukin-6, tumour necrosis factor-alpha) and by hypovolaemia, pain, hypoxia, acidosis and anxiety.

| Mediator | Change | Main metabolic effect |
|---|---|---|
| Cortisol | Rises | Muscle protein breakdown, gluconeogenesis, insulin resistance, anti-inflammatory effects |
| Catecholamines | Rise | Glycogenolysis, lipolysis, hyperglycaemia, tachycardia, raised metabolic rate |
| Glucagon | Rises | Gluconeogenesis and glycogenolysis |
| Insulin | Suppressed in the ebb phase, then normal or raised with tissue resistance | Hyperglycaemia despite insulin; impaired peripheral glucose uptake |
| Growth hormone and IGF-1 | GH rises, IGF-1 falls | Reduced anabolic effect |
| ADH (vasopressin) | Rises | Water retention, concentrated urine, hyponatraemia if hypotonic fluids are given |
| Aldosterone | Rises | Sodium retention and potassium loss |
| Interleukin-6 | Rises | Hepatic acute phase response; CRP rises, albumin and transferrin fall |`,
      subsections: [
        {
          title: "Ebb and flow phases",
          content: `Cuthbertson described two phases after injury:

- **Ebb phase** (first 24–48 hours): reduced metabolic rate, reduced cardiac output and tissue perfusion, hypothermia tendency and hyperglycaemia. Resuscitation, not feeding, is the priority.
- **Flow phase**: a hypermetabolic, catabolic state that may last days after elective surgery or weeks after major burns and sepsis. It has a catabolic part, with high energy expenditure and negative nitrogen balance, followed if recovery occurs by an anabolic part in which muscle and fat are rebuilt.

The magnitude of the response is proportional to the injury: it is modest after an inguinal hernia repair, moderate after colectomy, large after multiple trauma or peritonitis and greatest after major burns.`,
        },
        {
          title: "Consequences of the stress response",
          content: `- **Hypermetabolism**: energy expenditure rises, by a modest amount after elective surgery and much more after major burns; in many ventilated, sedated ICU patients the rise is smaller than older textbooks suggest.
- **Protein catabolism**: muscle protein is broken down to supply amino acids for acute phase proteins, immune cells and gluconeogenesis. Urinary nitrogen losses can be very large in sepsis and burns, and **this loss cannot be fully prevented by feeding**, only reduced.
- **Insulin resistance and stress hyperglycaemia**: glucose production continues even when glucose is infused, so overfeeding with glucose causes hyperglycaemia, fatty liver and excess carbon dioxide production.
- **Lipolysis**: fat becomes a major fuel, but ketogenesis is suppressed, so the protein-sparing adaptation of starvation does not occur.
- **Salt and water retention**: oliguria and weight gain from oedema after surgery are partly hormonal; excessive intravenous saline worsens gut oedema, ileus and anastomotic problems.
- **Acute phase response**: CRP, fibrinogen and ferritin rise; albumin, prealbumin and transferrin fall regardless of nutritional intake.

Modern perioperative care tries to **blunt the stress response** by minimally invasive surgery, regional anaesthesia, opioid-sparing analgesia, avoidance of prolonged fasting, carbohydrate loading, normothermia, goal-directed fluids and early feeding and mobilisation.`,
        },
        {
          title: "Starvation and stress compared",
          content: `| Feature | Simple starvation | Stress (injury, sepsis) |
|---|---|---|
| Resting energy expenditure | Falls | Rises |
| Insulin | Low | Raised but with resistance |
| Main fuel | Fat and ketones | Mixed; glucose and fat, with high protein turnover |
| Ketogenesis | Marked | Suppressed |
| Gluconeogenesis | Falls with adaptation | Persistently high, not suppressed by glucose |
| Protein breakdown | Falls with adaptation | Markedly increased |
| Urinary nitrogen | Low after adaptation | High |
| Response to feeding | Rapidly reverses deficit | Losses only partly reduced; treat the cause |
| Risk of refeeding syndrome | High when feeding restarts | Present if preceded by poor intake |`,
        },
      ],
    },
    {
      title: "Nutritional Screening and Assessment",
      content: `**Screening** is a rapid process, applied to every patient on admission and repeated weekly, to identify those at nutritional risk. **Assessment** is a fuller evaluation of those who screen positive, by a doctor, nurse or dietitian, to confirm and grade malnutrition, find its causes and plan support. National guidance such as NICE CG32 recommends screening all hospital inpatients on admission and all outpatients at their first clinic appointment.

A good nutritional history and examination remain the foundation:

- **Weight history**: usual weight, current weight and the time over which weight was lost. Unintentional loss of more than 10% in 3–6 months is significant; loose clothing, a belt tightened by several holes and relatives' observations help when no scale record exists.
- **Dietary intake**: appetite, number and size of meals, food avoided, dysphagia, odynophagia, vomiting, early satiety, abdominal pain after meals, diarrhoea or steatorrhoea, and the duration of reduced intake.
- **Disease factors**: obstruction, fistula, malabsorption, sepsis, cancer, chronic organ failure, previous gut resection.
- **Social and economic factors**: money for food, living alone, alcohol use, dentition, mental state, fasting for religious reasons.
- **Function**: ability to walk, climb stairs, care for self; handgrip strength where a dynamometer is available.
- **Examination**: temporal wasting, prominent clavicles and ribs, loss of buttock and thigh muscle, loss of the fat pads over the triceps, pedal oedema, angular stomatitis, glossitis, cheilosis, sparse hair, pressure injuries and poor wound healing.`,
      subsections: [
        {
          title: "Validated screening tools",
          content: `| Tool | Components | Interpretation |
|---|---|---|
| MUST (Malnutrition Universal Screening Tool) | BMI score, unintentional weight loss in 3–6 months, acute disease effect (no intake likely for more than 5 days) | Total 0 low risk; 1 medium risk; 2 or more high risk |
| NRS-2002 (Nutritional Risk Screening) | Impaired nutritional status score plus disease severity score, plus 1 point for age 70 years or over | A total of 3 or more means at risk; start a nutrition plan |
| SGA (Subjective Global Assessment) | History (weight, intake, symptoms, function, disease) and examination (fat, muscle, oedema) | A well nourished; B moderately malnourished; C severely malnourished |
| MNA-SF (Mini Nutritional Assessment short form) | Intake, weight loss, mobility, stress, neuropsychological problems, BMI or calf circumference | Designed for older adults |
| STAMP and PYMS | Diagnosis, intake, anthropometry | Paediatric screening tools |

For MUST, the BMI score is 0 for BMI above 20 kg/m², 1 for 18.5–20 and 2 for below 18.5; the weight loss score is 0 for less than 5%, 1 for 5–10% and 2 for more than 10%; the acute disease effect adds 2 points. When weight cannot be measured, mid-upper arm circumference (MUAC) can estimate BMI category: a MUAC under 23.5 cm suggests a BMI below 20 in adults.`,
        },
        {
          title: "The GLIM criteria",
          content: `The Global Leadership Initiative on Malnutrition (2019) proposed a two-step approach: screen with a validated tool, then diagnose malnutrition when **at least one phenotypic and at least one aetiological criterion** are present.

| Criterion type | Criterion | Threshold |
|---|---|---|
| Phenotypic | Unintentional weight loss | More than 5% within 6 months, or more than 10% beyond 6 months |
| Phenotypic | Low BMI | Below 20 kg/m² if under 70 years; below 22 if 70 years or over (lower cut-offs for Asian populations) |
| Phenotypic | Reduced muscle mass | By a validated body composition method or by anthropometry such as calf or arm circumference |
| Aetiological | Reduced intake or assimilation | 50% or less of requirement for more than a week, any reduction for more than 2 weeks, or a chronic GI condition impairing absorption |
| Aetiological | Inflammation | Acute disease or injury, or chronic disease-related inflammation |

Severity is graded on the phenotypic criteria: **severe (stage 2)** malnutrition is indicated by weight loss of more than 10% within 6 months or more than 20% beyond 6 months, or a BMI below 18.5 (under 70 years) or below 20 (70 years or over), or severe muscle loss.`,
        },
        {
          title: "Anthropometry and body composition",
          content: `- **BMI** (weight in kg divided by height in metres squared): below 18.5 kg/m² is underweight in adults. BMI is misleading in oedema, ascites, large tumours and obesity with hidden muscle loss.
- **Percentage weight loss** = (usual weight minus current weight) divided by usual weight, multiplied by 100. Speed of loss matters as much as quantity.
- **MUAC**: simple, cheap and unaffected by ascites or leg oedema; the standard field measure in children.
- **Triceps skinfold thickness** estimates fat stores; **mid-arm muscle circumference** estimates muscle mass. Both need trained observers and are imprecise in individuals.
- **Handgrip strength** is a simple functional measure that changes quickly with nutritional status and predicts complications.
- **Calf circumference** is useful in older adults.
- **CT at the level of the third lumbar vertebra**, often available from staging scans, measures skeletal muscle area and identifies sarcopenia; bioelectrical impedance and DEXA are research or specialist tools.
- **Height** in a bedbound patient can be estimated from ulna length or knee height; this is essential for calculating requirements.`,
        },
        {
          title: "Laboratory markers and their pitfalls",
          content: `| Marker | Half-life | What it really reflects |
|---|---|---|
| Albumin | About 20 days | Severity of illness, inflammation, capillary leak, dilution and liver synthesis; a poor marker of nutrition or of response to feeding |
| Transferrin | About 8–10 days | Also raised in iron deficiency and lowered by inflammation |
| Prealbumin (transthyretin) | About 2–3 days | Falls with inflammation; a rising level with falling CRP suggests recovery |
| Retinol-binding protein | About 12 hours | Affected by renal function and vitamin A status |
| Total lymphocyte count | Not applicable | Low in malnutrition but also in sepsis, steroid use and HIV |
| CRP | Rises within hours | Marks inflammation, helps interpret low albumin and prealbumin |

**Low serum albumin is a powerful predictor of postoperative complications and death**, which is why it appears in risk scores and in the ESPEN criteria for severe nutritional risk, but it is a marker of disease severity and inflammation, not a measure of how well the patient has been fed. Albumin falls within hours of major surgery because of redistribution and dilution, and it rises with recovery rather than with calories. Giving albumin infusions does not treat malnutrition.

Baseline electrolytes, including **phosphate and magnesium**, urea, creatinine, glucose, liver function tests, full blood count, and where indicated zinc, vitamin B12, folate, ferritin and vitamin D, should be measured before feeding starts, both to identify deficiency and to set a baseline for refeeding monitoring. **Nitrogen balance** can be estimated as nitrogen intake (protein intake in grams divided by 6.25) minus urinary urea nitrogen in grams per 24 hours plus about 4 g for non-urinary losses; a negative value means net protein breakdown.`,
        },
      ],
    },
    {
      title: "Estimating Nutritional Requirements",
      content: `Requirements are estimated, prescribed, and then adjusted according to clinical response. **Indirect calorimetry**, which measures oxygen consumption and carbon dioxide production, is the reference method for energy expenditure, but it is rarely available outside large intensive care units. Predictive equations (Harris–Benedict, Schofield, Mifflin–St Jeor) and simple weight-based rules are used instead; all are inaccurate in individual patients, so they are a starting point, not a fixed target.

| Component | Typical adult surgical requirement | Comments |
|---|---|---|
| Energy | 25–30 kcal/kg/day | Lower (about 20 kcal/kg) in the first days of critical illness; start at 10 kcal/kg or less if at refeeding risk |
| Protein | 1.2–1.5 g/kg/day (ESPEN surgery guideline suggests about 1.5 g/kg) | 1.5–2.0 g/kg or more in burns, open abdomen and high fistula losses; ESPEN ICU guidance 1.3 g/kg/day progressively |
| Water | 25–30 mL/kg/day maintenance (NICE CG174 adult guidance) | Add measured losses from drains, stomas, fistulae, fever and burns |
| Sodium | About 1 mmol/kg/day | Higher with fistula and stoma losses |
| Potassium | About 1 mmol/kg/day | Higher in refeeding and diarrhoea |
| Glucose | 50–100 g/day minimum to limit starvation ketosis in short-term IV maintenance | Glucose infusion in PN generally not above about 4–5 mg/kg/min |
| Micronutrients | Recommended daily allowances plus correction of deficits | Thiamine before any carbohydrate in at-risk patients |

Weight used in these calculations should be the patient's actual weight in the underweight and normal-weight patient. In obesity an adjusted or ideal body weight is used, and when oedema or ascites inflates the weight, a recent dry or estimated weight is used.`,
      subsections: [
        {
          title: "Worked example",
          content: `A 52-year-old man weighing 55 kg (usual weight 66 kg) is admitted with gastric outlet obstruction from a distal gastric cancer and has eaten very little for three weeks.

1. Weight loss is 11 kg of 66 kg, about 17%, and his BMI at height 1.70 m is 19 kg/m². He is severely malnourished by GLIM and at high refeeding risk by NICE criteria.
2. Full energy target: 25–30 kcal/kg, so about 1,400–1,650 kcal/day.
3. Protein target: about 1.5 g/kg, so roughly 80 g/day, which is about 13 g of nitrogen.
4. Because of refeeding risk, feeding starts at no more than 10 kcal/kg/day (about 550 kcal) with thiamine and vitamin supplements before feeding, and electrolytes are checked daily.
5. Energy is increased over 4–7 days to the full target as phosphate, potassium, magnesium and glucose remain stable.
6. Access: a nasojejunal tube placed endoscopically beyond the obstruction, or a feeding jejunostomy, is preferred to parenteral nutrition if the distal gut works.`,
        },
        {
          title: "Micronutrients and wound healing",
          content: `| Nutrient | Role | Deficiency features relevant to surgery |
|---|---|---|
| Vitamin C | Hydroxylation of proline and lysine in collagen | Poor healing, wound dehiscence, bleeding gums, perifollicular haemorrhage (scurvy) |
| Zinc | Cofactor for many enzymes, cell proliferation | Poor healing, periorificial dermatitis, diarrhoea, taste loss; high losses from fistulae and diarrhoea |
| Vitamin A | Epithelialisation, counters steroid inhibition of healing | Night blindness, impaired healing |
| Vitamin K | Clotting factors II, VII, IX, X | Coagulopathy in obstructive jaundice, antibiotics and long fasting |
| Thiamine (B1) | Pyruvate dehydrogenase, carbohydrate metabolism | Wernicke encephalopathy, wet beriberi, lactic acidosis; precipitated by glucose |
| Folate and B12 | DNA synthesis | Macrocytic anaemia; B12 deficiency after gastrectomy and terminal ileal resection |
| Iron | Oxygen transport | Anaemia, fatigue; common in GI cancer |
| Selenium | Glutathione peroxidase | Cardiomyopathy and myopathy in long-term PN |
| Copper | Collagen cross-linking, haemopoiesis | Anaemia, neutropenia after bypass surgery and long-term PN |

Routine megadoses of vitamins and trace elements do not improve outcome in patients who are not deficient; the aim is to meet requirements and correct proven or highly likely deficits.`,
        },
      ],
    },
    {
      title: "Preoperative Nutritional Optimisation",
      content: `The preoperative period is the best opportunity to improve nutrition, because the patient is not yet in the catabolic phase and there may be time to act. Every patient booked for major surgery should be screened at the clinic or on admission.

The ESPEN guideline on clinical nutrition in surgery defines **severe nutritional risk** as the presence of at least one of the following:

- Weight loss of more than 10–15% within 6 months.
- BMI below 18.5 kg/m².
- SGA grade C or a very high NRS-2002 score (the 2017 guideline states more than 5; some summaries quote 5 or more).
- Preoperative serum albumin below 30 g/L, with no evidence of hepatic or renal dysfunction.

For patients with severe nutritional risk, ESPEN recommends nutritional therapy before major surgery, **even if surgery, including cancer surgery, has to be delayed**; a period of 7–14 days is usually suggested. The Veterans Affairs Total Parenteral Nutrition Cooperative Study, published in 1991, showed that preoperative parenteral nutrition benefited only severely malnourished patients, who had fewer non-infectious complications, while mildly malnourished or borderline patients had more infectious complications without benefit. The lesson is to target support at those who need it and to prefer the enteral route.`,
      subsections: [
        {
          title: "Route of preoperative support",
          content: `1. **Oral diet with dietary advice and food fortification** is the first step for all at-risk patients who can eat.
2. **Oral nutritional supplements** (sip feeds, typically 1.5–2.4 kcal/mL, often high in protein) are recommended for malnourished patients and for those with cancer undergoing major abdominal surgery, and ESPEN suggests continuing them after discharge.
3. **Enteral tube feeding** is used when oral intake cannot meet needs, for example in oesophageal or gastric outlet obstruction, head and neck cancer or severe anorexia; the tube is placed beyond any obstruction.
4. **Parenteral nutrition** is reserved for patients with severe malnutrition in whom the gut cannot be used or cannot meet requirements, such as complete intestinal obstruction or high-output fistula.

The aim is not to restore normal weight, which is impossible in a week or two, but to reverse the starvation physiology, replete glycogen, intracellular electrolytes and micronutrients, and improve muscle function and immune competence.`,
        },
        {
          title: "Prehabilitation and immunonutrition",
          content: `**Prehabilitation** combines nutrition, structured exercise (aerobic and resistance), smoking cessation, alcohol reduction, correction of anaemia, optimisation of diabetes and psychological support in the weeks before surgery. Adequate protein intake is needed for exercise to build rather than waste muscle. Even simple advice to walk daily and eat protein-rich meals is achievable in most settings.

**Immunonutrition** refers to formulas enriched with arginine, omega-3 fatty acids and nucleotides. ESPEN recommends their perioperative use (or at least postoperative use) in malnourished patients undergoing major cancer surgery, while acknowledging that the evidence is of moderate quality and partly industry-funded; other guidelines are less enthusiastic, and the benefit in well-nourished patients is uncertain. **Glutamine** supplementation is not recommended routinely; in the REDOXS trial in critically ill patients with multiorgan failure, high-dose glutamine was associated with higher mortality.

**Correction of iron deficiency anaemia** (oral or intravenous iron), **control of blood glucose** and **treatment of sepsis** (drainage of abscesses, control of fistula sepsis) are part of preoperative optimisation; feeding cannot overcome uncontrolled sepsis.`,
        },
        {
          title: "Preoperative fasting and carbohydrate loading",
          content: `The traditional instruction "nil by mouth from midnight" is outdated and harmful: it causes thirst, hunger, anxiety, dehydration, insulin resistance and, in small children, hypoglycaemia. Current anaesthetic guidelines (ASA and European Society of Anaesthesiology) for elective surgery in healthy patients are:

| Intake | Minimum fasting period before anaesthesia |
|---|---|
| Clear fluids (water, clear juice without pulp, black tea or coffee, carbohydrate drinks) | 2 hours |
| Breast milk (infants) | 4 hours |
| Infant formula and non-human milk | 6 hours |
| Light meal | 6 hours |
| Fried or fatty food, meat | 8 hours or more |

**Preoperative carbohydrate loading**, with a clear complex carbohydrate drink given the evening before (typically 800 mL of a 12.5% solution) and 2–3 hours before surgery (typically 400 mL), reduces thirst, hunger and anxiety and reduces postoperative insulin resistance. It is part of ERAS protocols. Caution is needed in patients with delayed gastric emptying (gastric outlet obstruction, diabetic gastroparesis, bowel obstruction), in whom aspiration risk is increased and standard rules do not apply, and in poorly controlled diabetes.`,
        },
      ],
    },
    {
      title: "Postoperative Feeding and Enhanced Recovery",
      content: `**Enhanced Recovery After Surgery (ERAS)** pathways are multimodal, evidence-based bundles that reduce the stress response, complications and length of stay. Their nutritional elements are avoidance of prolonged preoperative fasting, carbohydrate loading, avoidance of routine nasogastric tubes, prevention of postoperative nausea and vomiting, opioid-sparing analgesia, goal-directed fluid therapy that avoids salt and water overload, and **early oral intake**.

The old teaching that patients must wait for flatus or bowel sounds before drinking or eating after abdominal surgery has no scientific basis. Postoperative ileus mainly affects the stomach and colon; the small bowel usually regains motility within hours. Meta-analyses of early enteral or oral feeding after gastrointestinal surgery, including the early work of Lewis and colleagues, found no increase in anastomotic leak and a trend to fewer infections and shorter stay.

ESPEN and the ERAS Society recommend:

- Oral intake, including clear fluids, can be started **within hours of surgery** in most patients, including after colorectal resection.
- Oral intake should be adapted to individual tolerance and to the type of surgery, with particular care in older patients.
- Nasogastric tubes should not be inserted routinely after elective colorectal surgery; when one was placed for surgery it should usually be removed before reversal of anaesthesia.
- Early tube feeding (within 24 hours) should be started in patients who cannot start early oral intake and in whom oral intake will be inadequate (less than 50% of requirement) for more than 7 days, such as after major head and neck or upper GI cancer surgery, severe trauma, or in obvious malnutrition at the time of surgery.`,
      subsections: [
        {
          title: "Who can eat early and who cannot",
          content: `| Situation | Suggested approach |
|---|---|
| Elective colorectal resection, uncomplicated | Clear fluids on the day of surgery, light diet on the first postoperative day as tolerated, oral supplements if intake is poor |
| Emergency laparotomy for perforation or obstruction | Start oral or tube feeding as soon as the patient is resuscitated and the gut is functioning; do not wait for flatus |
| Oesophagectomy, total gastrectomy, pancreatoduodenectomy | Many centres place a feeding jejunostomy or nasojejunal tube at surgery for early enteral feeding |
| Major head and neck resection | Nasogastric or gastrostomy feeding from the first day |
| Prolonged ileus, vomiting, distension | Nasogastric decompression, correct potassium and magnesium, review opioids, look for a leak or collection; consider PN if enteral feeding will be inadequate for more than 7 days |
| Anastomotic leak with sepsis | Control sepsis first; feed distal to the leak if possible; PN if the gut cannot be used |`,
        },
        {
          title: "Postoperative ileus and nutrition",
          content: `Ileus is worsened by opioids, salt and water overload, electrolyte disturbances (hypokalaemia, hypomagnesaemia), handling of the bowel, peritoneal contamination, immobility and missed complications. Prevention is better than treatment: minimally invasive surgery, epidural or regional analgesia in open surgery, restrictive and balanced fluids, early mobilisation, chewing gum (modest evidence) and early feeding.

When ileus persists beyond the expected time, the surgeon must actively exclude mechanical obstruction, intra-abdominal collection, anastomotic leak and pseudo-obstruction before attributing it to simple ileus. Prolonged unplanned nil by mouth is one of the commonest preventable causes of hospital malnutrition; a daily ward round question should be "why is this patient not eating, and what is the plan to feed them?"`,
        },
      ],
    },
    {
      title: "Enteral Nutrition",
      content: `**Enteral nutrition** (EN) is the delivery of nutrients into the gastrointestinal tract, either by mouth as supplements or through a tube. The principle "**if the gut works, use it**" rests on sound reasoning: EN maintains gut mucosal structure, barrier function and gut-associated lymphoid tissue, supports splanchnic blood flow, is cheaper and safer than PN, and avoids central venous catheter complications. Large trials such as CALORIES (2014) showed that, in critically ill adults, the route itself made no difference to 30-day mortality when PN was given carefully, but EN remains preferred because of cost, safety and physiology.

**Indications** for tube feeding include inability to swallow (stroke, head and neck cancer, oesophageal obstruction, unconsciousness, ventilation), inadequate oral intake despite supplements, increased requirements that cannot be met orally (burns, major trauma) and specific conditions such as severe acute pancreatitis.

**Contraindications** include complete mechanical intestinal obstruction, uncontrolled shock (EN should be delayed until the patient is resuscitated, because feeding an ischaemic gut can cause non-occlusive bowel necrosis), severe gastrointestinal bleeding, high-output proximal fistula without distal access, and intestinal ischaemia.`,
      subsections: [
        {
          title: "Choosing a feeding route",
          content: `| Route | Placement | Best use | Problems |
|---|---|---|---|
| Nasogastric tube (fine bore) | Bedside, blind | Short-term feeding (up to about 4–6 weeks) with normal gastric emptying | Misplacement into the airway, displacement, sinusitis, nasal ulceration, aspiration |
| Nasojejunal tube | Endoscopic, fluoroscopic or at surgery | Gastric outlet obstruction, gastroparesis, severe pancreatitis, high aspiration risk | Harder to place, displacement, blockage |
| Percutaneous endoscopic gastrostomy (PEG) | Endoscopic | Long-term feeding (more than about 4–6 weeks), stroke, head and neck cancer | Peristomal infection, leak, buried bumper, peritonitis; needs an endoscope that can pass |
| Radiological or surgical gastrostomy | Fluoroscopic or open/laparoscopic | When endoscopy cannot pass an obstructing tumour | Procedural complications |
| Feeding jejunostomy (needle catheter or Witzel) | At laparotomy | After oesophagectomy, gastrectomy, pancreatic surgery, major upper GI trauma | Tube blockage, leak, small bowel obstruction or volvulus, rarely small bowel necrosis |

The choice depends on expected duration, gastric emptying, aspiration risk, the anatomy of obstruction and local expertise.`,
        },
        {
          title: "Operative feeding access techniques",
          content: `Surgeons in resource-limited settings often create feeding access themselves, so the principles of the common operations should be known.

- **Stamm gastrostomy**: through a small upper midline or left upper quadrant incision, a Foley or Malecot catheter is passed through a stab in the anterior gastric wall, secured with two concentric purse-string sutures that invert the gastric wall around the tube, and brought out through a separate stab incision. The stomach is then fixed to the anterior abdominal wall around the exit site so that a leak does not enter the peritoneal cavity.
- **Witzel jejunostomy**: a catheter is inserted into the antimesenteric border of the jejunum about 20–30 cm beyond the duodenojejunal flexure, and the bowel wall is folded over the tube with seromuscular sutures for several centimetres to create a tunnel that seals when the tube is removed. The loop is fixed to the abdominal wall over a short length to reduce the risk of volvulus around the fixation point.
- **Needle catheter jejunostomy**: a fine catheter is tunnelled in the submucosa through a wide-bore needle; it is quick to place at laparotomy but blocks easily, so only liquid feeds and flushes go through it.
- **PEG (pull technique)**: under endoscopy, the stomach is insufflated, a site is chosen by transillumination and finger indentation, a guidewire is passed through a percutaneous needle and pulled out through the mouth, and the tube is pulled back down through the abdominal wall. Prophylactic antibiotics reduce peristomal infection.
- **Radiologically inserted gastrostomy**: under fluoroscopy, after the stomach is distended with air through a nasogastric tube, with gastropexy T-fasteners; useful when an endoscope cannot pass.

General rules: place the tube on the antimesenteric border, fix the viscus to the abdominal wall, bring the tube out through a separate stab incision, record the external length, and in jejunal feeding start slowly once the patient is resuscitated. A tube that falls out of an immature tract (in the first 1–2 weeks) cannot safely be pushed back blindly, because the stomach or bowel may have separated from the abdominal wall.`,
        },
        {
          title: "Confirming nasogastric tube position",
          content: `Feeding through a misplaced nasogastric tube into the lung is a recognised cause of death and is regarded in the UK as a "never event". The safe sequence is:

1. Measure the insertion length (nose to ear lobe to xiphisternum) and record it.
2. After insertion, aspirate and test with **CE-marked pH indicator paper**: a pH of 5.5 or below supports gastric placement.
3. If no aspirate is obtained or the pH is above 5.5 (for example in patients on acid suppression), obtain a **chest radiograph** interpreted by a competent person, confirming that the tube follows the oesophagus, bisects the carina, crosses the diaphragm in the midline and has its tip below the left hemidiaphragm.
4. Never use the "whoosh test" (auscultation of injected air), litmus paper or the absence of respiratory distress to confirm position; all are unreliable.
5. Recheck position before every feed and medication and after vomiting, coughing bouts or suspected displacement, and record the external length mark.

Unconscious, sedated and intubated patients can have a tube in the trachea without coughing.`,
        },
        {
          title: "Feeds and administration",
          content: `**Feed types**: standard polymeric feeds (whole proteins, usually 1 kcal/mL with or without fibre) suit most patients. Energy-dense feeds (1.5–2 kcal/mL) are used in fluid restriction. Peptide-based (semi-elemental) feeds are used in malabsorption, pancreatic insufficiency or when standard feeds are not tolerated. Disease-specific feeds exist for renal failure, liver disease and diabetes; their benefits are modest.

**Administration**: feeds can be given by continuous pump infusion, which is better tolerated in critical illness and jejunal feeding, or by intermittent bolus via syringe (gastric feeding only), which is more physiological and practical at home. The head of the bed should be raised to 30–45 degrees during and for at least 30 minutes after feeding. Tubes are flushed with water before and after feeds and each medication, and medications should be given as liquids or dispersed tablets one at a time; enteric-coated and modified-release tablets must not be crushed.

**Gastric residual volumes**: routine measurement is no longer recommended by ASPEN/SCCM in most ICU patients; if they are used, feeding should not be stopped for volumes below 500 mL in the absence of other signs of intolerance. Prokinetics (metoclopramide or erythromycin) can be used for feed intolerance.`,
        },
        {
          title: "Complications of enteral feeding",
          content: `| Category | Complication | Prevention and management |
|---|---|---|
| Mechanical | Misplacement, displacement, blockage, nasal ulceration, sinusitis | Confirm position, secure the tube, flush regularly, use fine-bore tubes |
| Aspiration | Aspiration pneumonia | Head-up position, post-pyloric feeding in high-risk patients, prokinetics, oral hygiene |
| Gastrointestinal | Diarrhoea, nausea, vomiting, distension, constipation | Look for Clostridioides difficile, antibiotics, sorbitol-containing medicines and hypoalbuminaemic gut oedema before blaming the feed; adjust rate, try fibre or peptide feeds |
| Metabolic | Refeeding syndrome, hyperglycaemia, electrolyte imbalance, dehydration, overhydration | Monitoring, gradual build-up in at-risk patients, glucose control |
| Infective | Feed contamination, peristomal infection | Closed systems, hang-time limits, hygiene, antibiotic prophylaxis for PEG |
| Specific | Buried bumper, leak, peritonitis after PEG; bowel necrosis with jejunal feeding in shock | Rotate and advance PEG, delay jejunal feeding until resuscitated |

Diarrhoea in a tube-fed patient is usually caused by medications or infection, not by the feed; stopping the feed simply adds starvation to diarrhoea.`,
        },
      ],
    },
    {
      title: "Parenteral Nutrition",
      content: `**Parenteral nutrition** (PN) is the intravenous delivery of nutrients. It may be **total** (TPN, the sole source of nutrition) or **supplemental** (topping up inadequate enteral intake). PN saves lives in intestinal failure, but it is expensive, requires pharmacy expertise and strict asepsis, and carries serious infective and metabolic risks.

**Indications** (when the gut cannot be used, cannot be accessed, or cannot absorb enough):

- Intestinal failure: short bowel syndrome, high-output enterocutaneous fistula, severe radiation enteritis, chronic pseudo-obstruction.
- Prolonged postoperative ileus or obstruction in which oral or enteral feeding will be inadequate for more than about 7 days.
- Anastomotic leak or open abdomen where the gut cannot be used.
- Severe acute pancreatitis when enteral feeding fails or is not tolerated.
- Malnourished patients who cannot be fed enterally before essential surgery.
- Supplementary PN when enteral feeding fails to meet requirements after a period of attempted EN.

**Timing**: in well-nourished critically ill or postoperative adults, early PN offers no advantage. The EPaNIC trial (2011) found that delaying supplementary PN in ICU patients until the second week led to fewer infections and faster recovery than early PN. ESPEN surgical guidance recommends PN as soon as possible in malnourished patients in whom enteral feeding is not possible, and in others when oral or enteral intake will be inadequate (less than about half of needs) for more than 7 days. ASPEN/SCCM suggests withholding PN for the first week in low-risk patients but starting it early in severely malnourished patients when EN is not feasible.`,
      subsections: [
        {
          title: "Venous access for PN",
          content: `PN solutions are hypertonic. **Central venous access** is required for most full-strength PN, through a dedicated lumen of a central venous catheter, a peripherally inserted central catheter (PICC) or, for long-term home PN, a tunnelled cuffed catheter or implanted port. The catheter tip should lie at the junction of the superior vena cava and right atrium.

**Peripheral PN** can be given through a peripheral cannula or midline catheter if the osmolarity is kept low (generally below about 850–900 mOsm/L); this requires larger volumes and lipid-rich formulations and is suitable only for short periods with partial requirements. Thrombophlebitis is the main problem.

The PN lumen must be **dedicated**: no blood sampling, no other drugs, no central venous pressure measurement through it. Insertion and line care must follow aseptic bundles (hand hygiene, full barrier precautions, chlorhexidine skin preparation, avoidance of the femoral site where possible, daily review of need).`,
        },
        {
          title: "Components and prescription",
          content: `| Component | Typical source | Prescribing notes |
|---|---|---|
| Amino acids | Crystalline amino acid solutions | Provide 1.2–1.5 g/kg/day in most surgical patients, more in burns or high losses |
| Glucose | Concentrated dextrose | Main energy source; keep infusion below about 4–5 mg/kg/min to avoid hyperglycaemia, fatty liver and excess CO2 |
| Lipid | Emulsions of soybean, MCT, olive or fish oil | Provide essential fatty acids and dense energy; generally up to about 1–1.5 g/kg/day; monitor triglycerides |
| Electrolytes | Sodium, potassium, calcium, magnesium, phosphate, acetate, chloride | Adjust daily to serum levels and measured losses |
| Vitamins | Water-soluble and fat-soluble preparations | Add daily; light-sensitive |
| Trace elements | Zinc, copper, selenium, manganese, iron, iodine, chromium | Add daily; extra zinc with high GI losses |
| Water | As needed | Balance with all other intravenous fluids |

**All-in-one (three-chamber) bags** containing amino acids, glucose and lipid in separate compartments, mixed before use, are widely available and reduce compounding errors and contamination; vitamins and trace elements must still be added by pharmacy or under aseptic technique. Non-protein energy is usually split roughly 60–70% glucose and 30–40% lipid. Bags are hung for a set time (often 24 hours) and must not be interrupted or co-infused with other drugs.`,
        },
        {
          title: "Monitoring parenteral nutrition",
          content: `| Parameter | Frequency at start | Frequency when stable |
|---|---|---|
| Capillary glucose | 4–6 hourly | Daily or as needed |
| Sodium, potassium, urea, creatinine | Daily | 1–2 times weekly |
| Phosphate, magnesium | Daily for the first several days if at refeeding risk | Weekly |
| Liver function tests, triglycerides | Twice weekly initially | Weekly |
| Full blood count, CRP | Twice weekly | Weekly |
| Fluid balance chart and weight | Daily | Daily or several times weekly |
| Catheter site and temperature | Daily | Daily |
| Zinc, copper, selenium, vitamins, iron studies | Baseline if risk | Every few months in long-term PN |
| Bone density | Not applicable | Periodically in home PN |`,
        },
        {
          title: "Complications of parenteral nutrition",
          content: `| Type | Complication | Key points |
|---|---|---|
| Catheter-related | Pneumothorax, arterial puncture, malposition, air embolism | Ultrasound-guided insertion, check tip position on imaging |
| Catheter-related | Catheter-related bloodstream infection | The commonest serious complication; fever, rigors when the line is flushed; take paired central and peripheral cultures, usually remove the line, treat with antibiotics |
| Catheter-related | Central vein thrombosis, occlusion | Swollen arm or face; anticoagulate; preserve future access |
| Metabolic | Hyperglycaemia, hypoglycaemia on abrupt cessation | Monitor glucose, insulin if needed; taper rather than stop abruptly where feasible |
| Metabolic | Refeeding syndrome, electrolyte disturbances, fluid overload | Gradual build-up, daily electrolytes |
| Metabolic | Hypertriglyceridaemia | Reduce lipid if above about 4–4.5 mmol/L; avoid lipid in severe hypertriglyceridaemia |
| Hepatobiliary | Steatosis, cholestasis, intestinal failure-associated liver disease, gallstones | Avoid overfeeding, cycle PN, use some enteral feeding, consider mixed or fish-oil lipids |
| Long-term | Metabolic bone disease, micronutrient deficiency or toxicity | Monitor and adjust |

Overfeeding, especially with glucose, is a common and avoidable cause of hyperglycaemia, fatty liver, increased carbon dioxide production (difficult weaning from ventilation) and infection.`,
        },
      ],
    },
    {
      title: "Refeeding Syndrome",
      content: `**Refeeding syndrome** is the potentially fatal shift in fluids and electrolytes that may occur when nutrition is reintroduced, by any route, to a malnourished or starved patient. During starvation intracellular stores of phosphate, potassium and magnesium are depleted, even though serum levels may be normal, and the body runs on fat. When carbohydrate is reintroduced, insulin secretion rises sharply, driving glucose, phosphate, potassium and magnesium into cells and stimulating protein synthesis and glycogen formation. Serum levels then fall rapidly. Insulin also causes sodium and water retention, and thiamine, an essential cofactor in glucose metabolism, is consumed quickly.

The hallmark biochemical feature is **hypophosphataemia**, usually within the first 2–4 days of feeding. Phosphate is needed for ATP and for 2,3-diphosphoglycerate in red cells, so low levels cause tissue hypoxia and muscle failure.

| Disturbance | Clinical consequences |
|---|---|
| Hypophosphataemia | Respiratory muscle weakness and failure to wean, rhabdomyolysis, heart failure, arrhythmia, confusion, seizures, haemolysis, leucocyte dysfunction |
| Hypokalaemia | Arrhythmias, cardiac arrest, ileus, muscle weakness |
| Hypomagnesaemia | Arrhythmias (including torsades de pointes), tetany, seizures, refractory hypokalaemia and hypocalcaemia |
| Thiamine deficiency | Wernicke encephalopathy (confusion, ataxia, ophthalmoplegia), Korsakoff psychosis, wet beriberi, lactic acidosis |
| Sodium and water retention | Peripheral oedema, pulmonary oedema, heart failure |
| Hyperglycaemia | Osmotic diuresis, infection, hyperosmolar states |`,
      subsections: [
        {
          title: "Who is at risk",
          content: `NICE CG32 identifies patients at **high risk** of refeeding problems as those with **one or more** of:

- BMI below 16 kg/m².
- Unintentional weight loss of more than 15% in the previous 3–6 months.
- Little or no nutritional intake for more than 10 days.
- Low potassium, phosphate or magnesium before feeding.

or **two or more** of:

- BMI below 18.5 kg/m².
- Unintentional weight loss of more than 10% in the previous 3–6 months.
- Little or no nutritional intake for more than 5 days.
- A history of alcohol misuse or drugs including insulin, chemotherapy, antacids or diuretics.

In surgical practice the classic at-risk patients are those with long-standing gastric outlet obstruction or oesophageal cancer, high-output fistula, chronic alcohol misuse, severe malnutrition in children (kwashiorkor and marasmus), patients who have been nil by mouth for a week or more after surgery, and older patients admitted after a long period of poor intake at home.`,
        },
        {
          title: "Prevention and treatment",
          content: `1. Identify at-risk patients before feeding starts, and check baseline potassium, phosphate, magnesium, calcium, sodium, glucose and renal function.
2. Give thiamine before feeding starts and for the first 10 days: NICE suggests oral thiamine 200–300 mg daily plus a vitamin B compound and a balanced multivitamin and trace element supplement. Where oral absorption is unreliable or Wernicke encephalopathy is suspected, intravenous thiamine is given, and local protocols differ on dose.
3. Start nutrition at no more than 10 kcal/kg/day, and at 5 kcal/kg/day in extreme cases (for example BMI below 14 kg/m² or negligible intake for more than 15 days), increasing slowly to full needs over 4–7 days.
4. Provide potassium (about 2–4 mmol/kg/day), phosphate (about 0.3–0.6 mmol/kg/day) and magnesium (about 0.2 mmol/kg/day intravenously or 0.4 mmol/kg/day orally) unless levels are already high; correcting electrolytes does not need to delay the start of feeding.
5. Restore circulatory volume carefully and monitor fluid balance; avoid sodium and fluid overload.
6. Monitor electrolytes and glucose daily (at least) for the first week, with cardiac monitoring in high-risk or symptomatic patients.
7. If severe hypophosphataemia or clinical features develop, slow or pause the feed, replace electrolytes intravenously and restart more slowly once corrected.

Some guidelines propose a less restrictive approach: the ASPEN 2020 consensus recommendations suggest starting with about 10–20 kcal/kg (or 100–150 g of dextrose) in the first 24 hours, advancing by about a third of the goal every 1–2 days, with thiamine 100 mg before feeding and daily for 5–7 days or longer in high-risk patients; the principle common to all is cautious initiation, thiamine first, and close biochemical monitoring.`,
        },
      ],
    },
    {
      title: "Nutrition in Specific Surgical Conditions",
      content: `Several surgical conditions have nutritional problems that dominate management. Some, such as enterocutaneous fistula and short bowel syndrome, are fundamentally problems of intestinal failure; others, such as burns and pancreatitis, combine extreme catabolism with gut dysfunction. The principles are always the same: control sepsis, correct fluid and electrolyte deficits, estimate requirements, use the gut when possible, and monitor.`,
      subsections: [
        {
          title: "Enterocutaneous fistula",
          content: `Most enterocutaneous fistulae follow surgery, typically anastomotic leaks or inadvertent enterotomies; others follow trauma, Crohn disease, malignancy, radiation and, in West African practice, typhoid ileal perforation and its repair. Fistulae are classified by output:

| Output class | Output per 24 hours | Implications |
|---|---|---|
| Low | Less than 200 mL | More likely to close spontaneously; enteral feeding usually possible |
| Moderate | 200–500 mL | Intermediate |
| High | More than 500 mL | Large fluid, electrolyte, zinc and protein losses; PN often needed; lower spontaneous closure |

The management sequence is often remembered as **SNAP**: Sepsis control, Nutrition, Anatomy (define the fistula with fistulography or CT), and Protection of the skin and Planned surgery. Some texts expand the S as Skin care as well as Sepsis; the order of priorities is the same, with resuscitation and sepsis control first. Nutrition is critical: before modern nutritional support, mortality from high-output fistulae was very high, largely from malnutrition, electrolyte imbalance and sepsis.

- Resuscitate, replace measured losses with appropriate electrolyte solutions, and correct potassium, magnesium and zinc.
- Control sepsis by drainage of collections; feeding will not succeed while sepsis persists.
- Estimate requirements generously: energy about 25–30 kcal/kg and protein about 1.5 g/kg or more with high outputs.
- Low-output and distal fistulae can usually be fed orally or enterally. Proximal high-output fistulae usually need PN, at least initially.
- **Fistuloclysis**, feeding into the distal limb through the fistula opening, can provide enteral nutrition and can be practical in resource-limited settings.
- Reduce output with restriction of hypotonic oral fluids, oral rehydration solution, proton pump inhibitors, loperamide and, in selected cases, octreotide (which reduces output but has not been shown to increase closure).
- Spontaneous closure is less likely in the presence of the features summarised as **FRIENDS**: Foreign body, Radiation, Inflammation or infection (including Crohn disease), Epithelialisation of the tract, Neoplasm, Distal obstruction and a Short tract (under 2 cm).
- Definitive surgery is usually delayed for months until the patient is nutritionally replete, sepsis-free and the abdomen has softened.`,
        },
        {
          title: "Short bowel syndrome",
          content: `**Short bowel syndrome** is malabsorption resulting from extensive small bowel resection; in adults it is generally considered when less than about 200 cm of small bowel remains. Causes include mesenteric ischaemia, volvulus, strangulated hernia, Crohn disease, trauma and radiation; in children, necrotising enterocolitis, gastroschisis, midgut volvulus and intestinal atresias.

| Anatomy | Typical problems | Long-term nutrition |
|---|---|---|
| End jejunostomy with short jejunum | High stoma output, sodium and water loss, hypomagnesaemia | Usually PN or IV fluids if less than about 100 cm remain |
| Jejunocolic anastomosis | Diarrhoea, oxalate kidney stones, gallstones, D-lactic acidosis | Colon salvages energy and fluid; PN usually needed only if less than about 50–60 cm of small bowel remains |
| Preserved ileocaecal valve and colon | Better adaptation | Often eventually independent of PN |

Management phases are acute (fluid and electrolyte replacement, PN, acid suppression), adaptation (gradual enteral feeding, which drives intestinal adaptation over 1–2 years) and maintenance. Patients with a jejunostomy should **restrict hypotonic fluids** (water, tea, juice) to about 500–1,000 mL daily and drink a glucose-electrolyte solution with a sodium concentration of at least 90 mmol/L (such as St Mark's solution), because hypotonic drinks draw sodium into the lumen and increase output. Additional measures include loperamide, codeine, proton pump inhibitors, vitamin B12 injections after terminal ileal loss, magnesium, and a low-oxalate, low-fat diet in patients with a colon. Glucagon-like peptide-2 analogues (teduglutide) and intestinal lengthening or transplantation are specialist options rarely available in West Africa.`,
        },
        {
          title: "Acute pancreatitis",
          content: `Mild acute pancreatitis needs no special nutritional support; patients can resume oral food as soon as pain and nausea allow, and a low-fat solid diet is acceptable as the first meal. In **severe or predicted severe** pancreatitis, enteral nutrition is preferred to PN, because it reduces infectious complications, organ failure and mortality compared with parenteral feeding. **Nasogastric feeding is acceptable** in most patients and is as safe as nasojejunal feeding in trials; nasojejunal feeding is used when gastric feeding is not tolerated because of gastric outlet obstruction from a collection or severe vomiting. PN is reserved for patients in whom enteral feeding fails or is contraindicated, such as prolonged ileus or abdominal compartment syndrome. The old principle of "resting the pancreas" with prolonged nil by mouth is not supported by evidence.`,
        },
        {
          title: "Burns and major trauma",
          content: `Major burns produce the greatest hypermetabolic response seen in clinical practice, lasting weeks to months. Early enteral feeding, started within 24 hours once resuscitation is under way, reduces gut barrier failure and stress ulceration and blunts catabolism. High protein intakes (about 1.5–2 g/kg/day in adults, more in children) are recommended. The **Curreri formula** (25 kcal/kg plus 40 kcal per percent total body surface area burned) was widely taught but tends to overestimate needs; indirect calorimetry or simpler weight-based targets with frequent review are now preferred. Patients need extra vitamin C, zinc and trace elements because of exudative losses, glycaemic control, early excision and grafting, warm environment, and in specialist centres anabolic agents such as oxandrolone or beta-blockade with propranolol.

In major trauma and traumatic brain injury, early enteral feeding (within 24–48 hours of resuscitation) is recommended; post-pyloric feeding may be needed because gastric emptying is often delayed after head injury. After damage control laparotomy with an open abdomen, enteral feeding is feasible and beneficial once there is no bowel discontinuity, and extra protein is needed for losses through the open abdomen.`,
        },
        {
          title: "Liver and kidney disease",
          content: `**Liver disease**: patients with cirrhosis and obstructive jaundice are often sarcopenic and malnourished despite ascites and apparent weight. Protein should **not** be restricted routinely, even in hepatic encephalopathy; 1.2–1.5 g/kg/day is recommended. Frequent small meals and a late evening carbohydrate-containing snack shorten the overnight fast and reduce muscle breakdown. Weight must be interpreted with ascites in mind. Vitamin K deficiency causes coagulopathy in obstructive jaundice and should be corrected before surgery. Alcohol-related liver disease is associated with thiamine deficiency and refeeding risk.

**Kidney disease**: acute kidney injury in surgical patients is catabolic; protein should not be restricted to delay dialysis, and patients on renal replacement therapy have additional amino acid losses and higher protein needs. Potassium, phosphate and fluid intake must be tailored to biochemistry and urine output, using concentrated feeds when fluid restriction is needed.`,
        },
        {
          title: "Obesity and cancer cachexia",
          content: `**Obesity** does not protect against malnutrition. Obese patients lose muscle rapidly in critical illness and may have hidden sarcopenia and micronutrient deficiency. ASPEN/SCCM recommends hypocaloric, high-protein feeding in critically ill obese patients: about 11–14 kcal/kg actual body weight per day for BMI 30–50 kg/m² and 22–25 kcal/kg ideal body weight for BMI above 50, with protein of about 2.0 g/kg ideal body weight for BMI 30–40 and up to 2.5 g/kg for BMI of 40 or more. After bariatric surgery, lifelong supplements of iron, vitamin B12, folate, calcium, vitamin D and a multivitamin are needed.

**Cancer cachexia** is defined by an international consensus (Fearon and colleagues, 2011) as weight loss of more than 5% over 6 months, or BMI below 20 kg/m² with weight loss of more than 2%, or sarcopenia with weight loss of more than 2%. It is driven by tumour-host inflammation, anorexia and metabolic change, and is not fully reversed by feeding alone. Management combines nutrition (adequate energy and protein, oral supplements), exercise, treatment of symptoms that impair intake (pain, nausea, dysphagia, depression, constipation), and treatment of the cancer itself. Artificial nutrition in the terminal phase of cancer is rarely beneficial and should be discussed honestly with patients and families.`,
        },
      ],
    },
    {
      title: "Special Groups: Children, Older Adults and Pregnancy",
      content: `Nutritional needs and the consequences of deficiency differ markedly with age and physiological state. The surgeon must adapt assessment, targets and the route of feeding to each group, and must involve paediatricians, geriatricians and obstetricians where appropriate.`,
      subsections: [
        {
          title: "Children",
          content: `Children have higher energy and protein needs per kilogram than adults because they are growing, smaller fat and glycogen stores, and less tolerance of fasting; neonates and infants become hypoglycaemic quickly. Weight, length or height and head circumference must be plotted on growth charts (WHO growth standards), and MUAC is a simple screening measure.

**Severe acute malnutrition (SAM)** in children aged 6–59 months is defined by the WHO as weight-for-height below −3 standard deviations, MUAC below 115 mm, or bilateral pitting oedema (kwashiorkor). Moderate acute malnutrition corresponds to MUAC 115–125 mm or weight-for-height between −3 and −2 standard deviations. Marasmus is severe wasting without oedema; kwashiorkor is oedematous malnutrition with skin and hair changes, hepatomegaly and apathy; marasmic kwashiorkor combines both.

Children with SAM who need surgery are at very high risk of hypoglycaemia, hypothermia, infection, dehydration that is easy to over-treat, electrolyte imbalance and refeeding syndrome. Except for genuine emergencies, surgery should follow stabilisation along WHO lines: treat hypoglycaemia and hypothermia, give cautious rehydration (oral rehydration solution for malnutrition, such as ReSoMal, rather than standard rapid fluid boluses), broad-spectrum antibiotics, correction of electrolytes and micronutrients, and cautious feeding with F-75 formula, progressing to F-100 or ready-to-use therapeutic food in the rehabilitation phase.

| Age or weight | Maintenance fluid (Holliday–Segar) |
|---|---|
| First 10 kg | 100 mL/kg/day |
| Next 10 kg (10–20 kg) | 50 mL/kg/day |
| Each kg above 20 kg | 20 mL/kg/day |

Children having surgery should follow modern fasting rules (clear fluids up to 1–2 hours before anaesthesia in many paediatric guidelines, breast milk 4 hours, formula 6 hours) to avoid dehydration and hypoglycaemia. Neonates with surgical conditions such as gastroschisis, intestinal atresia and necrotising enterocolitis often need PN, which requires neonatal-specific formulations and expertise; breast milk is the preferred enteral feed when feeding begins.`,
        },
        {
          title: "Older adults",
          content: `Older surgical patients often combine sarcopenia, frailty, poor dentition, reduced taste and appetite, depression, cognitive impairment, polypharmacy, poverty and social isolation. Malnutrition in this group predicts delirium, falls, pressure injuries, infection, loss of independence and death after surgery, for example after hip fracture or emergency laparotomy.

Practical measures include screening with MNA-SF or MUST, nutritional supplements (shown to reduce complications after hip fracture in some studies), protein intakes of at least 1.0–1.2 g/kg/day when healthy and more when ill, help with feeding at mealtimes ("protected mealtimes" and family assistance), dentures in place, vitamin D and calcium where deficient, avoidance of unnecessary fasting, prevention of delirium, and early mobilisation. Swallowing should be assessed after stroke or prolonged intubation. Decisions about artificial nutrition in advanced dementia should be made with the family and in line with the patient's known wishes; tube feeding in advanced dementia has not been shown to prolong life or prevent aspiration.`,
        },
        {
          title: "Pregnancy",
          content: `Pregnancy increases requirements for energy (an additional few hundred kcal per day, mainly in the second and third trimesters), protein, iron, folate, iodine and calcium. Surgical conditions in pregnancy, such as appendicitis, cholecystitis, bowel obstruction and trauma, should be managed with the same nutritional principles, recognising that prolonged starvation leads quickly to ketosis, which is undesirable for the fetus.

**Hyperemesis gravidarum** can cause severe dehydration, electrolyte disturbance, weight loss and Wernicke encephalopathy: thiamine must be given before dextrose-containing fluids. Enteral feeding (nasogastric or nasojejunal) is preferred to PN when nutritional support is needed, because PN in pregnancy carries a high risk of line infection and thrombosis. Folic acid should be continued, and iron and vitamin supplementation reviewed. Pregnant women after bariatric surgery need close monitoring of micronutrients.`,
        },
      ],
    },
    {
      title: "Nutritional Support in Resource-Limited Settings",
      content: `In many Nigerian and West African hospitals, the obstacles to good nutritional care are not lack of knowledge but lack of resources and systems: few dietitians, limited enteral feeding pumps, commercial feeds and PN that are expensive and often unavailable, out-of-pocket payment by families, intermittent laboratory services (especially for phosphate and magnesium), and patients who present late with advanced malnutrition. Good care is still possible with simple, disciplined measures.

- **Screen every patient** on admission with MUST or a simple weight, BMI, MUAC and intake history, and record weight weekly.
- **Avoid iatrogenic starvation**: challenge every nil-by-mouth order, apply modern fasting rules, feed early after surgery, and do not keep patients fasting for days awaiting a theatre slot that may be postponed.
- **Use the gut**: most patients who are thought to need PN can be fed enterally with a fine-bore nasogastric or nasojejunal tube, a gastrostomy, a feeding jejunostomy placed at laparotomy, or fistuloclysis.
- **Plan feeding access at operation**: in a patient with a high risk of prolonged inability to eat, such as after oesophageal or gastric surgery, repair of typhoid perforation with heavy contamination, or major trauma, a feeding jejunostomy placed at the end of the laparotomy can make PN unnecessary.
- **Make use of families**: relatives usually prepare and bring food; they can be taught to make safe feeds, keep simple intake charts and help with feeding.
- **Involve the dietitian or nutrition team** where one exists, and create a ward nutrition protocol where one does not.`,
      subsections: [
        {
          title: "Kitchen-blended tube feeds",
          content: `Where commercial feeds are unaffordable, **blenderised (kitchen-prepared) feeds** made from local foods can provide adequate nutrition through a nasogastric or gastrostomy tube. Common ingredients in Nigerian practice include pap (akamu or ogi) from maize, millet or sorghum, milk or soya milk, eggs, groundnut or soya flour, crayfish or fish powder, vegetable oil, sugar and blended fruits or vegetables. Such feeds must be prepared with care:

1. Use clean water, clean utensils and freshly prepared ingredients; contamination causes diarrhoea and sepsis.
2. Cook the starch and protein components thoroughly; eggs should never be given raw.
3. Blend and strain well to prevent tube blockage; wider-bore tubes are used for blended feeds.
4. Use within a few hours at room temperature or refrigerate if available; discard leftovers.
5. Estimate the energy and protein content of a standard recipe with the dietitian so that the daily volume can be prescribed.
6. Flush the tube with clean water before and after each feed.
7. Watch for diarrhoea, distension and fluid overload, and weigh the patient regularly.

The composition of kitchen-prepared feeds varies, and their energy density is often lower than expected; they are a practical option, not an exact prescription, so weight and intake must be monitored.`,
        },
        {
          title: "Parenteral nutrition with limited resources",
          content: `PN should be prescribed only when clearly indicated and when it can be given safely. In centres without pharmacy compounding, commercially prepared three-chamber bags are the safest option; ad hoc mixing of separate amino acid, dextrose and lipid bottles through multiple lines carries a high risk of contamination and errors and should be avoided where alternatives exist. Line infection rates fall dramatically with strict asepsis, a dedicated lumen and a named nurse or team responsible for line care. When the laboratory cannot measure phosphate or magnesium, start feeding even more cautiously, give empirical thiamine and multivitamins, and seek referral to a centre that can monitor if long-term PN is needed. Families must be counselled honestly about cost before PN begins, so that therapy is not stopped abruptly when funds run out.`,
        },
        {
          title: "A simple ward nutrition algorithm",
          content: `1. Screen on admission (MUST or equivalent) and record weight, height, BMI and MUAC.
2. If low risk, encourage normal diet and rescreen weekly.
3. If medium or high risk, perform full assessment, document intake, and identify causes (obstruction, sepsis, pain, poverty, dentition, depression).
4. Decide whether the gut is functional and accessible.
5. If the patient can eat, give fortified food and oral supplements, with intake charts.
6. If the patient cannot eat enough but the gut works, place an appropriate feeding tube and start enteral feeding.
7. If the gut cannot be used or enteral feeding fails for more than about a week, consider PN with a clear goal.
8. Before feeding, assess refeeding risk, give thiamine and start cautiously in at-risk patients.
9. Monitor weight, intake, fluid balance, glucose, electrolytes and the clinical course, and adjust.
10. Plan for discharge: oral supplements, dietary advice, home tube feeding training, and follow-up weight checks.`,
        },
      ],
    },
    {
      title: "Monitoring, Outcomes and Prognosis",
      content: `Nutritional support is a treatment, and like any treatment it needs a goal, a prescription, monitoring and a stopping point. Monitoring has four parts:

| Domain | What to monitor |
|---|---|
| Intake | Actual amount of food, supplement or feed received versus prescribed; interruptions for procedures and fasting |
| Clinical | Weight trend, fluid balance, oedema, wound healing, muscle strength, mobility, tolerance (vomiting, distension, diarrhoea) |
| Biochemical | Glucose, electrolytes including phosphate and magnesium, renal and liver function, CRP and prealbumin trends |
| Device | Tube position and patency, stoma site, central line site and signs of infection |

In practice, patients receive substantially less than prescribed because feeds are stopped for procedures, imaging, physiotherapy and theatre, and are not restarted promptly. Volume-based feeding protocols, in which the daily volume is caught up after interruptions, help close this gap in ICU.

**Prognosis** depends more on the underlying disease and the control of sepsis than on nutrition alone, but nutrition strongly modifies outcome. Severely malnourished surgical patients have higher complication rates and mortality, and correcting malnutrition before elective surgery reduces complications, particularly in those with severe nutritional risk. Weight and muscle recover slowly, over weeks to months; nutritional care must therefore continue after discharge, especially after upper gastrointestinal and cancer surgery, through oral supplements, follow-up weighing and dietitian review. Patients with permanent intestinal failure can live for many years on home PN in centres with the necessary support, though this is rarely available in resource-limited settings, which makes prevention of short bowel syndrome (early recognition of ischaemia, careful resection decisions, second-look laparotomy) all the more important.`,
      subsections: [
        {
          title: "When to stop nutritional support",
          content: `- **Stop enteral tube feeding** when the patient consistently eats enough to meet most of their requirements (often taken as about 75% for several days), weaning gradually by giving tube feeds overnight while eating during the day.
- **Stop PN** when enteral or oral intake meets more than about 60% of requirements, reducing PN gradually; abrupt cessation can cause rebound hypoglycaemia in some patients.
- **Review the goal** regularly: in irreversible terminal illness, artificial nutrition may prolong dying rather than improve life; such decisions are made with the patient and family, respecting cultural and religious values, and documented clearly.
- **Remove unneeded devices** promptly: every day a central line stays in place increases infection risk.`,
        },
        {
          title: "Quality and teamwork",
          content: `Hospitals with nutrition support teams (surgeon or physician, dietitian, pharmacist and specialist nurse) have fewer line infections, fewer metabolic complications and less inappropriate PN. Even where a formal team is not possible, a simple combination of an admission screening tool, a weekly weight, a ward feeding protocol, a line-care bundle and a named person responsible for nutrition decisions improves care. Audit of the number of days patients spend nil by mouth, of weight change during admission and of PN line infections are practical quality measures for any surgical department.`,
        },
      ],
    },
  ],
  keyPoints: [
    "Malnutrition is common in surgical patients, worsens during admission and independently predicts wound infection, anastomotic leak, pneumonia, longer stay and death.",
    "Simple starvation causes adaptive protein sparing through ketosis and a fall in energy expenditure; injury and sepsis abolish this adaptation and cause rapid muscle loss driven by cortisol, catecholamines, glucagon and cytokines.",
    "Screen every surgical admission with a validated tool such as MUST or NRS-2002, and diagnose malnutrition with the GLIM criteria (one phenotypic plus one aetiological criterion).",
    "Serum albumin predicts complications but measures illness and inflammation rather than nutrition, and it does not rise in response to feeding in the acute phase.",
    "Typical adult requirements are energy 25–30 kcal/kg/day, protein 1.2–1.5 g/kg/day (more in burns and fistulae) and water 25–30 mL/kg/day plus measured losses.",
    "Patients with severe nutritional risk should receive 7–14 days of nutritional support before major surgery, even if surgery must be delayed; the enteral route is preferred.",
    "Clear fluids are allowed up to 2 hours and a light meal up to 6 hours before elective anaesthesia; carbohydrate loading reduces postoperative insulin resistance.",
    "Early oral or enteral feeding after gastrointestinal surgery is safe and beneficial; waiting for flatus before feeding has no evidence base.",
    "If the gut works, use it: enteral nutrition is cheaper and safer than parenteral nutrition; PN is reserved for when the gut cannot be used or enteral feeding is inadequate for about a week.",
    "Nasogastric tube position must be confirmed by aspirate pH of 5.5 or below or by chest radiograph, never by the whoosh test.",
    "Refeeding syndrome, with hypophosphataemia as its hallmark, is prevented by identifying risk, giving thiamine first, starting at 10 kcal/kg/day or less, supplementing potassium, phosphate and magnesium and monitoring daily.",
    "Enterocutaneous fistula management follows SNAP: sepsis control, nutrition, anatomy and protection with planned surgery; high-output fistulae lose more than 500 mL daily.",
    "In severe acute pancreatitis enteral nutrition, including nasogastric feeding, is preferred to parenteral nutrition.",
    "Children with severe acute malnutrition need WHO-style stabilisation before non-emergency surgery, with careful rehydration and cautious feeding with F-75.",
  ],
  examTips: [
    "When asked to compare starvation with the metabolic response to injury, organise your answer as a table: energy expenditure, insulin, ketogenesis, gluconeogenesis, protein breakdown and response to feeding.",
    "Know the ESPEN criteria for severe nutritional risk (weight loss over 10–15% in 6 months, BMI under 18.5, SGA C or a very high NRS-2002 score, albumin under 30 g/L without liver or kidney disease) and the recommendation to delay surgery for 7–14 days of support.",
    "In essays on enterocutaneous fistula, quote the output classes and the SNAP sequence, and list the FRIENDS factors that prevent spontaneous closure.",
    "Examiners like the NICE refeeding risk criteria and the rule of thiamine before feeding, starting at no more than 10 kcal/kg/day; state that hypophosphataemia is the hallmark.",
    "If asked about albumin as a nutritional marker, say it predicts outcome but reflects inflammation, dilution and liver synthesis, and compare half-lives with prealbumin.",
    "Be ready to describe step by step how to confirm the position of a nasogastric feeding tube, and why the whoosh test is unsafe.",
    "In viva questions on short bowel syndrome, state the anatomical thresholds, the restriction of hypotonic fluids and the use of high-sodium oral rehydration solution for patients with a jejunostomy.",
  ],
  clinicalPearls: [
    "Ask every patient on the ward round when they last ate a proper meal; the answer often reveals iatrogenic starvation that nobody had noticed.",
    "A belt tightened by several holes or a ring that slips off the finger is a reliable sign of significant weight loss when no recorded weight exists.",
    "A patient with long-standing gastric outlet obstruction is at high risk of refeeding syndrome even if his initial potassium and phosphate are normal; the intracellular stores are empty.",
    "Diarrhoea in a tube-fed patient is usually caused by antibiotics, Clostridioides difficile or sorbitol-containing liquid medicines, not by the feed; review the drug chart before stopping feeds.",
    "Feeding a patient who is still in shock, especially by jejunostomy, risks non-occlusive bowel necrosis; resuscitate first, then feed.",
    "In a patient with a high jejunostomy who is thirsty, drinking more water increases stoma output and sodium loss; the treatment is to restrict hypotonic fluids and give high-sodium oral rehydration solution.",
    "When the operation ends with a high chance that the patient will not eat for a week, place a feeding jejunostomy before closing; it is far cheaper and safer than weeks of PN.",
    "Never sample blood or give drugs through the parenteral nutrition lumen; a new fever with rigors on flushing the line is catheter sepsis until proved otherwise.",
  ],
  commonMistakes: [
    "Keeping patients nil by mouth from midnight before surgery or for days awaiting a theatre slot, causing dehydration, insulin resistance and progressive malnutrition.",
    "Waiting for bowel sounds or flatus before allowing oral intake after uncomplicated abdominal surgery.",
    "Using serum albumin to judge nutritional status or the response to feeding, and prescribing albumin infusions to treat malnutrition.",
    "Starting full-strength feeding immediately in a severely malnourished patient without thiamine or electrolyte monitoring, precipitating refeeding syndrome.",
    "Confirming nasogastric tube position by auscultation of injected air rather than aspirate pH or chest radiograph.",
    "Choosing parenteral nutrition for a patient with a functioning gut because it seems simpler, exposing them to line sepsis and metabolic complications.",
    "Overfeeding critically ill patients with glucose-rich PN, causing hyperglycaemia, fatty liver and increased carbon dioxide production.",
    "Treating diarrhoea in tube-fed patients by stopping the feed without looking for infection or medication causes.",
    "Giving dextrose-containing fluids to a patient with alcohol misuse or hyperemesis before thiamine, precipitating Wernicke encephalopathy.",
  ],
  references: [
    "Weimann A, Braga M, Carli F, et al. ESPEN practical guideline: clinical nutrition in surgery. Clin Nutr. 2021;40(7):4745–4761.",
    "Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650.",
    "Cederholm T, Jensen GL, Correia MITD, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. Clin Nutr. 2019;38(1):1–9.",
    "National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32). London: NICE; 2006, updated 2017.",
    "Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48–79.",
    "McClave SA, Taylor BE, Martindale RG, et al. Guidelines for the provision and assessment of nutrition support therapy in the adult critically ill patient: SCCM and ASPEN. JPEN J Parenter Enteral Nutr. 2016;40(2):159–211.",
    "Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2018. World J Surg. 2019;43(3):659–695.",
    "Veterans Affairs Total Parenteral Nutrition Cooperative Study Group. Perioperative total parenteral nutrition in surgical patients. N Engl J Med. 1991;325(8):525–532.",
    "Casaer MP, Mesotten D, Hermans G, et al. Early versus late parenteral nutrition in critically ill adults. N Engl J Med. 2011;365(6):506–517.",
    "Harvey SE, Parrott F, Harrison DA, et al. Trial of the route of early nutritional support in critically ill adults (CALORIES). N Engl J Med. 2014;371(18):1673–1684.",
    "Heyland D, Muscedere J, Wischmeyer PE, et al. A randomized trial of glutamine and antioxidants in critically ill patients (REDOXS). N Engl J Med. 2013;368(16):1489–1497.",
    "da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178–195.",
    "Fearon K, Strasser F, Anker SD, et al. Definition and classification of cancer cachexia: an international consensus. Lancet Oncol. 2011;12(5):489–495.",
    "World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Geneva: WHO; 2013.",
    "Studley HO. Percentage of weight loss: a basic indicator of surgical risk in patients with chronic peptic ulcer. JAMA. 1936;106(6):458–460.",
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.",
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 58-year-old man with pyloric obstruction from a gastric cancer has lost 14 kg from a usual weight of 70 kg over 4 months. His BMI is 18.0 kg/m² and albumin 28 g/L with normal liver and renal function. He is fit for distal gastrectomy. What is the most appropriate plan?",
      options: [
        "Proceed to gastrectomy within 48 hours to avoid tumour progression",
        "Give 7–14 days of nutritional support, preferably enteral beyond the obstruction, then operate",
        "Give intravenous albumin until the serum albumin exceeds 35 g/L, then operate",
        "Start oral sip feeds and operate when he has regained his usual weight",
        "Give 6 weeks of total parenteral nutrition through a central line before surgery",
      ],
      correctAnswer: 1,
      explanation: "He has severe nutritional risk by ESPEN criteria (20% weight loss, BMI under 18.5, albumin under 30 g/L), so 7–14 days of support before surgery is recommended even if the cancer operation is delayed, ideally by nasojejunal tube beyond the obstruction. Immediate surgery ignores his high complication risk. Albumin infusion does not treat malnutrition. Regaining usual weight would take months and sip feeds cannot pass the obstruction. Prolonged PN is unnecessary when the distal gut can be used.",
    },
    {
      id: "q2",
      question: "A 35-year-old man is admitted 48 hours after a road traffic crash with a femoral shaft fracture and splenectomy. Compared with a healthy man who has been fasting for the same period, which metabolic finding is most characteristic of his state?",
      options: [
        "Marked ketonaemia with reduced urinary nitrogen excretion",
        "Low plasma insulin with high insulin sensitivity",
        "Falling resting energy expenditure and low cortisol",
        "Increased gluconeogenesis that is suppressed by infusing glucose",
        "Increased muscle protein breakdown with high urinary nitrogen loss",
      ],
      correctAnswer: 4,
      explanation: "Injury produces a catabolic flow phase in which cortisol, catecholamines, glucagon and cytokines drive muscle protein breakdown, with large urinary nitrogen losses that feeding reduces but cannot abolish. Marked ketosis with nitrogen conservation and low insulin with high sensitivity describe adaptation to simple starvation. Energy expenditure and cortisol rise rather than fall after injury. Stress gluconeogenesis is characteristically not suppressed by glucose infusion, which is why glucose overfeeding causes hyperglycaemia.",
    },
    {
      id: "q3",
      question: "A 66-year-old woman with a 6-week history of vomiting from gastric outlet obstruction is started on full-strength nasojejunal feeding at 30 kcal/kg/day. On the third day she becomes breathless and confused with ankle oedema. Which biochemical abnormality is the hallmark of the most likely diagnosis?",
      options: [
        "Hypophosphataemia",
        "Hypernatraemia",
        "Hypercalcaemia",
        "Hyperkalaemia",
        "Hypermagnesaemia",
      ],
      correctAnswer: 0,
      explanation: "This is refeeding syndrome: after prolonged starvation, carbohydrate-driven insulin release pushes phosphate, potassium and magnesium into cells, with sodium and water retention causing oedema and heart failure. Hypophosphataemia is the hallmark, causing respiratory muscle weakness, cardiac dysfunction and confusion. Potassium and magnesium fall rather than rise. Sodium retention causes oedema, usually without hypernatraemia. Hypercalcaemia is not a feature; calcium tends to fall with magnesium depletion.",
    },
    {
      id: "q4",
      question: "A house officer inserts a fine-bore nasogastric feeding tube in a 70-year-old man after a stroke. No aspirate can be obtained despite repositioning the patient and injecting a little air. What should be done next before feeding?",
      options: [
        "Inject 20 mL of air and listen over the epigastrium for a whoosh",
        "Start feeding at a slow rate and watch for coughing",
        "Test the tube contents with blue litmus paper",
        "Remove the tube and start parenteral nutrition",
        "Request a chest radiograph interpreted by a competent person",
      ],
      correctAnswer: 4,
      explanation: "When aspirate cannot be obtained or its pH is above 5.5, tube position must be confirmed by a chest radiograph showing the tube in the midline, bisecting the carina and passing below the diaphragm. The whoosh test is unreliable because sound transmits from the airway. Patients after stroke may have no cough reflex, so watching for coughing is dangerous. Litmus paper does not measure pH accurately. Parenteral nutrition is not needed when enteral access can be confirmed.",
    },
    {
      id: "q5",
      question: "A 45-year-old woman has an uncomplicated laparoscopic right hemicolectomy for a caecal adenocarcinoma under an ERAS protocol. On the evening of surgery she is alert, not nauseated and asks for a drink. What is the most appropriate instruction?",
      options: [
        "Keep her nil by mouth until bowel sounds are heard",
        "Allow sips of water only until she passes flatus",
        "Allow oral fluids now and progress to a light diet as tolerated",
        "Keep nil by mouth and start peripheral parenteral nutrition",
        "Insert a nasogastric tube and feed through it overnight",
      ],
      correctAnswer: 2,
      explanation: "Early oral intake, starting within hours of colorectal surgery and progressing as tolerated, is recommended by ESPEN and the ERAS Society and has not been shown to increase anastomotic leak. Waiting for bowel sounds or flatus has no evidence base and simply prolongs starvation. Parenteral nutrition is unnecessary in a well-nourished patient expected to eat soon. Routine nasogastric tubes are discouraged after elective colorectal surgery because they cause discomfort and pulmonary complications.",
    },
    {
      id: "q6",
      question: "A 40-year-old man develops an enterocutaneous fistula 8 days after repair of a typhoid ileal perforation. Output is 1,200 mL/day, he is febrile and CT shows a pelvic abscess. Which step takes priority in his management?",
      options: [
        "Percutaneous or open drainage of the abscess with antibiotics",
        "Immediate laparotomy to resect and close the fistula",
        "Start octreotide to achieve spontaneous closure",
        "Start a high-fibre oral diet to thicken the effluent",
        "Fistulography to define the anatomy before any other treatment",
      ],
      correctAnswer: 0,
      explanation: "In the SNAP sequence, sepsis control comes first: nutrition cannot succeed and the patient may die while an abscess remains undrained. Early definitive surgery in a hostile, inflamed abdomen has high morbidity and is usually delayed for months. Octreotide reduces output but has not been shown to increase closure, and does not treat sepsis. A high-fibre oral diet does not reduce the output of a high-output small bowel fistula. Anatomy is defined after sepsis is controlled and the patient stabilised.",
    },
    {
      id: "q7",
      question: "A 50-year-old man with a GLIM diagnosis of malnutrition is due for elective laparotomy. His serum albumin is 26 g/L and CRP 140 mg/L from a perianal abscess. Which statement about his albumin is most accurate?",
      options: [
        "It confirms that he has had inadequate protein intake for at least 3 weeks",
        "It will rise to normal within a week of adequate enteral feeding",
        "It should be corrected with albumin infusion before surgery",
        "It predicts complications but mainly reflects inflammation and illness severity",
        "It is the best marker for monitoring his response to nutritional support",
      ],
      correctAnswer: 3,
      explanation: "Low albumin is a strong predictor of postoperative complications, but in the presence of a high CRP it mainly reflects the acute phase response, capillary leak and dilution rather than intake. With a half-life of about 20 days, it will not normalise within a week of feeding, and it is a poor marker of response; prealbumin with a falling CRP is more useful. Albumin infusion does not treat malnutrition. A low level cannot by itself prove inadequate intake.",
    },
    {
      id: "q8",
      question: "A 62-year-old woman weighing 60 kg with a BMI of 22 kg/m² is on the surgical ward after an emergency laparotomy. She is not at refeeding risk. Which daily target is most appropriate for her energy and protein requirements?",
      options: [
        "800 kcal and 30 g protein",
        "1,500–1,800 kcal and about 75–90 g protein",
        "2,800 kcal and 60 g protein",
        "3,500 kcal and 180 g protein",
        "1,000 kcal and 150 g protein",
      ],
      correctAnswer: 1,
      explanation: "Typical adult surgical requirements are about 25–30 kcal/kg/day of energy and 1.2–1.5 g/kg/day of protein, giving roughly 1,500–1,800 kcal and 75–90 g for 60 kg. A target of 800 kcal and 30 g would be appropriate only as a cautious start in refeeding risk. 2,800 and 3,500 kcal represent overfeeding, which causes hyperglycaemia and fatty liver. The 1,000 kcal with 150 g option gives excessive protein with inadequate energy.",
    },
    {
      id: "q9",
      question: "A 55-year-old man has 80 cm of jejunum remaining, ending in an end jejunostomy, after resection for mesenteric ischaemia. He is thirsty and drinks 3 litres of water daily, and his stoma output is 3.5 litres daily with a low urinary sodium. What is the most appropriate advice?",
      options: [
        "Increase water intake to 5 litres daily to match losses",
        "Change to fruit juices because they contain potassium",
        "Stop all oral intake permanently and rely only on parenteral fluids",
        "Drink tea and coffee in place of water to reduce output",
        "Restrict hypotonic fluids and drink a glucose-electrolyte solution with at least 90 mmol/L sodium",
      ],
      correctAnswer: 4,
      explanation: "In a short jejunum, hypotonic drinks draw sodium into the lumen and increase stoma output, creating a cycle of thirst and dehydration. The treatment is to restrict hypotonic fluids to about 500–1,000 mL daily and give a high-sodium oral rehydration solution such as St Mark's solution. More water, juices, tea and coffee are all hypotonic and worsen losses. Some oral intake remains valuable for adaptation and quality of life, even if parenteral support is needed.",
    },
    {
      id: "q10",
      question: "A 38-year-old woman is admitted with predicted severe acute gallstone pancreatitis. After 72 hours of resuscitation she has persistent pain and cannot eat. There is no ileus or gastric outlet obstruction. How should she be fed?",
      options: [
        "Keep nil by mouth until amylase normalises to rest the pancreas",
        "Start total parenteral nutrition through a central line",
        "Start enteral feeding, which can be given by nasogastric tube",
        "Start enteral feeding only by surgically placed jejunostomy",
        "Give intravenous dextrose 10% alone until pain resolves",
      ],
      correctAnswer: 2,
      explanation: "In severe acute pancreatitis, enteral nutrition reduces infections, organ failure and mortality compared with parenteral nutrition, and trials show that nasogastric feeding is as safe as nasojejunal feeding in most patients. Resting the pancreas with prolonged fasting is not evidence-based, and amylase does not guide feeding. TPN is reserved for when enteral feeding fails. A surgical jejunostomy is unnecessarily invasive. Dextrose alone provides inadequate nutrition and promotes hyperglycaemia.",
    },
    {
      id: "q11",
      question: "A 47-year-old man with chronic alcohol misuse is admitted with a perforated duodenal ulcer after two weeks of minimal eating. He is confused and ataxic with nystagmus after repair. Before intravenous dextrose was started, what treatment should he have received?",
      options: [
        "Intravenous vitamin K",
        "Oral folic acid",
        "Intravenous magnesium sulphate only",
        "Parenteral thiamine",
        "Intramuscular vitamin B12",
      ],
      correctAnswer: 3,
      explanation: "Confusion, ataxia and ophthalmoplegia or nystagmus in a malnourished drinker suggest Wernicke encephalopathy, which glucose loads can precipitate by consuming the little thiamine that remains. Parenteral thiamine must be given before dextrose or feeding in at-risk patients. Vitamin K corrects coagulopathy, not encephalopathy. Folic acid and B12 treat megaloblastic anaemia. Magnesium is a cofactor that should also be replaced, but on its own does not treat thiamine deficiency.",
    },
    {
      id: "q12",
      question: "A 29-year-old woman with a high-output proximal jejunal fistula is on central parenteral nutrition. On the tenth day she develops fever of 39.2 °C with rigors shortly after the line is flushed. There is no wound collection on ultrasound. What is the most likely diagnosis?",
      options: [
        "Catheter-related bloodstream infection",
        "Refeeding syndrome",
        "Hypersensitivity to the lipid emulsion",
        "Intestinal failure-associated liver disease",
        "Central venous thrombosis without infection",
      ],
      correctAnswer: 0,
      explanation: "Fever with rigors related to flushing a PN line is classic for catheter-related bloodstream infection, the commonest serious complication of PN. Paired central and peripheral cultures are taken and the line usually removed. Refeeding syndrome occurs in the first days of feeding with electrolyte falls, not rigors. Lipid hypersensitivity is rare and usually occurs at first exposure. Liver disease develops over weeks without rigors. Thrombosis causes limb or facial swelling.",
    },
    {
      id: "q13",
      question: "A 3-year-old boy with bilateral pitting pedal oedema, flaky paint dermatosis and a MUAC of 110 mm is referred with an incarcerated inguinal hernia that reduces easily under sedation. There is no sign of strangulation. What is the most appropriate plan for the hernia?",
      options: [
        "Herniotomy on the same day under general anaesthesia",
        "Herniotomy only after he regains normal weight-for-height",
        "Stabilise and treat the malnutrition on WHO lines, then perform herniotomy within the next few days",
        "Rapid intravenous fluid boluses then herniotomy on the same day",
        "Apply a truss and discharge home with dietary advice",
      ],
      correctAnswer: 2,
      explanation: "He has severe acute malnutrition with kwashiorkor. After successful reduction, a short period of WHO-style stabilisation, treating hypoglycaemia, hypothermia, infection and electrolytes with cautious F-75 feeding, reduces anaesthetic and surgical risk, and early herniotomy within days prevents recurrent incarceration. Immediate surgery ignores his high risk. Waiting for full weight recovery leaves him exposed to strangulation for weeks. Rapid fluid boluses can cause heart failure in SAM. Trusses are unsafe and inappropriate in children.",
    },
    {
      id: "q14",
      question: "An 82-year-old woman is admitted with a fractured neck of femur. She lives alone, has lost weight, her MUST score is 3 and she eats less than half of each hospital meal. Her swallow is normal. Which is the most appropriate first nutritional intervention?",
      options: [
        "Insert a percutaneous endoscopic gastrostomy before surgery",
        "Start total parenteral nutrition through a PICC line",
        "Delay hip surgery for two weeks of nutritional repletion",
        "Insert a nasogastric tube and give continuous overnight feeds",
        "Give oral nutritional supplements with mealtime assistance and food charts",
      ],
      correctAnswer: 4,
      explanation: "She is at high risk (MUST 3) but can swallow, so the first step is oral: fortified food, oral nutritional supplements, help at mealtimes and intake monitoring, which have been associated with fewer complications after hip fracture. Hip fracture surgery should not be delayed, because delay increases mortality and complications. A gastrostomy and nasogastric feeding are for patients who cannot swallow or fail oral measures. PN is not indicated when the gut works.",
    },
    {
      id: "q15",
      question: "A 60-year-old man is having a laparotomy for an obstructing carcinoma of the gastric cardia with extensive contamination from a perforation. He is already malnourished, and the surgeon expects that he will not eat adequately for at least 10 days. What is the most appropriate step at the end of the operation?",
      options: [
        "Plan total parenteral nutrition from the first postoperative day",
        "Place a feeding jejunostomy for early enteral nutrition",
        "Plan intravenous dextrose saline until he can eat",
        "Insert a nasogastric tube for aspiration only and review in a week",
        "Plan oral nutritional supplements from the first postoperative day",
      ],
      correctAnswer: 1,
      explanation: "A malnourished patient expected to be unable to eat adequately for more than 7 days should receive early enteral feeding, and a feeding jejunostomy placed at laparotomy provides access distal to the upper GI pathology. TPN is more expensive and carries more infective risk when the distal gut works. Dextrose saline is not nutrition and prolongs starvation. A nasogastric tube for aspiration alone does not feed him. He is not expected to manage adequate oral supplements early.",
    },
    {
      id: "q16",
      question: "A ventilated patient in the surgical ICU is on parenteral nutrition providing glucose at 8 mg/kg/min. His capillary glucose is consistently 14–16 mmol/L, his triglycerides are normal, and weaning is difficult because of rising arterial carbon dioxide. What is the most likely cause of these findings?",
      options: [
        "Essential fatty acid deficiency",
        "Refeeding hypophosphataemia",
        "Catheter-related sepsis",
        "Inadequate protein provision",
        "Overfeeding with glucose",
      ],
      correctAnswer: 4,
      explanation: "Glucose infusion above about 4–5 mg/kg/min exceeds oxidative capacity in insulin-resistant stressed patients, causing hyperglycaemia, fatty liver and increased carbon dioxide production from lipogenesis, which makes weaning difficult. Essential fatty acid deficiency causes dermatitis and occurs with lipid-free regimens over weeks. Hypophosphataemia can impair weaning but does not explain persistent hyperglycaemia and hypercapnia from glucose excess. Sepsis causes fever and instability. Protein deficit does not produce these findings.",
    },
    {
      id: "q17",
      question: "A 48-year-old woman with obstructive jaundice from a pancreatic head carcinoma is scheduled for a Whipple procedure. Her INR is 1.9 and she has no liver metastases. Which nutritional measure most specifically corrects this abnormality before surgery?",
      options: [
        "Parenteral vitamin K",
        "Oral zinc sulphate",
        "Oral vitamin C",
        "Intravenous iron",
        "Intravenous thiamine",
      ],
      correctAnswer: 0,
      explanation: "In obstructive jaundice, absence of bile in the gut impairs absorption of fat-soluble vitamin K, reducing synthesis of factors II, VII, IX and X and raising the INR; parenteral vitamin K bypasses the absorptive problem and usually corrects it within a day or two. Zinc and vitamin C support wound healing but do not affect clotting factors. Iron treats anaemia. Thiamine prevents Wernicke encephalopathy and refeeding complications but has no effect on coagulation.",
    },
    {
      id: "q18",
      question: "A tube-fed patient on the surgical ward develops watery diarrhoea on the fifth day of feeding. She is receiving co-amoxiclav and liquid paracetamol and potassium preparations. What is the most appropriate next step?",
      options: [
        "Stop the enteral feed and start parenteral nutrition",
        "Dilute the feed to half strength indefinitely",
        "Send stool for Clostridioides difficile testing and review her medications",
        "Start loperamide immediately without further assessment",
        "Change to a kitchen-blended feed",
      ],
      correctAnswer: 2,
      explanation: "Diarrhoea in tube-fed patients is usually caused by antibiotics, C. difficile infection or sorbitol and hyperosmolar liquid medicines rather than the feed. Stool testing and medication review come first. Stopping the feed and switching to PN adds starvation and line risk. Diluting feeds reduces nutrition without addressing the cause. Loperamide before excluding C. difficile can be dangerous. A kitchen-blended feed does not address infection or drug causes and carries its own contamination risk.",
    },
    {
      id: "q19",
      question: "A healthy 30-year-old woman is listed as the first case at 8 a.m. for elective laparoscopic cholecystectomy. Under current fasting guidelines, which instruction is most appropriate?",
      options: [
        "Nil by mouth including water from midnight",
        "Light meal until 2 a.m. and clear fluids until 6 a.m.",
        "Full meal until 6 a.m. and water until 7.30 a.m.",
        "Milky tea until 5 a.m. and nothing thereafter",
        "Clear fluids until midnight only",
      ],
      correctAnswer: 1,
      explanation: "For healthy patients having elective surgery, guidelines allow a light meal up to 6 hours and clear fluids up to 2 hours before anaesthesia, so a light meal until 2 a.m. and clear fluids until 6 a.m. are correct. Nil by mouth from midnight, or clear fluids only until midnight, cause unnecessary dehydration and insulin resistance. A full meal at 6 a.m. breaches the 6–8 hour rule. Milky tea counts as non-human milk, needing 6 hours.",
    },
    {
      id: "q20",
      question: "A 65-year-old man with oesophageal carcinoma cannot swallow solids or liquids. He will start neoadjuvant chemoradiotherapy and needs nutritional support for several months before oesophagectomy. The endoscope cannot pass the tumour. Which feeding access is most appropriate?",
      options: [
        "Percutaneous endoscopic gastrostomy",
        "Long-term total parenteral nutrition through a PICC line",
        "Repeated replacement of a nasogastric tube passed blindly",
        "Radiologically or surgically placed feeding jejunostomy or gastrostomy",
        "Oral sip feeds through a straw",
      ],
      correctAnswer: 3,
      explanation: "He needs long-term enteral access and the endoscope cannot pass the tumour, so a PEG is not possible. A radiologically inserted gastrostomy or a surgical feeding jejunostomy (often preferred to preserve the stomach as the future conduit) provides safe long-term access. Months of PN carry unnecessary infection and metabolic risks when the gut works. Blind nasogastric tubes cannot pass the obstruction reliably and risk perforation. Total dysphagia makes oral feeds impossible.",
    },
    {
      id: "q21",
      question: "A 45-year-old woman has a chronic enterocutaneous fistula from the ileum. Fistulography shows a tract about 4 cm long, a distal stricture and no abscess. Despite 8 weeks of good nutrition and no sepsis, the fistula has not closed. Which factor most likely explains the failure to close?",
      options: [
        "A long, narrow fistula tract",
        "Low fistula output",
        "Distal bowel obstruction",
        "Adequate serum albumin",
        "Origin in the ileum rather than the jejunum",
      ],
      correctAnswer: 2,
      explanation: "Distal obstruction is one of the FRIENDS factors that prevent spontaneous closure, because the raised intraluminal pressure keeps the fistula open; the stricture will need surgical correction. A long narrow tract and low output favour closure. Adequate albumin and good nutrition are positive factors. Ileal fistulae, being lower output, generally close more readily than proximal jejunal ones, so origin in the ileum does not explain the failure.",
    },
    {
      id: "q22",
      question: "A malnourished 54-year-old woman with BMI 15 kg/m² and almost no intake for 3 weeks is admitted for treatment of a gastric outlet obstruction. Baseline potassium, phosphate and magnesium are normal. What is the safest initial energy prescription?",
      options: [
        "35 kcal/kg/day from the first day",
        "25 kcal/kg/day from the first day",
        "Full requirement after electrolytes are corrected for a week, with no feeding meanwhile",
        "20 kcal/kg/day with no thiamine because electrolytes are normal",
        "No more than 10 kcal/kg/day, possibly 5 kcal/kg/day, rising slowly over 4–7 days",
      ],
      correctAnswer: 4,
      explanation: "With BMI under 16 and negligible intake for more than 15 days, she is at very high refeeding risk; NICE recommends starting at no more than 10 kcal/kg/day, and 5 kcal/kg/day in extreme cases, with thiamine and electrolyte supplements and gradual increase over 4–7 days. Normal baseline electrolytes do not exclude depleted intracellular stores. Starting at 25 or 35 kcal/kg risks refeeding syndrome. Withholding feeding for a week while correcting electrolytes is unnecessary and prolongs starvation.",
    },
    {
      id: "q23",
      question: "A 34-year-old man has a 35% total body surface area flame burn. Resuscitation is under way and he is haemodynamically stable at 12 hours. Which nutritional strategy is most appropriate?",
      options: [
        "Start enteral feeding within 24 hours with a high protein target",
        "Keep nil by mouth for 72 hours to prevent ileus",
        "Start total parenteral nutrition immediately",
        "Give intravenous dextrose only until the wounds are grafted",
        "Feed with a low-protein diet to protect renal function",
      ],
      correctAnswer: 0,
      explanation: "Major burns produce the greatest hypermetabolic response in clinical practice, and early enteral feeding started within 24 hours preserves gut barrier function, reduces stress ulceration and blunts catabolism; protein needs are about 1.5–2 g/kg/day. Delaying feeding worsens catabolism. TPN is reserved for gut failure and carries higher infection risk in burns. Dextrose alone is not nutrition. Protein restriction is harmful because of large protein losses from wounds.",
    },
    {
      id: "q24",
      question: "A 72-year-old man with cirrhosis and grade 1 hepatic encephalopathy is awaiting umbilical hernia repair. He has lost muscle bulk despite tense ascites. Which dietary advice is most appropriate?",
      options: [
        "Restrict protein to 0.5 g/kg/day to prevent encephalopathy",
        "Fast overnight from 6 p.m. to reduce ammonia production",
        "Base requirements on his current weight including ascites",
        "Provide 1.2–1.5 g/kg/day of protein with a late evening snack",
        "Give branched-chain amino acids only, with no dietary protein",
      ],
      correctAnswer: 3,
      explanation: "Patients with cirrhosis are often sarcopenic and catabolic; protein should not be restricted, even in encephalopathy, and 1.2–1.5 g/kg/day with frequent meals and a late evening carbohydrate-containing snack reduces muscle breakdown during the overnight fast. Protein restriction worsens sarcopenia. A long overnight fast is harmful in cirrhosis, which behaves like accelerated starvation. Weight with ascites overestimates lean mass, so a dry weight is used. Branched-chain amino acids may supplement but should not replace dietary protein.",
    },
    {
      id: "q25",
      question: "A 50-year-old patient has been on central parenteral nutrition for 3 weeks after an anastomotic leak. Oral intake has now reached about 70% of estimated requirements and is improving daily. What is the most appropriate plan?",
      options: [
        "Continue full PN for another 2 weeks to be safe",
        "Reduce and then stop the PN while monitoring glucose, and remove the line when no longer needed",
        "Stop eating and continue PN until the albumin is normal",
        "Stop the PN abruptly and leave the central line in place for future use",
        "Add enteral tube feeding in addition to full PN",
      ],
      correctAnswer: 1,
      explanation: "When oral or enteral intake meets more than about 60% of requirements, PN can be weaned and stopped, with glucose monitoring because abrupt cessation can cause rebound hypoglycaemia, and the central line should be removed promptly because each extra day adds infection risk. Continuing full PN causes overfeeding and line risk. Albumin is not a guide to nutrition. Leaving an unused line invites infection. Adding tube feeding to full PN overfeeds a patient already eating well.",
    },
  ],
};

export default article;
