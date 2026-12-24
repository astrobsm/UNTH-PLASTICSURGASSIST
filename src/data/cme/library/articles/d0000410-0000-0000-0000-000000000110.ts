import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Adrenal Surgery: From Incidentaloma to Malignancy',

  overview: `The adrenal glands are small, weighing about 4–6 g each, yet they make hormones that control blood pressure, salt and water balance, glucose metabolism, the response to stress and part of sexual development. Disease of the adrenal therefore presents in two quite different ways. Some patients come with the effects of too much hormone: resistant hypertension with a low potassium, the round face and purple striae of Cushing syndrome, or the attacks of headache, sweating and palpitations of a phaeochromocytoma. Others come with a mass: a lump found by chance on a scan done for something else, or a large, painful tumour that has already invaded the kidney and the vena cava.

Modern adrenal surgery rests on a short series of questions that every student and resident should be able to ask in order. Is the mass secreting a hormone? Is it benign or malignant? Is it unilateral or bilateral? Is the patient safe for operation, and has the hormone excess been controlled first? Which approach, laparoscopic or open, gives the best chance of a complete and safe removal? What will the patient need after the gland is gone? The answers decide almost everything, and errors usually come from skipping one of them: operating on a phaeochromocytoma that was never tested for, biopsying a mass that turns out to be an adrenocortical carcinoma, or discharging a patient after removal of a cortisol-secreting adenoma without hydrocortisone.

This lecture follows that sequence. It begins with the surgical anatomy, embryology and physiology that the operation depends on. It then works through the adrenal incidentaloma, the commonest adrenal problem in current practice, and the four great functional and malignant conditions: primary aldosteronism, adrenal Cushing syndrome, phaeochromocytoma and paraganglioma, and adrenocortical carcinoma. It covers adrenal metastases and the less common masses (myelolipoma, cyst, haemorrhage and infection), then the indications and techniques of adrenalectomy, perioperative care and complications, special groups (children, pregnancy and the elderly), and finally the practical realities of doing this work in a Nigerian teaching hospital where some tests and drugs are hard to obtain.

The core content is pitched at the MBBS final examination. The detail on biochemical cut-offs, genetic syndromes, staging, adjuvant therapy and operative steps is the depth expected in the WACS and NPMCN Part I and Part II examinations, where adrenal questions are usually set as clinical scenarios that test judgement rather than recall.`,

  learningObjectives: [
    'Describe the surgical anatomy, blood supply, venous drainage and embryology of the adrenal glands and relate them to the steps and hazards of right and left adrenalectomy.',
    'Outline the physiology of the adrenal cortex and medulla, the hypothalamic–pituitary–adrenal axis and the renin–angiotensin–aldosterone system, and explain how autonomous secretion suppresses the normal gland.',
    'Evaluate an adrenal incidentaloma systematically for hormone excess and malignant potential, interpret unenhanced CT attenuation, washout and MRI chemical shift findings, and decide between surgery and surveillance.',
    'Diagnose and lateralise primary aldosteronism, adrenal Cushing syndrome and phaeochromocytoma using screening, confirmatory and localisation tests, and recognise the drugs and pre-analytic errors that falsify them.',
    'Prepare a patient with phaeochromocytoma for surgery with alpha-blockade, volume expansion and later beta-blockade, and manage intraoperative hypertensive crises and post-resection hypotension and hypoglycaemia.',
    'Stage adrenocortical carcinoma with the ENSAT system, state the principles of oncological resection, and describe the place of mitotane and cytotoxic chemotherapy.',
    'Compare the laparoscopic transabdominal, posterior retroperitoneoscopic and open approaches to adrenalectomy and choose the right one for a given tumour.',
    'Provide safe perioperative glucocorticoid cover, recognise and treat acute adrenal insufficiency, and plan follow-up after adrenalectomy.',
    'Adapt the evaluation and management of adrenal disease to children, pregnant women, the elderly and resource-limited Nigerian practice.',
  ],

  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `**Adrenalectomy** is the surgical removal of all or part of an adrenal gland. **Total adrenalectomy** removes the whole gland with its periadrenal fat; **partial (cortical-sparing) adrenalectomy** removes the tumour and leaves a vascularised rim of normal cortex, which is used mainly for bilateral hereditary phaeochromocytoma; **bilateral adrenalectomy** removes both glands and commits the patient to lifelong glucocorticoid and mineralocorticoid replacement.

An **adrenal incidentaloma** is an adrenal mass of at least 1 cm discovered on imaging performed for a reason other than suspected adrenal disease. The definition excludes patients being staged for a known cancer, in whom an adrenal mass is a possible metastasis and is assessed differently. A **functioning** adrenal tumour secretes a hormone in excess (aldosterone, cortisol, sex steroids or catecholamines); a **non-functioning** tumour does not.`,
      subsections: [
        {
          title: 'How common is adrenal disease?',
          content: `Adrenal masses are common and become more common with age. Autopsy series and large CT series suggest that an adrenal mass is present in roughly 2–7% of adults, rising to about 10% in people over 70 years; the frequency in practice has risen with the wide use of CT for trauma, abdominal pain and cancer staging. Most incidentalomas are benign non-functioning cortical adenomas.

The approximate make-up of incidentalomas in published series is shown below. The figures vary between series, and series from cancer centres contain far more metastases.

| Diagnosis | Approximate proportion of incidentalomas |
|---|---|
| Cortical adenoma (non-functioning or with MACS) | The large majority (about 80%) |
| Mild autonomous cortisol secretion (a subset of those adenomas) | About 20–50% of adenomas, depending on the cut-off used |
| Phaeochromocytoma | About 3–7% |
| Aldosterone-producing adenoma | Under about 2–5% |
| Adrenocortical carcinoma | Under about 2% overall, much higher in masses over 6 cm |
| Metastasis | Rare in patients without known cancer |
| Myelolipoma, cyst, haematoma, others | Small remainder |

**Primary aldosteronism** is now recognised as the commonest cause of secondary hypertension: it is found in roughly 5–10% of unselected hypertensive patients and in a higher proportion of those with resistant hypertension or hypokalaemia. **Phaeochromocytoma and paraganglioma** are rare, with an incidence of a few cases per million population per year, but they are found in a small fraction of patients screened for hypertension and they are lethal if missed. **Adrenocortical carcinoma** is rarer still, with an incidence of about 0.7–2 cases per million per year and two age peaks: early childhood and the fourth to sixth decades.`,
        },
        {
          title: 'The Nigerian and West African picture',
          content: `Reliable population figures for adrenal tumours in Nigeria do not exist. What is published comes mainly from single-centre case series and case reports of phaeochromocytoma, adrenocortical carcinoma and adrenal masses in children, and these series describe the same pattern seen across sub-Saharan Africa: patients often present late, tumours are frequently large at diagnosis, and biochemical work-up is limited by the availability and cost of tests.

Three points matter for practice here. First, hypertension is very common in Nigerian adults, so primary aldosteronism and phaeochromocytoma are almost certainly underdiagnosed rather than rare; they are simply rarely tested for. Second, people of African ancestry more often have **low-renin hypertension**, which raises the aldosterone-to-renin ratio and increases false positive screening results, so confirmatory testing is particularly important. Third, infections that destroy or enlarge the adrenals, notably **tuberculosis** and disseminated fungal infection such as histoplasmosis, are still seen, and bilateral adrenal enlargement in a wasted patient should prompt a search for both infection and adrenal insufficiency before anyone thinks of surgery.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy and Embryology',
      content: `Each adrenal gland lies in the retroperitoneum on the superomedial aspect of the upper pole of the kidney, enclosed within the renal (Gerota) fascia but in its own compartment separated from the kidney by a thin layer of fascia and fat. This is why the adrenal can be removed without the kidney, and why an adrenal tumour can be dissected away from the kidney unless it has invaded it. The glands are golden yellow because of the lipid content of the cortex, and this colour helps the surgeon tell adrenal tissue from the surrounding fat.

| Feature | Right adrenal | Left adrenal |
|---|---|---|
| Shape | Pyramidal | Crescentic (semilunar) |
| Position | Higher, above the upper pole of the kidney | Lower, along the medial border of the kidney above the hilum |
| Anterior relations | Bare area of the liver, IVC medially, duodenum | Stomach and lesser sac, tail of pancreas, splenic artery and vein |
| Posterior relations | Diaphragm (right crus) | Diaphragm (left crus) |
| Central vein | Short (often under 1 cm), wide, enters the posterior IVC directly | Longer, runs inferomedially, joined by the inferior phrenic vein, enters the left renal vein |
| Chief operative hazard | Tearing the short vein or the IVC | Injury to the pancreatic tail, spleen and splenic vessels |`,
      subsections: [
        {
          title: 'Arterial supply and venous drainage',
          content: `The adrenal has a rich arterial supply from three sources on each side, arriving as many small branches around the gland's periphery like the teeth of a comb:

- **Superior adrenal arteries** from the inferior phrenic artery.
- **Middle adrenal artery** directly from the aorta.
- **Inferior adrenal arteries** from the renal artery.

These small arteries can be divided with energy devices or clips without risk to the gland's viability, which is why the surgical key is not the arteries but the vein. By contrast with the arterial supply, each gland usually drains by **a single central vein**. On the right the vein is short and enters the back of the IVC, so traction on the gland can avulse it and produce a hole in the vena cava that bleeds briskly and is hard to see. On the left the vein is longer and joins the inferior phrenic vein before entering the upper border of the left renal vein, so it is easier to find and control.

Accessory veins occur, especially on the right, where a vein may drain into the right hepatic vein or the right renal vein. Large tumours, phaeochromocytomas in particular, may have big collateral veins. In phaeochromocytoma surgery the traditional teaching is early ligation of the central vein to limit catecholamine release; many experienced surgeons now accept that the vein can be divided whenever it is safest to do so, provided the anaesthetist is ready.`,
        },
        {
          title: 'Embryology and its clinical consequences',
          content: `The adrenal is two organs in one. The **cortex** develops from mesoderm (the coelomic epithelium near the developing gonad), and the **medulla** develops from **neural crest** cells that migrate into the cortex and become chromaffin cells, the same lineage as the sympathetic ganglia.

These origins explain several clinical facts:

- **Adrenal cortical rests** can be found along the path of gonadal descent (near the kidney, the broad ligament, the spermatic cord and the testis). In congenital adrenal hyperplasia, testicular adrenal rest tumours can enlarge under high ACTH.
- **Extra-adrenal chromaffin tissue** lies along the sympathetic chain from the skull base to the pelvis, most notably the **organ of Zuckerkandl** near the origin of the inferior mesenteric artery and the aortic bifurcation. Tumours arising here are **paragangliomas**.
- Neural crest tumours of childhood (**neuroblastoma**, ganglioneuroblastoma and ganglioneuroma) arise in the adrenal medulla or along the sympathetic chain.
- The fetal adrenal is very large because of the fetal zone, which makes precursors for placental oestrogen production and involutes after birth. Neonatal adrenals are therefore relatively large and vulnerable to haemorrhage during difficult delivery.`,
        },
      ],
    },
    {
      title: 'Adrenal Physiology for the Surgeon',
      content: `The cortex has three zones, each with a dominant product. The old mnemonic "salt, sugar, sex: the deeper you go, the sweeter it gets" still helps the student, and the medulla adds the catecholamines.

| Zone | Main hormone | Main regulator | Disease of excess | Disease of deficiency |
|---|---|---|---|---|
| Zona glomerulosa (outer) | Aldosterone | Angiotensin II, potassium | Primary aldosteronism | Hyperkalaemia, salt wasting |
| Zona fasciculata (middle) | Cortisol | ACTH | Cushing syndrome | Adrenal insufficiency |
| Zona reticularis (inner) | DHEA, DHEA sulphate, androstenedione | ACTH | Virilisation, feminisation (usually in carcinoma) | Usually clinically minor |
| Medulla | Adrenaline (epinephrine), noradrenaline (norepinephrine), dopamine | Sympathetic preganglionic fibres | Phaeochromocytoma | Usually clinically silent |`,
      subsections: [
        {
          title: 'The HPA axis and suppression',
          content: `Corticotropin-releasing hormone from the hypothalamus drives ACTH secretion from the anterior pituitary, and ACTH drives cortisol production by the fasciculata. Cortisol feeds back on both the hypothalamus and pituitary. Cortisol has a strong diurnal rhythm, highest on waking and lowest around midnight, and it rises sharply with illness, injury and surgery.

When an adrenal adenoma or carcinoma secretes cortisol autonomously, ACTH falls. The **contralateral gland and the normal tissue around the tumour atrophy** from lack of ACTH. Once the tumour is removed, cortisol falls abruptly but the suppressed axis cannot respond, and the patient becomes acutely adrenally insufficient unless glucocorticoid is given. Recovery of the axis takes months, sometimes more than a year, and is slower the longer and more severe the cortisol excess was. This single piece of physiology accounts for one of the commonest preventable deaths after adrenal surgery.

The same principle applies to the glomerulosa in primary aldosteronism: chronic aldosterone excess suppresses renin and the contralateral glomerulosa, and some patients develop **hyperkalaemia** for weeks after removal of an aldosteronoma.`,
        },
        {
          title: 'Catecholamine synthesis and metabolism',
          content: `Catecholamines are made from tyrosine: tyrosine hydroxylase (the rate-limiting step, inhibited by metyrosine) converts tyrosine to L-DOPA, which becomes dopamine and then noradrenaline. The enzyme **phenylethanolamine N-methyltransferase (PNMT)**, which converts noradrenaline to adrenaline, needs the very high local cortisol concentration found only inside the adrenal. This is why adrenaline-secreting tumours are almost always in the adrenal, while extra-adrenal paragangliomas usually secrete noradrenaline or dopamine.

Inside the tumour, catecholamines are continuously converted by catechol-O-methyltransferase to the **metanephrines**: metanephrine from adrenaline and normetanephrine from noradrenaline (and methoxytyramine from dopamine). Because this conversion happens inside the tumour continuously, while catecholamine release itself is episodic, metanephrines are a far more sensitive marker than catecholamines. This is the physiological basis of the modern biochemical diagnosis of phaeochromocytoma.

| Receptor | Main effects relevant to surgery |
|---|---|
| Alpha-1 | Arteriolar and venous constriction, hypertension, reduced plasma volume |
| Alpha-2 | Presynaptic inhibition of noradrenaline release, inhibition of insulin release, platelet aggregation |
| Beta-1 | Tachycardia, increased contractility, arrhythmia |
| Beta-2 | Vasodilatation in skeletal muscle, bronchodilatation, glycogenolysis and lipolysis |`,
        },
      ],
    },
    {
      title: 'The Adrenal Incidentaloma',
      content: `The incidentaloma is now the commonest reason a surgeon is asked to see a patient with an adrenal problem. Every incidentaloma is assessed with two questions, and both must be answered: **Is it functioning?** and **Is it malignant?** The European Society of Endocrinology (ESE) guideline, developed with ENSAT and updated in 2023, is the reference most units follow.`,
      subsections: [
        {
          title: 'Clinical assessment',
          content: `The history and examination look for signs of hormone excess that the patient may not have mentioned:

- **Cortisol**: weight gain, proximal weakness, easy bruising, thin skin, wide purple striae, new or worsening diabetes, hypertension, osteoporosis or fragility fractures.
- **Catecholamines**: paroxysms of headache, sweating and palpitations, pallor, anxiety, tremor, labile or resistant hypertension, unexplained hypertensive response to anaesthesia, contrast or certain drugs.
- **Aldosterone**: hypertension (often resistant), hypokalaemia, muscle weakness, cramps, polyuria.
- **Sex steroids**: rapid onset of hirsutism, voice deepening, clitoromegaly and amenorrhoea in women; gynaecomastia and testicular atrophy in men. Rapid virilisation or feminisation strongly suggests carcinoma.

A history of previous cancer (lung, kidney, melanoma, breast, gastrointestinal) raises the possibility of metastasis. Bilateral masses raise a different differential: metastases, lymphoma, infection (tuberculosis, histoplasmosis), haemorrhage, bilateral adenomas, primary bilateral macronodular adrenal hyperplasia and congenital adrenal hyperplasia.`,
        },
        {
          title: 'Imaging: is it benign?',
          content: `**Unenhanced CT** is the first and most useful imaging test. Adenomas are rich in intracellular lipid and therefore have low attenuation. A homogeneous mass with an unenhanced attenuation of **10 Hounsfield units (HU) or less** is a benign lipid-rich adenoma for practical purposes, and the ESE 2023 guideline advises no further imaging for such a mass if it is under 4 cm.

When the unenhanced attenuation is above 10 HU, the lesion is indeterminate. Lipid-poor adenomas, carcinomas, phaeochromocytomas and metastases all fall here. Further characterisation uses:

- **Contrast washout CT**: images at 60–70 seconds and again at 15 minutes. Adenomas wash out contrast quickly. An absolute washout of 60% or more, or a relative washout of 40% or more, favours adenoma; the ESE 2023 update notes that washout is less reliable than once thought and should not be used alone to diagnose malignancy.
- **MRI with chemical shift imaging**: loss of signal on opposed-phase images compared with in-phase images indicates intracellular lipid, and therefore adenoma. Phaeochromocytomas are classically very bright on T2-weighted images, though not always.
- **18F-FDG PET-CT**: carcinomas and metastases are usually avid; some adenomas and phaeochromocytomas are also avid, so it is used selectively.

| Feature | Benign adenoma | Adrenocortical carcinoma | Phaeochromocytoma | Metastasis |
|---|---|---|---|---|
| Size | Usually under 4 cm | Usually over 4–6 cm | Variable, often 3–5 cm | Variable |
| Unenhanced CT | 10 HU or less | Over 20 HU | Usually over 10 HU | Over 10 HU |
| Contour and texture | Round, smooth, homogeneous | Irregular, heterogeneous, necrosis, calcification | Heterogeneous, cystic or haemorrhagic change | Irregular, often bilateral |
| Washout | Rapid | Slow | Variable | Slow |
| Growth over time | Little or none | Rapid | Slow | Variable |
| MRI | Signal loss on opposed phase | Heterogeneous, high T2 | Very high T2 signal | High T2 |

Size remains a strong predictor. The risk of carcinoma is low for masses under 4 cm and rises sharply above 6 cm, but size alone cannot separate benign from malignant; a 3 cm carcinoma exists and a 7 cm adenoma exists. Attenuation and texture matter more than an arbitrary centimetre cut-off.`,
        },
        {
          title: 'Hormonal work-up: is it functioning?',
          content: `Every patient with an incidentaloma should have:

1. A **1 mg overnight dexamethasone suppression test** (1 mg orally at 23:00, serum cortisol at 08:00 the next morning). A cortisol of 50 nmol/L (1.8 micrograms/dL) or less excludes autonomous cortisol secretion. Values of 51–138 nmol/L indicate **possible** autonomous cortisol secretion, and values above 138 nmol/L (5 micrograms/dL) indicate autonomous cortisol secretion; the 2023 ESE guideline groups patients above 50 nmol/L without overt Cushing features as **mild autonomous cortisol secretion (MACS)**.
2. **Testing for phaeochromocytoma** with plasma free metanephrines or 24-hour urinary fractionated metanephrines. The ESE 2023 update allows this test to be omitted when the mass is clearly a lipid-rich adenoma (10 HU or less), because phaeochromocytomas almost never have such low attenuation; many surgeons still test every patient going to theatre.
3. **The aldosterone-to-renin ratio** in patients with hypertension or hypokalaemia (spontaneous or diuretic induced).
4. **Sex steroids and steroid precursors** (DHEA sulphate, androstenedione, testosterone in women, oestradiol in men, and where available a urine steroid metabolome) when the imaging or clinical picture suggests carcinoma.

Dexamethasone testing has known pitfalls. Enzyme-inducing drugs such as rifampicin, carbamazepine and phenytoin speed dexamethasone metabolism and cause false positive results, which matters in Nigeria where many patients take antituberculous treatment. Oestrogen-containing contraceptives and pregnancy raise cortisol-binding globulin and total cortisol, also causing false positives.`,
        },
        {
          title: 'Management algorithm',
          content: `Once function and imaging phenotype are known, the decision usually follows this path:

1. **Overtly functioning tumour** (phaeochromocytoma, aldosterone-producing adenoma confirmed as unilateral, cortisol-producing adenoma with Cushing syndrome): adrenalectomy after medical preparation.
2. **Suspicious imaging** (over 20 HU unenhanced, heterogeneous, irregular, large, or with invasion): discuss in the adrenal multidisciplinary team (MDT) and usually proceed to adrenalectomy, open if carcinoma is likely.
3. **Indeterminate mass** (11–20 HU, homogeneous, under 4 cm): the ESE 2023 options are immediate further imaging with another modality (washout CT or MRI), repeat non-contrast CT in about 12 months, or surgery, decided with the patient in the MDT. Growth of more than about 20% and at least 5 mm in maximum diameter over the interval suggests malignancy and favours resection.
4. **Benign non-functioning adenoma** (10 HU or less, homogeneous, under 4 cm): no surgery and no further imaging or routine hormonal follow-up.
5. **Mild autonomous cortisol secretion**: screen for and treat its associated conditions (hypertension, type 2 diabetes, osteoporosis, dyslipidaemia). Adrenalectomy is considered on an individual basis in younger patients with these comorbidities that are difficult to control, especially if they are worsening.

Older guidance advised repeated scans and annual hormone tests for years for every incidentaloma. This is no longer recommended for clear benign adenomas, because the yield is tiny and the radiation and cost are real.`,
        },
        {
          title: 'The role of biopsy',
          content: `**Adrenal biopsy is rarely indicated** and is contraindicated in the routine work-up of an incidentaloma. It cannot reliably distinguish adenoma from carcinoma on a small sample, it can seed a carcinoma along the needle track and turn a curable tumour into an incurable one, and puncture of an unsuspected phaeochromocytoma can cause haemorrhage and a fatal hypertensive crisis.

Biopsy is reserved for a patient with a known extra-adrenal cancer (or suspected lymphoma or infection) in whom the result will change management, **and only after phaeochromocytoma has been biochemically excluded**.`,
        },
      ],
    },
    {
      title: 'Primary Aldosteronism (Conn Syndrome)',
      content: `Primary aldosteronism is autonomous aldosterone production that is not suppressed by sodium loading and that suppresses renin. In 1955 Jerome Conn described the aldosterone-producing adenoma. The clinical importance of the condition is greater than its blood pressure: aldosterone excess causes more stroke, atrial fibrillation, left ventricular hypertrophy and renal damage than the same level of essential hypertension.

The main subtypes are:

| Subtype | Approximate share | Treatment |
|---|---|---|
| Bilateral adrenal hyperplasia (idiopathic hyperaldosteronism) | The majority, about 60% | Mineralocorticoid receptor antagonist |
| Aldosterone-producing adenoma | About 30–40% | Laparoscopic adrenalectomy |
| Unilateral adrenal hyperplasia | Uncommon | Adrenalectomy |
| Aldosterone-producing carcinoma | Rare | Oncological resection |
| Familial hyperaldosteronism (including glucocorticoid-remediable aldosteronism) | Rare | Depends on type; type I responds to glucocorticoid |`,
      subsections: [
        {
          title: 'Who to screen',
          content: `The Endocrine Society guideline recommends screening in hypertensive patients who have any of the following:

- Sustained blood pressure above 150/100 mmHg, or hypertension resistant to three drugs including a diuretic, or controlled only on four or more drugs.
- Hypertension with spontaneous or diuretic-induced **hypokalaemia**.
- Hypertension with an **adrenal incidentaloma**.
- Hypertension with **obstructive sleep apnoea**.
- Hypertension with a family history of early-onset hypertension or stroke at a young age.
- Hypertension in a first-degree relative of a patient with primary aldosteronism.

Hypokalaemia is present in only a minority of patients; a normal potassium does not exclude the diagnosis. This is the most common reason the diagnosis is missed.

The list above comes from the 2016 guideline. The 2025 update of the Endocrine Society guideline goes further and suggests screening every adult with hypertension, and it accepts initial screening while most antihypertensive drugs are continued, interpreting the result in the light of those drugs. Units differ in how far they have adopted this; in a low-renin population such as ours, the practical message is to screen widely and to confirm carefully.`,
        },
        {
          title: 'Screening and confirmation',
          content: `The screening test is the **aldosterone-to-renin ratio (ARR)**, taken in the morning after the patient has been up for at least 2 hours and then seated for 5–15 minutes. The cut-off depends on the assay and units, so each laboratory's reference must be used; a raised ratio with a raised absolute aldosterone and a suppressed renin is positive.

Before testing, correct hypokalaemia (low potassium suppresses aldosterone and causes false negatives) and allow a normal salt intake. Several drugs interfere:

| Drug | Effect on ARR | Practical advice |
|---|---|---|
| Spironolactone, eplerenone, amiloride | Raise renin, false negative | Stop for at least 4 weeks if safe |
| Thiazide and loop diuretics | Raise renin, false negative | Stop for at least 4 weeks if safe |
| ACE inhibitors, ARBs, dihydropyridine calcium channel blockers | Raise renin, false negative | Interpret with care; change if result unclear |
| Beta-blockers, central alpha-2 agonists (methyldopa, clonidine), NSAIDs | Suppress renin, false positive | Stop for about 2 weeks if safe |
| Oestrogen-containing pills (direct renin assays) | Lower direct renin, false positive | Interpret with care |

Verapamil (slow release), hydralazine and alpha-blockers such as doxazosin have little effect and are used to control blood pressure while testing. A positive screen is confirmed with a suppression test: **saline infusion test** (2 L of 0.9% saline over 4 hours, failure of aldosterone to suppress), **oral salt loading**, **fludrocortisone suppression** or **captopril challenge**. A patient with spontaneous hypokalaemia, undetectable renin and a clearly raised aldosterone may not need confirmation.`,
        },
        {
          title: 'Subtype and lateralisation',
          content: `Once the diagnosis is confirmed, an **adrenal CT** is done to exclude a large mass that might be a carcinoma and to look for an adenoma. CT alone cannot reliably lateralise the disease. Non-functioning incidentalomas are common in older patients, so the nodule seen on CT may not be the source, and small aldosteronomas may not be seen at all. Operating on CT findings alone removes the wrong gland, or an unnecessary one, in a substantial proportion of patients.

**Adrenal vein sampling (AVS)** is the reference standard for lateralisation. Blood is sampled from both adrenal veins and a peripheral vein, often under ACTH (cosyntropin) stimulation. Cortisol is measured to confirm the catheter is in the adrenal vein (selectivity index), and aldosterone-to-cortisol ratios are compared between the two sides (lateralisation index); a ratio of about 4 or more between the sides indicates unilateral disease. The right adrenal vein is short and difficult to cannulate, and AVS needs an experienced interventional radiologist.

The Endocrine Society guideline allows surgery without AVS in a patient **under 35 years** with spontaneous hypokalaemia, marked aldosterone excess and a clear unilateral adenoma on CT. Where AVS is unavailable, as it is in most Nigerian centres, the options are referral, careful selection of such patients, or lifelong medical therapy.`,
        },
        {
          title: 'Treatment and outcomes',
          content: `**Unilateral disease** is treated by laparoscopic adrenalectomy. Preoperatively the potassium is normalised and blood pressure controlled, usually with spironolactone. Potassium supplements and spironolactone are stopped at operation, and potassium is checked in the first days and again in the first weeks, because a minority of patients (roughly 5–15% in published series, more in older patients and those with reduced renal function) develop hyperkalaemia from suppression of the remaining glomerulosa; a few need fludrocortisone for a time.

The international PASO consensus classifies outcomes. Complete **biochemical success** (normal potassium and ARR) is achieved in most patients after a correctly selected adrenalectomy. Complete **clinical success** (normal blood pressure off all drugs) is achieved in a smaller fraction, roughly a third to a half, because many patients also have essential hypertension or established vascular damage. Younger patients, women, those with a short duration of hypertension and those on fewer drugs do best. Even without cure, most patients need fewer drugs.

**Bilateral disease** is treated medically with a mineralocorticoid receptor antagonist. Spironolactone is started at about 12.5–25 mg daily and increased according to blood pressure and potassium, commonly to 50–100 mg daily; gynaecomastia, breast pain and menstrual disturbance are dose related. Eplerenone (twice daily, shorter acting) is an alternative with fewer antiandrogenic effects. Amiloride is a cheaper alternative where these are not tolerated. The renin level on treatment is a useful marker; a renin that remains suppressed suggests undertreatment.`,
        },
      ],
    },
    {
      title: 'Adrenal Cushing Syndrome',
      content: `Cushing syndrome is the clinical state produced by chronic glucocorticoid excess. The commonest cause overall is **exogenous** steroid use, including oral prednisolone, high-potency topical steroids and, in Nigeria, steroid-containing skin-lightening creams and unregulated "body-building" or appetite preparations, and this must be excluded first. Endogenous Cushing syndrome is either **ACTH-dependent** (pituitary adenoma, known as Cushing disease, or ectopic ACTH from a neuroendocrine tumour) or **ACTH-independent**, arising in the adrenal itself.

| Cause | ACTH | Typical features |
|---|---|---|
| Cortisol-secreting adrenal adenoma | Suppressed | Single mass, usually 2–4 cm, pure cortisol excess |
| Adrenocortical carcinoma | Suppressed | Large mass, rapid onset, often with androgen excess |
| Primary bilateral macronodular adrenal hyperplasia (PBMAH) | Suppressed or low | Both glands very enlarged with nodules; often older adults |
| Primary pigmented nodular adrenocortical disease (PPNAD) | Suppressed | Young patients, small pigmented nodules, often Carney complex |
| Cushing disease (pituitary) | Normal or raised | Often subtle; adrenals normal or diffusely enlarged |
| Ectopic ACTH | Markedly raised | Rapid onset, severe hypokalaemia, pigmentation, weight loss |`,
      subsections: [
        {
          title: 'Clinical features',
          content: `The features that best separate Cushing syndrome from simple obesity and metabolic syndrome are those of **protein catabolism**: easy bruising, thin skin, wide (over 1 cm) violaceous striae, proximal myopathy (difficulty rising from a squatting position) and, in children, weight gain with **slowing of linear growth**. Other features include central obesity, moon face, dorsocervical and supraclavicular fat pads, plethora, hypertension, glucose intolerance, osteoporosis with vertebral fractures, acne, hirsutism, menstrual disturbance, depression, poor wound healing and susceptibility to infection. On dark skin, plethora is hard to see, and striae may look dark rather than purple; examine carefully.`,
        },
        {
          title: 'Diagnosis in three steps',
          content: `**Step one: confirm hypercortisolism.** Start with one or more of the following first-line tests (Endocrine Society guideline), and confirm an abnormal result with a second, different test:

- 1 mg overnight dexamethasone suppression test: failure to suppress cortisol to 50 nmol/L or less.
- Late-night salivary cortisol on two occasions: raised.
- 24-hour urinary free cortisol on two collections: raised (more than the upper limit of normal for the assay).

**Step two: establish ACTH dependence.** A plasma ACTH that is suppressed (commonly below about 10 pg/mL, or 2 pmol/L) indicates an adrenal cause. A normal or raised ACTH points to a pituitary or ectopic source and is not an adrenal surgical problem, apart from the role of bilateral adrenalectomy described below. ACTH degrades quickly, so the sample must be taken into a chilled EDTA tube and separated promptly.

**Step three: localise.** For ACTH-independent disease, adrenal CT shows the adenoma, carcinoma or bilateral hyperplasia. Imaging features of malignancy, a large size, or a raised DHEA sulphate and androgens with cortisol excess suggest carcinoma; a pure cortisol-secreting adenoma usually has a low or low-normal DHEA sulphate because ACTH is suppressed.`,
        },
        {
          title: 'Surgery and bilateral adrenalectomy',
          content: `A **unilateral cortisol-secreting adenoma** is treated by laparoscopic adrenalectomy, which is curative. Before surgery, control blood pressure and glucose, correct hypokalaemia, start venous thromboembolism (VTE) prophylaxis (hypercortisolism is strongly prothrombotic), consider cover against Pneumocystis and other infections in severe cases, and in severe or prolonged disease consider preoperative medical treatment to lower cortisol, for example with metyrapone or ketoconazole, under endocrine guidance. Tissues are friable and wound healing is poor, so close wounds carefully.

**Bilateral adrenalectomy** is indicated for PBMAH and PPNAD causing overt Cushing syndrome, and as a definitive treatment for ACTH-dependent Cushing syndrome when the source cannot be removed: Cushing disease after failed pituitary surgery, or ectopic ACTH from an occult or unresectable tumour with life-threatening hypercortisolism. It produces immediate control but commits the patient to lifelong hydrocortisone and fludrocortisone, with a lifelong risk of adrenal crisis.

After bilateral adrenalectomy for Cushing disease, **Nelson syndrome** (corticotroph tumour progression) can develop: an enlarging pituitary adenoma, very high ACTH and skin hyperpigmentation, sometimes with visual field loss from chiasmal compression. These patients need pituitary MRI and ACTH surveillance.`,
        },
        {
          title: 'Mild autonomous cortisol secretion',
          content: `Many adenomas secrete a little cortisol without causing the overt syndrome. MACS is defined by failure to suppress cortisol to 50 nmol/L or less after 1 mg dexamethasone in a patient without overt clinical features. It is associated with more hypertension, type 2 diabetes, osteoporosis and cardiovascular events, and with higher mortality in cohort studies.

Whether adrenalectomy helps is not settled. Small randomised and observational studies suggest improvement in blood pressure and glucose control in some patients after surgery. The ESE 2023 guideline therefore recommends an individual decision taking account of age, the degree of cortisol excess and the burden and trend of comorbidities, rather than routine surgery. If surgery is done, the patient needs perioperative glucocorticoid cover exactly as for overt Cushing syndrome, because the contralateral gland may be suppressed; postoperative adrenal insufficiency is common.`,
        },
      ],
    },
    {
      title: 'Phaeochromocytoma and Paraganglioma: Diagnosis',
      content: `A **phaeochromocytoma** is a catecholamine-producing tumour of the chromaffin cells of the adrenal medulla. A **paraganglioma** arises from extra-adrenal paraganglia: **sympathetic** paragangliomas in the thorax, abdomen and pelvis usually secrete catecholamines, whereas **parasympathetic** paragangliomas of the head and neck (carotid body, jugular, vagal and tympanic) are usually non-secreting. Together they are referred to as PPGL.

The classical "rule of tens" (10% bilateral, 10% extra-adrenal, 10% malignant, 10% familial, 10% in children) should now be discarded. About 30–40% of PPGLs carry a germline mutation, far more than 10%, and the WHO no longer classifies these tumours as benign or malignant. Every PPGL is regarded as having some metastatic potential, and the term **metastatic PPGL** is used only when chromaffin tissue is found where it does not normally occur, such as lymph nodes, bone, liver or lung.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `The classical triad is **headache, sweating and palpitations**, and when all three occur in a hypertensive patient, phaeochromocytoma is highly likely. Hypertension may be sustained, paroxysmal, or absent. Other features include pallor (not flushing), tremor, anxiety, a sense of impending doom, weight loss, hyperglycaemia, orthostatic hypotension (from volume contraction) and catecholamine cardiomyopathy. Some tumours are found as incidentalomas without symptoms.

Attacks can be precipitated by:

- Physical pressure on the tumour, exercise, straining, micturition (bladder paraganglioma).
- Anaesthesia induction, intubation, and surgery done without preparation.
- Drugs: **beta-blockers given without alpha-blockade**, metoclopramide, glucocorticoids (including dexamethasone), tricyclic antidepressants, monoamine oxidase inhibitors, some antipsychotics, sympathomimetics and glucagon.
- Contrast angiography was formerly blamed; modern non-ionic contrast for CT is considered safe.

A **phaeochromocytoma crisis** is a medical emergency: severe hypertension or alternating hypertension and hypotension, pulmonary oedema, myocardial ischaemia or infarction, arrhythmia, stroke, lactic acidosis and multi-organ failure. It is a recognised cause of unexpected death during unrelated surgery, childbirth and labour in women whose tumour was never diagnosed.`,
        },
        {
          title: 'Biochemical diagnosis',
          content: `**Biochemistry comes before imaging.** The first-line test (Endocrine Society 2014 guideline) is **plasma free metanephrines** (metanephrine and normetanephrine, with methoxytyramine if available) or **24-hour urinary fractionated metanephrines**. Plasma metanephrines have a sensitivity of about 95% or more, so a normal result practically excludes a secreting tumour.

Pre-analytic conditions matter. Plasma samples are best taken after the patient has lain **supine for about 30 minutes** with an indwelling cannula, and reference ranges for supine sampling should be used; seated sampling increases false positives. Interfering factors include tricyclic antidepressants, phenoxybenzamine, sympathomimetics, levodopa, paracetamol with some assays, acute illness, obstructive sleep apnoea and withdrawal states.

Interpretation:

- An increase of **more than three to four times the upper limit** of normal makes the diagnosis almost certain.
- A smaller increase is often a false positive; repeat under ideal conditions, review drugs, and consider the **clonidine suppression test** (clonidine suppresses normal sympathetic release but not autonomous tumour secretion).
- **Normetanephrine** predominance suggests an extra-adrenal tumour or a VHL or SDH-related tumour; **metanephrine** predominance indicates an adrenal tumour, typical of MEN2 and NF1; raised **methoxytyramine** suggests a dopamine-secreting tumour, often SDHB related, with a higher risk of metastasis.

Plain catecholamines and vanillylmandelic acid (VMA) are less sensitive and should not be relied on to exclude the disease, although in centres where metanephrines are unavailable a very high urinary VMA or catecholamine level still supports the diagnosis.`,
        },
        {
          title: 'Localisation imaging',
          content: `After biochemical confirmation, **CT or MRI of the abdomen and pelvis** locates most tumours; the large majority are adrenal. CT shows an enhancing mass with an unenhanced attenuation over 10 HU, often with cystic or haemorrhagic areas. MRI is preferred in children, in pregnancy, for head and neck paragangliomas and when contrast must be avoided; the tumour is usually very bright on T2-weighted images.

Functional imaging is used to find extra-adrenal, multifocal or metastatic disease, especially in large tumours, paragangliomas, young patients and carriers of mutations such as SDHB:

- **68Ga-DOTATATE PET-CT** (somatostatin receptor imaging) is the most sensitive test for most hereditary and metastatic PPGLs.
- **18F-FDOPA PET** is very good for adrenal and many hereditary tumours.
- **18F-FDG PET** is useful in SDHB-related and metastatic disease.
- **123I-MIBG scintigraphy** is less sensitive than PET, but it remains important because it selects patients for 131I-MIBG therapy.`,
        },
        {
          title: 'Genetics: test every patient',
          content: `The Endocrine Society recommends that **every patient with a PPGL be considered for germline genetic testing**. A positive result changes management of the patient (risk of bilateral or multiple tumours, metastasis and associated cancers) and of the family.

| Syndrome | Gene | Associated features | Tumour behaviour |
|---|---|---|---|
| MEN2A | RET | Medullary thyroid carcinoma, primary hyperparathyroidism | Adrenal, often bilateral, adrenaline secreting, metastasis uncommon |
| MEN2B | RET | Medullary thyroid carcinoma, mucosal neuromas, marfanoid habitus | As MEN2A |
| von Hippel–Lindau | VHL | Renal cell carcinoma, haemangioblastoma, pancreatic cysts and neuroendocrine tumours | Adrenal, often bilateral, noradrenaline secreting |
| Neurofibromatosis type 1 | NF1 | Café-au-lait macules, neurofibromas, axillary freckling | Usually adrenal, adrenaline secreting |
| Hereditary paraganglioma syndromes | SDHB, SDHD, SDHC, SDHA, SDHAF2 | Head and neck and abdominal paragangliomas, renal cancer, GIST | SDHB tumours carry the highest metastatic risk |
| Others | TMEM127, MAX, FH and others | Variable | Variable |

Molecular clusters help explain the biochemistry: the **pseudohypoxic cluster** (VHL, SDHx) produces mainly noradrenergic or dopaminergic tumours, while the **kinase signalling cluster** (RET, NF1, TMEM127, MAX) produces adrenergic tumours. In a patient with MEN2, the phaeochromocytoma must be excluded and, if present, removed **before** thyroidectomy for medullary carcinoma.`,
        },
      ],
    },
    {
      title: 'Phaeochromocytoma: Perioperative Management',
      content: `Before alpha-blockade was introduced, operative mortality for phaeochromocytoma was reported at 30–50%. With modern preparation, anaesthesia and surgery, it is now well under 1–3% in experienced centres. Preparation does three things: it controls blood pressure and arrhythmia, it **restores the contracted plasma volume**, and it blunts the surges that occur during induction and tumour handling. Preparation is a joint task for the endocrinologist, anaesthetist and surgeon, and a patient with a phaeochromocytoma should never be taken to theatre electively without it.`,
      subsections: [
        {
          title: 'Alpha-blockade',
          content: `Alpha-blockade is started **7–14 days before surgery** (longer in patients with cardiomyopathy or recent myocardial infarction).

| Drug | Type | Typical regimen (adult) | Notes |
|---|---|---|---|
| Phenoxybenzamine | Non-selective, irreversible alpha blocker | 10 mg orally once or twice daily, increased every 2–3 days, commonly to about 1 mg/kg/day in divided doses | Long acting, causes more postoperative hypotension, nasal stuffiness, reflex tachycardia; expensive and often unavailable |
| Doxazosin | Selective, competitive alpha-1 blocker | 2 mg orally daily, increased to 8–16 mg or more daily as needed | Less reflex tachycardia, shorter acting, widely available |
| Prazosin | Selective alpha-1 blocker | 1 mg orally two or three times daily, first dose at night, increased as needed | Short acting, first-dose hypotension |
| Terazosin | Selective alpha-1 blocker | 1 mg orally daily, increased as needed | Alternative to doxazosin |

The randomised PRESCRIPT trial (Buitenwerf and colleagues, 2020) compared phenoxybenzamine with doxazosin. Phenoxybenzamine gave slightly better intraoperative haemodynamic control, but clinical outcomes and complications did not differ, so either drug is acceptable. Guidelines differ in their preference; use what is available and titrate to target.

Common treatment targets are a **seated blood pressure below about 130/80 mmHg**, with **systolic pressure not below about 90 mmHg on standing** (mild orthostatic hypotension shows that blockade is effective), and a heart rate of about 60–70 per minute seated and 70–80 per minute standing. Nasal stuffiness is a useful sign of adequate blockade.`,
        },
        {
          title: 'Volume, beta-blockade and adjuncts',
          content: `**Volume expansion**: from the second or third day of alpha-blockade the patient takes a **high-sodium diet and generous fluids** (for example 2.5–3 L daily, if the heart allows), and some units give intravenous saline the evening before surgery. This reduces the profound hypotension that follows tumour removal. Haematocrit falls as plasma volume is restored.

**Beta-blockade** is added only **after adequate alpha-blockade, usually 3–4 days later**, to control tachycardia or arrhythmia. A beta-blocker given first or alone blocks beta-2 mediated vasodilatation in muscle and leaves alpha-mediated vasoconstriction unopposed, which can precipitate a hypertensive crisis and acute heart failure. Cardioselective agents such as atenolol or metoprolol, or propranolol, are used. Labetalol is not recommended as the first or only agent, because its beta effect is greater than its alpha effect.

**Calcium channel blockers** (nifedipine modified release or amlodipine) can be added when alpha-blockade alone does not control blood pressure, or used instead of alpha-blockade in patients with mild hypertension or intolerance. **Metyrosine**, which inhibits tyrosine hydroxylase, reduces catecholamine synthesis and is used with alpha-blockade in large or very active tumours, where available.

Echocardiography is advised before surgery in patients with long-standing hypertension, symptoms of heart failure or very high metanephrines, to detect catecholamine cardiomyopathy.`,
        },
        {
          title: 'Intraoperative management',
          content: `An anaesthetist experienced with these tumours is essential. Standard practice includes:

- **Invasive arterial monitoring** placed before induction, with central venous access and large-bore cannulae.
- Smooth induction and intubation with adequate depth; avoidance of drugs that release histamine (morphine and atracurium are often avoided), drugs that stimulate the sympathetic system (ketamine, ephedrine), metoclopramide, droperidol and desflurane at high concentration.
- **Short-acting vasodilators ready and running**: sodium nitroprusside, glyceryl trinitrate, clevidipine or nicardipine infusions; phentolamine in 1–5 mg intravenous boluses; magnesium sulphate, which inhibits catecholamine release and is a vasodilator and antiarrhythmic.
- **Short-acting beta-blockade** for tachyarrhythmia: esmolol infusion, or small boluses of metoprolol.
- **Communication**: the surgeon tells the anaesthetist before handling the tumour and before ligating the adrenal vein.

The dangerous moments are induction, pneumoperitoneum, tumour manipulation and the moment after the vein is divided. **When venous drainage is interrupted, catecholamine levels fall abruptly** and the blood pressure can drop sharply. Vasodilators are stopped, fluid is given, and noradrenaline, phenylephrine or vasopressin may be needed. Persisting hypotension that does not respond suggests bleeding, residual alpha-blockade or, after bilateral surgery, adrenal insufficiency.`,
        },
        {
          title: 'Postoperative care and follow-up',
          content: `The first 24–48 hours are spent in a high-dependency or intensive care setting:

- **Hypotension** from residual alpha-blockade and sudden catecholamine withdrawal: give fluid first, then vasopressors if needed.
- **Hypoglycaemia** from rebound hyperinsulinaemia (catecholamines suppress insulin, and the suppression lifts once the tumour is gone): check capillary glucose every 1–2 hours for the first several hours and then regularly for 24–48 hours, with dextrose-containing fluids when needed. It can be profound and may present only as delayed waking or confusion.
- **Adrenal insufficiency** after bilateral or cortical-sparing surgery: give stress-dose hydrocortisone.
- Antihypertensives are usually stopped. Persistent hypertension suggests residual tumour, metastasis, coexistent essential hypertension or renal damage.

**Plasma or urinary metanephrines are measured 2–6 weeks after surgery** to confirm cure, then at least annually for life (ESE guidance suggests at least 10 years for all and lifelong for high-risk patients such as young patients, mutation carriers, and those with large or paraganglioma tumours). Recurrence or metastasis can appear decades later, and there is no reliable histological way to predict which tumours will behave badly, although scoring systems such as PASS and GAPP are used.`,
        },
        {
          title: 'Metastatic and unresectable PPGL',
          content: `Metastatic disease is found in a minority of PPGLs, more often with large tumours, extra-adrenal primaries, raised methoxytyramine and SDHB mutations. Survival is highly variable, and many patients live for years with slowly progressive disease, so treatment aims at control of hormone excess, symptoms and tumour growth.

- **Alpha-blockade** (with beta-blockade and metyrosine where available) continues for as long as the tumour secretes, including before any procedure.
- **Surgical debulking** of the primary and resectable metastases can reduce hormone excess and symptoms and may improve the response to later therapy, although it is rarely curative.
- **Radionuclide therapy**: 131I-MIBG for MIBG-avid disease, or peptide receptor radionuclide therapy (177Lu-DOTATATE) for somatostatin receptor-positive disease.
- **Chemotherapy**: cyclophosphamide, vincristine and dacarbazine (CVD), or temozolomide, particularly for rapidly progressive disease; tyrosine kinase inhibitors such as sunitinib are options in some centres.
- **Local therapy** for bone metastases (radiotherapy, ablation) relieves pain and prevents fractures.

These patients belong in a specialist centre; in our setting the realistic aims are good alpha-blockade, careful debulking where safe, palliation and referral where possible.`,
        },
      ],
    },
    {
      title: 'Adrenocortical Carcinoma',
      content: `Adrenocortical carcinoma (ACC) is a rare and aggressive malignancy of the adrenal cortex. About half to 60% of tumours are functioning, most commonly secreting cortisol, androgens or both; a rapidly progressive Cushing syndrome with virilisation in a woman is almost diagnostic. The remainder present with abdominal or flank pain, a palpable mass, weight loss and fever, or are found on imaging. Most adult tumours are large, often over 10 cm, by the time of diagnosis, and many already invade the kidney, liver, IVC or diaphragm or have spread to the lungs, liver, bone or lymph nodes.

Most adult cases are sporadic. Hereditary associations include **Li–Fraumeni syndrome** (TP53; a particular founder variant explains the high incidence of childhood ACC in southern Brazil), **Beckwith–Wiedemann syndrome**, **Lynch syndrome**, MEN1 and familial adenomatous polyposis. All children with ACC, and adults with a suggestive family history, should be offered TP53 testing.`,
      subsections: [
        {
          title: 'Work-up',
          content: `The ESE and ENSAT guideline (2018) recommends that every patient with suspected ACC has:

- A **full hormonal work-up before surgery**: 1 mg dexamethasone test, ACTH, 24-hour urinary free cortisol, DHEA sulphate, androstenedione, 17-hydroxyprogesterone, testosterone (women), oestradiol (men and postmenopausal women), aldosterone and renin in hypertensive or hypokalaemic patients, and **metanephrines to exclude phaeochromocytoma**. The pattern of steroids secreted becomes a tumour marker for follow-up, and cortisol excess predicts postoperative adrenal insufficiency.
- **Staging imaging**: CT of the chest, abdomen and pelvis with contrast, or MRI of the abdomen; FDG PET-CT is useful in selected cases. Assess the IVC and renal vein for tumour thrombus.
- **No biopsy** when the tumour is resectable. Biopsy risks tumour spillage and is diagnostically unreliable; the only role is to prove the diagnosis before systemic therapy in an unresectable or metastatic tumour, after phaeochromocytoma has been excluded.`,
        },
        {
          title: 'Pathology and staging',
          content: `Histology distinguishes carcinoma from adenoma using the **Weiss score**, which counts nine features (high nuclear grade, mitotic rate over 5 per 50 high-power fields, atypical mitoses, clear cells comprising 25% or less of the tumour, diffuse architecture, necrosis, and venous, sinusoidal and capsular invasion); a score of 3 or more indicates carcinoma. The **Ki-67 proliferation index** is the most important prognostic marker in resected disease, and the resection margin status (R0, R1, R2 or RX) matters as much as the stage.

The **ENSAT staging system** is now standard:

| ENSAT stage | Definition |
|---|---|
| I | Tumour 5 cm or less, confined to the adrenal, no nodes, no metastases |
| II | Tumour over 5 cm, confined to the adrenal, no nodes, no metastases |
| III | Infiltration of surrounding tissue, or tumour thrombus in the IVC or renal vein, or positive regional lymph nodes |
| IV | Distant metastases |

In the ENSAT validation cohort (Fassnacht and colleagues, 2009), five-year disease-specific survival was roughly 80% for stage I, 60% for stage II, 50% for stage III and 13% for stage IV. Overall five-year survival across all stages is poor, in the region of 20–45% in most series, because so many tumours present late.`,
        },
        {
          title: 'Surgery for carcinoma',
          content: `**Complete (R0) en bloc resection by an experienced adrenal surgeon is the only potential cure.** The principles are:

- Remove the tumour with its periadrenal fat **without breaching the capsule**; spillage greatly increases local recurrence and peritoneal spread.
- Remove adjacent organs en bloc when they are invaded (kidney, spleen, distal pancreas, liver segments, diaphragm). Do not "shell out" a carcinoma.
- Perform **locoregional lymphadenectomy** (periadrenal and renal hilar nodes, and nodes along the aorta or IVC on the affected side), which improves staging and may improve outcome.
- Manage **IVC tumour thrombus** with vascular control, sometimes with cardiopulmonary bypass for thrombus reaching the right atrium, in a centre that can do it.
- **Open adrenalectomy** is the standard for known or strongly suspected ACC, and is mandatory for tumours with local invasion. Laparoscopic resection is acceptable only for small tumours without evidence of invasion, in expert hands, and must be converted immediately if dissection becomes difficult or the capsule is at risk.

Outcomes are clearly better in high-volume centres. For recurrent disease, repeat resection is worthwhile if the disease-free interval was long (commonly more than 12 months) and complete resection is possible. Surgery for metastatic disease is considered only for limited, completely resectable disease or for symptom control in severe hormone excess.`,
        },
        {
          title: 'Mitotane and systemic therapy',
          content: `**Mitotane** is an adrenolytic drug derived from the insecticide DDT. It is given orally with fatty food, starting at about 1–2 g daily and increasing over weeks to a maintenance dose commonly of 3–6 g daily, with the aim of a plasma level of **14–20 mg/L**. It is toxic: nausea, diarrhoea, anorexia, fatigue, ataxia and confusion, hypercholesterolaemia, hepatitis and gynaecomastia are common, and levels above 20 mg/L cause neurotoxicity. Mitotane destroys normal adrenal cortex as well and increases the metabolism of glucocorticoids, so **every patient on mitotane needs hydrocortisone replacement at higher than normal doses**, and many need fludrocortisone.

**Adjuvant mitotane** is recommended after surgery in patients at high risk of recurrence (stage III, R1 or RX resection, or Ki-67 above 10%), started as early as possible and continued for at least 2 years. The randomised ADIUVO trial (published in 2023) found no recurrence-free survival benefit in **low-to-intermediate risk** patients (R0, stage I–III, Ki-67 10% or less), who can be observed. Adjuvant radiotherapy to the tumour bed is considered after R1 or RX resection and in some stage III tumours.

For advanced or metastatic disease, the FIRM-ACT trial (Fassnacht and colleagues, NEJM 2012) established **etoposide, doxorubicin and cisplatin plus mitotane (EDP-M)** as first-line chemotherapy; it improved response rates and progression-free survival compared with streptozotocin plus mitotane. Follow-up imaging of the chest and abdomen every 3 months for the first 2 years is recommended, then at longer intervals for at least 10 years.`,
        },
      ],
    },
    {
      title: 'Metastases and Other Adrenal Masses',
      content: `Not every adrenal mass is a cortical or medullary tumour. The adrenal is a common site of metastasis and can be enlarged by fat, cysts, blood and infection. Knowing these entities prevents unnecessary operations and helps the surgeon pick out the few that need one.

| Lesion | Key imaging feature | Surgical indication |
|---|---|---|
| Metastasis | Indeterminate, often bilateral, FDG avid, known primary | Isolated metastasis with controlled primary in selected patients |
| Myelolipoma | Macroscopic fat, below about –30 HU | Symptoms, haemorrhage, or very large size (often over 6–8 cm) |
| Adrenal cyst | Thin wall, fluid attenuation, no enhancement | Symptoms, size, or complex features suggesting a cystic tumour |
| Adrenal haemorrhage | High attenuation that does not enhance, shrinks over time | Rarely; exclude an underlying tumour on follow-up imaging |
| Tuberculosis or histoplasmosis | Bilateral enlargement, later calcification | None; treat the infection and the adrenal insufficiency |
| Lymphoma | Bilateral, homogeneous, large | None; biopsy and chemotherapy |
| Ganglioneuroma | Homogeneous, low attenuation, delayed enhancement | Resection for diagnosis and symptoms |`,
      subsections: [
        {
          title: 'Adrenal metastases',
          content: `The adrenal is one of the commonest sites of haematogenous metastasis, particularly from carcinoma of the **lung**, kidney, breast, gastrointestinal tract and from **melanoma**. In a patient with a known cancer, an indeterminate adrenal mass that is new or enlarging is a metastasis until proved otherwise; FDG PET-CT is helpful, and biopsy is occasionally needed when the result will change treatment (after excluding phaeochromocytoma).

**Metastasectomy** is considered when the adrenal is the only site of metastatic disease, the primary is controlled, the disease-free interval is long, and the patient is fit. Selected patients, especially with non-small-cell lung cancer, renal cell carcinoma and melanoma, achieve prolonged survival. Laparoscopic removal is acceptable for small, well-defined metastases; invasive lesions need an open approach. Bilateral metastases rarely destroy enough cortex to cause adrenal insufficiency, but this should be checked when the patient is unwell.`,
        },
        {
          title: 'Myelolipoma, cysts and haemorrhage',
          content: `**Myelolipoma** is a benign tumour of fat and bone marrow elements. Macroscopic fat with attenuation below about –30 HU on CT is diagnostic, and small asymptomatic lesions need no follow-up. Surgery is indicated for pain, haemorrhage or mass effect; most surgeons operate on very large lesions because of the risk of spontaneous bleeding.

**Adrenal cysts** are usually endothelial (lymphangiomatous) or pseudocysts after old haemorrhage; parasitic (hydatid) cysts are rare. Simple cysts can be observed. Complex, thick-walled or enlarging cysts may represent a cystic phaeochromocytoma or carcinoma, so test metanephrines before any intervention.

**Adrenal haemorrhage** occurs in neonates after traumatic delivery, after blunt abdominal trauma (more often on the right, often with liver injury), in patients on anticoagulants or with antiphospholipid syndrome, and in severe sepsis, classically meningococcal septicaemia with bilateral adrenal haemorrhage (**Waterhouse–Friderichsen syndrome**). Bilateral haemorrhage causes acute adrenal insufficiency, which must be treated immediately with hydrocortisone. A unilateral haematoma is followed with imaging until it resolves, to exclude an underlying tumour.`,
        },
        {
          title: 'Infection and adrenal insufficiency',
          content: `**Tuberculosis** was historically the commonest cause of primary adrenal insufficiency (Addison disease) and remains important in Nigeria and across Africa. The glands are enlarged early and calcify late. Disseminated **histoplasmosis**, cryptococcosis, CMV infection in advanced HIV disease, and paracoccidioidomycosis in South America also involve the adrenals. These patients present with weakness, weight loss, hyperpigmentation, hypotension, hyponatraemia and hyperkalaemia.

The surgical lesson is twofold. Bilateral adrenal masses in a chronically ill patient are not a surgical problem until infection and lymphoma have been excluded; and a patient who needs another operation must be tested and covered with glucocorticoid. Rifampicin accelerates cortisol metabolism, so a patient with tuberculous adrenalitis on rifampicin needs a higher hydrocortisone dose.`,
        },
      ],
    },
    {
      title: 'Adrenalectomy: Indications and Choice of Approach',
      content: `The indications for adrenalectomy can be summarised as follows:

- **All phaeochromocytomas** and functioning paragangliomas, after preparation.
- **Unilateral primary aldosteronism** (adenoma or unilateral hyperplasia) confirmed by AVS or by the criteria above.
- **Cortisol-secreting adenoma** causing Cushing syndrome, and selected patients with MACS.
- **Suspected or proven ACC**, and other masses with suspicious imaging.
- **Indeterminate masses** that grow on surveillance, or for which the patient chooses surgery after counselling.
- **Large non-functioning masses**: many surgeons operate on homogeneous masses over about 4–6 cm that are not clearly benign, while a clearly benign lipid-rich adenoma does not need removal on size alone.
- **Isolated adrenal metastasis** in selected patients.
- **Bilateral adrenalectomy** for refractory ACTH-dependent Cushing syndrome, PBMAH and PPNAD.
- **Symptomatic** benign masses (myelolipoma, cysts) and adrenal haemorrhage with an underlying tumour.`,
      subsections: [
        {
          title: 'Comparing the approaches',
          content: `Laparoscopic adrenalectomy, first reported by Gagner in 1992, has become the standard for most benign adrenal tumours. Compared with open surgery it reduces pain, blood loss, wound complications, hospital stay and return to work. The choice between approaches depends on the tumour, the patient's body habitus and previous operations, and the surgeon's training.

| Approach | Best for | Advantages | Limitations |
|---|---|---|---|
| Lateral transabdominal laparoscopic | Most benign tumours up to about 6–8 cm, phaeochromocytoma | Familiar anatomy, large working space, can inspect abdomen, gravity retracts organs | Needs mobilisation of liver or spleen; adhesions from previous surgery |
| Posterior retroperitoneoscopic (Walz) | Small to medium benign tumours (often under 6 cm), bilateral disease, previous abdominal surgery | Direct access, no organ mobilisation, bilateral surgery without repositioning, less pain | Small working space, unfamiliar view, difficult in very obese patients or for large tumours |
| Open anterior (subcostal, chevron or midline) | ACC, large or invasive tumours, IVC thrombus, need for multiorgan resection | Wide exposure, vascular control, en bloc resection | More pain, longer stay, hernia and wound complications |
| Open thoracoabdominal | Very large right-sided tumours, IVC involvement | Excellent exposure of liver and IVC | Thoracic morbidity |
| Open posterior or flank | Historic; small tumours where laparoscopy unavailable | Avoids peritoneum | Limited exposure |
| Robotic | As laparoscopic | Good ergonomics, 3D view | Cost; not widely available in Nigeria |

Partial (cortical-sparing) adrenalectomy is used for hereditary bilateral phaeochromocytoma (MEN2, VHL) to avoid lifelong steroid dependence, accepting a risk of recurrence in the remnant. Leaving roughly 15–30% of one gland with an intact blood supply is often enough to avoid steroid dependence, although some patients still need replacement.`,
        },
        {
          title: 'Laparoscopic left adrenalectomy',
          content: `The patient is placed in the **lateral decubitus position, left side up**, with the table flexed to open the space between the costal margin and the iliac crest. Three or four ports are placed along the left costal margin.

1. Mobilise the splenic flexure if needed, and divide the lienorenal (splenorenal) ligament from below up to the diaphragm, allowing the spleen and tail of pancreas to fall medially (medial visceral rotation).
2. Develop the plane between the pancreatic tail and the kidney, taking great care not to injure the pancreatic tail or splenic vessels.
3. Find the left renal vein and follow it to the **left adrenal vein** on its upper border; the inferior phrenic vein joins it. Clip and divide the adrenal vein.
4. Dissect the gland, lifting it by its periadrenal fat rather than grasping the gland, which is friable and may rupture. Divide the small arteries with an energy device.
5. Place the specimen in a retrieval bag and remove it, enlarging a port site as needed. Check haemostasis at reduced insufflation pressure.`,
        },
        {
          title: 'Laparoscopic right adrenalectomy',
          content: `The patient is placed in the **lateral decubitus position, right side up**. A liver retractor is placed through an extra port.

1. Divide the right triangular ligament and mobilise the right lobe of the liver medially to expose the bare area and the IVC.
2. Open the peritoneum along the lateral border of the IVC and identify the gland between the IVC, the liver and the upper pole of the kidney.
3. Dissect along the lateral border of the IVC to find the **short right adrenal vein** entering its posterior aspect. Clip it carefully (often two clips on the caval side) and divide it. Beware an accessory vein draining into the right hepatic vein.
4. Complete the dissection of the gland with its fat, dividing the arteries from the inferior phrenic artery, aorta and right renal artery.
5. Bag and remove the specimen, and check haemostasis.

If the IVC is torn, apply pressure with a gauze or instrument immediately, inform the anaesthetist, increase insufflation pressure briefly to tamponade the venous bleeding, and either repair laparoscopically if experienced or convert to open surgery without delay. Never clip blindly at the IVC.

Indications for **conversion** include uncontrolled bleeding, unexpected invasion suggesting carcinoma, failure to progress, and inability to keep the tumour capsule intact. Conversion is a sign of good judgement, not of failure.`,
        },
        {
          title: 'Posterior retroperitoneoscopic adrenalectomy',
          content: `The patient lies **prone in a jack-knife position**, with hips and knees flexed. A first incision is made just below the tip of the twelfth rib, the retroperitoneal space is entered by finger dissection, and two further ports are placed under finger guidance. Insufflation pressure is higher than in the abdomen (commonly 20–25 mmHg) to create a working space.

The upper pole of the kidney is pushed downwards, the gland is found against the diaphragm, and on the right the IVC and adrenal vein are found medially. On the left the vein lies between the crus of the diaphragm and the upper pole of the kidney. The approach avoids the peritoneal cavity and organ mobilisation and is ideal for patients with previous upper abdominal surgery and for bilateral disease, but it has a learning curve. A characteristic complication is neuralgia or numbness from injury to the subcostal nerve.`,
        },
      ],
    },
    {
      title: 'Perioperative Care and Complications',
      content: `Safe adrenal surgery depends as much on the preparation and the postoperative ward care as on the operation. Every patient should go to theatre with the hormone excess controlled, electrolytes corrected, blood grouped and cross-matched (two units for an open operation or a large tumour), VTE prophylaxis prescribed, and a written plan for glucocorticoid cover.`,
      subsections: [
        {
          title: 'Glucocorticoid cover',
          content: `Who needs glucocorticoid cover?

- **Always**: bilateral adrenalectomy; removal of a cortisol-secreting adenoma or carcinoma; overt Cushing syndrome; and patients with MACS, unless the postoperative cortisol is shown to be adequate.
- **Usually not**: removal of a non-functioning adenoma with normal dexamethasone suppression, an aldosteronoma, or a unilateral phaeochromocytoma, provided the patient is monitored.

A common regimen for major adrenal surgery is **hydrocortisone 100 mg intravenously at induction**, followed by about 50 mg intravenously every 6–8 hours (or 200 mg per 24 hours by infusion) for the first day, reducing over the next days as the patient recovers to an oral maintenance dose, commonly **15–25 mg daily in two or three divided doses**, the largest dose in the morning. Regimens differ between units and guidelines; follow the local endocrine protocol. After bilateral adrenalectomy, **fludrocortisone 50–100 micrograms orally daily** is added once the hydrocortisone dose falls below about 50 mg per day.

After unilateral surgery for cortisol excess, the HPA axis is tested by measuring morning cortisol (before the morning hydrocortisone dose) and, where appropriate, a short Synacthen test, over the following months. Hydrocortisone is tapered as the axis recovers; this may take 6–18 months, or longer.

Every patient discharged on steroid replacement needs **education on sick-day rules** (double the oral dose during fever or illness, and seek urgent parenteral hydrocortisone if vomiting), a steroid card or bracelet, and ideally an emergency hydrocortisone injection kit.`,
        },
        {
          title: 'Acute adrenal insufficiency',
          content: `Adrenal crisis presents with hypotension or shock unresponsive to fluids, abdominal pain, nausea and vomiting, confusion, fever, hyponatraemia, hyperkalaemia and hypoglycaemia. After adrenalectomy it can be mistaken for bleeding or sepsis.

Treatment must not wait for blood results:

1. Take blood for cortisol and ACTH if possible, but do not delay treatment.
2. Give **hydrocortisone 100 mg intravenously or intramuscularly immediately**.
3. Resuscitate with **0.9% saline** (for example 1 L over the first hour in an adult, then as guided by response), with dextrose if hypoglycaemic.
4. Continue hydrocortisone 200 mg per 24 hours (by infusion or 50 mg every 6 hours) until the patient is stable, then taper to maintenance.
5. Find and treat the precipitant.

At high doses hydrocortisone has enough mineralocorticoid activity that fludrocortisone is not needed in the acute phase.`,
        },
        {
          title: 'Surgical complications',
          content: `| Complication | Main risk factors | Prevention and management |
|---|---|---|
| Haemorrhage (adrenal vein, IVC, renal vessels, liver, spleen) | Right side, large tumours, phaeochromocytoma, obesity | Careful dissection, controlled vein ligation, low threshold for conversion |
| Pancreatic tail injury and pancreatic fistula | Left side, medial visceral rotation | Correct plane, drain if suspected, measure drain amylase |
| Splenic injury | Left side | Gentle retraction; splenic preservation where possible |
| Pneumothorax | Diaphragm injury, posterior or thoracoabdominal approach | Recognise, repair diaphragm, chest drain if needed |
| Tumour rupture and spillage | Grasping the gland, large carcinomas, laparoscopy for ACC | Handle periadrenal fat not gland; open surgery for suspected ACC |
| Renal artery or upper pole injury | Medial dissection, large tumours | Identify renal hilum early |
| Adrenal insufficiency | Cortisol excess, bilateral surgery | Glucocorticoid cover and follow-up |
| Hyperkalaemia | Aldosteronoma removal | Stop potassium and MRA, monitor potassium |
| Hypoglycaemia and hypotension | Phaeochromocytoma removal | Glucose monitoring, fluids, vasopressors |
| VTE | Cushing syndrome, ACC, open surgery | Mechanical and pharmacological prophylaxis, often extended |
| Wound infection and incisional hernia | Open surgery, Cushing syndrome | Careful closure, antibiotics as per protocol |

Overall complication rates after laparoscopic adrenalectomy in experienced hands are low, and mortality is well under 1%. Outcomes improve with surgeon and hospital volume, which supports concentrating adrenal surgery in a few centres within a region.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Pregnancy, Elderly',
      content: `Adrenal disease behaves differently at the extremes of age and in pregnancy, and the tests and treatments must be adapted. In each group a single principle remains: test for hormone excess before any intervention.`,
      subsections: [
        {
          title: 'Children',
          content: `In children, an adrenal mass is more likely to be malignant than in adults. The common adrenal tumours of childhood are:

- **Neuroblastoma**: the commonest extracranial solid tumour of childhood, usually under 5 years of age, arising from the adrenal medulla or sympathetic chain. It presents as an abdominal mass, often crossing the midline, with weight loss, bone pain, periorbital bruising ("raccoon eyes") or opsoclonus–myoclonus. Urinary catecholamine metabolites (VMA and HVA) are raised in most cases, and MIBG scanning is used for staging. Management is risk stratified and multimodal; its detail belongs to the paediatric oncology article.
- **Adrenocortical carcinoma** in childhood usually presents with virilisation (pubic hair, clitoromegaly or penile enlargement, accelerated growth and bone age) or Cushing syndrome; it is strongly associated with TP53 mutation and Beckwith–Wiedemann syndrome. Small childhood tumours have a better prognosis than adult tumours of the same stage.
- **Phaeochromocytoma and paraganglioma** in children have a high rate of hereditary disease (VHL, SDHx), are more often extra-adrenal, bilateral or multifocal, and present with sustained hypertension, headache and sweating. All children with PPGL should have genetic testing.
- **Neonatal adrenal haemorrhage** after difficult delivery presents as a flank mass, anaemia or jaundice and resolves on serial ultrasound.

Congenital adrenal hyperplasia is a medical, not surgical, condition, although its genital consequences may need reconstructive surgery.`,
        },
        {
          title: 'Pregnancy',
          content: `Phaeochromocytoma in pregnancy is rare but carries a high maternal and fetal mortality when undiagnosed, because labour, abdominal pressure from the uterus, anaesthesia and some drugs can trigger a crisis. It is easily mistaken for pre-eclampsia, but hypertension before 20 weeks, paroxysms, orthostatic hypotension and the absence of proteinuria should prompt testing. Plasma or urinary metanephrines are reliable in pregnancy; localisation uses **MRI without gadolinium**, and functional nuclear imaging is avoided.

Management is with **alpha-blockade** (phenoxybenzamine or doxazosin), followed by beta-blockade if needed. If diagnosed before about 24 weeks, laparoscopic adrenalectomy is usually performed in the **second trimester** after preparation. Later in pregnancy, most units continue alpha-blockade and perform **caesarean section** with tumour removal at the same operation or some weeks later; vaginal delivery is generally avoided because of the catecholamine surges of labour.

Cushing syndrome in pregnancy is uncommon because hypercortisolism suppresses fertility, but when it occurs, adrenal causes are relatively more common than in non-pregnant patients, and pregnancy itself raises cortisol and alters test results. Primary aldosteronism may improve in pregnancy because progesterone antagonises aldosterone, and spironolactone is avoided because of antiandrogenic effects on the male fetus. These women need joint endocrine, obstetric and surgical care.`,
        },
        {
          title: 'The elderly',
          content: `Incidentalomas are commonest in older patients, and so are comorbidities that make surgery risky. Non-functioning masses under 4 cm with benign features need no follow-up; in frail patients even indeterminate masses may be managed by surveillance after shared decision-making. MACS is common in older patients, but the benefit of surgery is least certain in this group. A functioning phaeochromocytoma still requires removal in all but the frailest patients, because the risk of a fatal crisis during some later illness or operation remains. Laparoscopic adrenalectomy is well tolerated by older patients, and age alone is not a contraindication.`,
        },
      ],
    },
    {
      title: 'Adrenal Surgery in Resource-Limited Practice',
      content: `Much of what is written in international guidelines assumes tests, drugs and services that are not always available in Nigerian practice. The answer is not to abandon the principles but to apply them with the tools at hand, to refer when the tools are not enough, and never to skip the step that keeps the patient alive. The safety rules are simple: **never operate on an adrenal mass without excluding phaeochromocytoma, never biopsy a possible carcinoma, and never send a patient home after removal of a cortisol-secreting tumour without hydrocortisone**.`,
      subsections: [
        {
          title: 'Investigations when tests are scarce',
          content: `- **Metanephrines**: where plasma metanephrines are not available locally, samples can be sent to a reference laboratory. The 24-hour urinary collection is easier to transport; use the container and preservative the laboratory specifies, record the volume, and keep the sample cool. A clearly raised urinary catecholamine or VMA level still supports the diagnosis when nothing better can be obtained, but a normal VMA does not exclude it.
- **Cortisol**: the overnight dexamethasone suppression test needs only a 1 mg dose (two 0.5 mg tablets) and a morning serum cortisol, and is within reach of most teaching hospital laboratories.
- **Aldosterone and renin**: often sent out; collect, separate and freeze promptly as instructed by the laboratory.
- **Imaging**: a good quality CT with an unenhanced phase and an adrenal protocol answers most questions; ask the radiologist to report the unenhanced attenuation in HU. Ultrasound can show a large mass but cannot characterise it.
- **AVS and functional imaging** (68Ga-DOTATATE, FDOPA, MIBG) are usually unavailable; refer patients who need them, or make the best decision possible from biochemistry and CT, documenting the uncertainty.`,
        },
        {
          title: 'Drugs, theatre and multidisciplinary care',
          content: `- **Alpha-blockers**: phenoxybenzamine is often unobtainable or very expensive; **doxazosin and prazosin are cheap and widely available** and are fully acceptable alternatives, supplemented with nifedipine or amlodipine. Metyrosine is rarely available.
- **Theatre**: plan phaeochromocytoma surgery for a day with a senior anaesthetist, invasive monitoring, infusion pumps, a vasodilator (nitroglycerine, magnesium sulphate or nitroprusside where available), a vasopressor, blood, and a staffed intensive care bed. If these are not available, the safer course is referral or delay.
- **Approach**: where laparoscopic adrenal experience is limited, a well performed open adrenalectomy is far safer than a struggling laparoscopic one, especially for large tumours. Laparoscopic adrenalectomy should be developed through structured training and mentoring.
- **Mitotane**: access is difficult and level monitoring is rarely available locally; patients with ACC need early discussion with oncology and, where possible, a regional or international referral network.
- **Multidisciplinary meetings**: a regular adrenal MDT of endocrinologist, surgeon, radiologist, anaesthetist and pathologist, even a virtual one, improves decisions and helps concentrate experience.
- **Patient education and follow-up**: steroid-dependent patients must understand sick-day rules, carry a card and know how to reach care; poverty, distance and drug stock-outs are real causes of adrenal crisis. Lifelong metanephrine follow-up after phaeochromocytoma is difficult to sustain without a register, so keep one.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Every adrenal mass is assessed with two questions: is it functioning, and is it malignant? Both must be answered before any decision.',
    'A homogeneous adrenal mass under 4 cm with an unenhanced CT attenuation of 10 HU or less is a benign lipid-rich adenoma and needs no further imaging.',
    'All incidentalomas need a 1 mg overnight dexamethasone suppression test; cortisol of 50 nmol/L or less excludes autonomous cortisol secretion.',
    'Phaeochromocytoma must be excluded biochemically with plasma or urinary metanephrines before any adrenal biopsy or operation on an indeterminate mass.',
    'Primary aldosteronism is the commonest cause of secondary hypertension; most patients have a normal potassium, and the ARR is the screening test.',
    'Lateralisation of primary aldosteronism needs adrenal vein sampling in most patients; CT alone can lead to removal of the wrong gland.',
    'Phaeochromocytoma preparation is alpha-blockade for 7–14 days with high salt and fluid intake, and beta-blockade only after alpha-blockade is established.',
    'After phaeochromocytoma removal, watch for hypotension and rebound hypoglycaemia for 24–48 hours, and confirm cure with metanephrines at 2–6 weeks and long-term (often lifelong) follow-up.',
    'About 30–40% of phaeochromocytomas and paragangliomas are hereditary; every patient should be considered for germline genetic testing.',
    'Adrenocortical carcinoma is cured only by complete en bloc (R0) resection without capsular breach, usually by open surgery in an experienced centre; do not biopsy a resectable tumour.',
    'Adjuvant mitotane is recommended for high-risk ACC (stage III, R1 or RX, Ki-67 above 10%); ADIUVO showed no benefit in low-to-intermediate risk disease.',
    'Removal of a cortisol-secreting adenoma, including MACS, causes adrenal insufficiency from contralateral suppression; give perioperative hydrocortisone and taper over months.',
    'Laparoscopic adrenalectomy (transabdominal or posterior retroperitoneoscopic) is the standard for benign tumours; open surgery is the standard for suspected carcinoma.',
  ],

  examTips: [
    'In any adrenal scenario, state the two questions (function and malignancy) and list the three core hormone tests (dexamethasone suppression, metanephrines, ARR in hypertensives) before discussing surgery.',
    'If asked about the order of drugs in phaeochromocytoma, say "alpha before beta" and explain why: unopposed alpha stimulation after beta-blockade causes a hypertensive crisis and heart failure.',
    'Know the right and left adrenal vein anatomy cold: right is short and enters the posterior IVC; left joins the inferior phrenic vein and drains into the left renal vein. Examiners use it to test operative understanding.',
    'For primary aldosteronism, remember that CT does not lateralise reliably; AVS is the reference standard, with the under-35 exception.',
    'For ACC, quote the ENSAT stages, say "no biopsy if resectable", "open en bloc resection" and "adjuvant mitotane for high risk", and mention the Weiss score and Ki-67.',
    'Discard the "rule of tens" in your answers; say that 30–40% of PPGL are hereditary and that all are considered to have metastatic potential.',
    'In a viva on postoperative hypotension after adrenalectomy, list bleeding, residual alpha-blockade after phaeochromocytoma, and adrenal insufficiency, and say what you would give for each.',
  ],

  clinicalPearls: [
    'Ask the radiologist for the unenhanced attenuation in HU. That one number answers the malignancy question for most incidentalomas and saves many patients from surgery or repeated scans.',
    'Hypokalaemia is absent in most patients with primary aldosteronism; screening only hypokalaemic hypertensives misses the majority.',
    'A patient taking rifampicin may "fail" the dexamethasone suppression test because rifampicin speeds dexamethasone clearance; consider this before diagnosing autonomous cortisol secretion.',
    'An adrenal mass with rapidly progressive Cushing syndrome and virilisation in a woman is adrenocortical carcinoma until proved otherwise; plan an open oncological resection.',
    'Lift the adrenal by its periadrenal fat, never by the gland itself; the gland fractures easily and a ruptured carcinoma is a disaster.',
    'The first sign of hypoglycaemia after phaeochromocytoma removal may be a patient who does not wake up properly; check the glucose before ordering a CT head.',
    'Unexplained shock in the first days after adrenal surgery is adrenal crisis until proved otherwise; give hydrocortisone 100 mg immediately while looking for bleeding and sepsis.',
    'In MEN2, look for and remove the phaeochromocytoma before the thyroidectomy for medullary carcinoma.',
  ],

  commonMistakes: [
    'Performing a percutaneous biopsy of an adrenal mass before excluding phaeochromocytoma, risking haemorrhage and a fatal hypertensive crisis.',
    'Biopsying a resectable suspected adrenocortical carcinoma, which seeds the needle track and gives an unreliable result.',
    'Starting a beta-blocker before alpha-blockade in a patient with suspected phaeochromocytoma.',
    'Taking a patient with phaeochromocytoma to theatre without volume expansion, leading to profound hypotension when the tumour vein is divided.',
    'Removing the adrenal nodule seen on CT in primary aldosteronism without lateralisation, when the disease may be bilateral or on the other side.',
    'Discharging a patient after removal of a cortisol-secreting adenoma without hydrocortisone, sick-day rules and an endocrine follow-up plan.',
    'Performing a laparoscopic "shell-out" of a suspected carcinoma, with capsular rupture and peritoneal spillage.',
    'Repeating CT scans for years on a clearly benign lipid-rich adenoma under 4 cm, exposing the patient to radiation and cost with no benefit.',
    'Forgetting to check potassium after removal of an aldosteronoma, and continuing spironolactone and potassium supplements postoperatively.',
  ],

  references: [
    'Fassnacht M, Tsagarakis S, Terzolo M, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1–G42.',
    'Fassnacht M, Arlt W, Bancos I, et al. Management of adrenal incidentalomas: European Society of Endocrinology Clinical Practice Guideline in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2016;175(2):G1–G34.',
    'Funder JW, Carey RM, Mantero F, et al. The management of primary aldosteronism: case detection, diagnosis, and treatment. An Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101(5):1889–1916.',
    'Lenders JWM, Duh QY, Eisenhofer G, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(6):1915–1942.',
    'Adler GK, Stowasser M, Correa RR, et al. Primary aldosteronism: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2025.',
    'Plouin PF, Amar L, Dekkers OM, et al. European Society of Endocrinology clinical practice guideline for long-term follow-up of patients operated on for a phaeochromocytoma or a paraganglioma. Eur J Endocrinol. 2016;174(5):G1–G10.',
    'Nieman LK, Biller BMK, Findling JW, et al. The diagnosis of Cushing\'s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2008;93(5):1526–1540.',
    'Fassnacht M, Dekkers OM, Else T, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenocortical carcinoma in adults, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2018;179(4):G1–G46.',
    'Fassnacht M, Terzolo M, Allolio B, et al. Combination chemotherapy in advanced adrenocortical carcinoma (FIRM-ACT). N Engl J Med. 2012;366(23):2189–2197.',
    'Fassnacht M, Johanssen S, Quinkler M, et al. Limited prognostic value of the 2004 International Union Against Cancer staging classification for adrenocortical carcinoma: proposal for a revised TNM classification. Cancer. 2009;115(2):243–250.',
    'Terzolo M, Fassnacht M, Perotti P, et al. Adjuvant mitotane versus surveillance in low-grade, localised adrenocortical carcinoma (ADIUVO): an international, multicentre, open-label, randomised, phase 3 trial. Lancet Diabetes Endocrinol. 2023.',
    'Buitenwerf E, Osinga TE, Timmers HJLM, et al. Efficacy of alpha-blockers on hemodynamic control during pheochromocytoma resection: a randomized controlled trial (PRESCRIPT). J Clin Endocrinol Metab. 2020;105(7):2381–2391.',
    'Williams TA, Lenders JWM, Mulatero P, et al. Outcomes after adrenalectomy for unilateral primary aldosteronism: an international consensus on outcome measures and analysis of remission rates in an international cohort (PASO). Lancet Diabetes Endocrinol. 2017;5(9):689–699.',
    'Gagner M, Lacroix A, Bolté E. Laparoscopic adrenalectomy in Cushing\'s syndrome and pheochromocytoma. N Engl J Med. 1992;327(14):1033.',
    'Walz MK, Alesina PF, Wenger FA, et al. Posterior retroperitoneoscopic adrenalectomy: results of 560 procedures in 520 patients. Surgery. 2006;140(6):943–950.',
    'Williams NS, O\'Connell PR, McCaskie AW (eds). Bailey and Love\'s Short Practice of Surgery. 28th edition. CRC Press; 2023. Chapter on the adrenal glands and other endocrine disorders.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st edition. Elsevier; 2022. Chapter on the adrenal glands.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 52-year-old trader has a CT scan after a road traffic accident. It shows a 2.6 cm homogeneous, smooth right adrenal mass with an unenhanced attenuation of 6 HU. She is normotensive with normal potassium, and has no features of Cushing syndrome. What is the most appropriate next step?',
      options: [
        'Repeat CT in 6 months and again at 12 months',
        'Laparoscopic right adrenalectomy',
        'A 1 mg overnight dexamethasone suppression test',
        'CT-guided biopsy of the mass',
        'Adrenal vein sampling',
      ],
      correctAnswer: 2,
      explanation: 'This is a lipid-rich adenoma (10 HU or less, homogeneous, under 4 cm), so the malignancy question is answered and no further imaging is needed under ESE 2023 guidance; repeat CT adds radiation without benefit. The function question remains, and every incidentaloma needs a 1 mg dexamethasone test for autonomous cortisol secretion. Adrenalectomy is not indicated for a benign non-functioning adenoma. Biopsy is not indicated and is dangerous. Adrenal vein sampling is used only to lateralise confirmed primary aldosteronism.',
    },
    {
      id: 'q2',
      question: 'A 41-year-old man with resistant hypertension on amlodipine, lisinopril and hydrochlorothiazide has a serum potassium of 3.9 mmol/L. His physician says primary aldosteronism is unlikely because the potassium is normal. Which response is most accurate?',
      options: [
        'Most patients with primary aldosteronism are normokalaemic, and he meets criteria for ARR screening',
        'A normal potassium on a thiazide excludes primary aldosteronism',
        'He should have adrenal CT first and be screened only if a nodule is seen',
        'He should proceed directly to adrenal vein sampling',
        'He should start spironolactone and be screened after 4 weeks of treatment',
      ],
      correctAnswer: 0,
      explanation: 'Hypokalaemia occurs in only a minority of patients with primary aldosteronism, and resistant hypertension on three drugs including a diuretic is an indication to screen with the aldosterone-to-renin ratio. A normal potassium on a thiazide does not exclude it. CT is done after biochemical confirmation, because non-functioning nodules are common and CT does not establish the diagnosis. AVS comes after confirmation. Starting spironolactone before testing raises renin and causes false negative screening results.',
    },
    {
      id: 'q3',
      question: 'A 34-year-old woman has paroxysmal headaches, sweating and palpitations with a blood pressure of 190/115 mmHg. Plasma free metanephrines are six times the upper limit of normal and CT shows a 4 cm left adrenal mass. Which is the most appropriate initial preoperative medical treatment?',
      options: [
        'Atenolol 50 mg daily, adding doxazosin after 3 days',
        'Labetalol as the sole agent for 2 weeks',
        'Intravenous hydrocortisone for 48 hours before surgery',
        'Furosemide to reduce circulating volume before surgery',
        'Doxazosin, titrated over 7–14 days, with high salt and fluid intake',
      ],
      correctAnswer: 4,
      explanation: 'The biochemistry is diagnostic of phaeochromocytoma. Preparation starts with alpha-blockade (doxazosin or phenoxybenzamine) for 7–14 days with high salt and fluid intake to restore the contracted plasma volume. Starting a beta-blocker first leaves alpha-mediated vasoconstriction unopposed and can cause a crisis. Labetalol has more beta than alpha effect and is not recommended alone. Diuretics worsen the volume contraction. Hydrocortisone is not indicated for a unilateral phaeochromocytoma, and glucocorticoids can provoke a crisis.',
    },
    {
      id: 'q4',
      question: 'During laparoscopic right adrenalectomy, the surgeon applies traction to the gland and there is sudden brisk dark bleeding from the medial side of the dissection. Which structure is most likely to have been injured?',
      options: [
        'The right renal artery',
        'The inferior vena cava at the entry of the short right adrenal vein',
        'The right inferior phrenic artery',
        'The right gonadal vein',
        'The portal vein',
      ],
      correctAnswer: 1,
      explanation: 'The right adrenal vein is short, often under 1 cm, and enters the posterior IVC directly, so traction on the gland can avulse it and tear the cava, producing brisk dark venous bleeding medially. The renal artery lies lower and its bleeding is bright and pulsatile. The inferior phrenic artery supplies small branches that are easily controlled. The right gonadal vein drains into the IVC far below the adrenal. The portal vein lies within the hepatoduodenal ligament and is not in this field.',
    },
    {
      id: 'q5',
      question: 'A 46-year-old woman undergoes laparoscopic left adrenalectomy for a 3 cm cortisol-secreting adenoma causing Cushing syndrome; ACTH was suppressed. She received no steroid cover. On the second postoperative day she is drowsy, vomiting, with BP 80/45 mmHg, sodium 128 mmol/L and glucose 3.2 mmol/L. The drain is minimal. What is the most appropriate immediate treatment?',
      options: [
        'Return to theatre for re-exploration',
        'Fludrocortisone 100 micrograms orally',
        'Noradrenaline infusion alone',
        'Hydrocortisone 100 mg intravenously with 0.9% saline and dextrose',
        'Short Synacthen test, treating once the result is available',
      ],
      correctAnswer: 3,
      explanation: 'Removal of a cortisol-secreting adenoma leaves a suppressed contralateral gland, so this is acute adrenal insufficiency: hypotension, hyponatraemia, hypoglycaemia and vomiting with no evidence of bleeding. Treatment is immediate hydrocortisone 100 mg IV with saline and dextrose, without waiting for tests. Testing first delays life-saving treatment. Fludrocortisone is unnecessary at high hydrocortisone doses and oral drugs will not be absorbed. A vasopressor alone does not correct the cause. With minimal drain output, re-exploration is not justified.',
    },
    {
      id: 'q6',
      question: 'A 38-year-old woman has a 4-month history of weight gain, hirsutism, deepening voice and amenorrhoea. CT shows a 9 cm heterogeneous left adrenal mass with necrosis, an unenhanced attenuation of 38 HU and no distant spread. Metanephrines are normal. What is the best management?',
      options: [
        'Open en bloc left adrenalectomy with locoregional lymphadenectomy',
        'Laparoscopic left adrenalectomy',
        'CT-guided core biopsy to confirm the diagnosis',
        'Mitotane and cytotoxic chemotherapy without surgery',
        'Repeat CT in 3 months to assess growth',
      ],
      correctAnswer: 0,
      explanation: 'Rapid virilisation with a large, heterogeneous, high-attenuation mass is adrenocortical carcinoma until proved otherwise. With phaeochromocytoma excluded and no metastases, the best chance of cure is complete en bloc open resection with lymphadenectomy, avoiding capsular breach. Laparoscopic removal of a large suspected carcinoma risks rupture and spillage. Biopsy of a resectable tumour is contraindicated because of tract seeding and unreliability. Systemic therapy alone is for unresectable disease. Delay for surveillance is inappropriate.',
    },
    {
      id: 'q7',
      question: 'Which feature of an adrenal mass on unenhanced CT is the most reliable indicator that it is a benign adenoma?',
      options: [
        'Size of 5 cm',
        'Bilateral masses',
        'Homogeneous attenuation of 10 HU or less',
        'Presence of calcification',
        'Attenuation of 35 HU with a smooth margin',
      ],
      correctAnswer: 2,
      explanation: 'Intracellular lipid gives adenomas low attenuation, and a homogeneous mass of 10 HU or less on unenhanced CT is benign for practical purposes. A 5 cm size is in the range where carcinoma becomes more likely and does not indicate benignity. Bilateral masses suggest metastases, infection, lymphoma or hyperplasia. Calcification is seen in carcinoma, old haemorrhage and tuberculosis. Attenuation of 35 HU is indeterminate despite a smooth margin and needs further characterisation.',
    },
    {
      id: 'q8',
      question: 'A 62-year-old man with known non-small-cell lung cancer is found on staging CT to have a new 3 cm indeterminate right adrenal mass. The oncologist asks for a biopsy because the result will decide whether he is offered curative treatment. What must be done before the biopsy?',
      options: [
        'Adrenal vein sampling',
        'Aldosterone-to-renin ratio',
        'A short Synacthen test',
        'Serum DHEA sulphate measurement',
        'Plasma or urinary metanephrines',
      ],
      correctAnswer: 4,
      explanation: 'Biopsy of an adrenal mass is appropriate in a patient with a known cancer when the result changes management, but phaeochromocytoma must first be excluded biochemically, because puncture can cause haemorrhage and a fatal hypertensive crisis. ARR is indicated only in hypertension or hypokalaemia. AVS is for lateralising primary aldosteronism. A Synacthen test assesses adrenal insufficiency, not the nature of a mass. DHEA sulphate helps when carcinoma is suspected but does not make biopsy safe.',
    },
    {
      id: 'q9',
      question: 'A 49-year-old man has confirmed primary aldosteronism (positive saline infusion test). CT shows a 1.4 cm left adrenal nodule and a normal right adrenal. What is the most appropriate next step before deciding on surgery?',
      options: [
        'Left laparoscopic adrenalectomy',
        'Repeat CT in 12 months',
        'Bilateral adrenalectomy',
        'Adrenal vein sampling',
        'MRI of the adrenals',
      ],
      correctAnswer: 3,
      explanation: 'CT does not reliably lateralise primary aldosteronism: non-functioning nodules are common at this age and bilateral hyperplasia can coexist with a nodule. Adrenal vein sampling is the reference standard before surgery. Proceeding to left adrenalectomy on CT alone risks removing the wrong gland. The under-35 exception does not apply here. Repeat imaging does not answer the question. Bilateral adrenalectomy is never appropriate for aldosteronism. MRI offers no lateralising advantage over CT.',
    },
    {
      id: 'q10',
      question: 'After uncomplicated laparoscopic removal of a 5 cm phaeochromocytoma, a 45-year-old woman in the recovery room is slow to wake, sweaty and confused. Blood pressure is 105/60 mmHg. What is the most likely cause?',
      options: [
        'Residual tumour with ongoing catecholamine release',
        'Hypoglycaemia from rebound hyperinsulinaemia',
        'Acute adrenal insufficiency from contralateral suppression',
        'Thyroid storm',
        'Hypercalcaemic crisis',
      ],
      correctAnswer: 1,
      explanation: 'Catecholamines suppress insulin secretion; once the tumour is removed, rebound hyperinsulinaemia causes hypoglycaemia, which may appear as delayed waking, sweating and confusion. Glucose should be monitored for 24–48 hours. Residual tumour would cause hypertension, not borderline pressure. Contralateral adrenal suppression is a feature of cortisol-secreting tumours, not unilateral phaeochromocytoma. Thyroid storm and hypercalcaemic crisis have no particular link to this operation, although MEN2 includes hyperparathyroidism, which causes chronic rather than acute problems.',
    },
    {
      id: 'q11',
      question: 'A 28-year-old man has bilateral adrenal phaeochromocytomas, a thyroid nodule and a raised serum calcitonin. Which gene is most likely to be mutated?',
      options: [
        'VHL',
        'RET',
        'NF1',
        'SDHB',
        'TP53',
      ],
      correctAnswer: 1,
      explanation: 'Bilateral phaeochromocytoma with medullary thyroid carcinoma (raised calcitonin) is MEN2, caused by activating RET mutations. VHL also causes bilateral phaeochromocytoma, but with renal cell carcinoma and haemangioblastoma, not medullary thyroid carcinoma. NF1 is suggested by café-au-lait macules and neurofibromas. SDHB mutations cause extra-adrenal paragangliomas with high metastatic risk. TP53 mutations cause Li–Fraumeni syndrome and adrenocortical, not medullary, tumours. The phaeochromocytoma must be removed before the thyroidectomy.',
    },
    {
      id: 'q12',
      question: 'A 31-year-old woman has resistant hypertension and recurrent hypokalaemia. Aldosterone is markedly raised, renin is undetectable, and CT shows a 1.8 cm left adrenal adenoma with a normal right adrenal. AVS is not available at your centre. Which is the most reasonable management?',
      options: [
        'Bilateral adrenalectomy',
        'Right adrenalectomy',
        'Observation without treatment',
        'Repeat CT in 6 months before any decision',
        'Left laparoscopic adrenalectomy after correcting potassium and controlling blood pressure',
      ],
      correctAnswer: 4,
      explanation: 'The Endocrine Society allows surgery without AVS in patients under 35 with spontaneous hypokalaemia, marked aldosterone excess and a clear unilateral adenoma on CT, because non-functioning incidentalomas are uncommon at this age. Preparation includes correcting potassium, usually with spironolactone. Bilateral adrenalectomy is never indicated for aldosteronism. Removing the normal right gland is wrong. Observation leaves damaging aldosterone excess untreated. Repeat CT adds nothing to lateralisation.',
    },
    {
      id: 'q13',
      question: 'A patient on doxazosin for a 6 cm phaeochromocytoma remains tachycardic at 115 beats per minute after 5 days of adequate alpha-blockade. Blood pressure is 128/78 mmHg seated with mild postural drop. What is the most appropriate addition?',
      options: [
        'Metoprolol or atenolol',
        'Labetalol to replace the doxazosin',
        'Digoxin',
        'Verapamil intravenously',
        'Clonidine',
      ],
      correctAnswer: 0,
      explanation: 'Once alpha-blockade is established, usually after 3–4 days, a beta-blocker is added to control reflex or catecholamine-driven tachycardia. Cardioselective agents such as metoprolol or atenolol are commonly used. Replacing doxazosin with labetalol removes adequate alpha-blockade and labetalol has a greater beta effect. Digoxin does not address catecholamine excess. Intravenous verapamil is not the standard approach to sinus tachycardia here. Clonidine is used diagnostically and does not suppress autonomous tumour secretion.',
    },
    {
      id: 'q14',
      question: 'A 7 cm left adrenocortical carcinoma has been resected en bloc with clear margins. Histology shows a Weiss score of 6, Ki-67 of 25% and no lymph node involvement or invasion. What is the most appropriate adjuvant management?',
      options: [
        'Observation with CT every 12 months',
        'External beam radiotherapy alone',
        'Mitotane with glucocorticoid replacement, aiming for plasma levels of 14–20 mg/L',
        'EDP chemotherapy for 6 cycles without mitotane',
        '131I-MIBG therapy',
      ],
      correctAnswer: 2,
      explanation: 'This is ENSAT stage II resected R0, but a Ki-67 above 10% marks high risk of recurrence, so adjuvant mitotane is recommended, titrated to 14–20 mg/L, with hydrocortisone because mitotane destroys normal cortex and accelerates cortisol metabolism. Observation is suitable only for low-to-intermediate risk (ADIUVO), and imaging should be more frequent. Radiotherapy is considered for R1 or RX resection. EDP is for advanced disease. MIBG therapy is for metastatic phaeochromocytoma.',
    },
    {
      id: 'q15',
      question: 'Which is the correct ENSAT stage for a 4 cm adrenocortical carcinoma with tumour thrombus extending into the left renal vein and no distant metastases?',
      options: [
        'Stage I',
        'Stage II',
        'Stage IV',
        'Stage III',
        'Stage IIB',
      ],
      correctAnswer: 3,
      explanation: 'In the ENSAT system, stage III includes infiltration of surrounding tissue, positive regional lymph nodes, or tumour thrombus in the IVC or renal vein, whatever the tumour size. Stage I (5 cm or less) and stage II (over 5 cm) require a tumour confined to the adrenal without venous thrombus. Stage IV requires distant metastases. ENSAT does not use a stage IIB subdivision. Venous thrombus changes the operation, which needs vascular control and a prepared team.',
    },
    {
      id: 'q16',
      question: 'A 26-year-old woman at 30 weeks of pregnancy has severe paroxysmal hypertension without proteinuria. Plasma metanephrines are markedly raised. What is the most appropriate approach?',
      options: [
        'Immediate laparoscopic adrenalectomy without medical preparation',
        'Beta-blockade alone until delivery',
        'Induction of labour with planned vaginal delivery',
        'CT with contrast and 123I-MIBG scanning to localise the tumour',
        'Alpha-blockade, MRI without gadolinium, and planned caesarean section with tumour removal at or after delivery',
      ],
      correctAnswer: 4,
      explanation: 'In the third trimester the usual plan is alpha-blockade, localisation with MRI without gadolinium, and planned caesarean section, removing the tumour at the same operation or some weeks later. Surgery without preparation risks crisis. Beta-blockade alone is dangerous because of unopposed alpha effect. Vaginal delivery is avoided because labour causes catecholamine surges. Nuclear imaging and CT radiation are avoided in pregnancy. Second-trimester adrenalectomy is preferred when the diagnosis is made earlier.',
    },
    {
      id: 'q17',
      question: 'A 55-year-old woman with an incidental 3 cm right adrenal adenoma has a cortisol of 96 nmol/L after 1 mg overnight dexamethasone. She has no Cushingoid features, but has hypertension and type 2 diabetes that are both poorly controlled despite treatment. How is this best classified and managed?',
      options: [
        'Normal result; reassure and discharge',
        'Mild autonomous cortisol secretion; consider adrenalectomy in an individual decision, with steroid cover if operated',
        'Overt Cushing syndrome requiring urgent bilateral adrenalectomy',
        'ACTH-dependent Cushing syndrome requiring pituitary MRI',
        'Primary aldosteronism requiring adrenal vein sampling',
      ],
      correctAnswer: 1,
      explanation: 'A post-dexamethasone cortisol above 50 nmol/L in a patient without overt features is mild autonomous cortisol secretion. ESE 2023 recommends an individual decision on adrenalectomy, which is reasonable here given worsening comorbidities, and perioperative glucocorticoid cover because the contralateral gland may be suppressed. The result is not normal. Without overt features this is not overt Cushing syndrome, and bilateral surgery is wrong for a unilateral adenoma. A cortisol-secreting adenoma is ACTH independent. The test does not assess aldosterone.',
    },
    {
      id: 'q18',
      question: 'During the left adrenalectomy described in a theatre teaching session, which statement about the left adrenal vein is correct?',
      options: [
        'It is joined by the left inferior phrenic vein and drains into the left renal vein',
        'It drains directly into the posterior surface of the IVC',
        'It drains into the left gonadal vein',
        'It drains into the splenic vein behind the pancreas',
        'It is usually doubled, with veins draining into the IVC and the renal vein',
      ],
      correctAnswer: 0,
      explanation: 'The left adrenal vein is longer than the right, runs inferomedially, is joined by the inferior phrenic vein and enters the upper border of the left renal vein, so it is found by following the renal vein. Direct drainage into the posterior IVC describes the right adrenal vein. The left gonadal vein enters the lower border of the left renal vein. The splenic vein is a portal tributary near the pancreatic tail, an area to protect during left adrenalectomy. A single central vein is the rule.',
    },
    {
      id: 'q19',
      question: 'A 3-year-old girl has pubic hair, clitoromegaly and accelerated growth over 4 months. Bone age is advanced, serum DHEA sulphate and testosterone are high, and ultrasound shows a 5 cm left suprarenal mass. Which is the most likely diagnosis?',
      options: [
        'Neuroblastoma',
        'Congenital adrenal hyperplasia',
        'Wilms tumour',
        'Adrenocortical carcinoma',
        'Phaeochromocytoma',
      ],
      correctAnswer: 3,
      explanation: 'Rapid virilisation with high adrenal androgens and an adrenal mass in a young child is characteristic of adrenocortical carcinoma, which is strongly associated with TP53 mutation and needs genetic testing. Neuroblastoma is the commonest adrenal tumour of childhood, but it secretes catecholamine metabolites, not androgens. Congenital adrenal hyperplasia causes bilateral diffuse enlargement, not a single mass. Wilms tumour arises in the kidney and is rarely hormonally active. Phaeochromocytoma causes hypertension and sweating.',
    },
    {
      id: 'q20',
      question: 'A 48-year-old man has a 3.5 cm adrenal mass and borderline raised plasma metanephrines, 1.4 times the upper limit of normal. The sample was taken seated in a busy clinic and he takes amitriptyline for neuropathic pain. CT unenhanced attenuation is 28 HU. What is the most appropriate next step?',
      options: [
        'Proceed to adrenalectomy with alpha-blockade on the basis of the result',
        'Disregard the result and treat the mass as a non-functioning adenoma',
        'Repeat plasma metanephrines supine after 30 minutes, reviewing the tricyclic, with clonidine suppression testing if still unclear',
        'Arrange percutaneous biopsy',
        'Measure urinary VMA alone and act on that result',
      ],
      correctAnswer: 2,
      explanation: 'Small rises in metanephrines are often false positive, especially with seated sampling and tricyclic antidepressants. The test should be repeated supine after 30 minutes with supine reference ranges, with interfering drugs reviewed, and a clonidine suppression test if doubt remains. The 28 HU mass is indeterminate, so phaeochromocytoma cannot be dismissed. Operating on an equivocal result is premature. Biopsy is unsafe until phaeochromocytoma is excluded. VMA is less sensitive and cannot settle the question.',
    },
    {
      id: 'q21',
      question: 'During laparoscopic removal of a right phaeochromocytoma, the blood pressure rises suddenly to 240/130 mmHg as the surgeon mobilises the tumour. What is the most appropriate immediate response?',
      options: [
        'Pause manipulation and give a short-acting vasodilator such as phentolamine, nitroprusside or magnesium sulphate',
        'Give intravenous propranolol as the first drug',
        'Abandon the operation and close',
        'Give intravenous hydrocortisone',
        'Increase the pneumoperitoneum pressure',
      ],
      correctAnswer: 0,
      explanation: 'Hypertensive surges during tumour handling are expected even after good preparation. The surgeon pauses and the anaesthetist gives short-acting vasodilators: phentolamine boluses, nitroprusside, nicardipine or magnesium sulphate. A beta-blocker as the first drug risks unopposed alpha stimulation; esmolol is used for tachyarrhythmia once vasodilators are running. Abandoning the operation leaves the tumour in place, and the surge can be controlled. Hydrocortisone is not indicated. Raising insufflation pressure worsens catecholamine release.',
    },
    {
      id: 'q22',
      question: 'A 44-year-old woman has a 12 cm right adrenal mass on CT, with an unenhanced attenuation of –70 HU throughout most of the lesion. Metanephrines and dexamethasone testing are normal. She has persistent right upper quadrant discomfort. What is the most likely diagnosis?',
      options: [
        'Adrenocortical carcinoma',
        'Lipid-rich adenoma',
        'Phaeochromocytoma',
        'Adrenal metastasis',
        'Myelolipoma',
      ],
      correctAnswer: 4,
      explanation: 'Attenuation well below –30 HU indicates macroscopic fat, which is diagnostic of myelolipoma. Surgery is reasonable here because of size and symptoms, given the risk of haemorrhage. Lipid-rich adenomas contain intracellular lipid with attenuation of about 10 HU or less, not macroscopic fat. Carcinoma, phaeochromocytoma and metastasis are soft-tissue density lesions over 10 HU, and phaeochromocytoma is also excluded by normal metanephrines. Fat-containing carcinomas are very rare.',
    },
    {
      id: 'q23',
      question: 'Two weeks after laparoscopic removal of a unilateral aldosterone-producing adenoma, a 50-year-old man is weak and his potassium is 6.3 mmol/L. He has continued his preoperative medicines. What is the most likely explanation?',
      options: [
        'Recurrent aldosteronism from the contralateral gland',
        'Acute adrenal insufficiency from glucocorticoid deficiency',
        'Continued spironolactone and potassium supplements with suppression of the remaining zona glomerulosa',
        'Rhabdomyolysis from positioning during surgery',
        'Residual adrenocortical carcinoma',
      ],
      correctAnswer: 2,
      explanation: 'Chronic aldosterone excess suppresses renin and the contralateral zona glomerulosa, so some patients develop hyperkalaemia after removal of an aldosteronoma, made worse by continuing spironolactone and potassium supplements, which should be stopped at surgery. Recurrent aldosteronism would cause hypokalaemia. Glucocorticoid deficiency is not expected after removing a pure aldosteronoma and would cause hypotension and hyponatraemia rather than isolated hyperkalaemia. Rhabdomyolysis would appear in the first days. Residual carcinoma is unlikely after a benign adenoma.',
    },
    {
      id: 'q24',
      question: 'A 58-year-old man with tuberculosis treated 2 years ago presents with weight loss, hyperpigmented buccal mucosa, a blood pressure of 90/60 mmHg, sodium of 126 mmol/L and potassium of 5.8 mmol/L. CT shows bilaterally enlarged adrenals with early calcification. What is the most appropriate management?',
      options: [
        'Bilateral laparoscopic adrenalectomy',
        'Confirm adrenal insufficiency, start hydrocortisone and fludrocortisone, and treat any active tuberculosis',
        'CT-guided biopsy of both adrenals before any treatment',
        'Plasma metanephrines and adrenal vein sampling',
        'Repeat CT in 6 months',
      ],
      correctAnswer: 1,
      explanation: 'This is primary adrenal insufficiency (Addison disease) from tuberculous adrenalitis: weight loss, pigmentation, hypotension, hyponatraemia and hyperkalaemia with bilateral enlarged, calcifying glands. Management is confirmation and replacement with hydrocortisone and fludrocortisone, treating active infection; rifampicin increases the hydrocortisone requirement. Surgery would be harmful. Biopsy is unnecessary when the clinical picture is clear. Metanephrines and AVS are irrelevant here. Observation without replacement risks an adrenal crisis.',
    },
    {
      id: 'q25',
      question: 'A 39-year-old woman with a previous open upper midline laparotomy for perforated peptic ulcer needs removal of a 2.5 cm right aldosterone-producing adenoma lateralised by AVS. Which approach is most suitable?',
      options: [
        'Open thoracoabdominal adrenalectomy',
        'Open chevron incision with en bloc lymphadenectomy',
        'Lateral transabdominal laparoscopic adrenalectomy through the old adhesions',
        'Posterior retroperitoneoscopic adrenalectomy',
        'Medical treatment only, because previous laparotomy contraindicates adrenalectomy',
      ],
      correctAnswer: 3,
      explanation: 'The posterior retroperitoneoscopic approach avoids the peritoneal cavity, so upper abdominal adhesions are not encountered, and it suits small benign tumours such as aldosteronomas. The transabdominal route is possible but adhesions add difficulty and risk. Open thoracoabdominal and chevron approaches with lymphadenectomy are for large or malignant tumours and add needless morbidity for a small benign adenoma. Previous laparotomy is not a contraindication, and surgery offers cure of the biochemical abnormality.',
    },
  ],
};

export default article;
