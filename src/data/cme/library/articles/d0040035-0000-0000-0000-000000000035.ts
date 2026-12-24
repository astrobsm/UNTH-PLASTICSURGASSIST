import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Nutritional Support in Surgery: Assessment, Enteral and Parenteral Nutrition`,

  overview: `Every operation is a planned injury, and every surgical patient must pay for healing out of a nutritional account. A well-nourished young man having an inguinal hernia repair pays easily from his reserves. An elderly woman with gastric outlet obstruction from an antral carcinoma, who has been vomiting for six weeks and has lost a fifth of her body weight, cannot. Her wound breaks down, her anastomosis leaks, she cannot cough out her secretions, she develops pneumonia, and she dies of complications that her tumour alone would not have caused. Malnutrition is therefore not a side issue for the dietitian: it is a surgical risk factor as important as anaemia, diabetes or heart failure, and like them it can be detected, graded and, to a large extent, corrected.

The link between weight loss and surgical death was shown as long ago as 1936, when Studley reported that patients who had lost more than 20% of their body weight before surgery for peptic ulcer had a mortality many times higher than those who had not. Since then, cohort studies across many health systems have shown that between a quarter and a half of patients admitted to surgical wards are malnourished or at nutritional risk, depending on the tool used and the population studied, and that nutritional status often worsens during the hospital stay. Malnourished patients have more infections, more wound and anastomotic failures, longer stays, more readmissions and higher mortality.

Modern nutritional support rests on a few principles. Screen everyone, because malnutrition is easy to miss in a patient who is overweight or oedematous. Assess properly those who screen positive, using weight history, intake, muscle mass and the disease process rather than a single serum albumin. Estimate requirements rather than guessing. Use the gut whenever it works and can be accessed safely, but do not let a non-functioning gut leave a patient starving for weeks. Anticipate and prevent refeeding syndrome. Integrate nutrition with Enhanced Recovery After Surgery (ERAS) care: avoid prolonged fasting, load carbohydrate before surgery, and feed early after it.

In Nigeria and much of West Africa, the problem is sharper. Patients often present late, after weeks of dysphagia, vomiting or intestinal obstruction; typhoid ileal perforation, enterocutaneous fistulae, burns and advanced malignancy are common; commercial feeds and parenteral nutrition bags are costly and frequently paid for out of pocket; and dietetic services, trace-element assays and central venous access may be limited. A surgeon who understands the physiology can still deliver effective nutritional support with a nasogastric tube, kitchen-prepared feeds, a feeding jejunostomy placed at laparotomy, careful electrolyte monitoring and a clear plan. This lecture covers the science, the guidelines and the practical decisions, from the final examination level to the depth expected in the fellowship examinations.`,

  learningObjectives: [
    `Define malnutrition, sarcopenia and cachexia, and explain how starvation and the metabolic response to surgery interact to deplete lean body mass.`,
    `Screen and assess surgical patients for nutritional risk using validated tools (NRS-2002, MUST, SGA, GLIM) and interpret anthropometric and biochemical markers correctly, including the limits of serum albumin.`,
    `Estimate energy, protein, fluid, electrolyte and micronutrient requirements for adults and children, and adjust them for critical illness, burns, obesity and organ failure.`,
    `Decide when nutritional support is indicated before and after surgery, choose between oral supplements, enteral and parenteral nutrition, and select the appropriate enteral access route.`,
    `Prescribe and monitor enteral and parenteral nutrition, and recognise and manage their mechanical, infective, gastrointestinal and metabolic complications.`,
    `Identify patients at risk of refeeding syndrome and prevent, recognise and treat it.`,
    `Apply ERAS nutritional principles, including shortened fasting, carbohydrate loading, early oral feeding and immunonutrition, and plan nutrition for fistulae, short bowel, pancreatitis and trauma.`,
    `Adapt nutritional support for children, older adults and pregnant women, and deliver safe support in resource-limited Nigerian hospitals.`,
  ],

  sections: [
    {
      title: `Definitions and the Scale of the Problem`,
      content: `Malnutrition (undernutrition) is a state resulting from lack of intake or uptake of nutrition that leads to altered body composition, chiefly reduced fat-free mass and body cell mass, and to diminished physical and mental function and impaired clinical outcome from disease. The definition matters because it is functional: the question is not whether a patient looks thin, but whether their nutritional state will impair their recovery.`,
      subsections: [
        {
          title: `Key terms`,
          content: `| Term | Definition | Surgical relevance |
| --- | --- | --- |
| Malnutrition | Altered body composition and function from inadequate intake or uptake, with or without inflammation | Independent predictor of complications and death |
| Nutritional risk | Likelihood of developing malnutrition or of poor outcome related to nutrition, combining current status and disease severity | The target of screening tools such as NRS-2002 |
| Sarcopenia | Progressive loss of skeletal muscle mass and strength or function | Predicts falls, prolonged ventilation and complications, even in obese patients |
| Cachexia | Disease-related wasting driven by systemic inflammation (cancer, sepsis, heart failure), not fully reversed by feeding | Explains why some cancer patients keep losing muscle despite adequate intake |
| Sarcopenic obesity | Low muscle mass hidden within a high body mass index | Easily missed; BMI alone is falsely reassuring |
| Kwashiorkor and marasmus | Classical childhood protein-energy malnutrition: oedematous and non-oedematous forms | Still seen in Nigerian paediatric surgical practice |

Malnutrition in surgical patients is usually disease-related rather than due to simple lack of food. Two mechanisms combine: reduced intake (anorexia, dysphagia, vomiting, obstruction, fasting for investigations) and increased or altered requirements (inflammation, sepsis, tumour, trauma, losses from fistulae and stomas).`,
        },
        {
          title: `Epidemiology and outcomes`,
          content: `Across hospital series worldwide, roughly a quarter to a half of surgical inpatients are malnourished or at risk at admission, with higher figures in gastrointestinal cancer, head and neck cancer, older adults and those admitted as emergencies. Prevalence depends heavily on the tool used, which is why numbers from different studies should not be compared uncritically. Nutritional status commonly deteriorates during admission because of repeated fasting, unappetising food, pain, opioids, ileus and poor documentation of intake.

Nigerian and other West African hospital studies have also reported a high burden of malnutrition among surgical patients, compounded by late presentation, poverty, and diseases that directly impair intake, such as oesophageal and gastric cancer, gastric outlet obstruction from peptic ulcer disease, typhoid perforation, abdominal tuberculosis and burns. Local prevalence figures vary widely between centres and tools, so the practical lesson is to screen every patient rather than to rely on an assumed rate.

The consequences are well documented: impaired wound healing and wound dehiscence, anastomotic leak, hospital-acquired pneumonia and surgical site infection, pressure injuries, prolonged ventilation, loss of independence, longer stays and increased mortality. Studley's 1936 observation in peptic ulcer surgery and the Veterans Affairs Total Parenteral Nutrition Cooperative Study of 1991 remain the classic demonstrations that severe preoperative malnutrition predicts death and that targeted support helps the severely malnourished.`,
        },
      ],
    },
    {
      title: `Physiology: Starvation and the Response to Injury`,
      content: `Understanding why surgical patients lose muscle so quickly explains most of the rules of nutritional support. Two processes run together: adaptation to starvation, which conserves protein, and the catabolic response to injury, which overrides that adaptation and consumes protein.`,
      subsections: [
        {
          title: `Simple starvation`,
          content: `In the first 24 hours of fasting, blood glucose is maintained by hepatic glycogenolysis. Liver glycogen stores (roughly 70–100 g in an adult) are largely exhausted within a day. Glucose then comes from gluconeogenesis, using amino acids released from skeletal muscle, glycerol from fat and lactate. The brain, red cells and renal medulla depend on glucose, so early starvation costs muscle protein.

Within several days, adaptation occurs. Insulin falls, fat is mobilised, the liver produces ketone bodies, and the brain progressively uses ketones for much of its energy. Gluconeogenesis from protein falls, resting energy expenditure falls, and nitrogen loss in the urine drops substantially. A healthy adult can survive total starvation (with water) for weeks because of this protein-sparing adaptation, and death occurs when roughly a third to a half of body protein has been lost.

The key point is that adaptation depends on low insulin and an absence of inflammation. Giving a small amount of glucose, as in a dextrose infusion, partly blunts ketosis without supplying protein, which is one reason why "dextrose drips" are not nutrition.`,
        },
        {
          title: `The metabolic response to injury`,
          content: `Surgery, trauma, burns and sepsis trigger a neuroendocrine and inflammatory response: catecholamines, cortisol, glucagon and growth hormone rise; cytokines such as interleukin-1, interleukin-6 and tumour necrosis factor alpha are released; and peripheral tissues become resistant to insulin. Cuthbertson described an initial short "ebb" phase of reduced metabolic rate and hypoperfusion followed by a "flow" phase of hypermetabolism and catabolism, which may last days after an elective operation or weeks after major burns or sepsis.

During the flow phase:
- Muscle protein is broken down to supply amino acids (notably glutamine and alanine) for gluconeogenesis, acute phase protein synthesis, immune cells and wound repair.
- Hyperglycaemia occurs from increased glucose production and insulin resistance, and is not suppressed by feeding.
- Ketogenic adaptation does not occur, so protein loss continues even when fat stores are large.
- The liver switches synthesis towards acute phase proteins (C-reactive protein, fibrinogen) and away from albumin and transthyretin (prealbumin).
- Capillary leak shifts albumin and water into the interstitium, causing oedema and weight gain that mask loss of lean tissue.

Nitrogen losses after major abdominal surgery may be moderately increased, while severe burns and multiple trauma can produce very large losses. This lean tissue cannot be fully spared by feeding during the acute phase; the aim is to limit the loss, avoid overfeeding, and rebuild during recovery. Prolonged immobility adds disuse atrophy, so early mobilisation is part of nutritional therapy.`,
        },
        {
          title: `Why this matters for wound healing`,
          content: `Wound healing needs amino acids (especially for collagen synthesis), energy, vitamin C (proline and lysine hydroxylation), zinc (DNA and protein synthesis), vitamin A (epithelialisation, and it partly counters the effect of corticosteroids) and adequate perfusion and oxygen. A patient who has lost more than about 10% of body weight shows measurable impairment of wound strength and immune function. The repair of an anastomosis, a laparotomy wound, a skin graft or a pressure sore competes with the rest of the body for a shrinking pool of protein, so nutrition is part of every wound management plan.`,
        },
      ],
    },
    {
      title: `Nutritional Screening and Assessment`,
      content: `Screening is a rapid process applied to every admission to identify those at risk. Assessment is a detailed evaluation by a trained clinician or dietitian of those who screen positive, establishing the diagnosis, severity and cause of malnutrition and forming the basis of a plan. ESPEN recommends screening all surgical patients at admission and before major surgery, and re-screening weekly during the stay.`,
      subsections: [
        {
          title: `Validated screening tools`,
          content: `| Tool | Components | Interpretation | Notes |
| --- | --- | --- | --- |
| NRS-2002 | Impaired nutritional status (weight loss, BMI, intake) scored 0–3; disease severity scored 0–3; plus 1 if aged 70 or more | Total of 3 or more means at nutritional risk; plan support | Recommended by ESPEN for hospital inpatients; validated in surgical cohorts |
| MUST | BMI score, unplanned weight loss score, acute disease effect score | 0 low risk, 1 medium risk, 2 or more high risk | Simple, widely used in the UK and in community settings |
| SGA | History (weight change, intake, symptoms, function, disease) and examination (fat, muscle, oedema) | A well nourished, B moderately or suspected malnourished, C severely malnourished | Validated against outcomes in surgical patients; needs training |
| MNA and MNA-SF | Intake, weight loss, mobility, stress, neuropsychological state, BMI or calf circumference | Short form 12–14 normal, 8–11 at risk, 0–7 malnourished | Designed for older adults |
| STRONGkids and similar | Clinical assessment, high-risk disease, intake and losses, weight loss | Low, medium or high risk | Paediatric screening |

ESPEN defines severe nutritional risk in surgical patients as at least one of: weight loss of more than 10–15% within six months, BMI below 18.5 kg/m², SGA grade C or NRS-2002 score above 5, or serum albumin below 30 g/L in the absence of hepatic or renal dysfunction. These patients benefit most from preoperative support.`,
        },
        {
          title: `The GLIM criteria for diagnosis`,
          content: `The Global Leadership Initiative on Malnutrition (GLIM, 2019) created a consensus diagnosis after a positive screen. At least one phenotypic and one aetiological criterion are required.

| Domain | Criterion | Threshold |
| --- | --- | --- |
| Phenotypic | Weight loss | More than 5% within six months, or more than 10% beyond six months |
| Phenotypic | Low BMI | Below 20 kg/m² if under 70 years, below 22 kg/m² if 70 or older (lower cut-offs in Asian populations) |
| Phenotypic | Reduced muscle mass | By validated body composition method, or by surrogate such as calf or arm circumference |
| Aetiological | Reduced intake or assimilation | 50% or less of requirement for more than one week, any reduction for more than two weeks, or chronic malabsorption |
| Aetiological | Inflammation | Acute disease or injury, or chronic disease-related inflammation |

Severity is graded on the phenotypic criteria. Stage 2 (severe) malnutrition includes weight loss of more than 10% within six months or more than 20% beyond six months, or BMI below 18.5 kg/m² under 70 years (below 20 kg/m² at 70 or older), or severe muscle deficit. The aetiological criterion guides treatment: a patient whose loss is driven by inflammation needs the inflammation controlled as well as feeding.`,
        },
        {
          title: `History and examination`,
          content: `The single most useful question is: what did you weigh before you became ill, and how quickly has your weight changed? Calculate the percentage loss as (usual weight minus current weight) divided by usual weight, multiplied by 100. Ask about intake (fraction of normal meals), dysphagia, vomiting, diarrhoea, stoma or fistula output, alcohol, functional decline (walking, climbing stairs, getting up from a chair) and medications that impair appetite or absorption.

Examination looks for:
- Fat loss over the triceps, the orbital fat pads and the ribs.
- Muscle wasting of temporalis, deltoids, interossei, quadriceps and calves.
- Oedema and ascites, which hide weight loss and may reflect hypoalbuminaemia, heart failure or liver disease.
- Micronutrient signs: angular stomatitis and glossitis (B vitamins), bleeding gums and perifollicular haemorrhage (vitamin C), dermatitis and poor wound healing (zinc), night blindness and xerophthalmia (vitamin A), peripheral neuropathy and confusion (thiamine).
- Pressure areas and wounds that are failing to heal.

Hand-grip strength measured with a dynamometer is a simple, cheap test of muscle function and falls before mass is lost. Mid-upper-arm circumference (MUAC) and triceps skinfold are useful where accurate weighing is impossible, as in bed-bound or oedematous patients.`,
        },
        {
          title: `Biochemistry and its limits`,
          content: `| Marker | Half-life | Use | Pitfalls |
| --- | --- | --- | --- |
| Albumin | About 20 days | Strong prognostic marker of surgical risk | Falls with inflammation, capillary leak, dilution, liver and renal disease; slow to respond to feeding |
| Transferrin | About 8 days | Intermediate marker | Rises in iron deficiency, falls in inflammation |
| Transthyretin (prealbumin) | About 2–3 days | Trend during refeeding | A negative acute phase protein; falls in sepsis regardless of intake |
| Retinol-binding protein | About 12 hours | Very short-term response | Raised in renal failure |
| C-reactive protein | Hours | Interpreting the above; inflammation is an aetiological GLIM criterion | Not a nutritional marker itself |
| Lymphocyte count | Not applicable | Low in severe malnutrition | Non-specific |
| Urea and urinary urea nitrogen | Not applicable | Nitrogen balance | Requires accurate 24-hour urine |

Low albumin in a surgical patient tells you that the patient is sick and at high risk; it does not by itself tell you that the patient is malnourished, and giving albumin infusions does not correct malnutrition. Transthyretin rising together with a falling C-reactive protein suggests anabolism has begun. Before starting any feed, check urea, creatinine, sodium, potassium, phosphate, magnesium, calcium, glucose, liver function tests and full blood count, because these determine the refeeding risk and form the baseline for monitoring.`,
        },
        {
          title: `Nitrogen balance`,
          content: `Nitrogen balance compares intake with losses. Nitrogen intake (g) equals protein intake (g) divided by 6.25, because protein is about 16% nitrogen. Nitrogen output is estimated from 24-hour urinary urea nitrogen plus about 4 g for faecal, skin and non-urea urinary losses. A negative balance indicates catabolism. The estimate is unreliable in renal failure, with large fistula or wound losses, and with incomplete urine collections, so it is a research and specialist tool more than a ward routine.`,
        },
      ],
    },
    {
      title: `Estimating Nutritional Requirements`,
      content: `Requirements are estimated, prescribed, delivered and then reviewed against the patient's progress. Indirect calorimetry is the reference method for energy expenditure in critically ill patients but is rarely available; in practice, weight-based equations are used, with judgement.`,
      subsections: [
        {
          title: `Energy and protein`,
          content: `| Situation | Energy (kcal/kg/day) | Protein (g/kg/day) | Comment |
| --- | --- | --- | --- |
| Stable surgical inpatient | 25–30 | 1.0–1.5 | ESPEN surgery guidance targets about 1.5 g/kg/day protein |
| Critical illness, early acute phase | Below measured or estimated expenditure (hypocaloric), building up over the first days | Up to about 1.3, reached progressively | Avoid overfeeding in the first days (ESPEN ICU 2019) |
| Critical illness, recovery | 25–30 or more | 1.3–2.0 | Rehabilitation phase needs more |
| Major burns | Higher, often guided by calorimetry or formulae | 1.5–2.0 | Hypermetabolism can persist for months |
| Refeeding risk | Start 10 kcal/kg/day (5 in extreme cases) and increase gradually | As tolerated | See the refeeding section |
| Obesity (BMI 30 or more) | Based on adjusted or ideal body weight | ASPEN: about 2.0 g/kg ideal body weight (up to 2.5 at BMI 40 or more); ESPEN: about 1.3 g/kg adjusted body weight | Avoid feeding to actual weight; guidelines differ |

Calculate the energy contribution of each substrate: carbohydrate about 4 kcal/g (dextrose monohydrate, the form in intravenous solutions, provides about 3.4 kcal/g), protein about 4 kcal/g, and fat about 9 kcal/g; a 20% lipid emulsion provides about 2 kcal/mL including its glycerol and phospholipid. Guidelines differ in whether protein calories are counted within the energy target; state which convention you are using.

Glucose oxidation is limited (ESPEN advises not exceeding about 5 mg/kg/min of glucose in critically ill patients) and excess glucose causes hyperglycaemia, fatty liver and increased carbon dioxide production, which can delay weaning from a ventilator. Intravenous lipid in adults is usually kept within about 1.0–1.5 g/kg/day.`,
        },
        {
          title: `Fluid and electrolytes`,
          content: `Adult maintenance water is roughly 25–35 mL/kg/day, adjusted for fever, losses from drains, nasogastric aspirates, fistulae and stomas, and for cardiac, renal and hepatic disease. Typical daily maintenance electrolyte requirements in adults are approximately:

| Electrolyte | Typical daily requirement |
| --- | --- |
| Sodium | 1 mmol/kg |
| Potassium | 1 mmol/kg |
| Phosphate | 0.3–0.5 mmol/kg |
| Magnesium | 0.1–0.2 mmol/kg |
| Calcium | 0.1 mmol/kg |

Gastrointestinal losses must be replaced on top of maintenance and match the composition of the fluid lost: gastric aspirate is rich in hydrogen and chloride ions, while small-bowel and fistula effluent is rich in sodium and bicarbonate. Measure losses daily and weigh the patient regularly.`,
        },
        {
          title: `Micronutrients`,
          content: `Every complete nutritional regimen must supply vitamins and trace elements from the first day. Commercial enteral feeds are nutritionally complete when given at their full intended volume; at lower volumes they may not meet micronutrient needs. Parenteral nutrition contains none unless they are added, so vitamin and trace element preparations must be prescribed daily.

Particular deficiencies matter in surgery:
- Thiamine: alcohol misuse, prolonged vomiting, hyperemesis, bariatric surgery and refeeding; deficiency causes Wernicke encephalopathy, high-output cardiac failure and lactic acidosis.
- Zinc: large losses in diarrhoea, fistula effluent and burns exudate; deficiency impairs healing and causes a periorificial rash.
- Vitamin C: poor diets, smoking; scurvy impairs collagen formation and causes wound breakdown.
- Vitamin K: prolonged antibiotics and fat malabsorption; check coagulation before procedures.
- Vitamin B12 and folate: after gastrectomy and ileal resection; total gastrectomy or resection of more than about 60 cm of terminal ileum needs lifelong parenteral B12 (for example hydroxocobalamin 1 mg intramuscularly every three months), and levels should be checked at least yearly after partial gastrectomy.
- Iron: chronic blood loss from gastrointestinal malignancy and hookworm infestation.
- Copper and selenium: long-term PN and high fistula losses.`,
        },
      ],
    },
    {
      title: `Indications and Timing of Nutritional Support`,
      content: `Nutritional support is indicated when a patient is malnourished, or is expected to be unable to eat enough for a significant period. ESPEN surgical guidance states that nutritional therapy should begin without delay in patients with malnutrition, and in patients without malnutrition if it is anticipated that they will be unable to eat for more than five days perioperatively, or will be unable to maintain oral intake above 50% of requirements for more than seven days.`,
      subsections: [
        {
          title: `A stepwise algorithm`,
          content: `1. Screen every patient at admission (NRS-2002 or MUST) and before major surgery.
2. If at risk, perform a full assessment (SGA or GLIM), estimate requirements and identify the cause.
3. Ask whether the patient can eat. If yes, optimise oral intake: food fortification, help with meals, treatment of nausea, pain and dental problems, and oral nutritional supplements (ONS).
4. If oral intake will remain below about 50% of requirements for more than about seven days, or the patient cannot swallow safely, start enteral tube feeding.
5. If the gut is non-functional, inaccessible or cannot meet requirements, consider parenteral nutrition, alone or as a supplement to enteral feeding.
6. Before feeding any at-risk patient, assess refeeding risk and plan electrolytes and thiamine.
7. Set measurable goals (weight, intake, function, wound healing), monitor, and review the route and target at least weekly.

The guiding phrase "if the gut works, use it" is correct but incomplete. A better version is: if the gut works and can be accessed safely, use it; if it cannot deliver enough, supplement; and never allow a patient to starve while waiting for the gut to recover.`,
        },
        {
          title: `Preoperative nutritional support`,
          content: `For a patient at severe nutritional risk awaiting major elective surgery, ESPEN recommends nutritional therapy for 7–14 days before surgery, even if the operation must be delayed. The oral or enteral route is preferred. Preoperative parenteral nutrition is reserved for severely malnourished patients who cannot be adequately fed enterally.

The VA Cooperative Study, published in 1991, randomised malnourished patients undergoing laparotomy or thoracotomy to preoperative TPN or no preoperative nutrition. Overall, infectious complications were increased in the TPN group, but the severely malnourished patients had fewer non-infectious complications without an increase in infections. The lesson still holds: aggressive preoperative parenteral feeding helps the severely malnourished and can harm those with mild or borderline malnutrition.

For oncological surgery, delaying an operation to improve nutrition must be balanced against tumour progression. In practice, two weeks of enteral feeding (often via a nasogastric tube, or a feeding tube passed beyond an obstructing lesion) is usually acceptable. In a patient with complete gastric outlet obstruction, decompression with a nasogastric tube, correction of the hypochloraemic hypokalaemic metabolic alkalosis, and feeding via a nasojejunal tube placed endoscopically past the obstruction is a practical preoperative plan.`,
        },
        {
          title: `Postoperative nutritional support`,
          content: `After most operations, including colorectal resection and many upper gastrointestinal procedures, oral intake (including clear fluids) can begin within hours, as tolerated. Early oral or enteral feeding does not increase anastomotic leak and is associated with fewer infections and shorter stays. Lewis and colleagues' 2001 meta-analysis in the BMJ supported early feeding after gastrointestinal surgery.

Tube feeding should be started within 24 hours of surgery in patients who cannot start early oral feeding, including:
- those undergoing major head and neck or gastrointestinal surgery for cancer;
- severe trauma, including brain injury;
- those with obvious malnutrition at the time of surgery;
- those in whom oral intake will be inadequate for more than seven days.

Start at a low rate (for example 10–20 mL/h) and increase according to tolerance; full requirements may take 5–7 days to reach. Combined enteral and parenteral nutrition is considered when enteral intake remains below about 50% of requirements for more than seven days.`,
        },
        {
          title: `Measuring response and prognosis`,
          content: `Nutritional status is a modifiable risk factor. In severely malnourished patients, preoperative support for 7–14 days reduces postoperative complications, and early postoperative feeding reduces infections and length of stay. The EFFORT trial (2019) in medical inpatients at nutritional risk showed that individualised nutritional support reduced adverse outcomes and mortality, reinforcing that systematic screening and support translate into hard outcomes.

Response to nutritional support should be judged by function and clinical progress rather than by serum albumin alone: improving grip strength and mobility, wound healing, stabilising weight (once oedema is accounted for), falling inflammatory markers with rising transthyretin, and achieving the intake target. Some patients, particularly those with uncontrolled sepsis or advanced cancer cachexia, will continue to lose lean mass despite adequate feeding; their outcome depends on controlling the underlying disease. In palliative care, the goals of feeding shift towards comfort and the patient's wishes, and artificial nutrition should be discussed openly as a medical treatment that can be withheld or withdrawn.`,
        },
      ],
    },
    {
      title: `ERAS and Perioperative Metabolic Care`,
      content: `Enhanced Recovery After Surgery programmes treat nutrition as a core element. The aim is to reduce the metabolic stress response and insulin resistance, keep the gut functioning, and get patients eating and moving as early as possible.`,
      subsections: [
        {
          title: `Fasting and carbohydrate loading`,
          content: `Traditional "nil by mouth from midnight" leaves patients fasted far longer than necessary, often for 12–18 hours, and an emergency list that is delayed can leave them fasted for a full day or more. Anaesthetic guidelines allow solids up to six hours and clear fluids up to two hours before induction of anaesthesia in most elective patients (with caution in delayed gastric emptying, gastric outlet obstruction and achalasia).

Preoperative carbohydrate loading uses a clear, iso-osmolar complex carbohydrate drink. A widely used regimen is 800 mL of a 12.5% carbohydrate drink the evening before surgery and 400 mL two to three hours before induction. It reduces postoperative insulin resistance, thirst, hunger and anxiety. Its use in diabetic patients is debated and requires individual judgement.`,
        },
        {
          title: `The ERAS nutritional bundle`,
          content: `| Phase | Element | Rationale |
| --- | --- | --- |
| Before admission | Screening, preoperative nutrition when at severe risk, prehabilitation (exercise plus protein) | Build reserves and function |
| Before surgery | Short fasting, carbohydrate loading, no routine bowel preparation where not indicated | Reduce insulin resistance and dehydration |
| During surgery | Goal-directed or restrictive balanced fluids, minimally invasive approach, avoid routine nasogastric tubes | Reduce gut oedema and ileus |
| After surgery | Early oral intake, opioid-sparing analgesia, early mobilisation, glucose control, ONS | Restart anabolism, prevent muscle loss |

Routine nasogastric decompression after elective laparotomy does not reduce leak or complications and delays feeding; it should be used selectively. Excess crystalloid causes bowel wall oedema, prolonged ileus and weight gain that masks muscle loss.`,
        },
        {
          title: `Immunonutrition`,
          content: `Immunonutrition formulas are enriched with arginine, omega-3 fatty acids and nucleotides. Several meta-analyses have suggested fewer infectious complications and shorter stays when given perioperatively to patients undergoing major gastrointestinal cancer surgery, especially if malnourished, although many trials were industry-funded and the quality of evidence is modest. ESPEN suggests perioperative (or at least postoperative) use in malnourished patients undergoing major cancer surgery. Arginine-enriched formulas are generally avoided in severe sepsis because of theoretical concern about nitric oxide production. Glutamine supplementation is no longer recommended routinely in critically ill patients after the REDOXS trial (2013) suggested harm in those with multiorgan failure.`,
        },
        {
          title: `Glycaemic control`,
          content: `Perioperative hyperglycaemia, whether from diabetes, stress or feeding, increases infection and wound complications. Measure capillary glucose regularly in all fed patients, more often during PN. The early Leuven trial (2001) suggested benefit from intensive insulin therapy (4.4–6.1 mmol/L) in surgical intensive care, but the larger NICE-SUGAR trial (2009) found that a tight target of 4.5–6.0 mmol/L caused more severe hypoglycaemia and higher 90-day mortality than a conventional target of 10 mmol/L or less. Moderate targets (commonly around 6–10 mmol/L, depending on guideline) are therefore used. Hyperglycaemia during feeding should prompt a review for overfeeding and infection as well as insulin.`,
        },
      ],
    },
    {
      title: `Enteral Nutrition: Routes of Access`,
      content: `Enteral nutrition (EN) is delivery of nutrients into the gastrointestinal tract, by mouth as supplements or, more usually in this context, through a tube. Compared with parenteral nutrition it is cheaper, more physiological, preserves mucosal structure and gut-associated lymphoid tissue, and causes fewer infectious complications in most comparisons. It is the default route whenever the gut is functional and accessible.`,
      subsections: [
        {
          title: `Choosing the route`,
          content: `| Route | Placement | Best for | Problems |
| --- | --- | --- | --- |
| Nasogastric (NG) | Bedside | Short-term feeding (up to about 4–6 weeks) with normal gastric emptying | Displacement, misplacement into airway, aspiration, sinusitis, nasal pressure ulcers |
| Nasojejunal (NJ) or nasoduodenal | Endoscopic, fluoroscopic or self-advancing; also at laparotomy | Gastroparesis, gastric outlet obstruction, severe pancreatitis with intolerance of gastric feeds, high aspiration risk | Displacement, harder to place, needs continuous feeding |
| Percutaneous endoscopic gastrostomy (PEG) | Endoscopic | Long-term feeding (beyond about 4–6 weeks), neurological dysphagia, head and neck cancer | Peristomal infection, buried bumper, leak, peritonitis, needs patent oesophagus |
| Radiologically inserted gastrostomy (RIG) | Fluoroscopic or CT | When endoscope cannot pass (obstructing oesophageal or pharyngeal tumour) | Requires interventional radiology |
| Surgical gastrostomy (Stamm, Witzel, Janeway) | Open or laparoscopic | When PEG or RIG is unavailable or impossible, or at laparotomy | General anaesthetic, leak |
| Feeding jejunostomy (needle catheter or Witzel) | At laparotomy, or laparoscopic | After oesophagectomy, total gastrectomy, pancreatoduodenectomy, major trauma laparotomy | Tube blockage, leak, small-bowel volvulus around the fixation, rare bowel necrosis |

The duration of expected feeding and the presence or absence of a patent upper gastrointestinal tract are the two main decisions. Gastric feeding is preferred where possible because the stomach handles bolus feeds and osmotic loads better. Post-pyloric feeding is chosen when gastric feeding is not tolerated or the stomach is bypassed or obstructed.`,
        },
        {
          title: `Placing and confirming a nasogastric tube`,
          content: `Measure the length from the nose to the earlobe to the xiphisternum, lubricate, pass the tube along the floor of the nasal cavity, and ask the alert patient to swallow as it is advanced. Feeding tubes are fine bore (typically 6–8 French) and more comfortable than wide-bore drainage tubes, but they collapse on aspiration more easily.

Misplacement of a feeding tube into the bronchial tree, with feed then given into the lung, is a recognised cause of death and is classed as a "never event" in the NHS in England. Confirmation before first use and before every feed is mandatory:
- First-line test: aspirate and check the pH with CE-marked pH paper; a pH of 5.5 or lower supports gastric placement.
- If no aspirate can be obtained or the pH is above 5.5 (for example in patients on acid suppression), obtain a chest radiograph read by a competent person, confirming that the tube passes down the midline, bisects the carina, crosses the diaphragm, and has its tip below the left hemidiaphragm.
- Do not use auscultation of injected air ("whoosh test"), litmus paper, or the absence of respiratory distress; these are unreliable.
- Mark and record the external length; recheck after vomiting, coughing bouts or suspected displacement.

In patients with base of skull fractures or after recent nasal or transsphenoidal surgery, the nasal route is contraindicated; use an orogastric tube. A nasal bridle can secure tubes in confused patients who repeatedly pull them out.`,
        },
        {
          title: `Feeding jejunostomy at laparotomy`,
          content: `When a surgeon performs a major upper gastrointestinal resection or a laparotomy in a severely malnourished patient who is unlikely to eat for a week or more, placing a feeding jejunostomy at the same operation is cheap insurance. A loop of proximal jejunum about 20–40 cm beyond the duodenojejunal flexure is chosen. In the Witzel technique, the catheter enters the lumen through a purse-string and is buried in a seromuscular tunnel of 4–5 cm; in the needle catheter technique, a fine catheter is tunnelled submucosally. The jejunum is fixed to the anterior abdominal wall around the exit site over several centimetres to prevent leak and torsion, and the catheter is secured to the skin.

Feeding can begin within 24 hours, starting slowly with a standard polymeric feed given continuously. Do not bolus feed into the jejunum, because it causes cramps, diarrhoea and dumping. Flush with water before and after feeds and medications to prevent blockage. Abdominal pain and distension on a jejunal feed warrant stopping the feed and considering the rare but serious complication of non-occlusive small-bowel necrosis.`,
        },
        {
          title: `Contraindications to enteral feeding`,
          content: `Absolute or strong contraindications include mechanical bowel obstruction distal to the feeding site, uncontrolled shock with ongoing vasopressor escalation (because of the risk of non-occlusive mesenteric ischaemia), uncontrolled upper gastrointestinal bleeding, abdominal compartment syndrome, and a high-output proximal fistula with no access distal to it. Relative contraindications include prolonged ileus, severe diarrhoea, intestinal ischaemia and very short bowel. Many apparent contraindications are temporary: once shock is controlled, low-volume "trophic" feeding can begin, and distal access beyond a proximal fistula or obstruction can often be obtained.`,
        },
      ],
    },
    {
      title: `Enteral Feeds, Regimens and Complications`,
      content: `Choosing the right feed and the right regimen prevents most complications. In nearly all surgical patients, a standard polymeric feed is appropriate.`,
      subsections: [
        {
          title: `Types of enteral feed`,
          content: `| Type | Composition | Use |
| --- | --- | --- |
| Standard polymeric | Intact protein, complex carbohydrate, long-chain triglycerides; about 1 kcal/mL; with or without fibre | Most patients with normal digestion |
| High energy or high protein | About 1.5–2 kcal/mL, or increased protein density | Fluid restriction, high requirements |
| Peptide-based (semi-elemental) | Hydrolysed protein, often with medium-chain triglycerides | Malabsorption, pancreatic insufficiency, intolerance of polymeric feed, short bowel |
| Elemental | Free amino acids, glucose polymers, minimal fat | Severe malabsorption, some Crohn disease; hyperosmolar and costly |
| Disease-specific | Renal (low electrolyte, concentrated), diabetic, hepatic, pulmonary | Selected cases; evidence for superiority is limited |
| Immunonutrition | Arginine, omega-3 fatty acids, nucleotides | Major cancer surgery in malnourished patients |
| Kitchen-prepared (blenderised) | Blended local foods, sometimes fortified | Where commercial feeds are unaffordable; needs dietetic input |

Oral nutritional supplements (sip feeds) are commercial drinks or puddings providing concentrated energy and protein, usually 300–600 kcal per day in two or three servings. They improve intake in patients who can swallow but cannot eat enough.`,
        },
        {
          title: `Regimens and administration`,
          content: `Feeding may be continuous by pump, intermittent (several hours on, several hours off), or bolus by syringe into the stomach. Continuous feeding is used in the critically ill and for all post-pyloric feeding. Bolus feeding is more physiological and allows mobility, but only into the stomach.

Practical rules:
- Nurse the patient with the head of the bed raised to 30–45 degrees during feeding and for about an hour afterwards.
- Start at a low rate and increase stepwise to the target over 24–72 hours, or more slowly if refeeding risk is present.
- Flush tubes with water (commonly 30 mL) before and after feeds and each medication.
- Give medications as liquids where possible, one at a time, never mixed with feed; do not crush enteric-coated or modified-release tablets.
- Record volume delivered, not just volume prescribed. Interruptions for procedures, fasting and tube problems commonly reduce delivery substantially, which is why volume-based protocols that "catch up" missed volume are used in intensive care.
- Gastric residual volume monitoring is less emphasised than before. ESPEN ICU guidance suggests delaying feeding when residual volume exceeds 500 mL over six hours and considering a prokinetic.`,
        },
        {
          title: `Complications of enteral nutrition`,
          content: `| Category | Complication | Prevention and management |
| --- | --- | --- |
| Mechanical | Tube misplacement, displacement, blockage, nasal ulceration, sinusitis | Confirm position, secure with tape or bridle, flush regularly; unblock with warm water, not cola or juice |
| Aspiration | Aspiration pneumonia | Head-up position, post-pyloric feeding if gastric feeds are not tolerated, prokinetics (metoclopramide or erythromycin), review sedation |
| Gastrointestinal | Diarrhoea, nausea, vomiting, distension, constipation | Look for causes other than the feed first: antibiotics, Clostridioides difficile infection, sorbitol-containing liquid medicines, laxatives, hypoalbuminaemic gut oedema |
| Metabolic | Refeeding syndrome, hyperglycaemia, dehydration or hypernatraemia with concentrated feeds, fluid overload | Electrolyte monitoring, slow start where at risk, glucose monitoring, free water |
| Infective | Contaminated feed, especially decanted or kitchen-made feeds | Closed systems where possible, hang time limits, clean preparation |
| Rare and serious | Non-occlusive bowel necrosis with jejunal feeding in shocked patients | Avoid aggressive jejunal feeding during unresolved shock; stop if pain and distension develop |
| Access-specific | PEG site infection, buried bumper syndrome, leak, peritonitis after early tube dislodgement | Daily site care, rotate and advance the tube weekly once the tract is healed; urgent review if a new tube dislodges |

Diarrhoea is the most common reason feeds are stopped and the most commonly misattributed. Before slowing or stopping a feed, review the drug chart and send a stool sample. Changing to a fibre-containing or peptide feed may help once other causes are excluded.`,
        },
      ],
    },
    {
      title: `Parenteral Nutrition: Indications and Prescribing`,
      content: `Parenteral nutrition (PN) is the intravenous delivery of some or all nutritional requirements. Total parenteral nutrition (TPN) provides all requirements; supplemental PN tops up inadequate enteral intake. PN is a lifesaving therapy for intestinal failure and a hazardous one if prescribed casually. It should be managed by a nutrition team wherever one exists.`,
      subsections: [
        {
          title: `Indications`,
          content: `PN is indicated when the gastrointestinal tract cannot be used, cannot be accessed, or cannot absorb enough, for a period long enough to cause harm. In general:
- Intestinal failure: short bowel syndrome, high-output proximal fistula, extensive mucosal disease, chronic intestinal pseudo-obstruction.
- Prolonged postoperative ileus or mechanical obstruction where surgery is delayed or not possible.
- Severe malnutrition before surgery when enteral feeding is not possible.
- Inability to reach requirements enterally for more than seven days in a patient already at risk.
- Selected cases of severe acute pancreatitis that do not tolerate enteral feeding.
- Severe mucositis or graft-versus-host disease of the gut.

PN is not indicated for a well-nourished patient expected to eat within about a week, for patients with a functioning accessible gut, or as a substitute for good analgesia and early mobilisation in an uncomplicated postoperative ileus.

The timing of PN in intensive care has been studied in large trials. EPaNIC (2011) found that withholding supplemental PN until the eighth day in ICU patients who were not severely malnourished led to faster recovery and fewer infections than early supplemental PN. CALORIES (2014) showed no difference in mortality between early parenteral and early enteral feeding in critically ill adults when delivered carefully, and NUTRIREA-2 (2018) found no mortality difference in shocked ventilated patients but more gastrointestinal complications with full early enteral feeding. In a well-nourished patient there is therefore no urgency to start PN in the first days; in a severely malnourished patient, PN should not be delayed if enteral feeding is impossible.`,
        },
        {
          title: `Venous access`,
          content: `PN solutions are hyperosmolar. Concentrated glucose and amino acid solutions damage the endothelium of small veins, causing thrombophlebitis. Central venous access (tip at the junction of the superior vena cava and right atrium) allows high osmolarity solutions to be diluted rapidly by high blood flow.

| Access | Typical use | Notes |
| --- | --- | --- |
| Peripheral cannula | Short-term peripheral PN (usually up to about 10–14 days) | Osmolarity kept below about 850–900 mOsm/L; lipid helps lower osmolarity; rotate site |
| Peripherally inserted central catheter (PICC) | Weeks to a few months | Avoid in patients who may need fistulae for dialysis |
| Non-tunnelled central venous catheter | Short-term inpatient PN | Higher infection risk; ideally a dedicated lumen |
| Tunnelled cuffed catheter or implanted port | Long-term or home PN | Lowest infection rate for long-term use |

A dedicated lumen should be reserved for PN, used for nothing else (no blood sampling, no drug injections), and handled with strict aseptic technique. Most catheter-related bloodstream infections are preventable.`,
        },
        {
          title: `Composition of a PN regimen`,
          content: `A PN prescription supplies:
- Nitrogen as crystalline amino acid solutions, at the protein targets above.
- Carbohydrate as glucose (dextrose) solutions, the main non-protein energy source.
- Lipid emulsions, which provide concentrated energy and essential fatty acids. Older soybean-based emulsions are rich in pro-inflammatory omega-6 fatty acids and phytosterols; newer mixed emulsions contain medium-chain triglycerides, olive oil and fish oil, and are associated with less liver dysfunction in long-term use.
- Water and electrolytes, including phosphate, magnesium and calcium, adjusted daily from blood results.
- Vitamins (water-soluble and fat-soluble) and trace elements (zinc, copper, selenium, manganese, iron, iodine, chromium, molybdenum), added daily.

Non-protein energy is usually split between glucose and lipid, often in roughly a 60:40 to 70:30 ratio, to avoid the complications of excess glucose. Commercial multi-chamber bags (amino acids, glucose and lipid in separate compartments mixed just before use) are convenient, stable and reduce compounding errors, but vitamins and trace elements must still be added under aseptic conditions. In units without aseptic pharmacy compounding, multi-chamber bags are usually the safest option.`,
        },
        {
          title: `Monitoring PN`,
          content: `| Parameter | Frequency at the start | Frequency when stable |
| --- | --- | --- |
| Capillary glucose | Every 4–6 hours, more if unstable | Daily or less |
| Fluid balance and weight | Daily | Daily to weekly |
| Sodium, potassium, urea, creatinine | Daily | Two or three times weekly |
| Phosphate, magnesium, calcium | Daily until stable (especially with refeeding risk) | Twice weekly |
| Liver function tests, triglycerides | Baseline, then weekly | Weekly to monthly |
| Full blood count, C-reactive protein | Baseline, then twice weekly | Weekly |
| Catheter site and temperature | Every shift | Daily |
| Zinc, copper, selenium, vitamins, iron studies | Baseline when possible | Every 2–6 months in long-term PN |

Triglycerides above about 4.5 mmol/L (thresholds vary between guidelines) during lipid infusion call for reducing or pausing lipid.`,
        },
        {
          title: `Stopping PN`,
          content: `PN should be weaned as enteral or oral intake increases, not stopped abruptly when the patient starts to eat a little. A common approach is to reduce PN in step as the patient reliably achieves a rising fraction of requirements orally or enterally, and to stop once enteral intake meets most of the target (often quoted as around 60–75%) for several days. If PN is stopped suddenly, check blood glucose because rebound hypoglycaemia can occur, particularly if insulin was being given with it.`,
        },
      ],
    },
    {
      title: `Complications of Parenteral Nutrition`,
      content: `Complications of PN are mechanical (related to the catheter), infective, metabolic and hepatobiliary. Most are preventable with good technique, a dedicated team and disciplined monitoring.`,
      subsections: [
        {
          title: `Catheter-related complications`,
          content: `| Complication | Features | Management |
| --- | --- | --- |
| Insertion injury | Pneumothorax, arterial puncture, haemothorax, malposition, arrhythmia, air embolism | Ultrasound-guided insertion, confirm tip position, chest radiograph after jugular or subclavian approaches |
| Catheter-related bloodstream infection (CRBSI) | Fever, rigors (classically when the line is flushed), raised inflammatory markers, positive paired cultures | Blood cultures from the line and a peripheral vein; remove the line for Staphylococcus aureus, Candida, septic shock or tunnel infection; antibiotic and lock therapy may salvage long-term lines with less virulent organisms |
| Exit-site and tunnel infection | Erythema, tenderness, discharge | Swab, antibiotics; tunnel infection usually needs removal |
| Occlusion | Inability to infuse or aspirate | Check for kinks and position; thrombolytic or other locks per protocol |
| Venous thrombosis | Arm, neck or face swelling | Doppler ultrasound, anticoagulation; line removal depends on need |

Candidaemia in a patient on PN requires line removal, antifungal therapy and fundoscopy to exclude endophthalmitis. Fever in a PN patient is a catheter infection until proven otherwise, but do not forget anastomotic leak, intra-abdominal collections and pneumonia.`,
        },
        {
          title: `Metabolic complications`,
          content: `| Complication | Cause | Prevention or management |
| --- | --- | --- |
| Hyperglycaemia | Insulin resistance, excess glucose, sepsis | Limit glucose load, insulin, look for infection |
| Hypoglycaemia | Sudden cessation of PN, excess insulin | Taper PN, check glucose after stopping |
| Refeeding syndrome | Rapid feeding after starvation | Identify risk, slow start, electrolytes and thiamine |
| Electrolyte disturbance | Fistula losses, renal failure, inadequate provision | Daily bloods and adjustment |
| Hypertriglyceridaemia | Excess lipid, sepsis, pancreatitis, propofol | Reduce lipid, count propofol lipid calories |
| Fluid overload | Large volumes, cardiac or renal failure | Concentrated regimens, daily weights |
| Hypercapnia | Excess glucose (high respiratory quotient) | Avoid overfeeding in ventilated patients |
| Micronutrient deficiency | Failure to add vitamins and trace elements | Prescribe daily; monitor in long-term PN |
| Metabolic bone disease | Long-term PN | Vitamin D, calcium, phosphate, bone density monitoring |

Overfeeding is a frequent and avoidable error. It causes hyperglycaemia, fatty liver, fluid retention, increased carbon dioxide production and infection, without improving outcomes.`,
        },
        {
          title: `Liver and gallbladder disease`,
          content: `Intestinal failure-associated liver disease (IFALD) ranges from steatosis (raised transaminases, common in adults within weeks of overfeeding) to cholestasis (particularly in neonates and infants, in whom it can progress to fibrosis and liver failure). Risk factors include sepsis, short bowel with absent enteral stimulation, overfeeding with glucose or lipid, soybean-based lipid emulsions, and continuous rather than cyclical infusion.

Prevention and management include treating sepsis, avoiding overfeeding, maintaining some enteral intake (even small volumes stimulate bile flow), cycling PN over 12–16 hours in stable patients, reducing soybean lipid or changing to a mixed or fish-oil-containing emulsion, and referral to an intestinal failure centre if progressive. Gallbladder stasis on PN predisposes to biliary sludge, gallstones and acalculous cholecystitis.`,
        },
      ],
    },
    {
      title: `Refeeding Syndrome`,
      content: `Refeeding syndrome is the potentially fatal shift of fluid and electrolytes that can occur when nutrition is restarted, by any route, in a patient who has been starved or severely malnourished. It is common in surgical practice, frequently unrecognised, and almost entirely preventable.`,
      subsections: [
        {
          title: `Pathophysiology`,
          content: `During starvation, intracellular stores of phosphate, potassium and magnesium become depleted, although serum levels may remain normal because of shrinkage of cell mass and reduced renal excretion. Insulin is low and fat is the main fuel.

When carbohydrate is reintroduced, insulin secretion rises. Insulin drives glucose, phosphate, potassium and magnesium into cells and stimulates protein and glycogen synthesis, which consume phosphate (for adenosine triphosphate and 2,3-diphosphoglycerate) and thiamine (a cofactor for carbohydrate metabolism). Serum phosphate, potassium and magnesium fall sharply. Insulin also has an antinatriuretic effect, causing sodium and water retention and expanding the extracellular volume. Hypophosphataemia is the hallmark.

The consequences include:
- Cardiac: arrhythmias, heart failure, sudden death.
- Respiratory: diaphragmatic weakness and respiratory failure, failure to wean from ventilation.
- Neurological: confusion, seizures, coma, Wernicke encephalopathy, peripheral neuropathy.
- Haematological: haemolysis, impaired leucocyte function, reduced tissue oxygen delivery.
- Musculoskeletal: rhabdomyolysis and weakness.
- Fluid: oedema and fluid overload.`,
        },
        {
          title: `Who is at risk`,
          content: `The NICE criteria (CG32) are widely used. A patient is at high risk if they have one or more of the following:
- BMI below 16 kg/m².
- Unintentional weight loss of more than 15% within the previous 3–6 months.
- Little or no nutritional intake for more than ten days.
- Low potassium, phosphate or magnesium levels before feeding.

Or two or more of the following:
- BMI below 18.5 kg/m².
- Unintentional weight loss of more than 10% within the previous 3–6 months.
- Little or no nutritional intake for more than five days.
- A history of alcohol misuse or drugs including insulin, chemotherapy, antacids or diuretics.

Surgical patients particularly at risk include those with oesophageal or gastric cancer, prolonged gastric outlet obstruction, enterocutaneous fistulae, chronic alcohol use, anorexia nervosa, prolonged postoperative ileus and repeated fasting, and the elderly after weeks of poor intake. ASPEN published its own consensus criteria in 2020, which differ slightly in thresholds and in grading of risk.`,
        },
        {
          title: `Prevention and treatment`,
          content: `NICE recommends that patients at high risk start at a maximum of 10 kcal/kg/day, increasing slowly to meet or exceed full needs by 4–7 days, with 5 kcal/kg/day in extreme cases (for example BMI below 14 kg/m² or negligible intake for more than 15 days). ASPEN suggests starting with 100–150 g of dextrose or 10–20 kcal/kg for the first 24 hours and advancing by about a third of the goal every 1–2 days, with closer electrolyte checks (every 12 hours for the first three days in high-risk patients). The guidelines differ in detail, but both emphasise a cautious start, early electrolyte correction and close monitoring.

Practical steps:
1. Identify risk before the first feed and document it.
2. Check potassium, phosphate, magnesium, calcium, sodium, renal function and glucose before feeding.
3. Give thiamine before feeding starts and continue for the first days (NICE: thiamine 200–300 mg daily orally, with vitamin B compound strong, or an intravenous B vitamin preparation when oral intake is not possible; ASPEN suggests 100 mg before feeding and daily for 5–7 days).
4. Give a balanced multivitamin and trace element supplement.
5. Start feeding slowly and provide oral, enteral or intravenous potassium, phosphate and magnesium unless levels are already high.
6. Restore circulatory volume carefully, avoiding sodium and fluid overload.
7. Monitor electrolytes at least daily for the first week, plus fluid balance, weight, glucose, pulse and cardiac rhythm in severe cases.
8. If serum phosphate, potassium or magnesium fall significantly, slow or pause the feed, replace intravenously according to local protocols, and restart at a lower rate once corrected.

Do not withhold feeding altogether out of fear of refeeding syndrome: underfeeding is also harmful. The aim is a controlled, monitored start.`,
        },
      ],
    },
    {
      title: `Nutrition in Specific Surgical Conditions`,
      content: `Several surgical conditions have particular nutritional problems and guidelines. The general principles apply throughout, but the details differ.`,
      subsections: [
        {
          title: `Enterocutaneous fistula`,
          content: `Enterocutaneous fistulae are a major source of malnutrition, sepsis and death in Nigerian surgical wards, often following operations for typhoid perforation, obstructed hernia, trauma or difficult adhesiolysis. Management follows the SNAP or SOWATS principles: control Sepsis, optimise Nutrition, define the Anatomy, and plan the definitive Procedure, while protecting the skin and correcting fluid and electrolytes throughout.

| Output category | Volume per 24 hours | Implications |
| --- | --- | --- |
| Low output | Less than 200 mL | More likely to close spontaneously; oral or enteral feeding usually possible |
| Moderate output | 200–500 mL | Intermediate |
| High output | More than 500 mL | Major fluid, electrolyte and nutrient losses; often needs PN at first |

Nutritional strategy:
- Correct dehydration and electrolytes first, replacing measured losses.
- Feed enterally where possible: distal fistulae (colonic, distal ileal) usually allow oral feeding. A proximal fistula may permit feeding via a tube placed beyond it, or "fistuloclysis" (feeding into the distal limb through the fistula).
- Use PN for high-output proximal fistulae, at least initially, while sepsis is controlled.
- Reduce output with proton pump inhibitors, loperamide and, in selected high-output cases, somatostatin analogues; restrict hypotonic oral fluids.
- Replace zinc, magnesium and other losses.
- Defer definitive surgery until sepsis has resolved, nutrition is restored and the abdomen has softened, often many months after the index operation.

Factors that prevent spontaneous closure are summarised by the mnemonic FRIENDS: Foreign body, Radiation, Inflammation or infection, Epithelialisation of the tract, Neoplasm, Distal obstruction, and a Short tract (or Steroids in some versions).`,
        },
        {
          title: `Intestinal failure and short bowel syndrome`,
          content: `Intestinal failure is the reduction of gut function below the minimum needed to absorb macronutrients and water and electrolytes, so that intravenous supplementation is required. ESPEN classifies it functionally into three types:

| Type | Description | Typical setting |
| --- | --- | --- |
| Type 1 | Acute, short-term, self-limiting | Postoperative ileus; usually days |
| Type 2 | Prolonged acute in metabolically unstable patients, needing weeks to months of PN | Intra-abdominal sepsis, fistulae, abdominal catastrophe |
| Type 3 | Chronic, in metabolically stable patients, needing months to years of PN | Short bowel, chronic dysmotility; home PN |

Short bowel syndrome in adults is usually considered when less than about 200 cm of small intestine remains. Prognosis for independence from PN depends on the length remaining, whether the colon is in continuity (the colon absorbs water and sodium and salvages energy from fermentation), and whether the ileocaecal valve and terminal ileum are preserved. Patients with an end jejunostomy are the most difficult: they lose large volumes of sodium-rich fluid and should restrict hypotonic drinks (water, tea) and take a glucose–electrolyte solution with a sodium content of about 90 mmol/L or more, such as the St Mark's solution. Loss of the terminal ileum causes vitamin B12 and bile salt malabsorption, gallstones and, if the colon is present, oxalate renal stones. Intestinal rehabilitation, glucagon-like peptide-2 analogues (teduglutide), and intestinal transplantation are specialist options.`,
        },
        {
          title: `Acute pancreatitis`,
          content: `Patients with mild acute pancreatitis can resume oral diet as soon as pain allows; they do not need special nutrition. In severe pancreatitis, enteral nutrition is preferred to PN because it reduces infectious complications, organ failure and, in meta-analyses, mortality. Nasogastric feeding is tolerated by most patients and is a reasonable first choice; nasojejunal feeding is used when gastric feeding is not tolerated (gastric outlet compression, vomiting). PN is reserved for those who cannot tolerate enteral nutrition or in whom targets cannot be met. The Dutch PYTHON trial (2014) found that early nasoenteric feeding was not superior to an oral diet started at 72 hours, with tube feeding if needed, in predicted severe pancreatitis. Routine "pancreatic rest" with prolonged fasting is no longer recommended.`,
        },
        {
          title: `Trauma, burns, head injury and the ICU`,
          content: `Severe trauma and major burns produce some of the most intense catabolic states known. Start enteral feeding early (within 24–48 hours) once resuscitation is under way. Burns patients need high protein intake, attention to zinc, copper, selenium and vitamin C, glucose control, and early excision and grafting, which shortens the hypermetabolic period. Patients with severe head injury commonly have delayed gastric emptying and benefit from post-pyloric feeding when gastric feeds fail.

In the intensive care unit, ESPEN 2019 recommends early enteral nutrition within 48 hours in patients who cannot eat, starting with hypocaloric feeding (not exceeding 70% of energy expenditure) in the early phase and increasing to 80–100% after the third day. The EFFORT Protein trial (2023) did not show benefit from higher protein delivery in critically ill patients and suggested possible harm in those with acute kidney injury, so very high protein targets are no longer pursued uncritically.`,
        },
        {
          title: `Cancer, liver and renal disease`,
          content: `Cancer patients are often cachectic: inflammation and tumour-derived factors drive muscle loss that feeding alone does not reverse. Support combines nutrition with exercise and treatment of the tumour. Patients undergoing head and neck or oesophageal chemoradiotherapy frequently need tube feeding, sometimes by prophylactic gastrostomy.

In cirrhosis, avoid prolonged fasting (a late evening snack reduces overnight catabolism), give normal or increased protein (protein restriction worsens sarcopenia and is no longer recommended for encephalopathy), and correct thiamine and zinc deficiency. In renal failure, do not restrict protein in patients receiving dialysis (they lose amino acids into dialysate), adjust potassium and phosphate, and use concentrated feeds in fluid overload.`,
        },
        {
          title: `After gastrectomy and bariatric surgery`,
          content: `Gastric resection and bariatric operations permanently change how food is stored, mixed and absorbed, and the late nutritional consequences are a favourite fellowship viva topic.

| Problem | Mechanism | Management |
| --- | --- | --- |
| Early dumping (within about 30 minutes of a meal) | Rapid entry of hyperosmolar food into the small bowel draws fluid into the lumen and releases vasoactive gut hormones | Small frequent dry meals, fluids between rather than with meals, avoid simple sugars; octreotide in refractory cases |
| Late dumping (about 1–3 hours after a meal) | Rapid glucose absorption, exaggerated insulin release, then reactive hypoglycaemia | Avoid simple sugars, complex carbohydrate and protein with each meal; acarbose or octreotide if severe |
| Vitamin B12 deficiency | Loss of intrinsic factor (total gastrectomy) or reduced acid and intrinsic factor | Lifelong parenteral B12 after total gastrectomy; monitor after partial gastrectomy and bypass |
| Iron deficiency anaemia | Loss of acid (needed to reduce iron) and bypass of the duodenum | Oral or intravenous iron; check ferritin regularly |
| Calcium and vitamin D deficiency, metabolic bone disease | Duodenal bypass and fat malabsorption | Calcium and vitamin D supplements, bone density monitoring |
| Weight loss and protein-energy malnutrition | Early satiety, small gastric reservoir, fear of eating, bacterial overgrowth | Dietetic follow-up, energy-dense small meals, ONS |
| Thiamine deficiency | Persistent vomiting, especially after bariatric surgery | Urgent thiamine; never give dextrose first |

After bariatric surgery, lifelong multivitamin and mineral supplements and regular follow-up are standard, and malabsorptive procedures carry the highest risk. Any patient with a previous bypass who presents vomiting and confused should be treated for Wernicke encephalopathy without waiting for a level.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `The principles of screening, estimation of requirements and route selection apply to all ages, but children, older adults and pregnant women each have distinctive needs and risks.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `Children have smaller reserves and higher requirements per kilogram than adults, so they become malnourished faster. A term neonate has little fat and glycogen, and a preterm infant even less. Growth itself is a requirement.

Assessment uses weight, length or height and head circumference plotted on WHO growth charts as z-scores. Weight-for-height below minus 2 standard deviations indicates wasting (below minus 3, severe wasting); height-for-age below minus 2 indicates stunting. In children aged 6–59 months, a MUAC below 115 mm or bilateral pitting oedema indicates severe acute malnutrition.

Maintenance fluids are commonly estimated with the Holliday–Segar formula: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg and 20 mL/kg/day for each kilogram above 20 kg. Energy and protein needs per kilogram are highest in infancy and fall with age; paediatric dietitians and ESPGHAN/ESPEN/ESPR paediatric PN guidelines (2018) should guide prescriptions.

Surgical issues in Nigerian children include severe acute malnutrition in children with typhoid perforation, intussusception presenting late, Hirschsprung disease, burns and Burkitt lymphoma. Children with severe acute malnutrition need cautious rehydration (the WHO protocols warn that standard rehydration fluids can precipitate heart failure), treatment of hypoglycaemia, hypothermia and infection, and stabilisation with F-75 therapeutic milk before transition to F-100 or ready-to-use therapeutic food. Non-urgent surgery should wait until the child has stabilised. Neonates with gastroschisis, intestinal atresia or necrotising enterocolitis often need PN, and are particularly susceptible to IFALD; early minimal enteral feeding, preferably with breast milk, helps protect the liver and gut.`,
        },
        {
          title: `Older adults`,
          content: `Older surgical patients often have sarcopenia, poor dentition, reduced appetite, dysphagia after stroke, depression, cognitive impairment and polypharmacy. Malnutrition in the elderly predicts delirium, falls, pressure injuries and loss of independence after surgery. Screen with MNA-SF or MUST; remember that a BMI that looks normal may hide significant muscle loss.

Practical measures include assisted feeding at mealtimes, protecting mealtimes from ward rounds and procedures, oral nutritional supplements, dentures in place, swallowing assessment, early mobilisation and minimising sedatives. In hip fracture patients, oral nutritional supplements are recommended by ESPEN to reduce complications. Decisions about long-term tube feeding in patients with advanced dementia require careful, ethical discussion: PEG feeding has not been shown to prolong life or prevent aspiration in that setting.`,
        },
        {
          title: `Pregnancy`,
          content: `Pregnant surgical patients (for example with appendicitis, cholecystitis, trauma or intestinal obstruction) have increased requirements: energy needs rise by roughly 300–450 kcal/day in the second and third trimesters, and requirements for protein, folate, iron, iodine and calcium increase. Prolonged fasting in pregnancy produces ketosis more quickly than in non-pregnant women.

Hyperemesis gravidarum can lead to severe dehydration, hypokalaemia, weight loss and Wernicke encephalopathy, which can be precipitated by giving dextrose without thiamine. Give thiamine before dextrose-containing fluids in any vomiting pregnant woman. If oral intake cannot be restored, nasogastric or nasojejunal feeding is preferred, and PN is used only when enteral feeding fails. Obstetric and dietetic input is essential, and folic acid and other micronutrients must continue.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `In many Nigerian hospitals, the barriers to good nutritional support are cost, supply and systems rather than knowledge. Commercial feeds and PN bags are expensive and often paid for out of pocket; there may be no nutrition team, no aseptic pharmacy compounding unit, limited phosphate and magnesium assays outside working hours, and intermittent availability of feeding pumps. Excellent results are still achievable with a disciplined approach.`,
      subsections: [
        {
          title: `Making enteral feeding work`,
          content: `Practical strategies include:
- Screen every surgical admission with a simple tool such as MUST, and record weight on admission and weekly. A ward weighing scale and a measuring tape for MUAC are the most cost-effective nutrition equipment.
- Prefer the enteral route vigorously; it is cheaper, safer and more widely available than PN.
- Place a feeding jejunostomy at laparotomy when the patient is malnourished and unlikely to eat for a week or more (for example after gastrectomy, repair of perforation with peritonitis, or re-laparotomy for leak). It costs a few minutes and a fine catheter, and may avoid weeks of starvation or expensive PN.
- Use nasogastric tubes for kitchen-prepared feeds where commercial feeds are unaffordable. With dietetic guidance, blended feeds can be made from locally available foods such as pap (ogi or akamu), milk, eggs, soya, groundnut paste, plantain and vegetables, with oil and sugar to increase energy density. Strain through a fine sieve to prevent blockage, prepare fresh, refrigerate if possible, and discard unused portions after a few hours.
- Teach relatives to give bolus gastric feeds safely (upright position, flushing, hand hygiene) and to record what is given; family members are often the main carers.
- Give oral rehydration solution for high stoma or jejunostomy output when commercial glucose–electrolyte solutions are unavailable, and restrict plain water.`,
        },
        {
          title: `Safe use of PN with limited resources`,
          content: `When PN is genuinely needed:
- Use commercial multi-chamber bags rather than ward-mixed solutions; ward mixing of glucose, amino acids, lipid and electrolytes outside a sterile pharmacy environment increases infection and precipitation risks.
- Remember that commercial bags usually lack vitamins and trace elements; add them as available or provide them by other routes, and give thiamine.
- Peripheral PN with a low osmolarity three-chamber bag can bridge short periods when central access or its safe care is not available.
- Reserve a dedicated catheter lumen, insert lines with full aseptic technique, and audit line infections.
- Plan the duration and the exit strategy from the start, and discuss costs openly with the family so that PN is not stopped abruptly when funds run out.
- Always monitor electrolytes, especially phosphate, potassium and magnesium; if phosphate cannot be measured, assume high refeeding risk in starved patients and feed cautiously with supplementation.

A dextrose 5% or 10% infusion is not nutrition: a litre of dextrose 5% provides only about 170 kcal and no protein. Leaving a malnourished patient on dextrose infusions for a week after laparotomy is starvation with an intravenous line.`,
        },
        {
          title: `Systems and teamwork`,
          content: `Successful units build systems: a nutrition screening field on the admission clerking sheet; weekly weights on the vital signs chart; a nutrition column on the ward round checklist; pre-printed enteral feeding and refeeding protocols; a named dietitian for the surgical wards; a simple PN prescribing chart; and audit of outcomes such as days to first feed and catheter infection rates. Teaching nurses and relatives to recognise feed intolerance, tube displacement and early signs of refeeding is as important as any prescription.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Between a quarter and a half of surgical inpatients are malnourished or at nutritional risk, and malnutrition independently increases complications, length of stay and mortality.`,
    `Screen every surgical patient with a validated tool (NRS-2002, MUST, MNA-SF in older adults) at admission and weekly; diagnose and grade malnutrition with SGA or GLIM.`,
    `Serum albumin is a marker of illness severity and surgical risk, not of nutritional status; it falls with inflammation and responds slowly to feeding.`,
    `Typical adult targets are 25–30 kcal/kg/day and 1.0–1.5 g/kg/day protein, with hypocaloric feeding early in critical illness and use of adjusted weight in obesity.`,
    `Start nutritional therapy without delay in malnourished patients, and in others who will not eat for more than five days or will eat less than half of requirements for more than seven days.`,
    `Patients at severe nutritional risk benefit from 7–14 days of preoperative nutrition, even if surgery is delayed; the enteral route is preferred.`,
    `ERAS nutrition means short fasting (six hours solids, two hours clear fluids), carbohydrate loading, selective nasogastric tubes and early oral or enteral feeding after surgery.`,
    `Use the gut whenever it works and can be safely accessed; choose nasogastric feeding for the short term, post-pyloric feeding when gastric feeding fails, and gastrostomy or jejunostomy for the long term.`,
    `Confirm every nasogastric feeding tube before use by aspirate pH of 5.5 or less, or by a correctly interpreted chest radiograph; never by the whoosh test.`,
    `PN is for a non-functioning, inaccessible or insufficient gut; it needs central access (or low-osmolarity peripheral solutions), a dedicated lumen, daily vitamins and trace elements, and close metabolic monitoring.`,
    `Refeeding syndrome, with hypophosphataemia as its hallmark, is prevented by identifying risk, starting at around 10 kcal/kg/day in high-risk patients, giving thiamine first and replacing phosphate, potassium and magnesium.`,
    `Dextrose infusions are not nutrition, and diarrhoea on enteral feeding is usually caused by drugs or infection rather than the feed.`,
  ],

  examTips: [
    `When asked how to assess nutritional status, structure your answer as history (weight loss percentage, intake), examination (fat, muscle, oedema, micronutrient signs), anthropometry (BMI, MUAC, grip strength), biochemistry (with the caveat about albumin and inflammation) and a validated tool.`,
    `Quote the ESPEN surgical criteria for severe nutritional risk and the 7–14 day preoperative feeding recommendation; examiners like the VA Cooperative Study as evidence that preoperative TPN helps only the severely malnourished.`,
    `For refeeding syndrome, know the NICE high-risk criteria, the mechanism (insulin, intracellular shift, thiamine consumption) and the starting rate of 10 kcal/kg/day, and say that hypophosphataemia is the hallmark.`,
    `In the enteral access question, organise your answer by duration of feeding and whether the upper gut is patent, and include confirming nasogastric tube position by pH and radiograph.`,
    `In fellowship vivas on enterocutaneous fistula, describe output categories, the SNAP approach, fistuloclysis and the FRIENDS factors that prevent closure, and emphasise that nutrition and sepsis control precede definitive repair.`,
    `Be ready to calculate: protein to nitrogen (divide by 6.25), energy from 20% lipid (about 2 kcal/mL), energy in a litre of dextrose 5% (about 170 kcal), percentage weight loss, and Holliday–Segar fluids for a child.`,
  ],

  clinicalPearls: [
    `Ask every patient what they weighed before they became ill; a 10% loss in six months is more informative than any blood test.`,
    `Oedema and ascites hide weight loss: examine the temples, shoulders and interossei for muscle wasting in the swollen patient.`,
    `A rising transthyretin with a falling C-reactive protein is a useful sign that anabolism has begun; a low transthyretin in sepsis means inflammation, not necessarily underfeeding.`,
    `When you open the abdomen of a malnourished patient who will not eat for a week or more, place a feeding jejunostomy before you close.`,
    `Fever and rigors when a central line is flushed in a patient on PN are catheter-related bloodstream infection until proven otherwise; take paired cultures before antibiotics.`,
    `Give thiamine before glucose in any patient with alcohol misuse, prolonged vomiting or starvation; Wernicke encephalopathy can be precipitated by a dextrose drip.`,
    `Before blaming the feed for diarrhoea, read the drug chart: antibiotics, magnesium, laxatives and sorbitol-containing syrups are the usual culprits.`,
    `For a patient with an end jejunostomy and high output, drinking more water makes output worse; restrict hypotonic fluids and give a sodium-rich glucose–electrolyte solution.`,
  ],

  commonMistakes: [
    `Treating a low serum albumin with albumin infusions, or using albumin alone to diagnose malnutrition.`,
    `Keeping postoperative patients nil by mouth for days "until bowel sounds return" or until flatus, instead of starting early oral or enteral intake.`,
    `Leaving malnourished patients on dextrose infusions for a week and calling it nutritional support.`,
    `Starting full-strength feeding in a starved patient without checking phosphate, potassium and magnesium or giving thiamine, and then attributing the resulting confusion or arrhythmia to sepsis.`,
    `Confirming nasogastric tube position by auscultation of injected air, or feeding through a tube whose position has not been checked after vomiting.`,
    `Using the PN line for blood sampling and drug administration, and failing to add vitamins and trace elements to PN.`,
    `Stopping enteral feeds for diarrhoea or modest gastric residuals without looking for drug or infective causes.`,
    `Starting PN in a well-nourished patient who will eat within a few days, or delaying PN for weeks in a severely malnourished patient with a non-functioning gut.`,
  ],

  references: [
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650. (Updated as ESPEN practical guideline: clinical nutrition in surgery. Clin Nutr. 2021;40(7):4745–4761.)`,
    `Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48–79.`,
    `Cederholm T, Jensen GL, Correia MITD, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. Clin Nutr. 2019;38(1):1–9.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
    `da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178–195.`,
    `Veterans Affairs Total Parenteral Nutrition Cooperative Study Group. Perioperative total parenteral nutrition in surgical patients. N Engl J Med. 1991;325(8):525–532.`,
    `Studley HO. Percentage of weight loss: a basic indicator of surgical risk in patients with chronic peptic ulcer. JAMA. 1936;106(6):458–460.`,
    `Casaer MP, Mesotten D, Hermans G, et al. Early versus late parenteral nutrition in critically ill adults. N Engl J Med. 2011;365(6):506–517.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World J Surg. 2019;43(3):659–695.`,
    `Lewis SJ, Egger M, Sylvester PA, Thomas S. Early enteral feeding versus "nil by mouth" after gastrointestinal surgery: systematic review and meta-analysis of controlled trials. BMJ. 2001;323(7316):773–776.`,
    `Pironi L, Arends J, Baxter J, et al. ESPEN endorsed recommendations: definition and classification of intestinal failure in adults. Clin Nutr. 2015;34(2):171–180.`,
    `World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Geneva: WHO; 2013.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old man is admitted for elective gastrectomy for an antral carcinoma. He has lost 14% of his usual body weight over five months because of early satiety and vomiting. His BMI is 19.2 kg/m² and serum albumin is 33 g/L. He can swallow liquids and tolerate a fine-bore tube. What is the most appropriate nutritional plan?`,
      options: [
        `Proceed with surgery within 48 hours and start TPN after the operation`,
        `Start preoperative TPN through a central line for four weeks`,
        `Give enteral nutrition for 7–14 days before surgery, delaying the operation if needed`,
        `Give intravenous albumin until serum albumin exceeds 35 g/L, then operate`,
        `Proceed with surgery and allow oral diet when bowel sounds return`,
      ],
      correctAnswer: 2,
      explanation: `Weight loss above 10–15% within six months meets ESPEN criteria for severe nutritional risk, and ESPEN recommends 7–14 days of preoperative nutrition, by the enteral route when possible, even if surgery is delayed. TPN is reserved for those who cannot be fed enterally and is not needed when he can take a tube feed. Albumin infusions do not treat malnutrition. Operating immediately ignores a modifiable risk, and waiting for bowel sounds is outdated.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman with chronic alcohol misuse is admitted with gastric outlet obstruction. She has eaten almost nothing for 14 days and her BMI is 15.5 kg/m². Baseline phosphate is 0.7 mmol/L. A nasojejunal tube is placed. Which feeding plan is most appropriate for the first day?`,
      options: [
        `Thiamine before feeding, then about 10 kcal/kg/day with phosphate, potassium and magnesium supplementation`,
        `Full estimated requirement of 30 kcal/kg/day to reverse catabolism quickly`,
        `Dextrose 10% infusion only for five days before any feed`,
        `Withhold all feeding until phosphate is above 1.0 mmol/L`,
        `Start PN at full requirements because enteral feeds cause refeeding syndrome`,
      ],
      correctAnswer: 0,
      explanation: `She is at high risk of refeeding syndrome by NICE criteria (BMI below 16, negligible intake for more than ten days, low phosphate, alcohol). Give thiamine first, start at about 10 kcal/kg/day and replace electrolytes, increasing over 4–7 days. Full-rate feeding precipitates hypophosphataemia. Dextrose alone gives no protein, consumes thiamine and still triggers insulin release. Withholding feeding prolongs starvation. Refeeding occurs with any route, and PN offers no protection.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old man is in intensive care with peritonitis after an anastomotic leak. Serum albumin has fallen from 32 to 21 g/L over five days, transthyretin is low and C-reactive protein is 280 mg/L. The registrar proposes albumin infusions to "correct his malnutrition". What is the best interpretation of the albumin result?`,
      options: [
        `It confirms severe protein malnutrition that developed over five days`,
        `It indicates his protein intake has been below 0.5 g/kg/day`,
        `It shows that albumin infusion will improve his anastomotic healing`,
        `It indicates liver failure and is a contraindication to feeding`,
        `It mainly reflects inflammation, capillary leak and dilution rather than nutritional status`,
      ],
      correctAnswer: 4,
      explanation: `Albumin has a half-life of about 20 days, so a fall of this size in five days cannot be explained by reduced intake. It reflects the acute phase response (reduced synthesis), capillary leak and dilution; transthyretin falls for the same reason. Low albumin predicts poor outcome but is not a measure of nutritional status, and albumin infusion does not feed the patient or improve healing. Nothing here suggests liver failure, and feeding is still required.`,
    },
    {
      id: 'q4',
      question: `A 50-year-old woman underwent elective right hemicolectomy this morning in an ERAS programme. She is awake, comfortable and has no nausea. What is the most appropriate approach to her nutrition?`,
      options: [
        `Keep her nil by mouth until she passes flatus`,
        `Allow oral fluids today and diet as tolerated, with oral supplements if intake is poor`,
        `Insert a nasogastric tube and aspirate four-hourly for 48 hours`,
        `Start peripheral PN until bowel function returns`,
        `Give dextrose 5% only for the first three days`,
      ],
      correctAnswer: 1,
      explanation: `Early oral intake after colorectal resection is a core ERAS element: it is safe, does not increase anastomotic leak, and is associated with fewer infections and shorter stay. Waiting for flatus or bowel sounds is outdated. Routine nasogastric decompression delays feeding and increases pulmonary complications without reducing leak. PN is unnecessary when she can eat, and dextrose infusions provide almost no nutrition and no protein.`,
    },
    {
      id: 'q5',
      question: `A fine-bore nasogastric feeding tube is passed in a 58-year-old man after a stroke. Aspirate is obtained with a pH of 6.5. He is taking omeprazole. He is not distressed and the nurse heard a "whoosh" over the epigastrium with air injection. What should happen next?`,
      options: [
        `Start feeding because the whoosh test confirms gastric placement`,
        `Start feeding because he has no respiratory distress`,
        `Remove the tube and use peripheral PN instead`,
        `Obtain a chest radiograph reviewed by a competent clinician before any feed`,
        `Repeat the pH test with blue litmus paper and feed if it turns red`,
      ],
      correctAnswer: 3,
      explanation: `A pH above 5.5 does not confirm gastric placement, and acid suppression can raise gastric pH. The next step is a chest radiograph interpreted by a trained person, checking the tube follows the midline, bisects the carina, crosses the diaphragm and lies below the left hemidiaphragm. Auscultation of injected air and absence of distress are unreliable and have been linked to deaths. Litmus paper is not suitable. Abandoning the enteral route is unnecessary.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old man develops an enterocutaneous fistula on the eighth day after laparotomy for typhoid ileal perforation. Output is 1,400 mL/day of bilious fluid, and imaging shows a proximal jejunal source with no distal obstruction. He is septic from a drained collection that is now controlled. What is the most appropriate initial nutritional approach?`,
      options: [
        `Parenteral nutrition with replacement of measured fistula losses, while sepsis is controlled`,
        `Oral free diet with plenty of water to replace losses`,
        `Immediate re-laparotomy to resect the fistula and restore continuity`,
        `Nasogastric bolus feeding at full requirement from the first day`,
        `Dextrose 10% infusion until the fistula closes`,
      ],
      correctAnswer: 0,
      explanation: `A high-output (above 500 mL/day) proximal fistula causes large fluid, electrolyte and nutrient losses, and initially needs PN with measured replacement of losses while sepsis is controlled. Distal feeding via fistuloclysis can be considered later. Oral water increases output. Early re-laparotomy in a hostile abdomen carries high mortality; definitive repair is deferred for months. Gastric feeding above a proximal fistula mostly drains out, and dextrose alone is starvation.`,
    },
    {
      id: 'q7',
      question: `A 64-year-old man undergoes total gastrectomy with Roux-en-Y reconstruction for carcinoma. He was moderately malnourished before surgery. Which intraoperative step best supports his postoperative nutrition?`,
      options: [
        `Placing a wide-bore nasogastric tube across the oesophagojejunal anastomosis`,
        `Inserting a tunnelled central line for routine postoperative TPN`,
        `Placing a feeding jejunostomy distal to the jejunojejunal anastomosis`,
        `Fashioning a Stamm gastrostomy for postoperative feeding`,
        `No step is needed because oral diet can resume on the first day`,
      ],
      correctAnswer: 2,
      explanation: `After total gastrectomy in a malnourished patient, a feeding jejunostomy placed beyond the anastomoses allows early enteral nutrition and protects against prolonged starvation if a leak occurs. A tube across the anastomosis does not feed safely and may damage it. Routine TPN is more costly and riskier than enteral feeding. A gastrostomy is impossible after total gastrectomy. Early oral intake is encouraged but often insufficient in a malnourished patient.`,
    },
    {
      id: 'q8',
      question: `On the third day of nasogastric feeding, a 72-year-old woman with a hip fracture who had eaten little for two weeks becomes confused and weak, with ankle oedema and ventricular ectopic beats. Which laboratory finding is most characteristic of the likely diagnosis?`,
      options: [
        `Hypernatraemia`,
        `Hypercalcaemia`,
        `Hyperkalaemia`,
        `Hypermagnesaemia`,
        `Hypophosphataemia`,
      ],
      correctAnswer: 4,
      explanation: `Confusion, weakness, oedema and arrhythmias soon after starting feeds in a starved patient suggest refeeding syndrome. Insulin drives phosphate, potassium and magnesium into cells, and phosphate is consumed in ATP and 2,3-DPG synthesis, so hypophosphataemia is the hallmark. Potassium and magnesium usually fall rather than rise. Insulin causes sodium retention but hypernatraemia is not characteristic, and hypercalcaemia is not a feature. Thiamine deficiency may also contribute to the confusion.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man on TPN via a non-tunnelled central line for a high-output fistula develops rigors one hour after his line is flushed. Temperature is 39.2 °C. The exit site looks clean. What is the most appropriate first step?`,
      options: [
        `Start oral antipyretics and continue PN`,
        `Stop PN permanently and give dextrose 10%`,
        `Change the line over a guidewire without cultures`,
        `Take paired blood cultures from the line and a peripheral vein before antibiotics`,
        `Treat empirically as hospital-acquired pneumonia`,
      ],
      correctAnswer: 3,
      explanation: `Rigors after flushing a central line strongly suggest catheter-related bloodstream infection. Paired cultures from the catheter and a peripheral vein should be taken before antibiotics to confirm and identify the organism; the line is removed for Staphylococcus aureus, Candida, septic shock or tunnel infection. Guidewire exchange without cultures risks reseeding the new line. Antipyretics alone delay diagnosis. Pneumonia is less likely given the timing. Nutrition must continue, so stopping PN for dextrose is wrong.`,
    },
    {
      id: 'q10',
      question: `A ventilated 55-year-old man in ICU after trauma has received enteral feeding for six days. He develops diarrhoea (five loose stools daily). He is on intravenous ceftriaxone and metronidazole, magnesium sulphate replacement and lactulose that was started for constipation. What is the most appropriate first action?`,
      options: [
        `Stop enteral feeding and start PN`,
        `Review and stop lactulose, check magnesium dosing and send stool for Clostridioides difficile testing`,
        `Switch to an elemental feed immediately`,
        `Reduce feed rate to 10 mL/h for a week`,
        `Add loperamide without further assessment`,
      ],
      correctAnswer: 1,
      explanation: `Diarrhoea during enteral feeding is usually caused by drugs (laxatives, magnesium, sorbitol-containing syrups, antibiotics) or infection, especially C. difficile, rather than by the feed. Reviewing the drug chart and sending stool comes first. Stopping enteral feeding for PN sacrifices the benefits of the gut for no reason. Changing to elemental feed or slashing the rate before looking for causes reduces nutrition needlessly. Loperamide before excluding C. difficile can be dangerous.`,
    },
    {
      id: 'q11',
      question: `A 68-year-old man with an obstructing upper oesophageal carcinoma needs long-term feeding during chemoradiotherapy. A paediatric endoscope cannot pass the stricture. Which feeding route is most appropriate?`,
      options: [
        `Percutaneous endoscopic gastrostomy`,
        `Nasogastric tube passed blindly at the bedside`,
        `Long-term peripheral PN`,
        `Oral supplements only`,
        `Radiologically inserted gastrostomy`,
      ],
      correctAnswer: 4,
      explanation: `For long-term feeding when the upper gastrointestinal tract is obstructed to an endoscope, a radiologically inserted gastrostomy (or a surgical gastrostomy if radiology is unavailable) is appropriate. PEG requires the endoscope to pass into the stomach. A blind nasogastric tube is unlikely to pass a tight stricture and risks perforation. Peripheral PN is unsuitable for long-term use. Oral supplements cannot be swallowed past a near-complete obstruction during chemoradiotherapy-induced mucositis.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old woman has 80 cm of jejunum remaining, ending in an end jejunostomy after resection for mesenteric ischaemia. Her stoma output is 3 L/day and she is drinking large volumes of water because she is thirsty. What advice is most appropriate?`,
      options: [
        `Restrict hypotonic fluids and drink a glucose–electrolyte solution with sodium of about 90 mmol/L or more`,
        `Drink more water to replace the output`,
        `Drink fruit juices to replace potassium`,
        `Stop all oral intake permanently`,
        `Drink tea and soft drinks to increase energy intake`,
      ],
      correctAnswer: 0,
      explanation: `In end jejunostomy, hypotonic fluids draw sodium into the lumen and increase output, worsening dehydration and sodium depletion. Patients should restrict hypotonic drinks and take a sodium-rich glucose–electrolyte solution such as St Mark's solution. More water, juices, tea and soft drinks are all hypotonic or hyperosmolar and increase losses. Oral intake should not stop: eating supports adaptation, and many such patients need PN or IV fluids as well.`,
    },
    {
      id: 'q13',
      question: `A 47-year-old man has severe acute pancreatitis with predicted severe disease and persistent organ failure. On the third day he remains in high-dependency care, with mild ileus but no obstruction, and cannot eat. What is the preferred nutritional approach?`,
      options: [
        `Total parenteral nutrition to rest the pancreas`,
        `Nil by mouth until amylase normalises`,
        `Dextrose 10% infusion for two weeks`,
        `Enteral nutrition, usually by nasogastric tube, using a nasojejunal tube if gastric feeding fails`,
        `Elemental oral diet only after CT confirms necrosis has resolved`,
      ],
      correctAnswer: 3,
      explanation: `In severe acute pancreatitis, enteral nutrition reduces infectious complications and organ failure compared with PN, and nasogastric feeding is tolerated by most patients, with nasojejunal feeding reserved for gastric intolerance. "Pancreatic rest" by prolonged fasting or PN is no longer recommended. Amylase does not guide feeding. Dextrose alone is not nutrition. Waiting for necrosis to resolve would mean weeks of starvation. PN is used only when enteral feeding fails.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old man receiving total PN for 12 days develops jaundice with bilirubin 58 µmol/L and alkaline phosphatase twice the upper limit. Ultrasound shows a sludge-filled gallbladder without duct dilatation. He receives a soybean-based lipid emulsion and about 40 kcal/kg/day. Which change is most likely to help?`,
      options: [
        `Increase the lipid dose to replace glucose calories`,
        `Stop all enteral intake to rest the liver`,
        `Reduce total energy to target, introduce some enteral feeding and review the lipid type`,
        `Add extra glucose to replace lipid entirely`,
        `Arrange urgent ERCP`,
      ],
      correctAnswer: 2,
      explanation: `This is PN-associated liver dysfunction. He is overfed (40 kcal/kg/day), receives soybean lipid and has no enteral stimulation. Management is to correct overfeeding, exclude sepsis, start even small enteral feeds to stimulate bile flow, consider cyclical PN and change to a mixed or fish-oil-containing lipid. Increasing soybean lipid or replacing it with excess glucose worsens steatosis. Resting the gut promotes cholestasis. ERCP is not indicated without duct dilatation or stones.`,
    },
    {
      id: 'q15',
      question: `A 75 kg man needs PN. The pharmacist asks how much nitrogen is in a bag containing 90 g of amino acids. What is the approximate nitrogen content?`,
      options: [
        `9.0 g`,
        `14.4 g`,
        `18.0 g`,
        `22.5 g`,
        `28.0 g`,
      ],
      correctAnswer: 1,
      explanation: `Protein (amino acids) is about 16% nitrogen, so nitrogen equals protein divided by 6.25. Ninety grams divided by 6.25 gives about 14.4 g of nitrogen. Dividing by 10 (9.0 g) or by 5 (18.0 g) uses incorrect conversion factors, and the other figures are arithmetic errors. Knowing this conversion is essential for nitrogen balance calculations, in which output is estimated from 24-hour urinary urea nitrogen plus about 4 g for other losses.`,
    },
    {
      id: 'q16',
      question: `A 3-year-old boy is admitted with typhoid perforation. He has visible wasting, MUAC 108 mm and no oedema. After laparotomy he is expected not to eat for several days. Which statement about his nutritional management is most correct?`,
      options: [
        `He has severe acute malnutrition; feed cautiously, monitor electrolytes, and use WHO therapeutic feeds when enteral feeding starts`,
        `His MUAC is normal and routine postoperative care is enough`,
        `He should receive standard rapid rehydration at 40 mL/kg/h after surgery`,
        `Feeding should wait until he has been weighed for two consecutive weeks`,
        `PN is contraindicated in children`,
      ],
      correctAnswer: 0,
      explanation: `A MUAC below 115 mm in a child aged 6–59 months indicates severe acute malnutrition. He is at risk of hypoglycaemia, hypothermia, infection and refeeding problems, so feeding should be started cautiously with electrolyte monitoring, using F-75 then F-100 or RUTF as WHO protocols advise. Aggressive rehydration can precipitate heart failure in malnourished children. Delaying feeding worsens his state. PN is used in children when the gut cannot be used.`,
    },
    {
      id: 'q17',
      question: `A surgical registrar asks which patient is the clearest indication for parenteral rather than enteral nutrition. Which patient is it?`,
      options: [
        `A well-nourished woman expected to eat normally on the fourth day after cholecystectomy`,
        `A man with dysphagia after stroke and a normal gut`,
        `A patient with mild acute pancreatitis able to drink`,
        `A patient with head injury on a ventilator and normal gut function`,
        `A malnourished man with high-output proximal jejunal fistula and prolonged ileus`,
      ],
      correctAnswer: 4,
      explanation: `PN is indicated when the gut cannot be used or accessed, or cannot absorb enough, as in a malnourished patient with a high-output proximal fistula and ileus. A well-nourished patient expected to eat within a few days needs no artificial support. Dysphagia after stroke and ventilated head injury are classic indications for enteral tube feeding because the gut works. Mild pancreatitis resolves with early oral diet and does not need PN.`,
    },
    {
      id: 'q18',
      question: `A 52-year-old woman is fasted for elective laparoscopic cholecystectomy. She is not diabetic and has no gastric emptying disorder. Which preoperative instruction best follows current ERAS and anaesthetic guidance?`,
      options: [
        `Nil by mouth from midnight, including water`,
        `Solids until six hours and clear fluids until two hours before anaesthesia, with a carbohydrate drink`,
        `Solids until two hours before anaesthesia`,
        `Clear fluids only for 24 hours before surgery`,
        `Fasting for 12 hours with intravenous dextrose overnight`,
      ],
      correctAnswer: 1,
      explanation: `Current guidance allows solids up to six hours and clear fluids up to two hours before anaesthesia in most elective patients. Carbohydrate loading reduces postoperative insulin resistance, thirst and anxiety. Midnight fasting leaves patients dry and catabolic, especially when lists run late. Solids two hours before anaesthesia increase aspiration risk. A day of clear fluids or prolonged fasting with dextrose provides no benefit and increases catabolism.`,
    },
    {
      id: 'q19',
      question: `A 26-year-old woman, 11 weeks pregnant, is admitted with hyperemesis gravidarum after three weeks of vomiting. She is dehydrated and has lost 8 kg. Intravenous fluids are prescribed. What should be given before dextrose-containing fluids?`,
      options: [
        `Folic acid 5 mg intravenously`,
        `Vitamin K intramuscularly`,
        `Thiamine`,
        `Calcium gluconate`,
        `Iron sucrose`,
      ],
      correctAnswer: 2,
      explanation: `Prolonged vomiting depletes thiamine, and giving glucose without thiamine can precipitate Wernicke encephalopathy, a recognised complication of hyperemesis gravidarum. Thiamine should be given before dextrose-containing fluids and during refeeding. Folic acid is important in pregnancy but is not the emergency priority before dextrose. Vitamin K, calcium and iron may be needed later but do not prevent the neurological catastrophe that thiamine prevents.`,
    },
    {
      id: 'q20',
      question: `Using the NICE criteria, which patient is at high risk of refeeding syndrome?`,
      options: [
        `BMI 24 kg/m², 5% weight loss in six months, eating normally until two days ago`,
        `BMI 20 kg/m², no weight loss, poor intake for three days`,
        `BMI 28 kg/m², diabetic on metformin, eating normally`,
        `BMI 17.5 kg/m² with alcohol misuse and little intake for six days`,
        `BMI 22 kg/m², recent elective surgery, eating 75% of meals`,
      ],
      correctAnswer: 3,
      explanation: `NICE defines high risk as one major criterion (BMI below 16, weight loss above 15% in 3–6 months, little or no intake for more than ten days, or low pre-feeding electrolytes) or two minor criteria (BMI below 18.5, weight loss above 10%, little or no intake for more than five days, alcohol misuse or certain drugs). BMI 17.5, alcohol misuse and six days of poor intake satisfy three minor criteria. The other patients meet none.`,
    },
    {
      id: 'q21',
      question: `An obese 46-year-old man (BMI 38 kg/m²) is ventilated after a laparotomy for perforated duodenal ulcer. The intern calculates energy and protein targets using his actual weight of 128 kg. What is the main error?`,
      options: [
        `Obese patients need no protein during critical illness`,
        `Targets in obesity should be based on adjusted or ideal body weight to avoid overfeeding`,
        `Energy should be at least 40 kcal/kg actual weight in obesity`,
        `Obese patients are protected from malnutrition and do not need feeding`,
        `Only PN may be used in obese patients`,
      ],
      correctAnswer: 1,
      explanation: `Using actual weight in obesity greatly overestimates requirements, causing hyperglycaemia, fatty liver and excess carbon dioxide production. Guidelines base energy on adjusted or ideal body weight and give relatively high protein per kilogram of ideal weight to preserve muscle. Obese patients can be sarcopenic and malnourished despite a high BMI, so they do need feeding. Enteral feeding remains the preferred route, and 40 kcal/kg actual weight would grossly overfeed.`,
    },
    {
      id: 'q22',
      question: `A patient is receiving PN through a peripheral cannula while awaiting central access. Which factor most limits the composition of peripheral PN?`,
      options: [
        `The amount of vitamins that can be added`,
        `The sodium content of the solution`,
        `The total volume that can be given in 24 hours`,
        `The pH of the amino acid solution`,
        `The osmolarity of the solution, which causes thrombophlebitis if too high`,
      ],
      correctAnswer: 4,
      explanation: `Hyperosmolar solutions damage the endothelium of small peripheral veins, causing thrombophlebitis. Peripheral PN is therefore limited to solutions of lower osmolarity, usually below about 850–900 mOsm/L, which restricts glucose and amino acid concentrations; lipid helps provide energy at lower osmolarity. Vitamin addition and sodium content are not the main limits. Volume can be a constraint in fluid-restricted patients but is not the defining one, and pH is not the main factor.`,
    },
    {
      id: 'q23',
      question: `In a Nigerian district hospital without commercial feeds, a 38-year-old man needs enteral feeding through a nasogastric tube for three weeks after a severe facial burn. Which approach is most appropriate?`,
      options: [
        `Dietitian-guided blended local feeds, freshly prepared and strained, given as bolus gastric feeds with water flushes and electrolyte monitoring`,
        `Peripheral PN mixed on the ward from available solutions`,
        `Dextrose 5% intravenously for three weeks`,
        `Thick unstrained pounded yam through the tube`,
        `Oral intake only, as burns patients do not need extra protein`,
      ],
      correctAnswer: 0,
      explanation: `When commercial feeds are unaffordable, kitchen-prepared blended feeds designed with dietetic input can meet requirements if made fresh, strained to prevent blockage and given hygienically, with flushes and electrolyte checks. Ward-mixed PN carries high infection and precipitation risks. Dextrose 5% provides only about 170 kcal per litre and no protein. Thick unstrained food blocks tubes. Burns patients have increased, not decreased, protein requirements.`,
    },
    {
      id: 'q24',
      question: `A 66-year-old man has had nasogastric feeding for three weeks after a brainstem stroke. Speech therapists predict he will need tube feeding for several more months. Gastric emptying is normal and the upper gut is patent. What is the most appropriate long-term access?`,
      options: [
        `Continue nasogastric feeding indefinitely`,
        `Surgical feeding jejunostomy at laparotomy`,
        `Tunnelled central line for home PN`,
        `Percutaneous endoscopic gastrostomy`,
        `Nasojejunal tube`,
      ],
      correctAnswer: 3,
      explanation: `For anticipated enteral feeding beyond about 4–6 weeks with a patent upper gut and normal gastric emptying, PEG is the standard choice: it is more secure and comfortable than a nasal tube and allows bolus feeding. Long-term nasal tubes cause displacement, ulceration and sinusitis. A jejunostomy needs an operation and continuous feeding, so it is reserved for when the stomach cannot be used. PN is inappropriate when the gut works. Nasojejunal tubes are short-term and harder to maintain.`,
    },
    {
      id: 'q25',
      question: `A ventilated 58-year-old man in ICU is receiving PN at full calculated requirements from the first day, mostly as glucose. Capillary glucose is 14–16 mmol/L on insulin, and his PaCO2 has risen, delaying weaning. What is the most likely nutritional explanation?`,
      options: [
        `Underfeeding with protein`,
        `Essential fatty acid deficiency`,
        `Overfeeding with excess glucose in the early acute phase`,
        `Refeeding syndrome from low glucose delivery`,
        `Excess lipid causing respiratory acidosis`,
      ],
      correctAnswer: 2,
      explanation: `Full feeding from the first day of critical illness with a glucose-heavy regimen causes hyperglycaemia despite insulin and increases carbon dioxide production because glucose has a high respiratory quotient, which raises PaCO2 and delays weaning. ESPEN recommends hypocaloric feeding early in critical illness and limiting glucose delivery. Underfeeding protein or fatty acid deficiency would not cause these features. Lipid has a lower respiratory quotient than glucose, and refeeding syndrome is not caused by low glucose delivery.`,
    },
  ],
};

export default article;
