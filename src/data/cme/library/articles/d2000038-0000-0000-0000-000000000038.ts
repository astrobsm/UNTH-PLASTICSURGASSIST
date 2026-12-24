import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Benign Diseases of the Thyroid: Goitre, Nodules, Hyperthyroidism and Thyroiditis`,

  overview: `A swelling in the front of the neck that moves on swallowing is one of the commonest reasons a patient is referred to a general surgical clinic in Nigeria. Most of these swellings are benign: simple and multinodular goitres, solitary colloid nodules, cysts, the diffuse goitre of Graves disease and the various forms of thyroiditis. A minority are cancers, and a recurring theme of this lecture is how a surgeon separates the few that are malignant from the many that are not without either missing a cancer or operating unnecessarily. The second recurring theme is function: every thyroid swelling must be classified as euthyroid, hyperthyroid or hypothyroid before anything else is decided, because a thyrotoxic patient taken to theatre unprepared can die of thyroid storm on the table or in the recovery room.

Benign thyroid disease sits at the meeting point of surgery, endocrinology, nuclear medicine and radiology. The final-year student must be able to examine a goitre properly, interpret a set of thyroid function tests, describe the indications for thyroidectomy and recognise the complications that kill (haemorrhage with airway obstruction, bilateral recurrent laryngeal nerve palsy, severe hypocalcaemia and thyroid storm). The house officer must be able to prepare a thyrotoxic patient for surgery, check calcium after thyroidectomy, and act within minutes when the neck swells in the ward. The junior resident preparing for the membership examinations of the West African College of Surgeons or the National Postgraduate Medical College needs, in addition, the applied embryology and anatomy, the physiology of iodine and hormone synthesis, the evidence behind ultrasound risk stratification and the Bethesda cytology system, and a working knowledge of the place of antithyroid drugs, radioiodine and surgery in each type of hyperthyroidism.

The lecture begins with definitions and the size of the problem, then revises embryology, surgical anatomy and physiology, because the steps of a safe thyroidectomy follow directly from them. It sets out the classification of goitre and a structured clinical assessment, then the investigations and how to interpret them. It works through the thyroid nodule, simple and multinodular goitre (including retrosternal goitre), the three common causes of hyperthyroidism and the thyroiditides. It closes with preoperative preparation, the principles of thyroidectomy, postoperative complications and their management, special groups (children, pregnant women and the elderly) and practice where radioiodine, nerve monitoring and rapid calcium measurement may not be at hand. Malignant thyroid disease is the subject of a separate article in this library and is discussed here only where it must be excluded.`,

  learningObjectives: [
    'Define goitre, thyroid nodule, thyrotoxicosis and hyperthyroidism, and classify goitre clinically, by function and by aetiology.',
    'Describe the embryology and surgical anatomy of the thyroid gland, including the recurrent and superior laryngeal nerves and the parathyroid glands, and relate them to the steps of thyroidectomy.',
    'Take a focused history and perform a complete examination of a patient with a thyroid swelling, including assessment for retrosternal extension, airway compromise and thyroid status.',
    'Select and interpret thyroid function tests, thyroid antibodies, ultrasound with risk stratification, fine needle aspiration cytology reported by the Bethesda system, radionuclide scanning and cross-sectional imaging.',
    'Outline a step-by-step approach to the solitary thyroid nodule and to the multinodular goitre, and state the indications for surgery in benign thyroid disease.',
    'Compare antithyroid drugs, radioactive iodine and thyroidectomy in Graves disease, toxic multinodular goitre and toxic adenoma, and prepare a thyrotoxic patient safely for surgery.',
    'Distinguish the common forms of thyroiditis by their clinical features, investigations and management.',
    'Recognise and manage the complications of thyroidectomy, especially haemorrhage with airway compromise, recurrent laryngeal nerve injury, hypocalcaemia and thyroid storm.',
    'Adapt the management of benign thyroid disease to children, pregnant women, the elderly and resource-limited settings.',
  ],

  sections: [
    {
      title: 'Definitions and the size of the problem',
      content: `The thyroid is the largest purely endocrine gland in the body, normally weighing about 15–25 g in an adult. Disorders of the gland present to the surgeon in two ways: as a change in its size or shape (a goitre or a nodule) and as a change in its function (hyperthyroidism or hypothyroidism). The two must always be assessed together, because the same swelling can be euthyroid, toxic or hypothyroid, and this changes everything about its management.`,
      subsections: [
        {
          title: 'Core definitions',
          content: `- **Goitre** is any enlargement of the thyroid gland, whatever the cause. It is a clinical description, not a diagnosis.
- **Simple (non-toxic) goitre** is an enlargement that is not caused by inflammation or neoplasia and is not associated with hyperthyroidism or hypothyroidism.
- **Thyroid nodule** is a discrete lesion within the gland that is radiologically distinct from the surrounding parenchyma. A palpable nodule that has no ultrasound correlate is not a nodule.
- **Thyrotoxicosis** is the clinical state produced by excess circulating thyroid hormone from any source.
- **Hyperthyroidism** is thyrotoxicosis caused by excessive synthesis and secretion of hormone by the thyroid itself (Graves disease, toxic multinodular goitre, toxic adenoma). Thyrotoxicosis without hyperthyroidism occurs when stored hormone leaks out of an inflamed gland (thyroiditis) or is taken as tablets.
- **Thyroiditis** is inflammation of the gland, which may be acute (infective), subacute (granulomatous, painless or post-partum) or chronic (Hashimoto, Riedel).
- **Retrosternal goitre** is one in which a substantial portion of the gland lies below the thoracic inlet with the neck in the normal position. Definitions vary; a commonly used one is that more than half of the gland lies below the inlet.`,
        },
        {
          title: 'Epidemiology',
          content: `Worldwide, iodine deficiency has historically been the commonest cause of goitre, and endemic goitre is defined by the World Health Organization as goitre affecting more than 5% of school-age children in a population. Universal salt iodisation has dramatically reduced endemic goitre in many countries, including Nigeria, which adopted mandatory salt iodisation in the 1990s and has since been classed as iodine sufficient at the national level by international monitoring. Pockets of deficiency persist, and many adults now seen in Nigerian clinics developed their goitres in earlier decades.

Thyroid nodules are very common. Palpable nodules are found in roughly 5% of women and 1% of men in iodine-sufficient populations, while high-resolution ultrasound detects nodules in between one fifth and two thirds of randomly selected adults, the prevalence rising with age. The great majority are benign; cancer is found in roughly 7–15% of nodules that are evaluated, depending on age, sex, radiation exposure and other factors.

All forms of thyroid disease are several times commoner in women. Graves disease is the commonest cause of hyperthyroidism in iodine-sufficient regions, typically in women aged 20–50 years, whereas toxic nodular disease becomes relatively commoner with age and in areas of past iodine deficiency. Series from Nigerian teaching hospitals consistently report multinodular goitre as the commonest indication for thyroidectomy, a strong female preponderance, and late presentation with large, longstanding goitres, often after years of traditional or herbal treatment. Exact local prevalence figures vary between studies and regions and should not be quoted without their source.`,
        },
      ],
    },
    {
      title: 'Embryology and surgical anatomy',
      content: `Safe thyroid surgery is applied anatomy. The surgeon must know where the gland came from (because ectopic and residual tissue explain thyroglossal cysts, lingual thyroid and recurrent goitre), what holds it in place, how it is supplied, and the exact relationships of the nerves and parathyroid glands that are at risk.`,
      subsections: [
        {
          title: 'Embryology',
          content: `- The thyroid develops in the third to fourth week of gestation as a midline endodermal diverticulum from the floor of the pharynx at the **foramen caecum**, between the first and second pharyngeal arches.
- The diverticulum descends in front of the hyoid and laryngeal cartilages, remaining connected for a time to the tongue by the **thyroglossal duct**, which normally involutes by about the tenth week.
- Persistence of any part of the duct gives a **thyroglossal cyst** or sinus; the distal end may persist as a **pyramidal lobe** that ascends from the isthmus, usually to the left of the midline.
- Failure of descent gives a **lingual thyroid**, which may be the only functioning thyroid tissue; it must never be excised before a scan confirms that thyroid tissue exists in the neck.
- The parafollicular (C) cells come from the ultimobranchial body of the fourth pharyngeal pouch. The inferior parathyroid glands arise from the third pouch with the thymus and descend further than the superior glands, which arise from the fourth pouch. This explains why inferior parathyroids are more variable in position and may lie in the thymus or anterior mediastinum.`,
        },
        {
          title: 'Gross anatomy and fascial relations',
          content: `The gland consists of two lobes joined by an isthmus that lies over the second to fourth tracheal rings. Each lobe extends from the oblique line of the thyroid cartilage to about the sixth tracheal ring. The gland is enclosed by the pretracheal layer of deep cervical fascia, which condenses posteriorly into the **suspensory ligament of Berry**, binding each lobe to the cricoid cartilage and upper tracheal rings. Because of this attachment the gland moves upwards on swallowing, the single most useful clinical sign that a neck swelling is thyroid.

Superficial to the gland lie the strap muscles (sternohyoid and sternothyroid, supplied by the ansa cervicalis entering their lower parts, so they are divided high if division is needed). Posterolaterally lies the carotid sheath. Posteromedially lie the trachea, oesophagus and recurrent laryngeal nerves.`,
        },
        {
          title: 'Blood supply and venous drainage',
          content: `| Vessel | Origin | Surgical significance |
| --- | --- | --- |
| Superior thyroid artery | First anterior branch of the external carotid | Runs with the external branch of the superior laryngeal nerve; ligate close to the gland |
| Inferior thyroid artery | Thyrocervical trunk of the subclavian | Supplies the parathyroids; crosses the recurrent laryngeal nerve near Berry ligament |
| Thyroidea ima artery | Brachiocephalic trunk or aorta (present in a minority) | Can bleed during tracheostomy or isthmus division |
| Superior and middle thyroid veins | Drain to the internal jugular vein | The short middle vein tears easily when the lobe is mobilised |
| Inferior thyroid veins | Drain to the brachiocephalic veins | Can bleed from the lower pole and in retrosternal goitre |

The middle thyroid vein has no accompanying artery, and dividing it is the first step in mobilising the lobe medially to expose the tracheo-oesophageal groove.`,
        },
        {
          title: 'The laryngeal nerves',
          content: `The **recurrent laryngeal nerve** supplies all the intrinsic muscles of the larynx except cricothyroid, and sensation below the vocal cords. On the left it loops under the arch of the aorta and ascends in the tracheo-oesophageal groove. On the right it loops under the subclavian artery and ascends more obliquely, so it is more lateral and more vulnerable low in the neck. In a small proportion of people (well under 1%, almost always on the right and associated with an aberrant retro-oesophageal subclavian artery) the nerve is **non-recurrent** and passes directly from the vagus to the larynx at the level of the thyroid cartilage, where it can be divided by a surgeon expecting it lower down.

Near the gland the nerve has a variable relationship to the inferior thyroid artery (in front of, behind or between its branches) and frequently divides into two or more branches before entering the larynx. It is most at risk at the ligament of Berry, where it lies within millimetres of the gland, and in large or recurrent goitres where it may be displaced or stretched over the surface of a nodule. A tubercle of Zuckerkandl (a posterolateral projection of thyroid tissue) usually lies lateral to the nerve and points to it.

The **external branch of the superior laryngeal nerve** supplies cricothyroid, the muscle that tenses the vocal cord. It runs close to the superior thyroid vessels at the upper pole, and in a proportion of people crosses them near the gland, where mass ligation of the upper pole can injure it. Injury causes loss of the high pitch and voice fatigue, which matters most to singers, teachers, preachers and other professional voice users.`,
        },
        {
          title: 'The parathyroid glands',
          content: `- There are usually four parathyroid glands, each about 5 mm long and weighing 30–50 mg, yellow-brown and softer than fat. Supernumerary glands are found in a minority of people.
- The **superior glands** are fairly constant, lying on the posterior surface of the upper half of the lobe near the cricothyroid junction, usually dorsal (deep) to the recurrent laryngeal nerve.
- The **inferior glands** are more variable, usually near the lower pole and ventral (superficial) to the nerve, but they may be found in the thyrothymic ligament, the thymus or the mediastinum.
- Both are usually supplied by branches of the inferior thyroid artery. Ligating this artery trunk far from the gland, or stripping the capsule, devascularises them. The principle of **capsular dissection**, ligating the tertiary branches on the surface of the gland, protects both the nerve and the parathyroid blood supply.`,
        },
      ],
    },
    {
      title: 'Physiology and the role of iodine',
      content: `Most benign thyroid disease is explained by disturbances of three things: the supply of iodine, the drive from thyroid-stimulating hormone (TSH) or substances that mimic it, and autoimmune damage to the gland. A clear picture of normal physiology makes the investigations and drug actions straightforward.`,
      subsections: [
        {
          title: 'Hormone synthesis and control',
          content: `1. Iodide is actively trapped from the blood by the sodium-iodide symporter on the basal membrane of the follicular cell. This step is what radioiodine and technetium scans image.
2. Iodide is oxidised and bound to tyrosine residues on thyroglobulin within the colloid by thyroid peroxidase (organification), forming monoiodotyrosine and diiodotyrosine.
3. Coupling of these residues forms thyroxine (T4) and triiodothyronine (T3), stored in colloid bound to thyroglobulin.
4. On stimulation by TSH, colloid is taken back into the cell, thyroglobulin is digested and T4 and T3 are released into the blood.
5. The thyroid secretes mostly T4; most circulating T3, the active hormone, comes from peripheral deiodination of T4.
6. More than 99% of circulating hormone is protein bound, chiefly to thyroxine-binding globulin. Only the free fraction is active, which is why free T4 and free T3 are measured.
7. Thyrotrophin-releasing hormone from the hypothalamus stimulates TSH release from the anterior pituitary, and free T4 and T3 feed back negatively on both. Because the relationship is log-linear, small changes in free T4 produce large changes in TSH, making TSH the most sensitive single test of thyroid status in a patient with an intact pituitary.`,
        },
        {
          title: 'Drug and iodine effects on the gland',
          content: `| Agent | Site of action | Clinical use |
| --- | --- | --- |
| Carbimazole, methimazole | Block thyroid peroxidase (organification and coupling) | First-line antithyroid drugs |
| Propylthiouracil | Blocks thyroid peroxidase and peripheral T4 to T3 conversion | First trimester of pregnancy; thyroid storm |
| Iodine (Lugol iodine, potassium iodide) | Acutely inhibits hormone release and synthesis (Wolff-Chaikoff effect); reduces gland vascularity | Preoperative preparation in Graves disease; thyroid storm |
| Beta-blockers (propranolol) | Block adrenergic effects; propranolol weakly reduces T4 to T3 conversion | Symptom control |
| Glucocorticoids | Reduce T4 to T3 conversion; immunosuppressive | Thyroid storm; subacute thyroiditis; eye disease |
| Radioactive iodine (iodine-131) | Trapped and organified, then destroys follicular cells by beta emission | Definitive treatment of hyperthyroidism |

The Wolff-Chaikoff effect is temporary: the gland escapes from it within about 10–14 days, which is why iodine is given for a short period immediately before surgery and never as long-term treatment. In a nodular gland with autonomous areas, iodine loads (including iodinated contrast for CT) can precipitate thyrotoxicosis, the **Jod-Basedow phenomenon**.`,
        },
        {
          title: 'Pathogenesis of goitre',
          content: `Goitre develops when the gland enlarges in response to a stimulus to grow. In iodine deficiency, reduced hormone output raises TSH, which causes diffuse hyperplasia. Over years, cycles of hyperplasia and involution, with heterogeneity in the growth potential of individual follicles, produce nodules, colloid-filled areas, haemorrhage, fibrosis and calcification: the multinodular goitre. Some nodules become autonomous, functioning independently of TSH, which explains the late onset of toxicity in longstanding multinodular goitres. Other goitrogenic factors include dietary goitrogens (thiocyanates in incompletely processed cassava have been implicated in parts of Africa, particularly where iodine intake is also low), drugs such as lithium and amiodarone, inherited defects of hormone synthesis (dyshormonogenesis) and physiological demand in puberty and pregnancy. In Graves disease the stimulus is TSH receptor stimulating antibody; in Hashimoto thyroiditis it is lymphocytic infiltration together with TSH drive.`,
        },
      ],
    },
    {
      title: 'Classification of goitre',
      content: `No single classification serves every purpose. In clinical practice a goitre is described by three axes: its physical character, its function and its cause. A complete diagnosis names all three, for example "a non-toxic multinodular goitre with retrosternal extension" or "a diffuse toxic goitre (Graves disease)".`,
      subsections: [
        {
          title: 'Clinical, functional and aetiological',
          content: `| Axis | Categories |
| --- | --- |
| Physical | Diffuse; multinodular; solitary (dominant) nodule; retrosternal |
| Function | Non-toxic (euthyroid); toxic (hyperthyroid); hypothyroid |
| Cause | Physiological (puberty, pregnancy); iodine deficiency; goitrogens; dyshormonogenesis; autoimmune (Graves, Hashimoto); inflammatory (subacute, acute, Riedel); neoplastic (benign adenoma, malignant); infiltrative (rare) |

The classical surgical teaching, found in Bailey and Love, groups goitres as simple (diffuse hyperplastic or multinodular), toxic (diffuse, multinodular or toxic adenoma), neoplastic (benign or malignant), inflammatory (autoimmune, granulomatous, fibrosing, infective) and other (rare causes such as amyloid).`,
        },
        {
          title: 'WHO grading of goitre size',
          content: `The World Health Organization uses a simple palpation grading in population surveys of iodine deficiency.

| Grade | Description |
| --- | --- |
| 0 | No palpable or visible goitre |
| 1 | Goitre palpable but not visible with the neck in the normal position |
| 2 | Goitre clearly visible with the neck in the normal position |

This grading is useful for surveys but not for operative planning. Before surgery the size, extension and relations of a large goitre are defined by ultrasound and, where retrosternal extension or tracheal compression is suspected, by CT.`,
        },
      ],
    },
    {
      title: 'Clinical assessment of a thyroid swelling',
      content: `The clinical assessment must answer four questions, in order: Is the swelling thyroid? What is the patient's thyroid status? Is there any feature that suggests malignancy? Is the swelling causing, or about to cause, compression of the airway, oesophagus or great veins? The answers determine which investigations are needed and how urgently.`,
      subsections: [
        {
          title: 'History',
          content: `- **The swelling**: duration, rate of growth (slow over years, recent acceleration, or sudden painful enlargement suggesting haemorrhage into a nodule), pain and tenderness.
- **Compressive symptoms**: breathlessness or noisy breathing, especially lying flat or on exertion; choking sensation; dysphagia; facial swelling or fullness on lying down.
- **Voice**: hoarseness raises suspicion of recurrent laryngeal nerve involvement by cancer, though it can occur with large benign goitres.
- **Thyrotoxic symptoms**: heat intolerance, sweating, weight loss despite a good appetite, palpitations, tremor, anxiety, irritability, insomnia, frequent stools, menstrual irregularity, proximal weakness, eye symptoms (grittiness, protrusion, diplopia).
- **Hypothyroid symptoms**: cold intolerance, weight gain, constipation, lethargy, slowed thinking, dry skin, hair loss, heavy periods, hoarse deep voice.
- **Risk factors for malignancy**: exposure of the head and neck to radiation in childhood, family history of thyroid cancer or of multiple endocrine neoplasia type 2, age under 20 or over 60 years and male sex.
- **Drugs and diet**: amiodarone, lithium, iodine-containing remedies, herbal treatments, cassava processing, iodised salt use.
- **Past history**: previous thyroid surgery or radioiodine, pregnancy and planned pregnancy, cardiac disease and asthma (relevant to beta-blockade).`,
        },
        {
          title: 'Examination of the neck',
          content: `1. Inspect from the front with the neck slightly extended. Note the size, symmetry, overlying skin and any scars, dilated veins over the upper chest, and tracheal position.
2. Give the patient a sip of water and watch the swelling rise on swallowing (thyroid). Ask the patient to protrude the tongue; a midline swelling that rises with tongue protrusion is a thyroglossal cyst.
3. Palpate from behind with the neck slightly flexed. Define each lobe and the isthmus, the size, surface (smooth, nodular), consistency, tenderness, mobility and whether the lower border can be reached. If the lower border cannot be felt, suspect retrosternal extension.
4. Palpate the cervical lymph nodes in all levels.
5. Check the trachea for deviation and percuss over the manubrium for retrosternal dullness.
6. Auscultate over the gland; a bruit is characteristic of the hypervascular gland of Graves disease.
7. Perform **Pemberton manoeuvre**: the patient raises both arms above the head for about a minute. Facial plethora, distended neck veins, stridor or distress indicate thoracic inlet obstruction by a retrosternal goitre.
8. Note the voice and, before any surgery, document vocal cord function by laryngoscopy.`,
        },
        {
          title: 'General examination for thyroid status',
          content: `| System | Thyrotoxicosis | Hypothyroidism |
| --- | --- | --- |
| Hands | Warm, sweaty palms; fine tremor; onycholysis; thyroid acropachy (Graves) | Cool, dry skin; slow relaxation of reflexes |
| Pulse | Sinus tachycardia; atrial fibrillation (especially elderly); wide pulse pressure | Bradycardia |
| Eyes | Lid retraction and lid lag in any thyrotoxicosis; proptosis, chemosis and ophthalmoplegia in Graves disease only | Periorbital puffiness |
| Skin | Pretibial myxoedema (Graves disease) | Dry, coarse skin; non-pitting oedema |
| Neuromuscular | Proximal myopathy; brisk reflexes | Delayed relaxation of ankle jerks; carpal tunnel syndrome |
| Weight and mood | Weight loss; anxiety | Weight gain; depression |

The eye signs, pretibial myxoedema and acropachy of Graves disease are caused by the autoimmune process, not by hormone excess. Lid retraction and lag, in contrast, are sympathetic effects that occur in any thyrotoxicosis and resolve with treatment.`,
        },
        {
          title: 'Clinical features suggesting malignancy',
          content: `- A hard, irregular or fixed nodule
- Rapid growth over weeks or months, except sudden painful growth from haemorrhage into a cyst
- Hoarseness with ipsilateral vocal cord palsy
- Ipsilateral cervical lymphadenopathy
- Age under 20 or over 60 years, male sex, childhood neck irradiation or a family history of thyroid cancer or multiple endocrine neoplasia
- A dominant nodule that behaves differently from the rest of a multinodular gland

None of these is specific, and most patients with thyroid cancer have none of them, which is why the investigation of nodules rests on ultrasound and cytology rather than on palpation alone.`,
        },
      ],
    },
    {
      title: 'Investigations and their interpretation',
      content: `Investigations answer the same questions as the clinical assessment: function, structure, malignancy and compression. They should be chosen deliberately; a radionuclide scan is not a routine test for every goitre, and CT is not needed for a small cervical nodule.`,
      subsections: [
        {
          title: 'Thyroid function tests',
          content: `TSH is the first test in every patient with a thyroid swelling. Free T4 (and free T3 if TSH is suppressed and free T4 is normal) completes the picture.

| TSH | Free T4 | Free T3 | Interpretation |
| --- | --- | --- | --- |
| Low (suppressed) | High | High | Primary hyperthyroidism or thyrotoxicosis |
| Low | Normal | High | T3 toxicosis (common in early toxic nodular disease) |
| Low | Normal | Normal | Subclinical hyperthyroidism |
| High | Low | Low or normal | Primary hypothyroidism |
| High | Normal | Normal | Subclinical hypothyroidism |
| Low or normal | Low | Low | Secondary (pituitary) hypothyroidism or non-thyroidal illness |
| Normal | Normal | Normal | Euthyroid |

Pitfalls include early pregnancy (human chorionic gonadotrophin suppresses TSH), recent iodinated contrast or amiodarone, biotin supplements that interfere with some immunoassays, severe acute illness and recent changes in treatment (TSH can stay suppressed for weeks or months after hyperthyroidism is controlled, so free T4 guides early antithyroid dose adjustment).`,
        },
        {
          title: 'Antibodies and other blood tests',
          content: `- **TSH receptor antibodies (TRAb)** confirm Graves disease when the diagnosis is not clinically obvious, predict relapse after antithyroid drugs, and in pregnancy predict fetal and neonatal thyrotoxicosis.
- **Thyroid peroxidase antibodies** are raised in Hashimoto thyroiditis and in many patients with Graves disease; they predict progression of subclinical hypothyroidism.
- **Serum calcium** and albumin before surgery establish a baseline, and coexisting hyperparathyroidism may be found.
- **Calcitonin** is measured if medullary carcinoma is suspected (family history, multiple endocrine neoplasia); routine measurement in all nodules is debated and guidelines differ.
- **Thyroglobulin** has no role in the diagnosis of a nodule; it is a tumour marker after total thyroidectomy for differentiated cancer.
- **Erythrocyte sedimentation rate or C-reactive protein** is markedly raised in subacute thyroiditis.
- Full blood count, electrolytes and liver function are baseline tests before antithyroid drugs, which can cause agranulocytosis and hepatitis.`,
        },
        {
          title: 'Ultrasound and risk stratification',
          content: `High-resolution ultrasound is the imaging investigation of choice for any thyroid swelling. It confirms that a nodule exists, measures it, shows whether it is solid or cystic, assesses the rest of the gland and the cervical lymph nodes, and guides aspiration.

| Feature | Lower risk | Higher risk |
| --- | --- | --- |
| Composition | Purely cystic; spongiform | Solid |
| Echogenicity | Hyperechoic or isoechoic | Hypoechoic, especially very hypoechoic (darker than strap muscle) |
| Shape | Wider than tall | Taller than wide on a transverse view |
| Margin | Smooth, well defined | Irregular, lobulated, extrathyroidal extension |
| Echogenic foci | Large comet-tail artefacts (colloid) | Punctate echogenic foci (microcalcifications) |
| Nodes | Normal | Rounded, cystic, calcified or hypervascular nodes |

These features are combined in risk stratification systems. The American Thyroid Association (ATA) 2015 guidelines assign patterns from benign to high suspicion, with a size threshold for aspiration for each. The American College of Radiology Thyroid Imaging Reporting and Data System (ACR TI-RADS) awards points for composition, echogenicity, shape, margin and echogenic foci, producing categories TR1 (benign) to TR5 (highly suspicious), each with recommended size thresholds for aspiration or follow-up. The European system (EU-TIRADS) and others work similarly. They differ in detail, but all agree that a purely cystic or spongiform nodule is almost always benign, and that a solid hypoechoic nodule with irregular margins, microcalcifications or a taller-than-wide shape should be aspirated at a smaller size. Ultrasound is operator dependent, and the report should state which system is used.`,
        },
        {
          title: 'Fine needle aspiration and Bethesda',
          content: `Fine needle aspiration cytology (FNAC), ideally ultrasound guided, is the key test for distinguishing benign from malignant nodules. It is performed with a 23–27 gauge needle, usually without local anaesthetic, with several passes. Results are reported in the six categories of **The Bethesda System for Reporting Thyroid Cytopathology** (third edition, 2023).

| Category | Diagnosis | Approximate risk of malignancy | Usual management |
| --- | --- | --- | --- |
| I | Non-diagnostic | Low to intermediate | Repeat ultrasound-guided FNA |
| II | Benign | Very low (a few percent) | Clinical and ultrasound follow-up |
| III | Atypia of undetermined significance | Intermediate (roughly one fifth) | Repeat FNA, molecular testing or lobectomy |
| IV | Follicular neoplasm | Intermediate (roughly one third) | Diagnostic lobectomy or molecular testing |
| V | Suspicious for malignancy | High (roughly three quarters) | Surgery |
| VI | Malignant | Very high (almost all) | Surgery |

Two points matter for the examination. First, FNAC cannot distinguish follicular adenoma from follicular carcinoma, because the distinction depends on capsular or vascular invasion, which can only be seen on histology of the whole nodule; hence the diagnostic lobectomy for category IV. Second, a cyst that recollects repeatedly, or a benign cytology result in a nodule that looks highly suspicious on ultrasound, should be re-aspirated rather than trusted. Molecular testing of indeterminate aspirates is used in well-resourced centres; it is rarely available in our setting, where diagnostic lobectomy remains the practical answer.`,
        },
        {
          title: 'Radionuclide scanning',
          content: `A technetium-99m pertechnetate or iodine-123 scan shows which parts of the gland are trapping isotope. Its main use is in a patient with a nodule and a **low TSH**, to show whether the nodule is autonomous.

- **Hot (hyperfunctioning) nodule**: takes up more isotope than the surrounding gland, which is suppressed. Hot nodules are very rarely malignant and do not need FNA.
- **Warm (isofunctioning)** and **cold (hypofunctioning)** nodules: most cold nodules are benign, but most cancers are cold, so these nodules are assessed by ultrasound and FNA.
- **Graves disease**: diffuse, homogeneously increased uptake.
- **Toxic multinodular goitre**: patchy uptake with multiple hot and cold areas.
- **Thyroiditis and exogenous thyroxine**: very low or absent uptake despite thyrotoxicosis, the key to recognising thyrotoxicosis without hyperthyroidism.

Scans are not needed for the euthyroid nodule; cytology, not the scan, decides.`,
        },
        {
          title: 'Imaging the airway and the larynx',
          content: `- **Plain chest and thoracic inlet radiographs** show tracheal deviation or narrowing and retrosternal soft tissue. They remain a useful, cheap first look where CT is not readily available.
- **CT of the neck and thorax** defines retrosternal extension, the degree of tracheal narrowing and its relation to the great vessels, and is strongly recommended before operating on a substantial retrosternal goitre. A non-contrast scan answers most surgical questions. Iodinated contrast delays radioiodine therapy for several weeks and carries a small Jod-Basedow risk in nodular glands, so it is used when vascular detail is genuinely needed rather than routinely.
- **Laryngoscopy** (indirect mirror, flexible nasendoscopy or video laryngoscopy) should document vocal cord movement before every thyroidectomy. A proportion of patients with a pre-existing palsy have no voice change, and the finding alters both the operative plan and the medicolegal record.
- **Barium swallow** may show oesophageal displacement in a patient with dysphagia but is seldom needed when CT is available.`,
        },
      ],
    },
    {
      title: 'The solitary thyroid nodule',
      content: `A clinically solitary nodule is a common presentation, but on ultrasound roughly half of clinically solitary nodules turn out to be the dominant nodule in a multinodular gland. The aim of assessment is to identify the small proportion that are malignant and those causing symptoms or toxicity, while avoiding surgery for the majority that are benign and harmless.`,
      subsections: [
        {
          title: 'Causes of a solitary nodule',
          content: `| Type | Features |
| --- | --- |
| Colloid nodule (dominant nodule of a multinodular goitre) | Commonest; benign cytology; may be part of a multinodular gland on ultrasound |
| Cyst (simple or haemorrhagic) | May appear suddenly and painfully; purely cystic lesions are almost always benign |
| Follicular adenoma | Encapsulated benign neoplasm; cytology shows a follicular neoplasm |
| Toxic adenoma | Autonomous; low TSH; hot on scan |
| Thyroiditis | Focal Hashimoto or subacute thyroiditis can mimic a nodule |
| Carcinoma | Papillary (commonest), follicular, medullary, anaplastic; lymphoma |
| Non-thyroid | Parathyroid adenoma, enlarged lymph node, thyroglossal cyst |`,
        },
        {
          title: 'Step-by-step approach',
          content: `1. Take a history and examine as above, noting high-risk features and compressive symptoms.
2. Measure TSH.
3. If TSH is low, measure free T4 and free T3 and perform a radionuclide scan. A hot nodule is a toxic or pretoxic adenoma: treat the hyperthyroidism (radioiodine or lobectomy) and do not aspirate. If the nodule is not hot, proceed as for a normal TSH.
4. If TSH is normal or high, perform ultrasound of the thyroid and neck.
5. Decide on FNA from the ultrasound pattern and size, using a named risk stratification system. Nodules that do not meet the threshold are followed with ultrasound.
6. Act on the Bethesda category: follow benign nodules; repeat non-diagnostic aspirates; offer diagnostic lobectomy (or repeat FNA or molecular testing where available) for indeterminate results; refer suspicious and malignant results for cancer surgery.
7. Offer surgery for benign nodules only when there is a clear indication: compressive symptoms, progressive growth, cosmetic concern, recurrent cyst, or toxicity.

A purely cystic nodule can be aspirated to dryness for symptom relief, but cysts often recollect. A recurrent symptomatic cyst is treated by lobectomy or, in specialised centres, by percutaneous ethanol injection.

In a growing number of specialised centres, symptomatic benign solid nodules with at least two benign cytology results may be treated by ultrasound-guided **thermal ablation** (radiofrequency or laser), which typically reduces nodule volume by about half or more without a general anaesthetic or loss of thyroid function. It is not widely available in Nigeria, needs confirmed benign cytology, and does not provide histology, so lobectomy remains the standard operation here.`,
        },
        {
          title: 'Follow-up of benign nodules',
          content: `Benign nodules commonly grow slowly. Most guidelines recommend repeating ultrasound at intervals guided by the initial ultrasound pattern, typically within 12–24 months for low-suspicion nodules, and lengthening or stopping follow-up for nodules that remain stable and low risk. Significant growth (commonly defined as at least a 20% increase in two dimensions with a minimum increase of 2 mm, or more than a 50% increase in volume) or the appearance of suspicious features prompts repeat FNA.

Levothyroxine suppression therapy to shrink benign nodules is no longer recommended in iodine-sufficient populations: the benefit is small and the risks of subclinical hyperthyroidism (atrial fibrillation and loss of bone density) are real, especially in older and postmenopausal women.`,
        },
      ],
    },
    {
      title: 'Simple and multinodular goitre',
      content: `The non-toxic multinodular goitre is the commonest thyroid swelling seen by surgeons in Nigeria. It usually begins as a diffuse hyperplastic goitre in adolescence or pregnancy and evolves over many years into an irregular, nodular gland. Most patients are women in the third to sixth decades who present because of the swelling itself, often very large by the time of presentation.`,
      subsections: [
        {
          title: 'Diffuse hyperplastic goitre',
          content: `Physiological goitres of puberty and pregnancy are soft, diffuse and euthyroid. They often regress when the demand passes. Iodine-deficient diffuse goitre responds to iodine replacement in its early, hyperplastic stage, which is why iodised salt prevents endemic goitre in children; once nodules and fibrosis have formed, iodine does not shrink the gland and may unmask autonomous nodules. Diffuse goitres rarely need surgery.`,
        },
        {
          title: 'Natural history and complications of MNG',
          content: `- **Progressive enlargement** with cosmetic deformity, the commonest reason for presentation in our setting.
- **Compression** of the trachea (dyspnoea, stridor, positional breathlessness), oesophagus (dysphagia) and great veins (Pemberton sign, superior vena cava obstruction). Recurrent laryngeal nerve palsy from a benign goitre is uncommon and should raise suspicion of malignancy.
- **Haemorrhage into a nodule**, causing sudden painful enlargement and occasionally acute airway compromise.
- **Toxicity** (Plummer disease) as nodules become autonomous, usually after many years and often in older patients, frequently presenting with atrial fibrillation or heart failure rather than the classic florid picture.
- **Malignancy** in a dominant or suspicious nodule. The risk per patient is broadly similar to that of a solitary nodule, so suspicious nodules within a multinodular goitre are evaluated individually by ultrasound and FNA.`,
        },
        {
          title: 'Indications for surgery in MNG',
          content: `| Indication | Comment |
| --- | --- |
| Compressive symptoms or significant tracheal narrowing | The strongest indication; includes positional dyspnoea and dysphagia |
| Retrosternal extension | Will continue to enlarge into the chest and cannot be biopsied easily; surgery is generally advised even with few symptoms |
| Suspicion or proof of malignancy | Suspicious ultrasound or Bethesda V–VI; diagnostic lobectomy for Bethesda IV |
| Toxicity | Surgery is preferred for large toxic goitres and those with compression |
| Cosmesis and patient preference | A legitimate indication when the patient understands the risks |
| Progressive growth | Particularly when follow-up is difficult |

Asymptomatic, small, euthyroid multinodular goitres with benign or low-suspicion nodules can be observed. Radioiodine can reduce the volume of a non-toxic goitre by roughly one third to one half over a year or two in patients unfit for surgery, but it is slower, less complete and may itself cause transient swelling.`,
        },
        {
          title: 'Extent of surgery for MNG',
          content: `Historically, subtotal thyroidectomy (leaving a remnant of each lobe) was standard, to avoid lifelong thyroxine and protect the nerves and parathyroids. Remnants regrow, however, and recurrent goitre requires re-operation in a scarred field where the risks of nerve injury and hypoparathyroidism are several times higher. For bilateral multinodular disease, most surgeons now perform **total thyroidectomy** (or near-total thyroidectomy leaving a few grams near the ligament of Berry to protect the nerve), accepting lifelong levothyroxine in return for no recurrence. When disease is confined to one lobe, **hemithyroidectomy** (lobectomy with isthmusectomy) is sufficient and preserves function in most patients. Whatever the extent, the patient must be told about the need for thyroxine and the possibility of recurrence if tissue is left.`,
        },
        {
          title: 'Retrosternal goitre',
          content: `Most retrosternal goitres are cervical goitres that have grown down through the thoracic inlet into the anterior mediastinum, carrying their blood supply from the neck. Primary intrathoracic goitres with a mediastinal blood supply are rare.

- Patients are typically older, with longstanding goitres. Symptoms include dyspnoea, stridor, dysphagia, venous engorgement and a positive Pemberton manoeuvre; some are found on a chest radiograph.
- CT defines the extent, the tracheal narrowing and the relation to the great vessels, and identifies the rare case needing sternotomy.
- The great majority (well over 90% in published series) can be delivered through a cervical collar incision by mobilising the cervical part first and gently lifting the intrathoracic part out with a finger. Sternotomy may be needed for goitres extending below the aortic arch, posterior mediastinal goitres, very large intrathoracic components, recurrent disease, suspected invasive cancer or a primary intrathoracic goitre.
- Anaesthesia is planned with the anaesthetist in advance. Intubation is usually possible despite marked deviation, but severe tracheal narrowing may need awake fibreoptic intubation, and the airway can be lost on induction when muscle tone is abolished.
- Tracheomalacia after removal of a longstanding compressing goitre is often discussed but is uncommon; it is tested by observing the airway as the tube is withdrawn and may require temporary reintubation or tracheostomy.`,
        },
      ],
    },
    {
      title: 'Hyperthyroidism of surgical importance',
      content: `Three causes account for most hyperthyroidism referred to surgeons: Graves disease, toxic multinodular goitre and toxic adenoma. They differ in pathogenesis, scan appearance, natural history and preferred treatment, so the cause must be established before a treatment is chosen.

| Feature | Graves disease | Toxic multinodular goitre | Toxic adenoma |
| --- | --- | --- | --- |
| Mechanism | TSH receptor stimulating antibody | Multiple autonomous nodules | Single autonomous nodule (often a TSH receptor gene mutation) |
| Typical patient | Women aged 20–50 years | Older women with longstanding goitre | Adults of any age, often 30–60 years |
| Gland | Diffuse, smooth, often with a bruit | Nodular, often large | Single nodule, rest of gland impalpable |
| Eye disease, dermopathy | Present in a proportion | Absent (only lid lag and retraction) | Absent |
| TRAb | Positive | Negative | Negative |
| Scan | Diffuse increased uptake | Patchy hot and cold areas | Single hot nodule with suppressed gland |
| Remission with antithyroid drugs | Possible (about half after 12–18 months) | Does not occur | Does not occur |
| Usual definitive treatment | Drugs, radioiodine or surgery | Surgery or radioiodine | Radioiodine or lobectomy |`,
      subsections: [
        {
          title: 'Graves disease: clinical features',
          content: `Graves disease is an organ-specific autoimmune disease in which IgG antibodies stimulate the TSH receptor, causing hyperplasia, diffuse goitre and excess hormone production. It is associated with other autoimmune conditions and runs in families. Smoking increases the risk of disease and especially of eye disease.

- **Goitre**: diffuse, smooth, firm and vascular, often with a bruit; the gland may be only modestly enlarged.
- **Thyrotoxicosis**: as described above; elderly patients may present with atrial fibrillation, weight loss and apathy (apathetic thyrotoxicosis).
- **Thyroid eye disease (Graves orbitopathy)**: lymphocytic infiltration and swelling of the orbital fat and extraocular muscles cause proptosis, periorbital oedema, chemosis, restricted eye movements and diplopia. Severe disease threatens sight by exposure keratopathy or compressive optic neuropathy, which needs urgent ophthalmic referral and high-dose intravenous glucocorticoids.
- **Pretibial myxoedema** and **thyroid acropachy** are less common and almost always accompany eye disease.

**Managing the eyes alongside the gland**: every patient with Graves disease should be asked about eye symptoms and examined, and those with more than trivial eye disease referred to an ophthalmologist. General measures help all patients: stopping smoking (the most important modifiable risk factor), restoring and keeping euthyroidism without swings into hypothyroidism after treatment, lubricating eye drops, and sleeping with the head raised. Selenium supplementation for about six months is suggested by European guidance for mild active eye disease, especially where dietary selenium is low. Moderate to severe active disease is treated with intravenous methylprednisolone pulses under specialist care, and inactive disease that leaves deformity may later need orbital decompression, squint surgery and lid surgery, in that order. Clinical activity is graded with the Clinical Activity Score.`,
        },
        {
          title: 'Antithyroid drugs',
          content: `Thionamides control hyperthyroidism in nearly all patients and, in Graves disease, are given for 12–18 months in the hope of lasting remission, which occurs in roughly half; relapse is more likely with large goitres, high TRAb levels, severe biochemical disease and smoking. In toxic nodular disease, drugs control but never cure, and are used to prepare for definitive treatment.

| Drug | Usual adult dose (oral) | Notes |
| --- | --- | --- |
| Carbimazole | 20–40 mg daily initially, reduced to a maintenance dose of 5–15 mg daily as the patient becomes euthyroid | Converted to methimazole; once daily; preferred outside the first trimester |
| Methimazole (thiamazole) | 15–30 mg daily initially | Used where carbimazole is unavailable |
| Propylthiouracil | 100–150 mg every 8 hours initially | Reserved for the first trimester, thyroid storm and intolerance of carbimazole because of the risk of severe hepatotoxicity |
| Propranolol | 10–40 mg every 6–8 hours, titrated to heart rate (higher doses are sometimes needed) | Symptom control until euthyroid; avoid in asthma; diltiazem or verapamil are alternatives |

Two regimens are used. In **titration**, the dose is reduced as free T4 normalises. In **block and replace**, a high dose of thionamide is combined with levothyroxine. Titration is generally preferred because it uses lower doses and causes fewer side effects. Guidelines differ on details of dosing, and local endocrinology advice should be followed.

**Agranulocytosis** is the most serious side effect, occurring in a small fraction of a percent of patients, usually within the first three months. Every patient must be told, verbally and in writing, to stop the drug and have an urgent full blood count if they develop a sore throat, mouth ulcers or fever. Other side effects include rash, arthralgia and, with propylthiouracil, severe hepatitis; carbimazole in the first trimester is associated with congenital abnormalities.`,
        },
        {
          title: 'Radioactive iodine',
          content: `Iodine-131 given orally is concentrated by the gland and destroys follicular cells over 6–12 weeks or longer. It is safe, simple and widely used as first-line definitive treatment in many countries, particularly for toxic nodular disease and for Graves disease after relapse.

- **Contraindications**: pregnancy and breastfeeding; planned pregnancy within about six months (and, for men, avoidance of fathering a child for several months); moderate to severe active Graves orbitopathy, which radioiodine can worsen (glucocorticoid cover is given in mild active eye disease); suspicion of malignancy; inability to comply with radiation safety precautions.
- **Outcome**: most patients with Graves disease become hypothyroid and need lifelong levothyroxine; this is the expected result, not a complication. Hypothyroidism is less frequent after treatment of toxic nodules, because suppressed normal tissue takes up little isotope.
- **Limitations in our setting**: radioiodine therapy is available in only a few Nigerian centres, and access, cost and waiting times often make surgery the practical definitive treatment.`,
        },
        {
          title: 'Surgery for hyperthyroidism',
          content: `Thyroidectomy offers rapid, definitive control without radiation. The preferred operation for Graves disease is **total or near-total thyroidectomy**, which essentially abolishes relapse; subtotal thyroidectomy leaves a significant risk of recurrent hyperthyroidism and is now largely abandoned. For toxic multinodular goitre, total thyroidectomy is usual; for toxic adenoma, **lobectomy** is curative and usually preserves normal function.

Indications favouring surgery over radioiodine include:
- Large goitre or compressive symptoms
- Moderate to severe active Graves orbitopathy
- Coexisting suspicious or malignant nodule, or coexisting hyperparathyroidism
- Pregnancy planned within six months, or women who wish to avoid radiation
- Relapse after antithyroid drugs where radioiodine is unavailable or unwanted
- Poor compliance with, or intolerance of, antithyroid drugs
- Patient preference after informed discussion

Surgery is avoided in patients with high anaesthetic risk, in late pregnancy, and where an experienced thyroid surgeon is not available.`,
        },
        {
          title: 'Subclinical hyperthyroidism and other causes',
          content: `Subclinical hyperthyroidism (low TSH, normal free T4 and T3) increases the risk of atrial fibrillation and osteoporosis, especially in people over 65 years and postmenopausal women; when TSH is fully suppressed in these groups, treatment of the underlying nodular disease is generally advised. Less common causes of thyrotoxicosis that a surgeon should recognise include thyroiditis (low uptake), factitious thyroxine ingestion (low uptake and low thyroglobulin), amiodarone-induced thyrotoxicosis, iodine-induced thyrotoxicosis after contrast in a nodular gland, and, very rarely, TSH-secreting pituitary adenoma, struma ovarii and gestational trophoblastic disease.`,
        },
      ],
    },
    {
      title: 'Thyroiditis and hypothyroidism',
      content: `The thyroiditides are a heterogeneous group. Some present as painful necks, some as goitres, some as hard masses that mimic cancer, and several pass through a phase of thyrotoxicosis caused by leakage of stored hormone followed by a phase of hypothyroidism. Recognising them avoids two errors: treating destructive thyrotoxicosis with antithyroid drugs (which do not work, because synthesis is not increased) and operating on a self-limiting condition.

| Type | Cause | Clinical features | Investigations | Management |
| --- | --- | --- | --- | --- |
| Hashimoto (chronic lymphocytic) | Autoimmune | Painless, firm, rubbery diffuse or nodular goitre; hypothyroidism develops over time | High TPO antibodies; raised TSH; heterogeneous ultrasound | Levothyroxine if hypothyroid; surgery only for compression or suspicious nodules |
| Subacute granulomatous (de Quervain) | Usually post-viral | Painful tender gland, fever, malaise; thyrotoxic then hypothyroid phases | Very high ESR or CRP; low isotope uptake | NSAIDs; prednisolone if severe; beta-blocker for symptoms |
| Painless (silent) and post-partum | Autoimmune | Painless small goitre; transient thyrotoxicosis then hypothyroidism, within a year of delivery in the post-partum form | Low uptake; TPO antibodies often positive | Beta-blocker; levothyroxine if hypothyroid phase is symptomatic |
| Acute suppurative | Bacterial (often via a pyriform sinus fistula in children) | Acutely painful, red, fluctuant swelling, usually left sided; usually euthyroid | Ultrasound or CT; aspirate for culture | Antibiotics; drainage; later excision of the fistula tract |
| Riedel (fibrosing) | IgG4-related fibrosis in many cases | Woody hard, fixed gland; may compress trachea and mimic anaplastic cancer | Biopsy needed; may be associated with other fibrosing diseases | Glucocorticoids or tamoxifen; limited surgery (isthmusectomy) to relieve compression |`,
      subsections: [
        {
          title: 'Hashimoto thyroiditis',
          content: `Hashimoto thyroiditis is the commonest cause of hypothyroidism in iodine-sufficient areas and is common in women. Histology shows lymphocytic infiltration with germinal centres, follicular destruction and Hürthle (oncocytic) cell change. Patients may present with a goitre and normal function, with hypothyroidism, or rarely with a transient thyrotoxic phase (hashitoxicosis). It carries an increased risk of primary thyroid lymphoma, which should be suspected when a known Hashimoto goitre enlarges rapidly, especially in an older woman, and needs core biopsy rather than FNA. Surgery is not required for the disease itself but may be needed for compression, a suspicious nodule or cosmetic reasons; the gland is often fibrotic and adherent, which makes dissection harder.`,
        },
        {
          title: 'Subacute thyroiditis',
          content: `De Quervain thyroiditis typically follows an upper respiratory infection. The pain radiates to the jaw or ear and the gland is exquisitely tender, sometimes on one side first and then the other (creeping thyroiditis). A thyrotoxic phase of a few weeks is followed by hypothyroidism and then recovery in most patients over months. Antithyroid drugs are useless. Non-steroidal anti-inflammatory drugs relieve mild cases, and prednisolone (commonly 30–40 mg daily, tapered over several weeks) gives dramatic relief in severe cases, the response itself supporting the diagnosis. It should not be confused with haemorrhage into a nodule, which is also painful but focal, has a normal ESR and shows a cystic lesion on ultrasound.`,
        },
        {
          title: 'Hypothyroidism for the surgeon',
          content: `Surgeons meet hypothyroidism after thyroidectomy or radioiodine, in Hashimoto goitre, and as an incidental finding before unrelated surgery.

- **Replacement**: levothyroxine, with a full replacement dose of about 1.6 micrograms/kg/day orally in healthy adults after total thyroidectomy for benign disease, adjusted to keep TSH in the reference range, checked about six weeks after a change. In the elderly and those with ischaemic heart disease, start low (for example 25 micrograms daily) and increase slowly.
- **Elective surgery**: mild to moderate hypothyroidism is not a reason to cancel urgent surgery, but elective surgery is best deferred until the patient is euthyroid. Severe hypothyroidism increases sensitivity to anaesthetic agents, hypothermia, hyponatraemia, delayed recovery and ileus.
- **Myxoedema coma** is a medical emergency (hypothermia, bradycardia, hypoventilation, confusion) requiring intensive care, intravenous thyroid hormone and hydrocortisone, managed with endocrinologists.`,
        },
      ],
    },
    {
      title: 'Preoperative preparation for thyroidectomy',
      content: `Most of the serious complications of thyroid surgery are prevented or anticipated before the patient reaches theatre. Preparation has five elements: confirming the indication and extent of surgery, making the patient euthyroid, assessing the airway and vocal cords, establishing baselines (calcium, haemoglobin), and obtaining genuinely informed consent.`,
      subsections: [
        {
          title: 'Making the patient euthyroid',
          content: `1. Start a thionamide (carbimazole or methimazole, or propylthiouracil where indicated) and titrate until free T4 and T3 are in the normal range. This usually takes 6–8 weeks. TSH may stay suppressed and is not the target at this stage.
2. Give a beta-blocker (commonly propranolol) from the start for symptom control, aiming for a resting heart rate below about 90 beats per minute, and continue it through the perioperative period, tapering it after surgery.
3. In Graves disease, add **potassium iodide or Lugol iodine** for about 7–10 days immediately before surgery. A common regimen is Lugol solution 5–7 drops (0.25–0.35 mL) orally three times daily in milk or water, or saturated potassium iodide solution 1–2 drops three times daily; regimens vary. Iodine reduces gland vascularity and blood loss. It is not routinely used for toxic multinodular goitre, where it can worsen toxicity.
4. If the patient cannot take thionamides (agranulocytosis or severe reaction) or surgery is urgent, rapid preparation over about 5–10 days with a beta-blocker, iodine, glucocorticoid and sometimes cholestyramine is possible, in close collaboration with the anaesthetist and endocrinologist.
5. Never operate on an uncontrolled thyrotoxic patient electively; postpone and continue preparation.`,
        },
        {
          title: 'Other preparation and consent',
          content: `- **Laryngoscopy** to document vocal cord function before all thyroidectomies, and again before any operation on the second side after previous thyroid surgery.
- **Baseline serum calcium and albumin**; check and replace vitamin D where deficiency is suspected, since deficiency predisposes to postoperative hypocalcaemia.
- **Airway plan** agreed with the anaesthetist for large and retrosternal goitres.
- **Group and save**; cross-matched blood for very large, vascular or retrosternal goitres.
- **Consent** should cover bleeding and the possibility of emergency wound opening, temporary and permanent voice change (including the small risk of bilateral palsy and tracheostomy), temporary and permanent hypocalcaemia, the need for lifelong levothyroxine after total thyroidectomy, recurrence if tissue is left, the scar, and the possibility that histology reveals cancer requiring further treatment. Professional voice users must be counselled specifically about superior laryngeal nerve injury.`,
        },
      ],
    },
    {
      title: 'Principles of thyroidectomy',
      content: `The operative terminology must be used precisely, because each term carries different risks and consequences.

| Operation | Tissue removed | Typical use in benign disease |
| --- | --- | --- |
| Isthmusectomy | Isthmus only | Isthmic nodule; relief of compression in Riedel thyroiditis |
| Hemithyroidectomy (lobectomy) | One lobe and the isthmus | Unilateral nodule, toxic adenoma, indeterminate cytology |
| Subtotal thyroidectomy | Both lobes leaving a remnant of a few grams each side | Historical; largely abandoned because of recurrence |
| Near-total thyroidectomy | Both lobes leaving under about 1 g near Berry ligament on one or both sides | Bilateral disease when the nerve or parathyroids are at risk |
| Total thyroidectomy | The whole gland | Bilateral multinodular goitre, Graves disease |
| Completion thyroidectomy | Removal of the remaining lobe after previous lobectomy | When histology of a lobectomy shows cancer needing total thyroidectomy |`,
      subsections: [
        {
          title: 'Operative steps',
          content: `1. General anaesthesia with endotracheal intubation; the patient supine with a sandbag between the shoulders, the neck extended and the head on a ring, and a head-up tilt of about 15–20 degrees to reduce venous pressure.
2. A transverse collar incision in a natural skin crease about two fingerbreadths above the sternal notch, of a length suited to the gland.
3. Raise subplatysmal flaps superiorly to the thyroid cartilage and inferiorly to the sternal notch.
4. Divide the investing fascia vertically in the midline between the strap muscles and retract them laterally; divide them high only if needed for access.
5. Mobilise the lobe medially, dividing the middle thyroid vein.
6. Dissect the upper pole and ligate the superior thyroid vessels individually and close to the gland, to protect the external branch of the superior laryngeal nerve.
7. Identify the recurrent laryngeal nerve, typically in the tracheo-oesophageal groove inferiorly, at its crossing with the inferior thyroid artery, or by following it from the larynx above; trace it to its entry into the larynx.
8. Identify and preserve the parathyroid glands with their blood supply, by capsular dissection and ligation of the tertiary branches of the inferior thyroid artery on the gland surface.
9. Divide the ligament of Berry with great care under direct vision of the nerve, then divide the isthmus or proceed to the other side.
10. Achieve meticulous haemostasis, often with a Valsalva manoeuvre requested from the anaesthetist to reveal venous bleeders, then close the strap muscles in the midline, the platysma and the skin. Routine drains do not prevent or reliably reveal haematoma and are now commonly omitted, though practice varies.`,
        },
        {
          title: 'Protecting nerves and parathyroids',
          content: `- **Visual identification** of the recurrent laryngeal nerve is the standard of care and is associated with lower rates of injury than avoiding the area.
- **Intraoperative nerve monitoring** (electromyographic endotracheal tubes) assists identification and, importantly, predicts postoperative function. Loss of signal on the first side should make the surgeon consider stopping and staging the second side, to avoid bilateral palsy. It is an adjunct, not a substitute for anatomical knowledge, and is not widely available in our setting.
- **Devascularised or inadvertently removed parathyroid glands** should be autotransplanted: confirm the tissue (frozen section of a small fragment if there is doubt), mince it into 1 mm fragments and implant them into pockets in the sternocleidomastoid muscle, marked with a clip or non-absorbable suture.
- **Inspection of the specimen** before it leaves theatre for any parathyroid gland on its surface.`,
        },
      ],
    },
    {
      title: 'Complications of thyroidectomy and their management',
      content: `Complications are best grouped by time (immediate, early and late) and by structure. The life-threatening ones occur in the first 24 hours, so a junior doctor must know what to look for on the evening ward round after a thyroidectomy.

| Complication | Timing | Key features | Immediate action |
| --- | --- | --- | --- |
| Haemorrhage with haematoma | Usually within 6–24 hours | Neck swelling, tightness, pain, dysphagia, stridor, respiratory distress | Open wound and evacuate clot at the bedside if the airway is compromised; return to theatre |
| Bilateral recurrent laryngeal nerve palsy | At extubation | Stridor, respiratory distress, often a good voice | Reintubate; tracheostomy may be needed |
| Unilateral recurrent laryngeal nerve palsy | Immediate | Hoarse, breathy voice, weak cough, aspiration of liquids | Laryngoscopy; voice therapy; most recover |
| External laryngeal nerve injury | Immediate | Loss of high pitch, voice fatigue | Voice therapy |
| Hypocalcaemia | 24–72 hours | Perioral and fingertip tingling, Chvostek and Trousseau signs, tetany, seizures, prolonged QT | Calcium (intravenous if severe), calcitriol |
| Thyroid storm | Intraoperative or within 6–18 hours | Fever, tachycardia, agitation, heart failure | Supportive and specific therapy (see below) |
| Wound infection, seroma | Days | Erythema, collection | Drain or aspirate; antibiotics if infected |
| Hypothyroidism | Weeks to months | Expected after total thyroidectomy | Levothyroxine |
| Recurrent goitre or hyperthyroidism | Years | After subtotal procedures | Further assessment; radioiodine or re-operation |
| Hypertrophic or keloid scar | Months | Common in our population | Pressure, silicone, intralesional triamcinolone |`,
      subsections: [
        {
          title: 'Post-thyroidectomy haematoma',
          content: `A tense haematoma deep to the strap muscles compresses the low-pressure veins and lymphatics of the larynx, causing laryngeal oedema; the airway problem is therefore due more to laryngeal oedema than to direct tracheal compression, and simply evacuating the clot usually relieves it. This is why the treatment is to open the wound rather than to attempt intubation through a swollen larynx.

1. Call for senior help and the anaesthetist, sit the patient up and give high-flow oxygen.
2. If there is any airway compromise, open the wound at the bedside immediately: cut the skin sutures or clips, open the platysma and the strap muscle closure, and scoop out the clot with a gloved finger. A suture or clip removal kit should be at every thyroidectomy bedside.
3. Cover with a sterile moist pack and take the patient to theatre to secure haemostasis and close the wound, with intubation once the airway has been decompressed.
4. A small, stable, non-expanding collection without airway symptoms can be observed closely, but the threshold for re-exploration should be low.

Risk factors include male sex, older age, Graves disease, large goitres, anticoagulant and antiplatelet drugs, and coughing, vomiting or hypertension at emergence.`,
        },
        {
          title: 'Recurrent laryngeal nerve injury',
          content: `Injury may be by division, traction, thermal spread from energy devices, clamping, ligature entrapment or ischaemia. Most injuries are neuropraxias that recover within weeks to months; a palsy that persists beyond about 6–12 months is considered permanent. Published rates vary widely with case mix and surgeon experience, temporary palsy being considerably commoner than permanent.

- **Unilateral palsy** gives a hoarse, weak, breathy voice, a poor cough and aspiration of thin fluids; some patients have surprisingly little voice change because the opposite cord compensates. Confirm with laryngoscopy, refer for speech and language therapy, and consider medialisation procedures for persistent disabling dysphonia.
- **Bilateral palsy** leaves both cords in or near the midline (paramedian), so the voice may be relatively good but the glottic airway is narrow; stridor and distress follow extubation or develop over hours. Reintubate, give dexamethasone if oedema is contributing, and attempt extubation later; persistent bilateral palsy needs tracheostomy, and later cordotomy or arytenoidectomy may be considered.`,
        },
        {
          title: 'Hypocalcaemia and hypoparathyroidism',
          content: `Transient hypocalcaemia after total thyroidectomy is common and results from parathyroid stunning or devascularisation; permanent hypoparathyroidism (still requiring treatment after about 6–12 months) is much less frequent. Hungry bone syndrome in patients who were severely thyrotoxic, and haemodilution, contribute. Hemithyroidectomy does not cause clinically significant hypocalcaemia, because the parathyroids on the other side are untouched.

**Monitoring**: measure serum calcium (corrected for albumin) and, where available, parathyroid hormone after total or completion thyroidectomy. A low parathyroid hormone level within hours of surgery predicts hypocalcaemia and allows early treatment; where parathyroid hormone cannot be measured, serial calcium measurements over the first 24–48 hours, combined with careful questioning for tingling, are used.

**Management**:
- **Mild or asymptomatic**: oral calcium carbonate (for example 1–2 g elemental calcium daily in divided doses, adjusted to need), with calcitriol if parathyroid hormone is low or calcium continues to fall.
- **Severe or symptomatic** (tetany, carpopedal spasm, laryngospasm, seizures, arrhythmia or prolonged QT): 10–20 mL of 10% calcium gluconate intravenously over about 10 minutes with cardiac monitoring, followed by a calcium gluconate infusion, plus oral calcium and calcitriol. Calcium chloride is more irritant and is best given through a central or large vein, because extravasation of either salt causes tissue necrosis. Check and correct magnesium, because hypomagnesaemia makes hypocalcaemia resistant to treatment.
- Taper oral supplements as parathyroid function recovers, checking calcium as the dose is reduced.

**Chvostek sign** (twitching of the facial muscles on tapping the facial nerve in front of the ear) occurs in a proportion of normal people and is less specific than **Trousseau sign** (carpal spasm when a blood pressure cuff is inflated above systolic pressure for up to three minutes).`,
        },
        {
          title: 'Thyroid storm',
          content: `Thyroid storm is a life-threatening decompensated thyrotoxicosis precipitated by surgery, infection, labour, radioiodine, withdrawal of antithyroid drugs or trauma in a patient who is not adequately controlled. Good preparation has made perioperative storm rare, but untreated mortality is high. Features include high fever, tachycardia or atrial fibrillation out of proportion to the fever, heart failure, agitation, delirium or coma, vomiting, diarrhoea and jaundice. The Burch-Wartofsky point scale and the Japan Thyroid Association criteria help with diagnosis, but treatment must not wait for laboratory results.

Management, in a high-dependency or intensive care setting, follows the ATA 2016 guidance:
1. **Supportive care**: oxygen, cooling (paracetamol, cooling blankets; avoid aspirin, which displaces hormone from binding proteins), intravenous fluids, and treatment of heart failure and arrhythmia.
2. **Beta-blockade**: propranolol 60–80 mg orally every 4 hours (or intravenous esmolol or propranolol in careful increments), with caution in heart failure.
3. **Block synthesis**: propylthiouracil 500–1000 mg loading dose, then 250 mg every 4 hours orally or by nasogastric tube (methimazole 60–80 mg daily is an alternative).
4. **Block release**: iodine (for example saturated potassium iodide 5 drops every 6 hours, or Lugol solution), given at least one hour after the thionamide so that the iodine is not used to make more hormone.
5. **Glucocorticoid**: hydrocortisone 300 mg intravenously as a loading dose, then 100 mg every 8 hours, to block conversion of T4 to T3 and treat relative adrenal insufficiency.
6. **Treat the precipitant**, especially infection.`,
        },
      ],
    },
    {
      title: 'Special groups',
      content: `Children, pregnant women and the elderly differ from the average adult in the pattern of disease, the significance of findings and the safety of the treatments available.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `- Thyroid nodules are less common in children than adults, but a higher proportion are malignant, so a nodule in a child warrants ultrasound and FNA with a lower threshold and assessment in a specialist centre. Paediatric ATA guidelines apply. Unlike in adults, an autonomous (hot) nodule in a child is usually removed by lobectomy rather than observed or given radioiodine, because incidental cancers have been found in a proportion of these nodules.
- Diffuse goitre in childhood is usually physiological (puberty), iodine deficient, autoimmune (Hashimoto, commonly) or due to dyshormonogenesis.
- Graves disease in children is usually treated first with antithyroid drugs (carbimazole or methimazole; propylthiouracil is avoided because of hepatotoxicity). Remission rates are lower than in adults, and definitive treatment by total thyroidectomy or radioiodine is often needed. Radioiodine is generally avoided in young children, and surgery in children should be done by surgeons with a high volume of thyroid work.
- A midline neck lump in a child is more often a thyroglossal cyst than thyroid disease; always confirm that normal thyroid tissue is present in the neck before excising an ectopic thyroid.`,
        },
        {
          title: 'Pregnancy',
          content: `- Normal pregnancy enlarges the gland slightly and human chorionic gonadotrophin lowers TSH in the first trimester, so trimester-specific reference ranges are needed. Gestational transient thyrotoxicosis, associated with hyperemesis, is self-limiting and does not need antithyroid drugs.
- Graves disease in pregnancy is treated with the lowest effective dose of antithyroid drug, aiming for free T4 at or just above the upper limit of normal. **Propylthiouracil is preferred in the first trimester** (carbimazole and methimazole are associated with congenital abnormalities), switching to carbimazole or methimazole thereafter in many guidelines; recommendations differ slightly, and obstetric endocrinology input is needed.
- TRAb crosses the placenta: high levels in the second half of pregnancy, even after previous thyroidectomy or radioiodine, predict fetal and neonatal thyrotoxicosis, and the baby must be monitored.
- Radioiodine is absolutely contraindicated in pregnancy and breastfeeding.
- Thyroidectomy in pregnancy is reserved for those who cannot be controlled with drugs, have severe drug reactions or have significant compression; when needed, it is safest in the second trimester.
- A thyroid nodule found in pregnancy is evaluated with TSH and ultrasound, and FNA can be done safely; radionuclide scans are contraindicated. Surgery for a nodule with benign or indeterminate cytology can usually wait until after delivery.
- Women on levothyroxine generally need an increased dose as soon as pregnancy is confirmed.`,
        },
        {
          title: 'The elderly',
          content: `- Older patients more often have toxic nodular disease and present atypically, with atrial fibrillation, heart failure, weight loss and apathy rather than tremor and agitation. Every older patient with new atrial fibrillation should have TSH measured.
- Large longstanding goitres with retrosternal extension and tracheal compression are commoner, and comorbidity raises anaesthetic risk; radioiodine is often favoured for toxic nodular disease in the frail if available.
- Levothyroxine replacement should start at a low dose and increase slowly.
- Rapid enlargement of a goitre in an older patient raises suspicion of anaplastic carcinoma or lymphoma and needs urgent tissue diagnosis.`,
        },
      ],
    },
    {
      title: 'Practice in resource-limited settings',
      content: `Many Nigerian hospitals do thyroid surgery without immediate access to radioiodine, nerve monitoring, frozen section, rapid parathyroid hormone assays or CT. Safe practice in this environment depends on doing the basic things consistently well.`,
      subsections: [
        {
          title: 'Adapting the pathway safely',
          content: `- **Function first, always**: TSH and free T4 are widely available and must be done before surgery. Where they are delayed or unaffordable, a careful clinical assessment of thyroid status (pulse, tremor, sweating, weight) still prevents operating on a toxic patient, but it is not a substitute once the test can be obtained.
- **Ultrasound and FNAC**: both are inexpensive and increasingly available. Where cytology is not available, the decision is made on clinical and ultrasound grounds, and the threshold for lobectomy as a diagnostic procedure for a suspicious solitary nodule is lower.
- **Imaging large goitres**: where CT is unavailable, chest and thoracic inlet radiographs, careful examination for the lower border, Pemberton manoeuvre and flexible or indirect laryngoscopy still identify most patients at airway risk, who should then be operated on by an experienced team with an agreed airway plan.
- **Preparation of thyrotoxic patients**: carbimazole and propranolol are cheap and generally available; Lugol iodine can be prepared by hospital pharmacies. Late presentation and interrupted drug supply mean that control must be confirmed biochemically before surgery whenever possible.
- **Radioiodine** is limited to a few centres; surgery is therefore the main definitive treatment of Graves disease and toxic nodular goitre in much of the country.
- **Calcium monitoring**: where parathyroid hormone cannot be measured and laboratory turnaround is slow, check calcium on the evening of surgery and the next morning, ask about tingling at every review, and have calcium gluconate on the ward. Many units give prophylactic oral calcium after total thyroidectomy when monitoring is unreliable; this is reasonable practice and some guidelines support it.
- **Long-term levothyroxine**: total thyroidectomy commits the patient to lifelong replacement. Before choosing it over a lesser operation, consider whether the patient can obtain and afford levothyroxine reliably; an untreated athyreotic patient comes to great harm. Conversely, a subtotal operation that leaves a recurrence for later re-operation is not safer in the long run, so counselling and follow-up arrangements are essential.
- **Late presentation**: many patients come with very large goitres after years of delay. Community education, early referral by primary care, and resisting the temptation to offer non-evidence-based remedies are part of the surgeon's responsibility.`,
        },
        {
          title: 'Postoperative ward safety checklist',
          content: `1. A suture or clip removal kit and gloves at the bedside of every patient after thyroidectomy, with nurses trained to recognise and report neck swelling, stridor or distress immediately.
2. Patient nursed sitting up, with neck and airway observations hourly for the first several hours.
3. Calcium checked after total or completion thyroidectomy, with a written plan for symptoms of tingling.
4. Voice and swallowing assessed when the patient is awake; early laryngoscopy if the voice is abnormal.
5. Beta-blocker continued and tapered after surgery for hyperthyroidism; antithyroid drugs stopped after total thyroidectomy.
6. Levothyroxine started after total thyroidectomy, with a TSH check arranged about six weeks later.
7. Histology reviewed by a senior before discharge planning is finalised, so that an unexpected cancer is not lost to follow-up.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Goitre is any enlargement of the thyroid; every goitre must be described by its physical character, its function and its cause.',
    'TSH is the first investigation in every patient with a thyroid swelling; a low TSH leads to a radionuclide scan, a normal or high TSH to ultrasound.',
    'Ultrasound with a named risk stratification system decides which nodules need fine needle aspiration; purely cystic and spongiform nodules are almost always benign.',
    'FNAC reported by the Bethesda system is the key test for malignancy; it cannot distinguish follicular adenoma from carcinoma, so Bethesda IV usually leads to diagnostic lobectomy.',
    'Hot nodules are very rarely malignant and do not need aspiration; most cold nodules are benign but most cancers are cold.',
    'Multinodular goitre is the commonest thyroid swelling treated surgically in Nigeria; surgery is indicated for compression, retrosternal extension, suspicion of malignancy, toxicity and cosmesis.',
    'For bilateral benign disease, total or near-total thyroidectomy avoids recurrence and re-operation, at the cost of lifelong levothyroxine.',
    'Graves disease is caused by TSH receptor stimulating antibodies; only Graves disease causes true orbitopathy, pretibial myxoedema and acropachy.',
    'Antithyroid drugs give lasting remission in about half of patients with Graves disease but never cure toxic nodular disease; every patient must be warned about agranulocytosis.',
    'A thyrotoxic patient must be rendered euthyroid with a thionamide and beta-blocker before thyroidectomy; Lugol iodine for 7–10 days before surgery reduces vascularity in Graves disease.',
    'Destructive thyroiditis causes thyrotoxicosis with low isotope uptake and does not respond to antithyroid drugs.',
    'Post-thyroidectomy haematoma with airway compromise is treated by opening the wound at the bedside, because the airway obstruction is mainly laryngeal oedema from venous congestion.',
    'Unilateral recurrent laryngeal nerve palsy causes hoarseness; bilateral palsy causes stridor with a relatively good voice and may need tracheostomy.',
    'Hypocalcaemia after total thyroidectomy is common and usually transient; severe symptomatic hypocalcaemia is treated with intravenous 10% calcium gluconate under cardiac monitoring.',
  ],

  examTips: [
    'In the short case, always say "the swelling moves on swallowing" and then test tongue protrusion; examiners expect you to distinguish a thyroid swelling from a thyroglossal cyst.',
    'Always comment on thyroid status in your presentation; a diagnosis such as "multinodular goitre" is incomplete without "clinically euthyroid" or "clinically toxic".',
    'Check for the lower border of the goitre, tracheal deviation and Pemberton sign, and say that you would document vocal cord function before surgery.',
    'Know the six Bethesda categories and the management of each, and be able to explain why follicular lesions need histology rather than cytology.',
    'Be able to list the indications for thyroidectomy in benign disease and the complications of thyroidectomy in time order, with the immediate management of haematoma, bilateral nerve palsy and hypocalcaemia.',
    'For Graves disease, compare drugs, radioiodine and surgery in a table, including contraindications to radioiodine (pregnancy, active moderate to severe eye disease).',
    'In pregnancy questions, remember propylthiouracil in the first trimester, no radioiodine or isotope scans, and the second trimester for surgery if unavoidable.',
  ],

  clinicalPearls: [
    'A painful nodule that appears overnight is usually haemorrhage into a cyst; a painful tender whole gland with a very high ESR is subacute thyroiditis.',
    'Hoarseness with a benign-feeling goitre should make you suspect malignancy until laryngoscopy and cytology say otherwise.',
    'Thyrotoxicosis with low uptake on a scan means thyroiditis or exogenous hormone; antithyroid drugs will not help.',
    'TSH lags behind free T4 for weeks after control of hyperthyroidism; adjust early antithyroid doses on free T4, not TSH.',
    'A low parathyroid hormone level a few hours after total thyroidectomy predicts hypocalcaemia well before calcium falls.',
    'Hypocalcaemia that will not correct despite adequate calcium usually means hypomagnesaemia; check and replace magnesium.',
    'Keep a suture cutter at the bedside after every thyroidectomy; minutes matter when the neck swells.',
    'An older patient with new atrial fibrillation and a nodular goitre has toxic multinodular goitre until TSH proves otherwise.',
    'Never excise a lingual thyroid or a midline "thyroglossal" mass without confirming that there is thyroid tissue in the normal position.',
  ],

  commonMistakes: [
    'Taking a thyrotoxic patient to theatre without biochemical confirmation of control, risking thyroid storm.',
    'Ordering a radionuclide scan for every nodule instead of reserving it for patients with a low TSH.',
    'Trusting a single benign cytology result from a nodule that looks highly suspicious on ultrasound, instead of repeating the aspiration or operating.',
    'Treating the thyrotoxic phase of subacute or post-partum thyroiditis with carbimazole.',
    'Attempting intubation or ordering a scan for a post-thyroidectomy haematoma with stridor instead of opening the wound at once.',
    'Failing to examine the vocal cords before thyroidectomy, so that a pre-existing palsy is wrongly attributed to surgery or missed when planning bilateral surgery.',
    'Performing subtotal thyroidectomy for bilateral multinodular goitre, leaving remnants that recur and require hazardous re-operation.',
    'Discharging a patient after total thyroidectomy without levothyroxine, a calcium plan, or a review of the histology.',
    'Giving radioiodine to a woman without excluding pregnancy, or to a patient with active moderate to severe Graves orbitopathy.',
  ],

  references: [
    'O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapter on the thyroid gland.)',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. (Chapter on the thyroid.)',
    'Haugen BR, Alexander EK, Bible KC, et al. 2015 American Thyroid Association management guidelines for adult patients with thyroid nodules and differentiated thyroid cancer. Thyroid. 2016;26(1):1–133.',
    'Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26(10):1343–1421.',
    'Tessler FN, Middleton WD, Grant EG, et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of the ACR TI-RADS Committee. J Am Coll Radiol. 2017;14(5):587–595.',
    'Ali SZ, Baloch ZW, Cochand-Priollet B, Schmitt FC, Vielh P, VanderLaan PA. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2023;33(9):1039–1044.',
    'Kahaly GJ, Bartalena L, Hegedüs L, Leenhardt L, Poppe K, Pearce SH. 2018 European Thyroid Association guideline for the management of Graves’ hyperthyroidism. Eur Thyroid J. 2018;7(4):167–186.',
    'Alexander EK, Pearce EN, Brent GA, et al. 2017 Guidelines of the American Thyroid Association for the diagnosis and management of thyroid disease during pregnancy and the postpartum. Thyroid. 2017;27(3):315–389.',
    'Patel KN, Yip L, Lubitz CC, et al. The American Association of Endocrine Surgeons guidelines for the definitive surgical management of thyroid disease in adults. Ann Surg. 2020;271(3):e21–e93.',
    'Zimmermann MB, Boelaert K. Iodine deficiency and thyroid disorders. Lancet Diabetes Endocrinol. 2015;3(4):286–295.',
    'Burch HB, Wartofsky L. Life-threatening thyrotoxicosis: thyroid storm. Endocrinol Metab Clin North Am. 1993;22(2):263–277.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 38-year-old woman has a 2.5 cm nodule in the right thyroid lobe found on examination. She has no symptoms. What is the most appropriate first investigation?',
      options: [
        'Technetium-99m thyroid scan',
        'Ultrasound-guided fine needle aspiration',
        'Serum TSH',
        'Serum thyroglobulin',
        'CT of the neck',
      ],
      correctAnswer: 2,
      explanation: 'TSH is the first test for any thyroid nodule because it decides the next step: a low TSH leads to a scan to look for a hot nodule, which needs no aspiration, while a normal or high TSH leads to ultrasound and, if indicated, FNA. Going straight to FNA risks aspirating a toxic adenoma unnecessarily. A scan is not routine with a normal TSH. Thyroglobulin has no diagnostic role in nodules, and CT adds nothing for a small cervical nodule.',
    },
    {
      id: 'q2',
      question: 'A 45-year-old woman has a 3 cm left thyroid nodule. TSH is 0.02 mU/L (low) and free T4 is mildly raised. The best next investigation is:',
      options: [
        'Radionuclide (technetium or iodine-123) thyroid scan',
        'Ultrasound-guided fine needle aspiration',
        'TSH receptor antibody titre',
        'Diagnostic left hemithyroidectomy',
        'Thyroid peroxidase antibody titre',
      ],
      correctAnswer: 0,
      explanation: 'With a suppressed TSH the question is whether the nodule is autonomous. A scan showing a hot nodule with a suppressed surrounding gland confirms a toxic adenoma, which is very rarely malignant and does not need FNA; treatment is radioiodine or lobectomy after control of toxicity. FNA before the scan may be unnecessary. TRAb helps if Graves disease is suspected, but a single nodule points to an adenoma. Operating before defining function and achieving euthyroidism is unsafe.',
    },
    {
      id: 'q3',
      question: 'A 52-year-old man has a 1.8 cm solid, markedly hypoechoic nodule with irregular margins and punctate echogenic foci. TSH is normal. Ultrasound-guided FNA is reported as Bethesda IV (follicular neoplasm). What is the most appropriate management?',
      options: [
        'Repeat ultrasound in 12 months',
        'Levothyroxine suppression therapy',
        'Radioactive iodine ablation',
        'Repeat FNA in 3 months and operate only if it is malignant',
        'Diagnostic hemithyroidectomy for histology',
      ],
      correctAnswer: 4,
      explanation: 'Bethesda IV carries an intermediate risk of malignancy, and follicular carcinoma can only be distinguished from adenoma by capsular or vascular invasion on histology, so cytology cannot settle it. Diagnostic lobectomy is standard, especially with suspicious ultrasound features; molecular testing is an alternative where available. Observation or repeat FNA leaves a possible cancer untreated, since repeat cytology will again show a follicular lesion. Suppression therapy is not recommended, and radioiodine is never treatment for an undiagnosed nodule.',
    },
    {
      id: 'q4',
      question: 'A 60-year-old woman with a longstanding multinodular goitre complains of breathlessness when lying flat. The lower border of the goitre cannot be palpated. When she raises both arms above her head her face becomes plethoric and her neck veins distend. Which investigation is most important before surgical planning?',
      options: [
        'Radionuclide thyroid scan',
        'Non-contrast CT of the neck and upper thorax',
        'Barium swallow',
        'Serum calcitonin',
        'Flow-volume loop spirometry alone',
      ],
      correctAnswer: 1,
      explanation: 'An impalpable lower border and a positive Pemberton manoeuvre indicate retrosternal extension with thoracic inlet obstruction. CT defines the intrathoracic extent, tracheal narrowing and relation to the great vessels, informing the airway plan and whether sternotomy may be needed. A scan shows function, not anatomy. Barium swallow assesses only the oesophagus. Calcitonin is for suspected medullary carcinoma, and flow-volume loops show obstruction but not the anatomy the surgeon and anaesthetist need.',
    },
    {
      id: 'q5',
      question: 'A 29-year-old woman with Graves disease started carbimazole 30 mg daily five weeks ago. She now has a sore throat and a temperature of 38.6 °C. What is the most appropriate immediate action?',
      options: [
        'Continue carbimazole and start oral amoxicillin',
        'Reduce carbimazole to 10 mg daily and review in a week',
        'Switch to propylthiouracil and continue treatment',
        'Stop carbimazole and obtain an urgent full blood count with differential',
        'Add prednisolone and continue carbimazole',
      ],
      correctAnswer: 3,
      explanation: 'Sore throat and fever in the first months of thionamide treatment suggest agranulocytosis until proven otherwise. The drug must be stopped and an urgent neutrophil count obtained; if neutropenic she needs admission and broad-spectrum antibiotics. Continuing or reducing the dose risks overwhelming sepsis. Switching to propylthiouracil is wrong because cross-reactivity for agranulocytosis between thionamides is common. Steroids do not treat the cause, and she will need definitive treatment by surgery or radioiodine.',
    },
    {
      id: 'q6',
      question: 'A 34-year-old woman with Graves disease is euthyroid on carbimazole and propranolol and is booked for total thyroidectomy. Which additional preoperative measure specifically reduces the vascularity of the gland?',
      options: [
        'Lugol iodine for 7–10 days before surgery',
        'Increasing the propranolol dose',
        'Prednisolone for two weeks before surgery',
        'Levothyroxine added to carbimazole (block and replace)',
        'Stopping carbimazole one week before surgery',
      ],
      correctAnswer: 0,
      explanation: 'Inorganic iodine given for about 7–10 days immediately before surgery for Graves disease reduces gland vascularity and blood loss and inhibits hormone release; it is given briefly because the gland escapes from its effect. Propranolol controls symptoms but does not affect vascularity. Steroids are not routine preparation. Block and replace does not reduce vascularity, and stopping carbimazole before surgery risks loss of control and thyroid storm.',
    },
    {
      id: 'q7',
      question: 'Four hours after total thyroidectomy for a large goitre, a patient complains of neck tightness. The neck is swelling under the wound, she has stridor and her oxygen saturation is falling. What is the most appropriate immediate action?',
      options: [
        'Urgent CT of the neck to locate the bleeding',
        'Intravenous dexamethasone and nebulised adrenaline, then review',
        'Open the wound at the bedside and evacuate the haematoma',
        'Immediate orotracheal intubation on the ward before any other step',
        'Apply a firm pressure dressing to the neck',
      ],
      correctAnswer: 2,
      explanation: 'A tense haematoma deep to the strap muscles causes venous and lymphatic congestion and laryngeal oedema. With stridor and desaturation, the wound must be opened at the bedside, including the strap muscle layer, to evacuate the clot, then the patient is taken to theatre. Imaging wastes vital minutes. Steroids and adrenaline do not remove the cause. Intubation through an oedematous, distorted larynx is difficult and should follow decompression, and pressure dressings worsen compression.',
    },
    {
      id: 'q8',
      question: 'A 41-year-old teacher has a hemithyroidectomy for a benign nodule. Afterwards she finds that her voice tires by the end of the day and she can no longer reach high notes when singing in church. Laryngoscopy shows both vocal cords moving. Which structure was most probably injured?',
      options: [
        'Ipsilateral recurrent laryngeal nerve',
        'Ansa cervicalis',
        'Internal branch of the superior laryngeal nerve',
        'Hypoglossal nerve',
        'External branch of the superior laryngeal nerve',
      ],
      correctAnswer: 4,
      explanation: 'The external branch of the superior laryngeal nerve supplies cricothyroid, which tenses the vocal cord; injury, usually during mass ligation of the upper pole vessels, causes voice fatigue and loss of high pitch with normal cord movement. Recurrent nerve injury causes a paralysed cord with hoarseness. The internal branch is sensory to the supraglottis, so injury causes aspiration rather than pitch loss. Ansa cervicalis injury weakens the strap muscles with little voice effect, and hypoglossal injury affects the tongue.',
    },
    {
      id: 'q9',
      question: 'Thirty-six hours after total thyroidectomy, a woman reports tingling around her mouth and in her fingertips. Corrected calcium is 1.85 mmol/L and she has carpal spasm when a blood pressure cuff is inflated. What is the most appropriate treatment?',
      options: [
        'Oral calcium carbonate alone and recheck in 48 hours',
        'Intravenous magnesium sulphate alone',
        'Reassurance, as this is expected and resolves spontaneously',
        'Intravenous 10% calcium gluconate with cardiac monitoring, then oral calcium and calcitriol',
        'Subcutaneous parathyroid hormone as first-line treatment',
      ],
      correctAnswer: 3,
      explanation: 'Symptomatic hypocalcaemia with a positive Trousseau sign needs intravenous 10% calcium gluconate, 10–20 mL over about 10 minutes with cardiac monitoring, followed by an infusion if needed, oral calcium and calcitriol. Oral calcium alone is too slow for symptomatic disease. Magnesium should be checked and corrected, but alone it does not treat hypocalcaemia. Reassurance alone risks tetany, laryngospasm and seizures. Recombinant parathyroid hormone is a specialist therapy for chronic refractory hypoparathyroidism.',
    },
    {
      id: 'q10',
      question: 'A 50-year-old woman underwent total thyroidectomy. In recovery, shortly after extubation, she develops inspiratory stridor and distress, although her voice sounds near normal. The neck is flat with no swelling. What is the most likely cause?',
      options: [
        'Unilateral recurrent laryngeal nerve palsy',
        'Bilateral recurrent laryngeal nerve palsy',
        'Post-thyroidectomy haematoma',
        'Acute hypocalcaemia',
        'Bilateral external laryngeal nerve injury',
      ],
      correctAnswer: 1,
      explanation: 'Bilateral recurrent laryngeal nerve palsy leaves both cords in or near the midline, so the voice may be reasonable but the glottic airway is narrow, giving stridor soon after extubation. She needs reintubation and later tracheostomy if function does not recover. Unilateral palsy causes hoarseness rather than stridor. A flat neck makes haematoma unlikely. Hypocalcaemia occurs days later, not at extubation, and external nerve injury affects pitch without obstructing the airway.',
    },
    {
      id: 'q11',
      question: 'A 32-year-old woman presents with a painful, tender, diffusely enlarged thyroid two weeks after a sore throat. She has palpitations and fever. Free T4 is high, TSH is suppressed, ESR is 95 mm/h, and a technetium scan shows almost no uptake. What is the most appropriate treatment?',
      options: [
        'Carbimazole 30 mg daily',
        'Non-steroidal anti-inflammatory drug, with prednisolone if severe, and a beta-blocker',
        'Radioactive iodine',
        'Total thyroidectomy',
        'Intravenous antibiotics and surgical drainage',
      ],
      correctAnswer: 1,
      explanation: 'Painful tender goitre after a viral illness, high ESR and low uptake with thyrotoxicosis is subacute (de Quervain) thyroiditis. Thyrotoxicosis results from leakage of stored hormone, not increased synthesis, so carbimazole is ineffective and radioiodine cannot be taken up. Anti-inflammatory treatment, with prednisolone if severe, and beta-blockade are given while it settles. Surgery is not indicated. Acute suppurative thyroiditis is focal, fluctuant and usually euthyroid, with a collection on imaging.',
    },
    {
      id: 'q12',
      question: 'A 30-year-old woman with Graves disease has moderate to severe active orbitopathy with proptosis and diplopia. She relapsed after 18 months of carbimazole and wants definitive treatment. Which option is most appropriate?',
      options: [
        'Radioactive iodine without steroid cover',
        'Hemithyroidectomy',
        'Subtotal thyroidectomy leaving 4 g each side',
        'Long-term high-dose propylthiouracil',
        'Total thyroidectomy after rendering her euthyroid',
      ],
      correctAnswer: 4,
      explanation: 'Radioiodine can worsen active Graves orbitopathy, so in moderate to severe active eye disease, total thyroidectomy after preparation is preferred, together with ophthalmic management. Hemithyroidectomy and subtotal thyroidectomy leave tissue that commonly causes recurrent hyperthyroidism. High-dose propylthiouracil carries a risk of severe hepatotoxicity; long-term low-dose methimazole is an accepted alternative in some guidelines, but it is not definitive. Radioiodine without steroid cover is the least appropriate choice in active eye disease.',
    },
    {
      id: 'q13',
      question: 'A woman, 8 weeks pregnant, is newly diagnosed with Graves disease with significant thyrotoxicosis. Which antithyroid drug is preferred at this stage?',
      options: [
        'Propylthiouracil',
        'Carbimazole',
        'Methimazole',
        'Radioactive iodine',
        'Potassium iodide alone for the rest of pregnancy',
      ],
      correctAnswer: 0,
      explanation: 'In the first trimester propylthiouracil is preferred because carbimazole and methimazole are associated with congenital abnormalities such as aplasia cutis and choanal or oesophageal atresia. Many guidelines advise switching to carbimazole or methimazole after the first trimester because of the hepatotoxicity of propylthiouracil. Radioiodine is absolutely contraindicated in pregnancy. Long-term iodine alone loses its effect and can cause fetal goitre and hypothyroidism.',
    },
    {
      id: 'q14',
      question: 'A 68-year-old woman with a nodular goitre present for 25 years presents with palpitations and weight loss. ECG shows atrial fibrillation. TSH is suppressed and free T3 is raised. There is no eye disease. A scan shows patchy uptake with several hot and cold areas. What is the diagnosis?',
      options: [
        'Graves disease',
        'Hashimoto thyroiditis',
        'Toxic adenoma',
        'Toxic multinodular goitre',
        'Subacute thyroiditis',
      ],
      correctAnswer: 3,
      explanation: 'An older woman with a longstanding nodular goitre who becomes toxic, often presenting with atrial fibrillation and T3 predominance, and a scan with patchy hot and cold areas has toxic multinodular goitre (Plummer disease). Graves disease shows diffuse uniform uptake and may have eye disease. A toxic adenoma is a single hot nodule with a suppressed gland. Hashimoto thyroiditis usually causes hypothyroidism, and subacute thyroiditis shows absent uptake with pain.',
    },
    {
      id: 'q15',
      question: 'A 35-year-old woman has a 4 cm right thyroid nodule. TSH is normal. Ultrasound shows a solid isoechoic nodule with smooth margins, and two separate ultrasound-guided FNAs are Bethesda II (benign). She reports a feeling of pressure and dislikes its appearance. What is the most appropriate management?',
      options: [
        'Total thyroidectomy',
        'Radioactive iodine',
        'Right hemithyroidectomy',
        'Levothyroxine suppression therapy for 12 months',
        'Percutaneous ethanol injection',
      ],
      correctAnswer: 2,
      explanation: 'A benign, unilateral nodule causing pressure symptoms and cosmetic concern is an indication for surgery, and the appropriate operation for unilateral disease is hemithyroidectomy, which usually preserves normal function. Total thyroidectomy is excessive for unilateral benign disease. Radioiodine is not used for a euthyroid solid nodule in a young woman. Levothyroxine suppression is no longer recommended. Ethanol injection is for recurrent cystic nodules, not solid ones.',
    },
    {
      id: 'q16',
      question: 'Two hours after an emergency laparotomy, a 30-year-old woman with known but poorly controlled Graves disease (she stopped carbimazole months ago) develops a temperature of 40 °C, heart rate 160/min in atrial fibrillation, agitation and vomiting. Which drug combination is most appropriate after supportive measures?',
      options: [
        'Aspirin for fever, carbimazole alone, and digoxin',
        'Lugol iodine first, followed two hours later by propylthiouracil',
        'Levothyroxine and hydrocortisone',
        'Radioactive iodine and propranolol',
        'Propranolol, propylthiouracil, then iodine an hour later, and hydrocortisone',
      ],
      correctAnswer: 4,
      explanation: 'This is thyroid storm. Treatment combines beta-blockade, a thionamide (propylthiouracil, which also reduces T4 to T3 conversion) to block synthesis, iodine at least an hour after the thionamide to block release, and hydrocortisone, with cooling and fluids. Giving iodine before the thionamide provides substrate for more hormone. Aspirin displaces hormone from binding proteins and is avoided. Levothyroxine worsens the state, and radioiodine acts far too slowly.',
    },
    {
      id: 'q17',
      question: 'A 25-year-old woman has a swelling in the midline of the neck just below the hyoid bone that moves upwards on swallowing and on protrusion of the tongue. Before surgical excision, which investigation is particularly important?',
      options: [
        'Serum calcitonin',
        'Ultrasound confirming a normal thyroid gland in its usual position',
        'Barium swallow',
        'Serum TSH receptor antibodies',
        'CT of the chest',
      ],
      correctAnswer: 1,
      explanation: 'Movement with tongue protrusion indicates a thyroglossal cyst. Before excision (the Sistrunk operation), ultrasound should confirm a normal thyroid in the neck, because rarely the mass is ectopic thyroid that is the only functioning thyroid tissue, and removing it causes permanent hypothyroidism. Calcitonin is for medullary carcinoma. Barium swallow and chest CT add nothing, and TSH receptor antibodies are irrelevant to an embryological remnant.',
    },
    {
      id: 'q18',
      question: 'During left lobectomy, the surgeon is dissecting the posterior surface of the lobe near the cricoid cartilage, where the gland is firmly attached to the trachea. At which site is the recurrent laryngeal nerve most at risk?',
      options: [
        'At the upper pole with the superior thyroid vessels',
        'At the division of the middle thyroid vein',
        'At the ligament of Berry',
        'At the isthmus over the second to fourth tracheal rings',
        'Deep to the sternothyroid muscle at its insertion',
      ],
      correctAnswer: 2,
      explanation: 'The recurrent laryngeal nerve is most vulnerable at the ligament of Berry, the posterior suspensory ligament binding the lobe to the cricoid and upper tracheal rings, where the nerve lies within millimetres of the gland before entering the larynx. Upper pole dissection endangers the external branch of the superior laryngeal nerve instead. The middle thyroid vein lies laterally, away from the nerve, the isthmus lies anterior to the trachea, and the strap muscles are superficial.',
    },
    {
      id: 'q19',
      question: 'A 48-year-old woman with known Hashimoto thyroiditis on levothyroxine notices that her goitre has enlarged rapidly over six weeks and become firm and slightly tender. She has no fever. Which diagnosis must be actively excluded?',
      options: [
        'Primary thyroid lymphoma',
        'Toxic adenoma',
        'Simple colloid goitre',
        'Physiological goitre',
        'Iodine deficiency goitre',
      ],
      correctAnswer: 0,
      explanation: 'Hashimoto thyroiditis increases the risk of primary thyroid lymphoma, which classically presents as rapid enlargement of a known goitre in a middle-aged or older woman. It needs urgent tissue diagnosis, usually core or open biopsy because FNA is often insufficient for lymphoma typing, as treatment is non-surgical. Toxic adenoma would cause thyrotoxicosis with a single nodule. Colloid, physiological and iodine-deficient goitres enlarge slowly and do not explain this rapid change in a Hashimoto gland.',
    },
    {
      id: 'q20',
      question: 'A 45-year-old woman with a large bilateral multinodular goitre causing dysphagia and tracheal deviation is euthyroid with benign cytology from the dominant nodules. Reliable follow-up and levothyroxine supply are available. What operation is most appropriate?',
      options: [
        'Bilateral subtotal thyroidectomy',
        'Isthmusectomy',
        'Hemithyroidectomy of the larger side',
        'Total thyroidectomy',
        'Enucleation of the dominant nodules',
      ],
      correctAnswer: 3,
      explanation: 'For bilateral multinodular disease with compressive symptoms, total thyroidectomy removes all diseased tissue and prevents recurrence, avoiding hazardous re-operation in a scarred field, at the cost of lifelong levothyroxine, which she can obtain. Subtotal thyroidectomy and enucleation leave nodular tissue that regrows. Hemithyroidectomy leaves the other diseased lobe. Isthmusectomy is used for isthmic nodules or relief of compression in Riedel thyroiditis, not for bilateral goitre.',
    },
    {
      id: 'q21',
      question: 'A 26-year-old woman develops palpitations, heat intolerance and weight loss four months after delivery. There is a small painless goitre. TSH is suppressed, free T4 raised, TSH receptor antibodies negative and radionuclide uptake very low. She is breastfeeding. What is the most appropriate management?',
      options: [
        'Carbimazole at a high dose',
        'Propranolol for symptoms and monitoring of thyroid function',
        'Radioactive iodine',
        'Total thyroidectomy',
        'Propylthiouracil and Lugol iodine',
      ],
      correctAnswer: 1,
      explanation: 'Painless thyrotoxicosis within a year of delivery, with negative TSH receptor antibodies and low uptake, is post-partum thyroiditis. It is destructive, so antithyroid drugs are ineffective; a beta-blocker such as propranolol, which is compatible with breastfeeding, controls symptoms, and thyroid function is followed because a hypothyroid phase often follows. Radioiodine is contraindicated in breastfeeding and would not be taken up. Surgery is unwarranted for a self-limiting condition.',
    },
    {
      id: 'q22',
      question: 'A 40-year-old woman needs total thyroidectomy for a large multinodular goitre. She has no voice complaint and her voice sounds normal in clinic. Which preoperative assessment is most important to document before surgery?',
      options: [
        'Serum calcitonin',
        'Radionuclide uptake scan',
        'Spirometry',
        'Laryngoscopy to assess vocal cord movement',
        'Serum thyroglobulin',
      ],
      correctAnswer: 3,
      explanation: 'Laryngoscopy documents vocal cord function before thyroidectomy. A proportion of patients with a pre-existing cord palsy have no voice symptoms, and finding one changes the plan, since injury to the only functioning nerve would cause bilateral palsy and airway obstruction. It also provides a medicolegal baseline. Calcitonin and thyroglobulin do not affect operative safety here, a scan is not needed in a euthyroid goitre, and spirometry does not assess nerve function.',
    },
    {
      id: 'q23',
      question: 'A 55-year-old woman with a large multinodular goitre, euthyroid at clinic, is given intravenous iodinated contrast for a CT scan. Three weeks later she presents with palpitations, tremor and weight loss, and TSH is suppressed. What is the most likely explanation?',
      options: [
        'Wolff-Chaikoff effect',
        'Subacute thyroiditis induced by contrast',
        'New-onset Graves disease',
        'Haemorrhage into a nodule',
        'Jod-Basedow phenomenon',
      ],
      correctAnswer: 4,
      explanation: 'An iodine load given to a nodular gland containing autonomous areas can precipitate thyrotoxicosis, the Jod-Basedow phenomenon, which is why contrast is used cautiously in multinodular goitre. The Wolff-Chaikoff effect is the opposite, an acute iodine-induced reduction in hormone synthesis and release. Contrast does not cause subacute thyroiditis, which is painful and post-viral. New Graves disease is possible but far less likely given the timing, and haemorrhage into a nodule causes painful swelling, not thyrotoxicosis.',
    },
    {
      id: 'q24',
      question: 'A 42-year-old euthyroid woman has a 2 cm right thyroid nodule. Which ultrasound finding would most strongly suggest that the nodule is benign and does not need fine needle aspiration for diagnosis?',
      options: [
        'Purely cystic composition with no solid component',
        'Solid composition with marked hypoechogenicity',
        'Taller-than-wide shape on transverse view',
        'Punctate echogenic foci within a solid nodule',
        'Irregular, lobulated margins',
      ],
      correctAnswer: 0,
      explanation: 'Purely cystic nodules and spongiform nodules are almost always benign, and risk stratification systems such as ACR TI-RADS and ATA place them in the lowest category, so FNA is not needed for diagnosis, although aspiration may relieve symptoms. Marked hypoechogenicity in a solid nodule, a taller-than-wide shape, punctate echogenic foci (microcalcifications) and irregular margins are all features that raise the risk of malignancy and lower the size threshold for FNA.',
    },
    {
      id: 'q25',
      question: 'During total thyroidectomy for Graves disease, the surgeon notices that the left inferior parathyroid gland has turned dark and appears devascularised. What is the most appropriate step?',
      options: [
        'Leave it in place and give calcium only if symptoms develop',
        'Remove it and send it for histology only',
        'Confirm it is parathyroid, mince it and implant it into the sternocleidomastoid muscle',
        'Inject it with saline to restore its blood supply',
        'Convert to a subtotal thyroidectomy on the right side',
      ],
      correctAnswer: 2,
      explanation: 'A devascularised parathyroid should be autotransplanted: confirm the tissue (frozen section of a small fragment if in doubt), mince it into small fragments and implant them into a muscle pocket, usually the sternocleidomastoid, marked with a clip or suture. Most autografts function after a few weeks, reducing the risk of permanent hypoparathyroidism. Leaving a dead gland in situ gives no function. Sending it all for histology wastes it. Saline injection is not a technique, and changing the extent of the other side does not save this gland.',
    },
  ],
};

export default article;
