import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Primary Hyperparathyroidism: Diagnosis, Localisation and Parathyroidectomy`,

  overview: `Primary hyperparathyroidism (PHPT) is the commonest cause of hypercalcaemia in ambulant patients and, after diabetes mellitus and thyroid disease, one of the commonest endocrine disorders seen in adult practice. It results from autonomous, inappropriately high secretion of parathyroid hormone (PTH) by one or more abnormal parathyroid glands. In most cases the cause is a single benign adenoma, and removal of that gland cures the patient permanently. Few operations in surgery offer such a reliable biochemical cure for a chronic disease.

The face of the disease depends heavily on where it is seen. In North America, Western Europe and parts of Asia, routine measurement of serum calcium on multichannel analysers transformed PHPT from a disease of bones and stones into a largely asymptomatic, biochemically discovered condition of post-menopausal women. In much of sub-Saharan Africa, including Nigeria, the published experience is mostly small hospital series and case reports, and these describe a very different picture: patients who present late, with severe skeletal disease (brown tumours, pathological fractures, bone pain), renal stones, very high PTH concentrations, large adenomas and coexisting vitamin D deficiency. Some of these patients first reach an orthopaedic surgeon with a lytic bone lesion that is biopsied as a giant cell tumour before anyone measures the calcium. Such patients are also at greatest risk of severe postoperative hungry bone syndrome.

This lecture covers the definition and causes of PHPT, the embryology and surgical anatomy of the parathyroid glands, the physiology of calcium regulation, clinical presentation, the biochemical diagnosis and its pitfalls (above all familial hypocalciuric hypercalcaemia and vitamin D deficiency), the indications for surgery, preoperative localisation, the conduct of bilateral and focused parathyroidectomy, multigland disease, hereditary syndromes, parathyroid carcinoma, hypercalcaemic crisis, postoperative care and complications, persistent and recurrent disease, special groups, and practice where sestamibi scanning and intraoperative PTH assays are unavailable. Secondary and tertiary hyperparathyroidism of chronic kidney disease, thyroid surgery and the multiple endocrine neoplasia syndromes are treated in more depth in neighbouring library articles; they appear here only where they shape the management of primary disease. The core of the lecture is pitched at the final MBBS examination; the subsections on localisation strategy, intraoperative decision making, reoperation and hereditary disease are aimed at senior residents preparing for the WACS and NPMCN fellowship examinations.`,

  learningObjectives: [
    `Define primary, secondary, tertiary and normocalcaemic hyperparathyroidism and list the pathological causes of primary disease with their approximate frequencies.`,
    `Describe the embryology and surgical anatomy of the superior and inferior parathyroid glands, including their relationship to the recurrent laryngeal nerve and their common ectopic sites.`,
    `Make a secure biochemical diagnosis of primary hyperparathyroidism, interpret the calcium–PTH relationship, and exclude familial hypocalciuric hypercalcaemia, drug causes and vitamin D deficiency.`,
    `State the current indications for parathyroidectomy in symptomatic and asymptomatic disease and outline medical management for patients who are not operated on.`,
    `Compare the localisation studies (ultrasound, sestamibi with SPECT/CT, four-dimensional CT, fluorocholine PET/CT) and explain why localisation is not diagnosis.`,
    `Describe the steps of bilateral neck exploration and focused parathyroidectomy, the role and interpretation of intraoperative PTH monitoring, and a systematic search for a missing gland.`,
    `Recognise and manage hypercalcaemic crisis, postoperative hypocalcaemia and hungry bone syndrome, and define persistent and recurrent hyperparathyroidism.`,
    `Adapt the diagnosis and surgical management of primary hyperparathyroidism to pregnancy, childhood, hereditary syndromes, parathyroid carcinoma and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Causes and Epidemiology`,
      content: `**Primary hyperparathyroidism** is hypercalcaemia (or, in the normocalcaemic variant, a persistently raised PTH) caused by autonomous PTH secretion from intrinsically abnormal parathyroid tissue. The defining biochemical feature is a PTH concentration that is raised, or inappropriately within the reference range, in the presence of a raised serum calcium. In health, hypercalcaemia should suppress PTH almost completely.

It must be distinguished from secondary and tertiary hyperparathyroidism, in which the glands respond to an external stimulus, and from the conditions in which PTH is appropriately suppressed by hypercalcaemia of another cause.`,
      subsections: [
        {
          title: `Types of hyperparathyroidism`,
          content: `| Type | Mechanism | Serum calcium | PTH | Typical setting |
|---|---|---|---|---|
| Primary | Autonomous gland (adenoma, hyperplasia, carcinoma) | High (or normal in normocalcaemic PHPT) | High or inappropriately normal | Post-menopausal women, hereditary syndromes |
| Secondary | Appropriate response to low calcium or vitamin D, or high phosphate | Low or normal | High | Chronic kidney disease, vitamin D deficiency, malabsorption |
| Tertiary | Autonomy develops after long-standing secondary stimulation | High | High | Long-term dialysis, after renal transplantation |
| Normocalcaemic primary | Early or mild primary disease | Normal (total and ionised) | High | Found during osteoporosis or stone work-up |

The distinction matters because secondary hyperparathyroidism is treated by correcting its cause, whereas primary and tertiary disease are cured only by removing abnormal parathyroid tissue.`,
        },
        {
          title: `Pathological causes of primary disease`,
          content: `| Pathology | Approximate frequency | Comment |
|---|---|---|
| Single adenoma | 80–85% | Usually one enlarged gland with three normal or suppressed glands |
| Multigland hyperplasia | 10–15% | All four glands enlarged, often asymmetrically; typical of MEN syndromes and lithium |
| Double adenoma | 2–5% | Two enlarged glands, two normal; its existence as a separate entity is debated |
| Parathyroid carcinoma | Less than 1% | Severe hypercalcaemia, very high PTH, palpable mass; strongly associated with CDC73 mutation |

Most adenomas are sporadic. Recognised molecular events include overexpression of cyclin D1 (the PRAD1 oncogene, from a rearrangement that places it under the control of the PTH gene promoter) and somatic inactivation of the MEN1 gene. Risk factors include previous low-dose neck irradiation in childhood, long-term lithium therapy and, possibly, long-term thiazide use, although thiazides more often unmask existing disease than cause it.`,
        },
        {
          title: `Epidemiology: global and African`,
          content: `In high-income countries the prevalence of PHPT in adults is roughly 1–7 per 1,000, rising with age. Women are affected about two to three times as often as men, and incidence peaks after the menopause. Most patients there are diagnosed incidentally from a routine biochemical profile, and around four out of five have no classic symptoms at diagnosis.

There are no reliable population-based figures for Nigeria or West Africa. Published series from Nigerian, Ghanaian, South African and other African centres are small and hospital-based, and consistently describe:

- predominantly symptomatic disease, with bone pain, deformity and pathological fractures;
- brown tumours, sometimes multiple, mistaken for primary bone tumours or metastases;
- renal stones, nephrocalcinosis and renal impairment at presentation;
- markedly raised PTH and alkaline phosphatase, with large, easily palpable or ultrasound-visible adenomas;
- frequent coexisting vitamin D deficiency, which worsens bone disease and the risk of hungry bone syndrome.

The low apparent incidence in our setting almost certainly reflects under-diagnosis, because serum calcium is rarely measured routinely and PTH assays are expensive and not universally available, rather than a true rarity of the disease. The practical lesson is to measure calcium in every patient with renal stones, unexplained bone pain, lytic bone lesions, pancreatitis, peptic ulcer disease resistant to treatment, or unexplained polyuria and fatigue.`,
        },
      ],
    },
    {
      title: `Embryology and Surgical Anatomy`,
      content: `Successful parathyroid surgery is an exercise in applied embryology. Knowing where each gland starts and how far it travels tells the surgeon where it is likely to be, where it may hide, and which side of the recurrent laryngeal nerve (RLN) to look on.

Most people have four parathyroid glands, two superior and two inferior. Normal glands are yellow-brown to tan, flat and oval, about 5 × 3 × 1 mm, and weigh about 30–50 mg each. An adenoma is typically darker (reddish-brown), firmer, more rounded and often weighs 300 mg to several grams. About 3% of people have fewer than four identifiable glands and about 13% have supernumerary glands in anatomical studies, most often in the thymus or thyrothymic ligament.`,
      subsections: [
        {
          title: `Embryological origin and descent`,
          content: `| Feature | Superior glands | Inferior glands |
|---|---|---|
| Origin | Fourth pharyngeal pouch | Third pharyngeal pouch (with the thymus) |
| Descent | Short; travel with the thyroid lateral lobes | Long; travel with the thymus towards the mediastinum |
| Position | Relatively constant | Highly variable |
| Usual site | Dorsal surface of upper thyroid lobe, near the cricothyroid junction, about 1 cm above the crossing of the inferior thyroid artery and RLN | Near the lower pole of the thyroid, within 1 cm of where the inferior thyroid artery enters the gland |
| Relation to RLN | Dorsal (posterior and deep) to the plane of the nerve | Ventral (anterior and superficial) to the plane of the nerve |
| Common ectopic sites | Tracheo-oesophageal groove, retro-oesophageal and retropharyngeal space, posterior superior mediastinum | Thyrothymic ligament, cervical thymus, anterior mediastinum, carotid sheath, undescended near the carotid bifurcation, intrathyroidal |

Because the third pouch derivatives (inferior parathyroid and thymus) cross the fourth pouch derivatives (superior parathyroid) during descent, the inferior gland ends up below the superior gland despite starting higher. A superior gland that enlarges as an adenoma tends to fall backwards and downwards along the tracheo-oesophageal groove under gravity and the pull of swallowing, and may come to lie below the inferior thyroid artery, where it can be mistaken for an inferior gland. Its origin, posterior to the RLN plane, is the clue.`,
        },
        {
          title: `Blood supply and the nerve`,
          content: `Both superior and inferior glands are usually supplied by branches of the **inferior thyroid artery**; the superior gland sometimes receives supply from the superior thyroid artery or an anastomosis between the two. Each gland has a small hilar vessel, and preserving this pedicle is the key to preserving function. Venous drainage is to the thyroid venous plexus.

The RLN runs in or near the tracheo-oesophageal groove and is intimately related to both glands. The right nerve, hooking around the subclavian artery, runs more obliquely than the left, which hooks around the aortic arch and runs more vertically in the groove. A non-recurrent right laryngeal nerve occurs in fewer than 1% of people, almost always with an aberrant right subclavian artery (arteria lusoria), and is at particular risk.

Symmetry is a useful guide: superior glands are mirror images in about 80% of people and inferior glands in about 70%. When three glands have been found, the position of the contralateral partner is the best predictor of where the fourth is hiding.`,
        },
      ],
    },
    {
      title: `Calcium Physiology and Pathophysiology`,
      content: `About 99% of body calcium is in bone. Of the calcium in plasma, roughly 45–50% is ionised and biologically active, about 40% is bound to albumin, and the rest is complexed with anions such as citrate and phosphate. The normal total serum calcium is approximately 2.20–2.60 mmol/L (8.8–10.4 mg/dL; multiply mg/dL by 0.25 to obtain mmol/L), and the ionised calcium about 1.10–1.30 mmol/L, though each laboratory sets its own reference ranges.

Parathyroid cells sense extracellular ionised calcium through the **calcium-sensing receptor (CaSR)**, a G protein-coupled receptor. A fall in ionised calcium increases PTH secretion within seconds; a rise suppresses it. PTH has a half-life of only 3–5 minutes, which is the physiological basis of intraoperative PTH monitoring.`,
      subsections: [
        {
          title: `Actions of PTH`,
          content: `PTH, an 84-amino-acid peptide, raises serum calcium and lowers serum phosphate through several actions:

- **Bone:** stimulates osteoblasts to express RANKL, which activates osteoclasts and releases calcium and phosphate from bone. Continuous high PTH is catabolic, especially to cortical bone; intermittent PTH (as in teriparatide therapy) is anabolic.
- **Kidney, distal tubule:** increases calcium reabsorption.
- **Kidney, proximal tubule:** inhibits phosphate reabsorption (phosphaturia) and bicarbonate reabsorption, producing a mild hyperchloraemic acidosis.
- **Kidney, 1-alpha hydroxylase:** increases conversion of 25-hydroxyvitamin D to 1,25-dihydroxyvitamin D (calcitriol), which raises intestinal calcium and phosphate absorption.

In PHPT the set point of the abnormal parathyroid cells is shifted: they continue to secrete PTH at calcium concentrations that would normally suppress it. The result is hypercalcaemia, low or low-normal phosphate, raised calcitriol, increased bone turnover and increased filtered calcium. Although PTH increases tubular reabsorption of calcium, the filtered load is so high that urinary calcium excretion usually rises, causing hypercalciuria, stones and nephrocalcinosis.`,
        },
        {
          title: `Why vitamin D deficiency matters`,
          content: `Vitamin D deficiency is common in PHPT and is very common in African patients with the disease, partly because of dietary factors and limited sun exposure among those who are housebound with bone pain, and partly because high PTH accelerates conversion of 25-hydroxyvitamin D to its active form and its catabolism.

Coexisting deficiency has several consequences:

- it drives PTH even higher and worsens bone disease (a mixture of osteitis fibrosa and osteomalacia);
- it may mask hypercalcaemia, so serum calcium is only mildly raised or even normal despite florid disease;
- it makes secondary hyperparathyroidism a key differential of normocalcaemic PHPT;
- it increases the risk and severity of postoperative hungry bone syndrome;
- it contributes to the raised PTH seen in some patients after successful parathyroidectomy.

Current guidance recommends measuring 25-hydroxyvitamin D in every patient and cautiously repleting it before surgery, aiming for at least 50 nmol/L (20 ng/mL); some guidelines aim for 75 nmol/L (30 ng/mL). Repletion with standard doses of cholecalciferol does not usually worsen hypercalcaemia, but serum and urinary calcium should be rechecked during treatment.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `The traditional mnemonic, **bones, stones, abdominal groans and psychic moans**, describes the classic symptomatic disease that is still the usual presentation in Nigeria. In high-income settings, most patients are discovered from an incidental raised calcium and have either no symptoms or non-specific ones such as fatigue, low mood and poor concentration, which often improve after surgery even when the patient did not recognise them beforehand.`,
      subsections: [
        {
          title: `Skeletal disease`,
          content: `- **Osteoporosis** is the commonest skeletal manifestation in modern series. PTH excess preferentially affects cortical bone, so bone density is characteristically lowest at the distal one-third of the radius and best preserved at the lumbar spine, although vertebral fracture risk is still increased.
- **Osteitis fibrosa cystica** is the classic, severe form. Radiological signs include subperiosteal resorption on the radial aspect of the middle phalanges of the index and middle fingers, tapering of the distal clavicles, a salt-and-pepper (pepperpot) skull, loss of the lamina dura around the teeth, and bone cysts.
- **Brown tumours** are lytic, expansile lesions of osteoclasts and fibrous stroma, coloured brown by haemosiderin. They occur in the jaw, pelvis, ribs and long bones. Histologically they are indistinguishable from giant cell tumours or giant cell granulomas, so the diagnosis depends on biochemistry. Most regress after parathyroidectomy.
- **Pathological fractures**, bone pain and deformity, which are common presenting features in African series.
- **Chondrocalcinosis** and pseudogout, from calcium pyrophosphate deposition.`,
        },
        {
          title: `Renal, gastrointestinal and other features`,
          content: `| System | Manifestations |
|---|---|
| Renal | Nephrolithiasis (calcium oxalate or phosphate stones), nephrocalcinosis, reduced GFR, polyuria and polydipsia (nephrogenic diabetes insipidus from hypercalcaemia), renal tubular acidosis |
| Gastrointestinal | Anorexia, nausea, constipation, peptic ulcer disease (calcium stimulates gastrin; consider MEN1 if a gastrinoma coexists), acute pancreatitis |
| Neuropsychiatric | Fatigue, depression, anxiety, poor concentration and memory, confusion, and coma in severe hypercalcaemia |
| Neuromuscular | Proximal muscle weakness, generalised aches |
| Cardiovascular | Hypertension, shortened QT interval, arrhythmias in severe hypercalcaemia, valvular and myocardial calcification |
| Other | Band keratopathy (calcium deposition at the corneal limbus), pruritus, gout |

About 15–20% of patients with PHPT have renal stones in modern series, and PHPT is found in a small but important proportion of all patients with calcium stones. Every patient presenting with a calcium stone should have serum calcium measured.

A palpable neck mass is unusual with a benign adenoma, which is soft and lies deep to the thyroid. A firm, palpable mass in a patient with severe hypercalcaemia should raise suspicion of carcinoma, although the large adenomas seen in late-presenting African patients can occasionally be felt.`,
        },
        {
          title: `Hypercalcaemic crisis`,
          content: `Hypercalcaemic (parathyroid) crisis is severe hypercalcaemia, usually above 3.5 mmol/L (14 mg/dL), with acute features: profound dehydration, vomiting, confusion progressing to coma, acute kidney injury, pancreatitis and arrhythmias. It is often precipitated by an intercurrent illness, vomiting, immobilisation or thiazide use. A vicious cycle develops: hypercalcaemia causes polyuria and vomiting, which cause dehydration, which reduces calcium excretion and raises calcium further.

Crisis is a medical emergency with appreciable mortality. It may be the first presentation of an adenoma, and it is a recognised presentation of parathyroid carcinoma. Management is described in the section on medical management.`,
        },
      ],
    },
    {
      title: `Biochemical Diagnosis`,
      content: `The diagnosis of PHPT is **biochemical**. Imaging is used only to plan surgery once the diagnosis is secure. The essential finding is hypercalcaemia with a PTH that is raised or inappropriately normal (in the upper half of the reference range despite a raised calcium).`,
      subsections: [
        {
          title: `Confirming hypercalcaemia`,
          content: `1. Repeat the calcium at least once, ideally taken without prolonged tourniquet use and with the patient fasting, because venous stasis and haemoconcentration raise total calcium.
2. Correct for albumin. A widely used approximation is corrected calcium (mmol/L) = measured calcium + 0.02 × (40 − albumin in g/L). Correction is unreliable in severe illness, extremes of albumin and acid–base disturbance; measure ionised calcium when available.
3. Remember that a high paraprotein (myeloma) can raise total calcium without raising ionised calcium.
4. Check renal function, phosphate, magnesium and alkaline phosphatase at the same time.`,
        },
        {
          title: `Interpreting PTH against calcium`,
          content: `| Calcium | PTH | Interpretation |
|---|---|---|
| High | High | Primary hyperparathyroidism, tertiary hyperparathyroidism, lithium, FHH (usually only mildly raised PTH) |
| High | Upper half of normal | Inappropriately normal: consistent with PHPT or FHH |
| High | Low or suppressed | Non-parathyroid cause: malignancy (PTHrP or bone metastases), myeloma, granulomatous disease, vitamin D or A toxicity, thyrotoxicosis, immobilisation, milk–alkali syndrome, adrenal insufficiency |
| Normal | High | Secondary hyperparathyroidism (vitamin D deficiency, CKD, malabsorption, hypercalciuria) or normocalcaemic PHPT |
| Low | High | Secondary hyperparathyroidism; pseudohypoparathyroidism |

Use an intact PTH assay. In Nigeria, PTH samples may need to be sent to a reference laboratory: they must be separated promptly and kept cold, or collected in EDTA, because PTH degrades in whole blood at room temperature and a falsely low result may wrongly exclude PHPT.`,
        },
        {
          title: `Excluding FHH and drug causes`,
          content: `**Familial hypocalciuric hypercalcaemia (FHH)** is an autosomal dominant condition, most often from inactivating mutations of CASR (FHH type 1), less often GNA11 or AP2S1 (FHH types 2 and 3). The set point for calcium is raised, giving lifelong, mild, asymptomatic hypercalcaemia with normal or mildly raised PTH and low urinary calcium. It is benign, and parathyroidectomy does not cure it. Operating on FHH is a classic and avoidable error.

The screening test is the **calcium/creatinine clearance ratio (CCCR)** from a 24-hour urine collection with a simultaneous serum sample:

CCCR = (urine calcium × serum creatinine) ÷ (serum calcium × urine creatinine), all in the same units.

- A ratio below 0.01 strongly suggests FHH.
- A ratio above 0.02 favours PHPT.
- Values between 0.01 and 0.02 are indeterminate; consider genetic testing and testing of first-degree relatives.

Low urinary calcium also occurs in vitamin D deficiency, thiazide use, low calcium intake and renal impairment, so correct these before interpreting the result. A family history of mild hypercalcaemia or failed neck exploration in relatives, and hypercalcaemia documented from childhood, point towards FHH.

**Drugs:** thiazides reduce urinary calcium excretion and can raise serum calcium; stop them, if safe to do so, and recheck after about 2–3 months (if calcium and PTH remain high, PHPT is present). Lithium raises the calcium set point; where it cannot be stopped, the decision to operate is made with the psychiatrist.`,
        },
        {
          title: `Completing the work-up`,
          content: `Once the diagnosis is made, the work-up assesses end-organ effects and looks for hereditary disease:

- 25-hydroxyvitamin D, phosphate, magnesium, alkaline phosphatase and eGFR;
- 24-hour urinary calcium (also needed for the CCCR and the surgical indication);
- renal ultrasound or low-dose CT of the kidneys for stones and nephrocalcinosis;
- bone densitometry (DXA) at the lumbar spine, hip and distal one-third of the radius, plus vertebral imaging where available;
- plain radiographs of painful bones, hands and skull when osteitis fibrosa is suspected;
- serum electrolytes: a chloride to phosphate ratio above about 33 (both in mg/dL) supports PHPT, a cheap clue when PTH is delayed.

Consider genetic testing (and screening for MEN1 or MEN2A) if the patient is younger than about 30–40 years, has multigland disease, a family history of hypercalcaemia or endocrine tumours, parathyroid carcinoma or atypical parathyroid tumour, or recurrence after surgery.`,
        },
        {
          title: `Normocalcaemic PHPT: definition`,
          content: `Normocalcaemic PHPT is diagnosed when PTH is persistently raised with consistently normal total and ionised calcium, after every secondary cause has been excluded. It is most often found during the investigation of osteoporosis or kidney stones. It is a diagnosis of exclusion and should not be made in a patient with vitamin D deficiency, an eGFR below 60 mL/min/1.73 m², malabsorption (including after bariatric surgery), renal hypercalciuria or treatment with drugs that raise PTH (thiazides, loop diuretics, lithium, bisphosphonates, denosumab, anticonvulsants).`,
        },
        {
          title: `Practical approach to normocalcaemic PHPT`,
          content: `1. Replete vitamin D and recheck PTH and calcium after about 3 months of repletion.
2. Check renal function and 24-hour urinary calcium.
3. Measure ionised calcium on at least two occasions.
4. If PTH remains high with normal calcium, follow the patient; a proportion will develop hypercalcaemia over time.
5. Consider surgery only for patients with clear end-organ disease (stones, fractures, osteoporosis) and preferably positive localisation, recognising that multigland disease is more common in this group and cure rates are lower than in classic PHPT.

Imaging must never be used to make the diagnosis. Positive sestamibi uptake in a patient with secondary hyperparathyroidism does not convert it into a surgical problem.`,
        },
        {
          title: `Other presentations to recognise`,
          content: `- **Brown tumour presenting to orthopaedics or maxillofacial surgery.** A jaw or long-bone lytic lesion biopsied as a giant cell lesion should prompt measurement of calcium and PTH before curettage, excision or amputation is planned.
- **Pancreatitis without gallstones or alcohol.** Measure calcium once the acute phase settles, as calcium may be falsely low during acute pancreatitis.
- **Recurrent renal stones,** especially calcium phosphate stones, in a young adult.
- **Pregnancy complications,** including hyperemesis, pancreatitis and recurrent miscarriage, or unexplained neonatal hypocalcaemic tetany in the baby.
- **Neuropsychiatric illness** in an older adult, where the hypercalcaemia is found only when a full biochemical profile is sent.`,
        },
      ],
    },
    {
      title: `Indications for Parathyroidectomy`,
      content: `Parathyroidectomy is the only definitive treatment. It cures over 95% of patients in experienced hands, reduces stone formation, improves bone density, reduces fracture risk, and in many patients improves fatigue, mood and quality of life. All symptomatic patients should be offered surgery unless they are unfit or decline.

For **asymptomatic** patients, international guidelines define criteria for recommending surgery. The Fifth International Workshop on Asymptomatic Primary Hyperparathyroidism (2022) recommends surgery if any of the following is present.`,
      subsections: [
        {
          title: `Fifth International Workshop criteria`,
          content: `| Domain | Indication for surgery |
|---|---|
| Serum calcium | More than 0.25 mmol/L (1 mg/dL) above the upper limit of normal |
| Skeletal | T-score of −2.5 or lower at lumbar spine, total hip, femoral neck or distal one-third radius; or vertebral fracture on imaging; or a fragility fracture |
| Renal | eGFR below 60 mL/min/1.73 m²; or nephrolithiasis or nephrocalcinosis on imaging; or 24-hour urinary calcium above about 250 mg/day (6.25 mmol/day) in women or 300 mg/day (7.5 mmol/day) in men, with consideration of stone risk |
| Age | Younger than 50 years |
| Other | Patients in whom regular surveillance is not possible or not wanted (carried over from the 2014 Fourth Workshop) |

The workshop also states that surgery remains an appropriate option for a patient who meets none of these criteria, provided there is no contraindication. The American Association of Endocrine Surgeons (AAES) guideline of 2016 goes further: it advises that parathyroidectomy is appropriate for all patients with biochemically confirmed PHPT who have no contraindication, because surgery is more cost-effective than lifelong surveillance and may improve neurocognitive symptoms. The two positions differ mainly in the patient who meets no criteria, in whom an informed, shared decision is made.`,
        },
        {
          title: `Applying the criteria in Nigeria`,
          content: `In practice, the overwhelming majority of Nigerian patients meet at least one criterion at presentation, often several. Additional local considerations strengthen the case for surgery:

- surveillance requires repeated calcium, creatinine, DXA and renal imaging over many years, which is costly and often impractical;
- DXA is not widely available, so skeletal criteria may be judged on clinical and radiological grounds;
- long-term drug therapy (cinacalcet, bisphosphonates) is expensive and does not cure the disease;
- patients lost to follow-up may return with fractures, stones or crisis.

The main relative contraindications are severe comorbidity making anaesthesia unsafe, limited life expectancy, and inability to make the diagnosis securely (for example, an indeterminate CCCR with a family history suggestive of FHH). Lack of positive localisation is **not** a contraindication to surgery; it simply means that bilateral exploration is required.`,
        },
      ],
    },
    {
      title: `Preoperative Localisation`,
      content: `Localisation studies are used to choose the operation, not to make the diagnosis. Their purpose is to identify the patient with a single adenoma in whom a focused operation is safe, to warn of ectopic or multigland disease, and to detect thyroid pathology that should be dealt with at the same operation. An experienced surgeon can cure most patients with bilateral exploration and no imaging at all, but good imaging shortens operations, reduces dissection and is essential before any reoperation.`,
      subsections: [
        {
          title: `Comparison of localisation studies`,
          content: `| Study | Strengths | Limitations | Practical role |
|---|---|---|---|
| Neck ultrasound | Cheap, widely available, no radiation; assesses thyroid nodules; can be done by the surgeon | Operator dependent; misses retro-oesophageal, retrotracheal and mediastinal glands; less sensitive for small glands and in obese necks | First-line study in almost every setting |
| Tc-99m sestamibi (dual phase, ideally with SPECT/CT) | Functional; detects ectopic and mediastinal adenomas; SPECT/CT gives anatomical detail | Less sensitive for multigland disease and small adenomas; thyroid nodules cause false positives; limited availability | Standard functional study where available |
| Four-dimensional CT (4D-CT) | High sensitivity; precise anatomy; helpful when other studies are negative and before reoperation | Radiation dose to the thyroid; iodinated contrast; requires protocol and expert radiologist | Second-line or reoperative study |
| 18F-fluorocholine PET/CT | Highest reported sensitivity, including for small and multiple glands | Expensive, very limited availability | Second-line where available |
| MRI | No ionising radiation | Lower resolution; motion artefact | Selected cases, pregnancy (non-contrast) |
| Selective venous sampling for PTH | Lateralises disease when all imaging fails | Invasive, technically demanding | Reoperation only |

Sestamibi is taken up by mitochondria-rich cells. Thyroid tissue washes out the tracer faster than parathyroid tissue, so on the delayed (about 2-hour) image a persistent focus suggests a parathyroid adenoma.`,
        },
        {
          title: `Concordance and choosing the operation`,
          content: `- **Concordant localisation** (for example ultrasound and sestamibi agreeing on one gland) has a high positive predictive value for a single adenoma and supports a focused parathyroidectomy, ideally confirmed by intraoperative PTH.
- **Discordant or negative imaging** suggests multigland disease, an ectopic gland or a small adenoma, and the patient should be planned for bilateral exploration by an experienced surgeon.
- **Hereditary disease** (MEN1, MEN2A, HPT-JT) and lithium-associated disease are multiglandular until proven otherwise, so a planned bilateral exploration is indicated regardless of imaging.
- **Coexisting thyroid disease** such as a suspicious nodule should be assessed with ultrasound and fine-needle aspiration of the thyroid, and dealt with at the same operation if indicated.

Do not perform fine-needle aspiration of a suspected parathyroid lesion as routine: it can cause fibrosis that makes surgery difficult and mimics carcinoma histologically, and it risks seeding if the lesion is a carcinoma. Aspiration with PTH measurement in the washout is reserved for selected reoperative cases where the nature of a lesion is uncertain.`,
        },
      ],
    },
    {
      title: `Operative Management`,
      content: `Parathyroidectomy should be done by a surgeon who performs it regularly; cure rates and complication rates are clearly related to surgeon volume. The operation is usually performed under general anaesthesia, although focused operations can be done under local anaesthesia with a cervical plexus block in frail patients.

Two strategies are used: **bilateral neck exploration (BNE)**, the traditional gold standard, in which all four glands are identified and only abnormal ones removed; and **focused (minimally invasive) parathyroidectomy (MIP)**, in which only the localised gland is removed through a small incision, with biochemical confirmation of cure. In experienced hands, both achieve cure rates above 95% when used in appropriately selected patients.`,
      subsections: [
        {
          title: `Bilateral neck exploration: key steps`,
          content: `1. Position the patient supine with the neck extended on a shoulder roll and the head supported on a ring.
2. Make a transverse skin crease (collar) incision about two fingerbreadths above the sternal notch; raise subplatysmal flaps.
3. Divide the investing fascia in the midline and retract the strap muscles laterally.
4. Mobilise the thyroid lobe medially, dividing the middle thyroid vein, to expose the tracheo-oesophageal groove.
5. Identify the recurrent laryngeal nerve and the inferior thyroid artery; keep the dissection in a bloodless field, because blood stains the fat and hides the glands.
6. Look for the superior gland dorsal to the nerve plane, near the cricothyroid junction, and the inferior gland ventral to the nerve near the lower pole.
7. Explore the opposite side in the same way, and assess all four glands for size, colour and consistency before excising any of them.
8. Excise the abnormal gland(s) by dividing the vascular pedicle close to the gland, avoiding rupture of the capsule, which can cause parathyromatosis.
9. Send excised tissue for frozen section if there is any doubt that it is parathyroid, and weigh each gland.
10. Mark the position of any remaining normal glands with a non-absorbable suture or clip if a reoperation is possible.
11. Ensure haemostasis, close the strap muscles and platysma, and close the skin; a drain is not routinely needed.

Normal glands should be handled minimally. A biopsy of a normal gland, practised in the past to prove its identity, can devascularise it and is no longer routine.`,
        },
        {
          title: `Focused parathyroidectomy`,
          content: `Focused parathyroidectomy is suitable when preoperative imaging is concordant for a single adenoma and there is no suspicion of hereditary or multigland disease. A 2–3 cm incision is placed over the adenoma (central or lateral approach between the strap muscles and the sternocleidomastoid), the gland is dissected out with care to the nerve, and it is excised.

Its advantages are a shorter operation, less dissection, lower risk to the other glands and the nerve, and the option of day-case surgery or local anaesthesia. Its risk is missed multigland disease. For this reason, focused operations are usually combined with **intraoperative PTH (IOPTH) monitoring**, which tells the surgeon whether all hyperfunctioning tissue has been removed. Without IOPTH, a focused operation relies entirely on the accuracy of imaging, and many surgeons will then also inspect the ipsilateral second gland.`,
        },
        {
          title: `Intraoperative PTH monitoring`,
          content: `Because PTH has a half-life of 3–5 minutes, its concentration falls rapidly once the source is removed. Rapid PTH assays give results within about 15–20 minutes.

**Miami criterion:** samples are taken before incision, immediately before excision (at gland manipulation) and 10 minutes after excision. A fall of more than 50% from the highest pre-excision value at 10 minutes predicts cure in about 97–98% of patients.

| IOPTH result | Interpretation | Action |
|---|---|---|
| More than 50% fall at 10 minutes (and ideally into the normal range) | All hyperfunctioning tissue probably removed | Close |
| Fall less than 50% at 10 minutes | Additional abnormal gland(s) or a gland not removed | Take a 20-minute sample; if still inadequate, convert to bilateral exploration |
| Fall more than 50% but PTH remains above normal | Possible multigland disease; more relevant in hereditary disease | Some surgeons explore further, especially in MEN1 or when imaging was discordant |

Stricter criteria (for example, requiring the final PTH to fall into the normal range) reduce the risk of missed multigland disease at the cost of more bilateral explorations. Sample from a peripheral vein or arterial line, not from the internal jugular vein close to the operative field, unless that is the agreed protocol, and be aware that manipulation of the gland can cause a transient rise in PTH.`,
        },
        {
          title: `Other intraoperative adjuncts`,
          content: `| Adjunct | Principle | Practical points |
|---|---|---|
| Frozen section | Confirms that excised tissue is parathyroid | Cannot reliably distinguish adenoma from hyperplasia; widely available in teaching hospitals |
| PTH assay of a tissue aspirate | A needle washout of the suspected gland in saline has a very high PTH if the tissue is parathyroid | Quick and cheap where any PTH assay can be run the same day; avoids biopsying a normal gland |
| Radioguided surgery (gamma probe) | Sestamibi given before surgery; the excised gland is counted ex vivo | An ex vivo count above about 20% of background supports a hyperfunctioning gland; does not exclude multigland disease |
| Near-infrared autofluorescence | Parathyroid tissue autofluoresces under near-infrared light | Helps identify and preserve normal glands, mainly in thyroid surgery; equipment is expensive |
| Intraoperative ultrasound | Surgeon-performed scan in the open neck | Useful for intrathyroidal glands |
| Methylene blue | Historical vital stain of parathyroid tissue | Largely abandoned: it can cause serotonin toxicity and encephalopathy in patients taking serotonergic antidepressants |

None of these replaces a thorough knowledge of the anatomy and a bloodless field. In most Nigerian theatres, frozen section and the aspirate PTH technique are the most realistic adjuncts.`,
        },
        {
          title: `Searching for the missing gland`,
          content: `When the expected adenoma is not found, a systematic search is required rather than random dissection.

**Missing inferior gland**

- Explore the thyrothymic ligament and perform a cervical thymectomy by drawing the thymus up into the neck.
- Inspect the carotid sheath from the clavicle to the carotid bifurcation, including the possibility of an undescended gland near the angle of the mandible.
- Examine the thyroid with intraoperative ultrasound for an intrathyroidal gland.

**Missing superior gland**

- Explore the tracheo-oesophageal groove down into the posterior superior mediastinum.
- Look in the retro-oesophageal and retropharyngeal spaces.
- Open the carotid sheath and examine the upper pole of the thyroid and its capsule.

If the gland is still not found, an ipsilateral thyroid lobectomy on the side of the missing gland may be considered as a last step, guided by imaging. **Median sternotomy should not be performed at the first operation.** The wound should be closed, the findings documented precisely (which glands were found, where, and which were biopsied), and the patient re-imaged before any reoperation. Most mediastinal glands can be reached through the neck; truly deep mediastinal adenomas can be removed later by video-assisted thoracoscopic surgery or sternotomy once accurately localised.`,
        },
      ],
    },
    {
      title: `Multigland Disease and Hereditary Syndromes`,
      content: `Multigland disease accounts for about 10–15% of PHPT and is the main cause of failed surgery when it is not anticipated. It is typical of the hereditary syndromes, lithium-associated disease and, to a lesser extent, normocalcaemic PHPT. In multigland disease, the glands are often asymmetrically enlarged, so a large gland and a slightly enlarged gland may coexist.`,
      subsections: [
        {
          title: `Surgical options for multigland disease`,
          content: `| Operation | Description | Advantages | Disadvantages |
|---|---|---|---|
| Subtotal parathyroidectomy | Removal of three and a half glands, leaving a well-vascularised remnant of about 50 mg (roughly the size of a normal gland), marked with a clip or suture | Remnant in the neck, accessible; lower risk of permanent hypoparathyroidism | Recurrence from the remnant, requiring neck reoperation |
| Total parathyroidectomy with autotransplantation | All glands removed; 10–20 small fragments of one gland implanted into the brachioradialis or sternocleidomastoid muscle | Recurrence from the graft can be treated under local anaesthesia in the forearm | Graft failure causes permanent hypoparathyroidism; graft takes weeks to function |
| Total parathyroidectomy without autotransplant | All parathyroid tissue removed | Lowest recurrence | Permanent hypoparathyroidism; rarely appropriate in PHPT |

In each case, a **cervical thymectomy** is usually added because supernumerary glands and parathyroid rests are frequently found in the thymus, particularly in the MEN1 syndrome. Where facilities exist, cryopreservation of parathyroid tissue allows later autotransplantation if the patient becomes hypoparathyroid; very few Nigerian centres have this facility.`,
        },
        {
          title: `Hereditary syndromes`,
          content: `About 5–10% of PHPT is hereditary.

| Syndrome | Gene | Parathyroid disease | Associated features |
|---|---|---|---|
| MEN1 | MEN1 (menin), tumour suppressor | Multigland in nearly all patients, often the first manifestation, by middle age | Pancreatic neuroendocrine tumours (gastrinoma, insulinoma), pituitary adenoma |
| MEN2A | RET proto-oncogene | Usually mild, single or multigland, in about 20–30% | Medullary thyroid carcinoma, phaeochromocytoma |
| MEN4 | CDKN1B | Multigland | MEN1-like phenotype |
| Hyperparathyroidism–jaw tumour (HPT-JT) | CDC73 (parafibromin) | Often single, cystic adenoma; carcinoma risk about 15% | Ossifying fibromas of the jaw, renal cysts and tumours, uterine tumours |
| Familial isolated hyperparathyroidism | MEN1, CDC73 or CASR variants, or unknown | Variable | None |
| FHH | CASR, GNA11, AP2S1 | Not a surgical disease | Lifelong mild hypercalcaemia, low urinary calcium |
| Neonatal severe hyperparathyroidism | Homozygous or compound heterozygous CASR | Severe, life-threatening multigland hyperplasia | Presents in the first weeks of life |

Principles specific to hereditary disease include: always plan bilateral exploration; exclude **phaeochromocytoma** before any neck operation in MEN2A; in MEN1, perform subtotal parathyroidectomy (or total with autotransplant) plus cervical thymectomy, accepting a high long-term recurrence rate; and offer genetic counselling and screening to relatives.`,
        },
        {
          title: `Lithium-associated hyperparathyroidism`,
          content: `Long-term lithium therapy for bipolar disorder raises the set point of the calcium-sensing receptor, so PTH secretion continues at higher calcium concentrations. Early on this is a reversible functional change; with years of treatment, true hyperparathyroidism develops in a proportion of patients and is more often multiglandular than sporadic disease.

- Confirm the diagnosis in the usual way and exclude FHH, which lithium mimics biochemically (both raise the calcium set point and can lower urinary calcium).
- Never stop lithium on surgical grounds alone; the decision belongs to the psychiatrist, and stopping it rarely normalises calcium after long-term use.
- Plan a bilateral neck exploration, because multigland disease is common and imaging is less reliable; a focused operation with IOPTH is acceptable only with concordant imaging and a clear IOPTH fall.
- Cinacalcet is an alternative in patients unfit for surgery.
- Lithium also causes nephrogenic diabetes insipidus, so fluid balance needs particular care around the operation.`,
        },
      ],
    },
    {
      title: `Parathyroid Carcinoma`,
      content: `Parathyroid carcinoma causes less than 1% of PHPT in most series, though a higher proportion has been reported in some series from Asia and elsewhere where disease presents late. Its importance lies in the fact that the best chance of cure is a correctly performed first operation.`,
      subsections: [
        {
          title: `When to suspect carcinoma`,
          content: `- Serum calcium above about 3.5 mmol/L (14 mg/dL).
- PTH markedly raised, often several times the upper limit of normal.
- A palpable, hard neck mass.
- Recurrent laryngeal nerve palsy (hoarseness) before any operation.
- Severe bone and renal disease together.
- At operation: a large, grey-white, hard gland adherent to or invading the thyroid, strap muscles, nerve or oesophagus.
- Known HPT-JT syndrome or CDC73 mutation.

None of these is diagnostic. Histological diagnosis requires evidence of invasion (lymphovascular, perineural, or into adjacent structures) or metastasis; capsular involvement, trabecular growth, mitoses and fibrous bands are suggestive but can be seen in atypical tumours. Loss of parafibromin staining on immunohistochemistry supports the diagnosis.

The 2022 WHO classification (fifth edition) replaced the term "atypical adenoma" with **atypical parathyroid tumour**: a tumour with some worrying features but no unequivocal invasion or metastasis, whose malignant potential is uncertain. It also recommends "multiglandular parathyroid disease" in place of "primary hyperplasia" for multigland disease in PHPT, because many enlarged glands in this setting are clonal, multiple neoplasms rather than true hyperplasia. Patients with an atypical tumour need long-term biochemical follow-up and consideration of CDC73 testing.`,
        },
        {
          title: `Management of carcinoma`,
          content: `1. Perform an **en bloc resection** of the tumour with the ipsilateral thyroid lobe and any adherent tissue, avoiding rupture of the capsule, which causes local seeding and recurrence.
2. Sacrifice the recurrent laryngeal nerve only if it is directly invaded.
3. Perform central compartment neck dissection if nodes are involved; lateral neck dissection for clinically involved lateral nodes.
4. Do not shell out a suspicious gland; local recurrence after simple excision is very difficult to cure.
5. Follow up long term with calcium and PTH, because recurrence may appear years later.
6. Treat recurrence or metastasis by repeat resection where feasible; hypercalcaemia is the usual cause of death rather than tumour bulk.
7. For inoperable disease, control calcium with cinacalcet, bisphosphonates or denosumab; radiotherapy and chemotherapy have limited roles.

Five-year survival in large series is generally reported to be good when complete resection is achieved, but recurrence is common.`,
        },
      ],
    },
    {
      title: `Medical Management and Hypercalcaemic Crisis`,
      content: `Medical treatment is used to stabilise patients before surgery, to treat hypercalcaemic crisis, and to manage patients who are unfit for, decline or have failed surgery. No medical therapy cures PHPT.`,
      subsections: [
        {
          title: `Emergency treatment of severe hypercalcaemia`,
          content: `1. **Rehydrate** with intravenous 0.9% sodium chloride. Most patients have a deficit of several litres. A typical starting rate is 200–300 mL per hour, adjusted to achieve a urine output of about 100–150 mL per hour, with careful monitoring of fluid balance in older patients and those with cardiac or renal disease.
2. **Stop** thiazides, lithium, calcium and vitamin D supplements, and other contributing drugs.
3. **Give a bisphosphonate**: zoledronic acid 4 mg intravenously over at least 15 minutes, or pamidronate 60–90 mg intravenously over 2–4 hours. The effect begins in 2–4 days and peaks at about a week. Adjust or avoid in severe renal impairment.
4. **Consider calcitonin** 4 units/kg subcutaneously or intramuscularly every 12 hours for a rapid but modest effect within hours; tachyphylaxis develops within about 48 hours.
5. **Use loop diuretics** (furosemide) only after the patient is fully rehydrated, and only to manage fluid overload; routine use is no longer recommended.
6. **Denosumab** is an option when bisphosphonates are contraindicated by renal failure, with close monitoring for hypocalcaemia.
7. **Cinacalcet** lowers calcium in PHPT and can be started orally.
8. **Haemodialysis** with a low-calcium dialysate is used for life-threatening hypercalcaemia with renal failure or fluid overload.
9. **Proceed to parathyroidectomy** once the patient is stabilised. In true crisis from PHPT, urgent surgery (within days) is often the most effective treatment.

Monitor calcium, electrolytes, magnesium and renal function at least daily, and watch for hypokalaemia and hypomagnesaemia during saline diuresis.`,
        },
        {
          title: `Long-term medical therapy`,
          content: `| Drug | Effect | Role |
|---|---|---|
| Cinacalcet (calcimimetic, starting typically at 30 mg orally twice daily, titrated) | Increases CaSR sensitivity; lowers serum calcium and PTH modestly | Unfit or declined surgery, failed surgery, carcinoma; does not improve bone density; nausea common; expensive |
| Alendronate and other bisphosphonates | Improve bone density | Osteoporosis in patients not having surgery; little effect on calcium |
| Denosumab | Improves bone density | Alternative to bisphosphonates |
| Cholecalciferol | Corrects vitamin D deficiency | All deficient patients, before and after surgery |
| Oestrogen or raloxifene | Modest bone and calcium effect | Rarely used now |

General advice for patients under surveillance includes a normal dietary calcium intake (restricting calcium worsens bone loss and may raise PTH further), good hydration, avoidance of thiazides and lithium where possible, and avoidance of prolonged immobilisation. Surveillance typically includes serum calcium and creatinine annually and DXA every 1–2 years, with renal imaging if stones are suspected. Development of any surgical criterion during follow-up is an indication to reconsider surgery.`,
        },
      ],
    },
    {
      title: `Postoperative Care, Complications and Outcomes`,
      content: `After successful parathyroidectomy, serum calcium falls within 24–48 hours. Most patients with a single adenoma and mild disease can be discharged the next day, or the same day after a focused operation, with a plan for calcium checks. Patients with severe bone disease need a very different level of care because of the risk of hungry bone syndrome.`,
      subsections: [
        {
          title: `Postoperative monitoring`,
          content: `- Measure serum calcium (corrected or ionised) on the evening of surgery and the next morning; in high-risk patients, measure it every 12 hours or more often, and include phosphate and magnesium.
- Some units measure PTH on the first postoperative morning: a low PTH predicts symptomatic hypocalcaemia and supports early calcium supplementation.
- Ask about and examine for perioral and fingertip paraesthesia, cramps, carpopedal spasm, and the signs of Chvostek and Trousseau.
- Assess voice before discharge; refer to ENT for laryngoscopy if the voice is hoarse or weak.
- Watch the neck for an expanding haematoma, which can compromise the airway within hours of surgery.`,
        },
        {
          title: `Hypocalcaemia and hungry bone syndrome`,
          content: `**Transient hypocalcaemia** is common after removal of an adenoma because the remaining glands have been suppressed. It is usually mild and settles within days to weeks with oral calcium.

**Hungry bone syndrome (HBS)** is severe, prolonged hypocalcaemia (often defined as calcium below about 2.1 mmol/L lasting more than 4 days after surgery) with hypophosphataemia and hypomagnesaemia, caused by rapid uptake of calcium, phosphate and magnesium into demineralised bone once the PTH drive is removed. It is distinguished from hypoparathyroidism by a normal or raised PTH and a low phosphate (in hypoparathyroidism phosphate is high).

Risk factors include:

- osteitis fibrosa cystica, brown tumours and high preoperative alkaline phosphatase;
- very high preoperative PTH and a large adenoma;
- vitamin D deficiency;
- older age;
- high preoperative calcium and blood urea.

Many Nigerian patients have several of these, so HBS should be anticipated and planned for.

**Management**

1. Correct vitamin D deficiency before surgery where time allows. Some units give preoperative bisphosphonate to reduce the risk, though evidence is limited.
2. Start oral elemental calcium (for example calcium carbonate) immediately after surgery in high-risk patients; doses in HBS may need to be several grams of elemental calcium per day in divided doses.
3. Add an active vitamin D analogue (calcitriol or alfacalcidol), titrated to calcium.
4. For symptomatic or severe hypocalcaemia, give 10 mL of 10% calcium gluconate intravenously over 10 minutes with cardiac monitoring, then a continuous infusion of calcium gluconate in 5% dextrose or 0.9% saline titrated to serum calcium. Avoid extravasation, which causes skin necrosis.
5. Replace magnesium, because hypomagnesaemia impairs PTH secretion and action and makes hypocalcaemia refractory.
6. Continue treatment for weeks to months, reducing gradually as the bone heals and alkaline phosphatase falls.`,
        },
        {
          title: `Other complications`,
          content: `| Complication | Approximate risk in experienced hands | Key points |
|---|---|---|
| Recurrent laryngeal nerve injury | Less than 1% permanent | Higher in reoperation and carcinoma; laryngoscopy before reoperation |
| Neck haematoma | About 1% or less | Airway emergency; open the wound at the bedside if the airway is threatened |
| Permanent hypoparathyroidism | Rare after single adenoma; higher after subtotal parathyroidectomy and reoperation | Needs lifelong calcium and active vitamin D |
| Persistent disease | Less than 5% at first operation in experienced centres | Usually a missed gland or unrecognised multigland disease |
| Wound infection, seroma | Uncommon | Usually managed conservatively |

After a cure, PTH remains raised with normal calcium in a proportion of patients, often 20–40% in reported series. This is usually due to vitamin D deficiency and bone remineralisation and is not, on its own, evidence of failure. Calcium, not PTH, defines cure.`,
        },
        {
          title: `Persistent and recurrent disease`,
          content: `**Persistent** hyperparathyroidism is failure to achieve normocalcaemia within 6 months of surgery. **Recurrent** hyperparathyroidism is hypercalcaemia that returns after at least 6 months of normocalcaemia. Persistence usually means a missed adenoma (often ectopic) or unrecognised multigland disease. Recurrence suggests multigland or hereditary disease, a new adenoma, parathyromatosis from capsular rupture, or carcinoma.`,
        },
        {
          title: `Approach to reoperation`,
          content: `Reoperative parathyroid surgery is difficult, carries higher risks of nerve injury and permanent hypoparathyroidism, and should be done in a specialist centre.

1. **Reconfirm the diagnosis**, including FHH (review the CCCR and family history) and vitamin D status. Some failed operations were performed on patients with FHH.
2. **Review the original operation note and histology**: which glands were seen, removed or biopsied, and where.
3. **Reassess the indication** for further surgery; mild disease may be managed medically.
4. **Obtain at least two concordant localisation studies** (ultrasound, sestamibi SPECT/CT, 4D-CT or fluorocholine PET/CT); use selective venous sampling if imaging is negative.
5. **Perform laryngoscopy** to document vocal cord function before operating.
6. **Plan a targeted operation**, often through a lateral (back door) approach between the strap muscles and the sternocleidomastoid to avoid the scarred central compartment, with IOPTH monitoring.
7. **Consider cryopreservation** of resected tissue where possible, because the excised gland may be the last functioning parathyroid tissue.`,
        },
        {
          title: `Prognosis and long-term follow-up`,
          content: `Successful parathyroidectomy produces durable normocalcaemia in over 95% of patients with sporadic single-gland disease. Bone density increases over the following years, particularly at the lumbar spine and hip, and fracture risk falls. New stone formation is substantially reduced, although established nephrocalcinosis and reduced GFR may not reverse. Brown tumours usually regress and remineralise over months, although large lesions may leave deformity requiring orthopaedic or maxillofacial reconstruction. Many patients report improvement in fatigue, mood and well-being.

Long-term follow-up is needed for patients with hereditary disease (high lifetime recurrence, especially MEN1), parathyroid carcinoma, multigland disease treated by subtotal resection, and those with persistently raised PTH. All patients should have at least one calcium check about 6 months after surgery to confirm cure. Relatives of patients with hereditary syndromes should be offered screening.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Pregnancy, childhood and old age each change the balance of risks and the choice of investigations.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `PHPT in pregnancy is uncommon but important. Maternal risks include hyperemesis, nephrolithiasis, pancreatitis, pre-eclampsia and hypercalcaemic crisis, which may occur after delivery when placental calcium transfer stops. Fetal and neonatal risks include miscarriage, intrauterine growth restriction, fetal death and **neonatal hypocalcaemic tetany**, because the fetal parathyroid glands are suppressed by high maternal calcium crossing the placenta. Unexplained neonatal tetany should prompt measurement of the mother's calcium.

Management principles:

- interpret calcium with care, because albumin falls in pregnancy; ionised calcium is preferred;
- localise with ultrasound; avoid sestamibi and CT;
- for symptomatic or significant hypercalcaemia (many authorities suggest calcium more than about 0.25 mmol/L above normal), parathyroidectomy in the **second trimester** is preferred, when organogenesis is complete and the uterus is not yet large;
- mild disease in the third trimester may be managed with hydration and close monitoring, with surgery after delivery;
- avoid bisphosphonates (they cross the placenta and are retained in bone); data on cinacalcet in pregnancy are limited;
- warn the paediatric team so that the baby's calcium is monitored after delivery.`,
        },
        {
          title: `Children and adolescents`,
          content: `PHPT is rare in childhood. Compared with adults, affected children and adolescents are more often symptomatic (stones, bone disease, pancreatitis) and more often have a hereditary cause, so genetic testing is recommended. Single adenoma is still the commonest pathology in sporadic adolescent disease.

**Neonatal severe hyperparathyroidism**, caused by biallelic CASR mutations, presents in the first weeks of life with severe hypercalcaemia, hypotonia, poor feeding, respiratory distress and skeletal demineralisation. It is life-threatening and usually requires total parathyroidectomy in a specialist paediatric centre after medical stabilisation. A baby with a heterozygous mutation born to an unaffected mother may have a milder, self-limiting form.`,
        },
        {
          title: `Older patients`,
          content: `Age alone is not a contraindication. Older patients often have the most to gain, since hypercalcaemia contributes to confusion, falls, fractures and renal decline. A focused operation under local or regional anaesthesia, with concordant imaging, minimises the physiological insult. In very frail patients with limited life expectancy and mild disease, surveillance or cinacalcet may be more appropriate, and the decision is shared with the patient and family.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals lack some or all of the tools assumed by international guidelines: routine PTH assays, DXA, sestamibi scanning, 4D-CT and intraoperative PTH. Safe and effective parathyroid surgery is nevertheless possible, because bilateral neck exploration by an experienced surgeon achieves high cure rates without any imaging or intraoperative PTH. The priority is to concentrate these cases with surgeons who perform them regularly.`,
      subsections: [
        {
          title: `A pragmatic pathway`,
          content: `1. **Diagnosis:** confirm hypercalcaemia on repeated, albumin-corrected samples; obtain an intact PTH from a reliable laboratory with correct sample handling; measure phosphate, alkaline phosphatase, creatinine and, if possible, 25-hydroxyvitamin D. Use the 24-hour urinary calcium and CCCR to exclude FHH in mild cases.
2. **End-organ assessment:** renal ultrasound for stones; plain radiographs of hands, skull and painful bones; DXA where available.
3. **Localisation:** high-quality neck ultrasound by an interested radiologist or the surgeon. Refer for sestamibi only when it is available and will change the operation (for example, suspected ectopic gland or reoperation).
4. **Operation:** plan bilateral neck exploration unless ultrasound shows a single, typical adenoma and the surgeon is experienced with focused surgery. Use frozen section to confirm parathyroid tissue when needed, and weigh the glands.
5. **Confirmation of cure without IOPTH:** in the absence of intraoperative PTH, a PTH sample sent shortly after excision (where the laboratory can process it the same day) and serial postoperative calcium are reasonable surrogates. A clear fall in calcium on the first postoperative day is reassuring.
6. **Hungry bone preparation:** for patients with severe bone disease, arrange oral calcium, active vitamin D and intravenous calcium gluconate before surgery, and plan more frequent calcium checks.
7. **Follow-up:** check calcium at about 6 months to confirm cure, and repeat radiographs of brown tumours to document healing.`,
        },
        {
          title: `Avoiding common local pitfalls`,
          content: `- A lytic jaw or long-bone lesion with giant cells on biopsy should never be resected or amputated before calcium and PTH are known; most brown tumours regress after parathyroidectomy.
- A renal stone clinic that never measures calcium will miss PHPT for years.
- Hypercalcaemia with suppressed PTH should prompt a search for malignancy and for granulomatous disease, including tuberculosis, which is common in our setting.
- Haemolysed or delayed PTH samples can give falsely low results.
- Postoperative hypocalcaemia in a patient with severe bone disease is usually hungry bone syndrome, not hypoparathyroidism; withholding calcium in the belief that the glands will recover can be dangerous.
- Patients and families should know the symptoms of hypocalcaemia and where to go if they occur after discharge.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Primary hyperparathyroidism is diagnosed biochemically: a raised calcium with a raised or inappropriately normal PTH. Imaging never makes the diagnosis.`,
    `A single adenoma causes about 80–85% of cases, multigland hyperplasia 10–15%, double adenoma 2–5% and carcinoma less than 1%.`,
    `Superior glands (fourth pouch) lie dorsal to the recurrent laryngeal nerve near the cricothyroid junction; inferior glands (third pouch, with the thymus) lie ventral to the nerve and are the commoner ectopic glands.`,
    `Familial hypocalciuric hypercalcaemia must be excluded with a calcium/creatinine clearance ratio; a ratio below 0.01 suggests FHH, which parathyroidectomy does not cure.`,
    `Measure and replete vitamin D: deficiency masks hypercalcaemia, worsens bone disease and increases the risk of hungry bone syndrome.`,
    `Surgery is indicated for all symptomatic patients and for asymptomatic patients meeting workshop criteria (calcium more than 0.25 mmol/L above normal, osteoporosis or fracture, renal criteria, or age under 50).`,
    `Localisation is used to plan surgery; negative imaging is not a contraindication to bilateral neck exploration by an experienced surgeon.`,
    `In focused parathyroidectomy, a fall in PTH of more than 50% from the highest pre-excision value 10 minutes after excision predicts cure (Miami criterion).`,
    `Hereditary and lithium-associated disease is multiglandular until proven otherwise; exclude phaeochromocytoma before neck surgery in MEN2A.`,
    `Suspect carcinoma with very high calcium and PTH, a palpable mass or nerve palsy, and treat it by en bloc resection without breaching the capsule.`,
    `Hypercalcaemic crisis is treated with intravenous saline, a bisphosphonate, calcitonin for rapid effect, and early parathyroidectomy once stable.`,
    `Hungry bone syndrome causes severe hypocalcaemia with low phosphate and normal or high PTH, and is common in late-presenting patients with brown tumours.`,
  ],

  examTips: [
    `When asked how to diagnose PHPT, state the calcium–PTH relationship first, then FHH exclusion with the CCCR, then vitamin D and drugs. Examiners penalise candidates who start with a sestamibi scan.`,
    `Be able to draw the embryology: third pouch gives inferior parathyroid and thymus, fourth pouch gives superior parathyroid; relate each to the recurrent laryngeal nerve.`,
    `Quote the indications for surgery in asymptomatic disease accurately and name the source (Fifth International Workshop, 2022), and mention that the AAES advises surgery for all suitable patients.`,
    `For the missing gland, describe a systematic search by gland (inferior: thymus, thyrothymic ligament, carotid sheath, undescended, intrathyroidal; superior: tracheo-oesophageal groove, retro-oesophageal, posterior mediastinum) and state that sternotomy is not done at the first operation.`,
    `Distinguish hungry bone syndrome from hypoparathyroidism by phosphate and PTH; this is a favourite viva question.`,
    `In clinical cases from Nigeria, mention brown tumours misdiagnosed as giant cell tumour, vitamin D deficiency, late presentation, and practical alternatives to IOPTH and sestamibi.`,
  ],

  clinicalPearls: [
    `A calcium of 2.7 mmol/L with a PTH in the upper half of the normal range is not normal: in the face of hypercalcaemia, PTH should be suppressed.`,
    `If a patient has a giant cell lesion of the jaw or long bone, check calcium and PTH before surgery; a brown tumour usually heals once the adenoma is removed.`,
    `An adenoma found low and deep in the tracheo-oesophageal groove is usually a descended superior gland; its position dorsal to the nerve gives it away.`,
    `When three glands are normal and the fourth is missing, look at its contralateral partner: symmetry is the best clue to its position.`,
    `A falling calcium with a low phosphate and a normal or high PTH after surgery is hungry bone syndrome; a high phosphate with an undetectable PTH is hypoparathyroidism.`,
    `Persistently raised PTH with a normal calcium after surgery is common and usually reflects vitamin D deficiency or bone healing, not failed surgery.`,
    `Always check magnesium in refractory postoperative hypocalcaemia; calcium will not correct until magnesium is replaced.`,
    `In MEN2A, a phaeochromocytoma must be excluded before any neck operation; induction of anaesthesia with an undiagnosed phaeochromocytoma can be fatal.`,
  ],

  commonMistakes: [
    `Operating on familial hypocalciuric hypercalcaemia because urinary calcium or the CCCR was never measured.`,
    `Using a positive sestamibi scan to diagnose hyperparathyroidism in a patient whose raised PTH is secondary to vitamin D deficiency or renal impairment.`,
    `Refusing surgery because localisation studies are negative, rather than referring for bilateral exploration by an experienced surgeon.`,
    `Shelling out a hard, adherent gland that turns out to be carcinoma, instead of performing en bloc resection with the ipsilateral thyroid lobe.`,
    `Proceeding to blind median sternotomy at the first operation when a gland cannot be found.`,
    `Giving furosemide before the patient in hypercalcaemic crisis has been fully rehydrated.`,
    `Discharging a patient with osteitis fibrosa cystica without calcium supplements, active vitamin D and a plan for frequent calcium checks.`,
    `Rupturing the capsule of an adenoma during dissection, causing parathyromatosis and later recurrence.`,
  ],

  references: [
    `Bilezikian JP, Khan AA, Silverberg SJ, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37(11):2293–2314.`,
    `Wilhelm SM, Wang TS, Ruan DT, et al. The American Association of Endocrine Surgeons guidelines for definitive management of primary hyperparathyroidism. JAMA Surg. 2016;151(10):959–968.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Bilezikian JP, Cusano NE, Khan AA, et al. Primary hyperparathyroidism. Nat Rev Dis Primers. 2016;2:16033.`,
    `Walker MD, Silverberg SJ. Primary hyperparathyroidism. Nat Rev Endocrinol. 2018;14(2):115–125.`,
    `Akerström G, Malmaeus J, Bergström R. Surgical anatomy of human parathyroid glands. Surgery. 1984;95(1):14–21.`,
    `Irvin GL 3rd, Solorzano CC, Carneiro DM. Quick intraoperative parathyroid hormone assay: surgical adjunct to allow limited parathyroidectomy, improve success rate, and predict outcome. World J Surg. 2004;28(12):1287–1292.`,
    `Thakker RV, Newey PJ, Walls GV, et al. Clinical practice guidelines for multiple endocrine neoplasia type 1 (MEN1). J Clin Endocrinol Metab. 2012;97(9):2990–3011.`,
    `Erickson LA, Mete O, Juhlin CC, Perren A, Gill AJ. Overview of the 2022 WHO classification of parathyroid tumors. Endocr Pathol. 2022;33(1):64–89.`,
    `Witteveen JE, van Thiel S, Romijn JA, Hamdy NA. Hungry bone syndrome: still a challenge in the post-operative management of primary hyperparathyroidism: a systematic review of the literature. Eur J Endocrinol. 2013;168(3):R45–R53.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 54-year-old woman has a corrected serum calcium of 2.78 mmol/L on two occasions. Her intact PTH is 6.1 pmol/L (reference 1.6–6.9), phosphate is low-normal and creatinine is normal. She takes no medication. Which statement best interprets these results?`,
      options: [
        `The normal PTH excludes primary hyperparathyroidism`,
        `The PTH is inappropriately normal and is consistent with primary hyperparathyroidism`,
        `The pattern indicates humoral hypercalcaemia of malignancy`,
        `The pattern indicates secondary hyperparathyroidism`,
        `The results are typical of vitamin D toxicity`,
      ],
      correctAnswer: 1,
      explanation: `In the presence of hypercalcaemia, PTH should be suppressed. A PTH in the upper half of the reference range is inappropriately normal and is consistent with primary hyperparathyroidism (FHH must still be excluded). Malignancy-associated hypercalcaemia and vitamin D toxicity both suppress PTH to low or undetectable levels. Secondary hyperparathyroidism is a response to low or normal calcium, so it cannot explain a raised calcium. A normal PTH does not exclude the diagnosis.`,
    },
    {
      id: 'q2',
      question: `A 38-year-old man has mild hypercalcaemia (2.68 mmol/L) and a slightly raised PTH. He is asymptomatic. His mother had an unsuccessful neck exploration for hypercalcaemia 20 years ago. Which investigation should be done next before any surgery is considered?`,
      options: [
        `Tc-99m sestamibi scan with SPECT/CT`,
        `Four-dimensional CT of the neck`,
        `Serum PTH-related peptide`,
        `24-hour urinary calcium with calculation of the calcium/creatinine clearance ratio`,
        `Bone densitometry at the distal radius`,
      ],
      correctAnswer: 3,
      explanation: `The family history of failed neck surgery for hypercalcaemia strongly suggests familial hypocalciuric hypercalcaemia, which parathyroidectomy does not cure. A calcium/creatinine clearance ratio below 0.01 supports FHH, and genetic testing can follow. Localisation studies (sestamibi, 4D-CT) do not make the diagnosis and should only follow a secure biochemical diagnosis of PHPT. PTH-related peptide is relevant only when PTH is suppressed. Bone densitometry assesses end-organ effect but does not exclude FHH.`,
    },
    {
      id: 'q3',
      question: `During bilateral neck exploration for primary hyperparathyroidism, the surgeon finds a 1.5 g adenoma lying deep in the right tracheo-oesophageal groove, below the level of the inferior thyroid artery and dorsal to the recurrent laryngeal nerve. From which embryological structure is this gland most likely derived?`,
      options: [
        `Fourth pharyngeal pouch`,
        `Third pharyngeal pouch`,
        `Second pharyngeal pouch`,
        `Thyroglossal duct`,
        `Ultimobranchial body alone`,
      ],
      correctAnswer: 0,
      explanation: `Superior parathyroids derive from the fourth pharyngeal pouch and lie dorsal to the plane of the recurrent laryngeal nerve. An enlarged superior gland often descends along the tracheo-oesophageal groove and may come to lie below the inferior thyroid artery, mimicking an inferior gland; its dorsal relation to the nerve reveals its origin. Inferior glands arise from the third pouch with the thymus and lie ventral to the nerve. The second pouch forms the palatine tonsil, and the thyroglossal duct forms the thyroid.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old woman with biochemically proven primary hyperparathyroidism has recurrent renal stones. Neck ultrasound and sestamibi scanning do not identify an adenoma. What is the most appropriate management?`,
      options: [
        `Long-term cinacalcet because surgery cannot be targeted`,
        `Repeat sestamibi scanning every year until it becomes positive`,
        `Median sternotomy to explore the mediastinum`,
        `Fine-needle aspiration of the thyroid lobes for PTH washout`,
        `Bilateral neck exploration by an experienced parathyroid surgeon`,
      ],
      correctAnswer: 4,
      explanation: `Negative localisation does not cancel the indication for surgery in a symptomatic patient; it suggests multigland disease, a small adenoma or an ectopic gland. Bilateral neck exploration by an experienced surgeon cures most such patients. Cinacalcet lowers calcium but does not cure and does not prevent bone loss, so it is for patients unfit for or failed surgery. Sternotomy is never a first operation. Aspiration for PTH washout is reserved for selected reoperative cases with a defined target lesion.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old woman undergoes focused parathyroidectomy with intraoperative PTH monitoring. Pre-incision PTH is 180 pg/mL, pre-excision PTH is 240 pg/mL, and PTH 10 minutes after excision is 150 pg/mL. How should these results be interpreted under the Miami criterion?`,
      options: [
        `Adequate fall; the operation can be completed`,
        `Adequate fall only if a 20-minute sample confirms it`,
        `Inadequate fall; additional hyperfunctioning tissue is likely`,
        `The test is invalid because the pre-excision value rose`,
        `Adequate fall because PTH fell by more than 40% from pre-incision`,
      ],
      correctAnswer: 2,
      explanation: `The Miami criterion requires a fall of more than 50% from the highest pre-excision value (here 240 pg/mL) at 10 minutes. A value of 150 pg/mL is a fall of only about 38%, so additional hyperfunctioning tissue is likely; a 20-minute sample may be taken, and if the fall remains inadequate the surgeon converts to bilateral exploration. The rise before excision reflects gland manipulation and does not invalidate the test. Measuring the fall from the pre-incision value is not the Miami criterion.`,
    },
    {
      id: 'q6',
      question: `A 29-year-old man has primary hyperparathyroidism. His father had a pancreatic neuroendocrine tumour and his sister has a prolactinoma. Which operation is most appropriate for his parathyroid disease?`,
      options: [
        `Subtotal parathyroidectomy with cervical thymectomy`,
        `Focused excision of the largest gland on imaging`,
        `Unilateral neck exploration guided by sestamibi`,
        `Total thyroidectomy with central neck dissection`,
        `Observation until calcium exceeds 3.0 mmol/L`,
      ],
      correctAnswer: 0,
      explanation: `The family history indicates MEN1, in which parathyroid disease is almost always multiglandular, often asymmetrical, and supernumerary glands are frequent in the thymus. Subtotal parathyroidectomy (three and a half glands) or total parathyroidectomy with autotransplantation, combined with cervical thymectomy, is recommended. Focused or unilateral surgery based on the largest gland leaves abnormal tissue and has a high failure rate. Thyroidectomy has no role unless there is thyroid disease. A young symptomatic or criteria-positive patient should not simply be observed.`,
    },
    {
      id: 'q7',
      question: `A 47-year-old woman is admitted confused and vomiting. Serum calcium is 3.9 mmol/L, creatinine is raised, and PTH is markedly elevated. She is clinically dehydrated. What is the most appropriate first step in management?`,
      options: [
        `Intravenous furosemide 40 mg`,
        `Immediate parathyroidectomy`,
        `Intravenous 0.9% sodium chloride`,
        `Oral cinacalcet 30 mg twice daily`,
        `Intravenous hydrocortisone`,
      ],
      correctAnswer: 2,
      explanation: `In hypercalcaemic crisis the first priority is restoring circulating volume with intravenous 0.9% saline, which improves glomerular filtration and calcium excretion. A bisphosphonate is then given, with calcitonin for rapid effect. Furosemide before rehydration worsens dehydration and is no longer routine. Parathyroidectomy is effective but should follow resuscitation and stabilisation. Cinacalcet is slow and oral. Steroids are useful for granulomatous disease or vitamin D toxicity, not for PTH-driven hypercalcaemia.`,
    },
    {
      id: 'q8',
      question: `A 35-year-old woman is referred by the maxillofacial team with an expansile lytic lesion of the mandible reported on biopsy as a giant cell lesion. They plan segmental mandibulectomy. Which investigation should be performed before surgery?`,
      options: [
        `MRI of the mandible`,
        `Bone scintigraphy`,
        `Serum PTH-related peptide`,
        `Chest radiograph for metastases`,
        `Serum calcium and PTH`,
      ],
      correctAnswer: 4,
      explanation: `Brown tumours of hyperparathyroidism are histologically indistinguishable from giant cell lesions of bone. Serum calcium and PTH should be measured before any radical surgery, because a brown tumour usually regresses after parathyroidectomy and mandibulectomy would be unnecessary. MRI and bone scintigraphy describe the lesion but do not establish its cause. PTH-related peptide is relevant to malignancy-associated hypercalcaemia with suppressed PTH. A chest radiograph does not address the key differential.`,
    },
    {
      id: 'q9',
      question: `On the third day after removal of a 4 g parathyroid adenoma, a 52-year-old man with preoperative brown tumours and an alkaline phosphatase five times normal has perioral tingling. Calcium is 1.85 mmol/L, phosphate is low, magnesium is low and PTH is within the normal range. What is the most likely diagnosis?`,
      options: [
        `Permanent hypoparathyroidism`,
        `Hungry bone syndrome`,
        `Persistent hyperparathyroidism`,
        `Pseudohypoparathyroidism`,
        `Vitamin D toxicity`,
      ],
      correctAnswer: 1,
      explanation: `Severe hypocalcaemia with low phosphate and magnesium and a normal PTH after removal of a large adenoma in a patient with osteitis fibrosa is hungry bone syndrome: remineralising bone takes up calcium, phosphate and magnesium. Hypoparathyroidism would give a low or undetectable PTH and a high phosphate. Persistent hyperparathyroidism causes continued hypercalcaemia. Pseudohypoparathyroidism is a congenital resistance to PTH. Vitamin D toxicity causes hypercalcaemia, not hypocalcaemia.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old asymptomatic woman has primary hyperparathyroidism with a calcium 0.1 mmol/L above the upper limit of normal, eGFR 85 mL/min/1.73 m², no stones on ultrasound and normal urinary calcium. Which finding would most clearly meet the 2022 Fifth International Workshop criteria for surgery?`,
      options: [
        `A PTH twice the upper limit of normal`,
        `A 25-hydroxyvitamin D of 40 nmol/L`,
        `Mild fatigue`,
        `A T-score of −2.7 at the distal one-third of the radius`,
        `Age of 58 years`,
      ],
      correctAnswer: 3,
      explanation: `A T-score of −2.5 or lower at any measured site, including the distal one-third of the radius, is a skeletal criterion for surgery. The distal radius is rich in cortical bone and is preferentially affected by PTH excess. The degree of PTH elevation and vitamin D status are not surgical criteria (deficiency should be corrected). Non-specific fatigue is not a formal criterion, although the AAES suggests it may improve. The age criterion applies to patients younger than 50 years.`,
    },
    {
      id: 'q11',
      question: `A 42-year-old woman has severe hypercalcaemia (3.8 mmol/L), PTH ten times normal and a hard, 3 cm left neck mass. She has had hoarseness for two months. At operation the mass is firm, grey-white and adherent to the left thyroid lobe. What is the most appropriate operative step?`,
      options: [
        `Enucleation of the gland within its capsule`,
        `Incisional biopsy and frozen section before deciding further`,
        `En bloc resection with the ipsilateral thyroid lobe and adherent tissue`,
        `Total parathyroidectomy with forearm autotransplantation`,
        `Close the neck and refer for chemotherapy`,
      ],
      correctAnswer: 2,
      explanation: `Very high calcium and PTH, a hard palpable mass, a preoperative nerve palsy and an adherent grey-white gland strongly suggest parathyroid carcinoma. The best chance of cure is an en bloc resection with the ipsilateral thyroid lobe without breaching the capsule. Enucleation and incisional biopsy both risk capsular rupture and local seeding, which are very difficult to salvage. Total parathyroidectomy is for multigland hyperplasia. Chemotherapy has little role, and surgery is the main treatment.`,
    },
    {
      id: 'q12',
      question: `A 33-year-old woman at 18 weeks of gestation has calcium 3.1 mmol/L, raised PTH and persistent vomiting. Ultrasound shows a 2 cm right inferior parathyroid adenoma. What is the most appropriate management?`,
      options: [
        `Parathyroidectomy during the second trimester`,
        `Sestamibi scan to confirm localisation before surgery`,
        `Intravenous zoledronic acid and surgery after delivery`,
        `Observation until delivery, then surgery`,
        `Termination of pregnancy followed by surgery`,
      ],
      correctAnswer: 0,
      explanation: `Symptomatic, significant hypercalcaemia in pregnancy threatens mother and fetus (pancreatitis, crisis, miscarriage, neonatal tetany). The second trimester is the preferred time for parathyroidectomy, and ultrasound has already localised the adenoma. Sestamibi involves radiation and is avoided in pregnancy. Bisphosphonates cross the placenta and accumulate in fetal bone. Observation until delivery exposes mother and fetus to prolonged hypercalcaemia and risks postpartum crisis. Termination is not indicated.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old man has a corrected calcium of 2.95 mmol/L, a suppressed PTH, weight loss and a cough. Chest radiograph shows bilateral hilar lymphadenopathy. Which is the most likely mechanism of his hypercalcaemia?`,
      options: [
        `Autonomous PTH secretion by a parathyroid adenoma`,
        `Inactivating mutation of the calcium-sensing receptor`,
        `Lithium-induced change in the calcium set point`,
        `Reduced renal calcium excretion from thiazide therapy`,
        `Extrarenal production of 1,25-dihydroxyvitamin D by granulomas`,
      ],
      correctAnswer: 4,
      explanation: `A suppressed PTH means the cause is not parathyroid. Granulomatous diseases such as sarcoidosis and tuberculosis, both relevant in our setting, produce 1,25-dihydroxyvitamin D through macrophage 1-alpha hydroxylase, raising calcium absorption. Malignancy is another important cause and must also be excluded. An adenoma, FHH and lithium all give a raised or inappropriately normal PTH. Thiazides cause mild hypercalcaemia, usually unmasking underlying PHPT, and do not explain the hilar nodes.`,
    },
    {
      id: 'q14',
      question: `During bilateral exploration, three normal glands are found. The left inferior gland cannot be found at its expected site near the lower pole. Which site should be explored next?`,
      options: [
        `The retro-oesophageal space`,
        `The thyrothymic ligament and cervical thymus`,
        `The posterior superior mediastinum through the neck`,
        `The upper pole of the thyroid near the cricothyroid junction`,
        `The anterior mediastinum through median sternotomy`,
      ],
      correctAnswer: 1,
      explanation: `The inferior glands descend with the thymus from the third pouch, so a missing inferior gland is most often in the thyrothymic ligament or cervical thymus, reached by cervical thymectomy. The retro-oesophageal space, posterior mediastinum and the region of the cricothyroid junction are typical sites for missing superior glands. Median sternotomy should never be done at the first operation; the patient should be re-imaged and a targeted approach planned if the gland is not found.`,
    },
    {
      id: 'q15',
      question: `A 65-year-old woman is investigated for osteoporosis. PTH is raised at 12 pmol/L, calcium is 2.40 mmol/L (normal), eGFR is 75 mL/min/1.73 m² and 25-hydroxyvitamin D is 18 nmol/L. A sestamibi scan shows uptake at the left lower pole. What is the most appropriate next step?`,
      options: [
        `Focused left inferior parathyroidectomy`,
        `Bilateral neck exploration`,
        `Start cinacalcet`,
        `Replete vitamin D and repeat calcium and PTH`,
        `Diagnose normocalcaemic primary hyperparathyroidism and arrange surgery`,
      ],
      correctAnswer: 3,
      explanation: `Raised PTH with normal calcium and severe vitamin D deficiency is most likely secondary hyperparathyroidism. Normocalcaemic primary hyperparathyroidism can be diagnosed only after vitamin D repletion and exclusion of other secondary causes. A positive sestamibi does not make the diagnosis, as localisation is never diagnosis. Surgery of any kind would be premature, and cinacalcet has no role in normocalcaemic disease before the cause is established.`,
    },
    {
      id: 'q16',
      question: `A 40-year-old woman with known MEN2A has hypercalcaemia with a raised PTH and is listed for parathyroidectomy. Her calcitonin is raised. What must be done before her neck operation?`,
      options: [
        `Selective venous sampling for PTH`,
        `Genetic testing for MEN1`,
        `Fine-needle aspiration of the parathyroid glands`,
        `Fluorocholine PET/CT`,
        `Biochemical exclusion of phaeochromocytoma`,
      ],
      correctAnswer: 4,
      explanation: `MEN2A combines medullary thyroid carcinoma, phaeochromocytoma and hyperparathyroidism. An undiagnosed phaeochromocytoma can cause a fatal hypertensive crisis at induction, so plasma or urinary metanephrines must be checked, and any phaeochromocytoma removed first after alpha-blockade. Genetic testing for MEN1 is irrelevant when the RET-related syndrome is known. Venous sampling is for reoperation. Parathyroid aspiration is not routine. PET/CT may help localisation but does not address the main safety issue.`,
    },
    {
      id: 'q17',
      question: `A 55-year-old man had a parathyroidectomy 4 years ago with normal calcium for 3 years afterwards. He is now hypercalcaemic again with a raised PTH. How is this situation correctly classified?`,
      options: [
        `Persistent hyperparathyroidism`,
        `Tertiary hyperparathyroidism`,
        `Recurrent hyperparathyroidism`,
        `Hungry bone syndrome`,
        `Normocalcaemic hyperparathyroidism`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent hyperparathyroidism is hypercalcaemia returning after at least 6 months of normocalcaemia following surgery; it suggests multigland or hereditary disease, a new adenoma, parathyromatosis or carcinoma. Persistent disease is failure to achieve normocalcaemia within 6 months and usually reflects a missed gland. Tertiary hyperparathyroidism follows long-standing secondary stimulation, typically in renal failure. Hungry bone syndrome causes hypocalcaemia. Normocalcaemic disease does not involve hypercalcaemia.`,
    },
    {
      id: 'q18',
      question: `A 63-year-old woman had a negative bilateral neck exploration for primary hyperparathyroidism in another hospital and remains hypercalcaemic. She is referred for reoperation. Which is the most important first step?`,
      options: [
        `Reconfirm the biochemical diagnosis, including exclusion of FHH`,
        `Immediate re-exploration of the neck while the tissues are soft`,
        `Median sternotomy to explore the mediastinum`,
        `Start long-term cinacalcet and discharge`,
        `Fine-needle aspiration of both thyroid lobes`,
      ],
      correctAnswer: 0,
      explanation: `Before any reoperation the diagnosis must be reconfirmed, including review of the calcium/creatinine clearance ratio and family history, because some failed explorations were performed on patients with FHH. Then the original operation note and histology are reviewed, at least two concordant localisation studies are obtained and the vocal cords are examined. Immediate re-exploration without imaging and blind sternotomy have high failure and complication rates. Cinacalcet without evaluation abandons a potentially curable patient.`,
    },
    {
      id: 'q19',
      question: `Which bone density site is characteristically most reduced in primary hyperparathyroidism, and why?`,
      options: [
        `Lumbar spine, because it is rich in trabecular bone`,
        `Femoral neck, because it bears the most weight`,
        `Skull vault, because of salt-and-pepper changes`,
        `Distal one-third of the radius, because it is rich in cortical bone`,
        `Calcaneus, because of high bone turnover in the heel`,
      ],
      correctAnswer: 3,
      explanation: `Continuous PTH excess is catabolic predominantly to cortical bone, so bone density is characteristically lowest at the distal one-third of the radius, which is mainly cortical. The lumbar spine, rich in trabecular bone, is relatively preserved, although vertebral fracture risk still increases. For this reason the distal radius should be included in densitometry. The skull shows salt-and-pepper changes on radiographs in severe disease, but it is not a densitometry site. The femoral neck is intermediate.`,
    },
    {
      id: 'q20',
      question: `A 46-year-old man has primary hyperparathyroidism. Ultrasound and sestamibi SPECT/CT both show a 1.8 cm left inferior adenoma. There is no family history and he has never taken lithium. Which operation is most appropriate?`,
      options: [
        `Subtotal parathyroidectomy`,
        `Focused left inferior parathyroidectomy with intraoperative PTH monitoring`,
        `Total parathyroidectomy with autotransplantation`,
        `Left thyroid lobectomy`,
        `Bilateral neck exploration with biopsy of all normal glands`,
      ],
      correctAnswer: 1,
      explanation: `Concordant imaging for a single adenoma in sporadic disease supports focused parathyroidectomy, ideally with intraoperative PTH to confirm removal of all hyperfunctioning tissue. Subtotal or total parathyroidectomy is for multigland disease and carries a higher risk of hypoparathyroidism. Thyroid lobectomy is a last resort when a missing gland may be intrathyroidal. Bilateral exploration is acceptable, but routine biopsy of normal glands is no longer recommended as it may devascularise them.`,
    },
    {
      id: 'q21',
      question: `Six weeks after successful parathyroidectomy for a single adenoma, a 59-year-old woman has a calcium of 2.35 mmol/L, a PTH slightly above the reference range and 25-hydroxyvitamin D of 30 nmol/L. What is the most appropriate action?`,
      options: [
        `Replete vitamin D and continue monitoring calcium`,
        `Arrange urgent sestamibi scanning for a second adenoma`,
        `Schedule re-exploration of the neck`,
        `Start cinacalcet`,
        `Diagnose persistent hyperparathyroidism`,
      ],
      correctAnswer: 0,
      explanation: `A raised PTH with normal calcium after successful parathyroidectomy is common and usually reflects vitamin D deficiency and remineralisation of bone. Calcium, not PTH, defines cure. The correct action is to replete vitamin D and continue to monitor calcium. Persistent hyperparathyroidism is defined by continued hypercalcaemia. Imaging, re-exploration or cinacalcet are unjustified when the patient is normocalcaemic.`,
    },
    {
      id: 'q22',
      question: `A 37-year-old man has primary hyperparathyroidism. He also has an ossifying fibroma of the maxilla and bilateral renal cysts. Which gene is most likely mutated?`,
      options: [
        `MEN1`,
        `RET`,
        `CASR`,
        `CDKN1B`,
        `CDC73`,
      ],
      correctAnswer: 4,
      explanation: `Hyperparathyroidism with ossifying fibromas of the jaw and renal lesions is the hyperparathyroidism–jaw tumour syndrome, caused by mutation of CDC73, which encodes parafibromin. It carries a substantial risk of parathyroid carcinoma, so careful surgery and long-term follow-up are needed. MEN1 mutation causes multigland disease with pancreatic and pituitary tumours. RET causes MEN2A. CASR inactivation causes FHH. CDKN1B causes MEN4, a MEN1-like syndrome without jaw tumours.`,
    },
    {
      id: 'q23',
      question: `On the evening after a parathyroidectomy, a patient develops stridor and a rapidly enlarging, tense swelling under the wound. Saturations are falling. What is the most appropriate immediate action?`,
      options: [
        `Give intravenous calcium gluconate`,
        `Arrange an urgent CT scan of the neck`,
        `Open the wound and evacuate the haematoma at the bedside`,
        `Give nebulised adrenaline and observe`,
        `Perform fibreoptic laryngoscopy to check the vocal cords`,
      ],
      correctAnswer: 2,
      explanation: `An expanding neck haematoma with stridor is a life-threatening airway emergency caused by venous and lymphatic compression of the larynx. The skin and strap muscle sutures must be opened at the bedside to decompress the neck, followed by return to theatre for haemostasis. Imaging and laryngoscopy waste time. Hypocalcaemia causes laryngospasm but does not produce a tense neck swelling and rarely occurs this early. Nebulised adrenaline does not treat compression.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old woman with mild primary hyperparathyroidism is being assessed at a centre without intraoperative PTH or sestamibi scanning. Neck ultrasound is negative. Which approach is most appropriate?`,
      options: [
        `Defer surgery indefinitely until sestamibi becomes available`,
        `Bilateral neck exploration by an experienced surgeon, with frozen section if needed`,
        `Unilateral exploration of the right side, where adenomas are commoner`,
        `Treat with long-term alendronate`,
        `Total thyroidectomy to include any intrathyroidal gland`,
      ],
      correctAnswer: 1,
      explanation: `She meets the age criterion for surgery. Bilateral neck exploration by an experienced surgeon achieves high cure rates without imaging or intraoperative PTH, and frozen section confirms parathyroid tissue where there is doubt. Deferring surgery delays cure in a young patient. Adenomas are not reliably commoner on one side, so blind unilateral surgery risks failure. Alendronate improves bone density but does not treat the disease. Total thyroidectomy is not indicated and adds unnecessary risk.`,
    },
    {
      id: 'q25',
      question: `A 52-year-old woman has severe postoperative hypocalcaemia that is not correcting despite intravenous calcium gluconate infusion, oral calcium and calcitriol. Phosphate is low. Which additional test is most important?`,
      options: [
        `Serum PTH-related peptide`,
        `Repeat sestamibi scan`,
        `Serum amylase`,
        `Serum magnesium`,
        `24-hour urinary calcium`,
      ],
      correctAnswer: 3,
      explanation: `Hypomagnesaemia is common in hungry bone syndrome and impairs both PTH secretion and end-organ responsiveness to PTH, so hypocalcaemia remains refractory until magnesium is replaced. Serum magnesium should be checked and corrected. PTH-related peptide is relevant to hypercalcaemia of malignancy. Sestamibi scanning has no role in hypocalcaemia. Amylase would be checked for pancreatitis, which is not suggested. Urinary calcium does not guide acute management here.`,
    },
  ],
};

export default article;
