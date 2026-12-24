import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Endocrine Surgery: Adrenal and Parathyroid Disorders',

  overview: `The adrenal and parathyroid glands are small, hidden and easily forgotten, yet the diseases that arise in them are among the most rewarding in surgery. A patient with a phaeochromocytoma may be cured of lethal paroxysmal hypertension by a single operation; a woman with a parathyroid adenoma may be freed from bone pain, renal stones and depression by removing a gland that weighs less than a gram. Equally, these are the operations in which poor preparation kills: an unblocked phaeochromocytoma can produce a hypertensive crisis on the operating table, an unrecognised adrenal insufficiency can produce shock on the second postoperative day, and an unexpected hungry bone syndrome can produce tetany and seizures on the ward.

Endocrine surgery differs from most of general surgery in one important respect: the diagnosis is biochemical first and anatomical second. The surgeon must prove that a hormone is being secreted in excess, and from where, before deciding to operate. Imaging is used to localise a lesion that the laboratory has already proved exists, not to make the diagnosis. Students who reverse this order (ordering a CT scan and then trying to work out what the mass might be doing) are the commonest source of confusion in this field, both in examinations and in practice.

This lecture covers the surgical anatomy and physiology of the adrenal glands; the adrenal incidentaloma; the three classic functioning adrenal syndromes (primary aldosteronism, Cushing syndrome and phaeochromocytoma); adrenocortical carcinoma and the other adrenal masses; the principles of adrenalectomy and perioperative steroid management; the anatomy, embryology and calcium physiology of the parathyroid glands; primary, secondary and tertiary hyperparathyroidism; localisation and parathyroidectomy; parathyroid carcinoma and hypercalcaemic crisis; the hereditary endocrine syndromes; and practice in special groups and in resource-limited settings such as ours. Thyroid disease and paediatric neuroblastoma are covered in companion articles in this library and are mentioned here only where they bear directly on adrenal or parathyroid practice.

In Nigeria, as in much of sub-Saharan Africa, endocrine surgical disease tends to present late. Published African case series describe primary hyperparathyroidism presenting with brown tumours, pathological fractures and renal failure rather than as an incidental high calcium on a routine blood test, and phaeochromocytoma is often discovered only after a stroke, heart failure or a hypertensive crisis during unrelated surgery or labour. Access to plasma metanephrines, adrenal vein sampling, sestamibi scanning, rapid intraoperative parathyroid hormone assay and genetic testing is limited and often requires send-out laboratories. A surgeon trained here must therefore know both the ideal pathway set out in international guidelines and how to deliver safe care when parts of that pathway are missing.`,

  learningObjectives: [
    `Describe the surgical anatomy, embryology, blood supply and venous drainage of the adrenal and parathyroid glands, and relate them to operative technique and the sites of ectopic glands.`,
    `Explain the physiology of the renin–angiotensin–aldosterone system, the hypothalamic–pituitary–adrenal axis, catecholamine synthesis and calcium homeostasis, and apply it to the interpretation of endocrine tests.`,
    `Evaluate an adrenal incidentaloma systematically for hormonal function and malignant potential, using unenhanced CT attenuation, size and the 1 mg dexamethasone suppression test.`,
    `Outline the diagnostic pathway and the medical and surgical management of primary aldosteronism, Cushing syndrome, phaeochromocytoma/paraganglioma and adrenocortical carcinoma.`,
    `Plan safe perioperative care for adrenalectomy, including alpha blockade for phaeochromocytoma, glucocorticoid cover and the recognition and treatment of adrenal crisis.`,
    `Diagnose primary hyperparathyroidism, distinguish it from familial hypocalciuric hypercalcaemia and other causes of hypercalcaemia, and state the current indications for parathyroidectomy.`,
    `Describe localisation studies, focused and bilateral parathyroid exploration, intraoperative PTH monitoring and the management of postoperative hypocalcaemia and hungry bone syndrome.`,
    `Recognise the hereditary endocrine syndromes (MEN1, MEN2, VHL, SDH, NF1, HPT–JT) and explain how a genetic diagnosis changes the operation and follow-up.`,
    `Adapt the evaluation and treatment of adrenal and parathyroid disease to pregnancy, children, the elderly and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Surgical anatomy and embryology of the adrenals',
      content: `The adrenal (suprarenal) glands are paired retroperitoneal organs lying on the superomedial aspect of each kidney, enclosed within the renal (Gerota) fascia but separated from the kidney by a thin layer of fat. Each weighs about 4–6 g in the adult and is a golden yellow colour that distinguishes it from the paler surrounding fat, a useful sign at operation. The right gland is pyramidal and the left is crescentic or semilunar.

Each gland is really two organs. The outer **cortex** (about 90% of the gland) is derived from the coelomic mesoderm, and the inner **medulla** is derived from neural crest cells that migrate into the cortex during fetal life. This dual origin explains why cortical and medullary tumours behave so differently, and why extra-adrenal chromaffin tissue (paraganglia along the sympathetic chain, the organ of Zuckerkandl at the aortic bifurcation, and the bladder wall) can give rise to paragangliomas. Accessory cortical tissue (adrenal rests) may be found near the kidney, along the gonadal vessels and in the testis or ovary.`,
      subsections: [
        {
          title: 'Relations of the right and left glands',
          content: `| Feature | Right adrenal | Left adrenal |
| --- | --- | --- |
| Shape | Pyramidal | Crescentic |
| Anterior relations | Bare area of liver, IVC medially | Stomach, lesser sac, pancreatic tail, splenic vessels |
| Posterior relations | Right crus of diaphragm | Left crus of diaphragm |
| Medial relation | IVC (gland tucks behind it) | Aorta, left coeliac ganglion |
| Venous drainage | Short, wide vein directly into posterior IVC | Longer vein joins left inferior phrenic vein and drains into left renal vein |
| Operative danger | Avulsion of the short vein from the IVC | Injury to pancreatic tail, spleen and renal vein |

The right adrenal vein is only a few millimetres long and enters the back of the IVC; tearing it produces brisk bleeding from a hole in the cava that is difficult to control laparoscopically. The left adrenal vein is longer and easier to secure, which is why left adrenalectomy is technically the more forgiving operation.`,
        },
        {
          title: 'Arterial supply',
          content: `Each gland receives three groups of small arteries, which form a capsular plexus rather than a single hilum:
- **Superior adrenal arteries** from the inferior phrenic artery.
- **Middle adrenal artery** directly from the aorta.
- **Inferior adrenal artery** from the renal artery.

Because the arteries are numerous and small, they can be divided with energy devices; the single major vein is the structure that must be identified and secured deliberately. In contrast to the arteries, the blood flows centripetally from cortex to medulla, bathing the medulla in high concentrations of cortisol. Cortisol induces the enzyme phenylethanolamine N-methyltransferase (PNMT), which converts noradrenaline to adrenaline. This is why adrenal phaeochromocytomas often secrete adrenaline, whereas extra-adrenal paragangliomas, lacking this cortisol-rich environment, secrete mainly noradrenaline or dopamine.`,
        },
      ],
    },
    {
      title: 'Adrenal physiology and the hormonal axes',
      content: `The cortex has three zones, each with its own principal hormone and controlling system. A traditional mnemonic is "salt, sugar, sex: the deeper you go, the sweeter it gets" (glomerulosa, fasciculata, reticularis; mineralocorticoid, glucocorticoid, androgen).

| Zone or region | Main product | Main controlling stimulus | Syndrome of excess | Syndrome of deficiency |
| --- | --- | --- | --- | --- |
| Zona glomerulosa | Aldosterone | Angiotensin II, serum potassium | Primary aldosteronism (Conn) | Salt wasting, hyperkalaemia |
| Zona fasciculata | Cortisol | ACTH from the pituitary | Cushing syndrome | Adrenal insufficiency (Addison) |
| Zona reticularis | DHEA, DHEAS, androstenedione | ACTH | Virilisation, feminisation | Usually clinically silent in men |
| Medulla | Adrenaline, noradrenaline, dopamine | Sympathetic preganglionic fibres | Phaeochromocytoma | Not clinically important |`,
      subsections: [
        {
          title: 'Renin, angiotensin and aldosterone',
          content: `Renin is released from the juxtaglomerular apparatus in response to reduced renal perfusion, reduced sodium delivery to the macula densa and sympathetic stimulation. It cleaves angiotensinogen to angiotensin I, which angiotensin-converting enzyme converts to angiotensin II. Angiotensin II stimulates aldosterone release, and raised potassium does so directly. Aldosterone acts on the distal nephron to reabsorb sodium and excrete potassium and hydrogen ions.

In **primary** aldosteronism the adrenal produces aldosterone autonomously, so sodium and water retention suppress renin: the pattern is high aldosterone with low renin. In **secondary** aldosteronism (renal artery stenosis, heart failure, cirrhosis, diuretics) renin drives aldosterone, and both are high. This simple physiological distinction is the basis of the aldosterone–renin ratio.`,
        },
        {
          title: 'The hypothalamic–pituitary–adrenal axis',
          content: `Corticotrophin-releasing hormone (CRH) from the hypothalamus stimulates pituitary ACTH, which drives cortisol secretion; cortisol in turn suppresses CRH and ACTH (negative feedback). Cortisol secretion follows a diurnal rhythm, peaking on waking and reaching its nadir around midnight. Loss of this rhythm, loss of feedback suppression by dexamethasone and increased total daily cortisol output are the three abnormalities exploited by the screening tests for Cushing syndrome.

When a tumour secretes cortisol autonomously, ACTH is suppressed and the normal adrenal tissue (both the ipsilateral remnant and the opposite gland) atrophies. After the tumour is removed the patient is effectively adrenally insufficient until the axis recovers, which may take months to more than a year. Exogenous glucocorticoids have the same effect, which is why patients on long-term steroids need cover for surgery.`,
        },
        {
          title: 'Catecholamine synthesis and metabolism',
          content: `Catecholamines are made from tyrosine: tyrosine hydroxylase (the rate-limiting step, inhibited by metyrosine) produces L-DOPA, which is converted to dopamine, then noradrenaline, then (by PNMT) adrenaline. Within chromaffin cells and tumours, catecholamines are continuously metabolised by catechol-O-methyltransferase to the metanephrines: noradrenaline to normetanephrine and adrenaline to metanephrine. Because this metabolism is continuous, metanephrines are present even when the tumour is not actively releasing catecholamines, which explains why plasma free or urinary fractionated metanephrines are far more sensitive than catecholamines for diagnosing phaeochromocytoma. Vanillylmandelic acid (VMA) is an end product of less diagnostic value and should no longer be used as the main test where metanephrines are available.`,
        },
      ],
    },
    {
      title: 'The adrenal incidentaloma',
      content: `An adrenal incidentaloma is an adrenal mass, usually 1 cm or more, discovered on imaging performed for another reason, in a patient not known or suspected to have adrenal disease. Masses found during staging of a known cancer are not incidentalomas, because the pretest probability of metastasis is quite different. With the widespread use of CT, incidentalomas are found in a few per cent of abdominal scans, and the prevalence rises with age.

The great majority are benign, non-functioning cortical adenomas. The two questions that must be answered for every incidentaloma are always the same:
1. Is it secreting a hormone (cortisol, catecholamines or aldosterone)?
2. Is it malignant or likely to become so?

The European Society of Endocrinology (ESE) and the European Network for the Study of Adrenal Tumours (ENSAT) issued guidance in 2016, updated in 2023; American guidance (AACE/AAES) is broadly similar.`,
      subsections: [
        {
          title: 'Imaging: is it benign?',
          content: `Benign adenomas are rich in intracellular lipid and therefore have low attenuation on unenhanced CT. An unenhanced attenuation of **10 Hounsfield units (HU) or less** in a homogeneous mass is highly reliable for a benign adenoma, and the 2023 ESE guideline recommends no further imaging for such a lesion; size matters chiefly for masses that are not clearly lipid-rich. Lipid-poor adenomas exceed 10 HU and can be distinguished by contrast washout or chemical-shift MRI.

| Feature | Benign adenoma | Suspicious (carcinoma, phaeochromocytoma, metastasis) |
| --- | --- | --- |
| Size | Usually under 4 cm | Often over 4 cm; risk rises steeply above 6 cm |
| Unenhanced CT attenuation | 10 HU or less | Over 20 HU in most |
| Contrast washout at 15 minutes | Rapid (absolute over 60%, relative over 40%) | Delayed |
| Margins and texture | Smooth, homogeneous | Irregular, heterogeneous, necrosis, calcification |
| Chemical-shift MRI | Signal loss on out-of-phase images | No signal loss |
| Growth on follow-up | Static or very slow | Growth, local invasion, nodes |

A classic figure from the US National Institutes of Health state-of-the-science statement (2002) is that adrenocortical carcinoma accounts for about 2% of masses of 4 cm or less, about 6% of those of 4–6 cm and about a quarter of those over 6 cm. Myelolipomas contain macroscopic fat (strongly negative HU) and are diagnostic on imaging.`,
        },
        {
          title: 'Hormonal evaluation: is it functioning?',
          content: `Every patient with an incidentaloma needs a focused clinical assessment and hormonal testing, whatever the size of the mass.
- **1 mg overnight dexamethasone suppression test** for all. Dexamethasone 1 mg orally at 23:00 and serum cortisol at 08:00 the next morning. Cortisol of 50 nmol/L (1.8 µg/dL) or less excludes autonomous cortisol secretion. The 2016 guideline graded higher values as "possible" autonomous secretion (51–138 nmol/L) and autonomous secretion (above 138 nmol/L, 5 µg/dL). The 2023 guideline dropped these tiers: any value above 50 nmol/L in a patient without overt Cushing features is called **mild autonomous cortisol secretion (MACS)**, and the degree of non-suppression is interpreted together with the comorbidities. Repeat or confirm an abnormal result (for example with ACTH and, where useful, a dexamethasone level to check absorption) before acting on it.
- **Plasma free metanephrines or 24-hour urinary fractionated metanephrines** to exclude phaeochromocytoma. The 2023 ESE guideline allows this to be omitted when the mass has an unenhanced attenuation of 10 HU or less, because phaeochromocytomas virtually never have such low attenuation; many surgeons still test all patients before operation.
- **Aldosterone–renin ratio** if the patient is hypertensive or hypokalaemic.
- **Sex hormones and steroid precursors** (DHEAS, androstenedione, testosterone, 17-hydroxyprogesterone; urine steroid metabolomics where available) if there is virilisation or the imaging suggests carcinoma.`,
        },
        {
          title: 'Management decisions',
          content: `1. Benign-appearing (10 HU or less, homogeneous), non-functioning, under 4 cm: no further imaging or hormonal follow-up is needed under the 2023 guideline; earlier guidance advised repeat imaging, and local practice varies.
2. Indeterminate imaging (over 10 HU, no washout features of adenoma): for a small homogeneous mass of 11–20 HU, further imaging (washout CT, chemical-shift MRI or FDG PET-CT) now or repeat imaging in about 12 months; larger or heterogeneous masses go to a multidisciplinary meeting for further imaging or surgery. Under the 2023 guideline, growth of more than 20% and at least 5 mm over the interval favours resection.
3. Functioning tumour: treat as the relevant syndrome (phaeochromocytoma, primary aldosteronism, Cushing syndrome).
4. MACS: screen for hypertension, diabetes, osteoporosis and dyslipidaemia; consider adrenalectomy individually, particularly for younger patients with worsening comorbidity.
5. Suspected carcinoma: refer to an experienced adrenal team for open en bloc resection; do not biopsy.

**Biopsy** of an adrenal mass is rarely indicated. It cannot reliably distinguish adenoma from carcinoma, it risks seeding of carcinoma, and biopsy of an unsuspected phaeochromocytoma can precipitate a fatal hypertensive crisis. The only common indication is a suspected metastasis in a patient with known extra-adrenal cancer, where the result will change management, and only after phaeochromocytoma has been excluded biochemically.`,
        },
      ],
    },
    {
      title: 'Primary aldosteronism (Conn syndrome)',
      content: `Primary aldosteronism is autonomous secretion of aldosterone that is not suppressible by sodium loading. Jerome Conn described the aldosterone-producing adenoma in 1955. It is now recognised as the commonest cause of secondary (curable) hypertension: estimates in unselected hypertensive populations are of the order of 5–10%, higher in resistant hypertension. Hypokalaemia is present in only a minority, so a normal potassium does not exclude the diagnosis. Aldosterone excess causes cardiovascular, renal and cerebrovascular damage beyond that caused by the blood pressure itself, so diagnosis matters even when the pressure is controlled.

Hypertension in people of African descent is frequently low-renin and salt-sensitive. This makes the aldosterone–renin ratio harder to interpret in our patients, because a low renin raises the ratio even when aldosterone is not autonomous; confirmatory testing is therefore particularly important before labelling a patient. Liddle syndrome and liquorice ingestion also cause hypertension with hypokalaemia and low renin, but with low aldosterone.`,
      subsections: [
        {
          title: 'Causes and subtypes',
          content: `| Subtype | Approximate share | Treatment |
| --- | --- | --- |
| Bilateral adrenal hyperplasia (idiopathic hyperaldosteronism) | Majority, about 60% | Mineralocorticoid receptor antagonist |
| Aldosterone-producing adenoma | About 30–40% | Laparoscopic adrenalectomy |
| Unilateral (primary) adrenal hyperplasia | Small proportion | Adrenalectomy |
| Familial hyperaldosteronism types I–IV | Rare; type I is glucocorticoid-remediable | Type I: low-dose glucocorticoid; others individualised |
| Aldosterone-secreting adrenocortical carcinoma | Very rare | Open resection |

Who to screen (Endocrine Society 2016): sustained blood pressure over 150/100 mmHg on three readings, resistant hypertension, hypertension controlled only with four or more drugs, hypertension with spontaneous or diuretic-induced hypokalaemia, hypertension with an adrenal incidentaloma, hypertension with sleep apnoea, hypertension with a family history of early-onset hypertension or stroke under 40, and first-degree relatives of patients with primary aldosteronism.`,
        },
        {
          title: 'Screening and confirmation',
          content: `**Screening** uses the aldosterone–renin ratio (ARR) on a morning sample after the patient has been up for at least two hours and seated for 5–15 minutes. Correct hypokalaemia first, because low potassium suppresses aldosterone. Drugs interfere:
- Mineralocorticoid receptor antagonists (spironolactone, eplerenone) and amiloride raise renin and must be stopped for at least four weeks.
- ACE inhibitors, angiotensin receptor blockers, diuretics and dihydropyridine calcium channel blockers raise renin and may give false-negative results.
- Beta-blockers, central alpha-2 agonists and NSAIDs suppress renin and may give false-positive results.
- During testing, blood pressure can be controlled with verapamil (slow release), hydralazine and doxazosin or prazosin, which have little effect on the ratio.

Cut-offs depend on the assay and units, so use the local laboratory's reference values.

**Confirmation** demonstrates that aldosterone does not suppress: oral sodium loading, the saline infusion test (2 L of 0.9% saline over four hours), the fludrocortisone suppression test or the captopril challenge test. Confirmation may be unnecessary in a patient with spontaneous hypokalaemia, undetectable renin and a markedly raised aldosterone.`,
        },
        {
          title: 'Subtyping and adrenal vein sampling',
          content: `Once the diagnosis is confirmed and the patient wants surgery if a unilateral cause is found, the next step is an adrenal CT scan, mainly to exclude carcinoma. CT cannot reliably tell which side is secreting: small non-functioning adenomas are common, and a micro-adenoma may be invisible. **Adrenal vein sampling (AVS)** is therefore the reference test for lateralisation.

In AVS, blood is sampled from both adrenal veins and a peripheral vein (or IVC). The **selectivity index** (adrenal vein cortisol divided by peripheral cortisol) confirms correct catheter placement. The **lateralisation index** compares the aldosterone-to-cortisol ratio of the dominant side with that of the non-dominant side; a ratio above 4 is commonly taken to indicate unilateral disease. The right adrenal vein is short and difficult to cannulate, so AVS needs an experienced interventional radiologist.

The 2016 Endocrine Society guideline allows surgery without AVS in a patient under 35 years with spontaneous hypokalaemia, marked aldosterone excess and a unilateral adenoma on CT, because a non-functioning incidentaloma is unlikely at that age.`,
        },
        {
          title: 'Treatment and outcomes',
          content: `**Unilateral disease** is treated by laparoscopic adrenalectomy, usually total rather than partial. The international PASO study reported complete biochemical success in the large majority of patients and complete clinical success (normal blood pressure without drugs) in about a third, with partial clinical success in many more; duration of hypertension and established vascular damage reduce the chance of cure. Before surgery, control the blood pressure and correct potassium, usually with spironolactone. After surgery, stop potassium supplements and spironolactone, check potassium in the first week, and watch for hyperkalaemia from suppression of the contralateral zona glomerulosa, especially in patients with reduced renal function.

**Bilateral disease** (or unilateral disease in a patient unwilling or unfit for surgery) is treated with a mineralocorticoid receptor antagonist. Spironolactone is usually started at 12.5–25 mg once daily orally and titrated up to about 100 mg daily; gynaecomastia, menstrual disturbance and reduced libido are dose-related. Eplerenone (for example 25 mg twice daily) is more selective and better tolerated but more expensive. Amiloride is an alternative. Glucocorticoid-remediable aldosteronism is treated with the lowest effective dose of a glucocorticoid.`,
        },
      ],
    },
    {
      title: 'Cushing syndrome',
      content: `Cushing syndrome is the clinical state produced by prolonged exposure to excess glucocorticoid. The commonest cause overall is **exogenous** glucocorticoid treatment, including potent topical steroids and skin-lightening creams, which is an important consideration in our setting, and herbal preparations adulterated with steroids. **Cushing disease** is the specific term for the syndrome caused by an ACTH-secreting pituitary adenoma.

Endogenous Cushing syndrome is uncommon. About four-fifths of cases are ACTH-dependent (mainly pituitary, with a smaller share from ectopic ACTH secretion by small-cell lung cancer, bronchial or thymic carcinoids, pancreatic neuroendocrine tumours and medullary thyroid carcinoma). The remainder are ACTH-independent and arise in the adrenal: cortisol-secreting adenoma, adrenocortical carcinoma, bilateral macronodular adrenal hyperplasia and primary pigmented nodular adrenocortical disease (associated with Carney complex).`,
      subsections: [
        {
          title: 'Clinical features',
          content: `Many features of Cushing syndrome (obesity, hypertension, diabetes, depression) are common in the general population. The features that best discriminate are those of **protein catabolism**:
- Easy bruising without trauma.
- Facial plethora.
- Proximal myopathy (difficulty rising from a squat or climbing stairs).
- Wide (over 1 cm) violaceous striae on the abdomen, thighs and axillae; on dark skin striae may appear darker rather than purple.

Other features include central obesity with a dorsocervical fat pad ("buffalo hump") and supraclavicular fullness, a rounded "moon" face, thin skin, poor wound healing, osteoporosis with vertebral fractures, hirsutism and menstrual irregularity, recurrent infections, nephrolithiasis and psychiatric disturbance. Hyperpigmentation suggests very high ACTH (ectopic secretion). Rapid onset with marked virilisation suggests adrenocortical carcinoma. Severe hypokalaemia suggests ectopic ACTH.`,
        },
        {
          title: 'Diagnostic pathway',
          content: `First exclude exogenous steroids by careful history. Then confirm hypercortisolism with at least one, preferably two, of the first-line tests (Endocrine Society 2008):
- **1 mg overnight dexamethasone suppression test**: 08:00 cortisol above 50 nmol/L is abnormal. False positives occur with oestrogen-containing pills (raised cortisol-binding globulin) and enzyme-inducing drugs (rifampicin, phenytoin, carbamazepine), which accelerate dexamethasone metabolism; rifampicin is common in Nigerian patients on TB treatment.
- **Late-night salivary cortisol** on two occasions: loss of the normal midnight nadir.
- **24-hour urinary free cortisol** on two collections: raised total output.

Once hypercortisolism is confirmed, measure **plasma ACTH**:

| ACTH result | Interpretation | Next step |
| --- | --- | --- |
| Suppressed (below about 2 pmol/L or 10 pg/mL) | ACTH-independent: adrenal source | Adrenal CT |
| Normal or raised | ACTH-dependent: pituitary or ectopic | Pituitary MRI; high-dose dexamethasone or CRH test; inferior petrosal sinus sampling if MRI is equivocal |
| Very high with hypokalaemia | Suggests ectopic ACTH | CT chest, abdomen and pelvis; somatostatin receptor imaging |

Pseudo-Cushing states (alcohol excess, severe depression, poorly controlled diabetes, severe obesity) can produce mildly abnormal tests and must be considered.`,
        },
        {
          title: 'Treatment',
          content: `- **Cortisol-secreting adrenal adenoma**: laparoscopic unilateral adrenalectomy with perioperative and postoperative glucocorticoid replacement.
- **Adrenocortical carcinoma**: open en bloc resection (see the later section).
- **Cushing disease**: transsphenoidal adenomectomy by a pituitary surgeon; radiotherapy or medical therapy for failures.
- **Ectopic ACTH**: resection of the source where possible.
- **Bilateral adrenalectomy** is reserved for refractory ACTH-dependent disease, bilateral macronodular hyperplasia or PPNAD. It commits the patient to lifelong glucocorticoid and mineralocorticoid replacement, and after bilateral adrenalectomy for Cushing disease the pituitary tumour may enlarge and cause hyperpigmentation (Nelson syndrome).
- **Medical therapy** controls cortisol before surgery in severe cases or when surgery fails: metyrapone and ketoconazole (steroidogenesis inhibitors), osilodrostat, and mifepristone (glucocorticoid receptor antagonist). Etomidate infusion is used in critical care for life-threatening hypercortisolism.

**Perioperative risks** in Cushing syndrome are substantial: venous thromboembolism (the risk is high and persists for weeks after surgery, so give extended thromboprophylaxis), wound infection and dehiscence, hyperglycaemia, hypokalaemia, fragile skin and veins, and osteoporotic fractures during positioning.`,
        },
      ],
    },
    {
      title: 'Phaeochromocytoma and paraganglioma',
      content: `A phaeochromocytoma is a catecholamine-secreting tumour of the chromaffin cells of the adrenal medulla. A paraganglioma is the equivalent tumour arising from extra-adrenal paraganglia: sympathetic paragangliomas in the abdomen and pelvis usually secrete noradrenaline, while parasympathetic paragangliomas of the head and neck (carotid body, glomus jugulare, glomus vagale) are usually non-secretory. Together they are called PPGL.

They are rare, with an incidence of a few cases per million per year, and are found in well under 1% of hypertensive patients, but they are important because undiagnosed tumours kill through hypertensive crisis, arrhythmia, myocardial infarction, catecholamine cardiomyopathy and stroke, often triggered by anaesthesia, surgery, labour or drugs.

The old "rule of tens" (10% bilateral, extra-adrenal, malignant, familial, paediatric) is now known to be wrong in an important way: about a third or more of PPGL are caused by a germline mutation, so genetic testing is recommended for all patients. The WHO classification no longer divides PPGL into benign and malignant; all are considered to have some metastatic potential, and metastasis (to bone, liver, lung and nodes, in sites where chromaffin tissue is not normally present) is the only definite marker of malignancy.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `The classic triad is episodic **headache, sweating and palpitations**, with hypertension that may be paroxysmal or sustained. Other features are pallor (not flushing) during attacks, tremor, anxiety or a sense of impending doom, chest or abdominal pain, weight loss, hyperglycaemia and orthostatic hypotension (from volume contraction). Attacks may be provoked by exertion, posture, abdominal pressure, micturition (bladder paraganglioma), anaesthesia and certain drugs.

Drugs that can precipitate a crisis include:
- Beta-blockers given without prior alpha blockade.
- Metoclopramide and other dopamine D2 antagonists.
- Glucagon.
- Tricyclic antidepressants and monoamine oxidase inhibitors.
- High-dose glucocorticoids.
- Opioids such as morphine and pethidine, and induction agents such as ketamine.

Increasingly, phaeochromocytomas are found as adrenal incidentalomas or by screening of carriers in affected families, and many such patients have few symptoms. Differential diagnoses include anxiety and panic disorder, thyrotoxicosis, hypoglycaemia, menopause, clonidine withdrawal, cocaine or amphetamine use, and carcinoid syndrome.`,
        },
        {
          title: 'Biochemical diagnosis',
          content: `The Endocrine Society 2014 guideline recommends **plasma free metanephrines** or **24-hour urinary fractionated metanephrines** as the first test. Plasma samples should ideally be drawn with the patient supine for about 30 minutes, using reference ranges for supine sampling. Tricyclic antidepressants, phenoxybenzamine, levodopa, sympathomimetics and severe physical stress cause false positives.

Interpretation:
- Normal metanephrines virtually exclude a secreting tumour.
- Increases of three to four times the upper limit of normal are almost diagnostic.
- Borderline elevations need repetition after stopping interfering drugs and, where available, a clonidine suppression test.
- Raised normetanephrine alone suggests an extra-adrenal or hereditary (VHL, SDH) tumour; raised metanephrine suggests an adrenal tumour (sporadic, MEN2 or NF1); raised methoxytyramine suggests a dopamine-secreting tumour, often SDH-related, with a higher metastatic risk.

Where plasma metanephrines are not available locally, 24-hour urinary fractionated metanephrines (with creatinine to check completeness) are a perfectly acceptable alternative and are often easier to arrange through send-out laboratories.`,
        },
        {
          title: 'Imaging and genetic testing',
          content: `Imaging follows biochemical confirmation. **CT** of the abdomen and pelvis is the first-line test; phaeochromocytomas usually have unenhanced attenuation over 10 HU, enhance avidly, and may be cystic or necrotic. Modern low-osmolar iodinated contrast is safe without prior alpha blockade. **MRI** is preferred in pregnancy, children and patients who should avoid radiation, and for head and neck paragangliomas; the classic description is marked T2 hyperintensity ("light bulb" sign), though this is not universal.

**Functional imaging** is used for extra-adrenal, multifocal, recurrent or metastatic disease and for large tumours or SDHB carriers before surgery: 68Ga-DOTATATE PET-CT (the most sensitive for SDH-related and metastatic disease), 18F-FDOPA PET, 18F-FDG PET, and 123I-MIBG scintigraphy (still useful to select patients for 131I-MIBG therapy).

All patients should be offered **germline genetic testing**. The main susceptibility genes are RET (MEN2), VHL, NF1, SDHA/B/C/D, SDHAF2, TMEM127 and MAX. A genetic diagnosis determines the risk of bilateral or multifocal disease, the metastatic risk (highest with SDHB) and the screening of relatives.`,
        },
        {
          title: 'Preoperative preparation',
          content: `Careful preparation has reduced the operative mortality of phaeochromocytoma from a historical figure that was alarmingly high to well under 1% in experienced centres. The aims are to control blood pressure and heart rate, restore circulating volume, and blunt the catecholamine surge during tumour handling.
1. Alpha blockade first, for 7–14 days. Phenoxybenzamine is a non-selective, irreversible alpha blocker, commonly started at 10 mg orally twice daily and increased every few days until symptoms and blood pressure are controlled and mild postural hypotension and nasal stuffiness appear; doses up to about 1 mg/kg per day are used. Doxazosin, a selective alpha-1 blocker, is an alternative (for example starting at 2 mg once daily, titrated up to 16 mg or more daily) that is cheaper, more widely available and causes less postoperative hypotension; in the PRESCRIPT randomised trial the primary outcome (time spent outside the target blood pressure range during surgery) did not differ significantly between the two, although a composite haemodynamic instability score was somewhat lower with phenoxybenzamine and clinical outcomes were similar.
2. A high-sodium diet and generous fluid intake from the second or third day of alpha blockade to re-expand the contracted plasma volume and limit postoperative hypotension; intravenous saline the night before surgery is often added.
3. Beta blockade only after adequate alpha blockade, and only if there is tachycardia or arrhythmia (for example propranolol or a cardioselective agent such as bisoprolol). Beta blockade alone removes beta-2 vasodilatation in muscle beds and leaves alpha-mediated vasoconstriction unopposed, which can cause a hypertensive crisis and acute heart failure.
4. Calcium channel blockers (for example nifedipine or amlodipine) can be added if blood pressure remains uncontrolled, or used where alpha blockers are not tolerated.
5. Metyrosine, which inhibits catecholamine synthesis, is used in some centres for large or metastatic tumours, but it is expensive and rarely available.

Typical targets (Endocrine Society 2014) are a seated blood pressure below 130/80 mmHg, a standing systolic pressure above 90 mmHg, and a heart rate of 60–70 per minute seated and 70–80 per minute standing. Echocardiography should be performed in patients with long-standing hypertension or suspected cardiomyopathy.`,
        },
        {
          title: 'Intraoperative and postoperative care',
          content: `The anaesthetist should have short-acting drugs ready: sodium nitroprusside, phentolamine (1–5 mg intravenous boluses), glyceryl trinitrate, magnesium sulphate and nicardipine for hypertension, esmolol for tachycardia, and noradrenaline and vasopressin for hypotension. Invasive arterial monitoring is mandatory and central venous access is usually established. The surgeon handles the tumour gently and communicates with the anaesthetist before mobilising it and before dividing the adrenal vein. Early ligation of the vein reduces catecholamine release but is not mandatory if it is technically difficult.

After the vein is ligated, catecholamine levels fall abruptly, and the vasodilated, down-regulated circulation (with residual phenoxybenzamine) may collapse. The first response is to stop the vasodilators and give rapid intravenous fluid; vasopressors are added if pressure does not recover.

The second postoperative hazard is **rebound hypoglycaemia**: catecholamines suppress insulin secretion, and when they disappear insulin rises abruptly. Capillary glucose should be checked frequently (for example hourly at first) for the first 24–48 hours, and dextrose given as needed. Other postoperative problems are persistent hypertension (residual tumour, missed second tumour, essential hypertension or fluid overload) and adrenal insufficiency after bilateral or cortical-sparing surgery.

Plasma or urinary metanephrines are measured a few weeks after surgery (commonly 2–6 weeks) to confirm cure, and then annually. The Endocrine Society advises lifelong annual testing; European guidance suggests at least ten years for low-risk sporadic tumours and lifelong follow-up for hereditary or high-risk disease, because recurrence and metachronous tumours can occur many years later.`,
        },
        {
          title: 'Metastatic disease and crisis',
          content: `Metastatic PPGL is treated by a multidisciplinary team. Options include cytoreductive surgery to reduce catecholamine load, 131I-MIBG or peptide receptor radionuclide therapy (177Lu-DOTATATE) for tumours that take up the tracer, chemotherapy (cyclophosphamide, vincristine and dacarbazine), tyrosine kinase inhibitors such as sunitinib, and local treatments for bone metastases. Survival is very variable and may be long.

A **phaeochromocytoma crisis** (severe hypertension or hypotension, shock, cardiomyopathy, pulmonary oedema, multiorgan failure, sometimes after spontaneous tumour haemorrhage) is managed in critical care with intravenous phentolamine or nitroprusside, cautious fluids and organ support, followed by alpha blockade and surgery when the patient is stable. Emergency adrenalectomy in an unprepared patient carries a high mortality and is avoided where possible.`,
        },
      ],
    },
    {
      title: 'Adrenocortical carcinoma and other masses',
      content: `Adrenocortical carcinoma (ACC) is a rare and aggressive malignancy, with an incidence of the order of one or two per million per year. It has a bimodal age distribution, with a small peak in early childhood and a larger peak in the fourth and fifth decades, and is slightly more common in women. Most cases are sporadic; hereditary associations include Li–Fraumeni syndrome (TP53), Lynch syndrome, MEN1, Beckwith–Wiedemann syndrome and familial adenomatous polyposis.

About half to two-thirds of ACCs are functional. The commonest picture is rapidly developing Cushing syndrome, often combined with androgen excess (hirsutism, acne, deepening voice, clitoromegaly and amenorrhoea in women); feminisation in men and aldosterone excess are rare. Non-functioning tumours present with abdominal or flank pain, a palpable mass, weight loss, or as incidentalomas. Mixed secretion of cortisol and androgens, or of steroid precursors, strongly suggests carcinoma rather than adenoma.`,
      subsections: [
        {
          title: 'Evaluation and staging',
          content: `Every patient with suspected ACC needs a complete hormonal work-up (cortisol, androgens, oestradiol in men, steroid precursors, aldosterone–renin ratio if hypertensive) and exclusion of phaeochromocytoma before any intervention, plus CT of the chest, abdomen and pelvis or FDG PET-CT. Biopsy is avoided when resection is planned, because of tumour seeding and capsular breach.

Histological diagnosis uses the **Weiss score** (nine criteria including high nuclear grade, mitotic rate, atypical mitoses, necrosis and capsular, venous and sinusoidal invasion; a score of 3 or more indicates carcinoma). The Ki-67 proliferation index is the main prognostic marker.

| ENSAT stage | Definition |
| --- | --- |
| I | Tumour 5 cm or less, confined to the adrenal |
| II | Tumour over 5 cm, confined to the adrenal |
| III | Infiltration of surrounding tissue, regional lymph node metastases, or tumour thrombus in the renal vein or IVC |
| IV | Distant metastases |

Prognosis falls steeply with stage: most patients with stage I disease survive five years, but survival in stage IV disease is poor, with a minority alive at five years.`,
        },
        {
          title: 'Treatment of ACC',
          content: `Complete (R0) resection by an experienced surgeon is the only potentially curative treatment and the strongest determinant of survival. The ESE/ENSAT 2018 guideline recommends **open** adrenalectomy for tumours with suspected invasion, and allows laparoscopic resection only for small tumours (up to about 6 cm) without evidence of invasion, in experienced hands, provided oncological principles are followed. Principles of resection:
- En bloc removal of the tumour with the surrounding periadrenal fat, without breaching the capsule.
- Resection of involved adjacent organs (kidney, spleen, liver segment, pancreatic tail, diaphragm) when needed for clearance.
- Locoregional lymphadenectomy.
- Removal of IVC or renal vein thrombus, which may need vascular or cardiopulmonary bypass support.

**Adjuvant mitotane** (an adrenolytic drug) is recommended for patients at high risk of recurrence (stage III, R1 resection, or Ki-67 over 10%), guided by plasma levels; the ADIUVO trial found no clear benefit in low- to intermediate-risk patients. Mitotane causes adrenal insufficiency, so glucocorticoid replacement (often at higher than usual doses) is required. Advanced disease is treated with mitotane plus etoposide, doxorubicin and cisplatin (EDP-M), the regimen supported by the FIRM-ACT trial, with radiotherapy to the tumour bed or metastases in selected cases. Recurrence is common, so follow-up imaging continues for years.`,
        },
        {
          title: 'Other adrenal masses',
          content: `| Lesion | Key features | Management |
| --- | --- | --- |
| Myelolipoma | Mature fat and marrow elements; negative HU on CT | Observe; resect if large, symptomatic or bleeding |
| Adrenal cyst or pseudocyst | Fluid density, thin wall; pseudocysts follow haemorrhage | Observe if simple; resect if large, symptomatic or complex |
| Metastasis | Known primary (lung, breast, kidney, melanoma, gastrointestinal); often bilateral | Treat the primary; adrenalectomy for isolated metastasis in selected patients |
| Adrenal haemorrhage | Sepsis (Waterhouse–Friderichsen), anticoagulation, trauma, antiphospholipid syndrome | Supportive care; treat adrenal insufficiency if bilateral |
| Infection (tuberculosis, histoplasmosis) | Bilateral enlargement, later calcification, adrenal insufficiency | Antimicrobial treatment and steroid replacement |
| Ganglioneuroma | Benign neural tumour in young adults, low attenuation | Resection if diagnosis uncertain or symptomatic |
| Neuroblastoma | Childhood tumour of adrenal medulla or sympathetic chain | Paediatric oncology (see companion article) |

**Tuberculosis** deserves emphasis in Nigeria. It remains an important cause of primary adrenal insufficiency in Africa: bilateral adrenal enlargement in a patient with weight loss, hyperpigmentation, hypotension and hyponatraemia should prompt a short Synacthen test (or at least a morning cortisol), immediate glucocorticoid replacement if insufficiency is suspected, and investigation for TB. HIV-associated opportunistic infections can also involve the adrenals. Remember that rifampicin accelerates cortisol metabolism, so replacement doses often need to be increased when TB treatment starts.`,
        },
      ],
    },
    {
      title: 'Adrenalectomy and perioperative care',
      content: `Since Gagner and colleagues reported laparoscopic adrenalectomy in 1992, minimally invasive surgery has become the standard approach for most benign adrenal tumours, with less pain, shorter stay and fewer wound complications than open surgery. Open surgery remains appropriate for suspected or proven carcinoma, large tumours with features of invasion, and when laparoscopic expertise or equipment is not available. In many Nigerian centres open adrenalectomy is still performed safely, and it is better to do a careful open operation than an unsafe laparoscopic one.`,
      subsections: [
        {
          title: 'Choice of approach',
          content: `| Approach | Best suited for | Advantages | Limitations |
| --- | --- | --- | --- |
| Lateral transperitoneal laparoscopic | Most benign tumours up to about 6–8 cm | Familiar anatomy, large working space | Needs mobilisation of liver or spleen and colon |
| Posterior retroperitoneoscopic | Small to moderate tumours, previous abdominal surgery, bilateral disease | Direct access, no bowel mobilisation | Small space, less familiar view, difficult with obesity |
| Open anterior (subcostal or chevron) | Carcinoma, very large or invasive tumours, bilateral exploration | Wide access, vascular control | Larger wound, longer recovery |
| Thoracoabdominal | Very large right-sided tumours with IVC involvement | Excellent exposure of IVC and liver | Pulmonary morbidity |
| Open posterior | Small tumours in thin patients (historical) | Avoids peritoneum | Limited exposure; largely replaced by retroperitoneoscopy |

**Partial (cortical-sparing) adrenalectomy** is considered for bilateral hereditary phaeochromocytomas (MEN2, VHL) to avoid lifelong steroid dependence, accepting a risk of recurrence in the remnant.`,
        },
        {
          title: 'Operative steps',
          content: `**Right lateral transperitoneal adrenalectomy**: the patient is placed in the lateral decubitus position with the table flexed. The right triangular ligament is divided so that the right lobe of the liver can be retracted medially and upwards. The lateral border of the IVC is identified and followed upwards; the short right adrenal vein is dissected, clipped and divided early with great care. The gland is then mobilised from the kidney and diaphragm, keeping dissection in the periadrenal fat and avoiding grasping the gland itself, which is friable and bleeds.

**Left lateral transperitoneal adrenalectomy**: the splenic flexure is mobilised and the splenorenal (lienorenal) ligament divided so that the spleen and pancreatic tail fall medially. The left adrenal vein is identified at its junction with the left renal vein, usually with the inferior phrenic vein joining it, clipped and divided. The gland is mobilised from its lateral and superior attachments.

The specimen is removed intact in a retrieval bag; fragmentation of an adrenal tumour risks seeding and a missed diagnosis of carcinoma.`,
        },
        {
          title: 'Complications of adrenalectomy',
          content: `- **Haemorrhage** from the IVC, adrenal vein, renal vein, liver or spleen, the main reason for conversion to open surgery.
- **Injury to adjacent organs**: pancreatic tail (leading to pancreatic fistula), spleen, liver, colon, kidney and diaphragm (pneumothorax).
- **Haemodynamic instability** during phaeochromocytoma resection.
- **Adrenal insufficiency** after resection of a cortisol-secreting tumour or bilateral adrenalectomy.
- **Hyperkalaemia** after adrenalectomy for primary aldosteronism.
- **Hypoglycaemia** after phaeochromocytoma resection.
- **Venous thromboembolism**, wound infection and incisional hernia, particularly in Cushing syndrome.
- Recurrence or persistent disease, including peritoneal carcinomatosis after capsular rupture of a carcinoma.`,
        },
        {
          title: 'Glucocorticoid cover and adrenal crisis',
          content: `Glucocorticoid cover is needed for adrenalectomy in patients with Cushing syndrome or mild autonomous cortisol secretion, for bilateral adrenalectomy, and for patients on long-term exogenous steroids. Regimens vary between centres; a common approach is hydrocortisone 100 mg intravenously at induction, then 50 mg intravenously or intramuscularly every 6 hours (or 200 mg per 24 hours by infusion) for the first day, tapering over a few days to oral maintenance (for example hydrocortisone 15–25 mg per day in two or three divided doses, the largest dose on waking). The patient is taught sick-day rules (double the oral dose during febrile illness), carries a steroid card and has injectable hydrocortisone available. Recovery of the axis is checked months later with a morning cortisol or Synacthen test before weaning. Fludrocortisone is added after bilateral adrenalectomy.

**Adrenal crisis** presents with hypotension or shock, vomiting, abdominal pain, confusion, fever, hyponatraemia, hyperkalaemia and hypoglycaemia. Management (Society for Endocrinology emergency guidance) is:
1. Hydrocortisone 100 mg intravenously or intramuscularly immediately, without waiting for test results (take blood for cortisol and ACTH first if this causes no delay).
2. Rapid intravenous 0.9% sodium chloride, about 1 L in the first hour, then guided by response.
3. Continue hydrocortisone 200 mg per 24 hours (by continuous infusion or 50 mg every 6 hours).
4. Correct hypoglycaemia with intravenous dextrose and treat the precipitating cause.

At high doses hydrocortisone has sufficient mineralocorticoid activity that fludrocortisone is not needed acutely.`,
        },
      ],
    },
    {
      title: 'Parathyroid anatomy, embryology and calcium physiology',
      content: `Most people have four parathyroid glands, two superior and two inferior, lying on or near the posterior surface of the thyroid. Each normal gland is a small, flat, yellow-brown or tan structure of about 5 × 3 × 1 mm and weighs about 30–50 mg. A normal gland is distinguished from fat (paler, floats), thyroid tissue (redder, firmer) and lymph nodes (greyer, rounder) by colour, its own fine vascular pedicle and its tendency to blanch or bruise when handled. Supernumerary glands occur in a significant minority of people (about one in eight in Akerström's classic autopsy study), and a few have fewer than four.

The glands are supplied mainly by the **inferior thyroid artery**, including the superior glands in most people; the superior glands sometimes receive branches from the superior thyroid artery or an anastomosis between the two. Preserving these fine vessels is the key to avoiding hypoparathyroidism at thyroid and parathyroid surgery.`,
      subsections: [
        {
          title: 'Embryology and ectopic glands',
          content: `| Feature | Superior parathyroid | Inferior parathyroid |
| --- | --- | --- |
| Origin | Fourth pharyngeal pouch | Third pharyngeal pouch (with the thymus) |
| Length of descent | Short | Long, with the thymus |
| Usual position | Posterior thyroid, near cricothyroid junction, above the inferior thyroid artery | Near the lower pole, below the inferior thyroid artery, often in the thyrothymic ligament |
| Relation to recurrent laryngeal nerve | Dorsal (posterior) to the nerve | Ventral (anterior) to the nerve |
| Position variability | Fairly constant | Highly variable |
| Common ectopic sites | Tracheo-oesophageal groove, retro-oesophageal, retropharyngeal, posterior mediastinum | Thymus, anterior mediastinum, carotid sheath, intrathyroidal, undescended near the angle of the mandible |

The paradox is worth remembering: the inferior glands come from the higher (third) pouch, but travel further because they descend with the thymus. Ectopic inferior adenomas are therefore found in the thymus and anterior mediastinum, whereas enlarged superior glands tend to fall backwards and downwards into the tracheo-oesophageal groove and posterior mediastinum. True intrathyroidal glands are uncommon.`,
        },
        {
          title: 'Calcium homeostasis',
          content: `Total serum calcium is normally about 2.2–2.6 mmol/L, of which about half is ionised (the physiologically active fraction), about 40% is bound to albumin and the rest is complexed. Because albumin binds calcium, total calcium must be corrected for albumin; a commonly used formula is:

Corrected calcium (mmol/L) = measured calcium + 0.02 × (40 − albumin in g/L)

Ionised calcium is more accurate when available, especially in critically ill patients and in acid–base disturbance (alkalosis lowers ionised calcium).

**Parathyroid hormone (PTH)** is secreted in response to a fall in ionised calcium sensed by the calcium-sensing receptor (CaSR) on parathyroid cells. PTH raises serum calcium by:
- Increasing bone resorption through osteoclast activation (indirectly, via osteoblast RANKL).
- Increasing calcium reabsorption in the distal renal tubule.
- Decreasing phosphate reabsorption in the proximal tubule (phosphaturia).
- Stimulating renal 1-alpha-hydroxylase, which produces calcitriol (1,25-dihydroxyvitamin D), which increases intestinal calcium and phosphate absorption.

PTH has a half-life of only a few minutes, which is the physiological basis of intraoperative PTH monitoring. Calcitonin from thyroid C cells lowers calcium but has little role in normal human calcium balance; it is clinically important as the tumour marker for medullary thyroid carcinoma.`,
        },
      ],
    },
    {
      title: 'Primary hyperparathyroidism',
      content: `Primary hyperparathyroidism (PHPT) is inappropriate, autonomous secretion of PTH by one or more parathyroid glands, causing hypercalcaemia. Together with malignancy it accounts for most cases of hypercalcaemia: PHPT is the commonest cause in ambulant outpatients, and malignancy the commonest cause in hospital inpatients. In high-income countries, where calcium is measured routinely, PHPT is common, affecting a few per thousand adults, with a female-to-male ratio of about 3:1 and a peak after the menopause; most patients are now diagnosed with few or no symptoms. In Nigeria and much of Africa, where routine biochemical screening is less common, reported patients more often present with advanced, symptomatic bone and renal disease and with large adenomas.

Risk factors include previous neck irradiation, long-term lithium therapy and hereditary syndromes.`,
      subsections: [
        {
          title: 'Pathology',
          content: `| Pathology | Approximate frequency | Implication |
| --- | --- | --- |
| Single adenoma | About 80–85% | Focused excision cures |
| Multigland hyperplasia | About 10–15% | Subtotal or total parathyroidectomy; suspect hereditary disease |
| Double adenoma | A few per cent | Bilateral exploration or ioPTH needed to detect |
| Parathyroid carcinoma | Under 1% | En bloc resection |

Hyperplasia predominates in hereditary syndromes (MEN1, MEN2A), in lithium-associated disease and in secondary hyperparathyroidism.`,
        },
        {
          title: 'Clinical features',
          content: `The classic mnemonic is "**bones, stones, abdominal groans, psychic moans and fatigue overtones**":
- **Bones**: bone pain, osteoporosis (cortical bone, such as the distal radius, is particularly affected), fragility fractures and, in advanced disease, osteitis fibrosa cystica with subperiosteal resorption of the radial borders of the middle phalanges, "salt and pepper" skull, loss of the lamina dura around the teeth, and brown tumours (giant cell lesions that can be mistaken for malignant bone tumours, a classic diagnostic trap).
- **Stones**: nephrolithiasis, nephrocalcinosis, polyuria and polydipsia (nephrogenic diabetes insipidus), and progressive renal impairment.
- **Abdominal groans**: constipation, nausea, peptic ulcer disease and acute pancreatitis.
- **Psychic moans**: depression, poor concentration, memory impairment, lethargy and, in severe hypercalcaemia, confusion and coma.
- **Other**: hypertension, proximal muscle weakness, band keratopathy, chondrocalcinosis and pseudogout, and shortened QT interval.

Many "asymptomatic" patients in fact have subtle neurocognitive symptoms, fatigue and reduced bone density that improve after surgery.`,
        },
        {
          title: 'Biochemical diagnosis',
          content: `The diagnosis is biochemical: **hypercalcaemia with a raised or inappropriately normal PTH**. In a patient with hypercalcaemia, PTH should be suppressed; a PTH in the upper half of the normal range is therefore abnormal. Serum phosphate is often low or low-normal. Other essential tests:
- **25-hydroxyvitamin D**: vitamin D deficiency is common, worsens bone disease, raises PTH and increases the risk of postoperative hungry bone; it should be repleted cautiously before surgery.
- **Creatinine and eGFR**.
- **24-hour urinary calcium and creatinine**, to detect hypercalciuria and to calculate the **calcium/creatinine clearance ratio**, which identifies familial hypocalciuric hypercalcaemia (FHH).
- **Bone density** (DXA at lumbar spine, hip and distal one-third radius) and **renal imaging** for stones or nephrocalcinosis.

**FHH** is an autosomal dominant disorder of the calcium-sensing receptor (usually CASR) that causes lifelong mild hypercalcaemia, normal or mildly raised PTH and low urinary calcium. A calcium/creatinine clearance ratio below 0.01 strongly suggests FHH. It is benign and parathyroidectomy does not cure it, so it must be excluded before operating, especially in young patients and those with a family history of hypercalcaemia or failed neck exploration.

**Normocalcaemic PHPT** describes a persistently raised PTH with normal (albumin-corrected and ionised) calcium after all secondary causes (vitamin D deficiency, renal impairment, thiazides, lithium, malabsorption) have been excluded.`,
        },
        {
          title: 'Differential diagnosis of hypercalcaemia',
          content: `| PTH level | Causes | Clues |
| --- | --- | --- |
| Raised or inappropriately normal | Primary hyperparathyroidism; tertiary hyperparathyroidism; FHH; lithium | Low urinary calcium in FHH; renal transplant or dialysis in tertiary disease |
| Suppressed | Humoral hypercalcaemia of malignancy (PTHrP: squamous cancers, renal, breast) | Rapid onset, very high calcium, sick patient |
| Suppressed | Osteolytic metastases, multiple myeloma | Bone pain, anaemia, raised globulins, paraprotein |
| Suppressed | Granulomatous disease (sarcoidosis, tuberculosis, lymphoma) | Raised calcitriol; chest radiograph changes |
| Suppressed | Vitamin D or vitamin A excess, milk–alkali syndrome | Drug and supplement history |
| Suppressed | Thyrotoxicosis, adrenal insufficiency, immobilisation, thiazides | Clinical context |

Measuring PTH is therefore the single most useful step: it divides hypercalcaemia into PTH-mediated and non-PTH-mediated causes.`,
        },
        {
          title: 'Indications for parathyroidectomy',
          content: `Parathyroidectomy is the only cure for PHPT and is indicated for all patients with symptoms or complications. For **asymptomatic** patients, the Fifth International Workshop (2022) recommends surgery if any of the following is present:
- Serum calcium more than 0.25 mmol/L (1 mg/dL) above the upper limit of normal.
- Skeletal involvement: T-score of −2.5 or less at the lumbar spine, total hip, femoral neck or distal one-third radius, or a vertebral fracture on imaging.
- Renal involvement: eGFR below 60 mL/min, nephrolithiasis or nephrocalcinosis on imaging, or hypercalciuria (above about 250 mg per day in women and 300 mg per day in men).
- Age under 50 years.

Surgery is also reasonable for patients who cannot or will not be followed up, which is a common situation in our practice. The American Association of Endocrine Surgeons (2016) goes further and advises that surgery be considered for all patients with PHPT who are fit, because it is cost-effective and improves bone and possibly neurocognitive outcomes.

For those who do not have surgery, management includes adequate hydration, normal dietary calcium (not restriction), vitamin D repletion, avoidance of thiazides and lithium, bisphosphonates or denosumab for bone protection, cinacalcet to lower calcium, and monitoring of calcium, renal function and bone density.`,
        },
      ],
    },
    {
      title: 'Localisation and parathyroidectomy',
      content: `Localisation studies are **not diagnostic tests**. They are used only after the biochemical diagnosis is made and the decision to operate has been taken, to plan the operation. A negative scan does not mean the patient does not have PHPT, and a positive scan in a patient without a biochemical diagnosis means nothing. An experienced surgeon performing bilateral neck exploration cures most patients even without any preoperative imaging.`,
      subsections: [
        {
          title: 'Localisation studies',
          content: `| Study | Principle | Strengths | Weaknesses |
| --- | --- | --- | --- |
| Neck ultrasound | Hypoechoic oval mass behind thyroid, polar feeding vessel | Cheap, available, no radiation, assesses thyroid nodules | Operator-dependent; misses retro-oesophageal and mediastinal glands |
| 99mTc-sestamibi scintigraphy with SPECT-CT | Delayed washout from mitochondria-rich adenoma | Detects ectopic and mediastinal glands | Less sensitive for hyperplasia and small or double adenomas; thyroid nodules can mimic |
| 4D-CT | Arterial enhancement and rapid washout | High sensitivity, good anatomical detail, useful for reoperation | Radiation dose to the neck |
| 18F-fluorocholine PET-CT | Increased phospholipid turnover | Very sensitive, including multigland disease | Limited availability, cost |
| MRI | T2-bright lesion | No radiation | Lower resolution, motion artefact |
| Selective venous sampling for PTH | PTH gradient | Reoperation when imaging fails | Invasive, specialist centres only |

Concordant ultrasound and sestamibi identifying the same single gland predicts a single adenoma in the large majority of cases and permits a focused operation.`,
        },
        {
          title: 'Operative strategy',
          content: `**Focused (minimally invasive) parathyroidectomy** is used when imaging is concordant for a single gland. Through a small incision over the localised gland, the adenoma is excised and, ideally, cure is confirmed with intraoperative PTH (ioPTH).

**Bilateral neck exploration** remains the gold standard and is indicated when localisation is negative or discordant, when multigland disease is suspected (MEN1, lithium, secondary disease, FHH excluded but family history positive), when ioPTH does not fall appropriately, and when thyroid surgery is needed at the same time.

**Intraoperative PTH monitoring** exploits the short half-life of PTH. Blood is sampled before incision, before excision and at intervals after excision. The most widely used criterion (the Miami criterion) is a fall of more than 50% from the highest pre-incision or pre-excision value at 10 minutes after excision, which predicts cure in the great majority of patients. Some surgeons also require the level to fall into the normal range. Failure to fall means another abnormal gland is present and exploration must continue.

Where ioPTH is not available, a sound approach is bilateral exploration with identification of all four glands, removal of only the enlarged gland or glands, frozen section confirmation of parathyroid tissue when needed, and a PTH level the next morning.`,
        },
        {
          title: 'Bilateral exploration: the steps',
          content: `1. A low transverse (Kocher) collar incision is made in a skin crease, with subplatysmal flaps raised.
2. The strap muscles are separated in the midline and the thyroid lobe is mobilised medially, dividing the middle thyroid vein.
3. The recurrent laryngeal nerve and the inferior thyroid artery are identified; the nerve is preserved throughout and its relationship to each gland noted.
4. The superior gland is sought posterior to the upper thyroid at the level of the cricoid cartilage, dorsal to the nerve and above the artery.
5. The inferior gland is sought near the lower pole, ventral to the nerve, often within the thyrothymic ligament.
6. The procedure is repeated on the other side, and all glands are inspected and their size compared.
7. If a gland is missing, search systematically: the thyrothymic ligament and cervical thymus (cervical thymectomy), the tracheo-oesophageal groove and retro-oesophageal space, the carotid sheath up to the angle of the mandible, and the thyroid itself (intraoperative ultrasound; ipsilateral thyroid lobectomy as a last resort).
8. Sternotomy is not performed at the first operation; if the gland is not found, close, re-image and plan a later procedure.

For **multigland hyperplasia**, the options are subtotal parathyroidectomy (removing three and a half glands, leaving a well-vascularised remnant of about 50 mg marked with a clip or non-absorbable suture) or total parathyroidectomy with autotransplantation of small fragments into the sternocleidomastoid or the forearm (brachioradialis) muscle, plus transcervical thymectomy. Cryopreservation of tissue, where available, allows later autotransplantation if the patient becomes hypoparathyroid.`,
        },
        {
          title: 'Complications of parathyroid surgery',
          content: `- **Hypocalcaemia**: transient hypocalcaemia from suppression of the remaining normal glands is common; permanent hypoparathyroidism is uncommon after single-gland surgery but more frequent after subtotal or total parathyroidectomy and reoperation.
- **Hungry bone syndrome**: see below.
- **Recurrent laryngeal nerve injury** (hoarseness, aspiration; bilateral injury causes stridor and airway obstruction) and external branch of the superior laryngeal nerve injury (loss of voice power and pitch).
- **Neck haematoma**: a surgical emergency that can obstruct the airway; open the wound at the bedside if the airway is threatened.
- **Persistent hyperparathyroidism**: failure to achieve normocalcaemia within six months of surgery, usually from a missed adenoma, unrecognised multigland disease or an ectopic gland.
- **Recurrent hyperparathyroidism**: hypercalcaemia returning after six months of normocalcaemia, suggesting hyperplasia, hereditary disease, parathyromatosis or carcinoma.

Reoperation is more difficult and more dangerous; it requires confirmation of the diagnosis (including exclusion of FHH), review of the operative and pathology records, and at least two concordant localisation studies before re-exploration.`,
        },
        {
          title: 'Hungry bone syndrome',
          content: `Hungry bone syndrome is severe and prolonged hypocalcaemia (often with hypophosphataemia and hypomagnesaemia) after parathyroidectomy, caused by rapid uptake of calcium, phosphate and magnesium into demineralised bone once the PTH drive to bone resorption is removed. It may last weeks to months.

**Risk factors** include a high preoperative alkaline phosphatase, very high PTH, large adenoma weight, osteitis fibrosa cystica and brown tumours, vitamin D deficiency, older age and parathyroidectomy for secondary (renal) hyperparathyroidism. These are exactly the features of the late presentations seen in our practice.

The distinction from postoperative hypoparathyroidism matters:

| Feature | Hungry bone syndrome | Hypoparathyroidism |
| --- | --- | --- |
| Serum PTH | Normal or raised | Low or undetectable |
| Serum phosphate | Low | High or high-normal |
| Serum magnesium | Often low | Usually normal |
| Urinary calcium | Low | Relatively high |
| Alkaline phosphatase | High | Usually normal |

**Prevention**: replete vitamin D before surgery; some centres give calcitriol and oral calcium preoperatively to high-risk patients; measure calcium at least twice daily after surgery.

**Treatment**:
1. Symptomatic hypocalcaemia (tetany, Chvostek or Trousseau signs, seizures, prolonged QT): 10 mL of 10% calcium gluconate (2.25 mmol) diluted and given intravenously over about 10 minutes with cardiac monitoring.
2. Then a continuous calcium gluconate infusion (for example 100 mL of 10% calcium gluconate in 1 L of 0.9% saline or 5% dextrose, run initially at about 50 mL per hour and adjusted to serum calcium), preferably through a large or central vein because extravasation causes tissue necrosis.
3. Oral elemental calcium in high doses (often several grams per day in divided doses) and calcitriol (for example 0.25–1 µg once or twice daily, increased as needed).
4. Correct magnesium, because hypomagnesaemia impairs PTH secretion and action and makes hypocalcaemia refractory.
5. Phosphate replacement is usually avoided unless severe, because it can precipitate calcium phosphate deposition.`,
        },
      ],
    },
    {
      title: 'Secondary and tertiary HPT, carcinoma and crisis',
      content: `Not every patient with a raised PTH has primary disease. Secondary hyperparathyroidism is an appropriate response to low calcium or high phosphate; tertiary hyperparathyroidism is the development of autonomous secretion after long-standing secondary stimulation. Parathyroid carcinoma and hypercalcaemic crisis are uncommon but dangerous, and the surgeon must recognise them early.`,
      subsections: [
        {
          title: 'Secondary hyperparathyroidism',
          content: `The commonest cause is **chronic kidney disease**: reduced phosphate excretion, reduced calcitriol production, skeletal resistance to PTH and reduced CaSR expression together drive parathyroid hyperplasia, which becomes nodular and increasingly autonomous. Vitamin D deficiency and malabsorption (including after bariatric surgery) are other causes.

| Condition | Serum calcium | Serum phosphate | PTH |
| --- | --- | --- | --- |
| Primary hyperparathyroidism | High | Low or normal | High or inappropriately normal |
| Secondary HPT (CKD) | Low or normal | High | High |
| Secondary HPT (vitamin D deficiency) | Low or normal | Low | High |
| Tertiary hyperparathyroidism | High | Variable | Very high |
| Hypoparathyroidism | Low | High | Low |
| Malignancy (PTHrP) | High | Low or normal | Suppressed |

Medical management (KDIGO 2017) comprises phosphate control (diet and binders), vitamin D repletion, active vitamin D analogues and calcimimetics (cinacalcet, etelcalcetide). **Parathyroidectomy** is indicated for severe hyperparathyroidism refractory to medical therapy, especially with hypercalcaemia, uncontrollable hyperphosphataemia, calciphylaxis, severe bone pain or fractures, intractable pruritus or progressive vascular calcification, or when medical therapy is unavailable or unaffordable, which is often the case in our dialysis population. The operation is subtotal parathyroidectomy or total parathyroidectomy with or without autotransplantation, with transcervical thymectomy; severe hungry bone syndrome is common afterwards and should be anticipated.`,
        },
        {
          title: 'Tertiary hyperparathyroidism',
          content: `Tertiary hyperparathyroidism usually follows successful renal transplantation, when the hyperplastic glands continue to secrete PTH despite restoration of renal function, causing hypercalcaemia that may damage the graft. Many cases resolve within the first year. Parathyroidectomy is indicated for persistent hypercalcaemia beyond about a year, severe or symptomatic hypercalcaemia, deteriorating graft function attributed to hypercalcaemia, nephrolithiasis or bone disease. Because all glands are usually involved, subtotal parathyroidectomy is the typical operation, although some surgeons remove only the clearly enlarged glands with ioPTH guidance.`,
        },
        {
          title: 'Parathyroid carcinoma',
          content: `Parathyroid carcinoma causes under 1% of PHPT. It should be suspected when there is:
- Very high calcium (often above 3.5 mmol/L) and very high PTH (several times the upper limit).
- A palpable neck mass (rare with adenomas).
- Hoarseness from recurrent laryngeal nerve invasion.
- Concurrent severe bone and renal disease.
- A family history of hyperparathyroidism–jaw tumour syndrome (CDC73 mutation).

At operation the tumour is typically large, firm, grey-white and adherent to surrounding structures. The correct operation is **en bloc resection** of the tumour with the ipsilateral thyroid lobe and any adherent tissue (strap muscles, and the recurrent laryngeal nerve only if it is directly invaded), avoiding capsular rupture, which causes local recurrence and parathyromatosis. Central compartment node dissection is added if nodes are involved. Fine-needle aspiration is avoided because of seeding. Recurrence is common; morbidity and death usually result from uncontrollable hypercalcaemia rather than tumour bulk, and repeated resection of recurrences and metastases, together with calcimimetics, bisphosphonates and denosumab, is the mainstay of treatment.`,
        },
        {
          title: 'Hypercalcaemic crisis',
          content: `Severe hypercalcaemia (usually above 3.5 mmol/L) presents with dehydration, polyuria, vomiting, abdominal pain, confusion progressing to coma, acute kidney injury, pancreatitis and arrhythmias. Management:
1. **Rehydration** with intravenous 0.9% sodium chloride, typically several litres over the first 24 hours (for example 3–6 L) according to age, cardiac and renal status, aiming for a good urine output. Hypercalcaemia causes nephrogenic diabetes insipidus and vomiting, so these patients are always volume-depleted.
2. **Bisphosphonate** once rehydration is under way: zoledronic acid 4 mg intravenously over at least 15 minutes, or pamidronate 30–90 mg by slow infusion according to severity, with dose adjustment for renal function. The effect begins after 2–4 days.
3. **Calcitonin** (4 IU/kg subcutaneously or intramuscularly every 12 hours) for a rapid but short-lived effect while bisphosphonates take effect; tachyphylaxis develops within about 48 hours.
4. **Denosumab** in patients with renal impairment where bisphosphonates are contraindicated, and **glucocorticoids** for granulomatous disease and lymphoma.
5. **Haemodialysis** with a low-calcium dialysate for refractory hypercalcaemia or renal failure.
6. **Definitive treatment** of the cause: urgent parathyroidectomy once the patient is stabilised in PTH-mediated crisis.

Loop diuretics are no longer routine; they are used only to treat fluid overload after rehydration, because they worsen dehydration if given early. Thiazides are contraindicated.`,
        },
      ],
    },
    {
      title: 'Hereditary endocrine syndromes',
      content: `A hereditary syndrome should be suspected in any patient with endocrine disease at a young age, multiple or bilateral tumours, multigland parathyroid disease, recurrent disease, or a family history of endocrine tumours, sudden death or unexplained hypertension. The surgical consequences of a hereditary diagnosis are major: multigland rather than single-gland parathyroid disease, bilateral and recurrent phaeochromocytomas, the order in which tumours are treated, and lifelong surveillance of the patient and screening of relatives.`,
      subsections: [
        {
          title: 'The multiple endocrine neoplasias',
          content: `| Syndrome | Gene | Main components | Surgical points |
| --- | --- | --- | --- |
| MEN1 (Wermer) | MEN1 (menin), chromosome 11q13 | Primary HPT (almost all by middle age), pancreaticoduodenal NETs (gastrinoma, insulinoma), pituitary adenoma (often prolactinoma); also adrenal cortical, thymic and bronchial carcinoids | Multigland HPT: subtotal or total parathyroidectomy with transcervical thymectomy |
| MEN2A (Sipple) | RET proto-oncogene, chromosome 10 | Medullary thyroid carcinoma (virtually all), phaeochromocytoma (about half), primary HPT (a minority); cutaneous lichen amyloidosis, Hirschsprung disease | Exclude and treat phaeochromocytoma before thyroidectomy; prophylactic thyroidectomy by codon risk |
| MEN2B | RET (most often M918T) | Aggressive early MTC, phaeochromocytoma, mucosal neuromas, marfanoid habitus, intestinal ganglioneuromatosis; no HPT | Thyroidectomy in the first year of life for known carriers |
| MEN4 | CDKN1B | MEN1-like phenotype | As for MEN1 |

In MEN1 the hyperparathyroidism is due to asymmetrical hyperplasia of all glands, often with supernumerary and intrathymic glands; focused excision of the largest gland leads to persistent or early recurrent disease. The usual operation is **subtotal (three and a half gland) parathyroidectomy** or total parathyroidectomy with autotransplantation, both with **transcervical thymectomy**. Treating hyperparathyroidism in MEN1 also lowers gastrin levels in patients with gastrinoma.

In MEN2 the cardinal rule is that **phaeochromocytoma must be excluded biochemically before any operation**, including thyroidectomy, and treated first if present. The American Thyroid Association (2015) stratifies RET mutations into highest, high and moderate risk to guide the timing of prophylactic thyroidectomy.`,
        },
        {
          title: 'Other hereditary syndromes',
          content: `| Syndrome | Gene | Endocrine features | Other features |
| --- | --- | --- | --- |
| Von Hippel–Lindau | VHL | Phaeochromocytoma (often bilateral, noradrenergic), pancreatic NETs | Retinal and CNS haemangioblastomas, clear cell renal carcinoma, pancreatic and renal cysts |
| Neurofibromatosis type 1 | NF1 | Phaeochromocytoma (adrenergic) | Café-au-lait macules, neurofibromas, axillary freckling, Lisch nodules |
| Hereditary paraganglioma syndromes | SDHA, SDHB, SDHC, SDHD, SDHAF2 | Paragangliomas of head, neck, thorax and abdomen; SDHB has the highest metastatic risk | Gastrointestinal stromal tumours, renal carcinoma |
| Hyperparathyroidism–jaw tumour | CDC73 (parafibromin) | Primary HPT, often a single adenoma, with high carcinoma risk | Ossifying fibromas of the jaw, renal cysts, uterine tumours |
| Familial hypocalciuric hypercalcaemia | CASR (most), GNA11, AP2S1 | Lifelong mild hypercalcaemia, low urinary calcium | Benign; do not operate |
| Carney complex | PRKAR1A | PPNAD causing Cushing syndrome | Cardiac myxomas, spotty skin pigmentation |
| Li–Fraumeni | TP53 | Adrenocortical carcinoma, especially in children | Sarcomas, breast and brain tumours |

Genetic counselling and testing should be offered to patients with PPGL, young patients with PHPT or multigland disease, and all patients with medullary thyroid carcinoma. Where testing is not available locally, a careful three-generation family history and biochemical screening of first-degree relatives remain valuable.`,
        },
      ],
    },
    {
      title: 'Special groups and resource-limited practice',
      content: `Endocrine surgical disease in pregnancy, childhood and old age carries particular risks, and much of what is taught from international guidelines must be adapted to the realities of practice in Nigeria and similar settings.`,
      subsections: [
        {
          title: 'Pregnancy',
          content: `**Phaeochromocytoma in pregnancy** is rare but dangerous: when undiagnosed it carries high maternal and fetal mortality, and it is easily mistaken for pre-eclampsia. Clues are paroxysmal symptoms, hypertension before 20 weeks, marked lability, postural hypotension and absence of proteinuria. Diagnosis uses plasma or urinary metanephrines and MRI without gadolinium; MIBG and other radionuclide studies are avoided. Alpha blockade is started as soon as the diagnosis is made (phenoxybenzamine crosses the placenta and can cause neonatal hypotension; doxazosin is an alternative), with beta blockade only if needed. Laparoscopic adrenalectomy is best performed in the second trimester, ideally before about 24 weeks; if the diagnosis is made later, the patient is kept on alpha blockade and the tumour removed at or after delivery, usually by caesarean section, because labour and vaginal delivery can provoke a crisis.

**PHPT in pregnancy** increases the risk of hyperemesis, nephrolithiasis, pancreatitis, pre-eclampsia, hypercalcaemic crisis, miscarriage and fetal loss, and neonatal hypocalcaemia and tetany (from suppression of the fetal parathyroids). Localisation uses ultrasound; sestamibi and CT are avoided. Parathyroidectomy in the second trimester is recommended for symptomatic patients or those with significant hypercalcaemia. Mild disease may be managed with hydration and close monitoring, with surgery after delivery; the neonate's calcium should be monitored.

**Cushing syndrome and primary aldosteronism** are rare in pregnancy; physiological changes in cortisol, aldosterone and renin make testing difficult, and specialist advice is essential. Spironolactone is avoided because of anti-androgenic effects on the male fetus.`,
        },
        {
          title: 'Children and adolescents',
          content: `- **Adrenal tumours**: adrenocortical tumours in children are more often functional, typically presenting with virilisation, and carcinoma is relatively more common than in adults; TP53 mutation should be sought. Neuroblastoma, the commonest adrenal tumour of infancy, is covered in the paediatric surgery article.
- **Phaeochromocytoma and paraganglioma** in children are more often hereditary, bilateral, multifocal and extra-adrenal; genetic testing is particularly important, and noradrenergic tumours (VHL, SDH) predominate.
- **Hyperparathyroidism** in children and adolescents is uncommon; it should prompt a search for MEN1, HPT–JT and FHH. Neonatal severe hyperparathyroidism (homozygous CASR mutation) needs urgent total parathyroidectomy.
- **MEN2 carriers** undergo prophylactic thyroidectomy at an age determined by the RET codon, with biochemical screening for phaeochromocytoma from childhood in high-risk mutations.`,
        },
        {
          title: 'The elderly',
          content: `Older patients with PHPT often have "silent" disease with osteoporosis, fractures, renal impairment, fatigue and cognitive symptoms wrongly attributed to age. Age is not a contraindication: focused parathyroidectomy can be done under local or regional anaesthesia with a short stay, and fracture risk and quality of life improve. Adrenal incidentalomas are more common with advancing age, and MACS is more likely to be relevant to existing hypertension, diabetes and osteoporosis. Comorbidity, frailty and patient preference must be weighed carefully, but chronological age alone should not deny curative surgery.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Many of the tools described above are scarce in Nigeria. Safe care is still possible with careful clinical method:
- **Biochemistry**: corrected calcium, phosphate, alkaline phosphatase, creatinine and electrolytes are widely available; PTH, metanephrines, ACTH and aldosterone–renin ratio often need send-out laboratories. Plan samples carefully, label them correctly, and use 24-hour urinary metanephrines when plasma testing is unavailable.
- **Imaging**: neck ultrasound by an experienced radiologist or surgeon is the most useful parathyroid localisation test available to most centres; CT is available in most tertiary hospitals. Where sestamibi, 4D-CT and AVS are not available, bilateral neck exploration by an experienced surgeon and careful clinical judgement in primary aldosteronism are reasonable.
- **Drugs**: phenoxybenzamine is often unavailable or expensive; doxazosin or prazosin, supplemented by calcium channel blockers, provide acceptable alpha blockade. Intravenous phentolamine and nitroprusside may be scarce, so plan with the anaesthetist in advance (magnesium sulphate and glyceryl trinitrate are useful alternatives). Ensure adequate stocks of intravenous calcium gluconate, oral calcium, calcitriol and hydrocortisone before parathyroid or adrenal surgery.
- **Surgery**: open adrenalectomy and conventional bilateral neck exploration remain safe, effective operations; laparoscopic and focused surgery should be introduced with mentorship and audit rather than at the expense of patient safety.
- **Pathology**: frozen section confirms parathyroid tissue during exploration; gland weight and size are useful indicators of abnormality.
- **Follow-up**: patients often travel long distances; give clear written instructions on symptoms of hypocalcaemia and adrenal insufficiency, a steroid card and emergency hydrocortisone, and use telephone follow-up where possible.
- **Late presentation**: many patients present with brown tumours, fractures, nephrocalcinosis or crises; expect hungry bone syndrome, prepare for it before surgery, and remember that a "giant cell tumour" of bone should prompt a serum calcium before any orthopaedic or maxillofacial resection.
- **Multidisciplinary care**: endocrinologists, radiologists, anaesthetists, pathologists, nephrologists and surgeons working together improve outcomes, and regional referral of rare tumours (ACC, metastatic PPGL, parathyroid carcinoma) to centres that see them regularly is in the patient's interest.`,
        },
      ],
    },
  ],

  keyPoints: [
    `In endocrine surgery the diagnosis is biochemical first and anatomical second; imaging localises a lesion that biochemistry has proved, and must never be used to make the diagnosis.`,
    `Every adrenal incidentaloma needs a 1 mg overnight dexamethasone suppression test and assessment of malignant potential; a homogeneous mass of 10 HU or less on unenhanced CT is a benign adenoma.`,
    `Adrenal masses should almost never be biopsied, and never before phaeochromocytoma has been excluded biochemically.`,
    `Primary aldosteronism is the commonest curable cause of hypertension; screen with the aldosterone–renin ratio, confirm with a suppression test, and use adrenal vein sampling to identify unilateral disease suitable for adrenalectomy.`,
    `In Cushing syndrome, confirm hypercortisolism first, then measure ACTH: a suppressed ACTH points to the adrenal, while a normal or raised ACTH points to the pituitary or an ectopic source.`,
    `Phaeochromocytoma is diagnosed by plasma free or urinary fractionated metanephrines, and about a third or more are hereditary, so genetic testing is offered to all.`,
    `Alpha blockade for 7–14 days, with volume expansion, must precede surgery for phaeochromocytoma; beta blockade is added only after alpha blockade, never before.`,
    `After phaeochromocytoma removal, expect hypotension (treat with fluids first) and rebound hypoglycaemia (monitor glucose for 24–48 hours).`,
    `After removal of a cortisol-secreting tumour the patient is adrenally insufficient; give glucocorticoid cover, teach sick-day rules and treat suspected adrenal crisis with hydrocortisone 100 mg and saline immediately.`,
    `Adrenocortical carcinoma is cured only by complete open en bloc resection without capsular rupture; adjuvant mitotane is given to high-risk patients.`,
    `Primary hyperparathyroidism is hypercalcaemia with a raised or inappropriately normal PTH; exclude FHH with the calcium/creatinine clearance ratio before operating.`,
    `Single adenoma causes most PHPT; concordant localisation allows focused parathyroidectomy confirmed by a more than 50% fall in ioPTH at 10 minutes, while bilateral exploration remains the gold standard.`,
    `Hungry bone syndrome causes severe hypocalcaemia with low phosphate and normal or high PTH after parathyroidectomy for severe bone disease; treat with intravenous and oral calcium, calcitriol and magnesium.`,
    `In MEN1, hyperparathyroidism is multiglandular and needs subtotal parathyroidectomy with thymectomy; in MEN2, phaeochromocytoma must be excluded and treated before thyroidectomy.`,
  ],

  examTips: [
    `When asked about any endocrine tumour, structure the answer as: confirm hormone excess, localise, prepare medically, operate, and follow up for recurrence and hereditary disease. Examiners reward this sequence.`,
    `Draw the adrenal venous drainage (short right vein into the IVC, left vein into the left renal vein) and the relationship of the superior and inferior parathyroids to the recurrent laryngeal nerve and inferior thyroid artery; labelled diagrams earn marks.`,
    `Explain the "rule of tens" for phaeochromocytoma but then correct it: a third or more are hereditary, and all PPGL have metastatic potential. Showing that you know the update scores highly.`,
    `In vivas on phaeochromocytoma preparation, state the drug, the order (alpha before beta), the duration, volume expansion and the targets, and then describe the intraoperative and postoperative hazards.`,
    `For hypercalcaemia, always start with PTH: it divides the differential diagnosis into PTH-mediated and non-PTH-mediated causes in one step.`,
    `Know the Fifth International Workshop (2022) criteria for surgery in asymptomatic PHPT; candidates who quote calcium, bone, kidney and age criteria accurately stand out.`,
    `Distinguish hungry bone syndrome from hypoparathyroidism using phosphate and PTH; this is a favourite short-answer and OSCE question.`,
    `In Part II, discuss adaptations for Nigerian practice: send-out laboratories, doxazosin when phenoxybenzamine is unavailable, ultrasound-guided or bilateral exploration without sestamibi or ioPTH, and late presentation with brown tumours.`,
  ],

  clinicalPearls: [
    `A "giant cell tumour" of the jaw or a long bone in an adult may be a brown tumour; check the serum calcium and PTH before resecting it.`,
    `Hypertension with a low potassium on a diuretic is not explained by the diuretic until primary aldosteronism has been excluded.`,
    `Rifampicin makes the dexamethasone suppression test falsely positive and increases hydrocortisone requirements; always ask about TB treatment.`,
    `Never prescribe metoclopramide or a beta-blocker alone to a patient with suspected phaeochromocytoma; both can provoke a crisis.`,
    `A blocked phaeochromocytoma patient should have a stuffy nose and mild postural dizziness; if they have neither, the blockade is probably inadequate.`,
    `Unexplained hypotension, vomiting and hyponatraemia on the second day after adrenalectomy for a cortisol-secreting adenoma is adrenal crisis until proved otherwise; give hydrocortisone first and investigate later.`,
    `A normal parathyroid gland is tan, flat and soft; an adenoma is larger, darker, rounder and firmer. Comparing all glands is the art of bilateral exploration.`,
    `If an inferior parathyroid adenoma cannot be found in its usual place, follow the thyrothymic ligament into the thymus before considering anything more radical.`,
    `Severe hypercalcaemia is always accompanied by dehydration; rehydrate before giving any diuretic.`,
  ],

  commonMistakes: [
    `Ordering adrenal or neck imaging before the biochemical diagnosis is established, and then operating on a non-functioning incidentaloma or a thyroid nodule that mimicked a parathyroid adenoma.`,
    `Biopsying an adrenal mass before excluding phaeochromocytoma, which can provoke a hypertensive crisis and seeds carcinoma.`,
    `Starting a beta-blocker before alpha blockade in phaeochromocytoma, causing unopposed alpha vasoconstriction, hypertensive crisis and pulmonary oedema.`,
    `Forgetting perioperative and postoperative glucocorticoid cover after removal of a cortisol-secreting adenoma, leading to postoperative adrenal crisis.`,
    `Operating on familial hypocalciuric hypercalcaemia because the calcium/creatinine clearance ratio was never measured.`,
    `Performing a focused single-gland excision in MEN1 or secondary hyperparathyroidism, where all glands are abnormal, leading to persistent disease.`,
    `Discharging a patient after parathyroidectomy for severe bone disease without daily calcium checks, so that hungry bone syndrome presents as tetany or seizures at home.`,
    `Interpreting the aldosterone–renin ratio while the patient is still on spironolactone, or failing to correct hypokalaemia before testing.`,
    `Treating hypercalcaemic crisis with furosemide before adequate rehydration, worsening dehydration and renal failure.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the adrenal glands and the parathyroid glands.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on the parathyroid glands and the adrenal glands.`,
    `Fassnacht M, Tsagarakis S, Terzolo M, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1–G42.`,
    `Funder JW, Carey RM, Mantero F, et al. The management of primary aldosteronism: case detection, diagnosis, and treatment: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101(5):1889–1916.`,
    `Nieman LK, Biller BMK, Findling JW, et al. The diagnosis of Cushing's syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2008;93(5):1526–1540.`,
    `Lenders JWM, Duh QY, Eisenhofer G, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(6):1915–1942.`,
    `Fassnacht M, Dekkers OM, Else T, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenocortical carcinoma in adults, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2018;179(4):G1–G46.`,
    `Wilhelm SM, Wang TS, Ruan DT, et al. The American Association of Endocrine Surgeons guidelines for definitive management of primary hyperparathyroidism. JAMA Surg. 2016;151(10):959–968.`,
    `Bilezikian JP, Khan AA, Silverberg SJ, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37(11):2293–2314.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) CKD-MBD Update Work Group. KDIGO 2017 clinical practice guideline update for the diagnosis, evaluation, prevention, and treatment of chronic kidney disease–mineral and bone disorder (CKD-MBD). Kidney Int Suppl. 2017;7(1):1–59.`,
    `Thakker RV, Newey PJ, Walls GV, et al. Clinical practice guidelines for multiple endocrine neoplasia type 1 (MEN1). J Clin Endocrinol Metab. 2012;97(9):2990–3011.`,
    `Wells SA Jr, Asa SL, Dralle H, et al. Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma. Thyroid. 2015;25(6):567–610.`,
    `Arlt W; Society for Endocrinology Clinical Committee. Society for Endocrinology endocrine emergency guidance: emergency management of acute adrenal insufficiency (adrenal crisis) in adult patients. Endocr Connect. 2016;5(5):G1–G3.`,
    `Williams TA, Lenders JWM, Mulatero P, et al. Outcomes after adrenalectomy for unilateral primary aldosteronism: an international consensus on outcome measures and analysis of remission rates in an international cohort. Lancet Diabetes Endocrinol. 2017;5(9):689–699.`,
    `Fassnacht M, Terzolo M, Allolio B, et al. Combination chemotherapy in advanced adrenocortical carcinoma. N Engl J Med. 2012;366(23):2189–2197.`,
    `Buitenwerf E, Osinga TE, Timmers HJLM, et al. Efficacy of alpha-blockers on hemodynamic control during pheochromocytoma resection: a randomized controlled trial. J Clin Endocrinol Metab. 2020;105(7):2381–2391.`,
    `Gagner M, Lacroix A, Bolté E. Laparoscopic adrenalectomy in Cushing's syndrome and pheochromocytoma. N Engl J Med. 1992;327(14):1033.`,
    `Akerström G, Malmaeus J, Bergström R. Surgical anatomy of human parathyroid glands. Surgery. 1984;95(1):14–21.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 54-year-old normotensive man has a CT scan for renal colic. It shows a homogeneous, smooth 2.5 cm right adrenal mass with an unenhanced attenuation of −5 HU. Serum potassium is normal and he has no features of Cushing syndrome. What is the most appropriate next step?`,
      options: [
        `Repeat adrenal CT in 6 months and then yearly for 5 years`,
        `CT-guided percutaneous biopsy of the mass`,
        `Overnight 1 mg dexamethasone suppression test`,
        `Laparoscopic right adrenalectomy`,
        `123I-MIBG scintigraphy`,
      ],
      correctAnswer: 2,
      explanation: `An attenuation of 10 HU or less in a homogeneous mass under 4 cm is diagnostic of a benign lipid-rich adenoma, so the remaining question is function. Every incidentaloma needs a 1 mg dexamethasone suppression test to detect autonomous cortisol secretion; the aldosterone–renin ratio is reserved for hypertensive or hypokalaemic patients. Serial imaging is not needed for a clearly benign lesion under the 2023 guideline. Biopsy is not indicated and is dangerous. Surgery without a functional diagnosis is wrong, and MIBG is not a screening test.`,
    },
    {
      id: 'q2',
      question: `A 36-year-old woman has episodic headaches, sweating and palpitations. Blood pressure is 190/110 mmHg and pulse 112 per minute. Plasma normetanephrine and metanephrine are both more than four times the upper limit, and CT shows a 4 cm left adrenal mass. Which drug should be started first?`,
      options: [
        `Phenoxybenzamine or doxazosin`,
        `Propranolol`,
        `Labetalol as the sole agent`,
        `Furosemide`,
        `Metoclopramide for her nausea, then surgery within 48 hours`,
      ],
      correctAnswer: 0,
      explanation: `Alpha blockade with phenoxybenzamine or a selective alpha-1 blocker such as doxazosin, for 7–14 days with volume expansion, is the first step in preparing a patient with phaeochromocytoma. Propranolol given first removes beta-2 vasodilatation and leaves alpha vasoconstriction unopposed, risking crisis. Labetalol has much more beta than alpha activity and is not adequate as sole preparation. Furosemide worsens the volume contraction. Metoclopramide can itself precipitate a phaeochromocytoma crisis, and surgery without preparation is dangerous.`,
    },
    {
      id: 'q3',
      question: `A 48-year-old man has hypertension on three drugs and a serum potassium of 2.9 mmol/L. The aldosterone–renin ratio is raised and a saline infusion test confirms primary aldosteronism. CT shows a 1.2 cm nodule in the left adrenal and a normal right gland. He wants surgery if it would help. What is the next step?`,
      options: [
        `Laparoscopic left adrenalectomy`,
        `Lifelong spironolactone without further testing`,
        `Bilateral adrenalectomy`,
        `Repeat the aldosterone–renin ratio after stopping his drugs`,
        `Adrenal vein sampling`,
      ],
      correctAnswer: 4,
      explanation: `CT cannot reliably tell which gland is secreting, because non-functioning adenomas become common after the age of 35 and bilateral hyperplasia may coexist with an incidental nodule. In a patient over 35 who wants surgery, adrenal vein sampling is needed to prove lateralisation before adrenalectomy. Proceeding straight to left adrenalectomy risks removing the wrong gland. Spironolactone is appropriate only if he declines surgery or disease is bilateral. Bilateral adrenalectomy is never used for primary aldosteronism, and the diagnosis is already confirmed.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old woman with resistant hypertension is referred for screening for primary aldosteronism. Her medications are lisinopril, amlodipine and spironolactone. Her potassium is 3.4 mmol/L. Which drug must be stopped for at least four weeks before the aldosterone–renin ratio can be interpreted reliably?`,
      options: [
        `Amlodipine`,
        `Spironolactone`,
        `Lisinopril`,
        `None, provided the potassium is corrected`,
        `All three, replaced by atenolol`,
      ],
      correctAnswer: 1,
      explanation: `Mineralocorticoid receptor antagonists such as spironolactone raise renin markedly and must be stopped for at least four weeks before the aldosterone–renin ratio is measured. ACE inhibitors and dihydropyridine calcium channel blockers can also raise renin and cause false negatives, but they may be continued if a raised ratio is still found, or replaced by verapamil, hydralazine or doxazosin. Correcting potassium is necessary but not sufficient. Atenolol suppresses renin and would cause false-positive results, so it is not a suitable substitute.`,
    },
    {
      id: 'q5',
      question: `A 39-year-old woman has proximal myopathy, easy bruising and wide abdominal striae. Two 24-hour urinary free cortisol collections are raised and her 08:00 cortisol after 1 mg dexamethasone is 410 nmol/L. Plasma ACTH is undetectable. What is the most appropriate next investigation?`,
      options: [
        `Pituitary MRI`,
        `Inferior petrosal sinus sampling`,
        `High-dose dexamethasone suppression test`,
        `CT of the adrenal glands`,
        `CT of the chest to look for a carcinoid tumour`,
      ],
      correctAnswer: 3,
      explanation: `Hypercortisolism has been confirmed by two tests, and an undetectable ACTH indicates ACTH-independent disease arising in the adrenal, so adrenal CT is the next step to identify an adenoma, carcinoma or bilateral hyperplasia. Pituitary MRI, the high-dose dexamethasone test and inferior petrosal sinus sampling are used to distinguish pituitary from ectopic sources in ACTH-dependent disease, where ACTH is normal or raised. Chest CT seeks an ectopic ACTH source, which would produce a high, not suppressed, ACTH.`,
    },
    {
      id: 'q6',
      question: `A 41-year-old woman had a laparoscopic left adrenalectomy for a cortisol-secreting adenoma 36 hours ago. The drug chart shows no steroids were prescribed. She is now vomiting and confused, with a blood pressure of 78/40 mmHg, sodium 128 mmol/L, potassium 5.4 mmol/L and glucose 3.2 mmol/L. The wound and drain are unremarkable. What is the immediate treatment?`,
      options: [
        `Hydrocortisone 100 mg intravenously and rapid intravenous 0.9% saline`,
        `Noradrenaline infusion and transfer to intensive care`,
        `Urgent CT of the abdomen to look for bleeding`,
        `Oral fludrocortisone 100 µg`,
        `Broad-spectrum intravenous antibiotics for presumed sepsis`,
      ],
      correctAnswer: 0,
      explanation: `After removal of a cortisol-secreting adenoma, the contralateral gland is suppressed and the patient is adrenally insufficient. Hypotension, vomiting, confusion, hyponatraemia, hyperkalaemia and hypoglycaemia without bleeding indicate adrenal crisis; give hydrocortisone 100 mg intravenously and rapid saline immediately, with dextrose for the hypoglycaemia. Vasopressors without steroid are ineffective. CT delays treatment when the drain and wound do not suggest haemorrhage. Fludrocortisone is unnecessary at high hydrocortisone doses and too slow orally. Sepsis should be considered, but steroids come first.`,
    },
    {
      id: 'q7',
      question: `During laparoscopic right adrenalectomy for a well-prepared phaeochromocytoma, the blood pressure falls from 160/95 to 70/40 mmHg immediately after the adrenal vein is clipped. A nitroprusside infusion is running. What is the most appropriate first response?`,
      options: [
        `Give intravenous phentolamine`,
        `Give intravenous esmolol`,
        `Stop the vasodilator and give rapid intravenous fluid, adding a vasopressor if needed`,
        `Convert to open surgery to look for bleeding from the IVC`,
        `Give intravenous hydrocortisone 100 mg`,
      ],
      correctAnswer: 2,
      explanation: `Ligation of the adrenal vein abruptly ends catecholamine release, and the dilated, alpha-blocked circulation collapses. The first actions are to stop vasodilators such as nitroprusside, give rapid fluid and add noradrenaline or vasopressin if pressure does not recover. Phentolamine and esmolol would worsen the hypotension. Haemorrhage must be excluded, but the timing points to catecholamine withdrawal, and conversion is not the first step. Hydrocortisone is needed after bilateral or cortisol-secreting resections, not routinely after unilateral phaeochromocytoma.`,
    },
    {
      id: 'q8',
      question: `Four hours after an uncomplicated adrenalectomy for phaeochromocytoma, a 52-year-old man becomes drowsy, sweaty and difficult to rouse. His blood pressure is 118/72 mmHg and pulse 88 per minute. He received no opioids in recovery. What is the most important immediate action?`,
      options: [
        `Request urgent CT brain for a stroke`,
        `Give intravenous naloxone`,
        `Start a noradrenaline infusion`,
        `Give intravenous hydrocortisone`,
        `Check capillary glucose and give intravenous dextrose if low`,
      ],
      correctAnswer: 4,
      explanation: `Catecholamines suppress insulin secretion; once the tumour is removed, insulin rises abruptly and rebound hypoglycaemia is common in the first hours after surgery. Drowsiness and sweating with stable haemodynamics should prompt an immediate capillary glucose and intravenous dextrose. Stroke is possible but hypoglycaemia must be excluded first because it is quickly reversible. Naloxone is not indicated without opioids. Blood pressure is adequate, so noradrenaline is not needed. Adrenal insufficiency is unlikely after unilateral phaeochromocytoma resection.`,
    },
    {
      id: 'q9',
      question: `A 44-year-old woman has developed hirsutism, acne, a deepening voice and Cushingoid features over five months. CT shows a 9 cm heterogeneous left adrenal mass with an unenhanced attenuation of 38 HU and irregular margins; the left renal vein appears free and chest CT is clear. Plasma metanephrines are normal. What is the best management?`,
      options: [
        `Laparoscopic left adrenalectomy`,
        `CT-guided biopsy before planning treatment`,
        `Mitotane as primary treatment`,
        `Open en bloc left adrenalectomy with periadrenal fat and regional nodes`,
        `External beam radiotherapy`,
      ],
      correctAnswer: 3,
      explanation: `Rapid-onset mixed androgen and cortisol excess with a large, heterogeneous, high-attenuation mass is adrenocortical carcinoma until proved otherwise. With phaeochromocytoma excluded and no metastases, complete open en bloc resection without capsular rupture, with lymphadenectomy, offers the only chance of cure. Laparoscopic resection of a large suspicious tumour risks rupture and incomplete clearance. Biopsy seeds tumour and is not needed when resection is planned. Mitotane is adjuvant or palliative, and radiotherapy is not primary treatment.`,
    },
    {
      id: 'q10',
      question: `A 28-year-old man is found to have bilateral adrenal phaeochromocytomas. His father died of thyroid cancer at 40, and ultrasound of his neck shows a 1.5 cm thyroid nodule. Serum calcitonin is markedly raised. Which germline mutation is most likely?`,
      options: [
        `MEN1`,
        `RET`,
        `VHL`,
        `SDHB`,
        `NF1`,
      ],
      correctAnswer: 1,
      explanation: `Bilateral phaeochromocytomas with medullary thyroid carcinoma (raised calcitonin) and a family history of thyroid cancer indicate MEN2, caused by a RET mutation. The phaeochromocytomas must be treated first, after alpha blockade, before thyroidectomy. MEN1 causes parathyroid, pituitary and pancreatic tumours, not medullary carcinoma. VHL causes bilateral noradrenergic phaeochromocytomas with renal carcinoma and haemangioblastomas. SDHB causes paragangliomas with high metastatic risk, and NF1 causes phaeochromocytoma with neurofibromas, neither with medullary carcinoma.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old woman is found to have a corrected calcium of 2.78 mmol/L on routine testing. PTH is 6.2 pmol/L (reference 1.6–6.9), and her mother and brother have also been told they have a high calcium. She is asymptomatic. Which investigation should be performed next?`,
      options: [
        `99mTc-sestamibi scan`,
        `24-hour urinary calcium with calculation of the calcium/creatinine clearance ratio`,
        `Serum PTH-related peptide`,
        `Serum angiotensin-converting enzyme`,
        `Isotope bone scan`,
      ],
      correctAnswer: 1,
      explanation: `Hypercalcaemia with an inappropriately normal PTH in a young woman with a family history of high calcium strongly suggests familial hypocalciuric hypercalcaemia. A calcium/creatinine clearance ratio below 0.01 supports FHH, which is benign and not cured by parathyroidectomy. Sestamibi is a localisation study, not a diagnostic one, and is used only after surgery is decided. PTHrP and ACE are relevant to PTH-independent hypercalcaemia, and PTH here is not suppressed. A bone scan does not help.`,
    },
    {
      id: 'q12',
      question: `A 62-year-old woman has asymptomatic primary hyperparathyroidism. Corrected calcium is 2.70 mmol/L (upper limit 2.60), eGFR is 75 mL/min and renal ultrasound is normal. Which additional finding is an indication for parathyroidectomy under the 2022 international guidelines?`,
      options: [
        `PTH twice the upper limit of normal`,
        `Serum 25-hydroxyvitamin D of 40 nmol/L`,
        `Serum phosphate of 0.75 mmol/L`,
        `Fatigue of uncertain cause`,
        `T-score of −2.7 at the distal one-third radius`,
      ],
      correctAnswer: 4,
      explanation: `The 2022 Fifth International Workshop criteria for surgery in asymptomatic disease include a T-score of −2.5 or less at the lumbar spine, hip or distal one-third radius, which is often the most affected site because PTH preferentially resorbs cortical bone. Her calcium is only 0.1 mmol/L above the limit, below the 0.25 mmol/L threshold. The PTH level itself is not a criterion. Vitamin D deficiency should be corrected but is not an indication. Low phosphate is expected, and nonspecific fatigue is not a formal criterion.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old woman with primary hyperparathyroidism and recurrent renal stones has neck ultrasound and sestamibi SPECT-CT that both show a single 1.8 cm lesion below the lower pole of the right thyroid lobe. FHH has been excluded and there is no family history. What is the most appropriate operation?`,
      options: [
        `Focused right inferior parathyroidectomy with intraoperative PTH monitoring`,
        `Bilateral neck exploration with removal of three and a half glands`,
        `Total thyroidectomy with removal of all visible parathyroid tissue`,
        `Cinacalcet and review in six months`,
        `Total parathyroidectomy with forearm autotransplantation`,
      ],
      correctAnswer: 0,
      explanation: `Concordant ultrasound and sestamibi localisation to a single gland in sporadic disease predicts a single adenoma, which can be removed by a focused operation, ideally with ioPTH confirming a greater than 50% fall. Subtotal or total parathyroidectomy is reserved for multigland disease such as MEN1 or renal hyperparathyroidism. Thyroidectomy is not indicated. Cinacalcet lowers calcium but does not cure the disease, and recurrent stones are a clear indication for surgery.`,
    },
    {
      id: 'q14',
      question: `During focused parathyroidectomy for a localised left superior adenoma, intraoperative PTH is 18 pmol/L before incision and 26 pmol/L at the moment of excision while the gland was being handled. Ten minutes after excision it is 11 pmol/L (reference 1.6–6.9). What is the correct interpretation?`,
      options: [
        `Persistent disease because the level is still above the normal range; explore the other side`,
        `The test is uninterpretable; wait and repeat at 60 minutes before deciding`,
        `The Miami criterion is met; conclude the operation`,
        `Send all visible glands for frozen section`,
        `Perform a left thyroid lobectomy to look for an intrathyroidal gland`,
      ],
      correctAnswer: 2,
      explanation: `The Miami criterion is a fall of more than 50% from the highest pre-incision or pre-excision value at 10 minutes after excision. Here the highest value is 26 pmol/L, half of which is 13 pmol/L, and the 10-minute level of 11 pmol/L meets the criterion, predicting cure. A level still slightly above the normal range does not indicate another adenoma by this criterion. Further exploration, frozen sections of normal glands or thyroid lobectomy would add risk without benefit.`,
    },
    {
      id: 'q15',
      question: `A 46-year-old woman underwent removal of a 4 g parathyroid adenoma. Preoperatively she had brown tumours of the mandible and an alkaline phosphatase eight times normal. On the second postoperative day she has perioral tingling and a positive Chvostek sign. Calcium is 1.72 mmol/L, phosphate 0.6 mmol/L, magnesium 0.55 mmol/L and PTH 5.5 pmol/L. What is the most appropriate management?`,
      options: [
        `Oral calcium carbonate alone and review in a week`,
        `Return to theatre to look for a damaged remaining gland`,
        `Subcutaneous recombinant PTH and discharge`,
        `Intravenous 10% calcium gluconate followed by an infusion, with oral calcium, calcitriol and magnesium replacement`,
        `Oral ergocalciferol 50,000 units weekly`,
      ],
      correctAnswer: 3,
      explanation: `Severe symptomatic hypocalcaemia with low phosphate, low magnesium and a normal PTH after removal of a large adenoma in a patient with brown tumours and high alkaline phosphatase is hungry bone syndrome. It needs intravenous calcium gluconate, then a continuous infusion, high-dose oral calcium, calcitriol and magnesium correction. Oral calcium alone is inadequate for symptomatic severe hypocalcaemia. Re-exploration is pointless because PTH is normal. Recombinant PTH is not standard treatment, and ergocalciferol acts too slowly.`,
    },
    {
      id: 'q16',
      question: `A 55-year-old man becomes hypocalcaemic two days after parathyroid surgery. Which laboratory finding most strongly favours hungry bone syndrome rather than postoperative hypoparathyroidism?`,
      options: [
        `Serum magnesium of 0.65 mmol/L`,
        `Prolonged QT interval on the ECG`,
        `A positive Trousseau sign`,
        `Serum phosphate of 0.5 mmol/L`,
        `Serum calcium below 1.9 mmol/L`,
      ],
      correctAnswer: 3,
      explanation: `In hungry bone syndrome, phosphate is taken up into remineralising bone, so serum phosphate is low, and PTH is normal or raised. In hypoparathyroidism, loss of PTH-mediated phosphaturia leaves phosphate high or high-normal with a low PTH. A prolonged QT interval, a positive Trousseau sign and a calcium below 1.9 mmol/L reflect the severity of hypocalcaemia and occur in both. Low magnesium is more typical of hungry bone, but it is less specific and also occurs with poor intake or diuretics.`,
    },
    {
      id: 'q17',
      question: `A 63-year-old woman is brought in confused and vomiting. Corrected calcium is 3.9 mmol/L, PTH is markedly raised, urea 18 mmol/L and creatinine 190 µmol/L. She has dry mucous membranes and a blood pressure of 100/60 mmHg. What is the first priority in treatment?`,
      options: [
        `Intravenous furosemide`,
        `Intravenous 0.9% sodium chloride`,
        `Intravenous zoledronic acid before any fluids`,
        `Emergency parathyroidectomy that day`,
        `Subcutaneous calcitonin as the sole treatment`,
      ],
      correctAnswer: 1,
      explanation: `Severe hypercalcaemia causes nephrogenic diabetes insipidus and vomiting, so these patients are always volume-depleted; rehydration with intravenous 0.9% saline is the first and most important step and improves renal calcium excretion. Furosemide given before rehydration worsens dehydration and is reserved for fluid overload. Zoledronic acid is given once rehydration is under way, with renal dose adjustment. Parathyroidectomy is the definitive treatment but only after stabilisation. Calcitonin is a short-lived adjunct, not sole therapy.`,
    },
    {
      id: 'q18',
      question: `A 49-year-old man has a corrected calcium of 3.8 mmol/L, PTH twelve times the upper limit, a hoarse voice and a hard 3 cm mass in the left lower neck. At operation the mass is grey-white and adherent to the thyroid lobe and strap muscles. What is the correct operation?`,
      options: [
        `En bloc resection of the mass with the left thyroid lobe and adherent tissue, avoiding capsular rupture`,
        `Enucleation of the mass, preserving the thyroid lobe`,
        `Incisional biopsy and closure pending histology`,
        `Bilateral exploration and subtotal parathyroidectomy`,
        `Total thyroidectomy with bilateral modified radical neck dissection`,
      ],
      correctAnswer: 0,
      explanation: `Very high calcium and PTH, a palpable hard mass, hoarseness and adherence to surrounding tissue indicate parathyroid carcinoma. The correct first operation is en bloc resection with the ipsilateral thyroid lobe and any adherent tissue, avoiding rupture, which causes local recurrence and parathyromatosis. Enucleation and incisional biopsy breach the capsule and seed tumour. Subtotal parathyroidectomy is for hyperplasia. Bilateral radical neck dissection is excessive; central node dissection is added only for involved nodes.`,
    },
    {
      id: 'q19',
      question: `A 34-year-old man with known MEN1 has primary hyperparathyroidism with a calcium of 2.95 mmol/L and renal stones. Sestamibi shows uptake only in the right inferior position. What is the most appropriate operation?`,
      options: [
        `Focused excision of the right inferior gland guided by sestamibi`,
        `Removal of the right inferior gland and biopsy of the others`,
        `Total thyroidectomy with central neck dissection`,
        `Cinacalcet indefinitely to avoid surgery`,
        `Subtotal (three and a half gland) parathyroidectomy with transcervical thymectomy`,
      ],
      correctAnswer: 4,
      explanation: `In MEN1, all parathyroid glands are hyperplastic, often asymmetrically, and supernumerary or intrathymic glands are common; imaging frequently shows only the largest. Focused single-gland excision leads to persistent or early recurrent disease. The standard operation is subtotal parathyroidectomy (or total with autotransplantation) with transcervical thymectomy. Biopsying normal-looking glands risks hypoparathyroidism without treating the disease. Thyroidectomy is indicated in MEN2 rather than MEN1. Cinacalcet is an option only when surgery is not possible.`,
    },
    {
      id: 'q20',
      question: `A 47-year-old man on haemodialysis for five years has bone pain and severe pruritus. Which combination of results is most typical of secondary hyperparathyroidism due to chronic kidney disease?`,
      options: [
        `High calcium, low phosphate, high PTH`,
        `Low calcium, high phosphate, low PTH`,
        `Low or normal calcium, high phosphate, high PTH`,
        `High calcium, low phosphate, suppressed PTH`,
        `Normal calcium, low phosphate, low PTH`,
      ],
      correctAnswer: 2,
      explanation: `In chronic kidney disease, phosphate retention, reduced calcitriol and skeletal resistance to PTH lead to low or normal calcium, high phosphate and a high PTH, the classic pattern of secondary hyperparathyroidism. High calcium with low phosphate and high PTH is primary hyperparathyroidism (or tertiary disease after transplantation). Low calcium, high phosphate and low PTH is hypoparathyroidism. High calcium with suppressed PTH suggests malignancy or vitamin D excess. The last pattern fits no common disorder of calcium metabolism.`,
    },
    {
      id: 'q21',
      question: `A 29-year-old woman at 18 weeks of gestation has recurrent vomiting, a renal stone and a corrected calcium of 3.05 mmol/L with a raised PTH. Neck ultrasound shows a 1.5 cm hypoechoic lesion behind the lower pole of the left thyroid lobe. What is the best management?`,
      options: [
        `Defer surgery until after delivery and treat with hydration alone`,
        `Sestamibi scan to confirm localisation before surgery`,
        `Cinacalcet until term`,
        `Termination of pregnancy followed by parathyroidectomy`,
        `Focused parathyroidectomy during the second trimester`,
      ],
      correctAnswer: 4,
      explanation: `Symptomatic primary hyperparathyroidism in pregnancy increases the risk of pancreatitis, pre-eclampsia, hypercalcaemic crisis, fetal loss and neonatal hypocalcaemic tetany. Parathyroidectomy in the second trimester is safest and is recommended for symptomatic or significantly hypercalcaemic patients; ultrasound localisation is sufficient. Deferring surgery exposes mother and fetus to continued risk. Sestamibi involves radiation and is avoided. Cinacalcet has limited safety data in pregnancy and does not cure. Termination is not indicated for a treatable maternal condition.`,
    },
    {
      id: 'q22',
      question: `A 30-year-old woman at 17 weeks of gestation has paroxysmal headaches, palpitations and blood pressures fluctuating between 110/70 and 200/120 mmHg, with no proteinuria. Urinary fractionated metanephrines are markedly raised and MRI shows a 4 cm right adrenal mass. What is the best plan?`,
      options: [
        `Labetalol, then induction of labour and vaginal delivery at term`,
        `123I-MIBG scan to confirm the diagnosis before treatment`,
        `Alpha blockade followed by laparoscopic adrenalectomy in the second trimester`,
        `Immediate adrenalectomy without medical preparation to protect the fetus`,
        `Magnesium sulphate infusion for presumed pre-eclampsia`,
      ],
      correctAnswer: 2,
      explanation: `Phaeochromocytoma in pregnancy carries high maternal and fetal mortality if untreated. After biochemical confirmation and MRI localisation, alpha blockade is started and laparoscopic adrenalectomy performed in the second trimester, ideally before about 24 weeks. Labour and vaginal delivery can provoke a crisis, so if diagnosed late, delivery is usually by caesarean section under blockade. MIBG is avoided in pregnancy. Surgery without preparation is dangerous. Hypertension before 20 weeks without proteinuria argues against pre-eclampsia.`,
    },
    {
      id: 'q23',
      question: `A 45-year-old man in a Nigerian teaching hospital is being prepared for adrenalectomy for a biochemically confirmed phaeochromocytoma. Phenoxybenzamine cannot be obtained in the country at present. Which alternative is most appropriate for preoperative preparation?`,
      options: [
        `Doxazosin titrated over 1–2 weeks, with a high-salt diet and fluids`,
        `Atenolol alone`,
        `Clonidine`,
        `Bendroflumethiazide`,
        `Proceed to surgery and control blood pressure intraoperatively`,
      ],
      correctAnswer: 0,
      explanation: `Selective alpha-1 blockers such as doxazosin (or prazosin) are effective, cheaper and more widely available alternatives to phenoxybenzamine; in the PRESCRIPT trial time outside the target blood pressure range and clinical outcomes were similar. They are combined with volume expansion and, if needed, calcium channel blockers. Atenolol alone leaves alpha stimulation unopposed. Clonidine is used diagnostically but is not adequate preparation. Diuretics worsen the volume contraction. Operating without preparation exposes the patient to severe intraoperative crises.`,
    },
    {
      id: 'q24',
      question: `A 38-year-old man presents with weight loss, fatigue, darkening of the skin and buccal mucosa, postural dizziness and a chronic cough. Sodium is 126 mmol/L and potassium 5.8 mmol/L. CT shows bilaterally enlarged adrenal glands with areas of calcification. What is the most appropriate management?`,
      options: [
        `Bilateral laparoscopic adrenalectomy`,
        `CT-guided adrenal biopsy before any treatment`,
        `Plasma metanephrines and a 1 mg dexamethasone suppression test`,
        `Short Synacthen test, immediate glucocorticoid replacement and investigation for tuberculosis`,
        `Fludrocortisone alone`,
      ],
      correctAnswer: 3,
      explanation: `Hyperpigmentation, hypotension, hyponatraemia and hyperkalaemia with bilateral enlarged, calcified adrenals and a chronic cough suggest primary adrenal insufficiency due to tuberculosis, still an important cause in Africa. Take blood for cortisol and ACTH or perform a short Synacthen test, then start hydrocortisone without delay, and investigate for TB. Adrenalectomy would be catastrophic. Biopsy is not needed first. Metanephrines and dexamethasone testing look for hormone excess, the opposite problem. Fludrocortisone alone leaves the glucocorticoid deficit untreated.`,
    },
    {
      id: 'q25',
      question: `A 58-year-old woman with type 2 diabetes, hypertension and osteopenia has a 3 cm left adrenal incidentaloma with an unenhanced attenuation of 6 HU. Her 08:00 cortisol after 1 mg dexamethasone is 95 nmol/L, plasma metanephrines are normal and she has no clinical features of Cushing syndrome. What is the most appropriate management?`,
      options: [
        `Reassure and discharge without follow-up`,
        `Confirm ACTH-independence, assess her comorbidities and discuss adrenalectomy individually`,
        `Bilateral adrenalectomy`,
        `Lifelong ketoconazole`,
        `Pituitary MRI`,
      ],
      correctAnswer: 1,
      explanation: `A post-dexamethasone cortisol above 50 nmol/L without overt Cushing features is mild autonomous cortisol secretion in the 2023 guideline (graded "possible" autonomous secretion at 51–138 nmol/L in 2016). It is associated with hypertension, diabetes and osteoporosis, so ACTH should be checked, comorbidities treated and adrenalectomy considered individually, especially when they are worsening. Discharge ignores the cardiometabolic risk. Bilateral adrenalectomy is inappropriate for a unilateral adenoma. Long-term ketoconazole is not standard treatment. Pituitary MRI is for ACTH-dependent disease.`,
    },
  ],
};

export default article;
