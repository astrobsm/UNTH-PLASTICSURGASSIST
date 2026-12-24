import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Thyroid and Parathyroid Surgery: A Comprehensive Guide to Indications, Technique and Complications`,

  overview: `A 42-year-old trader from a rural community in Enugu State attends the surgical outpatient clinic with a neck swelling she has noticed for eleven years. It has grown slowly, she now snores loudly, and for the past six months she cannot lie flat without a feeling of choking. Her voice has recently become hoarse. On examination there is a large nodular goitre whose lower border cannot be reached, the trachea is deviated to the right, and there is a firm 1.5 cm lymph node in the left lateral neck. Within a single consultation the surgeon must answer a series of questions that together form the whole of thyroid surgery: Is the gland toxic? Is it malignant? Is the airway threatened? Does the goitre extend into the mediastinum? Are the vocal cords moving? What operation is needed, how should she be prepared, and what can go wrong?

Thyroid surgery is among the commonest elective operations performed by general surgeons in Nigeria, and the parathyroid glands are inseparable from it: they are the structures most often injured during thyroidectomy, and their own disease, hyperparathyroidism, is a surgical condition that is increasingly recognised as biochemical testing becomes more available. The two glands share an embryology, a blood supply and a set of operative principles: meticulous capsular dissection, identification and preservation of the recurrent laryngeal nerve, the external branch of the superior laryngeal nerve and the parathyroid glands, and careful haemostasis in a confined space close to the airway.

The modern thyroid surgeon works from evidence. Ultrasound risk stratification systems (the American Thyroid Association patterns and the American College of Radiology TI-RADS) decide which nodules need aspiration; the Bethesda System for Reporting Thyroid Cytopathology converts a cytology report into a risk of malignancy and a management recommendation; the AJCC eighth edition staging and the ATA risk of recurrence system decide the extent of surgery, the role of radioactive iodine and the intensity of follow-up. For parathyroid disease, biochemistry establishes the diagnosis, and imaging only plans the operation. In resource-limited settings such as ours, these frameworks must be applied with judgement: radioactive iodine, intraoperative nerve monitoring, sestamibi scanning and rapid parathyroid hormone assays are not universally available, and many patients present late with very large goitres or advanced cancers.

This lecture covers the surgical anatomy and physiology of the thyroid and parathyroid glands, the classification and assessment of goitre and thyroid nodules, the pathology and management of thyroid cancer, the surgical treatment of hyperthyroidism, preoperative preparation, operative technique, complications and their management, primary, secondary and tertiary hyperparathyroidism, special groups and practice in resource-limited settings. It is pitched at MBBS final examination level, with the depth required for the Part I and Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Describe the embryology and surgical anatomy of the thyroid and parathyroid glands, including the course and variations of the recurrent laryngeal nerve and the external branch of the superior laryngeal nerve.`,
    `Classify goitre and thyroid nodules, and apply ultrasound risk stratification and the Bethesda cytology system to decide on investigation and surgery.`,
    `Outline the pathology, staging and risk-adapted management of differentiated, medullary and anaplastic thyroid carcinoma and thyroid lymphoma.`,
    `Prepare a hyperthyroid patient safely for thyroidectomy and recognise, prevent and treat thyroid storm.`,
    `Describe the steps of hemithyroidectomy and total thyroidectomy, the indications for central and lateral neck dissection, and the approach to retrosternal goitre.`,
    `Recognise and manage the complications of thyroid surgery, especially post-operative haemorrhage with airway compromise, recurrent laryngeal nerve injury and hypocalcaemia.`,
    `Diagnose primary hyperparathyroidism biochemically, distinguish it from other causes of hypercalcaemia, and state the indications for parathyroidectomy and the role of localisation studies.`,
    `Adapt thyroid and parathyroid surgical practice to children, pregnant women, the elderly and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Embryology and Surgical Anatomy`,
      content: `Safe thyroid and parathyroid surgery is applied anatomy. Almost every serious complication results from failure to identify a structure that should have been seen: the recurrent laryngeal nerve, the external branch of the superior laryngeal nerve, or a parathyroid gland and its blood supply.

The thyroid develops from a midline endodermal diverticulum at the foramen caecum at the junction of the anterior two-thirds and posterior third of the tongue. It descends in front of the hyoid bone and larynx, attached for a time by the **thyroglossal duct**, which normally involutes by the end of the second month of gestation. Persistence of parts of this tract gives rise to thyroglossal cysts, a pyramidal lobe (present in a substantial minority of patients and important to remove at total thyroidectomy), and ectopic thyroid tissue, the commonest being a lingual thyroid. The parafollicular **C cells**, which secrete calcitonin and give rise to medullary carcinoma, migrate from the ultimobranchial body (fourth pharyngeal pouch) and are concentrated at the junction of the upper and middle thirds of each lobe.

The parathyroid glands develop from the third and fourth pharyngeal pouches. The **inferior parathyroids arise from the third pouch together with the thymus** and therefore descend further; their position is more variable and they may be found anywhere from the angle of the mandible to the anterior mediastinum, most often near the lower pole or within the thyrothymic ligament. The **superior parathyroids arise from the fourth pouch**, travel a shorter distance and are more constant in position, usually on the posterior surface of the upper lobe near the cricothyroid junction, about 1 cm above the point where the inferior thyroid artery crosses the recurrent nerve.`,
      subsections: [
        {
          title: `The thyroid gland and its blood supply`,
          content: `The normal gland weighs about 15–25 g and consists of two lobes joined by an isthmus overlying the second to fourth tracheal rings. It is enclosed in the pretracheal fascia, which attaches it to the larynx; this explains why a thyroid swelling moves upwards on swallowing. Posteriorly the lobe may project as the **tubercle of Zuckerkandl**, a reliable landmark beneath which the recurrent nerve usually runs.

| Vessel | Origin | Surgical relevance |
|---|---|---|
| Superior thyroid artery | First branch of external carotid | Ligated close to the gland at the upper pole to protect the external branch of the superior laryngeal nerve |
| Inferior thyroid artery | Thyrocervical trunk of subclavian | Main supply of both parathyroids; branches ligated close to the capsule, not as a trunk laterally |
| Thyroidea ima artery | Brachiocephalic trunk or aortic arch (inconstant) | Can bleed troublesomely at the isthmus or lower border |
| Superior and middle thyroid veins | Drain to internal jugular vein | Middle vein divided early to mobilise the lobe |
| Inferior thyroid veins | Drain to brachiocephalic veins | Divided at the lower pole; can retract into the mediastinum |

Lymphatic drainage is first to the central compartment (level VI: prelaryngeal or Delphian, pretracheal and paratracheal nodes), then to the lateral compartment (levels II–V) and the upper mediastinum (level VII).`,
        },
        {
          title: `The recurrent laryngeal nerve`,
          content: `The recurrent laryngeal nerve (RLN) supplies all the intrinsic muscles of the larynx except the cricothyroid, and sensation to the larynx below the vocal folds. The **right RLN** hooks around the right subclavian artery and runs obliquely upwards from lateral to medial; the **left RLN** hooks around the aortic arch beside the ligamentum arteriosum and ascends more vertically in the tracheo-oesophageal groove. Both enter the larynx beneath the inferior constrictor, behind the cricothyroid joint, close to Berry's ligament, where the nerve is most vulnerable to traction and to diathermy.

Important variations include:

- **Non-recurrent laryngeal nerve**, found almost exclusively on the right in well under 1% of patients, associated with an aberrant (retro-oesophageal) right subclavian artery; it passes directly from the vagus to the larynx and is easily divided if the surgeon assumes that any transverse structure is the inferior thyroid artery.
- **Extralaryngeal branching**, in which the nerve divides before entering the larynx; the anterior branch carries most motor fibres, so preserving only the posterior branch is not enough.
- A variable relationship with the inferior thyroid artery: the nerve may pass in front of, behind or between its branches.

The safest rule is that the nerve should be positively identified, usually low in the neck where its course is most predictable, and followed upwards to its entry into the larynx before any tissue is divided near it.`,
        },
        {
          title: `The superior laryngeal nerve and parathyroids`,
          content: `The **external branch of the superior laryngeal nerve** (EBSLN) supplies the cricothyroid muscle, which tenses the vocal cord. It runs with the superior thyroid vessels and, in a proportion of patients, crosses close to or below the upper pole. Injury causes loss of high pitch, voice fatigue and inability to project the voice: a career-ending complication for singers, teachers and preachers. It is avoided by dissecting the upper pole vessels individually and ligating them on the capsule, away from the cricothyroid muscle.

The four parathyroid glands each weigh about 30–50 mg and are yellow-brown, soft and flattened, distinguished from fat by their darker colour and from lymph nodes by their softness and their own vascular pedicle. Supernumerary glands occur in a minority of people and fewer than four glands are found in a few; ectopic sites include the thymus, carotid sheath, retro-oesophageal space and within the thyroid itself. Both superior and inferior glands usually depend on the inferior thyroid artery, which is why capsular dissection that ligates arterial branches on the thyroid surface, distal to the parathyroid branches, protects them.`,
        },
      ],
    },
    {
      title: `Physiology and Assessment of Thyroid Function`,
      content: `The thyroid concentrates iodide from the blood by the sodium–iodide symporter, oxidises and organifies it onto tyrosine residues of thyroglobulin, and couples the iodotyrosines to form thyroxine (T4) and the more active tri-iodothyronine (T3). Hormone secretion is controlled by thyroid-stimulating hormone (TSH) from the anterior pituitary, which is itself controlled by thyrotrophin-releasing hormone and by negative feedback from circulating free hormones. Most circulating T3 comes from peripheral deiodination of T4. Thyroglobulin is produced only by follicular cells and is therefore a tumour marker after total thyroidectomy; calcitonin from the C cells is the marker for medullary carcinoma.

Parathyroid hormone (PTH) raises serum calcium by increasing osteoclastic bone resorption, increasing renal tubular reabsorption of calcium, promoting renal phosphate excretion, and stimulating renal 1-alpha hydroxylation of 25-hydroxyvitamin D to calcitriol, which increases intestinal calcium absorption. The calcium-sensing receptor on parathyroid cells provides tight feedback. PTH has a half-life of only a few minutes, the basis of intraoperative PTH monitoring.`,
      subsections: [
        {
          title: `Interpreting thyroid function tests`,
          content: `TSH is the single best screening test because it changes logarithmically with small changes in free T4. Free T4 and free T3 are then used to define the state.

| Pattern | TSH | Free T4 / free T3 | Usual interpretation |
|---|---|---|---|
| Primary hyperthyroidism | Suppressed | Raised | Graves disease, toxic multinodular goitre, toxic adenoma, thyroiditis |
| T3 toxicosis | Suppressed | Normal T4, raised T3 | Early toxic nodular disease or Graves disease |
| Subclinical hyperthyroidism | Low | Normal | Autonomous nodules, excess levothyroxine |
| Primary hypothyroidism | Raised | Low | Hashimoto thyroiditis, after thyroidectomy or radioiodine |
| Subclinical hypothyroidism | Raised | Normal | Early autoimmune thyroiditis |
| Central hypothyroidism | Low or inappropriately normal | Low | Pituitary or hypothalamic disease |

Thyroid autoantibodies help with aetiology: TSH-receptor antibodies (TRAb) are characteristic of Graves disease, and anti-thyroid peroxidase antibodies of Hashimoto thyroiditis. A radionuclide scan (technetium-99m pertechnetate or iodine-123) is useful mainly when TSH is suppressed, to distinguish a hot autonomous nodule (which is almost never malignant and need not be aspirated) from diffuse uptake of Graves disease or the absent uptake of thyroiditis.`,
        },
        {
          title: `Clinical assessment of the thyroid patient`,
          content: `The history should establish duration and growth of the swelling, symptoms of thyroid dysfunction, compressive symptoms (dyspnoea, stridor, orthopnoea, dysphagia), voice change, previous neck irradiation, family history of thyroid cancer or multiple endocrine neoplasia, and residence in an area of iodine deficiency. Rapid growth, hoarseness, fixity, and cervical lymphadenopathy raise suspicion of malignancy.

Examination begins from behind, palpating the gland while the patient swallows a sip of water, then defines whether the swelling is diffuse, multinodular or solitary, its consistency and mobility, whether the lower border can be felt (if not, suspect retrosternal extension), tracheal position, and cervical nodes. **Pemberton's sign** (facial plethora and venous engorgement when both arms are raised above the head) suggests thoracic inlet obstruction by a retrosternal goitre. Assess the eyes for Graves orbitopathy, and the pulse for tachycardia and atrial fibrillation. Every patient needs a documented voice assessment and, before surgery, **laryngoscopy** to record vocal cord movement, because a proportion of patients with a unilateral cord palsy have a normal voice.`,
        },
      ],
    },
    {
      title: `Goitre: Classification, Epidemiology and Indications`,
      content: `A goitre is any enlargement of the thyroid gland, regardless of cause or function. Worldwide the commonest cause has been **iodine deficiency**, which leads to reduced hormone synthesis, a rise in TSH, and diffuse and later nodular hyperplasia. Nigeria was historically an area of endemic goitre, particularly in hilly and inland communities, and national universal salt iodisation was introduced in the 1990s with substantial improvement in iodine status. Nevertheless, multinodular goitre remains a very common surgical condition in Nigerian hospitals, and many patients present with long-standing, very large goitres, often because of fear of surgery, cost, or initial attendance at traditional healers.`,
      subsections: [
        {
          title: `Classification of goitre`,
          content: `| Category | Examples | Typical function |
|---|---|---|
| Simple (non-toxic) diffuse | Physiological (puberty, pregnancy), iodine deficiency, goitrogens | Euthyroid |
| Simple multinodular | Long-standing iodine deficiency, sporadic nodular goitre | Euthyroid, may become toxic with time |
| Toxic diffuse | Graves disease | Hyperthyroid |
| Toxic nodular | Toxic multinodular goitre (Plummer disease), toxic adenoma | Hyperthyroid |
| Inflammatory | Hashimoto, subacute (de Quervain), Riedel thyroiditis | Variable |
| Neoplastic | Benign adenoma, carcinoma, lymphoma, metastasis | Usually euthyroid |
| Rare | Dyshormonogenesis, amyloid, tuberculosis | Variable |

The WHO grading of goitre for population surveys is simple and clinically useful: grade 0 means no palpable or visible goitre; grade 1 means a goitre that is palpable but not visible with the neck in the normal position; grade 2 means a goitre clearly visible with the neck in the normal position.`,
        },
        {
          title: `Indications for thyroidectomy`,
          content: `Not every goitre needs an operation. The decision depends on the reason the patient needs treatment.

- **Suspicion or proof of malignancy**: Bethesda V or VI cytology, suspicious ultrasound features with indeterminate cytology, suspicious lymph nodes, rapid growth, or a hard fixed mass.
- **Pressure symptoms**: tracheal or oesophageal compression, orthopnoea, stridor, or thoracic inlet obstruction.
- **Retrosternal extension**, which tends to enlarge and cannot be biopsied or followed reliably.
- **Toxicity** where surgery is preferred to radioiodine or long-term antithyroid drugs (see the hyperthyroidism section).
- **Cosmesis and patient preference**, a legitimate indication for a large visible goitre once the patient understands the risks.

A small euthyroid multinodular goitre with benign cytology and no symptoms can be observed with periodic clinical and ultrasound review. Levothyroxine suppression to shrink a nodular goitre is no longer recommended because it is ineffective in most patients and causes iatrogenic subclinical hyperthyroidism with atrial fibrillation and bone loss.`,
        },
        {
          title: `Retrosternal goitre`,
          content: `A retrosternal (substernal) goitre is one in which a substantial part of the gland lies below the thoracic inlet with the neck in the normal position; definitions vary, commonly more than 50% of the gland below the inlet or extension below the aortic arch. Almost all arise from the cervical thyroid and descend along the fascial planes, so they derive their blood supply from the neck and can be delivered through a collar incision. A sternotomy or thoracic approach is needed in a small minority: those with extension well below the aortic arch, a primary (ectopic) mediastinal goitre with intrathoracic blood supply, recurrent goitre with adhesions, or suspected invasive malignancy.

**Computed tomography** of the neck and chest is the key investigation, showing the inferior extent, tracheal compression and relationship to great vessels. Because retrosternal goitres compress the trachea, involve the anaesthetist early: awake fibreoptic intubation may be required, and the risk of tracheomalacia is often overstated but must be anticipated.`,
        },
        {
          title: `Thyroiditis: what the surgeon must know`,
          content: `Thyroiditis is mostly a medical condition, but it enters the surgical clinic as a painful or firm goitre, as transient thyrotoxicosis, or as the background to lymphoma.

| Type | Features | Management |
|---|---|---|
| Hashimoto (chronic autoimmune) | Commonest cause of hypothyroidism in iodine-sufficient areas; firm diffuse or nodular goitre; anti-TPO antibodies | Levothyroxine if hypothyroid; surgery only for compression, a suspicious nodule or suspected lymphoma |
| Subacute granulomatous (de Quervain) | Follows a viral illness; painful tender gland, fever, raised ESR, transient thyrotoxicosis with low radionuclide uptake | NSAID or prednisolone, beta-blocker; self-limiting; no role for antithyroid drugs |
| Painless (silent) and postpartum | Transient thyrotoxicosis then a hypothyroid phase; low uptake | Beta-blocker and monitoring; levothyroxine if hypothyroidism persists |
| Riedel | Rare; woody-hard gland with fibrosis extending into neck structures; part of the IgG4-related disease spectrum | Glucocorticoids; surgery (often wedge resection of the isthmus) only to relieve compression or obtain tissue |
| Acute suppurative | Rare; painful fluctuant swelling with fever; in children often from a left pyriform sinus fistula | Antibiotics and drainage; excise the fistula once the infection settles |

Thyrotoxicosis caused by thyroiditis comes from release of stored hormone, not new synthesis, so antithyroid drugs do not help and surgery has no role in the thyrotoxic phase. This is why a radionuclide uptake scan is worth doing before labelling a thyrotoxic patient with a tender or small gland as having Graves disease.`,
        },
      ],
    },
    {
      title: `The Thyroid Nodule: Ultrasound and Cytology`,
      content: `Thyroid nodules are very common; they are palpable in a few per cent of adults but detected by high-resolution ultrasound in a large proportion of the population, especially women and the elderly. Most are benign. The clinical task is to identify the small proportion (roughly 5–15% of nodules referred for evaluation) that are malignant, without subjecting every patient with a benign nodule to surgery.

The evaluation of a thyroid nodule follows a standard sequence:

1. History and examination, focusing on risk factors and features of malignancy.
2. Serum TSH; if suppressed, a radionuclide scan to identify a hot nodule, which does not need aspiration.
3. Ultrasound of the thyroid and cervical lymph nodes, with risk stratification.
4. Fine-needle aspiration cytology (FNAC) of nodules that meet the size and pattern thresholds, ideally ultrasound guided.
5. Management according to the Bethesda category, clinical context and patient preference.`,
      subsections: [
        {
          title: `Ultrasound features and risk patterns`,
          content: `Features that raise suspicion of malignancy are solid composition, marked hypoechogenicity, irregular or infiltrative margins, microcalcifications, a shape **taller than wide** on transverse view, extrathyroidal extension, and suspicious cervical nodes. Purely cystic and spongiform nodules are almost always benign.

| ATA sonographic pattern | Typical description | FNA threshold (largest diameter) |
|---|---|---|
| High suspicion | Solid hypoechoic nodule with one or more of irregular margins, microcalcifications, taller than wide, rim calcification with extrusion, extrathyroidal extension | 1 cm or more |
| Intermediate suspicion | Solid hypoechoic nodule with smooth margins and none of the above | 1 cm or more |
| Low suspicion | Isoechoic or hyperechoic solid nodule, or partially cystic with eccentric solid area | 1.5 cm or more |
| Very low suspicion | Spongiform or partially cystic without suspicious features | 2 cm or more, or observe |
| Benign | Purely cystic | No FNA needed |

The American College of Radiology TI-RADS uses points for composition, echogenicity, shape, margin and echogenic foci, giving categories TR1 to TR5 with their own size thresholds (for example FNA of TR5 nodules at 1 cm or more, TR4 at 1.5 cm or more and TR3 at 2.5 cm or more). The two systems give similar results; what matters is that the unit uses one consistently and reports it.`,
        },
        {
          title: `The Bethesda System for thyroid cytology`,
          content: `The Bethesda System gives six diagnostic categories, each with an implied risk of malignancy and a recommended action. The figures below are approximate ranges from the 2017 edition; the 2023 edition simplified the terminology (for example "atypia of undetermined significance" replaces the older dual term) without changing the structure, and quotes average risks of malignancy of roughly 22% for category III, 30% for category IV, 74% for category V and 97% for category VI.

| Category | Description | Approximate risk of malignancy | Usual management |
|---|---|---|---|
| I | Non-diagnostic or unsatisfactory | 5–10% | Repeat FNA with ultrasound guidance |
| II | Benign | 0–3% | Clinical and ultrasound follow-up |
| III | Atypia of undetermined significance | 10–30% | Repeat FNA, molecular testing, or lobectomy |
| IV | Follicular neoplasm (or suspicious for) | 25–40% | Diagnostic lobectomy (or molecular testing) |
| V | Suspicious for malignancy | 50–75% | Surgery, as for malignancy |
| VI | Malignant | 97–99% | Surgery (or treatment appropriate to the tumour) |

Cytology cannot distinguish follicular adenoma from follicular carcinoma, because the distinction depends on capsular or vascular invasion, which only histology of the whole nodule can show. This is why Bethesda IV leads to **diagnostic hemithyroidectomy**, and why frozen section is of little value for follicular lesions. Molecular tests on aspirates are not routinely available in Nigeria; where they are not, repeat aspiration and clinical judgement guide management of category III nodules.`,
        },
        {
          title: `Pitfalls in nodule assessment`,
          content: `- A benign FNA from a large (over 4 cm) nodule carries a higher false negative rate; many surgeons offer lobectomy for very large nodules or those growing on follow-up.
- Cystic papillary carcinoma can yield only colloid and macrophages; aspirate the solid component under ultrasound.
- Hürthle cell (oncocytic) lesions behave like follicular lesions on cytology and need histology.
- A hot nodule on scintigraphy should not be aspirated, as cytology often looks falsely worrying.
- Core needle biopsy is useful for suspected anaplastic carcinoma or lymphoma, where architecture and immunohistochemistry are needed.`,
        },
      ],
    },
    {
      title: `Thyroid Cancer: Pathology and Staging`,
      content: `Thyroid cancer is the commonest endocrine malignancy. Its global incidence has risen sharply over recent decades, largely through detection of small papillary carcinomas on imaging, while mortality has changed little. In sub-Saharan Africa the pattern is different: patients more often present with large, clinically obvious tumours, nodal or distant metastases and anaplastic transformation, and several Nigerian series have reported a higher proportion of follicular carcinoma than in iodine-replete populations, although papillary carcinoma is the commonest type in most recent reports.`,
      subsections: [
        {
          title: `Histological types`,
          content: `| Type | Cell of origin | Approximate share | Spread | Key features |
|---|---|---|---|---|
| Papillary | Follicular | Most common (about 80% in iodine-sufficient areas) | Lymphatic | Orphan Annie nuclei, psammoma bodies, nuclear grooves; often multifocal; excellent prognosis |
| Follicular | Follicular | About 10–15%, more in iodine-deficient areas | Haematogenous (bone, lung) | Diagnosed by capsular or vascular invasion; older patients |
| Oncocytic (Hürthle cell) | Follicular | Small minority | Haematogenous and nodal | Less iodine avid |
| Poorly differentiated | Follicular | Rare | Both | Intermediate prognosis |
| Medullary | Parafollicular C cell | Around 2–5% | Lymphatic and haematogenous | Calcitonin and CEA; amyloid stroma; RET mutations; 25% hereditary |
| Anaplastic | Follicular (dedifferentiated) | Around 1–2% | Local invasion | Elderly, rapid growth, very poor prognosis |
| Primary lymphoma | Lymphocytes | Rare | Local and systemic | Background Hashimoto thyroiditis; treated non-surgically |

The main risk factors for differentiated thyroid cancer are ionising radiation to the neck in childhood, a family history, and certain inherited syndromes (familial adenomatous polyposis, Cowden syndrome). Iodine deficiency is associated with follicular carcinoma; iodine sufficiency with papillary carcinoma.

Terminology has changed in recent WHO classifications. Hürthle cell carcinoma is now called **oncocytic carcinoma**, and the encapsulated, non-invasive follicular variant of papillary carcinoma has been renamed **non-invasive follicular thyroid neoplasm with papillary-like nuclear features (NIFTP)**. NIFTP has a very low risk of recurrence, so lobectomy alone is sufficient and radioiodine is not given. Its removal from the cancer category is one reason the published Bethesda risks of malignancy fell between editions.`,
        },
        {
          title: `Staging and risk stratification`,
          content: `The AJCC/UICC eighth edition staging for differentiated thyroid cancer predicts death, and its most important variable is **age at diagnosis, with 55 years as the cut-off**. Patients younger than 55 are stage I without distant metastases, and stage II with distant metastases, regardless of tumour size or nodal status.

| Stage (age 55 years or older) | Definition (simplified) |
|---|---|
| I | Tumour up to 4 cm confined to the thyroid, no nodes |
| II | Tumour over 4 cm confined to the thyroid (T3a), or gross extension into the strap muscles only (T3b), or nodal metastases with a tumour up to 4 cm |
| III | Gross extension into subcutaneous tissue, larynx, trachea, oesophagus or recurrent nerve |
| IVA | Gross extension into prevertebral fascia or encasing the carotid artery or mediastinal vessels |
| IVB | Distant metastases |

Microscopic (minimal) extrathyroidal extension seen only by the pathologist no longer changes the T category in the eighth edition; only gross extension, seen at operation or on imaging, counts.

Separately, the **ATA risk of recurrence** system (low, intermediate and high risk) uses histology, completeness of resection, vascular invasion, nodal volume and extrathyroidal extension to decide on radioiodine and the intensity of surveillance. Low risk describes intrathyroidal tumour without aggressive histology or vascular invasion and with no or few small nodal metastases; high risk includes gross extrathyroidal extension, incomplete resection, distant metastases or extensive vascular invasion.

Anaplastic carcinoma is always stage IV (IVA intrathyroidal, IVB with extrathyroidal extension or nodes, IVC with distant metastases).`,
        },
      ],
    },
    {
      title: `Management of Thyroid Cancer`,
      content: `Treatment of thyroid cancer is surgery first for differentiated and medullary carcinoma, followed by selective radioactive iodine (for differentiated cancer only), TSH suppression and long-term surveillance. Anaplastic carcinoma and lymphoma are managed differently.`,
      subsections: [
        {
          title: `Extent of thyroidectomy in differentiated cancer`,
          content: `The 2015 ATA guidelines moved away from routine total thyroidectomy for all cancers.

| Clinical situation | Recommended initial operation |
|---|---|
| Papillary microcarcinoma under 1 cm, unifocal, no nodes, no extrathyroidal extension | Hemithyroidectomy, or active surveillance in selected settings |
| Tumour 1–4 cm, no extrathyroidal extension, no clinical nodes | Hemithyroidectomy or total thyroidectomy (shared decision; total if radioiodine or easier follow-up is planned) |
| Tumour over 4 cm, gross extrathyroidal extension, clinical nodal or distant metastases | Total thyroidectomy with appropriate neck dissection |
| Previous neck irradiation, bilateral nodules, familial disease | Total thyroidectomy usually preferred |

In practice in Nigeria, many patients present with large tumours, nodal disease or bilateral nodular goitres and need total thyroidectomy. Where follow-up is uncertain and thyroglobulin monitoring or radioiodine is planned, total thyroidectomy also simplifies surveillance. **Completion thyroidectomy** is offered when histology after lobectomy shows a cancer that would have justified total thyroidectomy at the outset; it is best done within a few days or after about 3 months, avoiding the period of maximal inflammation, although many experienced surgeons operate at any time.`,
        },
        {
          title: `Neck dissection in thyroid cancer`,
          content: `- **Therapeutic central neck dissection** (level VI) is indicated when central nodes are clinically or radiologically involved.
- **Prophylactic central neck dissection** is considered for advanced primary tumours (T3 or T4) or clinically involved lateral nodes, but it increases the risk of hypoparathyroidism and nerve injury, and its benefit is debated.
- **Therapeutic lateral neck dissection** (levels II–V, compartment-oriented and function-preserving, sparing the sternocleidomastoid, internal jugular vein and accessory nerve where possible) is indicated for biopsy-proven lateral nodal metastases.
- "Berry picking" of individual lateral nodes is inadequate and leads to recurrence.

Preoperative ultrasound of the lateral neck with FNA (and thyroglobulin washout) of suspicious nodes defines the extent of surgery.`,
        },
        {
          title: `Radioiodine, TSH suppression and follow-up`,
          content: `Radioactive iodine (iodine-131) after total thyroidectomy is used for **remnant ablation** (to facilitate surveillance), **adjuvant therapy** (to treat suspected microscopic disease) or **treatment** of known persistent or metastatic disease. It is not routinely recommended for ATA low-risk patients, is considered for intermediate risk, and is recommended for high risk. Preparation requires a high TSH, either by withdrawal of levothyroxine for about 4 weeks or by recombinant human TSH, and a low-iodine diet; iodinated contrast should be avoided in the preceding weeks. Radioiodine is not available in every Nigerian centre, and patients may need referral to centres with nuclear medicine services.

After surgery all patients who have had total thyroidectomy need levothyroxine, usually starting at about 1.6 micrograms/kg orally daily. For high-risk disease the TSH is kept suppressed (below 0.1 mU/L) initially; for low-risk disease a low-normal TSH is sufficient, avoiding the cardiac and skeletal harms of over-suppression. Surveillance uses **serum thyroglobulin** (with thyroglobulin antibodies, which can invalidate the assay) and neck ultrasound; a rising thyroglobulin after total thyroidectomy and ablation indicates recurrence.`,
        },
        {
          title: `Medullary carcinoma and MEN 2`,
          content: `Medullary thyroid carcinoma (MTC) arises from C cells, secretes calcitonin and carcinoembryonic antigen, and does not take up iodine, so radioiodine and TSH suppression have no role. About a quarter of cases are hereditary, caused by germline **RET proto-oncogene** mutations in multiple endocrine neoplasia type 2A (MTC, phaeochromocytoma and primary hyperparathyroidism, sometimes with cutaneous lichen amyloidosis or Hirschsprung disease) or type 2B (MTC, phaeochromocytoma, mucosal neuromas, intestinal ganglioneuromatosis and marfanoid habitus, without hyperparathyroidism). Familial MTC, once listed separately, is regarded in the 2015 ATA guideline as a variant of MEN 2A.

Every patient with MTC should have RET testing and, before any neck operation, **biochemical exclusion of phaeochromocytoma** (plasma or urinary metanephrines), because operating on an unrecognised phaeochromocytoma can cause a fatal hypertensive crisis; if present, it is removed first. Treatment is total thyroidectomy with central neck dissection, and lateral dissection guided by imaging and calcitonin levels. Carriers of RET mutations are offered prophylactic thyroidectomy at an age determined by the codon involved; for the highest-risk mutation (MEN 2B) this is within the first year of life.`,
        },
        {
          title: `Anaplastic carcinoma and lymphoma`,
          content: `Anaplastic carcinoma presents in the elderly as a rapidly enlarging, hard, often painful neck mass with hoarseness, dysphagia and stridor. Median survival has historically been measured in months. Diagnosis is by core or open biopsy. The rare patient with resectable intrathyroidal disease may benefit from surgery followed by chemoradiotherapy; tumours with a BRAF V600E mutation may respond to targeted therapy where this is available. For most patients management is palliative, and the decision about **tracheostomy** is difficult: it may relieve stridor but is technically hazardous through tumour and does not prolong meaningful life; it should be discussed openly with the patient and family.

Primary thyroid lymphoma, usually a B-cell lymphoma arising in Hashimoto thyroiditis, also presents as a rapidly growing goitre, often in an older woman. It is diagnosed by core biopsy with immunohistochemistry and treated with chemotherapy, often with radiotherapy; surgery is limited to obtaining tissue and, rarely, securing the airway. Distinguishing lymphoma from anaplastic carcinoma is essential because the prognosis and treatment are completely different.`,
        },
      ],
    },
    {
      title: `Surgery for Hyperthyroidism`,
      content: `Hyperthyroidism can be treated with antithyroid drugs, radioactive iodine or surgery. Each has a role, and the choice should be shared with the patient.

| Treatment | Advantages | Disadvantages |
|---|---|---|
| Antithyroid drugs (carbimazole, methimazole, propylthiouracil) | Non-invasive; remission in a proportion of Graves patients after 12–18 months | High relapse rate; agranulocytosis and liver injury; little effect on nodular goitre |
| Radioactive iodine | Effective, outpatient, avoids surgery | Contraindicated in pregnancy and breastfeeding; may worsen orbitopathy; hypothyroidism common; limited availability |
| Thyroidectomy | Rapid and definitive control; removes large goitre; treats coexisting nodules or cancer | Surgical risks to nerves and parathyroids; lifelong levothyroxine after total thyroidectomy |

Surgery is particularly appropriate for large or compressive goitres, toxic multinodular goitre, suspected coexisting malignancy, moderate to severe Graves orbitopathy, pregnancy needing definitive treatment (second trimester), patients who wish to conceive soon, drug intolerance or non-compliance, and where radioiodine is not available, which is common in Nigeria.`,
      subsections: [
        {
          title: `Choice of operation`,
          content: `- **Graves disease**: total (or near-total) thyroidectomy is preferred, because subtotal resection leaves remnants that cause recurrent hyperthyroidism, and recurrence surgery is more hazardous.
- **Toxic multinodular goitre**: total thyroidectomy.
- **Solitary toxic adenoma**: hemithyroidectomy (lobectomy) on the affected side; the suppressed contralateral lobe recovers function.

The Graves gland is vascular and friable; adequate preparation and careful haemostasis are essential.`,
        },
        {
          title: `Preoperative preparation of the toxic patient`,
          content: `A patient should never undergo elective thyroidectomy while thyrotoxic, because of the risk of **thyroid storm**. The aim is clinical and biochemical euthyroidism before surgery.

1. Antithyroid drug: carbimazole, typically 20–40 mg orally daily initially (up to 60 mg in severe disease; formularies differ), titrated to response over 6–8 weeks (propylthiouracil in the first trimester of pregnancy and in thyroid storm).
2. Beta-blockade for symptom control: propranolol 20–40 mg orally 6–8 hourly, adjusted to a resting pulse below about 90 per minute; it is also the mainstay in patients intolerant of thionamides.
3. Iodine before surgery for Graves disease: Lugol's iodine 5–7 drops (about 0.25–0.35 mL) orally three times daily, or saturated potassium iodide 1–2 drops three times daily, for about 10 days before operation. Iodine reduces gland vascularity and blood loss and inhibits hormone release (the Wolff–Chaikoff effect); its effect wears off after 2–3 weeks, so it is timed to the date of surgery.
4. In urgent cases or drug intolerance, rapid preparation with beta-blocker, iodine, glucocorticoid and sometimes cholestyramine can render the patient safe within about a week, under close supervision.

Iodine is not usually given for toxic nodular goitre, in which it may worsen thyrotoxicosis by supplying substrate to autonomous nodules (the Jod–Basedow effect), although practice varies.`,
        },
        {
          title: `Thyroid storm`,
          content: `Thyroid storm is a life-threatening decompensation of thyrotoxicosis, precipitated by surgery in an unprepared patient, infection, trauma, parturition or radioiodine. It presents with hyperpyrexia, marked tachycardia or atrial fibrillation, heart failure, agitation, delirium, vomiting, diarrhoea and jaundice. Mortality is high even with treatment. The diagnosis is clinical; the **Burch–Wartofsky Point Scale** scores temperature, central nervous system effects, gastrointestinal and hepatic dysfunction, heart rate, heart failure, atrial fibrillation and the presence of a precipitant. A score of 45 or more is highly suggestive of storm, a score of 25–44 suggests impending storm, and a lower score makes storm unlikely. Treatment should not wait for thyroid function results. Management is in an intensive care setting:

- Supportive care: oxygen, cooling, intravenous fluids, treatment of the precipitant, avoid aspirin (which displaces hormone from binding proteins); paracetamol for fever.
- Beta-blockade: propranolol 60–80 mg orally every 4–6 hours (or intravenous esmolol or propranolol with monitoring), with caution in heart failure.
- Thionamide: propylthiouracil 500–1000 mg loading dose then 250 mg every 4 hours orally or by nasogastric tube (blocks T4 to T3 conversion), or methimazole 60–80 mg daily.
- Iodine **at least one hour after the thionamide**, so that it is not used as substrate: for example saturated potassium iodide 5 drops every 6 hours.
- Glucocorticoid: hydrocortisone 300 mg intravenously as a loading dose then 100 mg every 8 hours.

These regimens follow the 2016 ATA hyperthyroidism guideline; local protocols may differ.`,
        },
      ],
    },
    {
      title: `Preoperative Evaluation and Consent`,
      content: `Good preparation prevents most thyroid disasters. Every patient listed for thyroidectomy should have the following.

| Assessment | Purpose |
|---|---|
| Thyroid function tests | Confirm euthyroidism; toxic patients must be prepared first |
| Ultrasound with FNA as indicated | Establish the diagnosis and nodal status |
| Laryngoscopy (indirect, flexible nasendoscopy or video) | Document vocal cord movement before surgery for clinical and medicolegal reasons |
| Serum calcium (and vitamin D where available) | Baseline for post-operative comparison; detect coexisting hyperparathyroidism |
| Chest radiograph and thoracic inlet view or CT | Retrosternal extension, tracheal deviation and compression |
| CT neck and chest | Retrosternal goitre, invasive cancer, bulky nodal disease (avoid iodinated contrast if radioiodine is planned soon, or accept the delay) |
| Full blood count, grouping and cross-match | Large vascular goitres can bleed |
| Airway review with the anaesthetist | Plan intubation for compressed or deviated trachea |

Calcitonin and metanephrines are required when medullary carcinoma is suspected.`,
      subsections: [
        {
          title: `Informed consent`,
          content: `Consent should explain the reason for surgery, the alternatives, the extent of the operation and the possibility of extending it, and the specific risks: bleeding with possible return to theatre (around 1–2%), temporary voice change, permanent recurrent nerve palsy (around 1% or less in experienced hands for benign disease, higher for cancer and reoperation), change in high-pitched voice, temporary hypocalcaemia (common after total thyroidectomy, reported in up to a quarter or more of patients), permanent hypoparathyroidism (a few per cent at most), the need for lifelong levothyroxine after total thyroidectomy, scarring, and the rare need for tracheostomy. Professional singers and voice users should be told specifically about EBSLN injury. Surgeons should quote their own audited figures where possible rather than published ones.`,
        },
        {
          title: `Anaesthetic and airway considerations`,
          content: `Most thyroidectomies are done under general anaesthesia with an endotracheal tube, the patient supine with a sandbag between the shoulders and the neck extended. Large goitres, retrosternal extension and tracheal compression require a joint plan: awake fibreoptic intubation or videolaryngoscopy, a smaller reinforced tube, and a surgeon scrubbed and ready for an emergency surgical airway. When nerve monitoring is used, the anaesthetist must avoid long-acting neuromuscular blockade after induction. Extubation should be done with the surgeon present, and cord movement may be assessed at extubation.`,
        },
      ],
    },
    {
      title: `Operative Technique of Thyroidectomy`,
      content: `The principles of thyroidectomy are the same whether the operation is a lobectomy or a total thyroidectomy: adequate exposure, capsular dissection, identification and preservation of the recurrent laryngeal nerves and parathyroid glands, protection of the external branch of the superior laryngeal nerve, and meticulous haemostasis.

The terminology of resection should be precise:

| Operation | Definition |
|---|---|
| Hemithyroidectomy (lobectomy) | Removal of one lobe and the isthmus |
| Total thyroidectomy | Removal of all macroscopic thyroid tissue |
| Near-total thyroidectomy | Total on one side, leaving under 1 g near the nerve entry point on the other |
| Subtotal thyroidectomy | Bilateral resection leaving remnants (largely abandoned because of recurrence) |
| Completion thyroidectomy | Removal of the remaining lobe after previous lobectomy |
| Isthmusectomy | Removal of the isthmus alone, for small isthmic lesions |`,
      subsections: [
        {
          title: `Steps of total thyroidectomy`,
          content: `1. Position the patient supine with the neck extended, the head on a ring and a 15–20 degree head-up tilt to reduce venous pressure.
2. Make a symmetrical collar (Kocher) incision about two fingerbreadths above the sternal notch in a natural skin crease, long enough for safe exposure of the gland.
3. Raise subplatysmal flaps superiorly to the thyroid cartilage and inferiorly to the sternal notch.
4. Open the investing fascia in the midline between the strap muscles and retract them laterally; divide the straps high if needed for a large goitre, as their nerve supply (ansa cervicalis) enters inferiorly.
5. Mobilise the lobe medially, dividing the middle thyroid vein.
6. Dissect the upper pole, ligating the superior thyroid vessels individually and close to the gland, in the avascular space between the upper pole and the cricothyroid muscle, to protect the EBSLN.
7. Identify the superior parathyroid and preserve it with its blood supply, sweeping it posterolaterally off the capsule.
8. Identify the recurrent laryngeal nerve, usually in the tracheo-oesophageal groove inferiorly or at its relationship with the inferior thyroid artery, and trace it to its entry into the larynx.
9. Divide the branches of the inferior thyroid artery on the thyroid capsule (capsular dissection), not the main trunk laterally, preserving the inferior parathyroid blood supply.
10. Divide Berry's ligament carefully, with the nerve in view; avoid diathermy here.
11. Divide the isthmus or continue across the trachea and repeat on the opposite side; remove the pyramidal lobe.
12. Inspect the specimen for inadvertently removed parathyroid glands; if one is found, confirm by frozen section where possible, mince it and autotransplant it into a pocket in the sternocleidomastoid muscle.
13. Secure haemostasis with a Valsalva manoeuvre performed by the anaesthetist; approximate the strap muscles loosely in the midline so that blood can escape superficially; close platysma and skin.

Drains do not prevent or reliably reveal haematoma and are not routinely needed; many surgeons use them selectively after large goitres or neck dissection.`,
        },
        {
          title: `Adjuncts and newer approaches`,
          content: `- **Intraoperative nerve monitoring** confirms nerve identification and function; loss of signal on the first side may lead the surgeon to stage the operation, avoiding bilateral palsy. It does not replace visual identification and is not universally available.
- **Energy devices** (ultrasonic shears, bipolar sealing) can reduce operating time, but their lateral thermal spread is dangerous near the nerve.
- **Parathyroid autofluorescence** imaging helps identify parathyroids where available.
- Remote-access approaches (transaxillary, transoral endoscopic) avoid a neck scar in selected benign cases but require special training and equipment.

In a resource-limited setting, careful conventional technique with loupe magnification, bipolar diathermy and ligatures remains entirely safe and is the standard to master.`,
        },
        {
          title: `Delivering a retrosternal goitre`,
          content: `Most retrosternal goitres can be delivered through the neck. Divide the strap muscles to improve exposure, ligate the superior pole vessels and the middle vein first to mobilise the cervical portion, then use gentle finger dissection within the capsular plane to lift the intrathoracic component upwards. The inferior thyroid veins are found and ligated as the gland emerges. Traction must be gentle because the recurrent nerve may be displaced and stretched over the mass. If the goitre cannot be delivered safely, or there is bleeding from the mediastinum, a partial or full median sternotomy is required, and the possibility should be included in the consent and the cardiothoracic team alerted for large or recurrent goitres.`,
        },
      ],
    },
    {
      title: `Complications of Thyroid Surgery`,
      content: `Complications can be grouped by timing and by structure. The serious ones are post-operative haemorrhage with airway obstruction, recurrent laryngeal nerve palsy and hypoparathyroidism.

| Timing | Complication |
|---|---|
| Intraoperative | Haemorrhage, nerve injury, parathyroid removal, tracheal or oesophageal injury, pneumothorax (retrosternal dissection), air embolism |
| Early (first 24–48 hours) | Haematoma with airway compromise, laryngeal oedema, bilateral cord palsy with stridor, hypocalcaemia, thyroid storm |
| Intermediate | Wound infection, seroma, transient hypocalcaemia, voice change |
| Late | Permanent hypoparathyroidism, permanent nerve palsy, hypothyroidism, recurrent hyperthyroidism, recurrent goitre, hypertrophic or keloid scar, tracheomalacia (rare) |`,
      subsections: [
        {
          title: `Post-operative haemorrhage and airway compromise`,
          content: `A tension haematoma deep to the strap muscles is the most immediately life-threatening complication. Most occur within the first 6–8 hours, though some appear later. The mechanism of airway obstruction is mainly **venous and lymphatic congestion causing laryngeal oedema**, not simple tracheal compression, which is why the airway may remain difficult even after the clot is evacuated.

Warning signs are neck swelling, pain or pressure in the neck, anxiety, dysphagia, voice change, stridor and falling oxygen saturation. Management is immediate:

1. Call for senior surgical and anaesthetic help, give high-flow oxygen and sit the patient up.
2. If the airway is compromised, **open the wound at the bedside**: remove skin sutures and open the strap muscle layer, and evacuate the clot (the SCOOP approach: skin exposure, cut sutures, open skin, open muscles, pack the wound).
3. Transfer to theatre for formal exploration, control of the bleeding vessel and re-closure; intubation may be difficult because of laryngeal oedema.

Every ward that receives thyroidectomy patients should keep suture removal equipment at the bedside, and nurses should be trained to recognise the warning signs.`,
        },
        {
          title: `Recurrent laryngeal nerve injury`,
          content: `Injury may be from division, traction, crushing, diathermy heat, ligature or ischaemia. Transient palsy (recovering within about 6–12 months) is more common than permanent palsy. Risk is higher with cancer, retrosternal goitre, Graves disease, reoperation and central neck dissection.

| Injury | Usual presentation | Management |
|---|---|---|
| Unilateral RLN | Hoarse, breathy voice, weak cough, aspiration of thin fluids; some patients compensate | Speech therapy; wait for recovery; injection medialisation or thyroplasty for persistent symptoms |
| Bilateral RLN | Cords lie in the paramedian position; stridor and respiratory distress at extubation or later, often with a near-normal voice | Re-intubation; tracheostomy if no recovery; later cordotomy or arytenoidectomy |
| External branch of SLN | Loss of high pitch, voice fatigue, weak projection | Speech therapy; usually no surgical treatment |

If the nerve is recognised as divided at operation, primary tension-free repair or reinnervation (for example ansa cervicalis to RLN) can restore cord bulk and tone though not normal movement. Post-operative laryngoscopy should be performed in any patient with a voice change, and ideally in all patients.`,
        },
        {
          title: `Hypocalcaemia and hypoparathyroidism`,
          content: `Post-operative hypocalcaemia after total thyroidectomy is usually caused by parathyroid ischaemia or inadvertent removal; less commonly it reflects hungry bone after thyrotoxicosis or haemodilution. Symptoms usually begin on the first or second post-operative day: circumoral and digital paraesthesia, muscle cramps, carpopedal spasm, and in severe cases laryngospasm, seizures and prolonged QT interval with arrhythmia. **Chvostek's sign** (facial twitching on tapping the facial nerve anterior to the ear) and **Trousseau's sign** (carpal spasm with a blood pressure cuff inflated above systolic pressure for up to 3 minutes) indicate neuromuscular irritability; Trousseau's sign is more specific.

Monitoring: check corrected (or ionised) calcium at intervals after total thyroidectomy, and where available a PTH level a few hours after surgery; a low early PTH predicts clinically significant hypocalcaemia and allows early supplementation and earlier safe discharge.

Treatment:

- Mild or asymptomatic: oral calcium carbonate (for example 1–2 g of elemental calcium daily in divided doses, increased as needed) with or without calcitriol 0.25–0.5 micrograms orally twice daily.
- Severe or symptomatic (tetany, seizures, arrhythmia, laryngospasm): 10–20 mL of 10% calcium gluconate intravenously, diluted and given over about 10 minutes with cardiac monitoring, followed by an infusion of calcium gluconate in saline or dextrose; correct hypomagnesaemia, without which hypocalcaemia is refractory.
- Calcium chloride is more irritant and is best given through a central or large vein; extravasation of either salt can cause skin necrosis.

Hypoparathyroidism persisting beyond 6 months after surgery is considered permanent and requires lifelong calcium and active vitamin D, aiming for a low-normal serum calcium to limit hypercalciuria, nephrocalcinosis and renal impairment.`,
        },
        {
          title: `Other complications`,
          content: `- **Hypothyroidism** is expected after total thyroidectomy and occurs in a proportion after lobectomy, so TSH should be checked after lobectomy.
- **Recurrent hyperthyroidism** follows subtotal resection for Graves disease; it is treated with radioiodine or antithyroid drugs where possible rather than reoperation.
- **Recurrent goitre** after partial thyroidectomy for multinodular goitre is common over the long term; reoperation carries a much higher risk of nerve and parathyroid injury.
- **Keloid and hypertrophic scars** are common in our population; a well-placed incision, tension-free closure and early intralesional steroid for keloid-prone patients help.
- **Tracheomalacia** after removal of a long-standing compressive goitre is rare; if the trachea collapses at extubation, re-intubate and consider tracheostomy or tracheopexy.
- **Wound infection and seroma** are uncommon; thyroidectomy is a clean operation and routine antibiotic prophylaxis is generally not needed.`,
        },
      ],
    },
    {
      title: `Primary Hyperparathyroidism: Diagnosis`,
      content: `Primary hyperparathyroidism (PHPT) is autonomous overproduction of PTH, causing hypercalcaemia. In countries with routine biochemical screening it is among the commonest endocrine disorders and most patients are detected with asymptomatic hypercalcaemia. In Nigeria and much of Africa it is diagnosed less often, and published case series have described patients presenting late with advanced skeletal disease, renal stones and large adenomas. The true prevalence locally is not known.

| Cause of primary HPT | Approximate share | Notes |
|---|---|---|
| Single adenoma | 80–85% | Suitable for focused surgery when localised |
| Multigland hyperplasia | 10–15% | MEN 1, MEN 2A, lithium, familial syndromes |
| Double adenoma | A few per cent | Missed if only one gland is sought |
| Parathyroid carcinoma | Under 1% | Very high calcium and PTH, palpable neck mass, hoarseness |`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The classical mnemonic "bones, stones, abdominal groans and psychic moans" summarises the features of hypercalcaemia and PTH excess:

- **Bones**: osteoporosis (especially cortical bone of the distal radius), bone pain, fragility fractures, and in severe disease osteitis fibrosa cystica with subperiosteal resorption of the phalanges, a "salt and pepper" skull and brown tumours.
- **Stones**: nephrolithiasis, nephrocalcinosis, polyuria and renal impairment.
- **Groans**: constipation, nausea, peptic ulceration and pancreatitis.
- **Moans**: fatigue, depression, poor concentration and, with severe hypercalcaemia, confusion and coma.
- Others: hypertension, shortened QT interval, muscle weakness.

A **hypercalcaemic crisis** (serum calcium usually above 3.5 mmol/L) presents with dehydration, vomiting, confusion and renal failure and is a medical emergency.`,
        },
        {
          title: `Biochemical diagnosis`,
          content: `The diagnosis of PHPT is biochemical: **raised serum calcium (corrected for albumin, or ionised) with a raised or inappropriately normal PTH**. A normal PTH is inappropriate in hypercalcaemia because the calcium-sensing receptor should suppress it. Supporting findings are a low or low-normal phosphate, raised alkaline phosphatase in bone disease, and raised 24-hour urinary calcium. Vitamin D should be measured, because deficiency is common and can mask hypercalcaemia or exaggerate PTH; it should be cautiously replaced.

| Condition | Calcium | PTH | Key distinguishing feature |
|---|---|---|---|
| Primary HPT | High | High or inappropriately normal | Low phosphate, normal or high urinary calcium |
| Familial hypocalciuric hypercalcaemia | Mildly high | Normal or mildly high | Calcium to creatinine clearance ratio below 0.01; family history; no surgery |
| Malignancy (PTH-related peptide, bone metastases, myeloma) | High, often very high | Suppressed | Evidence of cancer; PTHrP raised |
| Granulomatous disease (sarcoidosis, tuberculosis) | High | Suppressed | Raised calcitriol |
| Vitamin D toxicity, milk-alkali syndrome, thiazides | High | Suppressed | Drug or supplement history |
| Secondary HPT (CKD, vitamin D deficiency) | Low or normal | High | Underlying renal disease or deficiency |
| Tertiary HPT | High | High | Long-standing secondary HPT, often after renal transplant |

Familial hypocalciuric hypercalcaemia must be excluded because parathyroidectomy does not cure it.`,
        },
        {
          title: `Localisation studies`,
          content: `Localisation studies are performed **only after the biochemical diagnosis is made and the decision to operate is taken**. They do not diagnose PHPT and a negative scan is not a reason to withhold surgery from a patient who meets the criteria; it simply means a bilateral exploration is needed.

| Study | Strengths | Limitations |
|---|---|---|
| Neck ultrasound | Cheap, widely available, also assesses the thyroid | Operator dependent; misses ectopic mediastinal and retro-oesophageal glands |
| Technetium-99m sestamibi scintigraphy (with SPECT or SPECT-CT) | Good for single adenomas and ectopic glands | Less sensitive for multigland disease; thyroid nodules can give false positives; limited availability |
| Four-dimensional CT | High sensitivity, good for reoperation | Radiation dose; needs specialist reporting |
| Choline PET-CT | Very sensitive in difficult cases | Expensive and rarely available |
| Selective venous sampling | For reoperative cases with negative imaging | Invasive, specialist only |

Concordant ultrasound and sestamibi localisation of a single gland allows a focused (minimally invasive) parathyroidectomy.`,
        },
      ],
    },
    {
      title: `Parathyroidectomy and Hyperparathyroidism Variants`,
      content: `Parathyroidectomy is the only curative treatment for PHPT, and in experienced hands it cures the large majority of patients with low morbidity. Surgery is recommended for all symptomatic patients. For asymptomatic patients, international workshop guidelines recommend surgery if any of the following apply; thresholds have varied slightly between editions, so check the current version:

- Serum calcium more than 0.25 mmol/L (1 mg/dL) above the upper limit of normal.
- Osteoporosis on bone densitometry (T-score of minus 2.5 or lower) or a vertebral fracture.
- Reduced renal function (creatinine clearance below 60 mL/min), nephrolithiasis or nephrocalcinosis, or marked hypercalciuria (in the Fifth Workshop, above about 250 mg per day in women and 300 mg per day in men).
- Age under 50 years.
- Patients for whom medical surveillance is neither desired nor possible, a common situation in Nigerian practice (a criterion from the Fourth Workshop and the AAES guideline).

The Fifth Workshop and the AAES guideline also accept parathyroidectomy for patients who meet none of these criteria, provided there is no contraindication, because surgery is the only cure.`,
      subsections: [
        {
          title: `Operative approaches`,
          content: `- **Focused parathyroidectomy**: through a small incision over the localised gland, the adenoma is excised and, where available, the success confirmed by **intraoperative PTH** (a fall of more than 50% from the highest pre-excision value at 10 minutes, the Miami criterion).
- **Bilateral neck exploration**: all four glands are identified; abnormal glands are removed. It is the standard when imaging is negative or discordant, when multigland disease is suspected (MEN, lithium, familial), and when intraoperative PTH is unavailable, as in many of our centres.
- **Multigland hyperplasia**: subtotal parathyroidectomy (three and a half glands, leaving a well-vascularised remnant of about 50 mg marked with a clip) or total parathyroidectomy with autotransplantation into forearm muscle; a transcervical thymectomy is usually added because supernumerary glands often lie in the thymus.
- **Parathyroid carcinoma**: en bloc resection with the ipsilateral thyroid lobe and any involved tissue, avoiding capsular rupture, which causes implantation and recurrence.

When a gland is missing at exploration, look systematically: the thymus and thyrothymic ligament for an inferior gland, the retro-oesophageal and paraoesophageal space for a superior gland, the carotid sheath, and within the thyroid (intraoperative ultrasound may help). Blind sternotomy at the first operation is not recommended.`,
        },
        {
          title: `Pre and post-operative care`,
          content: `Before operation, correct dehydration and severe hypercalcaemia. A hypercalcaemic crisis is treated with intravenous 0.9% saline (often several litres in the first 24 hours, guided by cardiac and renal status), then a bisphosphonate such as zoledronic acid 4 mg intravenously over at least 15 minutes (or pamidronate) once rehydrated; calcitonin acts rapidly but briefly; loop diuretics only after volume repletion. Cinacalcet lowers calcium in patients who cannot have surgery.

After successful parathyroidectomy, calcium falls within hours. Patients with severe bone disease (raised alkaline phosphatase, osteitis fibrosa cystica) are at risk of **hungry bone syndrome**: profound and prolonged hypocalcaemia, hypophosphataemia and hypomagnesaemia as the demineralised skeleton takes up mineral. It may need intravenous calcium for days and large doses of oral calcium and calcitriol for weeks; some surgeons start calcitriol before surgery in high-risk patients. Bone density improves substantially in the years after cure.`,
        },
        {
          title: `Secondary and tertiary hyperparathyroidism`,
          content: `**Secondary hyperparathyroidism** is a physiological response to low calcium, most often in chronic kidney disease (phosphate retention, reduced calcitriol, resistance to PTH) and vitamin D deficiency. Calcium is low or normal and PTH high. Treatment is medical: phosphate binders, dietary phosphate restriction, active vitamin D analogues and calcimimetics such as cinacalcet. Surgery (subtotal or total parathyroidectomy with autotransplantation) is reserved for patients with severe disease refractory to medical therapy: intractable pruritus, bone pain, fractures, calciphylaxis or extremely high PTH.

**Tertiary hyperparathyroidism** is autonomous parathyroid function after long-standing secondary hyperparathyroidism, typically persisting after successful renal transplantation, with hypercalcaemia and high PTH. Persistent hypercalcaemia beyond about a year after transplantation, or with graft dysfunction, is an indication for parathyroidectomy. In Nigeria, the growing number of patients on long-term haemodialysis means that these conditions are increasingly encountered by surgeons.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Thyroid and parathyroid disease in children, pregnant women and older adults differs in presentation, risk and management, and each group needs a deliberate approach.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Thyroid nodules are less common in children but a higher proportion are malignant than in adults. Paediatric differentiated thyroid cancer, usually papillary, more often presents with extensive nodal and lung metastases, yet survival is excellent. Total thyroidectomy is the usual operation for confirmed cancer, and surgery should be done by high-volume surgeons because children have a higher rate of hypoparathyroidism. Graves disease in children is often treated first with antithyroid drugs; thyroidectomy is preferred to radioiodine in young children and for large goitres. Prophylactic thyroidectomy in RET mutation carriers (MEN 2) is timed by the specific mutation. Thyroglossal cysts, the commonest midline neck swelling in children, are treated by Sistrunk's operation, removing the central part of the hyoid bone with the tract.`,
        },
        {
          title: `Pregnancy`,
          content: `Physiological changes (raised thyroid-binding globulin, human chorionic gonadotrophin stimulation of the TSH receptor in the first trimester) alter the interpretation of thyroid function tests, and trimester-specific reference ranges should be used.

- Hyperthyroidism: propylthiouracil is preferred in the first trimester because carbimazole and methimazole are associated with embryopathy; many guidelines then switch to carbimazole or methimazole for the rest of pregnancy because of the hepatotoxicity of propylthiouracil. The lowest dose that keeps free T4 at the upper limit of normal is used to protect the fetal thyroid. Radioiodine is absolutely contraindicated.
- Thyroidectomy, if required (drug intolerance, very high requirements, compressive goitre), is safest in the **second trimester**.
- A thyroid nodule found in pregnancy can be evaluated with ultrasound and FNA; surgery for differentiated cancer is usually deferred until after delivery unless the tumour grows substantially or there are nodal metastases, in which case it can be done in the second trimester.
- Primary hyperparathyroidism in pregnancy carries risks of neonatal hypocalcaemia and maternal hypercalcaemic crisis; parathyroidectomy in the second trimester is generally recommended for significant disease.`,
        },
        {
          title: `Older adults`,
          content: `Older patients more often have large long-standing multinodular goitres, retrosternal extension and comorbidity, and the cancers they develop are more often aggressive (anaplastic, poorly differentiated). Age over 55 years increases stage. Apathetic hyperthyroidism may present with atrial fibrillation, heart failure or weight loss without classical symptoms. Thyroid surgery is generally well tolerated by older adults if cardiovascular and pulmonary status are optimised, and should not be denied on age alone; equally, small low-risk lesions may reasonably be observed when life expectancy is limited.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Thyroid and parathyroid surgery is safely practised throughout Nigeria, but the context shapes every decision. Late presentation with very large or retrosternal goitres, cost of investigations, limited access to radioiodine and nuclear medicine, and uncertain long-term follow-up are common challenges.`,
      subsections: [
        {
          title: `Adapting investigation and surgery`,
          content: `- **Prioritise essential tests**: TSH and free T4, ultrasound (now widely available), FNAC, laryngoscopy, chest radiograph or CT for retrosternal disease, and serum calcium. Expensive tests that will not change management should be avoided.
- **Plan surgery for the follow-up the patient can realistically attend.** For a patient who cannot easily return for completion thyroidectomy or long-term thyroglobulin monitoring, a total thyroidectomy at the first operation may be justified more often than guidelines written for well-resourced settings suggest; but total thyroidectomy commits the patient to lifelong levothyroxine, which must be affordable and reliably available.
- **Without intraoperative PTH or nerve monitoring**, rely on meticulous anatomy: visual identification of the nerve and of four parathyroid glands, bilateral exploration for PHPT, and frozen section or careful inspection of excised tissue.
- **Post-operative calcium**: where PTH assay is not available, serial serum calcium measurements and clinical review, with a low threshold for oral calcium supplements after total thyroidectomy, are a safe substitute.
- **Radioiodine**: refer appropriate patients to nuclear medicine centres; where radioiodine is unavailable, complete surgical clearance and TSH suppression become even more important.`,
        },
        {
          title: `Systems for safer thyroid surgery`,
          content: `- Use the WHO Surgical Safety Checklist with explicit discussion of airway, expected blood loss and availability of blood.
- Keep a suture-removal kit and a tracheostomy set accessible on the ward for every post-thyroidectomy patient.
- Train ward nurses in the early signs of haematoma and hypocalcaemia, and agree a calcium monitoring protocol.
- Audit the unit's own rates of nerve palsy (with post-operative laryngoscopy), hypocalcaemia and return to theatre, and use these figures when consenting patients.
- Develop multidisciplinary care with endocrinologists, pathologists, radiologists and nuclear medicine physicians, ideally through a thyroid tumour board.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The recurrent laryngeal nerve must be positively identified and traced to its laryngeal entry; the right nerve may be non-recurrent in association with an aberrant right subclavian artery.`,
    `The superior parathyroids (fourth pouch) are constant in position; the inferior parathyroids (third pouch, with the thymus) are variable and may lie in the thymus or mediastinum.`,
    `Both parathyroids usually depend on the inferior thyroid artery, so capsular dissection and ligation of arterial branches on the thyroid surface preserve them.`,
    `TSH is the first test for every thyroid swelling; a suppressed TSH calls for scintigraphy, because a hot nodule is almost never malignant and need not be aspirated.`,
    `Ultrasound risk pattern plus nodule size decides which nodules need FNA; the Bethesda category then defines the risk of malignancy and the next step.`,
    `Cytology cannot distinguish follicular adenoma from carcinoma; Bethesda IV nodules need diagnostic lobectomy, and frozen section is of little value for them.`,
    `In differentiated thyroid cancer, age 55 years is the staging cut-off, and the ATA recurrence risk guides radioiodine and TSH suppression.`,
    `Medullary carcinoma needs calcitonin, RET testing and exclusion of phaeochromocytoma before thyroidectomy; radioiodine has no role.`,
    `Toxic patients must be rendered euthyroid before elective thyroidectomy; Lugol's iodine for about 10 days before surgery reduces vascularity in Graves disease.`,
    `A tense neck haematoma with airway compromise is treated by opening the wound at the bedside before transfer to theatre.`,
    `Bilateral recurrent nerve palsy presents with stridor and a near-normal voice, because the cords lie in the paramedian position.`,
    `Primary hyperparathyroidism is a biochemical diagnosis; localisation studies plan surgery and a negative scan does not exclude it or forbid operation.`,
  ],

  examTips: [
    `When asked to evaluate a thyroid nodule, give the sequence: history and examination, TSH, ultrasound with risk pattern, FNA according to thresholds, Bethesda category, management.`,
    `Be able to draw the course of both recurrent laryngeal nerves and state where they are most at risk: near Berry's ligament and at the inferior thyroid artery.`,
    `List complications of thyroidectomy by timing (intraoperative, early, intermediate, late); examiners expect haematoma, nerve injury and hypocalcaemia first, with their management.`,
    `For hypercalcaemia, state that a raised or inappropriately normal PTH means primary hyperparathyroidism, and mention familial hypocalciuric hypercalcaemia as the condition surgery does not cure.`,
    `In MEN 2 questions, always say "exclude phaeochromocytoma before neck surgery" and "RET testing for the patient and family".`,
    `Know the Bethesda categories and the action for each; a table drawn from memory earns marks in both MBBS and fellowship examinations.`,
    `In clinical examinations, check for retrosternal extension (lower border, Pemberton's sign, tracheal position) and mention preoperative laryngoscopy.`,
  ],

  clinicalPearls: [
    `A patient with a recurrent laryngeal nerve palsy may have a normal voice; only laryngoscopy before surgery reveals it.`,
    `Hoarseness in a patient with a goitre who has never had surgery is malignancy until proven otherwise.`,
    `Airway obstruction after thyroidectomy haematoma is mainly from laryngeal oedema caused by venous congestion, so the airway may stay difficult even after the clot is evacuated.`,
    `Refractory hypocalcaemia that does not respond to calcium often reflects low magnesium; measure and correct it.`,
    `A raised alkaline phosphatase before parathyroidectomy warns of hungry bone syndrome; plan intensive calcium replacement.`,
    `In a large goitre that has not been delivered easily, stop and reassess before pulling harder; the nerve is often stretched over the back of the mass.`,
    `A thyroid swelling that grows rapidly over weeks in an elderly patient should be biopsied with a core needle to distinguish anaplastic carcinoma from lymphoma, because their treatments differ completely.`,
  ],

  commonMistakes: [
    `Operating on a thyrotoxic patient without adequate preparation, risking thyroid storm on the table or in the first post-operative day.`,
    `Omitting preoperative laryngoscopy, so that a pre-existing cord palsy is wrongly attributed to surgery and bilateral palsy is not anticipated.`,
    `Mass ligation of the superior pole vessels or the inferior thyroid artery trunk, injuring the external branch of the superior laryngeal nerve or devascularising the parathyroids.`,
    `Ordering a sestamibi scan to diagnose hyperparathyroidism, or refusing surgery because the scan is negative.`,
    `Operating on medullary carcinoma without first excluding phaeochromocytoma.`,
    `Sending a patient with a neck haematoma and stridor to theatre without first opening the wound on the ward.`,
    `Giving iodine before the thionamide in thyroid storm, which supplies substrate for more hormone synthesis.`,
    `Treating a benign cytology result from a large or growing nodule as definitive reassurance without ultrasound follow-up.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the thyroid and parathyroid glands.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on the thyroid and parathyroid glands.`,
    `Randolph GW, editor. Surgery of the Thyroid and Parathyroid Glands. 3rd ed. Philadelphia: Elsevier; 2021.`,
    `Haugen BR, Alexander EK, Bible KC, et al. 2015 American Thyroid Association management guidelines for adult patients with thyroid nodules and differentiated thyroid cancer. Thyroid. 2016;26(1):1–133.`,
    `Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26(10):1343–1421.`,
    `Wells SA Jr, Asa SL, Dralle H, et al. Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma. Thyroid. 2015;25(6):567–610.`,
    `Cibas ES, Ali SZ. The 2017 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2017;27(11):1341–1346.`,
    `Tessler FN, Middleton WD, Grant EG, et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of the ACR TI-RADS Committee. J Am Coll Radiol. 2017;14(5):587–595.`,
    `Wilhelm SM, Wang TS, Ruan DT, et al. The American Association of Endocrine Surgeons guidelines for definitive management of primary hyperparathyroidism. JAMA Surg. 2016;151(10):959–968.`,
    `Bilezikian JP, Khan AA, Silverberg SJ, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37(11):2293–2314.`,
    `Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Ali SZ, Baloch ZW, Cochand-Priollet B, et al. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2023;33(9):1039–1044.`,
    `Iliff HA, El-Boghdadly K, Ahmad I, et al. Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines from the Difficult Airway Society, the British Association of Endocrine and Thyroid Surgeons and the British Association of Otorhinolaryngology, Head and Neck Surgery. Anaesthesia. 2022;77(1):82–95.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old woman has a 2.2 cm solitary thyroid nodule. TSH is normal. Ultrasound shows a solid, markedly hypoechoic nodule with irregular margins and microcalcifications, and no abnormal cervical nodes. What is the most appropriate next step?`,
      options: [
        `Radionuclide thyroid scan`,
        `Ultrasound-guided fine-needle aspiration cytology`,
        `Levothyroxine suppression and repeat ultrasound in 6 months`,
        `Total thyroidectomy without cytology`,
        `Serum calcitonin and observation`,
      ],
      correctAnswer: 1,
      explanation: `This nodule has a high-suspicion ATA pattern (solid, hypoechoic, irregular margins, microcalcifications) and exceeds the 1 cm threshold, so ultrasound-guided FNA is indicated to obtain a Bethesda category before deciding on surgery. A radionuclide scan is used only when TSH is suppressed. Levothyroxine suppression is ineffective and harmful. Proceeding to total thyroidectomy without cytology removes the opportunity to plan the extent of surgery. Routine calcitonin is not the standard next step and observation is inappropriate for a high-suspicion nodule.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old man undergoes FNA of a 3 cm solid thyroid nodule. The report reads "Follicular neoplasm (Bethesda IV)". He is euthyroid with no nodal disease. Which is the most appropriate management?`,
      options: [
        `Repeat FNA in 3 months`,
        `Radioactive iodine ablation`,
        `Total thyroidectomy with bilateral central neck dissection`,
        `Diagnostic hemithyroidectomy on the side of the nodule`,
        `Clinical observation with annual ultrasound`,
      ],
      correctAnswer: 3,
      explanation: `Cytology cannot distinguish follicular adenoma from follicular carcinoma, because carcinoma is defined by capsular or vascular invasion seen only on histology of the whole nodule. Diagnostic hemithyroidectomy is therefore standard for Bethesda IV, with completion thyroidectomy if carcinoma requiring it is found. Repeat FNA will give the same answer. Radioiodine is never given before a diagnosis and thyroidectomy. Total thyroidectomy with central dissection is overtreatment when most such nodules are benign. Observation ignores a malignancy risk of about a quarter to a third.`,
    },
    {
      id: 'q3',
      question: `Four hours after total thyroidectomy for a large multinodular goitre, a 50-year-old woman complains of neck tightness and difficulty breathing. Her neck is visibly swollen and tense, she has inspiratory stridor, and oxygen saturation is falling. What is the immediate priority?`,
      options: [
        `Open the skin and strap muscle layers at the bedside and evacuate the haematoma`,
        `Give intravenous calcium gluconate`,
        `Arrange an urgent CT of the neck`,
        `Give nebulised adrenaline and intravenous dexamethasone and observe`,
        `Perform a needle aspiration of the neck swelling`,
      ],
      correctAnswer: 0,
      explanation: `A tense post-thyroidectomy haematoma with stridor and desaturation is an airway emergency. The wound must be opened at the bedside, including the strap muscle layer, to decompress the venous and lymphatic congestion causing laryngeal oedema, before transfer to theatre for haemostasis. Calcium treats hypocalcaemic laryngospasm, which does not cause a tense swollen neck. CT wastes critical time. Adrenaline and steroids do not relieve a compressing clot. Needle aspiration cannot remove clotted blood and delays definitive decompression.`,
    },
    {
      id: 'q4',
      question: `On the second day after total thyroidectomy, a 34-year-old woman reports tingling around her mouth and fingers. Tapping anterior to the ear causes twitching of the upper lip. Serum corrected calcium is 1.78 mmol/L. Which is the most likely cause?`,
      options: [
        `Hypothyroidism from removal of the gland`,
        `Hypomagnesaemia from diuretic use`,
        `Recurrent laryngeal nerve injury`,
        `Thyroid storm`,
        `Parathyroid ischaemia or inadvertent parathyroid removal`,
      ],
      correctAnswer: 4,
      explanation: `Hypocalcaemia with a positive Chvostek sign after total thyroidectomy is most commonly due to parathyroid ischaemia from disruption of inferior thyroid artery branches, or inadvertent removal of a gland. Hypothyroidism develops over weeks and does not cause acute hypocalcaemia. Hypomagnesaemia can make hypocalcaemia refractory but is not the primary cause here and there is no diuretic history. Recurrent nerve injury affects the voice, not calcium. Thyroid storm presents with fever, tachycardia and agitation rather than paraesthesia.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old woman with Graves disease is listed for total thyroidectomy. She is clinically euthyroid on carbimazole and propranolol. What additional preoperative measure is specifically recommended to reduce intraoperative blood loss?`,
      options: [
        `Radioactive iodine 6 weeks before surgery`,
        `Stopping carbimazole 2 weeks before surgery`,
        `Lugol's iodine for about 10 days before surgery`,
        `Prednisolone for 2 weeks before surgery`,
        `Levothyroxine for 1 week before surgery`,
      ],
      correctAnswer: 2,
      explanation: `Inorganic iodine (Lugol's solution or potassium iodide) given for about 10 days before thyroidectomy for Graves disease reduces gland vascularity and blood flow, lowering blood loss, and also inhibits hormone release. Radioiodine before surgery is illogical and may worsen orbitopathy. Stopping carbimazole risks relapse of thyrotoxicosis and thyroid storm. Glucocorticoids are part of rapid preparation or storm treatment but are not the standard measure for vascularity. Levothyroxine before surgery has no role and would worsen thyrotoxicosis.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old man presents with a thyroid mass, diarrhoea and a family history of a brother who died suddenly during a "neck operation". FNA shows medullary carcinoma. Before thyroidectomy, which investigation is essential?`,
      options: [
        `Radioiodine uptake scan`,
        `Serum thyroglobulin`,
        `Plasma or urinary metanephrines`,
        `Thyroid peroxidase antibodies`,
        `Serum PTH-related peptide`,
      ],
      correctAnswer: 2,
      explanation: `Medullary carcinoma with a suggestive family history raises the possibility of MEN 2, which includes phaeochromocytoma. An unrecognised phaeochromocytoma can cause a fatal hypertensive crisis during neck surgery, so metanephrines must be measured and any phaeochromocytoma removed first. Medullary carcinoma does not take up iodine, so uptake scanning is irrelevant. Thyroglobulin is a marker for follicular-cell tumours, not C-cell tumours. Thyroid antibodies identify autoimmune thyroiditis. PTH-related peptide is relevant to malignant hypercalcaemia, not MTC preparation.`,
    },
    {
      id: 'q7',
      question: `During extubation after an apparently uneventful total thyroidectomy, a patient develops stridor and respiratory distress, yet her voice is almost normal when she speaks briefly. Laryngoscopy shows both vocal cords near the midline. What is the most likely diagnosis?`,
      options: [
        `Bilateral recurrent laryngeal nerve palsy`,
        `Unilateral recurrent laryngeal nerve palsy`,
        `Bilateral external superior laryngeal nerve injury`,
        `Hypocalcaemic laryngospasm`,
        `Tracheomalacia`,
      ],
      correctAnswer: 0,
      explanation: `In bilateral recurrent nerve palsy the cords lie in the paramedian position, producing airway obstruction and stridor while the voice may be surprisingly good because the cords are close together. Unilateral palsy causes hoarseness and breathy voice rather than stridor. External superior laryngeal nerve injury affects pitch, not the airway. Hypocalcaemic laryngospasm usually occurs a day or more after surgery with paraesthesia. Tracheomalacia causes airway collapse but the cords would move normally on laryngoscopy.`,
    },
    {
      id: 'q8',
      question: `A 60-year-old woman has recurrent renal stones and osteoporosis. Corrected calcium is 2.85 mmol/L (normal 2.15–2.60), PTH is 68 pg/mL (normal 15–65), phosphate is low and 24-hour urinary calcium is raised. Neck ultrasound and sestamibi scan show no abnormal gland. What is the best management?`,
      options: [
        `Repeat imaging annually and operate only if an adenoma is seen`,
        `Long-term cinacalcet as definitive treatment`,
        `Thiazide diuretic to reduce urinary calcium`,
        `Median sternotomy to search for a mediastinal adenoma`,
        `Bilateral neck exploration by an experienced parathyroid surgeon`,
      ],
      correctAnswer: 4,
      explanation: `She has primary hyperparathyroidism (high calcium with inappropriately high PTH, raised urinary calcium) with clear indications for surgery: stones and osteoporosis. Localisation studies only plan the operation; negative imaging means a bilateral neck exploration, which cures most patients. Waiting for a positive scan denies curative treatment. Cinacalcet is reserved for patients unfit for surgery. Thiazides raise serum calcium and are contraindicated. Sternotomy is not appropriate at a first operation without evidence of a mediastinal gland.`,
    },
    {
      id: 'q9',
      question: `A 47-year-old man has mild hypercalcaemia (2.70 mmol/L) with a PTH at the upper limit of normal. He is asymptomatic. His mother and sister have also been found to have high calcium. Which test best identifies a condition in which parathyroidectomy will not help?`,
      options: [
        `Sestamibi parathyroid scan`,
        `Calcium to creatinine clearance ratio from a 24-hour urine collection`,
        `Serum 1,25-dihydroxyvitamin D`,
        `Neck ultrasound`,
        `Serum alkaline phosphatase`,
      ],
      correctAnswer: 1,
      explanation: `Familial hypocalciuric hypercalcaemia, caused by inactivating calcium-sensing receptor mutations, gives mild hypercalcaemia with normal or mildly raised PTH and a family history, and is not cured by parathyroidectomy. A calcium to creatinine clearance ratio below 0.01 strongly suggests it. Sestamibi and ultrasound localise adenomas but do not distinguish this condition and can give false positives. Calcitriol is raised in granulomatous disease. Alkaline phosphatase reflects bone turnover and does not discriminate.`,
    },
    {
      id: 'q10',
      question: `A 25-year-old professional choir soloist has a right hemithyroidectomy. Afterwards her speaking voice is normal and laryngoscopy shows normal cord movement, but she cannot reach high notes and her voice tires quickly. Which structure was most likely injured?`,
      options: [
        `Right recurrent laryngeal nerve`,
        `Right hypoglossal nerve`,
        `Right ansa cervicalis`,
        `External branch of the right superior laryngeal nerve`,
        `Right vagus nerve above the superior laryngeal branch`,
      ],
      correctAnswer: 3,
      explanation: `The external branch of the superior laryngeal nerve supplies cricothyroid, which tenses the vocal cord. Injury, usually from mass ligation of the upper pole vessels, causes loss of high pitch and voice fatigue with apparently normal cord movement. Recurrent nerve injury impairs cord movement and causes hoarseness. Hypoglossal injury affects the tongue. Ansa cervicalis supplies the strap muscles and its injury is functionally trivial. A high vagal injury would paralyse the cord as well as cricothyroid.`,
    },
    {
      id: 'q11',
      question: `A 52-year-old woman has a nodular goitre for 15 years. She now has orthopnoea, and raising both arms above her head causes facial plethora and distended neck veins within a minute. The lower border of the gland cannot be palpated. Which investigation best plans her operation?`,
      options: [
        `Radionuclide thyroid scan`,
        `Barium swallow`,
        `Plain chest radiograph alone`,
        `Computed tomography of the neck and upper chest`,
        `Fine-needle aspiration of the cervical portion only`,
      ],
      correctAnswer: 3,
      explanation: `Pemberton's sign and an impalpable lower border indicate retrosternal goitre with thoracic inlet obstruction. CT of the neck and chest shows the inferior extent, tracheal compression and relationship to the great vessels, and determines whether a cervical approach will suffice or sternotomy may be needed; it also guides airway planning. A radionuclide scan gives functional rather than anatomical information. A barium swallow shows oesophageal compression only. A chest radiograph is useful but insufficient. FNA does not define extent.`,
    },
    {
      id: 'q12',
      question: `A 39-year-old woman has a 1.6 cm papillary carcinoma confined to the right lobe, with no extrathyroidal extension, no clinical or ultrasound evidence of nodal disease and no history of radiation. She lives close to the hospital and can attend follow-up. According to 2015 ATA guidance, which initial operation is acceptable?`,
      options: [
        `Isthmusectomy`,
        `Right hemithyroidectomy, or total thyroidectomy after shared decision-making`,
        `Total thyroidectomy with bilateral modified radical neck dissection`,
        `Right hemithyroidectomy with prophylactic lateral neck dissection`,
        `Active surveillance only`,
      ],
      correctAnswer: 1,
      explanation: `For differentiated cancers of 1–4 cm without extrathyroidal extension or clinical nodes, the 2015 ATA guidelines accept either lobectomy or total thyroidectomy, with the choice shared with the patient and influenced by plans for radioiodine and follow-up. Isthmusectomy is inadequate for a lobar tumour. Lateral neck dissection, prophylactic or bilateral, is not indicated without proven lateral nodal metastases. Active surveillance is an option mainly for low-risk microcarcinomas under 1 cm, not a 1.6 cm tumour.`,
    },
    {
      id: 'q13',
      question: `A 30-year-old woman with poorly controlled Graves disease undergoes emergency appendicectomy. Six hours later she has a temperature of 40.2 °C, pulse 160 per minute in atrial fibrillation, agitation and vomiting. In what order should propylthiouracil and iodine be started?`,
      options: [
        `Iodine first, then propylthiouracil an hour later`,
        `Both together at the same moment`,
        `Propylthiouracil first, then iodine at least an hour later`,
        `Iodine alone, as propylthiouracil is ineffective in storm`,
        `Propylthiouracil alone, as iodine is contraindicated in storm`,
      ],
      correctAnswer: 2,
      explanation: `This is thyroid storm. The thionamide is given first to block new hormone synthesis; iodine is given at least one hour later to block release of preformed hormone. Giving iodine first, or simultaneously, can supply substrate for more synthesis and worsen the storm. Propylthiouracil is the preferred thionamide in storm because it also inhibits peripheral conversion of T4 to T3, so it is not ineffective. Iodine is an important part of storm treatment and is not contraindicated when given in the right order.`,
    },
    {
      id: 'q14',
      question: `A 68-year-old woman with long-standing Hashimoto thyroiditis presents with a goitre that has enlarged rapidly over 6 weeks, causing mild dysphagia. FNA is inconclusive, showing many atypical lymphoid cells. What is the most appropriate next step?`,
      options: [
        `Core needle biopsy for histology and immunohistochemistry`,
        `Total thyroidectomy with central neck dissection`,
        `Radioactive iodine therapy`,
        `High-dose levothyroxine to shrink the goitre`,
        `Repeat FNA in 3 months`,
      ],
      correctAnswer: 0,
      explanation: `Rapid enlargement of a goitre in an older woman with Hashimoto thyroiditis and atypical lymphoid cells suggests primary thyroid lymphoma, which must be distinguished from anaplastic carcinoma. Core (or open) biopsy provides architecture and immunohistochemistry for diagnosis and subtyping. Lymphoma is treated with chemotherapy, often with radiotherapy, so total thyroidectomy is unnecessary. Radioiodine has no role. Levothyroxine will not shrink lymphoma. Waiting 3 months risks airway compromise from a rapidly growing tumour.`,
    },
    {
      id: 'q15',
      question: `A 58-year-old man on long-term haemodialysis has bone pain, severe pruritus and a PTH more than ten times the upper limit, with low-normal calcium and high phosphate, despite binders, calcitriol and cinacalcet. Which management is most appropriate?`,
      options: [
        `Focused excision of the largest gland on ultrasound`,
        `Single gland excision guided by sestamibi`,
        `Increase dialysis frequency and continue observation indefinitely`,
        `Thyroidectomy with removal of the lower parathyroids`,
        `Subtotal parathyroidectomy or total parathyroidectomy with autotransplantation`,
      ],
      correctAnswer: 4,
      explanation: `This is refractory secondary hyperparathyroidism in chronic kidney disease, a multigland hyperplastic disease. When medical treatment fails and symptoms are severe, the operation is subtotal parathyroidectomy (three and a half glands) or total parathyroidectomy with autotransplantation, often with cervical thymectomy. Removing a single gland, whether guided by ultrasound or sestamibi, leaves hyperplastic tissue and fails. Indefinite observation leaves him with severe symptoms and bone disease. Thyroidectomy has no role.`,
    },
    {
      id: 'q16',
      question: `A 64-year-old woman undergoes parathyroidectomy for a large adenoma. Preoperatively her alkaline phosphatase was markedly raised and radiographs showed subperiosteal resorption. On the third post-operative day her calcium is 1.65 mmol/L, phosphate low and magnesium low despite oral calcium. What is the most likely explanation?`,
      options: [
        `Inadvertent removal of all four parathyroid glands`,
        `Persistent hyperparathyroidism from a missed second adenoma`,
        `Familial hypocalciuric hypercalcaemia`,
        `Vitamin D toxicity`,
        `Hungry bone syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Hungry bone syndrome occurs after cure of severe hyperparathyroidism with bone disease, indicated by raised alkaline phosphatase and subperiosteal resorption: the demineralised skeleton takes up calcium, phosphate and magnesium, causing prolonged hypocalcaemia with low phosphate and magnesium. In hypoparathyroidism from loss of all glands, phosphate is typically high. A missed adenoma would cause persistent hypercalcaemia. Familial hypocalciuric hypercalcaemia causes high calcium. Vitamin D toxicity causes hypercalcaemia, not hypocalcaemia.`,
    },
    {
      id: 'q17',
      question: `During right thyroid lobectomy in a patient with an aberrant retro-oesophageal right subclavian artery noted on a previous CT, the surgeon cannot find the recurrent nerve in the tracheo-oesophageal groove low in the neck. What should the surgeon suspect and do?`,
      options: [
        `The nerve has been divided; proceed and arrange tracheostomy`,
        `The nerve is absent on the right; proceed without further search`,
        `A non-recurrent laryngeal nerve; look for a nerve passing directly from the vagus at a higher level before dividing transverse structures`,
        `The nerve lies anterior to the thyroid; dissect over the front of the gland`,
        `The nerve has been displaced into the mediastinum; perform a sternotomy`,
      ],
      correctAnswer: 2,
      explanation: `An aberrant right subclavian artery is associated with a non-recurrent right laryngeal nerve, which passes directly from the vagus to the larynx at about the level of the inferior thyroid artery or higher, and can be mistaken for a vessel. The surgeon should search for it before dividing any transverse structure. The nerve is not absent; it follows a different course. There is no reason to assume division. It does not run anterior to the gland, and sternotomy is unjustified.`,
    },
    {
      id: 'q18',
      question: `A 31-year-old woman, 18 weeks pregnant, has Graves disease that remains poorly controlled because of a severe rash with both carbimazole and propylthiouracil, and a goitre causing dysphagia. Which is the most appropriate definitive treatment?`,
      options: [
        `Radioactive iodine now`,
        `Defer all treatment until after delivery`,
        `High-dose propranolol alone until term`,
        `Thyroidectomy during the second trimester after brief preparation`,
        `Termination of pregnancy followed by radioiodine`,
      ],
      correctAnswer: 3,
      explanation: `When antithyroid drugs cannot be used in pregnancy, thyroidectomy in the second trimester is the treatment of choice, after brief preparation with beta-blocker and iodine. The second trimester carries the lowest risk of miscarriage and preterm labour. Radioiodine is absolutely contraindicated in pregnancy because it ablates the fetal thyroid. Deferring treatment leaves uncontrolled thyrotoxicosis, which harms mother and fetus. Beta-blockers alone do not control the disease and prolonged use may restrict fetal growth. Termination is not indicated.`,
    },
    {
      id: 'q19',
      question: `During total thyroidectomy, inspection of the specimen reveals a small yellow-brown gland on the posterior surface of the left lobe, separate from thyroid tissue. Frozen section confirms parathyroid. What should be done?`,
      options: [
        `Mince the gland and autotransplant it into a pocket in the sternocleidomastoid muscle`,
        `Discard it, as the remaining three glands will be sufficient`,
        `Suture it back onto the trachea`,
        `Send it for histology and start lifelong calcitriol immediately`,
        `Reimplant it whole under the skin of the neck`,
      ],
      correctAnswer: 0,
      explanation: `An inadvertently removed parathyroid gland should be minced into small fragments and autotransplanted into a muscle pocket, usually the sternocleidomastoid, where it revascularises and often regains function. Discarding it increases the risk of permanent hypoparathyroidism, especially if the other glands are devascularised. Suturing it onto the trachea or placing it whole under the skin does not provide a reliable vascular bed. Lifelong calcitriol is not justified before knowing whether hypoparathyroidism will occur or persist.`,
    },
    {
      id: 'q20',
      question: `A 46-year-old woman had a total thyroidectomy and radioiodine ablation for papillary carcinoma 3 years ago. Her stimulated thyroglobulin has risen progressively on three measurements, and thyroglobulin antibodies are negative. Which is the most appropriate next investigation?`,
      options: [
        `Repeat thyroglobulin in 2 years`,
        `Neck ultrasound to look for cervical nodal recurrence`,
        `Serum calcitonin`,
        `Sestamibi scan of the neck`,
        `Thyroid peroxidase antibodies`,
      ],
      correctAnswer: 1,
      explanation: `After total thyroidectomy and ablation, a rising thyroglobulin with negative antibodies indicates persistent or recurrent differentiated cancer. The commonest site is the cervical lymph nodes, best assessed by neck ultrasound with FNA of suspicious nodes, followed by cross-sectional imaging if negative. Waiting 2 years ignores evidence of recurrence. Calcitonin is a marker of medullary, not papillary, carcinoma. Sestamibi is for parathyroid localisation. Peroxidase antibodies are irrelevant after thyroid ablation.`,
    },
    {
      id: 'q21',
      question: `A 19-year-old man with a thyroid nodule is found to carry a RET codon 918 mutation, the mutation associated with MEN 2B. Which additional feature would you most expect to find on examination?`,
      options: [
        `Mucosal neuromas of the lips and tongue with a marfanoid habitus`,
        `Cutaneous lichen amyloidosis over the upper back`,
        `Multiple facial angiofibromas and collagenomas`,
        `Pituitary adenoma with acromegaly`,
        `Café au lait macules and axillary freckling`,
      ],
      correctAnswer: 0,
      explanation: `MEN 2B (codon 918 mutation) comprises medullary carcinoma, phaeochromocytoma, mucosal neuromas, intestinal ganglioneuromatosis and a marfanoid habitus, without hyperparathyroidism. Cutaneous lichen amyloidosis is associated with MEN 2A. Facial angiofibromas and collagenomas occur in MEN 1. Pituitary adenoma is a feature of MEN 1, with parathyroid and pancreatic tumours. Café au lait macules and axillary freckling are signs of neurofibromatosis type 1, which is linked with phaeochromocytoma but not medullary carcinoma.`,
    },
    {
      id: 'q22',
      question: `A 40-year-old woman with palpitations, weight loss and a single 3 cm thyroid nodule has a suppressed TSH and raised free T4. A technetium scan shows intense uptake in the nodule with suppression of the rest of the gland. She declines radioiodine. Which operation is most appropriate?`,
      options: [
        `Total thyroidectomy`,
        `Subtotal thyroidectomy`,
        `Isthmusectomy`,
        `Total thyroidectomy with central neck dissection`,
        `Hemithyroidectomy on the side of the nodule after rendering her euthyroid`,
      ],
      correctAnswer: 4,
      explanation: `A solitary toxic adenoma is treated by hemithyroidectomy on the affected side, after rendering the patient euthyroid. The suppressed contralateral lobe recovers normal function, and most patients do not need levothyroxine. Total thyroidectomy is unnecessary and commits her to lifelong replacement and higher parathyroid risk. Subtotal thyroidectomy is an outdated operation for Graves disease. Isthmusectomy does not remove a lobar nodule. Central neck dissection is for malignancy with nodal involvement, and a hot nodule is almost never malignant.`,
    },
    {
      id: 'q23',
      question: `A 72-year-old woman has a hard, rapidly enlarging thyroid mass over 4 weeks, with hoarseness and stridor at rest. Core biopsy shows anaplastic carcinoma with invasion of the trachea and oesophagus on CT, and multiple lung metastases. Which statement best describes management?`,
      options: [
        `Total thyroidectomy with laryngectomy offers a good chance of cure`,
        `Management is mainly palliative, with an open discussion about airway options including tracheostomy`,
        `Radioactive iodine is the treatment of choice`,
        `TSH suppression with high-dose levothyroxine controls the disease`,
        `Observation is appropriate because anaplastic carcinoma grows slowly`,
      ],
      correctAnswer: 1,
      explanation: `Anaplastic carcinoma with gross invasion and lung metastases is stage IVC with a very poor prognosis. Management is palliative, with symptom control and an honest discussion of airway options; tracheostomy may relieve stridor but is technically difficult through tumour and does not prolong meaningful life. Radical resection with laryngectomy does not achieve cure in metastatic disease. Anaplastic carcinoma does not concentrate iodine or respond to TSH suppression. It is among the fastest growing human cancers, so observation alone is not reasonable.`,
    },
    {
      id: 'q24',
      question: `On the first day after total thyroidectomy, a patient has severe carpopedal spasm and a prolonged QT interval. Calcium is 1.60 mmol/L. After intravenous calcium gluconate, the calcium rises briefly and then falls again despite a continuous infusion. What should be checked next?`,
      options: [
        `Serum TSH`,
        `Serum potassium`,
        `Serum magnesium`,
        `Serum thyroglobulin`,
        `Serum calcitonin`,
      ],
      correctAnswer: 2,
      explanation: `Hypomagnesaemia impairs PTH secretion and causes end-organ PTH resistance, making hypocalcaemia refractory to calcium replacement. Magnesium must be measured and corrected. TSH reflects thyroid hormone status and has no bearing on acute calcium handling. Potassium matters for arrhythmia but does not cause calcium refractoriness. Thyroglobulin is a cancer marker for follow-up. Calcitonin has a minimal physiological role in calcium balance in humans and is used as a marker of medullary carcinoma.`,
    },
    {
      id: 'q25',
      question: `A 35-year-old man is found to have a corrected calcium of 2.75 mmol/L with a raised PTH. He is asymptomatic, his creatinine clearance and bone density are normal, and there are no renal stones on imaging. He lives in a rural area and says he will not be able to return for regular blood tests. What is the most appropriate recommendation?`,
      options: [
        `Observe with annual calcium and creatinine`,
        `Start cinacalcet for life`,
        `Start a bisphosphonate and observe`,
        `Offer parathyroidectomy because he is under 50 years and surveillance is not feasible`,
        `Restrict dietary calcium strictly`,
      ],
      correctAnswer: 3,
      explanation: `International guidelines recommend parathyroidectomy for asymptomatic primary hyperparathyroidism in patients under 50 years and in those for whom medical surveillance is not desired or possible; he meets both criteria. Annual observation is unrealistic given his circumstances. Cinacalcet lowers calcium but is not curative, is expensive, and is reserved for those unfit for surgery. A bisphosphonate protects bone but leaves the disease untreated. Dietary calcium restriction can stimulate further PTH secretion and worsen bone loss.`,
    },
  ],
};

export default article;
