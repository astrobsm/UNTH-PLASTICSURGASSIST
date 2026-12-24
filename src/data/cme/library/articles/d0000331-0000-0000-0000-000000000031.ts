import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Bariatric and Metabolic Surgery: Principles and Procedures',

  overview: `Obesity is now one of the defining diseases of the century. It is no longer a problem confined to high-income countries: the World Health Organization estimates that more than one billion people worldwide are living with obesity, and the fastest relative rises are in low- and middle-income countries, including those of sub-Saharan Africa. In Nigerian cities, sedentary office work, motorised transport, refined carbohydrate and fried street food, sugar-sweetened drinks and a cultural association of body size with prosperity have combined to produce a steadily growing population of adults with severe obesity, type 2 diabetes, hypertension, obstructive sleep apnoea and osteoarthritis of the knees.

Bariatric surgery (from the Greek baros, weight) is surgery performed to treat obesity. Metabolic surgery is the same group of operations performed with the primary aim of treating obesity-related metabolic disease, above all type 2 diabetes. The two terms overlap almost completely, and the modern name of the specialty is metabolic and bariatric surgery. It is the most effective and durable treatment for severe obesity available today: well-conducted cohort studies and randomised trials show sustained weight loss of the order of a quarter to a third of total body weight, remission or improvement of type 2 diabetes, hypertension and sleep apnoea, and reduced long-term mortality compared with conventional care.

For the final-year medical student the subject matters because obesity touches every specialty, and because patients who have had bariatric operations abroad or at home will present to every emergency department with complications that are easy to miss: the tachycardic patient with a leak, the young woman with colicky pain and an internal hernia, the vomiting patient with Wernicke encephalopathy. For the resident it is examinable both as a topic in its own right and as a test of applied gastrointestinal physiology, and it is a growing area of practice in Nigeria.

This lecture defines and classifies obesity, outlines its pathophysiology and the physiology of weight regulation, sets out who should be offered surgery and how they are assessed, and then describes each operation, how it works, and what goes wrong. It covers perioperative care, early and late complications, nutritional deficiencies and lifelong follow-up, special groups (adolescents, the elderly, pregnancy), outcomes and evidence, and the realities of building a bariatric service in a resource-limited setting. Body contouring after massive weight loss is introduced only briefly, since it has its own place in plastic surgery teaching.`,

  learningObjectives: [
    `Define and classify obesity using body mass index and waist circumference, and explain the limitations of BMI, including lower thresholds for Asian populations.`,
    `Describe the pathophysiology of obesity and the physiology of energy balance, including the gut hormones (ghrelin, GLP-1, PYY) altered by bariatric operations.`,
    `State the current indications and contraindications for metabolic and bariatric surgery (NIH 1991 and ASMBS/IFSO 2022) and outline multidisciplinary preoperative assessment.`,
    `Describe the anatomy, operative steps and mechanisms of sleeve gastrectomy, Roux-en-Y gastric bypass, one-anastomosis gastric bypass, biliopancreatic diversion with duodenal switch, gastric banding and endoscopic therapies.`,
    `Plan perioperative care of the patient with severe obesity, including airway, obstructive sleep apnoea, thromboprophylaxis, antibiotic dosing and enhanced recovery.`,
    `Recognise and manage early complications (leak, bleeding, venous thromboembolism) and late complications (internal hernia, marginal ulcer, stricture, dumping, hypoglycaemia, gallstones, weight regain).`,
    `Prescribe and monitor lifelong nutritional supplementation, and recognise thiamine, vitamin B12, iron, calcium, vitamin D, copper and protein deficiency.`,
    `Discuss bariatric surgery in adolescents, the elderly and pregnancy, and the challenges of providing safe bariatric care in Nigeria.`,
  ],

  sections: [
    {
      title: 'Definitions, Classification and Epidemiology',
      content: `Obesity is a chronic, relapsing, multifactorial disease in which excess adipose tissue impairs health. It is not simply a lifestyle choice, and patients should be addressed with respect and person-first language ("a patient with obesity", not "an obese patient"). Stigma by health workers is well documented and deters patients from seeking care.

The working clinical measure is the **body mass index (BMI)**, weight in kilograms divided by the square of height in metres (kg/m²). It is cheap, reproducible and correlates with adiposity and risk at population level, which is why every guideline uses it to define eligibility for surgery.`,
      subsections: [
        {
          title: 'WHO classification by BMI',
          content: `| BMI (kg/m²) | Category | Comorbidity risk |
| --- | --- | --- |
| Below 18.5 | Underweight | Risk of other problems |
| 18.5–24.9 | Normal weight | Average |
| 25.0–29.9 | Overweight (pre-obese) | Increased |
| 30.0–34.9 | Obesity class I | Moderate |
| 35.0–39.9 | Obesity class II | Severe |
| 40.0 and above | Obesity class III | Very severe |

Surgeons often subdivide class III further: **super obesity** is a BMI of 50 or more and **super-super obesity** a BMI of 60 or more. These groups carry higher operative risk and achieve lower percentage weight loss, which influences the choice of operation.

The older term "morbid obesity" (BMI of 40 or more, or 35 or more with comorbidity) persists in older papers and the NIH criteria but is falling out of use.`,
        },
        {
          title: 'Limitations of BMI and other measures',
          content: `BMI does not distinguish fat from muscle, nor where the fat lies. A muscular athlete may be "overweight"; an elderly person with sarcopenia may have a normal BMI and dangerous visceral fat.

- **Ethnicity:** people of South and East Asian origin develop diabetes and cardiovascular disease at lower BMI. The 2022 ASMBS/IFSO statement lowers surgical thresholds for Asian patients (obesity defined from a BMI of 25 and surgery considered from 27.5). Data for African populations are less clear, and there is no agreed separate African threshold.
- **Waist circumference** measures central (visceral) adiposity. The International Diabetes Federation thresholds for Europeans and sub-Saharan Africans are 94 cm in men and 80 cm in women, although African data are limited and some studies suggest different cut-offs.
- **Waist-to-hip ratio** and **waist-to-height ratio** (above 0.5 suggests central adiposity) are useful adjuncts.
- **Body composition** by bioimpedance or DEXA is used in research and specialist clinics.
- **Staging systems** describe the health impact of obesity rather than size alone. The Edmonton Obesity Staging System is the best known and is shown below.

| EOSS stage | Description |
| --- | --- |
| 0 | No obesity-related risk factors, symptoms or functional limitation |
| 1 | Subclinical risk factors (borderline blood pressure, impaired fasting glucose), mild symptoms |
| 2 | Established comorbidity (type 2 diabetes, hypertension, sleep apnoea, osteoarthritis) needing treatment |
| 3 | End-organ damage (myocardial infarction, heart failure, diabetic complications, disabling arthritis) |
| 4 | Severe, potentially end-stage disability from obesity-related disease |

EOSS predicts mortality better than BMI alone and helps prioritise patients when surgical capacity is scarce.`,
        },
        {
          title: 'Measures of weight loss after surgery',
          content: `Outcomes are reported in several ways and examiners expect you to know them.

- **Total weight loss (%TWL)** = (initial weight minus current weight) divided by initial weight, times 100. This is now the preferred measure because it is least affected by starting BMI.
- **Excess weight loss (%EWL)** = weight lost divided by excess weight (initial weight minus the weight at a BMI of 25), times 100. It flatters patients with lower starting BMI and penalises the super obese.
- **Excess BMI loss (%EBMIL)** works on the same principle using BMI units.

A useful rule of thumb: a "successful" operation achieves 50% EWL or more, which for most patients corresponds to roughly 20–30% TWL.`,
        },
        {
          title: 'Epidemiology and burden',
          content: `Globally, adult obesity has more than doubled since 1990, and childhood and adolescent obesity has risen even faster. The WHO estimated that in 2022 about one in eight people worldwide were living with obesity. Obesity is a major contributor to type 2 diabetes, hypertension, coronary disease, stroke, several cancers (oesophageal adenocarcinoma, colorectal, endometrial, postmenopausal breast, renal, liver and pancreatic), osteoarthritis, infertility and depression.

In Nigeria, systematic reviews of community surveys report that overweight and obesity are common among adults, more prevalent in urban than rural areas and in women than men, and rising over time. Exact national figures vary widely between studies because of differences in sampling and region, so quote trends rather than a single percentage. The rise parallels the epidemic of type 2 diabetes and hypertension seen in our medical outpatient clinics.`,
        },
        {
          title: 'Drivers in West Africa',
          content: `- **Urbanisation** with sedentary work, long traffic commutes and reduced walking.
- **Nutrition transition** from traditional diets towards refined starch, vegetable oil, fried snacks, sugar-sweetened beverages and alcohol.
- **Cultural attitudes**: in many communities a larger body signals wealth, health and marital desirability; the traditional "fattening room" of parts of south-south Nigeria is a striking example. Weight loss may be read as illness, including HIV, which discourages intentional weight reduction.
- **Pregnancy-related weight retention** with high parity.
- **Medications** such as some antipsychotics, corticosteroids and certain contraceptives.
- **Double burden of malnutrition**: obesity in adults coexists with undernutrition in children, sometimes in the same household.`,
        },
        {
          title: 'Bariatric surgery activity',
          content: `International registry data (IFSO global registry and national registries) show that **sleeve gastrectomy** has become the most commonly performed bariatric operation worldwide, followed by Roux-en-Y gastric bypass and then one-anastomosis gastric bypass. Gastric banding, once dominant in Europe and Australia, has declined sharply because of high long-term reoperation rates.

In Nigeria and most of sub-Saharan Africa, bariatric surgery remains in its infancy. A small number of public and private centres perform sleeve gastrectomy and gastric bypass, and some Nigerians travel abroad for surgery ("medical tourism") and return without arranged follow-up. Every Nigerian surgeon therefore needs to recognise and manage bariatric complications, even if he or she never performs a primary operation.`,
        },
      ],
    },
    {
      title: 'Physiology, Pathophysiology and Surgical Anatomy',
      content: `Body weight is regulated, not passive. The hypothalamus (especially the arcuate nucleus) integrates signals of energy stores and recent intake and adjusts appetite and energy expenditure. Obesity results from a chronic positive energy balance, but the set-point around which weight is defended rises, which is why diet-induced weight loss is so often regained: after dieting, hunger hormones rise and resting energy expenditure falls ("metabolic adaptation").`,
      subsections: [
        {
          title: 'Key signals in energy balance',
          content: `| Signal | Source | Action | Effect of bariatric surgery |
| --- | --- | --- | --- |
| Leptin | Adipocytes | Long-term satiety signal; obesity causes leptin resistance | Falls with fat loss |
| Ghrelin | Gastric fundus (X/A-like cells) | Orexigenic: stimulates hunger before meals | Falls markedly after sleeve gastrectomy (fundus removed) |
| GLP-1 | L cells of distal ileum and colon | Incretin; satiety; slows gastric emptying | Rises sharply after RYGB and sleeve |
| PYY | L cells of distal gut | Satiety | Rises after RYGB and sleeve |
| GIP | K cells of duodenum and jejunum | Incretin | Altered when duodenum bypassed |
| Insulin | Pancreatic beta cells | Anabolic; obesity causes resistance | Sensitivity improves within days |
| Bile acids | Liver, via FXR and TGR5 receptors | Metabolic signalling | Circulating levels rise after RYGB |

The **hindgut hypothesis** proposes that rapid delivery of nutrients to the distal small bowel stimulates L cells and GLP-1 secretion. The **foregut hypothesis** proposes that excluding the duodenum and proximal jejunum from nutrient contact removes an unidentified "anti-incretin" signal. Both probably contribute and explain why glucose control improves within days of gastric bypass, long before significant weight is lost.`,
        },
        {
          title: 'Consequences of obesity by system',
          content: `- **Metabolic:** insulin resistance, type 2 diabetes, dyslipidaemia, hyperuricaemia and gout.
- **Cardiovascular:** hypertension, coronary disease, heart failure (including obesity cardiomyopathy), atrial fibrillation, venous thromboembolism.
- **Respiratory:** obstructive sleep apnoea (OSA), obesity hypoventilation syndrome (Pickwickian syndrome), asthma, reduced functional residual capacity.
- **Gastrointestinal:** gastro-oesophageal reflux, hiatus hernia, gallstones, metabolic dysfunction-associated steatotic liver disease (MASLD, formerly NAFLD) progressing to steatohepatitis and cirrhosis.
- **Renal:** obesity-related glomerulopathy, chronic kidney disease.
- **Reproductive:** polycystic ovary syndrome, infertility, male hypogonadism, pregnancy complications (gestational diabetes, pre-eclampsia, macrosomia, caesarean delivery).
- **Musculoskeletal:** osteoarthritis of knees and hips, back pain.
- **Neurological:** idiopathic intracranial hypertension, stroke.
- **Skin:** intertrigo, acanthosis nigricans, hidradenitis suppurativa, lymphoedema, poor wound healing.
- **Psychological:** depression, binge eating disorder, low self-esteem, social isolation.
- **Cancer:** at least thirteen cancers are linked with excess adiposity.

Life expectancy is reduced by several years in severe obesity, mainly through cardiovascular disease and diabetes.`,
        },
        {
          title: 'Relevant surgical anatomy',
          content: `Bariatric operations are operations on the stomach and small bowel, so the anatomy is familiar but must be known in detail for laparoscopic work, where the surgeon depends on landmarks rather than palpation.`,
        },
        {
          title: 'Stomach',
          content: `- **Regions:** cardia, fundus, body, antrum and pylorus. The fundus lies above a horizontal line from the cardiac notch (angle of His) and is the main source of ghrelin.
- **Angle of His:** the acute angle between the oesophagus and fundus; dissection here exposes the left crus and is the site of most sleeve leaks.
- **Incisura angularis:** the notch on the lesser curve; narrowing here causes sleeve stenosis or twisting.
- **Blood supply:** the lesser curve is supplied by the left gastric artery (from the coeliac trunk) and right gastric artery; the greater curve by the right and left gastroepiploic arteries and the short gastric arteries (from the splenic artery). In sleeve gastrectomy the gastroepiploic arcade and short gastrics are divided, leaving the sleeve dependent on the left and right gastric arteries. The proximal staple line near the angle of His is a watershed zone, which helps explain why leaks occur there.
- **Vagus nerves:** the anterior (left) vagus runs on the anterior oesophagus and gives the anterior nerve of Latarjet along the lesser curve; the posterior (right) vagus gives the coeliac branch. Lesser-curve dissection in gastric bypass must protect them where possible.
- **Relations:** the left lobe of the liver overlies the stomach; in obesity it is enlarged and fatty and must be retracted, which is why a preoperative liver-shrinking diet is used. The spleen lies at risk during division of the short gastric vessels.`,
        },
        {
          title: 'Small bowel and mesenteric spaces',
          content: `- The **duodenum** (about 25 cm) is the main site of iron and calcium absorption; bypassing it causes iron deficiency anaemia and secondary hyperparathyroidism.
- The **ligament of Treitz** (duodenojejunal flexure) is the reference point for measuring limbs in gastric bypass.
- The **jejunum** (about two-fifths of the small bowel) absorbs most macronutrients; the **ileum** (about three-fifths) absorbs vitamin B12 and bile salts in its terminal portion.
- Total small bowel length varies enormously between individuals (roughly 4–8 metres or more), which is why some surgeons measure the whole length before constructing a malabsorptive bypass.
- **Potential spaces for internal hernia after gastric bypass:** Petersen space (between the mesentery of the Roux limb and the transverse mesocolon), the jejunojejunostomy mesenteric defect, and the transverse mesocolic defect when the Roux limb is brought up retrocolic.`,
        },
      ],
    },
    {
      title: 'Indications, Contraindications and Patient Selection',
      content: `Surgery is offered when the expected benefit in health and survival outweighs the operative and long-term risks, and when the patient understands and can commit to lifelong follow-up. Guidelines have widened eligibility as evidence for metabolic benefit has accumulated.`,
      subsections: [
        {
          title: 'Evolution of eligibility criteria',
          content: `| Guideline | Main criteria |
| --- | --- |
| NIH Consensus Conference (1991) | BMI of 40 or more; or BMI 35–39.9 with serious obesity-related comorbidity; failed non-surgical weight loss; acceptable operative risk; motivated and informed patient |
| International diabetes organisations, Diabetes Surgery Summit II (2016) | Metabolic surgery recommended for type 2 diabetes with BMI of 40 or more, or 35–39.9 with inadequate glycaemic control; considered for BMI 30–34.9 with inadequate control despite optimal medical therapy (thresholds lowered by 2.5 for Asians) |
| ASMBS/IFSO (2022) | Recommended for BMI of 35 or more regardless of the presence or severity of comorbidity; should be considered for BMI 30–34.9 with metabolic disease (such as type 2 diabetes) or when non-surgical treatment has failed; Asian patients offered surgery from a BMI of 27.5; no upper age limit; adolescents eligible |
| NICE CG189 (UK, 2014; carried into NG246, 2025) | BMI of 40 or more, or 35–39.9 with significant disease that could improve; failed non-surgical measures; fit for anaesthesia; commitment to follow-up; expedited assessment for recent-onset type 2 diabetes with a BMI of 35 or more, and consideration from a BMI of 30 |

The American Diabetes Association Standards of Care follow a similar pattern: metabolic surgery is a recommended option for type 2 diabetes at a BMI of 40 or more, or 35–39.9 without durable improvement on non-surgical treatment, and should be considered at 30–34.9.

Guidelines therefore differ: in an examination quote the NIH criteria as the classic answer and then show you know that the 2022 ASMBS/IFSO statement has lowered the thresholds.`,
        },
        {
          title: 'Contraindications',
          content: `Absolute contraindications are few; most are relative and many are reversible.

- Unstable or untreated major psychiatric illness, active psychosis, or severe untreated depression with suicidality.
- Active alcohol or substance misuse.
- Uncontrolled or untreated bulimia nervosa or binge eating disorder (needs treatment first, not permanent exclusion).
- Inability to understand the operation and its lifelong implications, or to give informed consent.
- Prohibitive cardiopulmonary risk (for example severe pulmonary hypertension or decompensated heart failure).
- Active cancer with limited life expectancy.
- Current pregnancy, or pregnancy planned within 12–18 months.
- Untreated endocrine cause of obesity (Cushing syndrome, hypothyroidism), which should be excluded and treated.
- For specific operations: severe reflux and Barrett oesophagus argue against sleeve gastrectomy; inflammatory bowel disease and need for regular NSAIDs argue against gastric bypass; patients who cannot comply with supplements should not have a duodenal switch.

Smoking is not an absolute contraindication but patients should stop at least 6 weeks before surgery, and permanently after gastric bypass because of the risk of marginal ulcer.`,
        },
        {
          title: 'Multidisciplinary preoperative assessment',
          content: `Bariatric surgery is a team activity. The team includes the bariatric surgeon, anaesthetist, physician or endocrinologist, dietitian, psychologist or psychiatrist, specialist nurse and, when needed, cardiologist, respiratory physician and gastroenterologist.

1. History: weight trajectory and previous attempts (diets, drugs, exercise programmes), eating behaviour (binge eating, night eating, grazing on sweets), comorbidities, drug history (especially insulin, anticoagulants, antipsychotics, NSAIDs, steroids), smoking and alcohol, reproductive plans and contraception.
2. Examination: BMI, waist circumference, neck circumference, blood pressure (with an appropriately large cuff), signs of endocrine disease (striae, proximal myopathy, goitre), abdominal wall hernias and skin condition (intertrigo, panniculus).
3. Screening for OSA with the STOP-BANG questionnaire and overnight oximetry or polysomnography when the score is high; patients with moderate or severe OSA should be established on CPAP before surgery.
4. Blood tests: full blood count, urea and electrolytes, liver function, fasting glucose and HbA1c, lipid profile, thyroid function, ferritin, vitamin B12, folate, vitamin D, calcium and PTH, coagulation, and pregnancy test where relevant. Correct deficiencies before surgery: many patients with obesity are already deficient in vitamin D and iron.
5. Cardiorespiratory work-up guided by risk: ECG for all; echocardiography if heart failure, pulmonary hypertension or murmurs are suspected; arterial blood gas or bicarbonate to detect hypoventilation.
6. Upper gastrointestinal endoscopy: routine in many units (and strongly advised in high-prevalence settings such as Nigeria) to detect hiatus hernia, oesophagitis, Barrett oesophagus, ulcers, tumours and **Helicobacter pylori**, which should be eradicated before gastric bypass.
7. Abdominal ultrasound to detect gallstones and assess the liver.
8. Psychological assessment of motivation, expectations, eating disorders, mood and social support.
9. Dietetic assessment and education, including the preoperative low-calorie liver-reduction diet.
10. Informed consent covering alternatives, expected weight loss, operative risks, the need for lifelong supplements and follow-up, and the possibility of revisional surgery.`,
        },
        {
          title: 'Assessing operative risk',
          content: `The **Obesity Surgery Mortality Risk Score (OS-MRS)**, described by DeMaria and colleagues, gives one point for each of five factors:

| Risk factor | Points |
| --- | --- |
| BMI of 50 or more | 1 |
| Male sex | 1 |
| Hypertension | 1 |
| Age 45 years or more | 1 |
| Known risk factor for pulmonary embolism (previous VTE, IVC filter, hypoventilation, pulmonary hypertension) | 1 |

| Total score | Class | Relative mortality risk |
| --- | --- | --- |
| 0–1 | A | Low |
| 2–3 | B | Intermediate |
| 4–5 | C | High |

The score was derived from gastric bypass patients and is used to counsel patients and to choose a less demanding first operation, such as a sleeve gastrectomy, in high-risk patients. Overall 30-day mortality after primary laparoscopic sleeve gastrectomy or gastric bypass in experienced centres is low, of the order of one or two per thousand, comparable with laparoscopic cholecystectomy or hip replacement.`,
        },
      ],
    },
    {
      title: 'Treatment Options and Choice of Operation',
      content: `Surgery is one step on a continuum of care. Every patient should receive lifestyle and behavioural treatment, and many will also be candidates for pharmacotherapy. Surgery is offered when these fail to achieve or sustain clinically meaningful weight loss, or earlier when severe disease makes delay harmful.`,
      subsections: [
        {
          title: 'Lifestyle and behavioural therapy',
          content: `- An energy deficit of about 500–600 kcal per day produces weight loss of roughly half a kilogram per week.
- Very-low-calorie diets (about 800 kcal per day) produce rapid loss and can put type 2 diabetes into remission in some patients, but need supervision.
- Physical activity of at least 150 minutes per week of moderate intensity helps maintenance more than initial loss.
- Behavioural therapy (self-monitoring, goal setting, stimulus control) improves results.

Typical lifestyle programmes achieve about 5–10% weight loss, much of which is regained over several years.`,
        },
        {
          title: 'Anti-obesity medications',
          content: `| Drug | Mechanism | Usual maintenance dose | Notes |
| --- | --- | --- | --- |
| Orlistat | Pancreatic lipase inhibitor | 120 mg orally three times daily with meals | Modest weight loss; steatorrhoea; fat-soluble vitamin loss |
| Liraglutide | GLP-1 receptor agonist | 3 mg subcutaneously once daily (titrated) | Nausea, vomiting; gallstones; pancreatitis rare |
| Semaglutide | GLP-1 receptor agonist | 2.4 mg subcutaneously once weekly (titrated) | Mean loss about 15% in the STEP 1 trial |
| Tirzepatide | Dual GIP and GLP-1 receptor agonist | Up to 15 mg subcutaneously once weekly (titrated) | Mean loss about 20% at the highest dose in SURMOUNT-1 |
| Phentermine and topiramate | Sympathomimetic plus anticonvulsant | Fixed combination, titrated | Not available in many countries |
| Naltrexone and bupropion | Opioid antagonist plus dopamine and noradrenaline reuptake inhibitor | Fixed combination, titrated | Avoid with seizures, uncontrolled hypertension |

The newer incretin-based drugs have narrowed the gap with surgery, but weight is regained when they are stopped, they are expensive and supply is unreliable in Nigeria. They are increasingly used before surgery to reduce risk, and after surgery to treat weight regain. Availability, cost and local licensing must be checked; guidelines on their place relative to surgery are evolving.`,
        },
        {
          title: 'Classical mechanisms of operations',
          content: `Bariatric operations were classically divided into **restrictive** (reduce stomach capacity), **malabsorptive** (bypass absorptive bowel) and **combined** procedures. That classification is now regarded as oversimplified: sleeve gastrectomy and gastric bypass work mainly through neurohormonal changes in appetite, satiety, food preference and glucose metabolism, rather than by simple mechanical restriction or calorie malabsorption. The terms remain useful for examinations if you explain their limits.`,
        },
        {
          title: 'Classification of procedures',
          content: `| Procedure | Traditional class | Main mechanisms | Current status |
| --- | --- | --- | --- |
| Laparoscopic adjustable gastric band (LAGB) | Restrictive | Early satiety from adjustable band | Declining; high reoperation rate |
| Sleeve gastrectomy (SG) | Restrictive with hormonal | Reduced volume, low ghrelin, faster gastric emptying, raised GLP-1 and PYY | Most common worldwide |
| Roux-en-Y gastric bypass (RYGB) | Combined | Small pouch, foregut exclusion, hindgut stimulation, bile acid and microbiome changes | Second most common; gold standard for comparison |
| One-anastomosis gastric bypass (OAGB) | Combined | Long pouch, single loop anastomosis, longer biliopancreatic limb | Increasingly used |
| Biliopancreatic diversion with duodenal switch (BPD-DS) | Predominantly malabsorptive | Sleeve plus short common channel | Most effective but highest nutritional risk |
| Single-anastomosis duodeno-ileal bypass with sleeve (SADI-S) | Malabsorptive with sleeve | Sleeve plus single duodeno-ileal anastomosis | Endorsed by ASMBS and IFSO; evolving |
| Intragastric balloon | Endoscopic, space-occupying | Delays gastric emptying, early satiety | Temporary (about 6–12 months) |
| Endoscopic sleeve gastroplasty (ESG) | Endoscopic restrictive | Full-thickness sutures reduce gastric volume | For selected class I–II patients |`,
        },
        {
          title: 'Choosing an operation',
          content: `There is no single best operation. The choice is a shared decision guided by:

- **BMI**: very high BMI may favour gastric bypass or duodenal switch, or a staged approach starting with sleeve gastrectomy.
- **Type 2 diabetes**: gastric bypass tends to give higher and more durable remission rates than sleeve gastrectomy, particularly in longer-standing disease.
- **Reflux**: significant GORD, large hiatus hernia or Barrett oesophagus favour gastric bypass; sleeve gastrectomy commonly worsens reflux.
- **Medication needs**: patients who need lifelong NSAIDs or steroids (for example rheumatoid arthritis) are better served by a sleeve, which avoids marginal ulcer risk. Patients who depend on reliable absorption of critical drugs (antiretrovirals, antiepileptics, immunosuppressants) may be better with a sleeve.
- **Follow-up and supplementation**: patients who cannot attend follow-up or afford supplements should not have malabsorptive operations. This is a major consideration in Nigeria.
- **Future pregnancy**, endoscopic access to the biliary tree and the remnant stomach (lost after gastric bypass, an issue in regions where gastric cancer surveillance matters), and surgeon experience.`,
        },
      ],
    },
    {
      title: 'Sleeve Gastrectomy',
      content: `Laparoscopic sleeve gastrectomy (LSG) began as the first stage of the duodenal switch in super-obese high-risk patients and was found to be effective on its own. It is now the most performed bariatric operation in the world. Roughly three-quarters or more of the stomach is removed along the greater curvature, leaving a narrow tubular stomach of about 60–150 mL along the lesser curve with the pylorus intact.`,
      subsections: [
        {
          title: 'Operative steps',
          content: `1. Patient in reverse Trendelenburg (often in the "French" split-leg position) with ports placed high in the abdomen; liver retracted.
2. Mobilisation of the greater curvature with an energy device, starting about 2–6 cm proximal to the pylorus and continuing up to the angle of His, dividing the gastroepiploic branches and short gastric vessels close to the stomach.
3. Full exposure of the left crus; any hiatus hernia is identified and repaired (crural approximation) because untreated hiatus hernia worsens postoperative reflux.
4. A calibration bougie (commonly 32–40 French) is passed along the lesser curve by the anaesthetist.
5. Sequential firing of linear staplers parallel to the bougie from the antrum to the angle of His, choosing staple heights appropriate to the thick antral wall and thinner proximal stomach.
6. The last firing stays about 1 cm lateral to the oesophagogastric junction to avoid devascularising or narrowing the junction, the classic leak site.
7. Care at the incisura to avoid narrowing or spiralling the sleeve.
8. Staple-line reinforcement (oversewing, buttress material or clips) is optional; evidence on reducing leaks is mixed, though reinforcement may reduce bleeding.
9. Leak test (methylene blue or air insufflation via gastroscope) is commonly performed, though a negative test does not exclude a later leak.
10. The specimen is removed through a port site, which may need slight enlargement.`,
        },
        {
          title: 'Advantages and disadvantages',
          content: `| Advantages | Disadvantages |
| --- | --- |
| Technically simpler, shorter operation | Irreversible |
| No anastomosis and no mesenteric defects, so no internal hernia | New or worse reflux in a substantial proportion; de novo Barrett oesophagus reported |
| Pylorus preserved, so less dumping | Staple-line leak, which is difficult to treat |
| Endoscopic access to stomach and biliary tree retained | Weight regain and lower diabetes remission than bypass in the long term |
| Fewer micronutrient deficiencies than bypass | Sleeve stenosis or twist |
| Drug absorption largely preserved | Revision to bypass needed in a proportion for reflux or regain |
| Can be first stage of a duodenal switch or bypass | Long-term data shorter than for bypass |`,
        },
        {
          title: 'Expected results',
          content: `Randomised trials comparing sleeve and gastric bypass (SM-BOSS from Switzerland and SLEEVEPASS from Finland, both published in 2018) found broadly similar weight loss at 5 years, with gastric bypass slightly better in SLEEVEPASS and better for reflux. Typical figures are about 50–60% EWL and 20–25% TWL at 5 years after sleeve gastrectomy. Remission of type 2 diabetes is common but less durable than after bypass, and reflux is the commonest reason for conversion to gastric bypass.`,
        },
      ],
    },
    {
      title: 'Roux-en-Y Gastric Bypass and One-Anastomosis Bypass',
      content: `Roux-en-Y gastric bypass (RYGB) was for decades the gold standard bariatric operation and remains the reference against which others are judged. It creates a small proximal gastric pouch, completely divided from the remnant stomach, drained by a Roux limb of jejunum; the excluded remnant stomach, duodenum and proximal jejunum (the biliopancreatic limb) rejoin the alimentary stream at a jejunojejunostomy further down.`,
      subsections: [
        {
          title: 'Operative steps of RYGB',
          content: `1. Creation of a small vertical lesser-curve gastric pouch of about 15–30 mL, with the stomach completely divided (not just stapled in continuity, which leads to gastrogastric fistula).
2. Measurement of the biliopancreatic limb from the ligament of Treitz, commonly about 50–100 cm.
3. Division of the jejunum and creation of the Roux (alimentary) limb, commonly about 100–150 cm.
4. Jejunojejunostomy (side-to-side, usually stapled) joining the biliopancreatic limb to the Roux limb.
5. The Roux limb is brought up, usually antecolic and antegastric, to the pouch.
6. Gastrojejunostomy, which may be circular-stapled, linear-stapled or hand-sewn; its diameter (often about 1–1.5 cm) influences early satiety.
7. Closure of mesenteric defects (Petersen space and the jejunojejunostomy defect) with non-absorbable sutures, which significantly reduces internal hernia.
8. Leak test of the gastrojejunostomy.

The common channel (the bowel distal to the jejunojejunostomy) is long, so absorption of macronutrients is largely preserved; the operation works mainly through hormonal change and food behaviour rather than calorie malabsorption. Extending the limbs ("distal" bypass) increases malabsorption and nutritional risk.`,
        },
        {
          title: 'Mechanisms and results of RYGB',
          content: `- Rapid delivery of nutrients to the distal small bowel raises GLP-1 and PYY, increasing satiety and insulin secretion.
- Exclusion of the duodenum improves insulin sensitivity.
- Changes in bile acid circulation and gut microbiota contribute to weight loss and metabolic improvement.
- Patients often lose their preference for sweet and high-fat foods; dumping may act as aversive conditioning.

Typical long-term results are about 60–70% EWL and 25–30% TWL, with high remission rates for type 2 diabetes, hypertension, dyslipidaemia, OSA and reflux. The STAMPEDE trial (Cleveland Clinic) and the Italian trial by Mingrone and colleagues showed that gastric bypass and biliopancreatic diversion achieved far better glycaemic control than intensive medical therapy, sustained for 5–10 years. RYGB is the operation of choice for patients with severe reflux.`,
        },
        {
          title: 'One-anastomosis gastric bypass',
          content: `One-anastomosis (mini) gastric bypass (OAGB) creates a long, narrow lesser-curve pouch and a single loop gastrojejunostomy, with a biliopancreatic limb of about 150–200 cm. It is quicker than RYGB with comparable or greater weight loss and diabetes remission. Concerns include bile reflux into the pouch and oesophagus (with a theoretical cancer risk), and more protein-calorie malnutrition and deficiency when the biliopancreatic limb is long. Many surgeons avoid OAGB in patients with significant reflux. It was endorsed by IFSO as a mainstream operation but remains debated.`,
        },
      ],
    },
    {
      title: 'Duodenal Switch, Banding and Endoscopic Therapies',
      content: `These procedures occupy opposite ends of the spectrum: the duodenal switch is the most powerful and most demanding operation, while gastric banding and endoscopic therapies are the least invasive and least durable.`,
      subsections: [
        {
          title: 'Biliopancreatic diversion with duodenal switch',
          content: `Scopinaro described biliopancreatic diversion (distal gastrectomy with a long Roux limb and a short common channel). The duodenal switch modification (Hess and Marceau) replaced the distal gastrectomy with a sleeve gastrectomy, preserving the pylorus and reducing marginal ulcer and dumping.

- Sleeve gastrectomy.
- Duodenum divided just beyond the pylorus.
- The distal ileum is anastomosed to the first part of the duodenum (duodeno-ileostomy), creating an alimentary limb.
- The biliopancreatic limb joins the ileum to leave a short common channel, typically about 75–100 cm from the ileocaecal valve, where fat and protein are digested with bile and pancreatic juice.

BPD-DS gives the greatest weight loss and the highest diabetes remission rates, particularly in super obesity. The price is malabsorption: steatorrhoea, foul-smelling stools, protein-calorie malnutrition, deficiency of fat-soluble vitamins (A, D, E, K), calcium, zinc and copper, and metabolic bone disease. It requires the most reliable lifelong follow-up and supplementation. SADI-S simplifies the operation to a single duodeno-ileal anastomosis with a longer common channel (often about 250–300 cm) to reduce malnutrition.`,
        },
        {
          title: 'Laparoscopic adjustable gastric band',
          content: `An inflatable silicone band is placed around the upper stomach just below the oesophagogastric junction via the pars flaccida technique, creating a small pouch. It is connected by tubing to a subcutaneous port through which saline is added or removed to adjust the restriction.

- Advantages: no stapling or anastomosis, adjustable and reversible, very low operative mortality.
- Disadvantages: frequent adjustment visits, slower and smaller weight loss, and long-term complications in a large proportion: band slippage or prolapse, erosion into the stomach, oesophageal dilatation, port and tubing problems (infection, leak, disconnection) and inadequate weight loss.

Long-term reoperation rates are high and many units have abandoned the band. The surgeon in Nigeria is most likely to meet the band in a patient operated on abroad who presents with dysphagia, vomiting or port infection. **Band slippage with acute total dysphagia is an emergency**: deflate the band through the port at once and arrange surgery to prevent gastric ischaemia.`,
        },
        {
          title: 'Intragastric balloon and endoscopic sleeve',
          content: `- **Intragastric balloon**: a saline-filled (or gas-filled) balloon placed endoscopically for about 6–12 months. Weight loss is modest and largely regained after removal unless lifestyle changes are sustained. Side effects include nausea and vomiting in the first days, ulceration, and rarely bowel obstruction from migration if the balloon deflates, gastric perforation or pancreatitis. It is used for patients who decline surgery, as a bridge to reduce risk before surgery in super obesity, or before other urgent operations.
- **Endoscopic sleeve gastroplasty (ESG)**: full-thickness endoscopic sutures plicate the greater curvature to reduce gastric volume. Weight loss is better than lifestyle therapy but less than surgical sleeve gastrectomy. It is suitable for selected patients with class I or II obesity.
- **Duodenal-jejunal bypass liner** and other devices remain investigational or of limited availability.`,
        },
      ],
    },
    {
      title: 'Perioperative Care',
      content: `The patient with severe obesity challenges every part of the perioperative pathway: transfer and positioning, airway, ventilation, vascular access, drug dosing, thrombosis and wound healing. Enhanced recovery after bariatric surgery (ERABS) pathways, set out in ERAS Society guidelines, reduce complications and length of stay.`,
      subsections: [
        {
          title: 'Preoperative preparation',
          content: `- **Liver-reduction diet:** a low-calorie, low-carbohydrate diet (often about 800–1,200 kcal per day) for about 2–4 weeks shrinks the fatty left lobe of the liver, making exposure of the hiatus safer.
- **Diabetes:** optimise HbA1c; plan perioperative insulin adjustment, because insulin requirement falls rapidly after surgery and hypoglycaemia is a real risk on the ward. SGLT2 inhibitors should be stopped before surgery (commonly at least 3 days) because of euglycaemic ketoacidosis; GLP-1 agonists delay gastric emptying and anaesthetic guidance on withholding them varies.
- **OSA:** CPAP established preoperatively and brought to hospital.
- **Smoking cessation** and treatment of **H. pylori**.
- **Equipment:** bariatric beds, tables rated for the patient's weight, large blood pressure cuffs, long laparoscopic instruments and trocars, transfer aids and wide wheelchairs must be checked before the patient is admitted.`,
        },
        {
          title: 'Anaesthesia and intraoperative care',
          content: `- Expect difficult mask ventilation; intubation is not always harder, but desaturation is rapid because functional residual capacity is reduced.
- Position "ramped" (ear level with sternum) and preoxygenate head-up; consider CPAP or high-flow nasal oxygen during induction.
- Dose drugs by appropriate weight scalars: induction agents and opioids by lean body weight; suxamethonium by total body weight; many antibiotics by total body weight.
- **Antibiotic prophylaxis:** cefazolin 2 g IV within 60 minutes of incision, increased to 3 g in patients weighing 120 kg or more (as in ASHP/IDSA/SIS/SHEA surgical prophylaxis guidance), re-dosed in long operations.
- Lung-protective ventilation with PEEP and recruitment; pneumoperitoneum pressures of about 12–15 mmHg.
- Careful padding of pressure points; rhabdomyolysis can occur in long operations on very heavy patients.
- Multimodal opioid-sparing analgesia (paracetamol, local anaesthetic infiltration or transversus abdominis plane block, limited opioid) is especially important in OSA.
- Postoperative nausea and vomiting prophylaxis is important because retching stresses the staple line.`,
        },
        {
          title: 'Thromboprophylaxis',
          content: `Venous thromboembolism, especially pulmonary embolism, is a leading cause of death after bariatric surgery.

- Mechanical prophylaxis (intermittent pneumatic compression) from induction.
- Early mobilisation, ideally on the day of surgery.
- Pharmacological prophylaxis with low-molecular-weight heparin. Doses in obesity are higher than standard: a common regimen for BMI of 40 or more is enoxaparin 40 mg subcutaneously every 12 hours, and some protocols use weight-based or anti-Xa-guided dosing. Guidelines and local protocols differ.
- Extended prophylaxis after discharge (for example 2–4 weeks) is advised for high-risk patients, such as those with previous VTE, BMI of 50 or more, immobility or hypoventilation.
- Inferior vena cava filters are not recommended routinely.`,
        },
        {
          title: 'Postoperative care and diet progression',
          content: `- Most patients go to a general ward; patients with severe OSA or significant cardiac disease may need high-dependency monitoring with continuous oximetry.
- CPAP is resumed immediately; supplemental oxygen and opioids are given cautiously.
- Oral fluids start within hours of surgery in most ERABS protocols; routine postoperative contrast swallow is not necessary unless leak or obstruction is suspected.
- Antisecretory therapy: a proton pump inhibitor is commonly given for at least 3–6 months after gastric bypass (to protect the gastrojejunostomy) and often after sleeve gastrectomy.
- Diet progression is staged: clear and full liquids (about 1–2 weeks), then puréed food (about 2 weeks), then soft food, and finally a normal-texture balanced diet by about 6–8 weeks. Protein intake of at least 60 g per day (higher after malabsorptive operations) is the priority. Patients are taught to eat slowly, chew thoroughly, stop at the first sign of fullness, and separate fluids from solids by about 30 minutes.
- Diabetes medication is reduced or stopped promptly to avoid hypoglycaemia, and antihypertensives are reviewed as weight falls.
- Most patients are discharged after 1–3 days.`,
        },
      ],
    },
    {
      title: 'Early Complications',
      content: `Early complications (within about 30 days) are uncommon in experienced centres but can be lethal, chiefly because the signs of peritonitis are masked by a thick abdominal wall and by the patient's limited physiological reserve. The cardinal rule is that **unexplained tachycardia after bariatric surgery is a leak or pulmonary embolism until proved otherwise**. A sustained heart rate above about 120 per minute is often the first and sometimes the only sign.`,
      subsections: [
        {
          title: 'Leak',
          content: `Leak occurs in roughly 1–3% after sleeve gastrectomy, usually at the proximal staple line near the angle of His, and after gastric bypass usually at the gastrojejunostomy. Causes include ischaemia, high intraluminal pressure (especially distal narrowing at the incisura in a sleeve) and technical failure.

**Presentation:** tachycardia, fever, tachypnoea, abdominal or left shoulder pain, oliguria, rising CRP and white cell count, anxiety or a sense of impending doom. Abdominal signs may be absent.

**Investigation:** CT of abdomen and chest with oral and IV contrast (which also detects PE, collections and haematoma) if the patient is stable and the scanner can take the patient's weight; water-soluble contrast swallow is an alternative. A negative scan in a deteriorating patient should not delay laparoscopy.

**Management principles:**
- Resuscitation, nil by mouth, broad-spectrum antibiotics and antifungal cover where appropriate.
- Source control: unstable patients go to theatre for laparoscopic or open washout and wide drainage, with a feeding jejunostomy (or a gastrostomy tube into the remnant stomach after bypass) for enteral nutrition. Primary repair of a sleeve leak rarely holds after the first day or two.
- Stable patients with contained collections may be managed with percutaneous drainage.
- Endoscopic therapy is increasingly central: covered self-expanding stents, endoscopic internal drainage with double pigtail stents, clips, endoscopic vacuum therapy and septotomy. Any distal stenosis at the incisura must be treated or the leak will not heal.
- Nutrition: enteral where possible, parenteral otherwise.

Sleeve leaks are often classified by time of onset as acute (within about 7 days), early (1–6 weeks), late (after 6 weeks) and chronic (beyond 12 weeks). Chronic fistulae may eventually require conversion to Roux-en-Y reconstruction or total gastrectomy.`,
        },
        {
          title: 'Bleeding',
          content: `Bleeding occurs in roughly 1–2% and may be intraluminal (from a staple line or anastomosis, presenting with haematemesis, melaena or falling haemoglobin) or intraperitoneal (from staple lines, port sites, short gastric vessels or the spleen, presenting with tachycardia, hypotension and bloody drain output). Management is resuscitation, correction of coagulopathy and holding anticoagulation, then endoscopy for intraluminal bleeding (with caution at fresh anastomoses) or laparoscopy for intraperitoneal bleeding with haemodynamic instability. Intraluminal bleeding at the jejunojejunostomy after bypass can cause obstruction from clot.`,
        },
        {
          title: 'Other early complications',
          content: `- **Pulmonary embolism**: may mimic leak; CT pulmonary angiography; treat with therapeutic anticoagulation (weight-adjusted).
- **Early obstruction**: oedema at the gastrojejunostomy, kinking of the Roux limb, clot at the jejunojejunostomy, trocar-site hernia, or early internal hernia. A dilated remnant stomach after bypass from obstruction of the biliopancreatic limb is dangerous because the remnant is invisible to nasogastric tubes and can perforate; it needs urgent percutaneous or surgical decompression.
- **Respiratory:** atelectasis, pneumonia, respiratory failure in OSA or obesity hypoventilation.
- **Rhabdomyolysis**: muscle pain, dark urine and raised creatine kinase after long operations in heavy patients; aggressive fluids to protect the kidneys.
- **Wound infection**: much less common with laparoscopy; port-site infection usually at the extraction site.
- **Acute thiamine deficiency** with Wernicke encephalopathy in patients who vomit persistently (discussed below).
- **Splenic injury** during short gastric division.`,
        },
      ],
    },
    {
      title: 'Late Complications',
      content: `Late complications may appear months or years after surgery, often when the patient has stopped attending the bariatric unit. A patient who has had bariatric surgery should be asked exactly what operation was done, and the possibility of an operation-specific complication considered for every abdominal pain, vomiting or anaemia.`,
      subsections: [
        {
          title: 'Internal hernia after gastric bypass',
          content: `Internal hernia occurs when small bowel herniates through Petersen space, the jejunojejunostomy mesenteric defect or a mesocolic defect. It is more likely after rapid weight loss (which enlarges the defects as mesenteric fat shrinks), after laparoscopic surgery (fewer adhesions) and when defects were not closed.

- **Presentation:** intermittent colicky, often postprandial, left upper or central abdominal pain, sometimes for months; nausea; or acute closed-loop obstruction with strangulation. Vomiting may be absent if the biliopancreatic limb is the obstructed loop. Pregnancy increases the risk.
- **Investigation:** CT may show the "swirl sign" of twisted mesenteric vessels (the most sensitive sign), a mushroom-shaped mesentery, clustered small bowel loops in the left upper quadrant, or displacement of the jejunojejunostomy. A normal CT does not exclude internal hernia.
- **Management:** diagnostic laparoscopy in any post-bypass patient with recurrent unexplained abdominal pain, even with a normal CT. The bowel is reduced (running it from the ileocaecal valve proximally is often easiest), viability assessed and the defects closed with non-absorbable sutures. Delay can cause massive small bowel infarction.

**The general surgeon unfamiliar with bypass anatomy must not treat this as simple adhesive obstruction with prolonged conservative management.**`,
        },
        {
          title: 'Marginal ulcer, stricture and fistula',
          content: `- **Marginal ulcer** occurs on the jejunal side of the gastrojejunostomy. Risk factors: smoking (the strongest), NSAIDs, steroids, H. pylori, a large acid-producing pouch, ischaemia, foreign material (permanent sutures, staples) and gastrogastric fistula. Presents with epigastric pain, food intolerance, bleeding, stricture or perforation. Diagnosed by endoscopy. Treated with high-dose PPI (open capsules or soluble forms absorb better after bypass), sucralfate, stopping smoking and NSAIDs and eradicating H. pylori. Perforated marginal ulcer is treated by laparoscopic omental patch repair. Refractory ulcers may need revision.
- **Anastomotic stricture** presents a few weeks after surgery with progressive dysphagia to solids and vomiting; it is treated by endoscopic balloon dilatation, which is usually successful in one to three sessions.
- **Gastrogastric fistula** between pouch and remnant causes weight regain and marginal ulcer; it is rare with a fully divided pouch.
- **Sleeve stenosis or twist** (often at the incisura) causes dysphagia, reflux and vomiting; endoscopic dilatation with achalasia balloons is tried first, with conversion to bypass for failure.`,
        },
        {
          title: 'Reflux after sleeve gastrectomy',
          content: `Sleeve gastrectomy creates a high-pressure tube, may disrupt the angle of His and sling fibres, and can unmask a hiatus hernia. New or worsened reflux is common and Barrett oesophagus has been reported after sleeve. Management is PPI therapy, investigation for stenosis, twist or hiatus hernia, and conversion to RYGB, which is the most effective treatment for intractable reflux after sleeve. Endoscopic surveillance after sleeve gastrectomy is now advised in several consensus statements.`,
        },
        {
          title: 'Dumping and post-bariatric hypoglycaemia',
          content: `| Feature | Early dumping | Late dumping (post-bariatric hypoglycaemia) |
| --- | --- | --- |
| Timing | Within 10–30 minutes of eating | 1–3 hours after eating |
| Mechanism | Rapid entry of hyperosmolar food into small bowel, fluid shift, release of vasoactive gut peptides | Rapid glucose absorption, exaggerated GLP-1 and insulin response, then hypoglycaemia |
| Symptoms | Abdominal fullness, cramps, diarrhoea, nausea, flushing, palpitations, sweating, dizziness, faintness | Sweating, tremor, hunger, confusion, seizures, loss of consciousness (neuroglycopenia) |
| Typical onset after surgery | Early, often in first months | Usually more than a year after surgery |
| First-line treatment | Small frequent meals, avoid simple sugars, separate fluids from solids, lie down after meals | Low-glycaemic diet, avoid simple sugars, combine carbohydrate with protein and fat |
| Further treatment | Acarbose; octreotide for refractory cases | Acarbose; diazoxide, octreotide or calcium channel blockers; feeding into remnant stomach via gastrostomy; rarely reversal |

Dumping is commonest after RYGB but also occurs after sleeve gastrectomy. Severe hypoglycaemia must be differentiated from insulinoma and from surreptitious sulphonylurea or insulin use; continuous glucose monitoring helps document episodes. Acarbose is commonly given as 50 mg orally three times daily with meals, titrated.`,
        },
        {
          title: 'Gallstones and other late problems',
          content: `- **Gallstones**: rapid weight loss raises biliary cholesterol saturation; a substantial minority form gallstones in the first year or two. Ursodeoxycholic acid for about 6 months after surgery reduces gallstone formation and is advised by some guidelines; routine prophylactic cholecystectomy is not. After bypass, the bile duct cannot be reached by standard ERCP, so choledocholithiasis needs laparoscopy-assisted transgastric ERCP, EUS-directed transgastric ERCP or laparoscopic bile duct exploration.
- **Weight regain and insufficient weight loss**: some regain from the nadir is normal; significant regain warrants assessment of eating behaviour (grazing, liquid calories), mental health, alcohol, medication and anatomy (dilated pouch, gastrogastric fistula, dilated sleeve). Treatment includes dietetic and psychological support, anti-obesity medication (especially GLP-1 agonists) and revisional surgery in selected patients.
- **Alcohol use disorder**: after bypass and sleeve, alcohol is absorbed faster with higher peak levels; new alcohol misuse is a recognised long-term problem.
- **Psychological issues**: depression, self-harm and suicide are more common after bariatric surgery than in matched populations; screening continues after surgery.
- **Bowel habit changes**, kidney stones (oxalate nephropathy after malabsorptive operations), and bone loss with fracture risk.
- **Altered drug absorption**: extended-release preparations, levothyroxine, oral contraceptives, antiepileptics, lithium and some antiretrovirals may need dose adjustment or monitoring.`,
        },
        {
          title: 'Emergency approach to the post-bariatric patient',
          content: `Most post-bariatric emergencies in Nigeria will be seen first by a general surgeon or emergency physician, not a bariatric surgeon. A structured approach prevents the common fatal errors.

1. Establish the operation: ask for the operation note, the country and unit, the date and any revisions; look for port scars and a subcutaneous band port. If no record exists, assume altered anatomy until imaging shows otherwise.
2. Resuscitate first, and record the pulse carefully: sustained tachycardia is the key warning sign at any stage.
3. Give IV thiamine before dextrose to any patient who has been vomiting or eating poorly.
4. Match the symptom to the operation, using the table below.
5. Image with CT (oral and IV contrast) when the patient is stable and the scanner can take the weight; a normal scan does not exclude internal hernia or an early leak.
6. Avoid blind nasogastric tube insertion after a fresh sleeve or bypass unless directed by the bariatric team, and never give NSAIDs after bypass.
7. Involve a surgeon with bariatric experience early, and do not manage obstruction after bypass conservatively.

| Presentation | After sleeve gastrectomy | After gastric bypass | After gastric band |
| --- | --- | --- | --- |
| Tachycardia, fever in first weeks | Proximal staple-line leak | Gastrojejunostomy leak, remnant distension | Rare; consider perforation |
| Colicky postprandial pain | Gallstones, sleeve twist | Internal hernia until proved otherwise | Slippage, pouch dilatation |
| Dysphagia and vomiting | Stenosis or twist at the incisura | Anastomotic stricture, marginal ulcer | Slippage or overfilled band |
| Upper GI bleeding | Staple-line bleeding (early) | Marginal ulcer | Band erosion |
| Heartburn and regurgitation | Reflux, hiatus hernia | Bile reflux uncommon; consider ulcer | Oesophageal dilatation |
| Confusion, ataxia | Wernicke encephalopathy | Wernicke encephalopathy, hypoglycaemia | Wernicke if vomiting |

Revisional surgery (sleeve to bypass for reflux or regain, band removal with conversion, limb revision for malnutrition) carries higher leak and complication rates than primary surgery and belongs in experienced centres.`,
        },
      ],
    },
    {
      title: 'Nutritional Deficiencies and Lifelong Follow-Up',
      content: `Every bariatric patient needs lifelong supplementation and monitoring, and the risk increases from sleeve gastrectomy to gastric bypass to duodenal switch. Deficiencies occur even in adherent patients, and many patients are already deficient before surgery. ASMBS micronutrient guidelines (2016 update) and the AACE/TOS/ASMBS/OMA/ASA 2019 perioperative guideline are the standard references; doses below follow them but local protocols vary.`,
      subsections: [
        {
          title: 'Routine supplementation',
          content: `| Supplement | Typical daily maintenance (adults) | Notes |
| --- | --- | --- |
| Multivitamin with minerals | One to two adult tablets daily (chewable early on) | Must include thiamine, folate, iron, zinc, copper |
| Vitamin B12 | 350–1,000 micrograms orally daily, or 1,000 micrograms IM monthly | Needed after bypass and sleeve (less intrinsic factor and acid) |
| Elemental iron | 18 mg daily in low-risk patients (men without anaemia); 45–60 mg daily in menstruating women and after SG, RYGB or BPD-DS | Separate from calcium by about 2 hours; take with vitamin C |
| Calcium (citrate preferred) | 1,200–1,500 mg daily after SG and RYGB; 1,800–2,400 mg after BPD-DS | Citrate absorbed without acid; divided doses |
| Vitamin D3 | At least 3,000 IU daily, titrated to a 25-OH vitamin D level above 30 ng/mL | Higher doses after BPD-DS |
| Folic acid | 400–800 micrograms daily (800–1,000 in women of childbearing age) | Higher dose if planning pregnancy |
| Thiamine | At least 12 mg daily (usually within multivitamin) | Extra if vomiting |
| Fat-soluble vitamins A, E, K | Extra after BPD-DS | Monitor levels |
| Copper and zinc | Copper about 2 mg daily, zinc 8–22 mg daily (usually within the multivitamin; more after BPD-DS) | Keep roughly 1 mg copper for every 8–15 mg zinc to avoid zinc-induced copper deficiency |

Protein intake should be about 60 g per day or more, and up to about 1.5 g/kg ideal body weight per day after malabsorptive operations.`,
        },
        {
          title: 'Key deficiency syndromes',
          content: `- **Thiamine (vitamin B1)**: stores last only a few weeks; persistent vomiting can precipitate Wernicke encephalopathy (confusion, ophthalmoplegia or nystagmus, ataxia), dry or wet beriberi, or peripheral neuropathy. Treat suspected deficiency immediately, before glucose, with parenteral thiamine. ASMBS 2016 suggests 200 mg three times daily to 500 mg once or twice daily IV for 3–5 days, then 250 mg daily for 3–5 days or until symptoms resolve, then 100 mg orally daily; many UK protocols for suspected Wernicke encephalopathy use 500 mg IV three times daily for about 3 days. Regimens differ, but the dose must be high and parenteral. Never wait for a level.
- **Vitamin B12**: macrocytic anaemia, glossitis, peripheral neuropathy, subacute combined degeneration of the cord; may take years to appear.
- **Iron**: the commonest deficiency after bypass, especially in menstruating women; IV iron is used when oral iron fails.
- **Calcium and vitamin D**: secondary hyperparathyroidism, osteomalacia, osteoporosis; check calcium, PTH, vitamin D and alkaline phosphatase, and bone density in at-risk patients.
- **Folate**: macrocytic anaemia and neural tube defects in pregnancy.
- **Copper**: anaemia, neutropenia and a myeloneuropathy that mimics B12 deficiency; excess zinc supplementation can precipitate it.
- **Zinc**: hair loss, dermatitis, poor wound healing, taste disturbance.
- **Vitamin A**: night blindness, xerophthalmia (especially after BPD-DS).
- **Protein-calorie malnutrition**: oedema, hypoalbuminaemia, hair loss; mainly after BPD-DS and long-limb bypass; needs enteral or parenteral nutrition and sometimes limb lengthening or reversal.`,
        },
        {
          title: 'Follow-up schedule',
          content: `- Clinic review at about 1–2 weeks, then at 1, 3, 6, 9 and 12 months in the first year, then at least annually for life.
- Blood tests at about 3, 6 and 12 months, then annually: full blood count, renal and liver function, glucose and HbA1c, lipids, ferritin and iron studies, B12, folate, calcium, PTH, vitamin D, and albumin; zinc, copper, thiamine and vitamin A when indicated or after BPD-DS.
- Bone density assessment in selected patients.
- Medication review at every visit: diabetes drugs, antihypertensives and drug formulations.
- Dietetic and psychological support available throughout.
- Primary care or the referring physician takes on lifelong annual review after the first two years in many systems; in Nigeria the bariatric unit often has to retain this role because primary care follow-up is not well established.`,
        },
      ],
    },
    {
      title: 'Outcomes and Evidence Base',
      content: `Bariatric surgery has an unusually strong evidence base for a surgical treatment, including large prospective cohorts and randomised trials. Residents should be able to name the landmark studies and summarise their findings without inventing figures.`,
      subsections: [
        {
          title: 'Landmark studies',
          content: `| Study | Design | Key finding |
| --- | --- | --- |
| Swedish Obese Subjects (SOS) study, Sjöström et al, NEJM 2007 | Prospective matched cohort, mostly banding and vertical banded gastroplasty | Sustained weight loss and reduced overall mortality compared with conventional care over long follow-up |
| STAMPEDE, Schauer et al, NEJM 2017 | RCT in type 2 diabetes: intensive medical therapy vs RYGB or sleeve | Far more patients reached HbA1c targets with surgery at 5 years |
| Mingrone et al, Lancet 2015 and 2021 | RCT: medical therapy vs RYGB vs BPD | Durable diabetes remission after surgery, maintained in many at 10 years |
| SM-BOSS, Peterli et al, JAMA 2018 | RCT: sleeve vs RYGB | No significant difference in weight loss at 5 years; less reflux after bypass |
| SLEEVEPASS, Salminen et al, JAMA 2018 | RCT: sleeve vs RYGB | Bypass gave slightly more weight loss at 5 years, so equivalence was not formally shown; more reflux after sleeve |
| Teen-LABS, Inge et al, NEJM 2016 | Prospective cohort of adolescents | Substantial weight loss and remission of diabetes and hypertension at 3 years, with micronutrient deficiencies and reoperations |

The general message is that surgery produces large, durable weight loss, improves or resolves most obesity-related diseases, improves quality of life and reduces mortality, at the cost of a small operative risk and lifelong nutritional obligations.`,
        },
        {
          title: 'Effect on comorbidities',
          content: `- **Type 2 diabetes**: remission (normal glycaemia off medication) is more likely with shorter duration of diabetes, no insulin use, lower HbA1c and preserved beta-cell function. Scores such as DiaRem help predict remission. Relapse occurs in a proportion over the long term, so continued monitoring is needed. Diabetic microvascular complications may be reduced.
- **Hypertension**: improves or resolves in many patients.
- **OSA**: improves markedly; CPAP is reassessed with repeat sleep studies rather than stopped empirically.
- **MASLD and steatohepatitis**: steatosis, inflammation and even fibrosis can regress.
- **Fertility and PCOS**: menstrual regularity and fertility improve, which is why contraception counselling is essential.
- **Cancer**: observational studies suggest reduced incidence of obesity-related cancers, especially in women.
- **Joint pain** and mobility improve, although established osteoarthritis may still need joint replacement, which becomes safer after weight loss.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The principles of selection and follow-up apply to all patients, but adolescents, older adults and women who become pregnant after surgery need particular consideration.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `Obesity in childhood frequently persists into adulthood and is increasingly seen in Nigerian cities. Lifestyle and family-based treatment come first. The ASMBS paediatric guidelines (2018) and the American Academy of Pediatrics (2023) support metabolic and bariatric surgery for adolescents with class II obesity (BMI of 35 or more, or 120% of the 95th centile) with significant comorbidity, or class III obesity (BMI of 40 or more, or 140% of the 95th centile).

- Surgery should be done in centres with paediatric multidisciplinary teams.
- Sleeve gastrectomy is the commonest adolescent operation; bypass is also used.
- Physical maturity (Tanner stage) and bone age are no longer strict prerequisites, but growth is monitored.
- The family must support supplementation and follow-up; transition to adult services needs planning.
- Syndromic and monogenic obesity (Prader-Willi syndrome, MC4R mutations) should be considered in early-onset severe obesity.`,
        },
        {
          title: 'Older adults',
          content: `Current guidelines have no upper age limit; surgery in carefully selected patients over 65 years improves comorbidities and function, although weight loss is somewhat lower and operative risk higher. Frailty, sarcopenia and cognitive function should be assessed, and the goal is usually improved function and comorbidity control rather than maximal weight loss. Sleeve gastrectomy is often preferred because of its simplicity and lower nutritional risk.`,
        },
        {
          title: 'Pregnancy after bariatric surgery',
          content: `Many patients are women of reproductive age, and fertility often improves after surgery.

- Pregnancy should be delayed for about 12–18 months after surgery, during the phase of rapid weight loss.
- Oral contraceptives may be less reliable after malabsorptive operations and in patients with vomiting or diarrhoea; long-acting reversible contraception (implant, IUD) is preferred.
- Pregnancy after bariatric surgery reduces the risk of gestational diabetes, pre-eclampsia and macrosomia, but increases the risk of small-for-gestational-age babies and possibly preterm birth.
- Supplements are continued and checked each trimester: folic acid (higher dose), iron, B12, calcium and vitamin D. Vitamin A in the retinol form should be limited because of teratogenicity; beta-carotene is preferred.
- The oral glucose tolerance test is avoided after bypass (and often after sleeve) because it provokes dumping and hypoglycaemia; capillary glucose monitoring is used instead.
- Abdominal pain in pregnancy after bypass must prompt consideration of internal hernia, which can kill both mother and fetus; obstetricians must involve a surgeon early.
- Gastric bands are often deflated during pregnancy to allow adequate nutrition and reduce vomiting.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Starting and running a bariatric service in Nigeria raises problems of cost, equipment, personnel and follow-up that are less prominent in high-income countries. The operations are only as safe as the system around them.`,
      subsections: [
        {
          title: 'Challenges',
          content: `- **Cost**: patients usually pay out of pocket for the operation, disposable staplers and energy devices, supplements and blood tests; health insurance rarely covers bariatric surgery. Stapler cartridges alone are a large part of the cost of a sleeve or bypass.
- **Equipment**: bariatric operating tables, long instruments and trocars, extra-long beds, lifting aids, large BP cuffs, a CT scanner able to take heavy patients and reliable endoscopy are not universally available.
- **Personnel**: experienced bariatric surgeons, anaesthetists confident with the obese airway, dietitians and psychologists are few, and high-dependency beds limited.
- **Follow-up**: long travel distances, cost and the perception that the "operation is finished" lead to loss to follow-up; supplement adherence suffers when money is short.
- **Food environment**: high-carbohydrate staples (swallows such as eba, pounded yam and fufu; rice; bread) and frequent social feasting make dietary advice harder; advice must be culturally specific, emphasising protein foods such as beans, fish, eggs and lean meat, and vegetables, with small portions of swallow.
- **Cultural factors**: positive perceptions of large body size and suspicion that weight loss signals illness.
- **Medical tourism**: patients operated on abroad often arrive with no operation note; obtain records where possible and investigate on the basis that any bariatric anatomy may be present.`,
        },
        {
          title: 'Practical solutions',
          content: `- Start with **sleeve gastrectomy** and careful patient selection (EOSS and OS-MRS help prioritise), building volume and outcomes before offering bypass and avoiding duodenal switch unless follow-up is guaranteed.
- Build a genuine **multidisciplinary team** even if small: a surgeon, anaesthetist, physician or endocrinologist and dietitian are the minimum; psychology support can be shared with psychiatry.
- **Audit** every case prospectively and contribute to registries; track leaks, readmissions, deaths and follow-up rates.
- Use **standard, low-cost supplements**: generic adult multivitamins, ferrous sulphate or fumarate, calcium carbonate with meals if citrate is unaffordable (carbonate needs acid and is absorbed less well), and IM vitamin B12 injections, which are cheap and reliable.
- **Educate** emergency, surgical and obstetric colleagues on recognising leak, internal hernia and Wernicke encephalopathy.
- Use **telephone and WhatsApp follow-up** for reminders, diet advice and blood test reviews.
- Remember that obesity care is a public health issue: prevention, school-based programmes, taxation of sugar-sweetened beverages and diabetes screening will benefit many more Nigerians than surgery alone.`,
        },
        {
          title: 'Body contouring after massive weight loss',
          content: `After massive weight loss, many patients are left with large folds of redundant skin (abdominal pannus, arms, thighs, breasts) that cause intertrigo, hygiene problems, difficulty with exercise and psychological distress. Plastic surgical body contouring (panniculectomy, abdominoplasty, brachioplasty, thigh lift, mastopexy) is usually planned once weight has been stable for about 3–6 months, typically 12–18 months or more after bariatric surgery. Nutritional status (protein, iron, vitamins) must be optimised, because wound complications such as seroma and dehiscence are common. The Pittsburgh Rating Scale grades deformity in each body region. Patients should be told about this phase before bariatric surgery so that expectations are realistic.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Obesity is a chronic relapsing disease defined clinically by BMI: class I 30–34.9, class II 35–39.9 and class III 40 or more kg/m²; BMI thresholds are lower for Asian populations.`,
    `The NIH 1991 criteria (BMI of 40 or more, or 35 or more with comorbidity) remain the classic examination answer, but ASMBS/IFSO 2022 recommends surgery from a BMI of 35 regardless of comorbidity and considers it from 30 with metabolic disease.`,
    `Selection requires a multidisciplinary team, endoscopy (with H. pylori eradication), OSA screening, correction of deficiencies and a patient able to commit to lifelong follow-up.`,
    `Sleeve gastrectomy is the commonest operation worldwide; it preserves the pylorus and has no anastomosis but often worsens reflux and leaks at the angle of His.`,
    `Roux-en-Y gastric bypass gives durable weight loss and diabetes remission and is the best operation for patients with severe reflux; it is avoided in patients who need regular NSAIDs.`,
    `Bariatric operations work mainly through neurohormonal changes (falling ghrelin, rising GLP-1 and PYY, bile acid and microbiome effects) rather than simple restriction or malabsorption.`,
    `Unexplained tachycardia above about 120 per minute after bariatric surgery is a leak or pulmonary embolism until proved otherwise, and a negative scan must not delay laparoscopy in a deteriorating patient.`,
    `Recurrent postprandial abdominal pain after gastric bypass is an internal hernia until proved otherwise; CT may show the swirl sign, but diagnostic laparoscopy is indicated even if the CT is normal.`,
    `Marginal ulcer is driven by smoking, NSAIDs and H. pylori; treat with high-dose open-capsule PPI, sucralfate and removal of risk factors.`,
    `Lifelong supplementation with multivitamin, B12, iron, calcium citrate and vitamin D is required, with more after duodenal switch; persistent vomiting needs thiamine before glucose to prevent Wernicke encephalopathy.`,
    `Early dumping occurs within 30 minutes from osmotic fluid shifts; late dumping causes hypoglycaemia 1–3 hours after meals and is managed first with diet and acarbose.`,
    `Pregnancy should be delayed 12–18 months after surgery, long-acting contraception preferred, the oral glucose tolerance test avoided, and abdominal pain in a pregnant post-bypass patient treated as a possible internal hernia.`,
  ],

  examTips: [
    `When asked for indications, give the NIH criteria first, then show currency by quoting the 2022 ASMBS/IFSO thresholds and the lower Asian thresholds.`,
    `Draw the anatomy of sleeve gastrectomy, RYGB (pouch, Roux limb, biliopancreatic limb, common channel) and the three internal hernia spaces; examiners award marks for labelled diagrams.`,
    `Do not describe bariatric operations purely as restrictive or malabsorptive; mention ghrelin, GLP-1, PYY and the foregut and hindgut hypotheses.`,
    `In any vignette of a tachycardic patient a day or two after a sleeve or bypass, the answer is almost always leak (or PE), and the action is resuscitation, imaging if stable and early return to theatre if not.`,
    `Know the difference between early and late dumping in timing, mechanism and treatment; it is a favourite short-answer question.`,
    `For nutritional questions, name the deficiency with its clinical syndrome: thiamine with Wernicke encephalopathy, B12 with subacute combined degeneration, copper with myeloneuropathy, iron with microcytic anaemia, vitamin D and calcium with secondary hyperparathyroidism.`,
    `In the Nigerian context, discuss cost, follow-up, supplement availability, team building and recognition of complications in patients operated on abroad; examiners value locally relevant answers.`,
  ],

  clinicalPearls: [
    `Tachycardia is often the only early sign of a leak in a patient with obesity; peritonism is masked by the abdominal wall, so trust the pulse.`,
    `After gastric bypass the remnant stomach cannot be decompressed by a nasogastric tube; a hugely distended remnant on CT needs urgent percutaneous gastrostomy or surgery.`,
    `Any vomiting patient after bariatric surgery should receive thiamine before dextrose-containing fluids.`,
    `Run the bowel from the ileocaecal valve backwards when reducing an internal hernia; the anatomy is far easier to understand from the distal end.`,
    `After bypass, give PPIs as opened capsules or soluble tablets and avoid enteric-coated or extended-release formulations, which may be poorly absorbed.`,
    `Insulin requirements can fall by half or more within days of bypass or sleeve; stop sulphonylureas and reduce insulin before discharge to avoid hypoglycaemia.`,
    `An acutely dysphagic patient with a gastric band and pain needs the band deflated immediately through the port before anything else.`,
    `A distal narrowing at the incisura keeps a proximal sleeve leak open; treat the stenosis or the leak will not heal.`,
  ],

  commonMistakes: [
    `Treating recurrent abdominal pain after gastric bypass as gastritis or simple adhesive obstruction, and waiting, when the cause is an internal hernia that can strangulate the whole small bowel.`,
    `Reassuring a tachycardic postoperative bariatric patient because the abdomen is soft and the CT is unremarkable.`,
    `Prescribing NSAIDs for pain after gastric bypass, which provokes marginal ulcer and perforation.`,
    `Stopping supplements once the patient "feels well", or prescribing calcium and iron together so that each blocks the other's absorption.`,
    `Performing an oral glucose tolerance test in pregnancy after gastric bypass, which provokes severe dumping and hypoglycaemia.`,
    `Offering sleeve gastrectomy to a patient with severe reflux or Barrett oesophagus, or a duodenal switch to a patient who cannot attend follow-up or afford supplements.`,
    `Using standard thromboprophylaxis doses and too-small antibiotic doses in patients with class III obesity.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on bariatric and metabolic surgery.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on bariatric surgery.`,
    `NIH Conference. Gastrointestinal surgery for severe obesity. Consensus Development Conference Panel. Ann Intern Med. 1991;115(12):956–961.`,
    `Eisenberg D, Shikora SA, Aarts E, et al. 2022 American Society for Metabolic and Bariatric Surgery (ASMBS) and International Federation for the Surgery of Obesity and Metabolic Disorders (IFSO): Indications for Metabolic and Bariatric Surgery. Surg Obes Relat Dis. 2022;18(12):1345–1356.`,
    `Rubino F, Nathan DM, Eckel RH, et al. Metabolic surgery in the treatment algorithm for type 2 diabetes: a joint statement by international diabetes organizations. Diabetes Care. 2016;39(6):861–877.`,
    `Mechanick JI, Apovian C, Brethauer S, et al. Clinical practice guidelines for the perioperative nutrition, metabolic, and nonsurgical support of patients undergoing bariatric procedures, 2019 update. Surg Obes Relat Dis. 2020;16(2):175–247.`,
    `Parrott J, Frank L, Rabena R, et al. American Society for Metabolic and Bariatric Surgery Integrated Health Nutritional Guidelines for the Surgical Weight Loss Patient 2016 Update: Micronutrients. Surg Obes Relat Dis. 2017;13(5):727–741.`,
    `Thorell A, MacCormick AD, Awad S, et al. Guidelines for perioperative care in bariatric surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations. World J Surg. 2016;40(9):2065–2083.`,
    `Sjöström L, Narbro K, Sjöström CD, et al. Effects of bariatric surgery on mortality in Swedish obese subjects. N Engl J Med. 2007;357(8):741–752.`,
    `Schauer PR, Bhatt DL, Kirwan JP, et al. Bariatric surgery versus intensive medical therapy for diabetes: 5-year outcomes. N Engl J Med. 2017;376(7):641–651.`,
    `Peterli R, Wölnerhanssen BK, Peters T, et al. Effect of laparoscopic sleeve gastrectomy vs laparoscopic Roux-en-Y gastric bypass on weight loss in patients with morbid obesity: the SM-BOSS randomized clinical trial. JAMA. 2018;319(3):255–265.`,
    `Salminen P, Helmiö M, Ovaska J, et al. Effect of laparoscopic sleeve gastrectomy vs laparoscopic Roux-en-Y gastric bypass on weight loss at 5 years among patients with morbid obesity: the SLEEVEPASS randomized clinical trial. JAMA. 2018;319(3):241–254.`,
    `Inge TH, Courcoulas AP, Jenkins TM, et al. Weight loss and health status 3 years after bariatric surgery in adolescents. N Engl J Med. 2016;374(2):113–123.`,
    `Mingrone G, Panunzi S, De Gaetano A, et al. Metabolic surgery versus conventional medical therapy in patients with type 2 diabetes: 10-year follow-up of an open-label, single-centre, randomised controlled trial. Lancet. 2021;397(10271):293–304.`,
    `DeMaria EJ, Murr M, Byrne TK, et al. Validation of the obesity surgery mortality risk score in a multicenter study proves it stratifies mortality risk in patients undergoing gastric bypass for morbid obesity. Ann Surg. 2007;246(4):578–582.`,
    `National Institute for Health and Care Excellence. Obesity: identification, assessment and management. Clinical guideline CG189. London: NICE; 2014. Superseded by Overweight and obesity management, NICE guideline NG246; 2025.`,
    `World Health Organization. Obesity and overweight: fact sheet. Geneva: WHO; 2024.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old Nigerian woman weighs 104 kg and is 1.65 m tall (BMI about 38 kg/m²). She has hypertension and type 2 diabetes with HbA1c of 8.9% despite metformin and a sulphonylurea, and several supervised diets have failed. She asks whether she is eligible for surgery. Which statement is most accurate?`,
      options: [
        `She is ineligible because her BMI is below 40`,
        `She is eligible only after a further 12 months of medical therapy`,
        `She meets both the NIH 1991 and the ASMBS/IFSO 2022 criteria for surgery`,
        `She is eligible only for an intragastric balloon`,
        `She is eligible only if her diabetes is first treated with insulin`,
      ],
      correctAnswer: 2,
      explanation: `A BMI of 35–39.9 with serious obesity-related comorbidity meets the NIH 1991 criteria, and the 2022 ASMBS/IFSO statement recommends surgery for anyone with a BMI of 35 or more, and advises considering it from a BMI of 30 with metabolic disease. A BMI of 40 is required only for patients without comorbidity. There is no mandatory further year of medical therapy, and insulin is not a prerequisite. A balloon is a temporary, less effective option, not the only one available to her.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old man with BMI 44 kg/m² has severe erosive oesophagitis, a 4 cm hiatus hernia and type 2 diabetes of 10 years' duration on insulin. He wants bariatric surgery and is a non-smoker who takes no NSAIDs. Which operation is most appropriate?`,
      options: [
        `Roux-en-Y gastric bypass with hiatus hernia repair`,
        `Sleeve gastrectomy with hiatus hernia repair`,
        `Laparoscopic adjustable gastric band`,
        `Intragastric balloon for 6 months`,
        `Endoscopic sleeve gastroplasty`,
      ],
      correctAnswer: 0,
      explanation: `Severe reflux and a hiatus hernia favour Roux-en-Y gastric bypass, which diverts acid and bile away from the oesophagus and is the most effective antireflux bariatric operation. It also gives more durable diabetes remission in long-standing, insulin-treated disease. Sleeve gastrectomy frequently worsens reflux even with crural repair. A band can cause oesophageal dilatation and has poor long-term results. A balloon and endoscopic sleeve are less effective and do not treat reflux.`,
    },
    {
      id: 'q3',
      question: `On the second day after laparoscopic sleeve gastrectomy, a 32-year-old woman (BMI 46) is anxious, with pulse 128 per minute, temperature 37.9 °C and respiratory rate 24. Her abdomen is soft with mild left upper quadrant tenderness. Blood pressure is normal. What is the most likely diagnosis?`,
      options: [
        `Atelectasis`,
        `Postoperative anxiety and inadequate analgesia`,
        `Intraluminal staple-line bleeding`,
        `Early dumping syndrome`,
        `Staple-line leak near the angle of His`,
      ],
      correctAnswer: 4,
      explanation: `Sustained tachycardia above about 120, tachypnoea, low-grade fever and anxiety after a sleeve gastrectomy are classic for a staple-line leak, usually at the proximal staple line near the angle of His; abdominal signs are often absent. Atelectasis may cause fever but rarely this degree of tachycardia and should be a diagnosis of exclusion. Attributing tachycardia to anxiety or pain is a dangerous error. Bleeding would usually lower haemoglobin and cause melaena or haematemesis. Dumping is related to meals and is not seen this early.`,
    },
    {
      id: 'q4',
      question: `A woman who had laparoscopic Roux-en-Y gastric bypass 2 years ago and has lost 45 kg presents with 4 months of intermittent colicky left upper abdominal pain after meals, now with 6 hours of severe pain. She is not vomiting. CT shows clustered small bowel loops in the left upper quadrant and a swirled mesentery. What is the best management?`,
      options: [
        `Nasogastric decompression and observation for 48 hours`,
        `Urgent laparoscopy to reduce the hernia and close mesenteric defects`,
        `Upper gastrointestinal endoscopy`,
        `Proton pump inhibitor and outpatient review`,
        `Water-soluble contrast follow-through`,
      ],
      correctAnswer: 1,
      explanation: `Postprandial colicky pain after rapid weight loss following bypass, with a swirl sign, indicates an internal hernia, which can progress to strangulation of large lengths of bowel. Urgent laparoscopy with reduction, assessment of viability and closure of defects is required. Absent vomiting is typical when the biliopancreatic limb is involved. Conservative decompression is appropriate for adhesive obstruction, not internal hernia, and a nasogastric tube cannot decompress the remnant. Endoscopy, PPIs and contrast studies delay definitive treatment.`,
    },
    {
      id: 'q5',
      question: `Three weeks after gastric bypass, a 29-year-old woman has vomited repeatedly for 10 days. She is brought confused, with nystagmus and an unsteady gait. Capillary glucose is 3.4 mmol/L. What should be given first?`,
      options: [
        `50% dextrose 50 mL IV followed by thiamine orally`,
        `Oral multivitamin and urgent dietetic review`,
        `Vitamin B12 1,000 micrograms IM`,
        `Intravenous thiamine before or with dextrose-containing fluids`,
        `Intravenous normal saline only, pending a thiamine level`,
      ],
      correctAnswer: 3,
      explanation: `Persistent vomiting after bariatric surgery depletes thiamine within weeks, and confusion, nystagmus and ataxia indicate Wernicke encephalopathy. High-dose IV thiamine must be given immediately, before or with glucose, because a glucose load without thiamine can precipitate or worsen encephalopathy. Giving dextrose first with oral thiamine is the classic error. Oral multivitamins are inadequate. B12 deficiency takes years to develop. Waiting for a thiamine level risks permanent damage, Korsakoff syndrome or death.`,
    },
    {
      id: 'q6',
      question: `A 41-year-old man who had gastric bypass a year ago smokes 15 cigarettes a day and takes diclofenac for back pain. He presents with epigastric pain on eating and melaena. Endoscopy is most likely to show an ulcer where?`,
      options: [
        `On the jejunal side of the gastrojejunostomy`,
        `In the first part of the duodenum`,
        `On the lesser curve of the remnant stomach`,
        `At the jejunojejunostomy`,
        `In the distal oesophagus`,
      ],
      correctAnswer: 0,
      explanation: `A marginal ulcer forms on the jejunal side of the gastrojejunostomy, where acid from the pouch meets jejunal mucosa lacking duodenal protection; smoking and NSAIDs are the strongest risk factors. The duodenum and remnant stomach are excluded from the food stream and cannot be seen at standard endoscopy, and ulcers there are uncommon. Ulceration at the jejunojejunostomy is rare. Oesophagitis would not explain this classic presentation in a smoker taking NSAIDs.`,
    },
    {
      id: 'q7',
      question: `A 36-year-old woman had gastric bypass 18 months ago. She has episodes of sweating, tremor, confusion and once collapsed about 2 hours after meals containing rice and soft drinks. Fasting glucose is normal. What is the most likely mechanism?`,
      options: [
        `Rapid fluid shift into the small bowel from hyperosmolar food`,
        `Insulinoma unmasked by weight loss`,
        `Exaggerated incretin and insulin response causing reactive hypoglycaemia`,
        `Thiamine deficiency`,
        `Internal hernia with intermittent obstruction`,
      ],
      correctAnswer: 2,
      explanation: `Neuroglycopenic symptoms 1–3 hours after carbohydrate-rich meals, more than a year after bypass, with normal fasting glucose, describe late dumping or post-bariatric hypoglycaemia, caused by rapid glucose absorption and an exaggerated GLP-1 and insulin surge. Fluid shift explains early dumping within 30 minutes. Insulinoma typically causes fasting hypoglycaemia and should be excluded but is unlikely. Thiamine deficiency does not cause meal-related episodes. Internal hernia causes pain, not hypoglycaemia.`,
    },
    {
      id: 'q8',
      question: `Which hormonal change most specifically follows sleeve gastrectomy because of the tissue removed, and contributes to reduced hunger?`,
      options: [
        `Rise in leptin`,
        `Rise in gastrin`,
        `Fall in GLP-1`,
        `Fall in peptide YY`,
        `Fall in ghrelin`,
      ],
      correctAnswer: 4,
      explanation: `Ghrelin, the main orexigenic hormone, is produced mainly by cells in the gastric fundus, which sleeve gastrectomy removes; circulating ghrelin falls and hunger is reduced. Leptin falls rather than rises as fat mass decreases. GLP-1 and peptide YY rise after sleeve and bypass because nutrients reach the distal gut faster. Gastrin is produced in the antrum, which is largely preserved, and its change is not the main appetite mechanism.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old woman with regular heavy periods had gastric bypass 3 years ago and stopped her supplements a year ago. She reports fatigue and breathlessness. Haemoglobin is 8.6 g/dL with MCV 68 fL. What is the most likely cause?`,
      options: [
        `Vitamin B12 deficiency`,
        `Iron deficiency from bypass of the duodenum`,
        `Folate deficiency`,
        `Copper deficiency`,
        `Anaemia of chronic disease`,
      ],
      correctAnswer: 1,
      explanation: `Microcytic anaemia after bypass in a menstruating woman who has stopped supplements is most likely iron deficiency: the duodenum and proximal jejunum, the main sites of iron absorption, are bypassed and reduced gastric acid impairs conversion to the absorbable ferrous form. B12 and folate deficiency cause macrocytosis. Copper deficiency causes anaemia with neutropenia and neurological signs and is less common. Anaemia of chronic disease is usually normocytic and there is no chronic illness here.`,
    },
    {
      id: 'q10',
      question: `A 48-year-old man (BMI 52, hypertensive, with previous deep vein thrombosis) is assessed for bariatric surgery. Using the Obesity Surgery Mortality Risk Score, what is his risk class?`,
      options: [
        `Class A, score 1`,
        `Class A, score 2`,
        `Class B, score 3`,
        `Class C, score 5`,
        `Class B, score 4`,
      ],
      correctAnswer: 3,
      explanation: `The OS-MRS gives one point each for BMI of 50 or more, male sex, hypertension, age 45 or more and a risk factor for pulmonary embolism such as previous VTE. This man scores all five, placing him in class C (scores 4–5), the highest-risk group. A score of 4 is also class C, not class B, which covers scores of 2–3. Class A covers scores of 0–1. High-risk patients may be offered a simpler first-stage operation such as sleeve gastrectomy.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old woman had laparoscopic gastric bypass 8 months ago and has lost 38 kg. She now wishes to conceive. Which advice is most appropriate?`,
      options: [
        `Conceive now while weight loss is greatest, as fertility will fall later`,
        `Wait until about 12–18 months after surgery, use long-acting contraception meanwhile, and continue supplements with higher-dose folic acid`,
        `Stop all supplements before conception to avoid teratogenicity`,
        `Plan an oral glucose tolerance test at 24–28 weeks in the usual way`,
        `Pregnancy is contraindicated for 5 years after bypass`,
      ],
      correctAnswer: 1,
      explanation: `Pregnancy should be delayed for about 12–18 months after surgery, during the phase of rapid weight loss, to protect fetal growth and maternal nutrition. Long-acting reversible contraception is preferred because oral contraceptive absorption may be unreliable. Supplements continue with higher-dose folic acid; only retinol-form vitamin A is limited. The oral glucose tolerance test provokes dumping and hypoglycaemia after bypass and is replaced by glucose monitoring. There is no 5-year prohibition.`,
    },
    {
      id: 'q12',
      question: `During Roux-en-Y gastric bypass, which step most reduces the later risk of internal hernia?`,
      options: [
        `Using a longer Roux limb`,
        `Creating a larger gastric pouch`,
        `Placing the Roux limb retrocolic`,
        `Hand-sewing the gastrojejunostomy`,
        `Closing Petersen space and the jejunojejunostomy mesenteric defect with non-absorbable sutures`,
      ],
      correctAnswer: 4,
      explanation: `Internal hernia occurs through Petersen space, the jejunojejunostomy mesenteric defect and, for retrocolic limbs, the mesocolic defect. Closing these defects with non-absorbable sutures significantly reduces internal hernia, as shown in randomised trials. A retrocolic limb creates an additional defect and increases risk. Limb length and pouch size influence weight loss and ulceration rather than hernia. Anastomotic technique affects leak and stricture rates, not hernia formation.`,
    },
    {
      id: 'q13',
      question: `A 39-year-old man had biliopancreatic diversion with duodenal switch abroad 4 years ago and has had no follow-up. He has night blindness, bilateral leg oedema, hair loss and pale bulky offensive stools. Albumin is 22 g/L. What is the most likely explanation?`,
      options: [
        `Protein-calorie malnutrition with fat-soluble vitamin deficiency from malabsorption`,
        `Nephrotic syndrome`,
        `Congestive cardiac failure`,
        `Isolated zinc deficiency`,
        `Hypothyroidism`,
      ],
      correctAnswer: 0,
      explanation: `The duodenal switch leaves a short common channel where fat and protein meet bile and pancreatic enzymes, causing steatorrhoea, protein-calorie malnutrition (oedema, hypoalbuminaemia, hair loss) and fat-soluble vitamin deficiency, including vitamin A (night blindness). Nephrotic syndrome would cause proteinuria, not steatorrhoea or night blindness. Heart failure does not explain the stools or night blindness. Zinc deficiency causes hair loss but not this whole picture. Hypothyroidism does not cause steatorrhoea.`,
    },
    {
      id: 'q14',
      question: `Six weeks after gastric bypass, a 33-year-old woman reports progressive difficulty swallowing solids, then soft foods, with vomiting after each meal. She is otherwise well, with normal observations. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy`,
        `Revision of the gastrojejunostomy`,
        `Upper endoscopy with balloon dilatation of a likely anastomotic stricture`,
        `Total parenteral nutrition for 4 weeks`,
        `Reassurance that this is normal food intolerance`,
      ],
      correctAnswer: 2,
      explanation: `Progressive dysphagia and vomiting a few weeks after bypass in a well patient suggest a gastrojejunal anastomotic stricture. Endoscopy confirms it, excludes marginal ulcer and allows balloon dilatation, which usually succeeds within one to three sessions. Surgery is reserved for failure of endoscopic dilatation. Laparotomy is not indicated in a stable patient. Parenteral nutrition does not treat the cause. Dismissing the symptoms risks dehydration and thiamine deficiency.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old woman with a laparoscopic adjustable gastric band placed abroad 6 years ago presents with sudden inability to swallow even saliva, epigastric pain and vomiting for 12 hours. Plain film shows an abnormal band angle. What should be done first?`,
      options: [
        `Upper gastrointestinal contrast study before any intervention`,
        `Nasogastric tube and observation`,
        `Add saline through the port to stabilise the band`,
        `Aspirate fluid from the subcutaneous port to deflate the band`,
        `Proton pump inhibitor and analgesia`,
      ],
      correctAnswer: 3,
      explanation: `Acute total dysphagia with pain and an abnormal band position indicates band slippage with gastric prolapse, which threatens gastric ischaemia. The first action is to deflate the band by aspirating the port, which often relieves obstruction, followed by urgent surgery to reposition or remove the band. Adding saline would worsen the obstruction. A contrast study may confirm the diagnosis but should not delay deflation. A nasogastric tube and PPI do not address the cause.`,
    },
    {
      id: 'q16',
      question: `A 44-year-old woman needs long-term NSAIDs and low-dose prednisolone for rheumatoid arthritis. Her BMI is 41 and she has no reflux. Which bariatric operation best suits her?`,
      options: [
        `Roux-en-Y gastric bypass`,
        `One-anastomosis gastric bypass`,
        `Biliopancreatic diversion with duodenal switch`,
        `Laparoscopic adjustable gastric band`,
        `Sleeve gastrectomy`,
      ],
      correctAnswer: 4,
      explanation: `Patients who need long-term NSAIDs or steroids are at high risk of marginal ulcer after any operation with a gastrojejunal anastomosis, including RYGB and OAGB. Sleeve gastrectomy has no anastomosis, preserves endoscopic access and has reliable drug absorption, and her lack of reflux removes its main drawback. A duodenal switch adds nutritional risk for a patient already at risk of bone disease from steroids. A band has poor long-term results and high reoperation rates.`,
    },
    {
      id: 'q17',
      question: `Within 20 minutes of eating a sweet pastry and a soft drink, a woman who had a sleeve gastrectomy 4 months ago develops abdominal cramps, diarrhoea, palpitations, flushing and dizziness. Glucose is normal during the episode. What is the best initial management?`,
      options: [
        `Small frequent meals, avoiding simple sugars and separating fluids from solids`,
        `Subcutaneous octreotide before each meal`,
        `Diazoxide orally`,
        `Conversion to gastric bypass`,
        `Glucose tablets at the onset of symptoms`,
      ],
      correctAnswer: 0,
      explanation: `Symptoms within 30 minutes of a sugary meal with normal glucose describe early dumping, which also occurs after sleeve gastrectomy because emptying is accelerated. First-line treatment is dietary: small frequent meals, avoiding simple sugars, taking fluids separately from solids and adding fibre. Octreotide is reserved for refractory cases. Diazoxide treats hypoglycaemia in late dumping. Converting a sleeve to a bypass would worsen dumping. Glucose tablets add to the osmotic load and worsen symptoms.`,
    },
    {
      id: 'q18',
      question: `On the first evening after sleeve gastrectomy in a patient weighing 150 kg, which thromboprophylaxis regimen is most appropriate?`,
      options: [
        `Mechanical prophylaxis alone`,
        `Routine inferior vena cava filter`,
        `Enoxaparin 20 mg subcutaneously once daily`,
        `Intermittent pneumatic compression, early mobilisation and enoxaparin 40 mg subcutaneously twice daily`,
        `Warfarin to an INR of 2–3 started on the day of surgery`,
      ],
      correctAnswer: 3,
      explanation: `Pulmonary embolism is a leading cause of death after bariatric surgery. Combined mechanical and pharmacological prophylaxis with early mobilisation is standard, and doses must be increased for class III obesity; enoxaparin 40 mg twice daily is a widely used regimen, although protocols differ. Mechanical prophylaxis alone is insufficient. A low daily dose is underdosing at this weight. Routine IVC filters are not recommended. Warfarin is slow to act and inappropriate immediately after surgery.`,
    },
    {
      id: 'q19',
      question: `A 37-year-old woman had sleeve gastrectomy 3 years ago and lost 35 kg, but now has severe daily heartburn and regurgitation despite twice-daily PPI. Endoscopy shows grade C oesophagitis and no stenosis. What is the most appropriate definitive treatment?`,
      options: [
        `Re-sleeve gastrectomy`,
        `Conversion to Roux-en-Y gastric bypass`,
        `Placement of a gastric band over the sleeve`,
        `Nissen fundoplication`,
        `Intragastric balloon`,
      ],
      correctAnswer: 1,
      explanation: `Intractable reflux is the commonest reason for revising a sleeve, and conversion to Roux-en-Y gastric bypass (with repair of any hiatus hernia) is the most effective treatment, diverting acid and bile and lowering pouch pressure. A Nissen fundoplication is not possible because the fundus has been removed. Re-sleeving increases intragastric pressure and worsens reflux. Banding over a sleeve adds obstruction and erosion risk. A balloon cannot be placed safely in a sleeve and does not treat reflux.`,
    },
    {
      id: 'q20',
      question: `Which patient factor most strongly predicts remission of type 2 diabetes after metabolic surgery?`,
      options: [
        `Older age at surgery`,
        `Long duration of diabetes`,
        `Short duration of diabetes without insulin treatment`,
        `High preoperative HbA1c on insulin`,
        `Male sex`,
      ],
      correctAnswer: 2,
      explanation: `Remission is most likely with shorter diabetes duration, no insulin requirement, lower HbA1c and preserved beta-cell function, reflected in scores such as DiaRem. Long duration, insulin use and high HbA1c indicate beta-cell exhaustion and predict lower remission, although glycaemic control usually still improves. Older age is associated with less remission. Sex is not a major predictor. This supports offering metabolic surgery earlier in the course of diabetes rather than as a last resort.`,
    },
    {
      id: 'q21',
      question: `A 40-year-old patient presents 6 days after gastric bypass with tachycardia, abdominal distension and hiccups. CT shows a hugely distended remnant stomach and a normal-calibre gastric pouch. What is the most appropriate immediate management?`,
      options: [
        `Urgent decompression of the remnant stomach by percutaneous gastrostomy or surgery`,
        `Insertion of a nasogastric tube`,
        `Upper endoscopy to decompress the remnant`,
        `Observation with intravenous fluids`,
        `Oral water-soluble contrast to stimulate emptying`,
      ],
      correctAnswer: 0,
      explanation: `Acute distension of the excluded remnant stomach, usually from obstruction of the biliopancreatic limb or jejunojejunostomy, risks perforation of the remnant or the duodenal stump. It cannot be reached by a nasogastric tube or standard endoscopy because the remnant is disconnected from the pouch. Urgent percutaneous gastrostomy or surgical decompression, with correction of the underlying obstruction, is required. Observation and oral contrast are unsafe because the contrast enters only the pouch and Roux limb.`,
    },
    {
      id: 'q22',
      question: `A woman who had gastric bypass 5 years ago presents with progressive numbness of the feet, unsteady gait and a positive Romberg test. Haemoglobin is 9.5 g/dL with MCV 112 fL. What is the most appropriate treatment?`,
      options: [
        `Oral folic acid alone`,
        `Intravenous iron`,
        `Intramuscular vitamin B12 replacement`,
        `Oral zinc supplementation`,
        `Intravenous thiamine only`,
      ],
      correctAnswer: 2,
      explanation: `Macrocytic anaemia with dorsal column signs (sensory ataxia, positive Romberg) years after bypass indicates vitamin B12 deficiency and subacute combined degeneration of the cord, due to reduced intrinsic factor and acid and bypass of the stomach. Parenteral B12 is the treatment. Folic acid alone may correct the blood count while the neurological damage progresses. Iron does not cause macrocytosis. Zinc excess causes copper deficiency, which mimics this syndrome. Thiamine deficiency causes a different neuropathy.`,
    },
    {
      id: 'q23',
      question: `A surgeon starting a bariatric programme in a Nigerian teaching hospital has a small team, limited high-dependency beds and patients who pay out of pocket and live far away. Which strategy is most appropriate for the first cases?`,
      options: [
        `Offer duodenal switch to all patients because it gives the greatest weight loss`,
        `Offer gastric banding because it is reversible`,
        `Operate on super-obese, high-risk patients first to show the value of surgery`,
        `Avoid preoperative endoscopy to reduce cost`,
        `Select lower-risk patients for sleeve gastrectomy within a multidisciplinary team, with prospective audit and planned follow-up`,
      ],
      correctAnswer: 4,
      explanation: `A new service in a resource-limited setting should start with carefully selected lower-risk patients (guided by scores such as OS-MRS), the technically simpler sleeve gastrectomy with lower nutritional risk, a multidisciplinary team and prospective audit with planned follow-up. Duodenal switch needs reliable lifelong follow-up and supplements. Bands need frequent adjustments and have high reoperation rates. High-risk patients should be operated on after the team gains experience. Endoscopy is valuable where H. pylori and upper GI pathology are common.`,
    },
    {
      id: 'q24',
      question: `A woman who had gastric bypass 2 years ago is 30 weeks pregnant and presents with severe periumbilical pain and vomiting. The obstetric team suspects preterm labour, but the fetal heart rate and cervix are normal. What should happen next?`,
      options: [
        `Tocolysis and observation on the labour ward`,
        `Discharge with antiemetics`,
        `Oral glucose tolerance test`,
        `Urgent surgical review with imaging and low threshold for laparoscopy for internal hernia`,
        `Delay any assessment until after delivery`,
      ],
      correctAnswer: 3,
      explanation: `Pregnancy raises intra-abdominal pressure and displaces bowel, increasing the risk of internal hernia after gastric bypass. Severe abdominal pain must be treated as a possible internal hernia, with urgent surgical review, MRI or CT as appropriate and early laparoscopy, because delay can cause bowel infarction and maternal and fetal death. Tocolysis and observation miss the diagnosis. Discharge is unsafe. An oral glucose tolerance test is contraindicated after bypass and irrelevant. Surgery should not be delayed until delivery.`,
    },
    {
      id: 'q25',
      question: `Eighteen months after sleeve gastrectomy, a 30-year-old woman is planning her calcium supplements. She also takes a PPI. Which calcium preparation and regimen is best?`,
      options: [
        `Calcium carbonate 500 mg once daily on an empty stomach taken with iron`,
        `Calcium citrate 1,200–1,500 mg daily in divided doses with vitamin D, taken apart from iron`,
        `No calcium supplement if she drinks milk occasionally`,
        `Calcium gluconate intravenously every month`,
        `Calcium carbonate 3,000 mg once daily with iron`,
      ],
      correctAnswer: 1,
      explanation: `After sleeve gastrectomy and bypass, guidelines recommend about 1,200–1,500 mg of calcium daily in divided doses with vitamin D. Calcium citrate is preferred because its absorption does not depend on gastric acid, which is reduced by the surgery and her PPI. Calcium and iron should be taken at least 2 hours apart because calcium inhibits iron absorption. Carbonate on an empty stomach is poorly absorbed, and 500 mg is too little. Occasional milk is insufficient. Monthly IV calcium is not used.`,
    },
  ],
};

export default article;
