import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Adrenal Tumours and Adrenalectomy: Evaluation, Preparation and Surgical Management',

  overview: `A 41-year-old secondary school teacher from Awka is referred to the surgical outpatient clinic with a "kidney tumour" seen on an abdominal ultrasound scan that was done for vague loin discomfort. A contrast CT scan shows that the mass is not renal at all: it is a 5 cm heterogeneous left adrenal mass. On direct questioning she admits to attacks of pounding headache, drenching sweats and palpitations for two years, labelled at various clinics as malaria, anxiety and "menopause coming early". Her blood pressure in clinic is 210/120 mmHg. A junior colleague has already booked her for "laparoscopic removal of the left adrenal tumour" on the next theatre list. That single decision, made without biochemistry or preparation, could kill her on the operating table.

This lecture is about how to avoid such mistakes. An **adrenal tumour** is any neoplastic mass arising from the adrenal cortex or medulla, while the broader term **adrenal mass** includes non-neoplastic lesions such as cysts, haemorrhage, granulomatous infection (tuberculosis, histoplasmosis) and hyperplasia. The surgeon who operates on the adrenal must answer three questions before picking up a knife, and they come in a fixed order:

1. Is the lesion **functioning**, that is, does it secrete excess catecholamines, aldosterone, cortisol or sex steroids?
2. Is the lesion **malignant**, or at risk of becoming so, judged by size, imaging phenotype, growth and clinical behaviour?
3. If surgery is indicated, **which operation, by which approach, with what preparation**, and who will look after the hormonal consequences afterwards?

Adrenal surgery is low in volume and high in consequence. Most general surgeons will perform few adrenalectomies in a career, yet the adrenal is encountered constantly: incidental adrenal nodules are found on a few per cent of abdominal CT scans, and the proportion rises with age. The disease spectrum runs from the harmless lipid-rich adenoma that needs no follow-up, through curable causes of hypertension such as the aldosterone-producing adenoma, to phaeochromocytoma, whose unprepared resection can provoke a fatal hypertensive crisis, and adrenocortical carcinoma, one of the most aggressive solid tumours in adults.

In West Africa additional realities shape practice. Patients often present late with large tumours, biochemical tests such as plasma metanephrines or renin may need to be sent to a reference laboratory, adrenal venous sampling is rarely available, and the most widely recommended alpha-blocker (phenoxybenzamine) is often out of stock. Published Nigerian experience consists mainly of case reports and small single-centre series, so reliable local incidence figures do not exist; what the series consistently describe is late presentation, large tumours, and diagnoses missed for years because symptoms were attributed to malaria, anxiety or essential hypertension. The principles in this lecture are those of international guidelines, adapted where necessary to what can safely be done in a Nigerian teaching hospital.

The lecture covers surgical anatomy and physiology, a working classification, the incidentaloma algorithm, each of the major functioning syndromes (phaeochromocytoma and paraganglioma, primary aldosteronism, Cushing syndrome), adrenocortical carcinoma and other masses, the operative approaches and their steps, perioperative care, complications, special groups, and practice in resource-limited settings.`,

  learningObjectives: [
    'Describe the surgical anatomy of the adrenal glands, including the differences between right and left venous drainage and the relations that determine operative risk',
    'Classify adrenal masses by tissue of origin, function and malignant potential, and outline their epidemiology',
    'Apply a structured algorithm to the adrenal incidentaloma, interpreting unenhanced CT attenuation, washout and functional tests',
    'Diagnose phaeochromocytoma and paraganglioma biochemically, localise them, recognise hereditary syndromes and prepare the patient safely for surgery',
    'Screen for, confirm and lateralise primary aldosteronism, and decide between adrenalectomy and mineralocorticoid receptor antagonist therapy',
    'Evaluate Cushing syndrome and mild autonomous cortisol secretion, and plan perioperative glucocorticoid cover after adrenalectomy',
    'Recognise the features of adrenocortical carcinoma, stage it with the ENSAT system and plan oncological resection and adjuvant therapy',
    'Choose between laparoscopic transperitoneal, posterior retroperitoneoscopic and open adrenalectomy, and describe the key operative steps on each side',
    'Anticipate, prevent and manage the complications of adrenalectomy, including haemodynamic instability, hypoglycaemia, adrenal insufficiency and hyperkalaemia',
    'Adapt the evaluation and management of adrenal tumours to children, pregnant women, the elderly and resource-limited settings',
  ],

  sections: [
    {
      title: 'Surgical Anatomy of the Adrenal Glands',
      content: `The adrenal (suprarenal) glands are paired retroperitoneal endocrine organs lying on the superomedial aspect of each kidney, enclosed within the renal (Gerota) fascia but separated from the kidney by a layer of perinephric fat. This separate fascial compartment is why a nephrectomy need not include the adrenal, and why an adrenalectomy can usually be done without disturbing the kidney. Each normal gland weighs about 4–6 g in the adult, is golden yellow on the cut surface (cortex) with a thin grey-brown central medulla, and has a body with medial and lateral limbs. On CT the limbs are normally thinner than the adjacent crus of the diaphragm.

The glands are small, friable and richly vascular. They tear easily and bleed freely when grasped, so the surgical rule is to handle the periadrenal fat and not the gland itself. Capsular breach matters in every case: in phaeochromocytoma it can cause local seeding (phaeochromocytomatosis), and in adrenocortical carcinoma it causes local recurrence and worsens survival.`,
      subsections: [
        {
          title: 'Relations of the right and left glands',
          content: `| Feature | Right adrenal | Left adrenal |
|---|---|---|
| Shape | Pyramidal or triangular | Crescentic or semilunar |
| Position | Higher, at the apex of the kidney | Lower, along the medial border of the upper pole down to the hilum |
| Anterior relations | Bare area of the liver, inferior vena cava medially | Stomach and lesser sac above, body and tail of pancreas and splenic vessels below |
| Posterior relations | Right crus of diaphragm | Left crus of diaphragm |
| Medial relations | Inferior vena cava (partly behind it) | Aorta, coeliac ganglion |
| Main vein | Short, wide, drains directly into the posterolateral IVC | Longer, drains into the left renal vein, joined by the inferior phrenic vein |
| Main operative hazard | Avulsion of the short vein or IVC tear | Injury to pancreatic tail, spleen or splenic vessels |

The medial part of the right gland lies behind the IVC, so a large right-sided tumour can compress, displace or invade the cava. On the left, the adrenal vein is a reliable landmark: it is found by following the superior border of the left renal vein medially, and the inferior phrenic vein usually joins it from above.`,
        },
        {
          title: 'Blood supply and lymphatics',
          content: `Each gland receives three groups of arteries, often as many as 50 small branches in total:

- **Superior adrenal arteries** from the inferior phrenic artery
- **Middle adrenal artery** from the aorta
- **Inferior adrenal artery** from the renal artery

These arteries break up into a capsular plexus that runs inward through the cortex in sinusoids to the medulla. This centripetal flow matters physiologically: the medulla is bathed in blood rich in cortisol, which induces the enzyme phenylethanolamine N-methyltransferase that converts noradrenaline to adrenaline. That is why tumours outside the adrenal (paragangliomas) seldom make adrenaline.

In contrast to the many arteries, venous drainage is usually through a **single central vein** on each side. In practice the arteries are sealed with energy devices in the periadrenal fat, whereas the main vein is identified, clipped and divided deliberately. Accessory veins are common, especially on the right (to the right inferior phrenic vein, the right renal vein or the hepatic veins), and are a recognised source of unexpected bleeding.

Lymph drains to the para-aortic and paracaval nodes and to the renal hilar nodes. These are the nodes to clear in an oncological resection for adrenocortical carcinoma.`,
        },
        {
          title: 'Embryology and ectopic tissue',
          content: `The cortex is derived from **coelomic mesoderm** near the urogenital ridge, while the medulla is derived from **neural crest cells** (chromaffin cells) that migrate into the developing cortex. This dual origin explains several clinical facts:

- Chromaffin tissue is also found along the sympathetic chain and at the organ of Zuckerkandl near the aortic bifurcation, so catecholamine-secreting tumours can arise anywhere from the skull base to the pelvis, including the bladder wall (paragangliomas).
- Accessory cortical tissue (adrenal rests) can be found near the kidney, the gonads, the spermatic cord and the broad ligament, explaining persistent cortisol secretion after bilateral adrenalectomy in a few patients and testicular adrenal rest tumours in congenital adrenal hyperplasia.
- The fetal adrenal is very large at birth relative to body size and involutes over the first year, which is why neonatal adrenal haemorrhage is relatively common and why neuroblastoma is a tumour of infancy and early childhood.`,
        },
      ],
    },
    {
      title: 'Adrenal Physiology and the Basis of Disease',
      content: `Every functioning adrenal tumour causes disease by exaggerating a normal physiological pathway. A surgeon who understands these pathways can predict both the clinical presentation and the postoperative hormonal consequences, which are often the more dangerous part of the case.

The cortex has three zones, remembered from outside inward as **"GFR, salt, sugar, sex"**: the zona glomerulosa makes mineralocorticoids (aldosterone), the zona fasciculata makes glucocorticoids (cortisol), and the zona reticularis makes adrenal androgens (dehydroepiandrosterone and its sulphate, DHEAS, and androstenedione). The medulla makes catecholamines.`,
      subsections: [
        {
          title: 'Zones, hormones and their control',
          content: `| Region | Main product | Main regulator | Disease of excess | Disease of deficiency |
|---|---|---|---|---|
| Zona glomerulosa | Aldosterone | Renin–angiotensin system, potassium | Primary aldosteronism | Hypoaldosteronism, hyperkalaemia |
| Zona fasciculata | Cortisol | ACTH from the pituitary | Cushing syndrome | Adrenal insufficiency |
| Zona reticularis | DHEA, DHEAS, androstenedione | ACTH | Virilisation, often with carcinoma | Usually clinically minor |
| Medulla | Adrenaline, noradrenaline, dopamine | Sympathetic preganglionic fibres | Phaeochromocytoma | Usually clinically silent |

Aldosterone acts on the distal nephron to retain sodium and excrete potassium and hydrogen ions, so excess causes hypertension, hypokalaemia and metabolic alkalosis. Cortisol has wide metabolic, cardiovascular, immune and bone effects. Catecholamines act on alpha-1 receptors (vasoconstriction), alpha-2 receptors, beta-1 receptors (heart rate and contractility) and beta-2 receptors (vasodilatation, bronchodilatation, glycogenolysis).`,
        },
        {
          title: 'Feedback loops the surgeon must remember',
          content: `- **Cortisol and the HPA axis.** A tumour that secretes cortisol autonomously suppresses pituitary ACTH. The opposite adrenal, deprived of ACTH, atrophies. When the tumour is removed, the patient is left with an atrophic gland and will develop **adrenal insufficiency** unless given glucocorticoid replacement. Recovery of the axis takes months and sometimes more than a year.
- **Aldosterone and renin.** Autonomous aldosterone secretion suppresses renin. After removal of an aldosterone-producing adenoma, the remaining zona glomerulosa is suppressed, and transient hypoaldosteronism with **hyperkalaemia** can follow, particularly in patients with chronic kidney disease.
- **Catecholamines and the circulation.** Chronic catecholamine excess causes vasoconstriction and a contracted plasma volume. When the tumour's venous outflow is ligated, catecholamine levels fall within minutes, vascular tone collapses, and the patient becomes **hypotensive**. Catecholamines also suppress insulin secretion, so their sudden withdrawal can cause **rebound hyperinsulinaemia and hypoglycaemia**.
- **Catecholamine metabolism.** Within chromaffin cells, catechol-O-methyltransferase converts adrenaline to metanephrine and noradrenaline to normetanephrine continuously, independent of the episodic release of the parent hormones. This is why metanephrines are a far more sensitive test than catecholamines or vanillylmandelic acid (VMA).`,
        },
      ],
    },
    {
      title: 'Classification and Epidemiology of Adrenal Masses',
      content: `A practical classification sorts adrenal masses by their tissue of origin and then by whether they are benign or malignant and functioning or not. The surgeon's interest lies in two cross-cutting questions: does the lesion secrete hormone, and could it be cancer?`,
      subsections: [
        {
          title: 'A working classification',
          content: `| Origin | Benign | Malignant |
|---|---|---|
| Cortex | Adenoma (non-functioning, cortisol-secreting, aldosterone-producing), nodular hyperplasia, primary bilateral macronodular adrenal hyperplasia | Adrenocortical carcinoma |
| Medulla | Phaeochromocytoma (all now regarded as having metastatic potential), ganglioneuroma | Metastatic phaeochromocytoma, neuroblastoma, ganglioneuroblastoma |
| Mesenchymal | Myelolipoma, lipoma, haemangioma, schwannoma | Sarcoma (rare) |
| Secondary | None | Metastases (lung, breast, kidney, melanoma, gastrointestinal), lymphoma |
| Non-neoplastic | Cyst, pseudocyst, haemorrhage, tuberculosis, histoplasmosis, congenital adrenal hyperplasia | None |

The **World Health Organization** classification has abandoned the terms "benign" and "malignant" for phaeochromocytoma and paraganglioma, because no histological feature reliably predicts behaviour. All are considered to have metastatic potential, and the diagnosis of metastatic disease rests on finding chromaffin tissue where it should not be, such as lymph nodes, bone, liver or lung.`,
        },
        {
          title: 'Epidemiology',
          content: `- **Adrenal incidentalomas** are found on a few per cent of abdominal CT scans (commonly quoted figures are around 1–7%, depending on the population and the scanner), with prevalence rising with age and exceeding this in people over 70 years.
- Among incidentalomas evaluated in referral series, the majority are non-functioning adenomas. A substantial minority show mild autonomous cortisol secretion; phaeochromocytoma, primary aldosteronism, adrenocortical carcinoma and metastases each account for a small percentage. The exact proportions depend heavily on whether the series is from a general population or from a cancer referral centre.
- **Phaeochromocytoma and paraganglioma** are rare, with an incidence of a few cases per million people per year, but they are found in a small fraction of hypertensive patients and in a much higher proportion of patients investigated for paroxysmal symptoms.
- **Primary aldosteronism** is the commonest curable cause of hypertension. It is found in roughly 5–10% of hypertensive patients overall, and more often in resistant hypertension. Only a minority are hypokalaemic, which is why the old teaching that "normokalaemia excludes Conn" is wrong.
- **Adrenocortical carcinoma** is very rare (around one or two cases per million per year) with a bimodal age distribution: a small peak in early childhood and a larger one in the fourth to sixth decades. It is more common in women.
- **Nigeria and West Africa.** There are no population-based incidence data. Published Nigerian experience is mainly case reports and small series. Hypertension is very common in Nigerian adults, so the absolute number of patients with undetected primary aldosteronism and phaeochromocytoma is likely to be considerable even though few are diagnosed. Tuberculosis remains an important cause of bilateral adrenal enlargement and adrenal insufficiency in the region.`,
        },
        {
          title: 'Retiring the rule of tens',
          content: `Generations of students learned the **"rule of tens"** for phaeochromocytoma: 10% bilateral, 10% extra-adrenal, 10% malignant, 10% familial, 10% in children. It is a useful memory hook but it is wrong in an important way. Germline mutations are now found in about a third or more of all patients with phaeochromocytoma or paraganglioma, so "10% familial" badly underestimates hereditary disease. Extra-adrenal tumours account for a larger share than 10% in many series, and the metastatic rate varies hugely with genotype (high with SDHB mutations, low with RET mutations).

The modern teaching is that **every patient with phaeochromocytoma or paraganglioma should be offered genetic counselling and testing**, whatever their age or family history. In the examination, quote the rule of tens if asked, then immediately explain why it has been superseded; examiners reward that.`,
        },
      ],
    },
    {
      title: 'The Adrenal Incidentaloma',
      content: `An **adrenal incidentaloma** is an adrenal mass of 1 cm or more found on imaging performed for reasons other than suspected adrenal disease. Masses found during staging of a known cancer are, strictly, not incidentalomas, because the pre-test probability of metastasis is much higher. Every incidentaloma raises the same two questions: is it functioning, and is it malignant? The 2023 European Society of Endocrinology guideline (developed with the European Network for the Study of Adrenal Tumours, ENSAT) provides the most widely used algorithm.`,
      subsections: [
        {
          title: 'Imaging phenotype: is it benign?',
          content: `The single most useful test is the **unenhanced (non-contrast) CT attenuation**, measured in Hounsfield units (HU) over a region of interest covering most of the lesion.

| CT feature | Benign-looking | Suspicious |
|---|---|---|
| Unenhanced attenuation | 10 HU or less (lipid-rich adenoma) | More than 20 HU |
| Size | Under 4 cm | Over 4 cm, especially over 6 cm |
| Texture | Homogeneous | Heterogeneous, necrosis, haemorrhage |
| Margin | Smooth, well defined | Irregular, invading neighbours |
| Calcification | Absent | Present (also seen in TB and old haemorrhage) |
| Growth | Stable over time | Rapid growth |
| Contrast washout | Absolute washout 60% or more, relative 40% or more at 15 minutes | Poor washout |

A homogeneous lesion of 10 HU or less is a benign lipid-rich adenoma with near certainty, whatever its size. Lesions between 11 and 20 HU are mostly benign lipid-poor adenomas; the guideline suggests either additional imaging (washout CT or chemical-shift MRI) or repeat imaging in about a year for small lesions, and multidisciplinary review for larger ones. Lesions over 20 HU are indeterminate and need further evaluation or surgery. Washout CT and chemical-shift MRI help with lipid-poor adenomas but are less specific than once thought; FDG-PET can help in difficult cases, particularly in patients with a history of cancer.

Phaeochromocytomas almost always measure above 10 HU on unenhanced CT, which is why the 2023 guideline allows metanephrine testing to be omitted in a lesion that is clearly a lipid-rich adenoma. Many endocrine surgeons, however, still measure metanephrines in every patient before adrenalectomy, because missing a phaeochromocytoma in theatre is catastrophic.`,
        },
        {
          title: 'Functional work-up: is it secreting?',
          content: `Every patient with an incidentaloma needs a careful history and examination for features of hormone excess, and the following tests:

- **Cortisol.** A **1 mg overnight dexamethasone suppression test** for every patient (dexamethasone 1 mg orally at 23:00, serum cortisol at 08:00–09:00). A cortisol of 50 nmol/L (1.8 micrograms/dL) or less excludes autonomous cortisol secretion. The 2023 guideline dropped the older split into "possible" (51–138 nmol/L) and "definite" (above 138 nmol/L, 5 micrograms/dL) autonomous secretion: any value above 50 nmol/L in a patient without the specific clinical signs of Cushing syndrome is now called **mild autonomous cortisol secretion (MACS)**, and the higher the value, the more likely the cardiometabolic consequences. Overt Cushing syndrome is a clinical diagnosis supported by these tests. A raised result should be checked with a morning ACTH (low or low-normal in true autonomy) and, where available, a repeat test or dexamethasone level to exclude false positives from poor absorption, enzyme-inducing drugs or oral oestrogens.
- **Catecholamines.** Plasma free metanephrines or 24-hour urinary fractionated metanephrines, unless the lesion is a clearly lipid-rich adenoma of 10 HU or less (guideline position) or according to local practice.
- **Aldosterone.** An aldosterone-to-renin ratio in every patient with hypertension or hypokalaemia (spontaneous or diuretic-induced).
- **Sex steroids and precursors.** Measured when adrenocortical carcinoma is suspected clinically or radiologically (DHEAS, androstenedione, testosterone in women, 17-hydroxyprogesterone, oestradiol in men, and ideally a urinary steroid metabolomic profile where available).`,
        },
        {
          title: 'Management algorithm for incidentalomas',
          content: `1. Confirm the lesion is adrenal and at least 1 cm, and review the CT for unenhanced attenuation, size, homogeneity and margins.
2. Perform the functional work-up described above.
3. If the lesion is homogeneous, under 4 cm, 10 HU or less and non-functioning, no further imaging or functional follow-up is needed.
4. If the lesion is functioning (overt Cushing syndrome, primary aldosteronism or phaeochromocytoma), manage it according to the specific syndrome; unilateral adrenalectomy is usually indicated.
5. If there is mild autonomous cortisol secretion, screen for hypertension, type 2 diabetes, dyslipidaemia, osteoporosis and vertebral fractures; consider adrenalectomy on an individual basis when comorbidities potentially attributable to cortisol are present or worsening.
6. If the imaging is indeterminate or suspicious, discuss in a multidisciplinary meeting; options include additional imaging, short-interval repeat imaging (for example at 6–12 months) or surgery. Lesions over 4 cm with indeterminate features usually go to surgery.
7. Biopsy has a very limited role (see below).

A useful mental shortcut: **small, dark and quiet** (under 4 cm, 10 HU or less, non-functioning) needs nothing more; **big, bright or busy** (large, high attenuation or secreting) needs further work-up or an operation.`,
        },
        {
          title: 'When is adrenal biopsy appropriate?',
          content: `Percutaneous biopsy of an adrenal mass is rarely indicated, because imaging and biochemistry answer most questions, and biopsy cannot reliably distinguish adenoma from carcinoma. It risks haemorrhage, pneumothorax and needle-tract seeding of adrenocortical carcinoma, and if the lesion is an unsuspected phaeochromocytoma it can trigger a hypertensive crisis.

Biopsy may be considered only when **all** of the following are true:

- Phaeochromocytoma has been excluded biochemically.
- The lesion is not a likely adrenocortical carcinoma that should be resected anyway.
- The result would change management, typically in a patient with known extra-adrenal cancer in whom proof of adrenal metastasis would alter treatment, or to diagnose lymphoma or infection such as tuberculosis or histoplasmosis.`,
        },
      ],
    },
    {
      title: 'Phaeochromocytoma and Paraganglioma',
      content: `A **phaeochromocytoma** is a catecholamine-producing tumour of the chromaffin cells of the adrenal medulla. A **paraganglioma** is its extra-adrenal counterpart, arising from sympathetic paraganglia (abdomen, pelvis, thorax, usually secreting noradrenaline) or parasympathetic paraganglia of the head and neck (carotid body, jugular, vagal; usually non-secreting). Together they are often abbreviated PPGL. They matter to surgeons because they are curable when recognised and lethal when missed: unrecognised tumours present as hypertensive crises during unrelated surgery, childbirth or anaesthesia, as cardiomyopathy, or as sudden death.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `The classic triad is **episodic headache, sweating and palpitations**, usually with hypertension. Hypertension may be sustained (the commonest pattern), paroxysmal on a normal baseline, or sustained with superimposed paroxysms. Other features include:

- Pallor during attacks (not flushing, which suggests carcinoid or menopause)
- Anxiety, tremor and a sense of impending doom
- Orthostatic hypotension, because of volume contraction
- Weight loss, hyperglycaemia or new diabetes
- Constipation or pseudo-obstruction
- Catecholamine cardiomyopathy (including Takotsubo-type), arrhythmias, myocardial infarction with normal coronary arteries, heart failure, pulmonary oedema
- Attacks triggered by exercise, posture, abdominal pressure, micturition (bladder paraganglioma), anaesthesia, contrast media in older protocols, and drugs such as metoclopramide, glucagon, glucocorticoids, beta-blockers given without alpha-blockade, tricyclic antidepressants and some anaesthetic agents

Increasingly, tumours are found incidentally or through surveillance of carriers of hereditary syndromes, and many such patients are normotensive.

**Phaeochromocytoma crisis** is an emergency: severe hypertension or hypotension, or wildly alternating blood pressure, with multiorgan dysfunction, pulmonary oedema, shock, encephalopathy or lactic acidosis. It needs intensive care, alpha-blockade with intravenous phentolamine or other short-acting vasodilators, careful fluid management, and surgery after stabilisation rather than in the middle of the crisis wherever possible.`,
        },
        {
          title: 'Biochemical diagnosis',
          content: `Biochemistry always comes **before** imaging in suspected phaeochromocytoma; imaging is used to localise a tumour already proven biochemically.

- **First-line test**: plasma free metanephrines (normetanephrine and metanephrine) or 24-hour urinary fractionated metanephrines. Plasma metanephrines are best drawn with the patient supine for about 30 minutes, using reference ranges for the supine position.
- Results more than three to four times the upper reference limit make the diagnosis very likely. Smaller elevations are common and are often false positives.
- Common causes of false-positive results include sampling in the seated position, tricyclic antidepressants, some antipsychotics, monoamine oxidase inhibitors, phenoxybenzamine, sympathomimetics, levodopa, recreational stimulants, acute illness and stress, obstructive sleep apnoea, and renal failure.
- Equivocal results are handled by repeating the test properly (supine, off interfering drugs) or by a **clonidine suppression test**: failure of plasma normetanephrine to fall after clonidine supports the diagnosis.
- **Plasma methoxytyramine**, the dopamine metabolite, where available, helps identify dopamine-secreting tumours and is associated with metastatic disease and SDHx mutations.
- Older tests such as urinary VMA and plasma catecholamines are less sensitive and should not be used to exclude the diagnosis.

The biochemical phenotype predicts the tumour: **adrenaline (metanephrine) points to an adrenal tumour**, since only adrenal chromaffin cells exposed to high cortisol make adrenaline; a purely noradrenergic pattern is typical of paragangliomas and of VHL and SDHx tumours; a dopaminergic pattern suggests SDHx tumours or metastatic disease.`,
        },
        {
          title: 'Localisation and functional imaging',
          content: `- **CT** of abdomen and pelvis with contrast is the first-line localising study. Modern low-osmolar contrast is safe in phaeochromocytoma, and alpha-blockade is not required before contrast CT. Phaeochromocytomas are usually above 10 HU unenhanced, often heterogeneous, may contain cystic or haemorrhagic areas, and enhance avidly.
- **MRI** is preferred in children, pregnancy, contrast allergy, for skull base and neck paragangliomas, and when radiation must be minimised. Many tumours are bright on T2-weighted images ("light bulb" sign), though this is not specific.
- **Functional imaging** is used to detect multifocal or metastatic disease, mainly for large adrenal tumours (above about 5 cm), extra-adrenal tumours, SDHx carriers and recurrent disease. **Gallium-68 DOTATATE PET-CT** is the most sensitive for most hereditary and metastatic disease; 18F-FDOPA PET and FDG-PET (particularly for SDHB) are alternatives; **123I-MIBG scintigraphy** is less sensitive but still used, and is needed to select patients for 131I-MIBG therapy.
- If PET is unavailable, as in most of Nigeria, a good-quality CT or MRI of the neck, chest, abdomen and pelvis is a reasonable minimum, with referral abroad or to a national centre for functional imaging when metastatic disease is suspected and it would change treatment.`,
        },
        {
          title: 'Hereditary syndromes',
          content: `| Syndrome | Gene | Typical tumours | Associated features | Metastatic risk |
|---|---|---|---|---|
| Multiple endocrine neoplasia type 2A and 2B | RET | Adrenal, often bilateral, adrenergic | Medullary thyroid carcinoma; parathyroid hyperplasia (2A); mucosal neuromas and marfanoid habitus (2B) | Low |
| von Hippel–Lindau disease | VHL | Adrenal, bilateral, noradrenergic, young age | Haemangioblastomas, retinal angiomas, clear-cell renal carcinoma, pancreatic cysts and neuroendocrine tumours | Low |
| Neurofibromatosis type 1 | NF1 | Adrenal, usually in adults | Café-au-lait macules, neurofibromas, axillary freckling | Low |
| Hereditary paraganglioma syndromes | SDHB | Abdominal and thoracic paragangliomas | Renal carcinoma, gastrointestinal stromal tumour | High |
| Hereditary paraganglioma syndromes | SDHD, SDHC, SDHA | Head and neck paragangliomas, multifocal | Paternal inheritance pattern with SDHD | Variable |
| Other | MAX, TMEM127, FH and others | Adrenal, sometimes bilateral | Variable | Variable |

Genetic results change management: they determine whether cortical-sparing surgery is sensible (bilateral risk in VHL and MEN2), what surveillance is needed, how often relatives should be screened, and how worried to be about metastasis. In MEN2, phaeochromocytoma must be excluded or treated **before** thyroidectomy or parathyroidectomy.`,
        },
      ],
    },
    {
      title: 'Preparing the Phaeochromocytoma Patient for Surgery',
      content: `The mortality of phaeochromocytoma surgery was historically very high and has fallen dramatically, mostly because of three advances: proper preoperative alpha-blockade with volume expansion, expert anaesthesia with invasive monitoring and short-acting vasoactive drugs, and gentle minimally invasive surgery. Preparation is a team exercise involving the surgeon, endocrinologist, anaesthetist and the high-dependency or intensive care team. The Endocrine Society guideline recommends preoperative blockade for all patients with hormonally functional PPGL, including normotensive ones, although some experienced centres now operate on selected normotensive patients without routine blockade. In a resource-limited setting, err on the side of full preparation.`,
      subsections: [
        {
          title: 'Alpha-blockade: drugs and doses',
          content: `Start an alpha-adrenoceptor blocker **7–14 days** before surgery (longer if there is cardiomyopathy or very poorly controlled hypertension).

| Drug | Type | Typical regimen | Notes |
|---|---|---|---|
| Phenoxybenzamine | Non-selective, irreversible (non-competitive) | Start 10 mg orally once or twice daily, increase every 2–3 days by 10–20 mg; most patients need 1 mg/kg/day or less in divided doses | Long action may prolong postoperative hypotension; nasal stuffiness, marked postural hypotension, reflex tachycardia; expensive and often unavailable |
| Doxazosin | Selective alpha-1, competitive | Start 1–2 mg orally daily, titrate to 8–16 mg daily, sometimes higher | Shorter action, less reflex tachycardia, widely available |
| Prazosin | Selective alpha-1, competitive | Start 0.5–1 mg orally with the first dose at bedtime, titrate up to several mg two or three times daily | First-dose syncope; short half-life |
| Terazosin | Selective alpha-1, competitive | Start 1 mg daily, titrate | Less commonly used |

The randomised **PRESCRIPT** trial comparing phenoxybenzamine and doxazosin found no significant difference in its primary outcome (the cumulative time that intraoperative blood pressure spent outside the target range), although a composite haemodynamic instability score and some other secondary measures favoured phenoxybenzamine. In practice, use what is available and titrate it properly; the drug matters less than the adequacy of blockade.

**Calcium channel blockers** (for example nifedipine modified-release or amlodipine) are useful add-ons when blood pressure remains high, or as an alternative in mild hypertension or in patients who cannot tolerate alpha-blockers. **Metirosine (alpha-methyl-para-tyrosine)**, which inhibits catecholamine synthesis, is used in some centres for large or metastatic tumours but is rarely available in Nigeria.`,
        },
        {
          title: 'Beta-blockade, volume and targets',
          content: `- **Beta-blockers are added only after adequate alpha-blockade**, usually after at least 3–4 days, to control reflex tachycardia or arrhythmia. Giving a beta-blocker first removes beta-2-mediated vasodilatation and leaves alpha-mediated vasoconstriction unopposed, which can precipitate a hypertensive crisis and acute heart failure. Labetalol alone is not suitable as primary preparation because its beta-blocking effect dominates its alpha-blocking effect.
- **Volume expansion**: a high-sodium diet and generous fluid intake (for example 2.5 L or more daily) from the start of alpha-blockade, and intravenous saline the day before surgery in many centres, to re-expand the contracted plasma volume and reduce postoperative hypotension.
- **Targets** (Endocrine Society): seated blood pressure below 130/80 mmHg and systolic above 90 mmHg standing; heart rate about 60–70 beats per minute seated and 70–80 standing. Mild postural symptoms, nasal stuffiness and a falling haematocrit are taken as signs of adequate blockade.
- **Cardiac assessment**: electrocardiogram and echocardiogram to look for catecholamine cardiomyopathy, which may recover substantially with blockade and may justify a longer preparation period.
- **Glucose**: check and control hyperglycaemia; plan for postoperative hypoglycaemia.`,
        },
        {
          title: 'Intraoperative and early postoperative care',
          content: `Anaesthesia for phaeochromocytoma should be given by an experienced anaesthetist with an arterial line placed before induction, good venous access, central venous access in most cases, and drugs drawn up in advance.

- **Triggers of hypertensive surges**: laryngoscopy, intubation, positioning, creation of pneumoperitoneum, and above all tumour manipulation.
- **Treating surges**: tell the surgeon to stop manipulating; give a short-acting vasodilator such as intravenous phentolamine (1–5 mg boluses), sodium nitroprusside, glyceryl trinitrate or clevidipine infusion; magnesium sulphate is widely used; tachyarrhythmias are treated with short-acting beta-blockers such as esmolol once alpha-blockade is in place.
- **After the adrenal vein is ligated**, catecholamine levels fall rapidly and blood pressure may collapse. Warn the anaesthetist before clipping the vein. Treatment is volume expansion first, then vasopressors (noradrenaline, phenylephrine or vasopressin) if needed. Hypotension may persist for 24–48 hours, particularly after phenoxybenzamine.
- **Hypoglycaemia** due to rebound hyperinsulinaemia occurs in the first hours after surgery; check capillary glucose regularly (for example hourly for the first few hours, then every 4 hours for the first day) and include dextrose in maintenance fluids.
- Nurse the patient in a high-dependency or intensive care unit for the first 24 hours.
- **Glucocorticoid cover** is not needed after unilateral phaeochromocytoma excision with a normal contralateral gland, but is essential after bilateral adrenalectomy or when the tumour co-secretes cortisol.`,
        },
        {
          title: 'Follow-up after phaeochromocytoma surgery',
          content: `- Measure plasma or urinary metanephrines about 2–8 weeks after surgery to confirm biochemical cure.
- Offer genetic testing to every patient if not already done.
- Continue **lifelong annual** biochemical follow-up, because recurrence and new tumours can occur many years later, even after an apparently benign tumour. Carriers of hereditary syndromes need more intensive surveillance, including periodic imaging.
- Blood pressure often returns to normal, but many patients have coexisting essential hypertension and still need antihypertensive drugs.
- Metastatic disease is treated in specialist centres: surgical debulking, radionuclide therapy (131I-MIBG or peptide receptor radionuclide therapy), chemotherapy (for example cyclophosphamide, vincristine and dacarbazine), tyrosine kinase inhibitors such as sunitinib (used in specialist centres, with randomised evidence still limited), and continued alpha-blockade for symptom control.`,
        },
      ],
    },
    {
      title: 'Primary Aldosteronism',
      content: `**Primary aldosteronism** (Conn syndrome when due to an adenoma) is autonomous aldosterone production that is not suppressed by sodium loading and that suppresses renin. It causes hypertension, cardiovascular and renal damage out of proportion to the blood pressure (atrial fibrillation, stroke, left ventricular hypertrophy, heart failure, albuminuria), and sometimes hypokalaemia. Its two main causes are a unilateral **aldosterone-producing adenoma** (amenable to surgery) and **bilateral adrenal hyperplasia** (treated medically); together they account for nearly all cases. Rarer causes are unilateral hyperplasia, familial hyperaldosteronism (including glucocorticoid-remediable aldosteronism) and aldosterone-secreting carcinoma.`,
      subsections: [
        {
          title: 'Who should be screened',
          content: `The 2016 Endocrine Society guideline recommends screening hypertensive patients with any of the following:

- Sustained blood pressure above 150/100 mmHg on three separate measurements
- Resistant hypertension (above 140/90 mmHg on three drugs including a diuretic) or controlled hypertension needing four or more drugs
- Hypertension with spontaneous or diuretic-induced hypokalaemia
- Hypertension with an adrenal incidentaloma
- Hypertension with obstructive sleep apnoea
- Hypertension with a family history of early-onset hypertension or stroke at a young age (under 40 years)
- Hypertensive first-degree relatives of patients with primary aldosteronism

Other groups add hypertension with atrial fibrillation not explained by structural heart disease, and more recent guidance (including an updated Endocrine Society guideline) moves towards screening everyone with hypertension. Resources rarely allow universal screening in Nigeria. A sensible local approach is to screen everyone with resistant hypertension, hypokalaemia (spontaneous or diuretic-induced), early-onset hypertension, hypertension with atrial fibrillation or an adrenal mass.`,
        },
        {
          title: 'Screening, confirmation and subtyping',
          content: `1. Screen with the **aldosterone-to-renin ratio (ARR)** on a morning sample, after the patient has been up for at least 2 hours and seated for 5–15 minutes. Correct hypokalaemia first, because low potassium suppresses aldosterone. Ideally stop mineralocorticoid receptor antagonists and other drugs that strongly affect renin for about four weeks; switch to verapamil, hydralazine or alpha-blockers if blood pressure control is needed. Cut-offs depend on the assay and units, so interpret the ratio against the local laboratory's threshold and always look at the absolute aldosterone level as well.
2. **Confirm** autonomous secretion with a suppression test unless the case is unequivocal (spontaneous hypokalaemia, undetectable renin and markedly raised aldosterone). Options are the saline infusion test (2 L of 0.9% sodium chloride intravenously over 4 hours in the recumbent position; in the 2016 guideline a post-infusion aldosterone above about 10 ng/dL, roughly 280 pmol/L, confirms the diagnosis and a value below 5 ng/dL makes it unlikely, although thresholds vary with the assay), the oral sodium loading test, the fludrocortisone suppression test and the captopril challenge test.
3. **Image** the adrenals with CT, mainly to exclude carcinoma and to plan surgery. CT cannot reliably distinguish an aldosterone-producing adenoma from a non-functioning nodule with bilateral hyperplasia, especially after the age of 35, when incidental non-functioning nodules become common.
4. **Lateralise** with **adrenal venous sampling (AVS)** in patients who want surgery and are fit for it. Catheters are placed in both adrenal veins and a peripheral vein; cortisol confirms correct placement (selectivity index), and the aldosterone-to-cortisol ratio on one side compared with the other (lateralisation index) identifies a unilateral source. Right adrenal vein cannulation is technically demanding because the vein is short.
5. The guideline accepts proceeding to unilateral adrenalectomy without AVS in a patient younger than 35 years with spontaneous hypokalaemia, marked aldosterone excess and a unilateral lesion with the radiological features of a cortical adenoma.`,
        },
        {
          title: 'Treatment and expected outcomes',
          content: `- **Unilateral disease**: laparoscopic or retroperitoneoscopic total unilateral adrenalectomy. Partial adrenalectomy is not routinely recommended, because the adenoma may be multiple or accompanied by micronodules.
- **Bilateral disease, or patients unfit for or declining surgery**: a mineralocorticoid receptor antagonist. **Spironolactone** is usually started at 12.5–25 mg orally daily and titrated (often up to 50–100 mg daily, higher in some patients), watching potassium and creatinine. Gynaecomastia, mastalgia, menstrual disturbance and erectile dysfunction are dose-related; **eplerenone**, a more selective antagonist, avoids these anti-androgenic effects but is shorter-acting, more expensive and needs twice-daily dosing. Amiloride is an alternative.
- **Glucocorticoid-remediable aldosteronism** (familial hyperaldosteronism type I) is treated with the lowest effective dose of a glucocorticoid.

After adrenalectomy for unilateral disease, biochemical cure (normal potassium and normal aldosterone-to-renin ratio) is achieved in the great majority. Complete clinical cure, meaning normal blood pressure off all drugs, is achieved in a smaller proportion (the international PASO study reported complete clinical success in roughly a third of patients and at least partial clinical success in most), because many patients have coexisting essential hypertension or established vascular damage. Younger patients, women, those with a short duration of hypertension and those needing fewer drugs do best. Patients should be told that the aim is better blood pressure control on fewer drugs and protection of the heart and kidneys, not always freedom from tablets.

**Postoperative care**: stop potassium supplements and spironolactone on the day of surgery; reduce other antihypertensives according to blood pressure; check potassium on the first postoperative day and in the following weeks, watching for hyperkalaemia caused by suppression of the contralateral zona glomerulosa, which is more likely in patients with impaired renal function.`,
        },
      ],
    },
    {
      title: 'Cushing Syndrome and Autonomous Cortisol Secretion',
      content: `**Cushing syndrome** is the clinical state produced by chronic exposure to excess glucocorticoid. The commonest cause overall is **exogenous** glucocorticoid use, which in Nigeria includes prescribed steroids and also unregulated steroid-containing "body-building", appetite or skin-lightening products; this must be excluded first. Endogenous Cushing syndrome is **ACTH-dependent** in most cases (pituitary adenoma, called Cushing disease, or ectopic ACTH from tumours such as small cell lung cancer or carcinoids) and **ACTH-independent** in the remainder, caused by a cortisol-secreting adrenal adenoma, adrenocortical carcinoma, primary bilateral macronodular adrenal hyperplasia (PBMAH) or primary pigmented nodular adrenocortical disease (PPNAD, often part of Carney complex).`,
      subsections: [
        {
          title: 'Clinical features and diagnostic tests',
          content: `The features that best discriminate Cushing syndrome from simple obesity are **easy bruising, facial plethora, proximal myopathy and wide (over 1 cm) purple striae**. Others include central obesity, moon face, dorsocervical fat pad, thin skin, hirsutism and acne, menstrual irregularity, hypertension, diabetes, osteoporosis with fractures, recurrent infections, poor wound healing, venous thromboembolism, depression and psychosis. In children, the cardinal feature is weight gain with growth retardation.

The Endocrine Society guideline recommends one or more of these first-line tests, repeated if abnormal:

- **1 mg overnight dexamethasone suppression test** (cortisol over 50 nmol/L after dexamethasone is abnormal)
- **Late-night salivary cortisol** on at least two occasions (where an assay is available)
- **24-hour urinary free cortisol** on at least two collections

Once hypercortisolism is confirmed, the next and most important step is to measure **plasma ACTH**. A suppressed ACTH indicates an adrenal cause, and only then should the adrenals be imaged. A normal or raised ACTH indicates an ACTH-dependent cause, investigated with pituitary MRI, high-dose dexamethasone or CRH tests and inferior petrosal sinus sampling. Imaging the adrenals before measuring ACTH is a classic error, because an incidental adrenal nodule in a patient with Cushing disease will lead to the wrong operation.`,
        },
        {
          title: 'Surgery for cortisol-secreting tumours',
          content: `- **Cortisol-secreting adenoma**: laparoscopic or retroperitoneoscopic unilateral adrenalectomy is curative. The contralateral gland is suppressed, so **perioperative glucocorticoid cover is mandatory**.
- **Mild autonomous cortisol secretion**: surgery is considered individually, mainly in younger patients and those with comorbidities that could be caused by cortisol excess (hypertension, diabetes, osteoporosis) and that are worsening. Observational data and small trials show improvement in blood pressure and glucose control in some patients, but the evidence is not strong enough to recommend surgery for all.
- **Primary bilateral macronodular hyperplasia**: unilateral adrenalectomy of the larger gland is sometimes used to reduce cortisol without making the patient permanently steroid-dependent; bilateral adrenalectomy is reserved for severe disease.
- **Bilateral adrenalectomy for ACTH-dependent disease** is a last resort when pituitary surgery and medical therapy have failed or in life-threatening ectopic ACTH syndrome. It commits the patient to lifelong glucocorticoid and mineralocorticoid replacement and, in Cushing disease, carries the risk of **Nelson syndrome** (enlargement of the pituitary corticotroph adenoma with very high ACTH and hyperpigmentation).
- **Medical control of hypercortisolism** before surgery may be needed in severe cases: metyrapone, ketoconazole or osilodrostat, where available.
- **Perioperative care**: these patients have fragile skin, poor wound healing, high infection and thromboembolic risk, diabetes and hypertension. Give antibiotic prophylaxis, mechanical and pharmacological thromboprophylaxis, careful positioning and padding, and good glycaemic control.`,
        },
        {
          title: 'Glucocorticoid cover after adrenalectomy',
          content: `Regimens vary between centres; a commonly used approach for overt Cushing syndrome or after bilateral adrenalectomy is:

- **Hydrocortisone 100 mg intravenously** at induction of anaesthesia.
- Then **hydrocortisone 50 mg intravenously or intramuscularly every 6–8 hours** (or 100–200 mg per 24 hours by infusion) for the first day, reducing over the next 2–3 days as the patient recovers.
- Then **oral hydrocortisone**, typically 15–25 mg daily in two or three divided doses (for example 10 mg on waking, 5 mg at midday and 5 mg in the early evening). In patients recovering from Cushing syndrome, a somewhat higher dose for the first weeks is often needed to avoid steroid withdrawal symptoms.
- After **bilateral** adrenalectomy, add **fludrocortisone 50–100 micrograms orally daily** once the hydrocortisone dose falls below about 50 mg per day.
- After unilateral surgery, test recovery of the axis (morning cortisol or a short Synacthen test) every few months and taper hydrocortisone when the axis recovers; recovery can take from months to over a year.
- In mild autonomous cortisol secretion, many centres either give short postoperative cover or check a morning cortisol on the first postoperative day and give cover if it is low.

Every patient on replacement must receive **sick-day rules** (double the oral dose during febrile illness; injectable hydrocortisone 100 mg intramuscularly if vomiting), a steroid emergency card, and education of a family member. Most deaths from adrenal insufficiency occur at home, not in hospital.`,
        },
      ],
    },
    {
      title: 'Adrenocortical Carcinoma',
      content: `**Adrenocortical carcinoma (ACC)** is a rare and aggressive malignancy of the adrenal cortex. About half to two-thirds of tumours are functioning, most often secreting cortisol, frequently together with androgens; aldosterone secretion is rare. Rapid onset of Cushing syndrome with virilisation in a woman, or feminisation in a man, is highly suggestive. Non-functioning tumours present with abdominal or flank pain, a palpable mass, weight loss, fever, or as incidental findings. Hereditary associations include Li–Fraumeni syndrome (TP53, the commonest cause in children), Lynch syndrome, multiple endocrine neoplasia type 1 and Beckwith–Wiedemann syndrome.`,
      subsections: [
        {
          title: 'Diagnosis and staging',
          content: `Typical imaging features are a large mass (most are over 6 cm at diagnosis, though small carcinomas exist), unenhanced attenuation above 20 HU, heterogeneity with necrosis or haemorrhage, irregular margins, calcification, invasion of neighbouring organs and venous tumour thrombus in the renal vein or IVC. Staging requires contrast CT of chest, abdomen and pelvis; FDG-PET where available; and a full hormonal work-up including a dexamethasone suppression test, sex steroids and precursors, and metanephrines to exclude phaeochromocytoma.

| ENSAT stage | Definition |
|---|---|
| I | Tumour 5 cm or less, confined to the adrenal |
| II | Tumour more than 5 cm, confined to the adrenal |
| III | Tumour infiltrating surrounding tissue, or tumour thrombus in the vena cava or renal vein, or positive regional lymph nodes |
| IV | Distant metastases |

Survival falls steeply with stage. Five-year survival is good for stage I disease and poor for stage IV, and the most important prognostic factors are stage, completeness of resection (R status), the Ki-67 proliferation index and cortisol excess.

Histological diagnosis uses the **Weiss system**, nine features covering structure (clear cells under 25%, diffuse architecture, necrosis), cytology (nuclear atypia, mitotic rate over 5 per 50 high-power fields, atypical mitoses) and invasion (venous, sinusoidal, capsular). Three or more features indicate carcinoma. The Weiss system performs less well in two settings: **oncocytic** tumours, for which the Lin–Weiss–Bisceglia criteria are used, and **paediatric** tumours, which are assessed with the Wieneke criteria because many children with a high Weiss score do well. The 2022 WHO classification also recognises the reticulin algorithm and the Helsinki score (which combines necrosis, mitoses and Ki-67) as supporting tools. Ki-67 is now an essential part of the report, both for diagnosis and for deciding adjuvant therapy.`,
        },
        {
          title: 'Surgery for adrenocortical carcinoma',
          content: `Complete (R0) surgical resection is the only potentially curative treatment, and the quality of the first operation largely determines the outcome. The ESE–ENSAT guideline recommends that surgery be performed in centres with substantial adrenal experience.

- **Open adrenalectomy** is the standard for known or strongly suspected ACC, particularly tumours over about 6 cm or with any sign of invasion. Laparoscopic resection may be acceptable for small, localised tumours (around 6 cm or less without invasion) only in very experienced hands, and conversion should be early if dissection is difficult.
- Resect **en bloc** with the periadrenal fat, without breaching the tumour capsule, together with any adherent or invaded organ (kidney, spleen, pancreatic tail, liver segment, diaphragm) when needed to achieve clear margins.
- Perform **locoregional lymphadenectomy** of the periadrenal and renal hilar nodes as a minimum, because this improves staging and may reduce recurrence.
- **IVC tumour thrombus** is not a contraindication to surgery; it may need vascular control, cavotomy and occasionally cardiopulmonary bypass for thrombus extending above the hepatic veins.
- Tumour spillage or capsular rupture greatly increases local and peritoneal recurrence.
- Give **glucocorticoid cover** in every cortisol-secreting carcinoma, since the contralateral gland is suppressed.`,
        },
        {
          title: 'Adjuvant and advanced disease treatment',
          content: `- **Mitotane**, an adrenolytic drug, is recommended as adjuvant therapy for patients at high risk of recurrence (stage III, R1 or RX resection, or Ki-67 above 10%), usually for at least two years. In patients at low to intermediate risk the randomised ADIUVO trial did not show a clear benefit, so treatment there is individualised. The target plasma mitotane level is usually 14–20 mg/L; side effects include nausea, anorexia, fatigue, confusion, ataxia and hypercholesterolaemia. Mitotane causes adrenal insufficiency and accelerates cortisol metabolism, so patients need **glucocorticoid replacement at higher than usual doses**.
- **Radiotherapy** to the tumour bed may be considered after R1 or RX resection or for stage III disease.
- **Advanced disease**: mitotane alone for low tumour burden, or mitotane plus etoposide, doxorubicin and cisplatin (EDP), which was the more effective arm in the randomised FIRM-ACT trial. Resection of limited metastases or local recurrence can be worthwhile in selected patients with a long disease-free interval.
- **Follow-up** with imaging every 3 months for the first two years and then less often for at least ten years, plus hormonal markers in functioning tumours.
- Mitotane is often unobtainable in Nigeria and plasma levels cannot be monitored locally; this should be discussed openly with the patient and family, along with the option of referral.`,
        },
      ],
    },
    {
      title: 'Other Adrenal Masses',
      content: `Many adrenal masses are neither functioning tumours nor primary cancers. Recognising them on imaging saves patients from unnecessary operations.`,
      subsections: [
        {
          title: 'Myelolipoma, cysts and haemorrhage',
          content: `| Lesion | Key imaging feature | Management |
|---|---|---|
| Myelolipoma | Macroscopic fat (strongly negative HU, often below minus 30) mixed with soft tissue | No follow-up if asymptomatic; surgery if large and symptomatic or bleeding |
| Adrenal cyst or pseudocyst | Fluid density, thin wall, no enhancement of contents | Observe if simple and asymptomatic; resect if large, symptomatic or complex |
| Adrenal haemorrhage | High-density lesion that does not enhance and shrinks on follow-up | Treat the cause; assess for adrenal insufficiency if bilateral; image again to exclude an underlying tumour |
| Ganglioneuroma | Homogeneous, low attenuation, delayed enhancement | Resection usually advised, mainly to confirm diagnosis |
| Haemangioma | Peripheral nodular enhancement, phleboliths | Observe if typical |

**Adrenal haemorrhage** occurs in trauma (more often on the right), anticoagulation, sepsis (classically meningococcal, the Waterhouse–Friderichsen syndrome), antiphospholipid syndrome, pregnancy and the neonatal period. Bilateral haemorrhage causes acute adrenal insufficiency, which is fatal if missed.`,
        },
        {
          title: 'Metastases and lymphoma',
          content: `The adrenal is a common site of metastasis, especially from lung, breast, kidney, melanoma and gastrointestinal cancers. Metastases are often bilateral, above 20 HU unenhanced, and enlarge on follow-up. In a patient with known cancer, an adrenal mass is a metastasis until proved otherwise, but adenomas are still common and the distinction matters for staging.

Adrenalectomy for an **isolated adrenal metastasis** (oligometastatic disease) is reasonable in selected patients whose primary is controlled, who have a long disease-free interval, and whose tumour biology is favourable, such as some lung and renal cancers; stereotactic radiotherapy is an alternative. Phaeochromocytoma must be excluded before any operation or biopsy.

**Primary adrenal lymphoma** is rare, usually bilateral, and frequently causes adrenal insufficiency; diagnosis is by biopsy and treatment is chemotherapy, not surgery.`,
        },
        {
          title: 'Infections: tuberculosis and histoplasmosis',
          content: `**Adrenal tuberculosis** remains an important cause of primary adrenal insufficiency (Addison disease) in sub-Saharan Africa and should be in the differential diagnosis of bilateral adrenal enlargement in Nigerian patients. In active disease the glands are enlarged, often with caseous low-density centres and peripheral enhancement; in long-standing disease they become small and calcified. Clinical clues are hyperpigmentation of skin creases, buccal mucosa and scars, weight loss, postural hypotension, hyponatraemia and hyperkalaemia, with evidence of tuberculosis elsewhere (chest, spine, genitourinary tract). HIV infection increases the risk of adrenal infection, including by cytomegalovirus and fungi.

**Disseminated histoplasmosis** (classically Histoplasma capsulatum, which is reported from West Africa, particularly in people living with HIV) can cause bilateral adrenal masses that mimic metastases or lymphoma, with adrenal insufficiency in a proportion of patients. The African variety (H. duboisii) mainly affects skin, lymph nodes and bone, and adrenal involvement is much less typical.

These are medical diseases: management is anti-tuberculous or antifungal therapy plus glucocorticoid and mineralocorticoid replacement. Rifampicin induces hepatic enzymes and accelerates cortisol metabolism, so hydrocortisone doses usually need to be increased during treatment. Autoimmune Addison disease, by contrast, produces small, atrophic glands without calcification.`,
        },
      ],
    },
    {
      title: 'Adrenalectomy: Indications, Approaches and Steps',
      content: `Since the first laparoscopic adrenalectomy was reported by Gagner and colleagues in 1992, minimally invasive surgery has become the standard of care for most benign adrenal tumours. Compared with open surgery it offers less pain, shorter hospital stay, fewer wound complications and faster recovery, with equivalent endocrine outcomes. The 2022 American Association of Endocrine Surgeons guideline recommends a minimally invasive approach for most adrenal tumours, with open surgery reserved for tumours with features of carcinoma or invasion.

Whatever the approach, the principles are the same: adequate preparation, good exposure, handling of fat rather than gland, early identification and control of the adrenal vein (especially on the right, and traditionally in phaeochromocytoma), meticulous haemostasis, and removal of the specimen intact in a retrieval bag.`,
      subsections: [
        {
          title: 'Indications for adrenalectomy',
          content: `- Functioning tumours: phaeochromocytoma, aldosterone-producing adenoma or unilateral hyperplasia, cortisol-secreting adenoma (overt Cushing syndrome), selected mild autonomous cortisol secretion, androgen- or oestrogen-secreting tumours
- Suspected or proven adrenocortical carcinoma
- Indeterminate masses with suspicious imaging, especially over 4 cm, or masses showing significant growth
- Selected isolated adrenal metastases
- Large symptomatic benign lesions (myelolipoma, cyst) or those that have bled
- Bilateral adrenalectomy for refractory ACTH-dependent Cushing syndrome, bilateral phaeochromocytoma or bilateral macronodular hyperplasia`,
        },
        {
          title: 'Comparing the approaches',
          content: `| Approach | Best suited to | Advantages | Limitations |
|---|---|---|---|
| Lateral transperitoneal laparoscopic | Most benign tumours up to about 6–8 cm, phaeochromocytoma | Familiar anatomy, large working space, can inspect abdomen, easy conversion | Requires mobilisation of liver, spleen or colon; repositioning for bilateral cases; adhesions after previous surgery |
| Posterior retroperitoneoscopic (PRA) | Small to medium benign tumours, bilateral tumours, previous upper abdominal surgery | Direct access, no organ mobilisation, bilateral without repositioning, less pain | Small working space, unfamiliar anatomy, harder in large tumours and in obesity with short distance between ribs and iliac crest |
| Open anterior (subcostal, bilateral subcostal or midline) | Adrenocortical carcinoma, large tumours, invasion, IVC thrombus | Wide exposure, vascular control, en bloc resection | Larger wound, more pain, longer stay |
| Open thoracoabdominal | Very large right-sided tumours, high IVC thrombus | Exposure of suprahepatic IVC | Most morbid approach |
| Open posterior | Historic for small tumours | Direct | Largely replaced by PRA |

Conversion from laparoscopic to open surgery is not a failure; it should be done early for uncontrollable bleeding, failure to progress or unexpected invasion suggesting carcinoma.`,
        },
        {
          title: 'Cortical-sparing (partial) adrenalectomy',
          content: `In patients with hereditary bilateral phaeochromocytoma (MEN2, VHL), removal of both adrenals commits them to lifelong steroid replacement and the risk of adrenal crisis. **Cortical-sparing adrenalectomy** removes the tumour but preserves a rim of healthy cortex with its blood supply, avoiding steroid dependence in a majority of patients, at the cost of a small risk of recurrence in the remnant. It is usually done laparoscopically or retroperitoneoscopically by experienced surgeons. Preserving roughly a third of one gland is commonly cited as sufficient, but outcomes depend more on the vascularity of the remnant than on its exact size.

Partial adrenalectomy for aldosterone-producing adenoma is generally not recommended because of multinodularity, and it is not appropriate for carcinoma.`,
        },
        {
          title: 'Left laparoscopic transperitoneal adrenalectomy',
          content: `1. Position the patient in the right lateral decubitus position, with the table flexed to open the space between the costal margin and the iliac crest; pad pressure points and secure the patient.
2. Create pneumoperitoneum and place three or four ports about two fingerbreadths below and parallel to the left costal margin.
3. Mobilise the splenic flexure of the colon if necessary and divide the splenorenal (lienorenal) ligament from below upward to the diaphragm, allowing the spleen and tail of the pancreas to fall medially by gravity.
4. Develop the plane between the pancreatic tail and the kidney; identify the adrenal gland within the perirenal fat on the superomedial aspect of the upper pole.
5. Find the left renal vein and follow its superior border medially to the left adrenal vein; dissect it, apply clips and divide it, warning the anaesthetist first if the tumour is a phaeochromocytoma.
6. Divide the inferior phrenic vessels and the arterial branches along the medial and superior borders using an energy device, staying in the periadrenal fat.
7. Free the lateral and posterior attachments, protecting the upper pole renal vessels.
8. Place the specimen in a retrieval bag and remove it through an enlarged port site; check haemostasis at reduced insufflation pressure.

The main hazards on the left are injury to the pancreatic tail (mistaking it for the adrenal), the splenic vessels, the spleen and the renal vessels, especially an upper pole renal artery branch.`,
        },
        {
          title: 'Right laparoscopic transperitoneal adrenalectomy',
          content: `1. Position the patient in the left lateral decubitus position with the table flexed.
2. Place four ports below the right costal margin; one is used for a liver retractor.
3. Divide the right triangular ligament of the liver and retract the right lobe medially and upward to expose the bare area and the adrenal.
4. Incise the posterior peritoneum along the lateral border of the IVC, and gently develop the plane between the IVC and the medial edge of the adrenal.
5. Identify the **short right adrenal vein**, which enters the posterolateral IVC; dissect it carefully, clip it (two clips on the caval side) and divide it. Look out for accessory veins draining into the right inferior phrenic or hepatic veins.
6. Free the superior, lateral and inferior attachments with an energy device, staying away from the upper pole renal vessels.
7. Bag and retrieve the specimen; check the caval surface and the renal hilum for bleeding.

Bleeding from a torn right adrenal vein or IVC is the most feared complication. The immediate response is pressure with a gauze or instrument, calm communication with the anaesthetist, additional ports or conversion, and controlled suture repair; blind clipping of the cava causes greater injury.`,
        },
        {
          title: 'Posterior retroperitoneoscopic adrenalectomy',
          content: `Popularised by Walz and colleagues in Essen, the posterior retroperitoneoscopic approach takes the surgeon straight to the adrenal from behind.

1. Position the patient prone in a jack-knife posture with the hips and knees flexed, abdomen hanging free.
2. Make the first incision just below the tip of the twelfth rib, open the retroperitoneum with a finger and create the working space; place additional ports lateral and medial to the first.
3. Insufflate the retroperitoneum with carbon dioxide at a higher pressure than in the peritoneum (often 20–25 mmHg), which helps tamponade small vessels.
4. Identify the upper pole of the kidney, the crus of the diaphragm and the paraspinal muscles; mobilise the upper pole downward to expose the adrenal above it.
5. On the right, the IVC lies anteromedially and the short adrenal vein is found running into its posterior wall; on the left, the vein is found medially between the crus and the upper pole, running down toward the renal vein.
6. Divide the vessels and attachments, and remove the gland in a bag.

Bilateral PRA can be done without repositioning. Specific complications include injury to the subcostal nerve (flank numbness or bulge), pneumothorax, and hypercapnia from high insufflation pressure.`,
        },
      ],
    },
    {
      title: 'Complications of Adrenalectomy and Their Management',
      content: `Adrenalectomy in experienced hands has low mortality, but complications are both surgical and endocrine, and the endocrine ones are the more likely to be missed on a general surgical ward.

| Complication | Usual setting | Prevention and management |
|---|---|---|
| Haemorrhage (adrenal vein, IVC, renal vessels, spleen, liver) | Right side, large tumours, inexperience | Careful dissection, early vein control, pressure and repair, early conversion, blood available |
| Pancreatic tail injury, pancreatic fistula | Left side | Correct identification of planes, drain if suspected, check drain amylase |
| Splenic injury | Left side | Gentle retraction, haemostatic agents, splenectomy rarely needed |
| Pneumothorax | Posterior, thoracoabdominal and open flank approaches | Recognise diaphragmatic breach, chest radiograph, chest drain if needed |
| Haemodynamic instability | Phaeochromocytoma | Proper alpha-blockade, volume expansion, expert anaesthesia, vasopressors after vein ligation |
| Hypoglycaemia | Phaeochromocytoma, first hours | Regular glucose monitoring, dextrose-containing fluids |
| Adrenal insufficiency | Cortisol-secreting tumour, bilateral adrenalectomy, unrecognised mild autonomous cortisol secretion | Glucocorticoid cover, high index of suspicion |
| Hyperkalaemia | After aldosteronoma excision, renal impairment | Stop potassium and spironolactone, monitor potassium, fludrocortisone occasionally |
| Wound infection, venous thromboembolism, poor healing | Cushing syndrome | Antibiotic prophylaxis, thromboprophylaxis, glucose control |
| Subcostal nerve injury, flank bulge | Posterior retroperitoneoscopic approach | Careful port placement |
| Nelson syndrome | Bilateral adrenalectomy for Cushing disease | Pituitary imaging and ACTH surveillance |
| Recurrence, peritoneal seeding | Carcinoma or phaeochromocytoma with capsular rupture | Intact removal, open approach for suspected carcinoma |`,
      subsections: [
        {
          title: 'Recognising postoperative adrenal crisis',
          content: `**Acute adrenal insufficiency** after adrenalectomy presents with nausea, vomiting, abdominal pain, fever, lethargy, confusion, hypotension unresponsive to fluids, hyponatraemia, hyperkalaemia and hypoglycaemia. It is easily mistaken for postoperative ileus, sepsis or hypovolaemia from bleeding.

Management must not wait for laboratory confirmation:

1. Take blood for cortisol (and ACTH if possible) without delaying treatment.
2. Give **hydrocortisone 100 mg intravenously or intramuscularly** immediately.
3. Infuse 0.9% sodium chloride rapidly, about 1 L in the first hour, then guided by haemodynamics, with dextrose if hypoglycaemic.
4. Continue **hydrocortisone 200 mg per 24 hours** (as a continuous infusion or 50 mg every 6 hours) until the patient is stable, then taper to oral maintenance.
5. Look for and treat the precipitant, such as infection or bleeding.

Mineralocorticoid is not needed acutely when hydrocortisone is given at these doses, because high-dose hydrocortisone has sufficient mineralocorticoid activity.`,
        },
        {
          title: 'Postoperative monitoring checklist',
          content: `- **All patients**: vital signs, wound and drain, haemoglobin, electrolytes, analgesia, early mobilisation, thromboprophylaxis.
- **Phaeochromocytoma**: high-dependency care for 24 hours, arterial blood pressure, capillary glucose regularly, fluid balance, cautious reintroduction of antihypertensives only if needed, metanephrines at 2–8 weeks.
- **Primary aldosteronism**: stop potassium supplements and mineralocorticoid antagonists, potassium on day one and in the following weeks, review antihypertensive needs.
- **Cushing syndrome or cortisol co-secretion**: hydrocortisone cover and taper, steroid card, sick-day rules, endocrine follow-up for axis recovery, ongoing management of diabetes, hypertension and bone health.
- **Carcinoma**: histology with Weiss score, margins and Ki-67; multidisciplinary review; plan for adjuvant mitotane where indicated and imaging surveillance.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Pregnancy and the Elderly',
      content: `Adrenal tumours in children, pregnant women and older adults differ in their causes, in which tests and imaging are safe, and in the timing and risks of surgery.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Neuroblastoma** is the commonest extracranial solid tumour of childhood and the commonest adrenal tumour in young children, usually under 5 years. It presents as an abdominal mass that often crosses the midline, with weight loss, fever, bone pain, periorbital bruising ("raccoon eyes") from orbital metastases, opsoclonus–myoclonus or, in infants, skin nodules. Urinary VMA and homovanillic acid (HVA) are raised in most, MIBG scanning shows uptake, and management is risk-stratified (International Neuroblastoma Risk Group) and multidisciplinary. It is distinguished from Wilms tumour, which arises in the kidney, usually does not cross the midline and is less often calcified.
- **Adrenocortical tumours in children** often present with virilisation (precocious pubarche, clitoromegaly, accelerated growth) or Cushing syndrome; many are associated with germline TP53 mutations, so genetic counselling is needed.
- **Phaeochromocytoma in children** is more often bilateral, extra-adrenal, multifocal and hereditary than in adults; children frequently present with sustained hypertension, sweating and visual disturbance. All children with PPGL should have genetic testing.
- **Congenital adrenal hyperplasia** causes enlarged adrenals and must not be mistaken for a tumour; it is a medical condition.`,
        },
        {
          title: 'Pregnancy',
          content: `- **Phaeochromocytoma in pregnancy** is rare but carries high maternal and fetal mortality when unrecognised, because it is mistaken for pre-eclampsia. Clues are paroxysmal symptoms, hypertension before 20 weeks, very labile blood pressure, postural hypotension and absence of proteinuria. Diagnose with plasma or urinary metanephrines and localise with **MRI without gadolinium**; avoid CT and radionuclide imaging. Start alpha-blockade (phenoxybenzamine or doxazosin) as outside pregnancy. Laparoscopic adrenalectomy is generally best performed in the second trimester, before about 24 weeks. Diagnosed later, the patient is usually kept on alpha-blockade until fetal maturity, with caesarean delivery and adrenalectomy either at the same operation or later. Labour and vaginal delivery can provoke a crisis.
- **Primary aldosteronism in pregnancy**: spironolactone is avoided because of its anti-androgenic effects on a male fetus; blood pressure is managed with standard pregnancy-safe drugs, with surgery rarely needed during pregnancy.
- **Cushing syndrome in pregnancy** is rare and difficult to diagnose because cortisol physiology changes in pregnancy; adrenal causes are relatively more frequent than in non-pregnant patients, and surgery in the second trimester has been reported to improve outcomes.`,
        },
        {
          title: 'The elderly',
          content: `- Incidentalomas are much more common, and most are benign non-functioning adenomas. The decision to investigate and operate should take into account comorbidity, life expectancy and the patient's wishes.
- Mild autonomous cortisol secretion is commonest in this group and may contribute to hypertension, diabetes, osteoporosis and fractures. Treat the comorbidities; surgery is offered selectively.
- Metastases are more common in elderly patients with known cancer.
- Older patients tolerate catecholamine surges, rapid fluid shifts and adrenal crisis less well, so careful perioperative monitoring is even more important. Minimally invasive surgery is well tolerated and age alone is not a contraindication.`,
        },
      ],
    },
    {
      title: 'Adrenal Surgery in Resource-Limited Settings',
      content: `In many Nigerian hospitals, some tests and drugs recommended in international guidelines are unavailable or expensive, laparoscopic equipment may be limited, and adrenal cases are too few for any one surgeon to gain large experience. Safe practice in this setting depends on sticking to principles, adapting the tools, and knowing when to refer.`,
      subsections: [
        {
          title: 'Adapting the work-up',
          content: `- **Never operate on an adrenal mass without excluding phaeochromocytoma.** If plasma metanephrines cannot be measured locally, send a correctly collected 24-hour urine for fractionated metanephrines to a reference laboratory (acidified container where required, refrigerated or transported according to the laboratory's instructions), and record interfering drugs. Urinary VMA alone is not sufficient to exclude the diagnosis.
- **When biochemistry is impossible and the clinical picture is suggestive**, the safer course is to treat the patient as having a phaeochromocytoma, with full alpha-blockade and volume expansion, rather than to operate unprepared.
- Use **unenhanced CT attenuation** routinely; it costs nothing extra, needs only an unenhanced phase before contrast, and resolves most incidentalomas. Ask the radiologist specifically for the HU value.
- The **1 mg overnight dexamethasone suppression test** is cheap and widely available, and should be done for every incidentaloma.
- For primary aldosteronism, where renin assays or AVS are unavailable, treat medically with spironolactone, or offer surgery only to young patients with clear-cut biochemistry and a typical unilateral adenoma, explaining the uncertainty.
- Use multidisciplinary discussion, including remote discussion with regional or international adrenal centres, for indeterminate masses and suspected carcinoma.`,
        },
        {
          title: 'Adapting the preparation and operation',
          content: `- When **phenoxybenzamine** is unavailable, **doxazosin** or **prazosin** with a calcium channel blocker is an effective alternative; the evidence does not show one alpha-blocker to be clearly superior.
- Plan for at least 7–14 days of preparation, and use the outpatient period efficiently with home blood pressure monitoring where possible.
- Ensure an **arterial line**, central venous access, short-acting vasodilators (sodium nitroprusside, glyceryl trinitrate, magnesium sulphate or phentolamine), noradrenaline, blood products and a high-dependency bed are available **before** starting. If they are not, defer or refer the case.
- Open adrenalectomy remains a perfectly acceptable operation where laparoscopic expertise is not available; a well-performed open operation is safer than a struggling laparoscopic one.
- Adrenocortical carcinoma, bilateral and hereditary disease, IVC thrombus and metastatic phaeochromocytoma are reasonable reasons to refer to a centre with greater volume or to collaborate with an experienced team.
- Ensure supply of **hydrocortisone** tablets and injection before discharge, teach sick-day rules, and give the patient written instructions and a steroid card.
- Create a local registry of adrenal cases so that outcomes can be audited and local data built over time.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Every adrenal mass needs two questions answered before surgery: is it functioning, and is it malignant?',
    'Never operate on, or biopsy, an adrenal mass until phaeochromocytoma has been excluded biochemically.',
    'An unenhanced CT attenuation of 10 HU or less in a homogeneous lesion indicates a benign lipid-rich adenoma; ask the radiologist for the HU value.',
    'All incidentalomas need a 1 mg overnight dexamethasone suppression test; hypertensive or hypokalaemic patients also need an aldosterone-to-renin ratio.',
    'Plasma free or urinary fractionated metanephrines are the diagnostic tests for phaeochromocytoma; biochemistry precedes imaging.',
    'The rule of tens is outdated: a third or more of phaeochromocytomas and paragangliomas are hereditary, so all patients should be offered genetic testing.',
    'Alpha-blockade for 7–14 days with volume expansion comes first; beta-blockers are added only after alpha-blockade is established.',
    'After adrenal vein ligation in phaeochromocytoma, expect hypotension and hypoglycaemia; treat with fluids, vasopressors and dextrose.',
    'Primary aldosteronism is common in hypertension and most patients are normokalaemic; adrenal venous sampling distinguishes unilateral from bilateral disease.',
    'Removal of a cortisol-secreting tumour leaves a suppressed contralateral gland: glucocorticoid cover and sick-day education are mandatory.',
    'Suspected adrenocortical carcinoma needs open en bloc resection without capsular breach in an experienced centre; R0 resection is the main determinant of outcome.',
    'Minimally invasive adrenalectomy (transperitoneal or posterior retroperitoneoscopic) is the standard for most benign tumours.',
    'On the right, the short adrenal vein drains straight into the IVC and is the source of the most dangerous bleeding.',
    'Bilateral adrenal enlargement with calcification and hyperpigmentation in a Nigerian patient suggests tuberculous adrenalitis, a medical disease.',
  ],

  examTips: [
    'When asked about an adrenal incidentaloma, structure your answer around function and malignancy, and quote unenhanced HU, size and the three functional tests.',
    'Quote the rule of tens if asked, then explain why it is outdated; examiners reward awareness of genetic testing for all PPGL patients.',
    'In any phaeochromocytoma viva, say "alpha before beta" and state target blood pressure, heart rate and duration of preparation.',
    'For Cushing syndrome, state that you measure ACTH before imaging the adrenals; this is a frequent discriminating question.',
    'For primary aldosteronism, list screening indications, the need to correct potassium before testing, confirmation, CT and AVS, in that order.',
    'In the long case, always mention postoperative glucocorticoid cover, glucose monitoring and electrolyte checks, which show you think beyond the operation.',
    'Be able to draw the venous drainage of both adrenals and describe how each vein is found at operation.',
    'Know the ENSAT staging of adrenocortical carcinoma and the Weiss criteria threshold of three features.',
  ],

  clinicalPearls: [
    'Pallor during an attack suggests phaeochromocytoma; flushing suggests carcinoid or menopause.',
    'A raised metanephrine (adrenaline metabolite) points to an adrenal tumour, because only the cortisol-rich adrenal medulla converts noradrenaline to adrenaline.',
    'A postural drop, nasal stuffiness and a falling haematocrit during preparation show that alpha-blockade and volume expansion are working.',
    'Warn the anaesthetist before you clip the adrenal vein of a phaeochromocytoma; the blood pressure may fall within minutes.',
    'A drowsy, sweaty patient a few hours after phaeochromocytoma excision is hypoglycaemic until the glucose meter says otherwise.',
    'Unexplained vomiting, hypotension and hyponatraemia after removal of a cortisol-secreting adenoma is adrenal crisis; give hydrocortisone first and investigate later.',
    'An adrenal incidentaloma over 35 years of age in a patient with primary aldosteronism may be a non-functioning bystander; lateralise before you resect.',
    'Handle the fat, not the gland: the adrenal tears and bleeds easily, and a ruptured capsule in carcinoma is often a death sentence.',
    'Check what drugs and steroid-containing products a Cushingoid patient is taking before ordering expensive tests.',
  ],

  commonMistakes: [
    'Operating on, or biopsying, an adrenal mass without first excluding phaeochromocytoma.',
    'Starting a beta-blocker before alpha-blockade in a patient with a suspected phaeochromocytoma.',
    'Assuming that a normal serum potassium excludes primary aldosteronism.',
    'Measuring the aldosterone-to-renin ratio without correcting hypokalaemia or accounting for interfering drugs such as spironolactone.',
    'Imaging the adrenals before measuring ACTH in Cushing syndrome, then removing an incidental nodule in a patient with Cushing disease.',
    'Forgetting glucocorticoid cover after removing a cortisol-secreting tumour, or discharging the patient without sick-day rules and a steroid supply.',
    'Attempting laparoscopic resection of a large, invasive suspected adrenocortical carcinoma and rupturing the capsule.',
    'Mistaking the pancreatic tail for the left adrenal, or avulsing the short right adrenal vein by excessive traction.',
    'Following every small lipid-rich adenoma with repeated CT scans, which adds cost and radiation without benefit.',
  ],

  references: [
    'Fassnacht M, Tsagarakis S, Terzolo M, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1–G42.',
    'Lenders JWM, Duh QY, Eisenhofer G, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(6):1915–1942.',
    'Funder JW, Carey RM, Mantero F, et al. The management of primary aldosteronism: case detection, diagnosis, and treatment: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101(5):1889–1916.',
    'Nieman LK, Biller BMK, Findling JW, et al. The diagnosis of Cushing\'s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2008;93(5):1526–1540.',
    'Nieman LK, Biller BMK, Findling JW, et al. Treatment of Cushing\'s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2015;100(8):2807–2831.',
    'Fassnacht M, Dekkers OM, Else T, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenocortical carcinoma in adults, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2018;179(4):G1–G46.',
    'Yip L, Duh QY, Wachtel H, et al. American Association of Endocrine Surgeons guidelines for adrenalectomy: executive summary. JAMA Surg. 2022;157(10):870–877.',
    'Gagner M, Lacroix A, Bolté E. Laparoscopic adrenalectomy in Cushing\'s syndrome and pheochromocytoma. N Engl J Med. 1992;327(14):1033.',
    'Walz MK, Alesina PF, Wenger FA, et al. Posterior retroperitoneoscopic adrenalectomy: results of 560 procedures in 520 patients. Surgery. 2006;140(6):943–950.',
    'Williams TA, Lenders JWM, Mulatero P, et al. Outcomes after adrenalectomy for unilateral primary aldosteronism: an international consensus on outcome measures and analysis of remission rates in an international cohort (PASO). Lancet Diabetes Endocrinol. 2017;5(9):689–699.',
    'Fassnacht M, Terzolo M, Allolio B, et al. Combination chemotherapy in advanced adrenocortical carcinoma (FIRM-ACT). N Engl J Med. 2012;366(23):2189–2197.',
    'Buitenwerf E, Osinga TE, Timmers HJLM, et al. Efficacy of alpha-blockers on hemodynamic control during pheochromocytoma resection: a randomized controlled trial (PRESCRIPT). J Clin Endocrinol Metab. 2020;105(7):2381–2391.',
    'O\'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love\'s Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapter on the adrenal glands.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery. 21st edition. Philadelphia: Elsevier; 2022. Chapter on the adrenal glands.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old normotensive woman has a CT scan for suspected ureteric colic. It shows a 3.2 cm homogeneous, smooth right adrenal mass with an unenhanced attenuation of 6 HU. She has no Cushingoid features and her potassium is normal. Which investigation is most appropriate next?`,
      options: [
        `Laparoscopic right adrenalectomy`,
        `1 mg overnight dexamethasone suppression test`,
        `CT-guided percutaneous biopsy of the mass`,
        `Repeat CT scan in three months`,
        `Adrenal venous sampling`,
      ],
      correctAnswer: 1,
      explanation: `Every incidentaloma needs testing for autonomous cortisol secretion with a 1 mg overnight dexamethasone suppression test, even when there are no clinical signs, because mild autonomous cortisol secretion is common and silent. The imaging (homogeneous, under 4 cm, 6 HU) shows a lipid-rich adenoma, so surgery, biopsy and short-interval repeat imaging are not indicated. Adrenal venous sampling is used to lateralise confirmed primary aldosteronism and has no role in a normotensive, normokalaemic patient. Metanephrines may be omitted for such a lesion under the 2023 guideline, though many centres still measure them.`,
    },
    {
      id: 'q2',
      question: `A 38-year-old man has plasma normetanephrine eight times the upper reference limit and a 4 cm left adrenal mass. His blood pressure is 190/110 mmHg and his pulse is 118 beats per minute. Surgery is planned in two weeks. What is the most appropriate initial drug management?`,
      options: [
        `Propranolol to control the tachycardia, then add phenoxybenzamine after 3 days`,
        `Oral labetalol as sole preparation, titrated to blood pressure`,
        `Furosemide with fluid restriction to reduce cardiac preload`,
        `Doxazosin titrated over 7–14 days with liberal salt and fluid, adding a beta-blocker later`,
        `No preparation, since laparoscopic surgery causes little catecholamine release`,
      ],
      correctAnswer: 3,
      explanation: `Alpha-blockade comes first, titrated over 7–14 days with liberal salt and fluid to re-expand the contracted plasma volume; a beta-blocker is added later to control reflex tachycardia. Giving propranolol first leaves alpha-mediated vasoconstriction unopposed and can precipitate a hypertensive crisis and heart failure. Labetalol is predominantly a beta-blocker and is not adequate sole preparation. Diuretics and fluid restriction worsen the volume contraction and postoperative hypotension. Laparoscopic manipulation still releases large amounts of catecholamine, so preparation is needed.`,
    },
    {
      id: 'q3',
      question: `Four hours after an uneventful laparoscopic left adrenalectomy for phaeochromocytoma, a 52-year-old woman in the high-dependency unit becomes drowsy and sweaty. Her blood pressure is 105/65 mmHg and capillary glucose is 2.1 mmol/L. What is the most likely mechanism?`,
      options: [
        `Rebound hyperinsulinaemia after withdrawal of catecholamine excess`,
        `Acute adrenal insufficiency from the contralateral gland`,
        `Residual catecholamine secretion from a second tumour`,
        `An unrecognised insulinoma as part of a hereditary syndrome`,
        `Opioid toxicity from patient-controlled analgesia`,
      ],
      correctAnswer: 0,
      explanation: `Catecholamines suppress insulin secretion and stimulate glycogenolysis. When the tumour's venous outflow is ligated, catecholamine levels fall abruptly and insulin secretion rebounds, causing hypoglycaemia within the first hours. Adrenal insufficiency is unusual after unilateral phaeochromocytoma excision because the opposite gland functions normally. A second tumour would cause hypertension and hyperglycaemia, not hypoglycaemia. Insulinoma is a feature of MEN1 rather than phaeochromocytoma syndromes. Opioid toxicity causes drowsiness but not a glucose of 2.1 mmol/L.`,
    },
    {
      id: 'q4',
      question: `A 42-year-old woman has blood pressure of 162/104 mmHg despite amlodipine, lisinopril and hydrochlorothiazide at full doses. Her serum potassium is 3.1 mmol/L. Which is the most appropriate initial test for the likely underlying cause?`,
      options: [
        `24-hour urinary aldosterone excretion`,
        `Intravenous saline infusion test`,
        `Contrast-enhanced CT of the adrenal glands`,
        `Adrenal venous sampling`,
        `Plasma aldosterone-to-renin ratio after correcting the potassium`,
      ],
      correctAnswer: 4,
      explanation: `Resistant hypertension with hypokalaemia is a classic indication to screen for primary aldosteronism, and the screening test is the aldosterone-to-renin ratio, after correcting hypokalaemia (which suppresses aldosterone and causes false negatives). The saline infusion test is a confirmatory test performed after a positive screen. CT is used for subtyping and to exclude carcinoma after the biochemical diagnosis, and adrenal venous sampling lateralises only confirmed disease in candidates for surgery. Urinary aldosterone is not the standard screening test.`,
    },
    {
      id: 'q5',
      question: `A 55-year-old man has confirmed primary aldosteronism with a positive saline infusion test. CT shows a 1.2 cm left adrenal nodule and a normal right adrenal. He is fit and would prefer surgery to lifelong tablets. What is the most appropriate next step?`,
      options: [
        `Proceed to left laparoscopic adrenalectomy`,
        `Start lifelong spironolactone and do not consider surgery`,
        `Adrenal venous sampling`,
        `Chemical-shift MRI of the adrenals`,
        `Repeat CT in 6 months to assess growth`,
      ],
      correctAnswer: 2,
      explanation: `CT cannot distinguish an aldosterone-producing adenoma from a non-functioning incidental nodule in a patient with bilateral hyperplasia, and incidental nodules are common after the age of 35. Adrenal venous sampling lateralises the source and should precede surgery in a patient who wants an operation. Operating on CT findings alone risks removing the wrong gland or operating for bilateral disease. Medical therapy is appropriate only if he declines surgery or has bilateral disease. MRI and repeat CT add no information on lateralisation.`,
    },
    {
      id: 'q6',
      question: `A 38-year-old woman presents with six months of facial hair growth, deepening voice, weight gain and new diabetes. CT shows an 11 cm heterogeneous left adrenal mass with necrosis and unenhanced attenuation of 38 HU. There are no distant metastases and the renal vein is patent. Metanephrines are normal. What is the most appropriate management?`,
      options: [
        `Open en bloc left adrenalectomy with regional lymphadenectomy in an experienced centre`,
        `Laparoscopic transperitoneal left adrenalectomy`,
        `CT-guided biopsy to confirm carcinoma before planning treatment`,
        `Neoadjuvant mitotane for 6 months then reassess`,
        `External beam radiotherapy to the adrenal bed`,
      ],
      correctAnswer: 0,
      explanation: `Rapidly developing virilisation with cortisol excess and a large, heterogeneous, high-attenuation mass is adrenocortical carcinoma until proved otherwise. Complete R0 en bloc resection with lymphadenectomy, by an experienced team, is the only potentially curative treatment, and open surgery is preferred for a large tumour to avoid capsular rupture. Laparoscopic resection of an 11 cm suspected carcinoma risks spillage. Biopsy is contraindicated because it seeds the tract and rarely changes management. Mitotane and radiotherapy are adjuvant or palliative, not primary, treatments.`,
    },
    {
      id: 'q7',
      question: `A 66-year-old man with recently diagnosed non-small cell lung cancer has a 3 cm left adrenal mass with an unenhanced attenuation of 30 HU. The oncologist wants a tissue diagnosis because an isolated adrenal metastasis would change treatment. What must be done before percutaneous biopsy?`,
      options: [
        `Chemical-shift MRI of the adrenals`,
        `1 mg overnight dexamethasone suppression test`,
        `Plasma free metanephrines to exclude phaeochromocytoma`,
        `Serum dehydroepiandrosterone sulphate`,
        `Serum potassium and plasma renin activity`,
      ],
      correctAnswer: 2,
      explanation: `Biopsy may be justified here because the result would change cancer treatment, but phaeochromocytoma must always be excluded first: needling an unsuspected phaeochromocytoma can cause a fatal hypertensive crisis or haemorrhage. A high-attenuation lesion is compatible with phaeochromocytoma. MRI could help characterise the lesion but does not remove this risk. Cortisol testing and sex steroids are part of a full work-up but do not make biopsy safe. Renin and potassium are needed only if he is hypertensive or hypokalaemic.`,
    },
    {
      id: 'q8',
      question: `A 34-year-old woman has facial plethora, proximal myopathy, wide purple abdominal striae and easy bruising. She takes no steroid medicines or products. Her late-night salivary cortisol is raised on two occasions and serum cortisol after 1 mg overnight dexamethasone is 320 nmol/L. What is the most appropriate next investigation?`,
      options: [
        `High-dose dexamethasone suppression test`,
        `CT of the adrenal glands`,
        `MRI of the pituitary gland`,
        `Inferior petrosal sinus sampling`,
        `Plasma ACTH concentration`,
      ],
      correctAnswer: 4,
      explanation: `Hypercortisolism is confirmed by two abnormal first-line tests, and the next step is plasma ACTH, which separates ACTH-independent (adrenal) from ACTH-dependent (pituitary or ectopic) disease. Imaging the adrenals or pituitary first risks being misled by incidental nodules, which are common in both glands. The high-dose dexamethasone test and inferior petrosal sinus sampling are used later, to distinguish pituitary from ectopic ACTH secretion once ACTH dependence has been established.`,
    },
    {
      id: 'q9',
      question: `On the second day after laparoscopic left adrenalectomy for a 3.5 cm cortisol-secreting adenoma causing overt Cushing syndrome, a 47-year-old woman is nauseated, vomiting and confused. Blood pressure is 85/50 mmHg despite 2 L of crystalloid, sodium is 128 mmol/L and potassium is 5.4 mmol/L. Her drug chart shows that no steroid was prescribed. What is the most likely diagnosis?`,
      options: [
        `Intra-abdominal haemorrhage from the adrenal bed`,
        `Acute adrenal insufficiency due to suppression of the contralateral gland`,
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Pancreatic tail injury with acute pancreatitis`,
        `Pulmonary embolism`,
      ],
      correctAnswer: 1,
      explanation: `A cortisol-secreting adenoma suppresses ACTH, so the contralateral gland is atrophic. Removing the tumour without glucocorticoid cover leads to adrenal crisis: vomiting, confusion, fluid-resistant hypotension, hyponatraemia and hyperkalaemia. She needs hydrocortisone 100 mg intravenously immediately and saline. Haemorrhage causes hypotension but not hyperkalaemia and hyponatraemia together. SIADH causes hyponatraemia with normal blood pressure. Pancreatitis and pulmonary embolism are possible after surgery but do not explain this electrolyte pattern in a patient denied steroid cover.`,
    },
    {
      id: 'q10',
      question: `A 19-year-old man has bilateral adrenal phaeochromocytomas with a predominantly adrenergic biochemical profile. His father died of thyroid cancer at 40 years of age and his serum calcitonin is raised. Mutation of which gene is most likely?`,
      options: [
        `VHL`,
        `NF1`,
        `SDHB`,
        `RET`,
        `MEN1`,
      ],
      correctAnswer: 3,
      explanation: `Bilateral adrenergic phaeochromocytomas with a family history of thyroid cancer and raised calcitonin (medullary thyroid carcinoma) indicate multiple endocrine neoplasia type 2, caused by activating RET mutations. VHL tumours are also often bilateral but are noradrenergic and are associated with haemangioblastomas and renal cancer, not medullary thyroid cancer. NF1 has skin features. SDHB mutations cause mainly extra-adrenal paragangliomas with high metastatic risk. MEN1 causes parathyroid, pituitary and pancreatic tumours, not phaeochromocytoma as a typical feature.`,
    },
    {
      id: 'q11',
      question: `A 28-year-old man has a noradrenaline- and dopamine-secreting retroperitoneal paraganglioma near the left renal hilum. Genetic testing is arranged. A germline mutation in which gene would carry the highest risk of metastatic disease?`,
      options: [
        `RET`,
        `VHL`,
        `SDHB`,
        `NF1`,
        `TMEM127`,
      ],
      correctAnswer: 2,
      explanation: `SDHB mutations are associated with extra-adrenal sympathetic paragangliomas, a noradrenergic or dopaminergic biochemical profile, and the highest risk of metastatic disease of all hereditary PPGL syndromes, which is why SDHB carriers need closer surveillance and FDG or DOTATATE PET staging. RET (MEN2) and NF1 tumours are usually adrenal, adrenergic and rarely metastatic. VHL tumours are noradrenergic and mostly adrenal with low metastatic risk. TMEM127 tumours are usually adrenal and rarely metastatic.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old woman with a known RET mutation has a 2 cm thyroid nodule with raised calcitonin and a 3 cm right adrenal mass with raised plasma metanephrine. What is the correct sequence of treatment?`,
      options: [
        `Alpha-blockade and right adrenalectomy first, then total thyroidectomy`,
        `Total thyroidectomy with central neck dissection first, then right adrenalectomy`,
        `Simultaneous thyroidectomy and adrenalectomy without alpha-blockade`,
        `Total thyroidectomy, then observe the adrenal mass with annual metanephrines`,
        `Prophylactic bilateral total adrenalectomy, then thyroidectomy`,
      ],
      correctAnswer: 0,
      explanation: `In MEN2, a phaeochromocytoma must be treated before any other operation, because anaesthesia for thyroidectomy in an unprepared patient can provoke a fatal hypertensive crisis. After alpha-blockade, the adrenal tumour is removed first and thyroidectomy follows. Doing the thyroid first or simultaneously without preparation is dangerous. Observing a functioning phaeochromocytoma is not acceptable. Prophylactic removal of a normal contralateral gland commits her to lifelong steroid dependence; cortical-sparing or unilateral surgery is preferred.`,
    },
    {
      id: 'q13',
      question: `Which of the following patients is most suitable for a posterior retroperitoneoscopic adrenalectomy?`,
      options: [
        `A 50-year-old woman with a 12 cm heterogeneous right adrenal mass suspected to be carcinoma`,
        `A 45-year-old man with a 7 cm phaeochromocytoma invading the IVC`,
        `A 60-year-old woman with an 8 cm left adrenal mass and a short distance between ribs and iliac crest due to obesity`,
        `A 40-year-old man with adrenocortical carcinoma and renal vein tumour thrombus`,
        `A 48-year-old woman with a 2.5 cm right aldosterone-producing adenoma confirmed on venous sampling and several previous laparotomies`,
      ],
      correctAnswer: 4,
      explanation: `The posterior retroperitoneoscopic approach is ideal for small to medium benign tumours, particularly after previous upper abdominal surgery, because it avoids intraperitoneal adhesions and organ mobilisation. A 2.5 cm aldosteronoma is a perfect indication. Large tumours, suspected carcinoma, vascular invasion and tumour thrombus need open surgery for wide exposure, vascular control and en bloc resection. Obesity with a short rib to iliac crest distance and a large tumour makes the small retroperitoneal working space very difficult.`,
    },
    {
      id: 'q14',
      question: `During laparoscopic right adrenalectomy, there is sudden brisk venous bleeding from the medial side of the gland as it is retracted laterally. Which vessel has most likely been injured?`,
      options: [
        `The right renal artery`,
        `The short right adrenal vein at its junction with the IVC`,
        `The right inferior phrenic artery`,
        `The right gonadal vein`,
        `The right renal vein`,
      ],
      correctAnswer: 1,
      explanation: `The right adrenal vein is short and wide and drains directly into the posterolateral IVC, so lateral traction on the gland can avulse it, tearing the cava. This is the most feared bleed in adrenal surgery and is controlled with pressure, communication with the anaesthetist, additional ports or conversion and suture repair. The renal artery is arterial and lies lower. The inferior phrenic artery causes arterial bleeding superiorly. The gonadal vein is far from the field, and the right renal vein lies below the gland.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old woman has an incidental 1.8 cm left adrenal mass that is homogeneous with an unenhanced attenuation of 4 HU. Her blood pressure and potassium are normal and serum cortisol after 1 mg overnight dexamethasone is 35 nmol/L. What is the most appropriate plan?`,
      options: [
        `Laparoscopic left adrenalectomy`,
        `CT of the adrenals every year for 5 years`,
        `Repeat dexamethasone suppression test every year for 5 years`,
        `No further imaging or functional follow-up for this lesion`,
        `CT-guided biopsy to exclude metastasis`,
      ],
      correctAnswer: 3,
      explanation: `A homogeneous lesion under 4 cm with attenuation of 10 HU or less is a benign lipid-rich adenoma, and a post-dexamethasone cortisol of 50 nmol/L or less excludes autonomous cortisol secretion. The 2023 European guideline advises no further imaging or functional follow-up for such a lesion. Repeated CT scans add radiation and cost without benefit, and annual hormone testing is unnecessary. Surgery and biopsy are not indicated for a benign, non-functioning adenoma.`,
    },
    {
      id: 'q16',
      question: `A 64-year-old man has a 2.8 cm lipid-rich left adrenal adenoma. His cortisol after 1 mg overnight dexamethasone is 95 nmol/L on two occasions and plasma ACTH is low. He has no specific Cushingoid signs but has poorly controlled type 2 diabetes, hypertension and a recent vertebral fracture. What is the most appropriate approach?`,
      options: [
        `Reassure him that the adenoma is benign and discharge him`,
        `Treat his comorbidities and discuss adrenalectomy individually, since they may be worsened by cortisol excess`,
        `Bilateral adrenalectomy`,
        `Lifelong ketoconazole`,
        `CT-guided biopsy of the adenoma`,
      ],
      correctAnswer: 1,
      explanation: `A post-dexamethasone cortisol above 50 nmol/L with a low ACTH and no specific Cushingoid signs indicates mild autonomous cortisol secretion. Guidelines recommend screening for and treating associated comorbidities and considering adrenalectomy on an individual basis when those comorbidities are present and worsening, as here. Simple reassurance ignores the cardiometabolic and bone consequences. Bilateral adrenalectomy is never indicated for unilateral disease. Long-term ketoconazole is hepatotoxic and not standard for this condition. Biopsy has no role in a lipid-rich adenoma.`,
    },
    {
      id: 'q17',
      question: `A 48-year-old man with bilateral adrenal hyperplasia causing primary aldosteronism has good blood pressure and potassium control on spironolactone 100 mg daily, but has developed painful bilateral gynaecomastia. What is the most appropriate change in management?`,
      options: [
        `Bilateral adrenalectomy`,
        `Unilateral adrenalectomy of the larger gland`,
        `Stop spironolactone and use an ACE inhibitor alone`,
        `Start dexamethasone 0.5 mg at night`,
        `Switch to eplerenone`,
      ],
      correctAnswer: 4,
      explanation: `Gynaecomastia is a dose-related anti-androgenic effect of spironolactone. Eplerenone is a more selective mineralocorticoid receptor antagonist that avoids this effect, although it is shorter-acting and more expensive; amiloride is another option. Bilateral hyperplasia is treated medically, and bilateral adrenalectomy would cause lifelong adrenal insufficiency without curing hypertension. Unilateral surgery is not standard for bilateral disease. An ACE inhibitor alone does not block the mineralocorticoid receptor, and dexamethasone is only for glucocorticoid-remediable aldosteronism.`,
    },
    {
      id: 'q18',
      question: `Three days after left adrenalectomy for an aldosterone-producing adenoma, a 58-year-old man with an estimated glomerular filtration rate of 45 mL/min has a serum potassium of 6.1 mmol/L. He stopped his potassium supplements and spironolactone on the day of surgery. What is the most likely cause?`,
      options: [
        `Transient hypoaldosteronism due to suppression of the contralateral zona glomerulosa`,
        `Persistent aldosterone secretion from a missed second adenoma`,
        `Adrenal insufficiency from cortisol deficiency alone`,
        `Injury to the left renal artery during surgery`,
        `Rhabdomyolysis from prone positioning`,
      ],
      correctAnswer: 0,
      explanation: `Prolonged autonomous aldosterone secretion suppresses renin and the zona glomerulosa of the remaining gland. After the adenoma is removed, transient hypoaldosteronism with hyperkalaemia can follow, especially with renal impairment. It is managed by stopping potassium and antagonists, dietary advice, monitoring and occasionally fludrocortisone. Persistent aldosteronism causes hypokalaemia, not hyperkalaemia. Cortisol deficiency is not expected after removing a pure aldosteronoma. Renal artery injury and rhabdomyolysis are possible but would show other features.`,
    },
    {
      id: 'q19',
      question: `During laparoscopic resection of a well-prepared right phaeochromocytoma, the arterial pressure rises to 240/130 mmHg as the surgeon mobilises the tumour. What is the most appropriate immediate action?`,
      options: [
        `Increase the rate of intravenous crystalloid`,
        `Give intravenous propranolol 5 mg as a bolus`,
        `Pause tumour manipulation and give a short-acting intravenous vasodilator such as phentolamine or sodium nitroprusside`,
        `Give oral phenoxybenzamine through a nasogastric tube`,
        `Abandon the procedure and close`,
      ],
      correctAnswer: 2,
      explanation: `Tumour manipulation causes catecholamine surges even after good preparation. The surgeon should pause, and the anaesthetist should give a rapidly acting, titratable vasodilator such as phentolamine, sodium nitroprusside, glyceryl trinitrate, clevidipine or magnesium sulphate. A beta-blocker bolus does not treat alpha-mediated hypertension and is reserved for tachyarrhythmias once vasodilatation is in place. Oral phenoxybenzamine acts far too slowly. Fluids worsen hypertension. Abandoning the procedure leaves the tumour in place, and most surges settle with appropriate drugs.`,
    },
    {
      id: 'q20',
      question: `Immediately after the adrenal vein of a phaeochromocytoma is clipped, a 44-year-old woman's blood pressure falls from 150/90 to 70/40 mmHg. There is no bleeding in the operative field. What is the most appropriate management?`,
      options: [
        `Intravenous hydrocortisone 100 mg as the first measure`,
        `Intravenous phentolamine`,
        `Intravenous esmolol`,
        `Rapid intravenous fluid boluses, with a vasopressor such as noradrenaline if hypotension persists`,
        `Intravenous furosemide`,
      ],
      correctAnswer: 3,
      explanation: `After the tumour's venous outflow is ligated, catecholamine levels fall abruptly in a vasodilated, alpha-blocked patient with a relatively contracted circulation, causing hypotension. Treatment is volume first, then vasopressors such as noradrenaline or vasopressin if needed. Hydrocortisone is not the first measure after unilateral phaeochromocytoma excision with a normal contralateral gland, though it is considered in refractory shock. Phentolamine and esmolol would worsen the hypotension, and furosemide would deplete volume further.`,
    },
    {
      id: 'q21',
      question: `A 24-year-old woman at 14 weeks of gestation has episodic headaches, palpitations and sweating with blood pressure of 180/110 mmHg and no proteinuria. Plasma normetanephrine is five times the upper reference limit. Which imaging study is most appropriate to localise the tumour?`,
      options: [
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `123I-MIBG scintigraphy`,
        `FDG-PET CT`,
        `Gallium-68 DOTATATE PET CT`,
        `MRI of the abdomen and pelvis without gadolinium`,
      ],
      correctAnswer: 4,
      explanation: `Hypertension before 20 weeks with paroxysms and no proteinuria suggests phaeochromocytoma rather than pre-eclampsia, and the markedly raised normetanephrine confirms it. In pregnancy, MRI without gadolinium is the localising study of choice because it avoids ionising radiation and gadolinium exposure to the fetus. CT exposes the fetus to radiation, and MIBG, FDG-PET and DOTATATE PET involve radionuclides and are avoided in pregnancy. After alpha-blockade, laparoscopic adrenalectomy in the second trimester is usually preferred.`,
    },
    {
      id: 'q22',
      question: `A 52-year-old man has an incidental 4.5 cm right adrenal mass on CT. It contains large areas of macroscopic fat with an attenuation of minus 80 HU mixed with some soft tissue. He has no abdominal symptoms, and functional tests are normal. What is the most appropriate management?`,
      options: [
        `Reassurance; no surgery and no further imaging are required`,
        `Laparoscopic right adrenalectomy`,
        `Open right adrenalectomy`,
        `CT-guided biopsy`,
        `MRI every year for 5 years`,
      ],
      correctAnswer: 0,
      explanation: `Macroscopic fat with strongly negative attenuation is diagnostic of an adrenal myelolipoma, a benign tumour of fat and haematopoietic tissue. Asymptomatic myelolipomas need neither surgery nor follow-up imaging under current European guidance. Surgery is reserved for large lesions causing symptoms or those that have bled. Biopsy adds risk without diagnostic benefit, since the imaging is characteristic. Annual MRI adds cost without benefit. Adrenocortical carcinoma rarely contains macroscopic fat.`,
    },
    {
      id: 'q23',
      question: `A 2-year-old boy is brought with abdominal distension, weight loss and bilateral periorbital bruising. Examination shows a hard, irregular left upper quadrant mass crossing the midline. CT shows a calcified suprarenal mass encasing the aorta, and urinary VMA and HVA are raised. What is the most likely diagnosis?`,
      options: [
        `Wilms tumour (nephroblastoma)`,
        `Neuroblastoma`,
        `Paediatric phaeochromocytoma`,
        `Adrenocortical carcinoma`,
        `Hepatoblastoma`,
      ],
      correctAnswer: 1,
      explanation: `A young child with an irregular calcified suprarenal mass that crosses the midline and encases vessels, periorbital bruising from orbital metastases and raised urinary VMA and HVA has neuroblastoma, the commonest extracranial solid tumour of childhood. Wilms tumour arises within the kidney, is less often calcified and does not cause raised catecholamine metabolites. Phaeochromocytoma in children presents with hypertension and raised metanephrines rather than this picture. Adrenocortical carcinoma typically causes virilisation, and hepatoblastoma arises in the liver.`,
    },
    {
      id: 'q24',
      question: `A 45-year-old Nigerian farmer has six months of weight loss, fatigue, darkening of his palmar creases and gums, and postural dizziness. His sodium is 126 mmol/L and potassium 5.8 mmol/L. CT shows bilaterally enlarged adrenal glands with low-density centres and foci of calcification, and his chest radiograph shows apical fibrosis. What is the most likely cause?`,
      options: [
        `Bilateral phaeochromocytoma`,
        `Bilateral adrenal metastases`,
        `Tuberculous adrenalitis`,
        `Autoimmune adrenalitis`,
        `Congenital adrenal hyperplasia`,
      ],
      correctAnswer: 2,
      explanation: `Primary adrenal insufficiency (hyperpigmentation, postural hypotension, hyponatraemia, hyperkalaemia) with bilaterally enlarged glands containing caseous low-density areas and calcification, plus evidence of pulmonary tuberculosis, indicates tuberculous adrenalitis, still important in West Africa. Autoimmune adrenalitis produces small atrophic glands without calcification. Phaeochromocytomas cause catecholamine excess, not adrenal insufficiency. Bilateral metastases rarely cause insufficiency and need a primary. Congenital adrenal hyperplasia presents in childhood. Treatment is antituberculous therapy with hydrocortisone and fludrocortisone, not surgery.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old woman has had an R0 open left adrenalectomy for a 9 cm cortisol-secreting adrenocortical carcinoma confined to the adrenal (ENSAT stage II). The Ki-67 index is 25%. What is the most appropriate adjuvant management?`,
      options: [
        `Surveillance imaging only`,
        `Adjuvant radiotherapy alone`,
        `Etoposide, doxorubicin and cisplatin chemotherapy alone`,
        `Adjuvant mitotane with plasma level monitoring and glucocorticoid replacement`,
        `Completion right adrenalectomy`,
      ],
      correctAnswer: 3,
      explanation: `A Ki-67 above 10% places her at high risk of recurrence, and guidelines recommend adjuvant mitotane, targeting plasma levels of about 14–20 mg/L, usually for at least two years. Mitotane is adrenolytic and speeds cortisol clearance, so she needs glucocorticoid replacement at higher than usual doses, as does her suppressed contralateral gland. Surveillance alone is reserved for selected low-risk patients, which she is not. Radiotherapy is considered after R1 resection or for stage III. EDP chemotherapy is for advanced disease, and removing the normal gland has no role.`,
    },
  ],
};

export default article;
