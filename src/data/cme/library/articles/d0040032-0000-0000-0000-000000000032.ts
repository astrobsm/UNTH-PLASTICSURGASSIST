import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Bariatric and Metabolic Surgery: Indications, Procedures, Outcomes and Complications`,

  overview: `Obesity is now one of the commonest chronic diseases a surgeon will meet, and in Nigeria it is no longer a disease of the wealthy few. Every surgical trainee at a teaching hospital such as UNTH already operates on patients with obesity: the woman with a body mass index (BMI) of 45 kg/m² who needs a cholecystectomy, the man with obstructive sleep apnoea who desaturates on induction, the patient with diabetes whose wound will not heal. Bariatric surgery (from the Greek baros, weight) is the group of operations designed to treat obesity itself, and metabolic surgery is the same group of operations used with the explicit aim of treating type 2 diabetes and the other metabolic consequences of excess adiposity.

For most of the twentieth century these operations were seen as drastic, risky and cosmetic. That view is now obsolete. Long-term cohort studies and randomised trials have shown that metabolic and bariatric surgery produces greater and more durable weight loss than any lifestyle or drug treatment, induces remission of type 2 diabetes in a substantial proportion of patients, improves hypertension, dyslipidaemia, obstructive sleep apnoea, fatty liver disease and quality of life, and reduces long-term mortality. Laparoscopic techniques have brought the 30-day mortality of a primary sleeve gastrectomy or gastric bypass in experienced centres down to roughly that of a laparoscopic cholecystectomy. At the same time, these operations permanently change gastrointestinal anatomy and physiology, and they create a distinctive set of early surgical emergencies and lifelong nutritional and metabolic problems that every doctor, not only the bariatric surgeon, must recognise.

This lecture is structured for final-year students and for residents preparing for the fellowship examinations. It begins with definitions, epidemiology and the physiology of energy balance, then covers the measurement and classification of obesity, the evidence that surgery works, indications and contraindications, and preoperative assessment. The core of the lecture describes the operations themselves (sleeve gastrectomy, Roux-en-Y gastric bypass, one-anastomosis gastric bypass, biliopancreatic diversion with duodenal switch and its modern variants, adjustable gastric banding and the endoscopic options) and the mechanisms by which they work. Perioperative care, early and late complications, outcomes and revisional surgery, lifelong follow-up and supplementation, special groups and the realities of practice in a resource-limited setting complete the picture. Throughout, the emphasis is on the judgement that examiners test: who should be offered surgery, which operation suits which patient, and how to recognise a bariatric patient who is quietly dying of a leak or an internal hernia.`,

  learningObjectives: [
    `Define obesity, classify it using BMI and waist circumference, and explain the limitations of BMI and the concept of clinical obesity.`,
    `Summarise the global and Nigerian epidemiology of obesity and the physiological and pathophysiological basis of weight regulation.`,
    `State the current indications and contraindications for metabolic and bariatric surgery in adults and adolescents, including the 2022 ASMBS/IFSO criteria.`,
    `Plan the multidisciplinary preoperative assessment and preparation of a patient for bariatric surgery, including airway, sleep apnoea, venous thromboembolism and psychological evaluation.`,
    `Describe the anatomy, technique, mechanisms of action, advantages and disadvantages of sleeve gastrectomy, Roux-en-Y gastric bypass, one-anastomosis gastric bypass, duodenal switch and gastric banding.`,
    `Recognise and manage the early complications of bariatric surgery, particularly anastomotic or staple-line leak, haemorrhage, obstruction and venous thromboembolism.`,
    `Recognise and manage late complications, including internal hernia, marginal ulcer, stricture, dumping syndrome, post-bypass hypoglycaemia, gastro-oesophageal reflux after sleeve gastrectomy, gallstones and micronutrient deficiencies.`,
    `Prescribe lifelong nutritional supplementation and follow-up, and advise on pregnancy, adolescents, older patients and practice in resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Precise language matters in bariatric surgery because outcomes are reported in several different ways, and examiners expect candidates to use the terms correctly.`,
      subsections: [
        {
          title: `Obesity and related terms`,
          content: `**Obesity** is a chronic, relapsing, multifactorial disease characterised by excess or abnormally distributed body fat that impairs health. In clinical practice it is identified by the **body mass index**, calculated as weight in kilograms divided by the square of height in metres (kg/m²). The World Health Organization defines overweight in adults as a BMI of 25.0–29.9 kg/m² and obesity as a BMI of 30 kg/m² or more.

The older terms **morbid obesity** (BMI of 40 kg/m² or more, or 35 kg/m² or more with comorbidity) and **super obesity** (BMI of 50 kg/m² or more) are still found in textbooks and in the surgical literature. Many clinicians now prefer the neutral terms class III obesity or severe obesity, and "people with obesity" rather than "obese people", because stigma is itself a barrier to care.

**Central (visceral or abdominal) obesity** describes fat stored within the abdomen and around the viscera. It is more closely linked to insulin resistance, type 2 diabetes, dyslipidaemia and cardiovascular disease than fat stored subcutaneously in the hips and thighs, which is why waist circumference adds information that BMI alone cannot give.

In 2025 a Lancet Diabetes and Endocrinology commission proposed distinguishing **preclinical obesity** (excess adiposity with preserved organ function) from **clinical obesity** (excess adiposity that is itself causing organ dysfunction or limitation of daily activities). This framework is not yet universally adopted, but it reflects a shift towards treating obesity according to its consequences rather than the number on the scale.`,
        },
        {
          title: `Bariatric versus metabolic surgery`,
          content: `**Bariatric surgery** refers to operations performed primarily to achieve weight loss. **Metabolic surgery** refers to the same operations when the main therapeutic target is type 2 diabetes or another metabolic disease. The distinction emphasises that the benefits of these procedures on glucose metabolism begin within days, long before significant weight is lost, and are partly independent of weight loss. The international societies now use the combined term **metabolic and bariatric surgery (MBS)**.`,
        },
        {
          title: `How weight loss is reported`,
          content: `Three measures appear repeatedly in papers and examinations:

| Measure | Formula | Comment |
| --- | --- | --- |
| Percentage total weight loss (%TWL) | (initial weight minus current weight) ÷ initial weight × 100 | Preferred today; least affected by starting BMI |
| Percentage excess weight loss (%EWL) | weight lost ÷ (initial weight minus ideal weight) × 100 | Traditional; ideal weight usually taken as that at BMI 25 kg/m² |
| Percentage excess BMI loss (%EBMIL) | (initial BMI minus current BMI) ÷ (initial BMI minus 25) × 100 | Similar to %EWL |

A **successful** bariatric operation has traditionally been defined as more than 50% EWL maintained over time. %EWL flatters patients with a lower starting BMI and penalises the super obese, which is why %TWL (with 20–30% regarded as a good result) is increasingly preferred.

**Diabetes remission** is now defined (American Diabetes Association consensus, 2021) as an HbA1c below 6.5% (48 mmol/mol) for at least three months without glucose-lowering medication. Older papers used stricter or looser definitions, so remission rates are not directly comparable between studies.`,
        },
      ],
    },
    {
      title: `Epidemiology: Global and Nigerian Perspectives`,
      content: `Obesity has become a global pandemic over the past four decades. The NCD Risk Factor Collaboration, pooling measured height and weight data from countries across the world, estimated that more than one billion people were living with obesity in 2022, including roughly 880 million adults, and that the prevalence of adult obesity had more than doubled since 1990, with the rise steepest in low- and middle-income countries, where obesity now coexists with undernutrition in the same communities and sometimes in the same households: the so-called double burden of malnutrition.`,
      subsections: [
        {
          title: `Obesity in Nigeria and West Africa`,
          content: `Reliable national prevalence data for Nigeria are limited, and published figures come mainly from regional community surveys and hospital populations. A systematic review of Nigerian studies (Chukwuonye and colleagues, 2013) reported that overweight affected roughly one in five to one in three adults and obesity roughly one in twelve to one in five adults, with wide variation between studies. Consistent patterns emerge:

- Prevalence is higher in **urban** than in rural populations, reflecting sedentary work, motorised transport and the availability of energy-dense processed food.
- Prevalence is higher in **women**, particularly after childbirth and in middle age.
- Rates rise with **income and education** in Nigeria, in contrast to high-income countries, where obesity is now more common among the poor.
- Cultural perceptions that a larger body signifies prosperity, health or marital contentment remain common and can delay presentation.
- Childhood and adolescent obesity appears to be increasing in Nigerian cities, and several school surveys have found higher rates among children attending private (fee-paying) schools.

Hypertension, its complications such as stroke, and type 2 diabetes feature prominently among adult medical admissions in Nigerian hospital series, and all are strongly linked to central obesity.`,
        },
        {
          title: `The use of bariatric surgery`,
          content: `Worldwide, several hundred thousand bariatric operations are reported each year to the International Federation for the Surgery of Obesity and Metabolic Disorders (IFSO) registry, and the true number is higher. **Sleeve gastrectomy** has been the most frequently performed primary operation globally for roughly the past decade, followed by Roux-en-Y gastric bypass and one-anastomosis gastric bypass. Adjustable gastric banding, which was dominant in the early 2000s, has declined sharply because of poor long-term results.

Even in high-income countries, only around 1% of eligible patients undergo surgery. In sub-Saharan Africa the gap is far wider. In Nigeria, bariatric surgery is available in only a small number of centres, mostly in the private sector, and published Nigerian series are small; some patients travel abroad for surgery and return to local hospitals with complications. Every Nigerian surgeon should therefore expect to see, at some point, a post-bariatric patient with a surgical emergency, even if they never perform a bariatric operation.`,
        },
      ],
    },
    {
      title: `Physiology of Energy Balance and Pathophysiology`,
      content: `Body weight is regulated, not simply the arithmetic result of calories eaten minus calories burned. Understanding this regulation explains why diets usually fail in the long term and why bariatric operations, which alter gut hormone signalling, succeed.`,
      subsections: [
        {
          title: `Central regulation of appetite`,
          content: `The **arcuate nucleus of the hypothalamus** integrates signals about energy stores and recent food intake. Two populations of neurones act in opposition:

- **Orexigenic** (appetite-stimulating) neurones express neuropeptide Y and agouti-related peptide.
- **Anorexigenic** (appetite-suppressing) neurones express pro-opiomelanocortin, which is cleaved to alpha-melanocyte-stimulating hormone acting on melanocortin-4 receptors.

Peripheral signals feed into this system:

| Signal | Source | Main action |
| --- | --- | --- |
| Leptin | Adipocytes | Long-term signal of fat stores; suppresses appetite; resistance develops in obesity |
| Insulin | Pancreatic beta cells | Adiposity signal; suppresses appetite centrally |
| Ghrelin | Gastric fundus (oxyntic mucosa) | Only major orexigenic gut hormone; rises before meals |
| GLP-1 | L cells of distal ileum and colon | Incretin; slows gastric emptying; promotes satiety |
| Peptide YY | L cells of distal ileum and colon | Satiety; slows gut transit |
| Cholecystokinin | I cells of duodenum | Short-term satiety; gallbladder contraction |

When a person diets, leptin falls, ghrelin rises, satiety hormones fall and resting energy expenditure declines more than expected for the weight lost. This **metabolic adaptation** drives weight regain and persists for years. Bariatric operations shift these signals in the opposite direction: removal of the fundus lowers ghrelin, and rapid delivery of nutrients to the distal small bowel increases GLP-1 and peptide YY.`,
        },
        {
          title: `Causes of obesity`,
          content: `Most obesity is **polygenic and environmental**: many genes of small effect interacting with an obesogenic environment of cheap energy-dense food, sugar-sweetened drinks, physical inactivity, short sleep and stress. Twin studies suggest that the heritability of BMI is between 40% and 70%.

Secondary and monogenic causes are uncommon but must be considered, particularly in children and in patients with atypical features:

- **Endocrine**: hypothyroidism, Cushing syndrome, growth hormone deficiency, hypothalamic damage (tumour, surgery or irradiation), polycystic ovary syndrome.
- **Drugs**: corticosteroids, insulin and sulphonylureas, some antipsychotics (olanzapine, clozapine), sodium valproate, some antidepressants, progestogen injectable contraceptives.
- **Monogenic**: melanocortin-4 receptor mutations (the commonest), leptin and leptin receptor deficiency, POMC deficiency.
- **Syndromic**: Prader–Willi syndrome, Bardet–Biedl syndrome.

Severe early-onset obesity, hyperphagia, developmental delay or dysmorphic features should prompt endocrine and genetic referral before surgery is considered.`,
        },
        {
          title: `How excess fat causes disease`,
          content: `Adipose tissue is an endocrine organ. In obesity, enlarged adipocytes become hypoxic and inflamed, recruit macrophages and secrete pro-inflammatory cytokines (tumour necrosis factor alpha, interleukin 6) while secreting less adiponectin. Free fatty acids flood the portal circulation and are deposited ectopically in liver, muscle and pancreas. The result is **insulin resistance**, the central lesion linking obesity to type 2 diabetes, dyslipidaemia, hypertension, non-alcoholic fatty liver disease (now termed metabolic dysfunction-associated steatotic liver disease, MASLD), polycystic ovary syndrome and atherosclerosis.

Mechanical effects of mass add further disease: obstructive sleep apnoea, obesity hypoventilation syndrome, osteoarthritis of weight-bearing joints, gastro-oesophageal reflux, stress urinary incontinence, venous stasis and lymphoedema, idiopathic intracranial hypertension and intertrigo. Obesity is also associated with at least 13 cancers, including endometrial, oesophageal adenocarcinoma, colorectal, postmenopausal breast, renal, liver and pancreatic cancer, and with depression and social stigma.`,
        },
      ],
    },
    {
      title: `Measuring and Classifying Obesity`,
      content: `The WHO BMI classification remains the basis of surgical eligibility criteria worldwide.

| Class | BMI (kg/m²) | Older surgical term | Risk of comorbidity |
| --- | --- | --- | --- |
| Normal weight | 18.5–24.9 | None | Average |
| Overweight (pre-obese) | 25.0–29.9 | None | Increased |
| Obesity class I | 30.0–34.9 | None | Moderate |
| Obesity class II | 35.0–39.9 | Severe obesity | Severe |
| Obesity class III | 40.0 or more | Morbid obesity | Very severe |
| Super obesity | 50.0 or more | Super obesity | Very severe; higher operative risk |
| Super-super obesity | 60.0 or more | Super-super obesity | Highest operative risk |`,
      subsections: [
        {
          title: `Limitations of BMI`,
          content: `BMI is cheap and reproducible but does not distinguish fat from muscle or describe where fat is stored. A muscular athlete may have a BMI above 30 kg/m² with little fat, whereas an older person with sarcopenia may have a normal BMI with harmful visceral adiposity. Body fat at a given BMI also varies with ethnicity: people of South Asian and East Asian origin develop diabetes at lower BMI, which is why lower thresholds (overweight from 23 kg/m² and obesity from 27.5 kg/m²) are used for them. There are no validated African-specific BMI cut-offs; the standard WHO thresholds are applied to Nigerian patients.`,
        },
        {
          title: `Waist circumference and other measures`,
          content: `**Waist circumference** is measured midway between the lowest rib and the iliac crest at the end of normal expiration. The International Diabetes Federation recommends using European cut-offs for sub-Saharan African populations until African data are available: central obesity is present when waist circumference is 94 cm or more in men or 80 cm or more in women. A waist-to-height ratio above 0.5 is a simple additional marker of cardiometabolic risk.

Other methods, such as bioelectrical impedance analysis, dual-energy X-ray absorptiometry and CT or MRI estimation of visceral fat, are used mainly in research and specialist clinics.`,
        },
        {
          title: `Edmonton Obesity Staging System`,
          content: `The **Edmonton Obesity Staging System (EOSS)** grades the health impact of obesity rather than its size and predicts mortality better than BMI alone.

| EOSS stage | Description |
| --- | --- |
| 0 | No obesity-related risk factors, symptoms or functional limitation |
| 1 | Subclinical risk factors (borderline hypertension, impaired fasting glucose), mild symptoms |
| 2 | Established obesity-related chronic disease (type 2 diabetes, hypertension, sleep apnoea, osteoarthritis) with moderate limitation |
| 3 | End-organ damage (myocardial infarction, heart failure, diabetic complications, severe osteoarthritis) |
| 4 | Severe, potentially end-stage disability from obesity-related disease |

EOSS is useful for prioritising patients with established obesity-related disease (stages 2 and 3), who have the most to gain; in stage 4 disease the operative risk may outweigh the likely benefit, and the decision becomes an individual one.`,
        },
      ],
    },
    {
      title: `The Evidence that Surgery Works`,
      content: `Bariatric surgery is one of the most thoroughly studied interventions in surgery. A candidate should be able to quote a handful of landmark studies accurately rather than many vaguely.`,
      subsections: [
        {
          title: `Landmark studies`,
          content: `| Study | Design | Key finding |
| --- | --- | --- |
| Swedish Obese Subjects (SOS), Sjöström 2007 | Prospective matched cohort, about 2,000 surgical and 2,000 control patients | Sustained weight loss over 10–20 years; adjusted overall mortality reduced by about 29%; fewer cardiovascular events and cancers |
| STAMPEDE, Schauer 2012 and 2017 | RCT of RYGB or sleeve versus intensive medical therapy in type 2 diabetes | At five years, HbA1c of 6% or less in 29% after RYGB, 23% after sleeve and 5% with medical therapy |
| Mingrone 2012 and 2021 | RCT of RYGB or BPD versus medical therapy | Higher and more durable diabetes remission after surgery, greatest after BPD |
| SM-BOSS and SLEEVEPASS, 2018 | RCTs of sleeve versus RYGB | Similar weight loss and quality of life at five years, slightly greater after RYGB; more reflux after sleeve |
| Teen-LABS, Inge 2016 and 2019 | Prospective adolescent cohort | Durable weight loss and diabetes remission in adolescents, at least as good as in adults |

Meta-analyses of matched cohort studies show that metabolic surgery in patients with type 2 diabetes is associated with fewer microvascular and macrovascular complications and longer life expectancy than usual care.`,
        },
        {
          title: `The treatment ladder before surgery`,
          content: `Surgery sits at the top of a stepped approach, and candidates are expected to describe the lower rungs.

1. **Lifestyle and behavioural treatment** for everyone: a sustained energy deficit (often about 500–600 kcal per day below requirements), reduced sugar-sweetened drinks and refined carbohydrate, at least 150 minutes of moderate activity each week, sleep and stress management, and structured behavioural support. A 5–10% loss of weight already improves blood pressure, glycaemia and sleep apnoea, but most patients regain much of it within a few years.
2. **Pharmacotherapy** as an adjunct for adults with BMI of 30 kg/m² or more, or 27 kg/m² or more with comorbidity (thresholds vary by drug and licence).
3. **Endoscopic therapy** for selected patients.
4. **Metabolic and bariatric surgery** for those who meet the criteria in the next section.

| Drug | Mechanism | Typical mean weight loss | Notes |
| --- | --- | --- | --- |
| Orlistat | Gastric and pancreatic lipase inhibitor | About 3% beyond placebo | Steatorrhoea, faecal urgency; widely available and relatively cheap |
| Liraglutide 3 mg daily | GLP-1 receptor agonist | About 8% (SCALE) | Daily subcutaneous injection |
| Semaglutide 2.4 mg weekly | GLP-1 receptor agonist | About 15% (STEP 1) | Nausea, vomiting; gallstones; reduced cardiovascular events in the SELECT trial |
| Tirzepatide up to 15 mg weekly | Dual GIP and GLP-1 receptor agonist | About 20% (SURMOUNT-1) | Similar adverse effects; currently the most effective drug |
| Phentermine with topiramate; naltrexone with bupropion | Central appetite suppression | About 5–10% | Licensed in some countries only; cardiovascular, psychiatric and teratogenic cautions |

Availability and licensing differ between countries, and in Nigeria the newer injectable drugs are expensive and supply is irregular.`,
        },
        {
          title: `Surgery in the era of GLP-1 drugs`,
          content: `The incretin-based drugs have changed the landscape. Weekly subcutaneous semaglutide 2.4 mg produced a mean weight loss of about 15% at 68 weeks in the STEP 1 trial, and tirzepatide (a dual GIP and GLP-1 receptor agonist) produced about 20% at the highest dose in the SURMOUNT-1 trial. These drugs are major advances, but:

- Weight is regained after the drugs are stopped, so treatment is effectively lifelong.
- They are expensive and supply is limited, which is a decisive barrier in Nigeria.
- Gastrointestinal adverse effects lead some patients to stop.
- Long-term data on hard outcomes in severe obesity are still accumulating.

Surgery still produces greater average weight loss (25–35% TWL after RYGB or sleeve) from a single intervention. In practice, drugs and surgery are complementary: drugs may be used to reduce operative risk before surgery, to treat weight regain afterwards, or as primary treatment for patients who decline or are unfit for surgery. Importantly, GLP-1 receptor agonists delay gastric emptying and increase the risk of regurgitation at induction of anaesthesia; anaesthetic guidance on whether and when to withhold them before elective surgery has varied and continues to evolve.`,
        },
      ],
    },
    {
      title: `Indications and Contraindications`,
      content: `Patient selection is the single most important determinant of a good outcome, and the indications have broadened considerably since the first consensus statement.`,
      subsections: [
        {
          title: `The evolution of indications`,
          content: `The **1991 US National Institutes of Health (NIH) consensus** recommended surgery for adults with a BMI of 40 kg/m² or more, or 35 kg/m² or more with serious obesity-related comorbidity, who had failed supervised non-surgical attempts at weight loss. These criteria dominated practice for three decades and are still quoted in many examinations and textbooks.

In 2022 the American Society for Metabolic and Bariatric Surgery (ASMBS) and IFSO published updated indications, reflecting thirty years of safety and efficacy data:

| Situation | 2022 ASMBS/IFSO recommendation |
| --- | --- |
| BMI 35 kg/m² or more | Surgery recommended, regardless of the presence or severity of comorbidity |
| BMI 30–34.9 kg/m² with metabolic disease (for example, type 2 diabetes) | Surgery should be considered |
| BMI 30–34.9 kg/m² without substantial or durable response to non-surgical treatment | Surgery should be considered |
| Asian populations | Thresholds lowered; surgery should be offered from BMI 27.5 kg/m² |
| Adolescents | Considered at BMI above 120% of the 95th percentile with major comorbidity, or above 140% of the 95th percentile |
| Older patients | No upper age limit; decided on frailty and comorbidity rather than age |

Diabetes-specific guidance (the 2016 Diabetes Surgery Summit statement, endorsed by many diabetes organisations, and the American Diabetes Association Standards of Care) goes further for type 2 diabetes, supporting metabolic surgery at BMI of 35 kg/m² or more and considering it from 30 kg/m² when glycaemia is inadequately controlled despite optimal medical treatment. Other guidelines, such as those of the UK National Institute for Health and Care Excellence (NICE), use similar but not identical thresholds and give priority to people with recent-onset type 2 diabetes. Candidates should know both the 1991 NIH criteria and the 2022 update and state which they are quoting.

The 2022 statement also noted that there is no evidence to support insurer-mandated periods of supervised preoperative dieting, which delay treatment without improving results; a fixed period of documented dieting is therefore no longer regarded as a prerequisite.`,
        },
        {
          title: `Contraindications`,
          content: `Absolute and relative contraindications are listed below. Many are reversible and should prompt treatment and reassessment rather than permanent refusal.

| Category | Examples |
| --- | --- |
| Anaesthetic or medical | Prohibitive cardiorespiratory risk (severe heart failure, unstable coronary disease, severe pulmonary hypertension), decompensated cirrhosis with portal hypertension, active malignancy with poor prognosis |
| Psychiatric | Untreated or unstable major depression or psychosis, active suicidal ideation, uncontrolled bulimia nervosa, severe untreated binge-eating disorder |
| Substance use | Active alcohol or drug misuse (alcohol absorption and risk of alcohol use disorder both increase after RYGB) |
| Understanding and adherence | Inability to understand the operation, its risks and the need for lifelong follow-up and supplementation |
| Reversible causes | Untreated endocrine causes of obesity (Cushing syndrome, hypothyroidism) |
| Other | Current pregnancy or planned pregnancy within 12–18 months; Prader–Willi syndrome (poor outcomes, specialist decision) |

Smoking should be stopped at least six weeks before surgery because it increases the risks of marginal ulcer, leak and thromboembolism. Inflammatory bowel disease, extensive previous abdominal surgery and portal hypertension are relative contraindications to bypass procedures and may influence the choice of operation.`,
        },
      ],
    },
    {
      title: `Preoperative Assessment and Preparation`,
      content: `Bariatric surgery should be delivered by a **multidisciplinary team (MDT)**: bariatric surgeon, anaesthetist with experience of the obese airway, physician or endocrinologist, dietitian, psychologist or psychiatrist, specialist nurse and, where available, physiotherapist. The assessment has three aims: to confirm that surgery is indicated, to identify and optimise risk, and to prepare the patient for the lifelong changes that follow.`,
      subsections: [
        {
          title: `History and examination`,
          content: `The history should cover:

- **Weight history**: age of onset, maximum weight, previous diets, drugs and their results, and any previous bariatric procedure.
- **Eating behaviour**: binge eating, night eating, grazing, intake of sweets and sugar-sweetened drinks (sweet-eaters may do less well after sleeve), alcohol.
- **Comorbidity**: diabetes (duration, treatment, insulin use, complications), hypertension, sleep apnoea symptoms (snoring, witnessed apnoeas, daytime somnolence), reflux and dysphagia, joint disease, menstrual and fertility history, venous thromboembolism.
- **Drugs**: anticoagulants, antiplatelets, NSAIDs (which must be avoided long term after RYGB), psychiatric drugs, oral contraceptives (whose absorption may be unreliable after bypass).
- **Social circumstances**: family support, ability to pay for supplements and attend follow-up, distance from the centre.

Examination includes height, weight, BMI, waist circumference, blood pressure with an appropriately sized cuff, airway assessment (neck circumference, Mallampati score, mouth opening), cardiorespiratory examination, signs of endocrine disease (striae, proximal myopathy, goitre), venous disease and skin condition, and the abdomen for previous scars and hernias.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Purpose and interpretation |
| --- | --- |
| Full blood count, ferritin, folate, vitamin B12 | Baseline; up to a third of candidates are deficient before surgery; correct before operating |
| Vitamin D, calcium, parathyroid hormone | Vitamin D deficiency is common in obesity; establish baseline bone metabolism |
| Fasting glucose and HbA1c | Diagnose diabetes and assess control; poor control increases infection and leak risk |
| Lipid profile, urea, electrolytes, creatinine | Cardiovascular risk and renal function |
| Liver function tests and liver ultrasound | MASLD is almost universal; look for cirrhosis, which changes risk and operation choice |
| Thyroid function; overnight dexamethasone test when Cushing syndrome is suspected | Exclude endocrine causes |
| Pregnancy test in women of childbearing age | Mandatory |
| Electrocardiogram; echocardiogram if indicated | Detect ischaemia, arrhythmia, right heart strain or pulmonary hypertension |
| STOP-BANG questionnaire, then polysomnography if positive | Diagnose obstructive sleep apnoea; start CPAP preoperatively if moderate or severe |
| Arterial blood gas or venous bicarbonate if hypoventilation suspected | Raised carbon dioxide or bicarbonate suggests obesity hypoventilation syndrome |
| Upper gastrointestinal endoscopy | Routine in many centres; detect hiatus hernia, oesophagitis, Barrett oesophagus, ulcers, tumours and Helicobacter pylori |
| Helicobacter pylori testing | Eradicate before surgery, especially before RYGB, to reduce marginal ulcer risk |

Finding significant reflux, a large hiatus hernia or Barrett oesophagus on endoscopy is a strong argument for RYGB rather than sleeve gastrectomy.`,
        },
        {
          title: `Risk scoring and optimisation`,
          content: `The **Obesity Surgery Mortality Risk Score (OS-MRS)**, described by DeMaria, assigns one point each for BMI of 50 kg/m² or more, male sex, hypertension, risk factors for pulmonary embolism (previous thromboembolism, vena caval filter, right heart failure or obesity hypoventilation) and age of 45 years or more. Scores of 0–1 (class A) carry low risk, 2–3 (class B) intermediate risk and 4–5 (class C) high risk. It is useful for counselling and for deciding whether a staged approach is safer.

Optimisation before surgery includes:

- **Preoperative weight loss** on a low-calorie or very-low-calorie liquid diet for about two to four weeks. This shrinks the fatty liver, particularly the left lobe, makes access to the hiatus easier and reduces conversion to open surgery.
- **Glycaemic control**, aiming for an HbA1c as close as safely possible to target; many centres set a ceiling above which elective surgery is deferred.
- **CPAP** for moderate or severe sleep apnoea, continued postoperatively.
- **Smoking cessation** and alcohol reduction.
- **Correction of anaemia** and micronutrient deficiencies.
- **Psychological assessment and preparation**, including treatment of binge-eating disorder and depression, and realistic expectation setting.
- **Education** about the postoperative diet, supplements, contraception and the need for lifelong follow-up.`,
        },
      ],
    },
    {
      title: `The Operations`,
      content: `Bariatric operations were traditionally classified as **restrictive** (limiting the volume of food that can be eaten), **malabsorptive** (bypassing absorptive small bowel) or **combined**. This classification is useful for examinations but physiologically incomplete, because all the effective operations act mainly through changes in gut hormone and bile acid signalling (discussed at the end of this section). Almost all operations are now performed laparoscopically, and robotic assistance is used in some high-income centres.

| Operation | Traditional category | Main anatomical change | Current status |
| --- | --- | --- | --- |
| Adjustable gastric band | Restrictive | Inflatable band around upper stomach | Largely abandoned |
| Sleeve gastrectomy | Restrictive with hormonal effect | Removal of greater curvature and fundus | Commonest worldwide |
| Roux-en-Y gastric bypass | Combined | Small pouch, Roux limb, bypass of duodenum and proximal jejunum | Reference standard |
| One-anastomosis gastric bypass | Combined | Long pouch with single loop gastrojejunostomy | Widely used, especially Europe and Asia |
| Biliopancreatic diversion with duodenal switch | Mainly malabsorptive | Sleeve, duodenoileostomy, short common channel | For super obesity; most effective, most deficiencies |
| SADI-S | Mainly malabsorptive | Sleeve with single loop duodenoileostomy | Simplified duodenal switch |`,
      subsections: [
        {
          title: `Sleeve gastrectomy`,
          content: `In a **laparoscopic sleeve gastrectomy (LSG)** the greater curvature of the stomach, including the whole fundus, is divided from the omentum and short gastric vessels and resected with a linear stapler applied alongside a calibration bougie (typically 32–40 French) placed along the lesser curve. Stapling starts on the antrum, usually 2–6 cm proximal to the pylorus, and ends just lateral to the angle of His, taking care not to narrow the gastro-oesophageal junction. About 75–80% of the stomach is removed, leaving a tube of roughly 100–150 mL. The specimen should be opened and inspected, and the staple line may be reinforced or oversewn according to the surgeon's practice. Any hiatus hernia is repaired at the same time.

Key technical pitfalls are leaving a retained fundus (which dilates and causes weight regain), narrowing at the angularis incisura (which causes functional stenosis), and twisting of the sleeve (which causes obstruction and reflux).

**Advantages**: technically simpler than bypass; no anastomosis; no mesenteric defects and therefore no internal hernia; the pylorus is preserved, so dumping is uncommon; the small bowel remains accessible to endoscopy; absorption of drugs and micronutrients is less affected; it can be the first stage before a later bypass or duodenal switch in very high-risk patients.

**Disadvantages**: irreversible; staple-line leak, classically at the proximal end near the angle of His, which is difficult to treat; frequent new or worsened **gastro-oesophageal reflux**, with reports of Barrett oesophagus developing years later; and somewhat more weight regain and less diabetes remission than after RYGB.`,
        },
        {
          title: `Roux-en-Y gastric bypass`,
          content: `The **Roux-en-Y gastric bypass (RYGB)** has the longest track record and is often regarded as the reference operation. Its components are:

1. Creation of a small gastric **pouch** of about 15–30 mL based on the lesser curvature, completely divided from the remnant stomach.
2. Division of the jejunum about 50–100 cm beyond the duodenojejunal flexure, creating the **biliopancreatic limb**, which carries bile and pancreatic juice from the bypassed stomach and duodenum.
3. Anastomosis of the distal cut end of the jejunum (the **Roux or alimentary limb**, typically 100–150 cm long) to the pouch as a gastrojejunostomy, usually brought up antecolic and antegastric.
4. A **jejunojejunostomy** joining the biliopancreatic limb to the Roux limb, beyond which food and digestive juice mix in the **common channel**.
5. Closure of the mesenteric defects (**Petersen space** between the Roux limb mesentery and the transverse mesocolon, and the jejunojejunostomy mesenteric defect) with non-absorbable sutures to reduce internal hernia.

**Advantages**: excellent and durable weight loss; the best evidence for diabetes remission among the commonly performed operations; it treats gastro-oesophageal reflux and is the operation of choice when reflux or Barrett oesophagus is present; it is technically reversible, although reversal is rarely needed or performed.

**Disadvantages**: two anastomoses and mesenteric defects, with risks of leak, marginal ulcer, stricture and **internal hernia**; dumping and post-bypass hypoglycaemia; deficiencies of iron, vitamin B12, calcium and vitamin D; the excluded stomach and duodenum cannot be reached by a standard endoscope, which complicates ERCP for later bile duct stones; altered absorption of drugs, including oral contraceptives; increased risk of alcohol use disorder.`,
        },
        {
          title: `One-anastomosis gastric bypass`,
          content: `The **one-anastomosis gastric bypass (OAGB)**, also called the mini gastric bypass, uses a longer, narrower lesser curve pouch with a single loop gastrojejunostomy about 150–200 cm beyond the duodenojejunal flexure. It is faster, with one anastomosis and no jejunojejunostomy defect, and gives weight loss and diabetes remission comparable to or greater than RYGB.

Its main disadvantages are **bile reflux** into the pouch and oesophagus (the long-term significance of which is debated), a higher risk of protein-calorie malnutrition when the bypassed limb is long, and greater malabsorption of fat-soluble vitamins. It should be avoided in patients with significant reflux disease. The operation is widely performed in Europe, the Middle East and Asia and is endorsed by IFSO and, since 2022, by the ASMBS, although it is still used less in North America.`,
        },
        {
          title: `Duodenal switch and its variants`,
          content: `**Biliopancreatic diversion (BPD)** was described by Scopinaro and combined a distal gastrectomy with a long Roux limb and a very short common channel. The **biliopancreatic diversion with duodenal switch (BPD-DS)** replaced the distal gastrectomy with a sleeve gastrectomy, preserving the pylorus to reduce dumping and marginal ulcer. The duodenum is divided just beyond the pylorus, the ileum is anastomosed to the first part of the duodenum (duodenoileostomy), and the biliopancreatic limb joins the ileum about 100 cm from the ileocaecal valve, giving a common channel of about 100 cm in which fat and protein are absorbed.

BPD-DS produces the greatest and most durable weight loss and the highest rates of diabetes remission, but at the cost of frequent loose, offensive stools, flatulence, and severe deficiencies of protein, iron, calcium, vitamin D and the fat-soluble vitamins A, D, E and K. It is reserved for selected patients, often those with super obesity, in centres with strong nutritional follow-up.

**Single-anastomosis duodenoileal bypass with sleeve gastrectomy (SADI-S)** simplifies the duodenal switch with a single loop duodenoileostomy and a longer common channel of about 250–300 cm, aiming for most of the benefit with fewer deficiencies. It is increasingly used, both as a primary operation and as a second stage after sleeve gastrectomy.`,
        },
        {
          title: `Adjustable gastric band and endoscopic options`,
          content: `The **laparoscopic adjustable gastric band (LAGB)** is a silicone ring with an inflatable inner balloon placed around the uppermost stomach through the pars flaccida, creating a small pouch above. It is connected to a subcutaneous port through which saline is injected to tighten the band. It was popular because it is reversible and involves no stapling, but long-term results were disappointing: weight loss is modest, many patients have band slippage, pouch dilatation, oesophageal dilatation, erosion of the band into the stomach, port infection or intolerance, and more than a third of bands are eventually removed. It is now rarely inserted.

**Endoscopic bariatric therapies** include the **intragastric balloon** (a saline- or gas-filled balloon left in the stomach for about six to twelve months) and **endoscopic sleeve gastroplasty**, in which full-thickness endoscopic sutures plicate the greater curvature. They produce less weight loss than surgery (often around 10–15% TWL) and are used for class I and II obesity, for patients who decline surgery, or as a bridge to reduce operative risk in super obesity.`,
        },
        {
          title: `Choosing the operation`,
          content: `No single operation suits every patient. The choice is made jointly with the patient after considering:

| Patient factor | Usual preference |
| --- | --- |
| Significant gastro-oesophageal reflux, large hiatus hernia or Barrett oesophagus | RYGB |
| Type 2 diabetes, especially long-standing or insulin-treated | RYGB or OAGB (or duodenal switch in selected patients) |
| Very high operative risk or super obesity | Sleeve gastrectomy, possibly as the first of two stages |
| Need for unrestricted endoscopic access (bile duct disease, gastric cancer surveillance) | Sleeve gastrectomy |
| Inflammatory bowel disease, dense adhesions, need for reliable absorption of essential drugs (antiretrovirals, immunosuppressants, antiepileptics) | Sleeve gastrectomy |
| Chronic NSAID or steroid requirement, smoker unable to stop | Sleeve gastrectomy (marginal ulcer risk after bypass) |
| Likely poor attendance at follow-up or inability to afford supplements | Sleeve or RYGB; avoid duodenal switch and long-limb bypasses |
| BMI above 50–60 kg/m² seeking maximal weight loss with excellent follow-up | Duodenal switch or SADI-S |`,
        },
        {
          title: `How the operations work`,
          content: `The traditional explanation that operations work by making the stomach small or by preventing absorption is too simple. Patients after sleeve gastrectomy or RYGB do not feel starved; they feel less hungry and become full sooner. Weight loss and metabolic improvement arise from several interacting mechanisms.`,
        },
        {
          title: `Hormonal and neural mechanisms`,
          content: `- **Reduced ghrelin**: sleeve gastrectomy removes the fundus, the main source of ghrelin, and circulating levels fall.
- **Enhanced GLP-1 and peptide YY**: in RYGB, and to a lesser extent after sleeve gastrectomy because of faster gastric emptying, nutrients reach the distal small bowel quickly and stimulate L cells. The postprandial GLP-1 response increases several-fold, improving insulin secretion and satiety.
- **The foregut hypothesis**: excluding the duodenum and proximal jejunum from contact with food may remove an unidentified signal that promotes insulin resistance.
- **The hindgut hypothesis**: rapid delivery of nutrients to the ileum enhances incretin release.
- **Bile acids**: circulating bile acids rise after RYGB and sleeve and act through the FXR and TGR5 receptors to improve glucose metabolism and energy expenditure.
- **Gut microbiota**: the microbial composition changes after surgery in ways that may contribute to metabolic benefit.
- **Altered food preference**: many patients lose their preference for high-fat and high-sugar foods, partly through altered reward signalling and partly through learned avoidance of dumping.`,
        },
        {
          title: `Why diabetes improves before weight is lost`,
          content: `Glucose control often improves within days of RYGB, before significant weight loss. The early effect reflects the immediate calorie restriction of the postoperative diet, which rapidly reduces hepatic fat and hepatic insulin resistance, combined with the enhanced incretin response. Later, sustained weight loss improves peripheral insulin sensitivity.

Remission is most likely in patients with **shorter duration of diabetes, no insulin requirement, good residual beta-cell function and greater weight loss**. Scoring systems such as the DiaRem score combine age, HbA1c, insulin use and other drugs to predict remission. Patients with long-standing insulin-requiring diabetes still gain improved control and fewer drugs even when full remission is not achieved. Diabetes may recur years later in a proportion of patients who initially went into remission, so lifelong surveillance of glycaemic control is essential.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Anaesthesia`,
      content: `Bariatric patients present particular challenges for anaesthesia, nursing and surgery. Structured enhanced recovery protocols (**enhanced recovery after bariatric surgery, ERABS**) shorten hospital stay to one to three days and reduce complications.`,
      subsections: [
        {
          title: `Theatre, equipment and anaesthesia`,
          content: `The hospital must have equipment rated for the patient's weight: operating table, beds, wheelchairs, transfer devices, commodes, large blood pressure cuffs, long laparoscopic instruments and long trocars. These requirements are easily overlooked in a general hospital and are an important safety issue in Nigerian centres starting a bariatric service.

Anaesthetic principles include:

- **Airway**: difficult mask ventilation is more common than difficult intubation. Position the patient in the **ramped position**, with the ear level with the sternal notch, and preoxygenate thoroughly; functional residual capacity is reduced and desaturation occurs rapidly. Videolaryngoscopy should be available.
- **Aspiration risk**: increased intra-abdominal pressure and reflux; consider rapid sequence induction where indicated.
- **Drug dosing**: lipophilic drugs distribute into fat while hydrophilic drugs do not. As a general rule, induction agents are dosed on lean body weight, suxamethonium on total body weight, and non-depolarising relaxants such as rocuronium on ideal body weight; follow anaesthetic guidance for individual drugs.
- **Ventilation**: pneumoperitoneum and the reverse Trendelenburg position change respiratory mechanics; use protective ventilation and positive end-expiratory pressure.
- **Opioid-sparing analgesia**: regular paracetamol, local anaesthetic infiltration of port sites and regional blocks, minimising opioids because of sleep apnoea. NSAIDs are best avoided after RYGB.
- **Pressure care**: padding of pressure points; prolonged operations in super obese patients risk **rhabdomyolysis** of the gluteal and lumbar muscles, so check creatine kinase if the patient has buttock pain or dark urine.`,
        },
        {
          title: `Venous thromboembolism prophylaxis`,
          content: `Pulmonary embolism is one of the leading causes of death after bariatric surgery. Prophylaxis combines:

- Early mobilisation, ideally on the day of surgery.
- Mechanical prophylaxis with intermittent pneumatic compression during and after surgery.
- Pharmacological prophylaxis with low-molecular-weight heparin. Weight-adjusted doses are commonly used; a frequent regimen is enoxaparin 40 mg subcutaneously twice daily for patients with BMI of 40 kg/m² or more, but guidelines and local protocols differ on dose and duration.
- Extended prophylaxis for two to four weeks after discharge in high-risk patients (previous thromboembolism, BMI above 50 kg/m², immobility, obesity hypoventilation), according to local protocol.

Prophylactic inferior vena caval filters are not routinely recommended.`,
        },
        {
          title: `Postoperative course and diet`,
          content: `Most patients begin oral fluids on the day of surgery. A routine contrast swallow is no longer performed in many centres because it has low sensitivity for leak; clinical monitoring is more important. The diet progresses in stages over about six weeks:

| Stage | Typical timing after surgery | Content |
| --- | --- | --- |
| Clear fluids | First 1–2 days | Water, clear soups, sugar-free drinks in small sips |
| Full liquids | Up to about two weeks | Milk, protein shakes, thin yoghurt, smooth soups |
| Purée | Weeks 2–4 approximately | Blended foods, mashed beans, soft pap (akamu) enriched with milk |
| Soft | Weeks 4–6 approximately | Soft fish, eggs, well-cooked vegetables |
| Regular | From about six weeks | Small, protein-first, balanced meals |

Patients are taught to eat slowly, chew thoroughly, stop at the first sign of fullness, separate drinks from meals by about 30 minutes, avoid sugary and carbonated drinks, and take at least 60 g of protein daily. Diabetic drugs, particularly insulin and sulphonylureas, must be reduced immediately after surgery to avoid hypoglycaemia, and antihypertensives are reviewed as weight falls.`,
        },
      ],
    },
    {
      title: `Early Complications`,
      content: `Early complications occur in the first 30 days. Overall major complication rates in experienced centres are a few per cent, and 30-day mortality after primary sleeve gastrectomy or RYGB in large registries is roughly 0.1–0.2%, higher after revisional surgery and in super obese, older or male patients. Obesity masks the physical signs of peritonitis, so the bariatric patient must be judged on physiology and trend rather than on abdominal tenderness.`,
      subsections: [
        {
          title: `Leak`,
          content: `A **staple-line or anastomotic leak** is the most feared early complication, occurring in roughly 0.5–2% of primary operations in most series, and more often after revisional surgery. After sleeve gastrectomy the leak is classically at the **proximal staple line near the angle of His**, where the wall is thin and blood supply is poorest, and downstream narrowing at the incisura raises intraluminal pressure. After RYGB it usually arises at the gastrojejunostomy.

**Clinical features** are often subtle:

- **Persistent tachycardia above about 120 beats per minute** is the most sensitive single sign and must never be attributed to pain or anxiety without excluding a leak.
- Fever, tachypnoea, falling oxygen saturation, left shoulder tip pain, a sense of impending doom, oliguria and rising C-reactive protein.
- Abdominal tenderness and guarding may be absent.

**Investigation**: CT of the abdomen with oral and intravenous contrast is the investigation of choice if the patient is stable and the scanner can accommodate them. A negative scan does not exclude a leak in a deteriorating patient.

**Management**:

1. Resuscitation, broad-spectrum antibiotics, antifungal cover where appropriate, and critical care support.
2. In the unstable patient, or where CT is not possible, **early diagnostic laparoscopy** (or laparotomy), washout and wide drainage; this is the safer error.
3. Control of the leak by drainage, with primary repair only if seen very early and the tissues are healthy.
4. Distal enteral feeding through a feeding jejunostomy or nasojejunal tube, or parenteral nutrition.
5. Endoscopic therapy in specialist centres: covered self-expanding stents, endoscopic internal drainage with double pigtail stents, endoscopic clips, or endoscopic vacuum therapy.
6. Treatment of any distal stenosis of a sleeve, which perpetuates the leak.

Chronic sleeve leaks may form gastrocutaneous or gastrobronchial fistulas and sometimes require conversion to RYGB or total gastrectomy.`,
        },
        {
          title: `Haemorrhage`,
          content: `Bleeding occurs in about 1–4% of patients and may be **intraluminal** (from the staple line or anastomosis, presenting as haematemesis, melaena or a falling haemoglobin) or **extraluminal** (from the staple line, short gastric vessels, liver or port sites, presenting with blood in a drain, hypotension and a falling haemoglobin). Most bleeding stops with resuscitation and correction of coagulopathy, including withholding heparin temporarily. Persistent intraluminal bleeding may be treated endoscopically with caution near fresh staple lines; haemodynamic instability mandates return to theatre.`,
        },
        {
          title: `Obstruction and other early problems`,
          content: `- **Early obstruction** after RYGB may result from oedema or technical narrowing of the jejunojejunostomy, a kink, clot in the lumen, or an early internal hernia. It presents with vomiting, pain or, if the biliopancreatic limb is obstructed, acute distension of the excluded stomach with hiccups and shoulder pain. Acute gastric remnant distension can perforate and needs urgent decompression (percutaneous gastrostomy or surgery).
- **Port site hernia** can strangle bowel; fascial closure of large port sites matters.
- **Venous thromboembolism**: deep vein thrombosis and pulmonary embolism, which may mimic a leak with tachycardia and hypoxia; CT pulmonary angiography helps distinguish them, and both may coexist.
- **Respiratory**: atelectasis, pneumonia, exacerbation of sleep apnoea or hypoventilation, especially with opioids.
- **Wound infection**: much less common after laparoscopy than after open surgery.
- **Rhabdomyolysis**: suspected with gluteal pain and raised creatine kinase; treated with aggressive fluids to protect the kidneys.
- **Wernicke encephalopathy** can appear within weeks in patients with persistent vomiting (see late complications).`,
        },
      ],
    },
    {
      title: `Late Complications`,
      content: `Late complications are the ones most likely to present to a general surgeon or physician who did not perform the operation. A high index of suspicion is required because symptoms are often vague and the patient may be far from their bariatric centre.`,
      subsections: [
        {
          title: `Internal hernia after bypass`,
          content: `**Internal hernia** is a potentially fatal complication of RYGB and OAGB, typically presenting months to years after surgery when rapid weight loss has thinned the mesentery and enlarged the defects. Small bowel herniates through **Petersen space**, the **jejunojejunostomy mesenteric defect**, or, after retrocolic bypass, the **transverse mesocolic defect**.

The presentation is often intermittent, colicky, left upper quadrant or periumbilical pain, frequently after meals, with few signs and normal blood tests between episodes. Vomiting may be absent if only the biliopancreatic limb is involved. Unrecognised hernias progress to closed-loop obstruction, volvulus and infarction of a long segment of small bowel.

CT may show the **swirl sign** (whirling of mesenteric vessels), a mushroom-shaped mesenteric root, clustered small bowel loops in the left upper quadrant, or a dilated excluded stomach; but **CT is normal in a significant minority of patients with a hernia**. A patient after gastric bypass with recurrent unexplained abdominal pain should therefore undergo **diagnostic laparoscopy** even with a normal CT, with reduction of the hernia and closure of all defects. Pregnancy after bypass increases the risk because the growing uterus displaces the bowel.`,
        },
        {
          title: `Marginal ulcer and stricture`,
          content: `A **marginal ulcer** develops on the jejunal side of the gastrojejunostomy in several per cent of patients after RYGB and OAGB. Risk factors are **smoking, NSAIDs, steroids, Helicobacter pylori, poor diabetic control, ischaemia, tension and a large acid-producing pouch or a gastrogastric fistula**. It presents with epigastric pain, food intolerance, bleeding or perforation. Endoscopy confirms it. Management is high-dose proton pump inhibitor (open capsules or dispersible tablets absorb better), sucralfate, stopping smoking and NSAIDs and eradicating H. pylori. Perforated marginal ulcer requires surgery, usually laparoscopic omental patch repair. Recurrent or refractory ulcers may need revision of the anastomosis.

An **anastomotic stricture** of the gastrojejunostomy presents typically in the first few months with progressive dysphagia to solids, vomiting and rapid weight loss. Endoscopic **balloon dilatation** is effective in most patients, often over two or three sessions. After sleeve gastrectomy, **sleeve stenosis**, often at the incisura or from twisting, causes similar symptoms and is treated by pneumatic dilatation or, if this fails, conversion to RYGB.`,
        },
        {
          title: `Dumping syndrome`,
          content: `**Dumping syndrome** results from rapid delivery of hyperosmolar food into the small bowel and is commonest after RYGB, because the pylorus is bypassed, but also occurs after sleeve gastrectomy.

| Feature | Early dumping | Late dumping |
| --- | --- | --- |
| Timing after a meal | 10–30 minutes | 1–3 hours |
| Mechanism | Osmotic fluid shift into bowel lumen, release of vasoactive gut peptides | Exaggerated incretin-driven insulin surge causing reactive hypoglycaemia |
| Gastrointestinal symptoms | Abdominal pain, bloating, borborygmi, diarrhoea, nausea | Usually few |
| Systemic symptoms | Flushing, palpitations, tachycardia, sweating, light-headedness, desire to lie down | Sweating, tremor, hunger, confusion, loss of consciousness |

Diagnosis is clinical, supported by symptom scores such as the Sigstad score. Management is primarily dietary: small frequent meals; avoiding simple sugars; increasing protein, fibre and complex carbohydrate; separating fluids from solids; lying down after meals. If diet fails, **acarbose** helps late dumping by slowing carbohydrate absorption, and **octreotide** (a somatostatin analogue) helps refractory cases. Many patients learn to avoid sweets precisely because they provoke dumping, which contributes to weight loss.`,
        },
        {
          title: `Post-bypass hypoglycaemia`,
          content: `A small proportion of patients develop severe **post-bariatric hypoglycaemia**, usually one to several years after RYGB, with postprandial neuroglycopenia (confusion, seizures, collapse, sometimes while driving). It results from excessive GLP-1-driven insulin secretion after meals and is distinct from early dumping. Fasting hypoglycaemia is not a feature and suggests an insulinoma, which must be excluded.

Diagnosis requires documenting low glucose during symptoms, ideally with continuous glucose monitoring or a mixed-meal test. An oral glucose tolerance test is not recommended because it can provoke severe symptoms. Treatment is a low glycaemic index diet with controlled carbohydrate portions, acarbose, and in refractory cases octreotide, diazoxide or calcium channel blockers; feeding through a gastrostomy into the remnant stomach or reversal of the bypass is occasionally needed. Pancreatectomy, once used, is no longer recommended.`,
        },
        {
          title: `Reflux after sleeve gastrectomy`,
          content: `Sleeve gastrectomy disrupts the angle of His and the sling fibres, creates a high-pressure tube and may unmask a hiatus hernia. New or worse **gastro-oesophageal reflux** affects a substantial minority of patients, and erosive oesophagitis and Barrett oesophagus have been reported years later even in asymptomatic patients. Many centres therefore offer surveillance endoscopy after sleeve gastrectomy. Management is a proton pump inhibitor, treatment of any stenosis or hiatus hernia, and for refractory disease **conversion to RYGB**, which is the most effective anti-reflux operation in this setting.`,
        },
        {
          title: `Gallstones and other late problems`,
          content: `Rapid weight loss increases cholesterol saturation of bile and reduces gallbladder motility, and gallstones form in a substantial proportion of patients in the first year. **Ursodeoxycholic acid** (commonly 500–600 mg daily by mouth for about six months) reduces gallstone formation in meta-analyses of randomised trials and is used routinely in many centres, although the Dutch UPGRADE trial (900 mg daily) did not show a significant reduction in symptomatic gallstone disease, so practice varies. Routine prophylactic cholecystectomy in patients without gallstones is no longer recommended; patients with symptomatic gallstones at the time of surgery are usually offered cholecystectomy, often at the same operation. Choledocholithiasis after RYGB is challenging because the papilla cannot be reached by a standard duodenoscope; options include laparoscopic-assisted transgastric ERCP, EUS-directed transgastric ERCP, and laparoscopic bile duct exploration.

Other late problems include:

- **Weight regain** (see outcomes).
- **Alcohol use disorder**, particularly after RYGB, because alcohol is absorbed faster and peaks higher.
- **Kidney stones** (calcium oxalate) from enteric hyperoxaluria after malabsorptive procedures.
- **Loose skin folds** causing intertrigo and functional problems, for which body contouring is offered (see the next subsection).
- **Psychological problems**, including depression, relationship changes, transfer addiction and an increased risk of self-harm in some cohorts.
- **Band-specific complications** after LAGB: slippage (acute pouch obstruction with vomiting and pain, an emergency requiring deflation and often surgery), erosion and port problems.`,
        },
        {
          title: `Body contouring after massive weight loss`,
          content: `Loss of 50 kg or more leaves redundant, inelastic skin that hangs in folds over the abdomen (the pannus), arms, thighs, breasts and back. This is not merely cosmetic: it causes intertrigo, candidal and bacterial infection, ulceration, hygiene difficulty, chafing during exercise, interference with walking and sexual function, and poor body image, which may undermine the benefits of the bariatric operation. Many post-bariatric patients ask about body contouring, and the plastic surgeon is therefore a natural member of the extended bariatric team.

**Assessment** includes the weight history (maximum BMI, current BMI and the time course of loss), stability of weight, nutritional state, comorbidity, smoking and psychological readiness. Deformity can be graded region by region with the **Pittsburgh Weight Loss Deformity Scale** (Song and colleagues, 2005), which scores each body region from 0 (normal) to 3 (severe).

**Timing and optimisation**:

- Weight should have been stable for at least 3–6 months, which is usually 12–18 months or more after the bariatric operation; operating during active weight loss gives poor and short-lived results.
- Correct anaemia and protein and micronutrient deficiencies first; check albumin, haemoglobin, ferritin and vitamin levels, because these patients heal poorly when depleted.
- Stop smoking; review thromboprophylaxis, as these are long operations in patients at high risk of venous thromboembolism.

**Common procedures**:

| Region | Typical procedure |
| --- | --- |
| Lower abdomen | Panniculectomy (functional) or abdominoplasty, often fleur-de-lis pattern after massive weight loss |
| Circumferential trunk | Lower body lift (belt lipectomy) |
| Upper arms | Brachioplasty |
| Thighs | Medial thigh lift |
| Breasts | Mastopexy with or without augmentation; reduction in some; gynaecomastia excision in men |

**Complications** are more frequent than in cosmetic patients of normal weight: seroma (the commonest), wound dehiscence, especially at T-junctions, infection, skin-edge necrosis, haematoma, venous thromboembolism and unsatisfactory scars. Higher BMI at the time of contouring, smoking and malnutrition increase risk. Procedures are often staged, with several months between stages. Where patients pay out of pocket, as in most of Nigeria, cost limits access, and a functional panniculectomy for recurrent intertrigo and ulceration is often the first priority.`,
        },
        {
          title: `Nutritional deficiencies`,
          content: `Micronutrient deficiencies are predictable and preventable. Their frequency depends on the operation: least after sleeve, more after RYGB and OAGB, and most after duodenal switch.

| Deficiency | Main risk | Clinical consequence |
| --- | --- | --- |
| Iron | RYGB, OAGB, DS (duodenal bypass, reduced acid), menstruating women | Microcytic anaemia, fatigue |
| Vitamin B12 | RYGB, sleeve (loss of intrinsic factor and acid) | Macrocytic anaemia, subacute combined degeneration, neuropathy |
| Folate | All, especially with poor intake | Macrocytic anaemia; neural tube defects in pregnancy |
| Calcium and vitamin D | RYGB and particularly DS | Secondary hyperparathyroidism, osteoporosis, fractures |
| Thiamine (B1) | Any operation with persistent vomiting | Wernicke encephalopathy, dry or wet beriberi |
| Protein | DS, long-limb bypasses, OAGB | Oedema, hair loss, hypoalbuminaemia |
| Fat-soluble vitamins A, E and K | DS | Night blindness, neuropathy, coagulopathy |
| Copper and zinc | DS, RYGB | Copper deficiency causes anaemia, neutropenia and myeloneuropathy mimicking B12 deficiency |

**Wernicke encephalopathy** deserves special emphasis. Any bariatric patient with persistent vomiting, confusion, ataxia or eye movement abnormalities must receive **intravenous thiamine before any glucose-containing fluid**. High-dose regimens are used (for example 200–500 mg intravenously three times daily for several days); doses vary between guidelines, but the important point is to give it early and generously, as delay causes permanent Korsakoff syndrome.`,
        },
      ],
    },
    {
      title: `Outcomes, Weight Regain and Follow-up`,
      content: `Results vary with the operation, the patient and the quality of follow-up. The following figures are approximate and drawn from large series and trials.

| Operation | Typical %TWL at 5 years | Diabetes remission | Effect on reflux | Main long-term concerns |
| --- | --- | --- | --- | --- |
| Sleeve gastrectomy | About 25% | Moderate | Often worsens | Reflux, weight regain |
| RYGB | About 25–30% | Good | Improves | Internal hernia, marginal ulcer, hypoglycaemia, deficiencies |
| OAGB | About 30% | Good | Bile reflux possible | Bile reflux, malnutrition |
| BPD-DS | About 35–40% | Highest | Variable | Severe deficiencies, diarrhoea |
| Adjustable band | About 15% | Modest | Variable | Slippage, erosion, removal |

Beyond weight loss, patients typically experience improvement or resolution of hypertension, dyslipidaemia, obstructive sleep apnoea, fatty liver disease (including regression of fibrosis in many), polycystic ovary syndrome with restored fertility, stress incontinence, joint pain and quality of life. Large cohort studies show reduced cardiovascular events, reduced obesity-related cancers in women and longer survival.`,
      subsections: [
        {
          title: `Weight regain and revisional surgery`,
          content: `Most patients reach their lowest weight one to two years after surgery and then regain some weight. **Weight regain** is usually defined as regaining a meaningful proportion (for example, more than 25%) of the weight lost from the nadir, though definitions vary. Causes include:

- **Patient factors**: return of grazing, liquid calories, alcohol, inactivity, depression, binge eating.
- **Anatomical factors**: dilated pouch or gastrojejunostomy, gastrogastric fistula, retained or dilated fundus after sleeve.
- **Biological factors**: the persistent hormonal drive to regain weight.

Assessment includes dietary review, psychological review, endoscopy and contrast study. Treatment begins with dietetic and behavioural support and, increasingly, **anti-obesity drugs** such as GLP-1 receptor agonists. **Revisional surgery** is considered when a correctable anatomical cause or inadequate response is found, for example sleeve to RYGB (preferred if reflux is present), sleeve to SADI-S or duodenal switch, or distalisation of an RYGB. Revisional operations carry higher complication rates than primary procedures and should be performed in experienced centres.`,
        },
        {
          title: `Lifelong supplementation`,
          content: `Supplementation is lifelong. The ASMBS-endorsed nutritional guidelines (Mechanick and colleagues, 2019 update) recommend, in general terms:

| Supplement | Usual recommendation after sleeve or RYGB | Comment |
| --- | --- | --- |
| Complete multivitamin with minerals | Usually two adult tablets daily | Chewable initially |
| Vitamin B12 | 350–1,000 micrograms orally daily, or 1,000 micrograms intramuscularly monthly | Lifelong |
| Elemental iron | At least 18 mg daily; 45–60 mg daily for menstruating women and after bypass | Separate from calcium; take with vitamin C |
| Calcium (citrate preferred) | 1,200–1,500 mg daily in divided doses | 1,800–2,400 mg after duodenal switch |
| Vitamin D3 | About 3,000 international units daily, titrated to a serum level above 30 ng/mL | Higher doses after DS |
| Thiamine | At least 12 mg daily in the multivitamin | Treat deficiency intravenously |

Calcium citrate is preferred to calcium carbonate because it does not need gastric acid for absorption. Doses differ slightly between guidelines and should be adjusted according to laboratory results.`,
        },
        {
          title: `The follow-up schedule`,
          content: `Typical follow-up involves clinic visits at about 2–6 weeks, then at 3, 6, 9 and 12 months, then at least annually for life. Each visit reviews weight, eating, vomiting, bowel habit, mood, comorbidities and drug doses, adherence to supplements and, for women, contraception and pregnancy plans.

Laboratory monitoring (full blood count, ferritin, B12, folate, calcium, vitamin D, parathyroid hormone, albumin, liver and renal function, and HbA1c in diabetics) is performed at least annually, more often in the first year and after malabsorptive operations. Bone density measurement is advised periodically after RYGB and duodenal switch. Patients should carry information about their operation, because it determines how a surgeon elsewhere should investigate abdominal pain or vomiting. Membership of support groups improves outcomes.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Bariatric surgery decisions in children, adolescents, older adults and women of childbearing age require specific considerations that are favourite examination topics.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Severe adolescent obesity is increasing, carries the same comorbidities as adult obesity and tends to persist into adulthood. The ASMBS 2018 paediatric guidelines and the American Academy of Pediatrics 2023 guideline support metabolic and bariatric surgery for adolescents with class II obesity (BMI of 35 kg/m² or more, or 120% of the 95th percentile) with significant comorbidity, or class III obesity (BMI of 40 kg/m² or more, or 140% of the 95th percentile).

Key principles are:

- Care in a specialised adolescent programme with paediatricians, psychologists and dietitians.
- Assessment of physical and psychological maturity, family support and capacity to understand and adhere; completion of growth is no longer considered essential.
- Sleeve gastrectomy is the commonest operation in adolescents; RYGB is used in selected patients.
- Teen-LABS showed weight loss of about a quarter of body weight at three years with high rates of diabetes and hypertension remission, but also persistent micronutrient deficiencies and a need for reoperation in some patients.
- Syndromic and monogenic obesity (Prader–Willi syndrome, MC4R mutations) requires specialist evaluation.

Surgery in children below adolescence is exceptional.`,
        },
        {
          title: `Older adults`,
          content: `There is no fixed upper age limit. Carefully selected patients over 60–65 years achieve slightly less weight loss but meaningful improvement in comorbidities and mobility, with complication rates somewhat higher than in younger patients. The decision rests on physiological age, frailty, cardiac reserve and the likelihood of functional gain (for example, enabling joint replacement). Sleeve gastrectomy is commonly preferred because it is shorter and simpler. Loss of muscle and bone mass is a particular concern, so protein intake, resistance exercise, and calcium and vitamin D supplementation are emphasised.`,
        },
        {
          title: `Pregnancy after bariatric surgery`,
          content: `Women of reproductive age form a large proportion of bariatric patients, and fertility often improves rapidly after weight loss, partly through resolution of polycystic ovary syndrome. Unplanned pregnancy is common. Key points:

- Advise **delaying pregnancy for 12–18 months** after surgery, during the phase of rapid weight loss.
- **Oral contraceptive absorption may be unreliable after bypass and malabsorptive operations**; long-acting reversible contraception (intrauterine devices or implants) is preferred.
- Bariatric surgery reduces gestational diabetes, pre-eclampsia and macrosomia, but increases the risk of small-for-gestational-age babies and possibly preterm birth.
- Supplementation should be reviewed: folic acid (higher doses are often recommended), iron, B12, calcium and vitamin D; vitamin A should be given as beta-carotene rather than retinol.
- **Avoid the oral glucose tolerance test** after bypass because it provokes dumping and hypoglycaemia; screen for gestational diabetes with capillary glucose profiles or continuous monitoring.
- **Abdominal pain in pregnancy after RYGB may be an internal hernia**; delay in diagnosis has caused maternal and fetal deaths, so a low threshold for surgical review and diagnostic laparoscopy is essential.
- After gastric banding, the band may be deflated if vomiting is troublesome.
- Pregnancy after bariatric surgery should be managed by an obstetric team aware of the operation, ideally with input from the bariatric dietitian.`,
        },
      ],
    },
    {
      title: `Bariatric Surgery in Resource-Limited Settings`,
      content: `Introducing metabolic and bariatric surgery into Nigerian public hospitals is desirable, given the scale of obesity and diabetes, but it requires honest planning. The operations are among the most standardised in surgery, but their safety depends on the system around the surgeon, not only on technical skill.`,
      subsections: [
        {
          title: `Building a safe service`,
          content: `- **Infrastructure**: weight-rated tables, beds, trolleys, wheelchairs, CT scanner accessible to heavy patients, critical care beds and long laparoscopic instruments. The lack of a scanner that can take the patient is common, and in that case early diagnostic laparoscopy must replace CT when a leak or internal hernia is suspected.
- **Consumables**: linear staplers and reloads are expensive and largely imported; their cost is a major part of the total fee in Nigeria, where most patients pay out of pocket.
- **Team**: a trained bariatric surgeon with a proctored learning curve, an anaesthetist experienced with difficult airways, a dietitian and access to psychology. Outcomes improve with volume, and international practice favours accreditation of centres.
- **Endoscopy and interventional radiology**: essential for managing leaks, strictures and bleeding.
- **Data**: entering all cases in a prospective registry allows honest audit and comparison.`,
        },
        {
          title: `Adapting care to local realities`,
          content: `- **Choice of operation**: where follow-up is uncertain, supplements are expensive or patients live far away, sleeve gastrectomy or a standard RYGB is safer than a duodenal switch or long-limb bypass. Severe protein malnutrition after malabsorptive operations is difficult to manage without reliable dietetic follow-up.
- **Supplements**: identify affordable locally available multivitamins, iron and calcium preparations, and intramuscular vitamin B12 from local pharmacies, and teach patients that these are lifelong drugs, not optional tonics.
- **Diet**: postoperative diet advice should use local foods: pap (akamu or ogi) enriched with milk, moi moi, beans, eggs, fish and soft vegetable soups in small portions, avoiding sugary drinks, malt drinks and large swallows of eba, fufu or pounded yam until the patient can manage small solid portions.
- **Medical tourism**: patients operated on abroad may return without records or follow-up; take a careful history, document the anatomy where possible, and treat them according to the same principles of a low threshold for imaging or laparoscopy.
- **Prevention**: surgery treats individuals, but public health measures, including taxes on sugar-sweetened beverages, school physical activity and education about healthy weight, are needed for the population.`,
        },
        {
          title: `The general surgeon and the post-bariatric patient`,
          content: `Because few Nigerian hospitals perform bariatric surgery, the commonest encounter for a trainee will be the post-bariatric patient presenting with a complication. A safe approach is:

1. Establish exactly which operation was performed, when, where, and whether there were complications.
2. Treat tachycardia, unexplained pain or vomiting as a surgical complication until proven otherwise.
3. Think of the anatomy: leak or stenosis after sleeve; internal hernia, marginal ulcer, stricture or remnant distension after bypass; slippage or erosion after a band.
4. Give intravenous thiamine before glucose to any patient with prolonged vomiting.
5. Avoid blind nasogastric tube insertion after bypass, because the pouch is small and a fresh anastomosis can be perforated.
6. Remember that NSAIDs should be avoided after bypass.
7. Contact the operating bariatric team early; they can advise and, if needed, accept transfer.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Obesity is a chronic, relapsing disease driven by a regulated system of energy balance; diets fail long term largely because of metabolic adaptation.`,
    `The 1991 NIH criteria (BMI of 40 kg/m² or more, or 35 kg/m² or more with comorbidity) have been widened by the 2022 ASMBS/IFSO guidance: surgery is recommended at BMI of 35 kg/m² or more regardless of comorbidity and should be considered at 30–34.9 kg/m² with metabolic disease.`,
    `Sleeve gastrectomy is the commonest primary bariatric operation worldwide; RYGB remains the reference standard and is preferred when reflux, hiatus hernia or Barrett oesophagus is present.`,
    `Bariatric operations act mainly through altered gut hormone, bile acid and neural signalling, not merely restriction or malabsorption, which explains why diabetes improves within days.`,
    `Surgery produces the greatest durable weight loss of any treatment, with remission of type 2 diabetes in many patients and reduced long-term mortality.`,
    `Persistent tachycardia above about 120 per minute after bariatric surgery is a leak until proven otherwise; signs of peritonitis are unreliable in obesity.`,
    `A sleeve leak typically occurs at the proximal staple line near the angle of His; distal stenosis must be treated for the leak to heal.`,
    `Recurrent abdominal pain after gastric bypass suggests internal hernia; a normal CT does not exclude it, and diagnostic laparoscopy is indicated.`,
    `Marginal ulcer after bypass is linked to smoking, NSAIDs and Helicobacter pylori; avoid NSAIDs after bypass for life.`,
    `Early dumping occurs 10–30 minutes after eating from fluid shifts; late dumping occurs 1–3 hours after eating from reactive hypoglycaemia.`,
    `Lifelong multivitamin, iron, vitamin B12, calcium citrate and vitamin D supplementation with regular laboratory monitoring is mandatory.`,
    `Give intravenous thiamine before glucose to any bariatric patient with persistent vomiting to prevent Wernicke encephalopathy.`,
    `Advise delaying pregnancy for 12–18 months after surgery, use long-acting reversible contraception after bypass, and avoid the oral glucose tolerance test in pregnancy after bypass.`,
  ],

  examTips: [
    `When asked for the indications for bariatric surgery, quote the 1991 NIH criteria and then the 2022 ASMBS/IFSO update; examiners reward knowing that the guidance has changed.`,
    `Be able to draw and label a sleeve gastrectomy and a Roux-en-Y gastric bypass, naming the pouch, Roux (alimentary) limb, biliopancreatic limb, common channel and the sites of internal hernia.`,
    `In a short case or viva about a tachycardic patient on the second day after a sleeve gastrectomy, say "leak until proven otherwise" and describe resuscitation, CT if stable and early laparoscopy if not.`,
    `Distinguish early from late dumping in a table of timing, mechanism, symptoms and treatment; this is a classic short-answer question.`,
    `For questions on choice of operation, link patient factors to procedures: reflux favours RYGB; need for endoscopic access, immunosuppressants or high operative risk favours sleeve.`,
    `Know the mechanisms beyond restriction and malabsorption: ghrelin reduction, enhanced GLP-1 and peptide YY, bile acids and the foregut and hindgut hypotheses.`,
    `List the micronutrient deficiencies by operation and be ready to explain why B12 deficiency occurs after both sleeve and bypass.`,
  ],

  clinicalPearls: [
    `A bariatric patient who says they "just don't feel right" with a heart rate of 120 per minute has a leak or a pulmonary embolism until shown otherwise.`,
    `The abdomen of a patient with a BMI of 50 kg/m² will not tell you about peritonitis; trust the pulse, the respiratory rate and the trend in C-reactive protein.`,
    `Pain after gastric bypass that comes after meals and settles in between is an internal hernia waiting to strangle; laparoscopy is cheaper than a short-bowel patient.`,
    `Never pass a nasogastric tube blindly after a bypass or sleeve; the pouch is small and the staple line is fresh.`,
    `Neuropathy and anaemia after a duodenal switch with normal B12 should make you think of copper deficiency.`,
    `When a post-bypass patient needs ERCP, the papilla is out of reach of a standard duodenoscope; plan a transgastric approach with the surgeons.`,
    `Abdominal pain in a pregnant woman with a previous gastric bypass is an internal hernia until proven otherwise; involve the surgical team early.`,
    `Reduce insulin and sulphonylureas on the day of surgery: glucose falls quickly once the patient is on a liquid diet.`,
    `Before body contouring after massive weight loss, confirm that weight has been stable for months and check albumin, haemoglobin and ferritin; a depleted patient's abdominoplasty wound dehisces.`,
  ],

  commonMistakes: [
    `Attributing persistent postoperative tachycardia to pain, anxiety or dehydration and delaying investigation of a leak.`,
    `Relying on a normal CT scan to exclude internal hernia in a post-bypass patient with recurrent pain.`,
    `Giving glucose-containing fluids to a vomiting post-bariatric patient before thiamine, precipitating Wernicke encephalopathy.`,
    `Performing a sleeve gastrectomy in a patient with severe reflux or Barrett oesophagus, when RYGB would treat the reflux.`,
    `Prescribing NSAIDs to a patient after gastric bypass, causing marginal ulceration or perforation.`,
    `Using an oral glucose tolerance test to screen for gestational diabetes after bypass, provoking dumping and hypoglycaemia.`,
    `Treating supplements as optional after surgery and failing to monitor iron, B12, calcium and vitamin D for life.`,
    `Choosing a highly malabsorptive operation for a patient who cannot afford supplements or attend follow-up.`,
    `Quoting only %EWL and BMI criteria from 1991 without acknowledging current guidance and outcome measures.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `NIH Conference. Gastrointestinal surgery for severe obesity. Consensus Development Conference Panel. Ann Intern Med. 1991;115(12):956–961.`,
    `Eisenberg D, Shikora SA, Aarts E, et al. 2022 American Society for Metabolic and Bariatric Surgery (ASMBS) and International Federation for the Surgery of Obesity and Metabolic Disorders (IFSO): Indications for Metabolic and Bariatric Surgery. Surg Obes Relat Dis. 2022;18(12):1345–1356.`,
    `Mechanick JI, Apovian C, Brethauer S, et al. Clinical practice guidelines for the perioperative nutrition, metabolic, and nonsurgical support of patients undergoing bariatric procedures – 2019 update. Endocr Pract. 2019;25(12):1346–1359.`,
    `Sjöström L, Narbro K, Sjöström CD, et al. Effects of bariatric surgery on mortality in Swedish obese subjects. N Engl J Med. 2007;357(8):741–752.`,
    `Schauer PR, Bhatt DL, Kirwan JP, et al. Bariatric surgery versus intensive medical therapy for diabetes – 5-year outcomes. N Engl J Med. 2017;376(7):641–651.`,
    `Salminen P, Helmiö M, Ovaska J, et al. Effect of laparoscopic sleeve gastrectomy vs laparoscopic Roux-en-Y gastric bypass on weight loss at 5 years among patients with morbid obesity: the SLEEVEPASS randomized clinical trial. JAMA. 2018;319(3):241–254.`,
    `Peterli R, Wölnerhanssen BK, Peters T, et al. Effect of laparoscopic sleeve gastrectomy vs laparoscopic Roux-en-Y gastric bypass on weight loss in patients with morbid obesity: the SM-BOSS randomized clinical trial. JAMA. 2018;319(3):255–265.`,
    `Inge TH, Courcoulas AP, Jenkins TM, et al. Weight loss and health status 3 years after bariatric surgery in adolescents. N Engl J Med. 2016;374(2):113–123.`,
    `NCD Risk Factor Collaboration (NCD-RisC). Worldwide trends in underweight and obesity from 1990 to 2022: a pooled analysis of 3663 population-representative studies with 222 million children, adolescents, and adults. Lancet. 2024;403(10431):1027–1050.`,
    `Chukwuonye II, Chuku A, John C, et al. Prevalence of overweight and obesity in adult Nigerians – a systematic review. Diabetes Metab Syndr Obes. 2013;6:43–47.`,
    `Rubino F, Cummings DE, Eckel RH, et al. Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol. 2025;13(3):221–262.`,
    `Shawe J, Ceulemans D, Akhter Z, et al. Pregnancy after bariatric surgery: consensus recommendations for periconception, antenatal and postnatal care. Obes Rev. 2019;20(11):1507–1522.`,
    `National Institute for Health and Care Excellence. Overweight and obesity management. NICE guideline NG246. London: NICE; 2025 (replaces CG189).`,
    `Song AY, Jean RD, Hurwitz DJ, et al. A classification of contour deformities after bariatric weight loss: the Pittsburgh Rating Scale. Plast Reconstr Surg. 2005;116(5):1535–1544.`,
    `Haal S, Guman MSS, Boerlage TCC, et al. Ursodeoxycholic acid for the prevention of symptomatic gallstone disease after bariatric surgery (UPGRADE): a multicentre, double-blind, randomised, placebo-controlled superiority trial. Lancet Gastroenterol Hepatol. 2021.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old woman with a BMI of 36 kg/m² attends the surgical outpatient clinic. She has no diabetes, hypertension or sleep apnoea, and has failed several diets. According to the 2022 ASMBS/IFSO guidance, what is the most appropriate statement about bariatric surgery for her?`,
      options: [
        `She is ineligible because she has no obesity-related comorbidity`,
        `Surgery is recommended at her BMI regardless of comorbidity`,
        `She must first complete six months of documented supervised dieting`,
        `She qualifies only if her BMI rises above 40 kg/m²`,
        `Only an intragastric balloon may be offered at this BMI`,
      ],
      correctAnswer: 1,
      explanation: `The 2022 ASMBS/IFSO indications recommend metabolic and bariatric surgery for adults with BMI of 35 kg/m² or more regardless of comorbidity. The older 1991 NIH criteria would have required comorbidity at this BMI, which is why option A is tempting but outdated. The 2022 statement found no evidence to support mandatory periods of supervised dieting. A BMI above 40 kg/m² is not required, and while an intragastric balloon is one option, it is not the only one.`,
    },
    {
      id: 'q2',
      question: `A 42-year-old man with a BMI of 44 kg/m² is being assessed for bariatric surgery. Endoscopy shows a 4 cm hiatus hernia, grade C oesophagitis and a short segment of Barrett oesophagus. He has type 2 diabetes on metformin. Which operation is most appropriate?`,
      options: [
        `Laparoscopic sleeve gastrectomy`,
        `Laparoscopic adjustable gastric band`,
        `Endoscopic sleeve gastroplasty`,
        `Roux-en-Y gastric bypass with hiatus hernia repair`,
        `One-anastomosis gastric bypass`,
      ],
      correctAnswer: 3,
      explanation: `Roux-en-Y gastric bypass is the bariatric operation of choice when significant reflux, oesophagitis or Barrett oesophagus is present, because it diverts acid and bile away from the oesophagus; it also gives good diabetes outcomes. Sleeve gastrectomy commonly worsens reflux and is relatively contraindicated here. Gastric banding gives poor long-term results. Endoscopic gastroplasty gives modest weight loss. OAGB carries a risk of bile reflux and is avoided in patients with established reflux disease.`,
    },
    {
      id: 'q3',
      question: `On the second day after laparoscopic sleeve gastrectomy, a 35-year-old woman with a BMI of 48 kg/m² has a heart rate of 128 beats per minute, temperature of 37.9 °C and respiratory rate of 24 per minute, and she complains of left shoulder pain. Her abdomen is soft with mild tenderness. What is the most likely diagnosis?`,
      options: [
        `Leak from the proximal staple line near the angle of His`,
        `Postoperative pain inadequately controlled`,
        `Basal atelectasis`,
        `Acute cholecystitis`,
        `Anastomotic stricture`,
      ],
      correctAnswer: 0,
      explanation: `Persistent tachycardia above 120 per minute with fever, tachypnoea and left shoulder tip pain after sleeve gastrectomy is a staple-line leak until proven otherwise, and sleeve leaks classically arise proximally near the angle of His. A soft abdomen is common because obesity masks peritonitis. Atelectasis may cause fever and tachypnoea but does not explain this degree of tachycardia and shoulder pain. Attributing tachycardia to pain is a dangerous error. Cholecystitis is unlikely now, and a sleeve has no anastomosis.`,
    },
    {
      id: 'q4',
      question: `The patient in the previous scenario becomes hypotensive with a heart rate of 140 despite two litres of crystalloid. The hospital CT scanner cannot accommodate her weight. What is the most appropriate next step?`,
      options: [
        `Water-soluble contrast swallow`,
        `Repeat C-reactive protein in 12 hours`,
        `Upper gastrointestinal endoscopy and stent insertion as first-line treatment`,
        `Commence therapeutic heparin for presumed pulmonary embolism`,
        `Continued resuscitation and urgent diagnostic laparoscopy, washout and drainage`,
      ],
      correctAnswer: 4,
      explanation: `An unstable patient with a suspected leak, especially when CT is not possible, needs resuscitation, antibiotics and urgent laparoscopy or laparotomy with washout and wide drainage, usually with distal feeding access. A contrast swallow has low sensitivity and delays treatment. Waiting for more blood tests risks death. Endoscopic stenting is an adjunct in a stable patient after sepsis control, not first-line in shock. Pulmonary embolism is a differential, but empirical anticoagulation in a likely surgical leak is inappropriate.`,
    },
    {
      id: 'q5',
      question: `A 34-year-old woman had a laparoscopic Roux-en-Y gastric bypass two years ago and has lost 45 kg. She presents with her fourth episode in three months of colicky periumbilical and left upper quadrant pain after meals, which settles after a few hours. Blood tests and an abdominal CT are normal. What is the most appropriate management?`,
      options: [
        `Reassurance and a trial of antispasmodics`,
        `Proton pump inhibitor for presumed marginal ulcer`,
        `Diagnostic laparoscopy with reduction of any hernia and closure of mesenteric defects`,
        `Barium follow-through`,
        `Referral to a psychologist for functional abdominal pain`,
      ],
      correctAnswer: 2,
      explanation: `Intermittent postprandial colicky pain after RYGB, particularly after major weight loss, suggests internal hernia through Petersen space or the jejunojejunostomy defect. CT is normal in a significant minority of cases, so diagnostic laparoscopy, reduction and closure of all defects is indicated to prevent strangulation. Reassurance, antispasmodics or a psychological label risk catastrophic bowel infarction. Marginal ulcer causes epigastric pain without this pattern, and a barium study is less sensitive than laparoscopy.`,
    },
    {
      id: 'q6',
      question: `A 29-year-old woman who had a Roux-en-Y gastric bypass 18 months ago reports that, 15 minutes after eating jollof rice and a sweet soft drink, she develops abdominal cramps, bloating, diarrhoea, palpitations, flushing and an urge to lie down. Capillary glucose during an episode is 6.2 mmol/L. What is the most likely diagnosis?`,
      options: [
        `Early dumping syndrome`,
        `Late dumping syndrome`,
        `Insulinoma`,
        `Internal hernia`,
        `Marginal ulcer`,
      ],
      correctAnswer: 0,
      explanation: `Symptoms beginning within 10–30 minutes of a high-sugar meal, with gastrointestinal features and vasomotor symptoms and a normal glucose, are typical of early dumping, caused by rapid entry of hyperosmolar chyme into the jejunum with fluid shift and release of vasoactive peptides. Late dumping occurs 1–3 hours after eating with hypoglycaemia. Insulinoma causes fasting hypoglycaemia. Internal hernia causes colicky pain without vasomotor symptoms. Marginal ulcer causes epigastric pain and bleeding.`,
    },
    {
      id: 'q7',
      question: `Two years after Roux-en-Y gastric bypass, a 41-year-old man has episodes of sweating, tremor and confusion about two hours after meals; one episode occurred while driving. Fasting glucose is normal. Which of the following is the most appropriate initial management?`,
      options: [
        `Distal pancreatectomy`,
        `An oral glucose tolerance test to confirm the diagnosis`,
        `Dietary modification with small low glycaemic index meals, then acarbose if needed`,
        `Immediate reversal of the gastric bypass`,
        `High-dose proton pump inhibitor therapy`,
      ],
      correctAnswer: 2,
      explanation: `Postprandial neuroglycopenia one to three hours after meals, with normal fasting glucose, suggests late dumping or post-bariatric hypoglycaemia from exaggerated GLP-1-driven insulin secretion. First-line management is dietary: small, low glycaemic index meals with controlled carbohydrate. Acarbose is added if needed, and octreotide or diazoxide in refractory cases. Pancreatectomy is no longer recommended. An OGTT may provoke dangerous hypoglycaemia. Bypass reversal is reserved for refractory cases, and PPIs do not address the mechanism.`,
    },
    {
      id: 'q8',
      question: `A 33-year-old woman presents to the emergency department six weeks after a sleeve gastrectomy performed abroad. She has been vomiting persistently for two weeks and is now confused, unsteady on her feet, with nystagmus and bilateral lateral rectus weakness. Which immediate treatment is most important?`,
      options: [
        `Intravenous 10% dextrose`,
        `Urgent upper gastrointestinal endoscopy`,
        `Intramuscular vitamin B12`,
        `Oral multivitamin tablets`,
        `Intravenous high-dose thiamine before any glucose-containing fluid`,
      ],
      correctAnswer: 4,
      explanation: `Confusion, ataxia and ophthalmoplegia after persistent vomiting following bariatric surgery are features of Wernicke encephalopathy from thiamine deficiency. High-dose intravenous thiamine must be given immediately and before glucose, which can precipitate or worsen the encephalopathy. Endoscopy may later look for sleeve stenosis, but thiamine comes first. Vitamin B12 deficiency develops over months to years. Oral multivitamins are inadequate for acute deficiency and will not be absorbed reliably in a vomiting patient.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old woman who had a Roux-en-Y gastric bypass three years ago presents with fatigue and paraesthesia of both feet. Haemoglobin is 9.1 g/dL with a mean cell volume of 108 fL. She stopped all supplements a year ago. Which deficiency best explains her presentation?`,
      options: [
        `Iron deficiency`,
        `Vitamin B12 deficiency`,
        `Vitamin A deficiency`,
        `Zinc deficiency`,
        `Vitamin K deficiency`,
      ],
      correctAnswer: 1,
      explanation: `Macrocytic anaemia with peripheral neuropathy after RYGB strongly suggests vitamin B12 deficiency, caused by reduced acid and intrinsic factor from the small pouch and bypass of the duodenum, worsened by stopping supplements. Iron deficiency is common but causes microcytic anaemia. Vitamin A deficiency causes night blindness. Zinc deficiency causes hair loss, rash and altered taste. Vitamin K deficiency causes coagulopathy. Copper deficiency can mimic B12 deficiency and is a reasonable second test if B12 is normal.`,
    },
    {
      id: 'q10',
      question: `A 52-year-old man with a BMI of 41 kg/m² and type 2 diabetes for 12 years, on insulin 80 units daily, asks which factor best predicts remission of his diabetes after gastric bypass. Which of the following is the strongest predictor of remission?`,
      options: [
        `Higher preoperative BMI`,
        `Male sex`,
        `Presence of diabetic retinopathy`,
        `Shorter duration of diabetes and no insulin requirement`,
        `Older age at surgery`,
      ],
      correctAnswer: 3,
      explanation: `Diabetes remission after metabolic surgery is most likely when the disease is of short duration, insulin is not required and residual beta-cell function is preserved; these variables underpin scores such as DiaRem. A long history and high insulin dose, as in this man, reduce the chance of full remission, although control usually still improves. Higher BMI and male sex are not strong predictors. Retinopathy and older age indicate longer-standing disease and lower remission rates.`,
    },
    {
      id: 'q11',
      question: `A 39-year-old woman had a sleeve gastrectomy four years ago. She has troublesome heartburn and regurgitation despite twice-daily proton pump inhibitor, has regained 10 kg, and endoscopy shows grade C oesophagitis with a small hiatus hernia. What is the most appropriate definitive treatment?`,
      options: [
        `Laparoscopic Nissen fundoplication`,
        `Re-sleeve gastrectomy`,
        `Conversion to Roux-en-Y gastric bypass with hiatal repair`,
        `Placement of an adjustable gastric band over the sleeve`,
        `Conversion to one-anastomosis gastric bypass`,
      ],
      correctAnswer: 2,
      explanation: `Refractory reflux after sleeve gastrectomy is best treated by conversion to Roux-en-Y gastric bypass with repair of any hiatus hernia; it diverts acid and bile and also helps weight regain. Fundoplication is not possible because the fundus has been resected. A re-sleeve would increase intragastric pressure and worsen reflux. Banding over a sleeve is not a standard solution. OAGB risks bile reflux and is avoided in patients with reflux disease.`,
    },
    {
      id: 'q12',
      question: `A 31-year-old woman, eight months after Roux-en-Y gastric bypass, presents with epigastric pain and melaena. She smokes ten cigarettes a day and takes ibuprofen for back pain. Endoscopy shows an ulcer at the gastrojejunostomy. Where is this ulcer most likely to be located and what is the key step in management?`,
      options: [
        `Jejunal side of the anastomosis; stop smoking and NSAIDs and start high-dose PPI`,
        `Excluded gastric remnant; urgent remnant gastrectomy`,
        `Duodenal bulb; Helicobacter pylori eradication alone`,
        `Pouch fundus; endoscopic band ligation`,
        `Jejunojejunostomy; laparoscopic revision`,
      ],
      correctAnswer: 0,
      explanation: `Marginal ulcers form on the jejunal side of the gastrojejunostomy, where acid from the pouch meets unprotected jejunal mucosa. Smoking and NSAIDs are the most important modifiable risk factors, so management is cessation of both, high-dose PPI (opened capsules absorb better), sucralfate and H. pylori eradication if positive. The remnant and duodenum are not visible on a standard endoscopy, and ulcers there do not fit this finding. Band ligation is for varices, and revision is reserved for refractory ulcers.`,
    },
    {
      id: 'q13',
      question: `A 47-year-old woman, one year after Roux-en-Y gastric bypass, presents with right upper quadrant pain, jaundice and a dilated common bile duct containing stones on ultrasound. What is the most appropriate approach to clearing the bile duct?`,
      options: [
        `Standard peroral ERCP with a duodenoscope`,
        `Ursodeoxycholic acid alone`,
        `Percutaneous cholecystostomy only`,
        `Extracorporeal shock wave lithotripsy`,
        `Laparoscopic-assisted transgastric ERCP through the remnant stomach`,
      ],
      correctAnswer: 4,
      explanation: `After RYGB the papilla cannot be reached by a standard duodenoscope because the route passes through the Roux limb and up the biliopancreatic limb. Laparoscopic-assisted transgastric ERCP, in which the duodenoscope is passed through a gastrostomy in the remnant stomach, is a well established solution; EUS-directed transgastric ERCP and laparoscopic bile duct exploration are alternatives. Ursodeoxycholic acid prevents gallstones but will not clear obstructing duct stones. Cholecystostomy does not drain the duct, and lithotripsy is not appropriate first-line treatment.`,
    },
    {
      id: 'q14',
      question: `A 26-year-old woman who had a Roux-en-Y gastric bypass 10 months ago asks about contraception. She has lost 35 kg and wishes to become pregnant in the future. What is the most appropriate advice?`,
      options: [
        `Combined oral contraceptive pill, as absorption is unaffected`,
        `No contraception is needed because fertility is reduced after bypass`,
        `Progestogen-only pill taken at double dose`,
        `A long-acting reversible method such as an intrauterine device or implant, delaying pregnancy until 12–18 months after surgery`,
        `She may conceive now because weight loss is complete`,
      ],
      correctAnswer: 3,
      explanation: `Fertility often improves rapidly after bariatric surgery, and pregnancy is best delayed for 12–18 months, during the phase of rapid weight loss. Oral contraceptive absorption may be unreliable after bypass, so long-acting reversible contraception, such as an intrauterine device or implant, is recommended. Saying fertility is reduced is wrong and leads to unplanned pregnancy. Doubling the dose of a progestogen-only pill is not standard advice. At ten months she is still within the recommended interval.`,
    },
    {
      id: 'q15',
      question: `A 30-year-old woman who had a Roux-en-Y gastric bypass three years ago is 28 weeks pregnant. She presents with severe, colicky upper abdominal pain and vomiting. The obstetric registrar suspects a placental abruption, but the fetal heart rate and uterine tone are normal. What diagnosis must be urgently excluded?`,
      options: [
        `Hyperemesis gravidarum`,
        `Internal hernia with small bowel obstruction`,
        `Acute appendicitis`,
        `Pre-eclampsia with liver capsule distension`,
        `Marginal ulcer perforation`,
      ],
      correctAnswer: 1,
      explanation: `Internal hernia is a recognised and potentially fatal complication of pregnancy after gastric bypass, because the enlarging uterus displaces bowel through mesenteric defects. Colicky upper abdominal pain with vomiting in such a patient demands urgent surgical review and a low threshold for laparoscopy or MRI. Hyperemesis does not cause colicky pain at 28 weeks. Appendicitis and pre-eclampsia are possible but less specific here. Perforated marginal ulcer presents with constant pain and peritonism rather than colic.`,
    },
    {
      id: 'q16',
      question: `A gastric bypass patient is 26 weeks pregnant and needs screening for gestational diabetes. What is the most appropriate method?`,
      options: [
        `Standard 75 g oral glucose tolerance test`,
        `50 g glucose challenge test`,
        `Urine dipstick for glycosuria`,
        `Random venous glucose alone`,
        `Home capillary glucose profiles or continuous glucose monitoring`,
      ],
      correctAnswer: 4,
      explanation: `After gastric bypass, a glucose load can provoke dumping and reactive hypoglycaemia, so oral glucose tolerance tests and glucose challenge tests are avoided. Capillary blood glucose profiles over one to two weeks or continuous glucose monitoring are the recommended alternatives. Urine glycosuria is insensitive in pregnancy, and a single random glucose has poor sensitivity for gestational diabetes. The 75 g OGTT is the strongest distractor because it is standard for other pregnant women.`,
    },
    {
      id: 'q17',
      question: `Which mechanism best explains why glucose control often improves within days of a Roux-en-Y gastric bypass, before significant weight loss has occurred?`,
      options: [
        `Enhanced postprandial GLP-1 secretion combined with acute calorie restriction reducing hepatic insulin resistance`,
        `Malabsorption of glucose in the bypassed duodenum`,
        `Loss of pancreatic beta cells after surgery`,
        `Reduced absorption of oral hypoglycaemic drugs`,
        `Increased ghrelin secretion from the excluded stomach`,
      ],
      correctAnswer: 0,
      explanation: `Early improvement in glucose control after RYGB results from the very low calorie intake of the early postoperative period, which rapidly reduces hepatic fat and insulin resistance, and from rapid nutrient delivery to the distal bowel, which markedly enhances postprandial GLP-1 and insulin secretion. Glucose is not significantly malabsorbed after RYGB. Beta-cell loss would worsen diabetes. Drug absorption changes do not explain improvement. Ghrelin generally falls or is unchanged, and ghrelin is orexigenic rather than glucose-lowering.`,
    },
    {
      id: 'q18',
      question: `A 36-year-old woman with a BMI of 43 kg/m² has Crohn disease of the terminal ileum controlled on azathioprine and is being considered for bariatric surgery. Which operation is most appropriate?`,
      options: [
        `Biliopancreatic diversion with duodenal switch`,
        `Roux-en-Y gastric bypass`,
        `Sleeve gastrectomy`,
        `One-anastomosis gastric bypass`,
        `Single-anastomosis duodenoileal bypass with sleeve`,
      ],
      correctAnswer: 2,
      explanation: `Sleeve gastrectomy leaves the small bowel in continuity and preserves endoscopic access, so it is preferred in inflammatory bowel disease, where future bowel resection may be needed and reliable absorption of immunosuppressants matters. Bypass operations divert and shorten the functional bowel, risk malnutrition if further resection becomes necessary, and complicate future surgery. Duodenal switch and SADI-S use the ileum as the common channel, which is the diseased segment here, making them particularly unsuitable.`,
    },
    {
      id: 'q19',
      question: `Six months after a biliopancreatic diversion with duodenal switch, a 40-year-old man presents with bilateral leg oedema, hair loss and a serum albumin of 22 g/L. He has frequent loose, offensive stools. What is the most likely cause?`,
      options: [
        `Nephrotic syndrome`,
        `Congestive cardiac failure`,
        `Vitamin B12 deficiency`,
        `Protein-calorie malnutrition from malabsorption`,
        `Hypothyroidism`,
      ],
      correctAnswer: 3,
      explanation: `Duodenal switch produces malabsorption of protein and fat because digestion occurs mainly in a short common channel; hypoalbuminaemia, oedema and hair loss with steatorrhoea are typical of protein-calorie malnutrition. Management is high-protein diet, pancreatic enzyme supplements, sometimes parenteral nutrition and occasionally lengthening of the common channel. Nephrotic syndrome and heart failure can cause oedema but not steatorrhoea. B12 deficiency causes anaemia and neuropathy. Hypothyroidism does not cause this degree of hypoalbuminaemia.`,
    },
    {
      id: 'q20',
      question: `A 44-year-old woman with a BMI of 52 kg/m², hypertension and a previous deep vein thrombosis is scheduled for sleeve gastrectomy. Which component of venous thromboembolism prophylaxis is most appropriate?`,
      options: [
        `Prophylactic inferior vena caval filter insertion`,
        `Mechanical and weight-adjusted LMWH prophylaxis with early mobilisation, extended after discharge`,
        `Aspirin 75 mg daily alone`,
        `Graduated stockings alone because she will mobilise early`,
        `No pharmacological prophylaxis because of the risk of staple-line bleeding`,
      ],
      correctAnswer: 1,
      explanation: `Pulmonary embolism is a leading cause of death after bariatric surgery, and this patient is high risk because of super obesity and previous thrombosis. Best practice combines intermittent pneumatic compression, weight-adjusted low-molecular-weight heparin, early mobilisation and extended prophylaxis after discharge, according to local protocol. Prophylactic caval filters are not routinely recommended. Aspirin or stockings alone are inadequate. Bleeding risk does not justify omitting pharmacological prophylaxis in a high-risk patient.`,
    },
    {
      id: 'q21',
      question: `A 37-year-old woman develops progressive dysphagia to solids and vomiting six weeks after a Roux-en-Y gastric bypass. She tolerates liquids. Endoscopy shows a 6 mm gastrojejunal anastomosis that the endoscope cannot pass. What is the most appropriate treatment?`,
      options: [
        `Endoscopic balloon dilatation, repeated if necessary`,
        `Immediate surgical revision of the gastrojejunostomy`,
        `Nasogastric tube insertion and observation`,
        `Proton pump inhibitor alone`,
        `Reversal of the gastric bypass`,
      ],
      correctAnswer: 0,
      explanation: `Gastrojejunal anastomotic stricture typically appears in the first few months after RYGB with progressive solid dysphagia and vomiting. Endoscopic balloon dilatation is effective in most patients, often requiring two or three sessions, with a small perforation risk. Surgical revision is reserved for strictures refractory to repeated dilatation. A nasogastric tube will not treat the stricture and is hazardous. A PPI helps if there is an associated ulcer but does not open a fibrous stricture. Reversal is unnecessary.`,
    },
    {
      id: 'q22',
      question: `A 32-year-old woman has lost 30 kg in the first five months after a sleeve gastrectomy. She is asymptomatic. Which intervention is most appropriate to reduce her risk of a common complication of rapid weight loss?`,
      options: [
        `Prophylactic cholecystectomy`,
        `Cholestyramine`,
        `Omeprazole for six months`,
        `A low-fat diet alone`,
        `Ursodeoxycholic acid for about six months`,
      ],
      correctAnswer: 4,
      explanation: `Rapid weight loss after bariatric surgery increases the lithogenicity of bile and reduces gallbladder motility, and gallstones form in a substantial proportion of patients. Ursodeoxycholic acid, commonly 500–600 mg daily for about six months, reduces gallstone formation, although its effect on symptomatic disease is less certain. Routine prophylactic cholecystectomy is no longer recommended in asymptomatic patients. Cholestyramine binds bile acids and does not prevent stones. Omeprazole does not affect gallstone formation, and a low-fat diet may further reduce gallbladder emptying.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old patient with a BMI of 55 kg/m² undergoes a six-hour revisional bariatric operation. On the first postoperative day, he complains of severe buttock pain and passes dark urine. What investigation is most useful to confirm the likely diagnosis?`,
      options: [
        `CT of the abdomen with oral contrast`,
        `Lumbar spine MRI`,
        `Serum creatine kinase`,
        `Urine culture`,
        `Doppler ultrasound of the leg veins`,
      ],
      correctAnswer: 2,
      explanation: `Prolonged operations in super obese patients can cause rhabdomyolysis of the gluteal and lumbar muscles from pressure. Buttock pain with dark urine (myoglobinuria) is typical, and a markedly raised creatine kinase confirms the diagnosis; aggressive intravenous fluids protect the kidneys. CT is used for suspected leak but does not diagnose rhabdomyolysis. Spinal MRI would not explain dark urine. Urine culture looks for infection, and leg Doppler assesses deep vein thrombosis, which does not cause myoglobinuria.`,
    },
    {
      id: 'q24',
      question: `A 16-year-old girl with a BMI of 47 kg/m², sleep apnoea and type 2 diabetes has failed a structured paediatric lifestyle programme. Her parents ask about surgery. What is the most appropriate response?`,
      options: [
        `Surgery is contraindicated until she reaches 18 years`,
        `She may be considered for metabolic and bariatric surgery in a specialist adolescent programme`,
        `Surgery is possible only after her growth plates have fused on X-ray`,
        `Only an adjustable gastric band is permitted in adolescents`,
        `She should first receive two years of intragastric balloon treatment`,
      ],
      correctAnswer: 1,
      explanation: `Current ASMBS and American Academy of Pediatrics guidance supports metabolic and bariatric surgery for adolescents with severe obesity and significant comorbidity, delivered in a specialised multidisciplinary adolescent programme. Teen-LABS showed durable weight loss and high diabetes remission in adolescents. There is no requirement to wait until 18 or for skeletal maturity to be confirmed radiologically. Adjustable bands are rarely used because of poor results, and sleeve gastrectomy is the commonest adolescent operation. A balloon is not a mandatory first step.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old trader in Enugu with a BMI of 42 kg/m² and poorly controlled diabetes wants bariatric surgery. He lives 300 km from the nearest bariatric centre, cannot attend regular follow-up and has limited money for supplements. Which operation would be least appropriate for him?`,
      options: [
        `Sleeve gastrectomy`,
        `Standard Roux-en-Y gastric bypass`,
        `One-anastomosis gastric bypass with a 150 cm biliopancreatic limb`,
        `Biliopancreatic diversion with duodenal switch`,
        `Endoscopic sleeve gastroplasty`,
      ],
      correctAnswer: 3,
      explanation: `Duodenal switch gives the greatest weight loss and diabetes remission but causes the most severe deficiencies of protein, iron, calcium and fat-soluble vitamins, and depends on lifelong supplements and close monitoring. For a patient who cannot attend follow-up or afford supplements, it is the least appropriate choice and could cause severe malnutrition. Sleeve gastrectomy and a standard RYGB carry lower nutritional risk. OAGB with a moderate limb carries some malnutrition risk but less than a duodenal switch, and endoscopic gastroplasty is safe though less effective.`,
    },
  ],
};

export default article;
