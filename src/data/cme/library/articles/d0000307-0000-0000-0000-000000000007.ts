import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Thyroid Disease: Evaluation and Surgical Management of Goitre, Nodules and Cancer`,

  overview: `A 38-year-old trader from a hilly community in the South East walks into the surgical outpatient clinic with a neck swelling she has carried for eleven years. It began as a small lump that "moved when she swallowed"; it is now the size of a grapefruit, she snores, she cannot lie flat without a feeling of choking, and in the last four months one part of the swelling has grown faster and become hard. Her voice has become husky. She asks the registrar one question: "Doctor, is it the ordinary goitre, or is it cancer, and must you cut my neck?"

Answering that question well is what this lecture is about. Thyroid disease is among the commonest reasons for elective neck surgery in Nigerian teaching hospitals, and the thyroid swelling is a favourite long case and short case in the final MBBS and in the West African College of Surgeons (WACS) and National Postgraduate Medical College of Nigeria (NPMCN) examinations. The examiner wants to see a candidate who can confirm that a swelling is thyroid, decide whether the patient is euthyroid, hyperthyroid or hypothyroid, suspect malignancy from the history and examination, order investigations in a logical sequence and interpret them, and then choose and justify an operation and anticipate its complications.

The surgeon's role in thyroid disease rests on a small number of decisions. Is the gland compressing the airway, the oesophagus or the great veins? Is there a reasonable suspicion of cancer, and if so, how much of the gland and which lymph nodes must be removed? Is the patient thyrotoxic, and has the toxicity been safely controlled before anaesthesia? Can the operation be done while preserving the recurrent laryngeal nerves, the external branches of the superior laryngeal nerves and the parathyroid glands, which are the structures whose injury turns a successful operation into a lifelong disability?

Thyroid practice has changed over the last two decades. High-resolution ultrasound has replaced the radionuclide scan as the main imaging test for nodules. Ultrasound risk systems such as the American College of Radiology TI-RADS and the American Thyroid Association (ATA) sonographic patterns decide which nodules need fine needle aspiration cytology (FNAC). The Bethesda System for Reporting Thyroid Cytopathology gives a common language for cytology and attaches a risk of malignancy to each category. Recognition that small, low-risk papillary cancers behave indolently has led to less aggressive surgery for selected patients, with lobectomy accepted as adequate for many tumours up to 4 cm. At the same time, the core surgical principles have not changed: meticulous capsular dissection, identification and preservation of the nerves and parathyroids, secure haemostasis and vigilance for postoperative haematoma.

In Nigeria and much of West Africa these principles are applied in a particular context. Many patients present late with very large or retrosternal goitres. Radioactive iodine, isotope scanning, intraoperative nerve monitoring, frozen section, parathyroid hormone assays and molecular testing are available in few centres or at a cost many patients cannot meet. Iodine deficiency, historically endemic in many inland and hilly areas, has been largely corrected at population level by salt iodisation, but its legacy of long-standing nodular goitre persists in older adults. The surgeon must therefore know the international standards and also how to deliver safe care when parts of the ideal pathway are missing. This lecture covers both.`,

  learningObjectives: [
    `Describe the embryology and surgical anatomy of the thyroid gland, including the course and variations of the recurrent and external laryngeal nerves and the position and blood supply of the parathyroid glands.`,
    `Interpret thyroid function tests and classify goitre by aetiology, morphology, function and WHO size grade.`,
    `Evaluate a thyroid nodule in a logical sequence using TSH, ultrasound risk stratification (ACR TI-RADS or ATA patterns), FNAC with the Bethesda system, and other investigations where indicated.`,
    `Outline the medical, radioiodine and surgical treatment of Graves disease, toxic multinodular goitre and toxic adenoma, including safe preoperative preparation and the management of thyroid storm.`,
    `Classify thyroid cancers and stage differentiated thyroid cancer, and choose the extent of thyroidectomy, lymph node surgery and adjuvant therapy for each tumour type.`,
    `Describe the steps of thyroidectomy and the measures that protect the laryngeal nerves and parathyroid glands.`,
    `Recognise and manage the complications of thyroidectomy, especially cervical haematoma, recurrent laryngeal nerve palsy and hypocalcaemia.`,
    `Adapt the evaluation and management of thyroid disease to pregnancy, childhood, old age and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and epidemiology`,
      content: `**Goitre** is any enlargement of the thyroid gland, irrespective of cause or function. **A thyroid nodule** is a discrete lesion within the gland that is radiologically distinct from the surrounding parenchyma. A **solitary nodule** is a single clinically palpable nodule; ultrasound often shows that a clinically solitary nodule is the dominant nodule of a multinodular gland, and the old teaching that a solitary nodule carries a much higher cancer risk than a multinodular goitre is now known to be weak. **Thyrotoxicosis** is the clinical state caused by excess circulating thyroid hormone from any source; **hyperthyroidism** is the subset caused by overactivity of the gland itself.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Thyroid nodules are very common. They are palpable in roughly 4–7% of adults in iodine-sufficient populations, but high-resolution ultrasound detects them in up to half or more of adults, rising with age and more frequent in women. Only a small minority, usually quoted at about 5–15% of nodules selected for evaluation, are malignant. The central task of nodule evaluation is therefore to find the few cancers among the many benign nodules without operating on everyone.

Iodine deficiency is the leading cause of goitre worldwide. The World Health Organization (WHO) estimates that hundreds of millions of people were affected before universal salt iodisation programmes, and iodine deficiency remains the most common preventable cause of brain damage in children. In iodine-sufficient populations, autoimmune thyroid disease (Hashimoto thyroiditis and Graves disease) becomes the dominant cause of thyroid dysfunction.

The recorded incidence of thyroid cancer rose sharply in many countries from the 1990s, almost entirely because of increased detection of small papillary cancers by imaging, without a matching rise in mortality. This "overdiagnosis epidemic" is the reason modern guidelines discourage FNAC of small, low-risk nodules.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Endemic goitre was historically common in parts of Nigeria, particularly in inland and hilly areas. Nigeria adopted universal salt iodisation in the 1990s and is now generally regarded as iodine sufficient at population level, although pockets of deficiency and a large pool of long-standing nodular goitre in older adults remain.

Hospital series from Nigerian teaching hospitals consistently describe a pattern that every resident will recognise:

- Simple (nontoxic) multinodular goitre is the commonest thyroid condition operated on.
- Women greatly outnumber men.
- Presentation is often late, with large goitres, compressive symptoms or retrosternal extension.
- Among cancers, papillary carcinoma is the most common type, but follicular carcinoma forms a larger proportion than in iodine-sufficient Western series, a pattern linked to past iodine deficiency.
- Cancers often present at an advanced stage, with nodal or distant metastases, and anaplastic carcinoma is usually seen in elderly patients with long-standing goitre.

Exact local proportions vary between centres and over time, and figures quoted in examinations should be attributed to a specific study rather than presented as national statistics.`,
        },
      ],
    },
    {
      title: `Embryology and surgical anatomy`,
      content: `Safe thyroid surgery is applied anatomy. Nearly every serious complication of thyroidectomy results from failure to identify or protect a structure whose position and variations are predictable.`,
      subsections: [
        {
          title: `Development and developmental anomalies`,
          content: `The thyroid develops in the third to fourth week of gestation as an endodermal diverticulum from the floor of the primitive pharynx at the **foramen caecum**, at the junction of the anterior two-thirds and posterior third of the tongue. It descends in the midline anterior to the hyoid bone and laryngeal cartilages, remaining attached by the **thyroglossal duct**, which normally involutes by the tenth week. The parafollicular C cells, which secrete calcitonin, come from the ultimobranchial bodies of the fourth (sometimes called fifth) pharyngeal pouch, traditionally taught as neural crest derived (recent lineage studies suggest an endodermal origin), and are concentrated in the upper and middle thirds of the lateral lobes, which is why medullary carcinoma is found there.

Anomalies of descent include:

- **Thyroglossal duct cyst:** the commonest congenital midline neck swelling; moves upward on protrusion of the tongue; treated by Sistrunk operation (excision of the cyst, tract and central portion of the hyoid bone).
- **Lingual thyroid:** failure of descent; may be the only functioning thyroid tissue, so a radionuclide scan is mandatory before excision.
- **Pyramidal lobe:** present in up to half of patients, arising from the isthmus; it must be removed in total thyroidectomy for Graves disease or cancer, or it may regrow or take up radioiodine.
- **Retrosternal (substernal) extension:** acquired, not developmental, in most cases; it results from descent of an enlarging goitre into the thorax along the path of least resistance.`,
        },
        {
          title: `Capsule, fascia and blood supply`,
          content: `The gland has two lateral lobes joined by an isthmus overlying the second to fourth tracheal rings. It is enclosed in a true capsule and invested by the pretracheal fascia, which attaches it to the cricoid cartilage and trachea; this attachment, condensed posteromedially as the **ligament of Berry**, is why the thyroid moves on swallowing. The **tubercle of Zuckerkandl** is a posterolateral projection of the lobe; the recurrent laryngeal nerve usually runs deep (medial) to it, so the tubercle is a useful landmark.

| Vessel | Origin | Surgical relevance |
|---|---|---|
| Superior thyroid artery | First branch of external carotid artery | Ligate close to the gland to protect the external branch of the superior laryngeal nerve |
| Inferior thyroid artery | Thyrocervical trunk of subclavian artery | Supplies both parathyroids; related to the recurrent laryngeal nerve; ligate branches on the capsule, not the main trunk |
| Thyroidea ima artery | Brachiocephalic trunk or aortic arch | Present in a small minority; can bleed at the lower border of the isthmus |
| Superior and middle thyroid veins | Drain to internal jugular vein | Middle vein ligated first to mobilise the lobe |
| Inferior thyroid veins | Drain to brachiocephalic veins | Large, thin-walled plexus in front of the trachea |

The infrahyoid strap muscles (sternohyoid and sternothyroid) lie in front of the gland and are supplied by the ansa cervicalis entering their lower parts; if they must be divided for a large goitre, division at the upper third preserves their nerve supply.`,
        },
        {
          title: `The recurrent laryngeal nerve`,
          content: `The recurrent laryngeal nerve (RLN) supplies all the intrinsic muscles of the larynx except cricothyroid, and sensation below the vocal folds. On the right it loops under the subclavian artery and runs obliquely upward; on the left it loops under the aortic arch and runs more vertically in the tracheo-oesophageal groove. Key points:

- It is most at risk at the ligament of Berry, where it is closely applied to the gland and may pass through the ligament, and at the crossing with the inferior thyroid artery, where it may lie in front of, behind or between the arterial branches.
- It often divides into two or more branches before entering the larynx; the anterior branch usually carries all the motor fibres (to both adductors and the abductor, posterior cricoarytenoid), so injury to an unrecognised anterior branch can paralyse the cord even when the "nerve" appears intact.
- A **non-recurrent laryngeal nerve** occurs on the right side in under 1% of people, almost always associated with an aberrant retro-oesophageal right subclavian artery. It arises from the vagus in the neck and passes directly to the larynx, where it is easily divided by a surgeon expecting a recurrent course.
- The nerve can be found in the **Beahrs triangle** (common carotid artery laterally, inferior thyroid artery superiorly, the nerve forming the third side) or low in the tracheo-oesophageal groove and traced upwards.`,
        },
        {
          title: `External branch of the superior laryngeal nerve`,
          content: `The superior laryngeal nerve divides into an internal branch (sensory to the supraglottis) and an external branch (EBSLN), which supplies the cricothyroid muscle, the tensor of the vocal fold. The EBSLN runs close to the superior thyroid vessels as they approach the upper pole and enters cricothyroid through the space between the upper pole and the cricothyroid muscle (the avascular space of Reeves, or the sternothyroid–laryngeal triangle of Joll). In a significant proportion of people the nerve crosses the superior thyroid artery within 1 cm of the upper pole, where mass ligation will catch it. The **Cernea classification** describes this relationship:

| Cernea type | Where the EBSLN crosses the superior thyroid vessels | Risk at upper pole dissection |
|---|---|---|
| 1 | More than 1 cm above the upper border of the upper pole | Lowest |
| 2a | Less than 1 cm above the upper border of the upper pole | High |
| 2b | Below the upper border of the upper pole | Highest; common with large goitres |

Type 2b is more frequent when the upper pole is enlarged, which is one reason large goitres carry a higher risk to the nerve.

EBSLN injury causes loss of vocal pitch, voice fatigue and inability to sing high notes or shout. It matters greatly to singers, teachers, clergy and public speakers, and it is frequently unrecognised because the cord moves normally on laryngoscopy. Ligating the branches of the superior pedicle individually on the capsule, with caudal and lateral traction on the upper pole, protects it.`,
        },
        {
          title: `The parathyroid glands`,
          content: `Most people have four parathyroid glands, each about 5 × 3 × 1 mm and weighing about 30–50 mg, with a characteristic yellow-brown or tan colour that distinguishes them from fat (paler yellow) and lymph nodes (grey-pink, firmer).

- **Superior parathyroids** develop from the fourth pharyngeal pouch, descend only a short distance and are relatively constant, lying on the posterior surface of the upper half of the lobe near the cricothyroid junction, usually dorsal (posterior) to the plane of the RLN.
- **Inferior parathyroids** develop from the third pharyngeal pouch with the thymus, descend further and are more variable; most lie near the lower pole, ventral (anterior) to the plane of the RLN, but they may lie in the thyrothymic ligament or the thymus.
- Both glands usually derive their blood supply from the inferior thyroid artery through a single end artery. Dividing the inferior thyroid artery trunk laterally, or stripping fat off the capsule carelessly, devascularises them even when they are left in place.

Recognising a parathyroid that has been accidentally removed or devascularised, and autotransplanting it into sternocleidomastoid in small fragments, is an essential operative skill.`,
        },
      ],
    },
    {
      title: `Physiology, thyroid function and classification`,
      content: `Iodide is actively trapped by the follicular cell through the sodium–iodide symporter, oxidised and bound to tyrosine residues on thyroglobulin by thyroid peroxidase (organification), and the iodotyrosines are coupled to form thyroxine (T4) and triiodothyronine (T3). The gland secretes mainly T4, which is converted peripherally to the more active T3 by deiodinases. More than 99% of circulating hormone is protein bound, so free hormone measurement is preferred. Secretion is controlled by thyroid stimulating hormone (TSH) from the anterior pituitary, itself regulated by hypothalamic thyrotropin releasing hormone and by negative feedback from free hormone.

These steps explain the drugs used in surgery. Thionamides (carbimazole, methimazole, propylthiouracil) block thyroid peroxidase; propylthiouracil also blocks peripheral T4 to T3 conversion. Large doses of iodide transiently inhibit organification and hormone release (the **Wolff–Chaikoff effect**) and reduce gland vascularity, which is why iodine is used immediately before surgery for Graves disease. Radioiodine depends on trapping, so it is ineffective after recent iodine loading, such as iodinated contrast.`,
      subsections: [
        {
          title: `Interpreting thyroid function tests`,
          content: `TSH is the single best screening test of thyroid function because of its log-linear relationship to free T4: small changes in free hormone produce large changes in TSH. A normal TSH in an ambulant patient not on treatment effectively excludes primary thyroid dysfunction.

| TSH | Free T4 | Free T3 | Usual interpretation |
|---|---|---|---|
| Low (suppressed) | High | High | Primary hyperthyroidism (Graves, toxic nodular goitre, thyroiditis) |
| Low | Normal | High | T3 toxicosis, often early toxic nodular disease |
| Low | Normal | Normal | Subclinical hyperthyroidism, or non-thyroidal illness, or steroids/dopamine |
| High | Low | Low or normal | Primary hypothyroidism (Hashimoto, post-thyroidectomy, post-radioiodine) |
| High | Normal | Normal | Subclinical hypothyroidism |
| Normal or high | High | High | TSH-secreting pituitary adenoma or thyroid hormone resistance (rare) |
| Low or normal | Low | Low | Secondary (central) hypothyroidism |

Other tests:

- **Anti-TSH receptor antibodies (TRAb):** confirm Graves disease; useful in pregnancy because they cross the placenta and predict fetal and neonatal thyrotoxicosis.
- **Anti-thyroid peroxidase antibodies:** indicate autoimmune thyroiditis.
- **Serum thyroglobulin:** a tumour marker only after total thyroidectomy and radioiodine ablation; it has no role in the diagnosis of a nodule because benign goitres also secrete it. Always measure thyroglobulin antibodies alongside, because they make the thyroglobulin assay unreliable.
- **Calcitonin:** marker of medullary carcinoma; measure in suspected MTC, in a family history of MTC or MEN 2, and as part of follow-up.`,
        },
        {
          title: `Clinical classification of goitre`,
          content: `Goitres can be classified by aetiology, by morphology and function, and by size. In examinations, start with the functional and morphological description ("a nontoxic multinodular goitre with retrosternal extension") and then discuss causes.

| Group | Examples |
|---|---|
| Simple (nontoxic) diffuse | Physiological (puberty, pregnancy), iodine deficiency, goitrogens (cassava thiocyanate, drugs such as lithium), dyshormonogenesis |
| Simple (nontoxic) multinodular | Long-standing iodine deficiency or unknown cause; the commonest surgical goitre |
| Toxic diffuse | Graves disease |
| Toxic nodular | Toxic multinodular goitre (Plummer disease), toxic solitary adenoma |
| Neoplastic | Benign follicular adenoma; malignant: papillary, follicular, medullary, anaplastic, lymphoma, metastases |
| Inflammatory | Hashimoto (autoimmune) thyroiditis, subacute (de Quervain) granulomatous thyroiditis, Riedel thyroiditis, acute suppurative thyroiditis |
| Rare | Amyloid, tuberculosis, sarcoidosis |

Cassava, a staple across West Africa, contains cyanogenic glycosides that are metabolised to thiocyanate, which competes with iodide for uptake. Poorly processed cassava aggravates the effect of iodine deficiency, a point West African examiners like to raise.`,
        },
        {
          title: `WHO size grading`,
          content: `The WHO grading, used in epidemiological surveys, is simple and examinable:

| Grade | Definition |
|---|---|
| 0 | No goitre palpable or visible |
| 1 | A goitre that is palpable but not visible with the neck in the normal position; it moves upward on swallowing. Nodules in an otherwise normal gland fall here |
| 2 | A swelling clearly visible with the neck in the normal position, consistent with an enlarged gland on palpation |

Older classifications divided visible goitres further (for example, visible only at a distance, or very large), and some surgeons still describe "grade 3" goitres in that sense; state which system you are using.

A **retrosternal goitre** is commonly defined as one with a portion below the thoracic inlet with the neck in the normal position; some definitions require more than half of the gland to lie in the mediastinum. Most are secondary (extensions of a cervical goitre with blood supply from the neck); primary mediastinal goitres supplied by intrathoracic vessels are rare.`,
        },
      ],
    },
    {
      title: `Clinical evaluation of the thyroid swelling`,
      content: `The clinical evaluation answers three questions: Is the swelling thyroid? What is the functional status? Are there features of malignancy or of pressure on neighbouring structures?`,
      subsections: [
        {
          title: `History`,
          content: `- **The swelling:** duration, rate of growth, pain. A long-standing goitre that suddenly enlarges may have bled into a nodule (painful, sudden) or undergone malignant change (painless, progressive, hard).
- **Pressure symptoms:** dyspnoea, noisy breathing, orthopnoea, choking on lying flat (tracheal compression); dysphagia (oesophageal compression, more common with posterior or retrosternal extension); facial swelling and distended neck veins (superior vena cava obstruction from retrosternal goitre).
- **Voice change:** hoarseness raises the possibility of RLN invasion by cancer, but large benign goitres occasionally stretch the nerve; any patient with voice change must have laryngoscopy.
- **Thyrotoxic symptoms:** weight loss despite good appetite, heat intolerance, sweating, palpitations, tremor, anxiety, diarrhoea, menstrual irregularity, proximal muscle weakness; eye symptoms (grittiness, protrusion, diplopia) in Graves disease.
- **Hypothyroid symptoms:** cold intolerance, weight gain, constipation, lethargy, dry skin, slowness, menorrhagia.
- **Risk factors for malignancy:** childhood exposure to head and neck radiation, family history of thyroid cancer or MEN 2, age under 20 or over 60 years, male sex.
- **Past history and drugs:** iodine-containing drugs such as amiodarone, lithium, previous neck surgery or radioiodine.`,
        },
        {
          title: `Examination`,
          content: `Examine from in front with the patient sitting, then from behind.

- **Inspection:** a thyroid swelling lies in the anterior triangle and moves upward on swallowing (give the patient a glass of water). A thyroglossal cyst moves upward on protrusion of the tongue. Look for dilated veins over the chest (retrosternal extension) and for scars.
- **Palpation from behind:** define the lobes and isthmus, size, surface (smooth, nodular), consistency, tenderness, and whether the lower border can be palpated. If the lower border cannot be reached, suspect retrosternal extension.
- **Fixity:** a hard, irregular mass fixed to surrounding structures and not moving freely on swallowing suggests malignancy, Riedel thyroiditis or long-standing inflammation.
- **Trachea:** deviated by asymmetric goitres.
- **Lymph nodes:** palpate all cervical levels; enlarged lateral nodes with a thyroid nodule are malignant until proved otherwise.
- **Carotid pulse:** absence of carotid pulsation behind the mass (Berry sign) suggests malignant infiltration.
- **Percussion** over the manubrium for dullness and **auscultation** of the gland for a bruit (Graves disease).
- **Pemberton sign:** raising both arms above the head until they touch the ears produces facial plethora, distended neck veins and sometimes stridor when a retrosternal goitre obstructs the thoracic inlet.
- **Functional assessment:** pulse rate and rhythm (atrial fibrillation), tremor, warm moist palms, lid retraction and lid lag, exophthalmos, ophthalmoplegia, pretibial myxoedema and thyroid acropachy (Graves specific), proximal myopathy, reflexes (slow relaxation in hypothyroidism).`,
        },
        {
          title: `Clinical features suggesting malignancy`,
          content: `| Feature | Significance |
|---|---|
| Rapid painless growth of a nodule or goitre | Malignant change; anaplastic carcinoma and lymphoma grow over weeks |
| Hard, irregular, fixed nodule | Local invasion |
| Hoarseness with ipsilateral cord palsy | RLN invasion; strongly suggests cancer |
| Ipsilateral cervical lymphadenopathy | Nodal metastasis (papillary or medullary carcinoma) |
| Stridor or haemoptysis | Tracheal invasion |
| Bone pain, pathological fracture, cough | Distant metastases (follicular carcinoma to bone and lung) |
| Age under 20 or over 60, male sex | Higher proportion of nodules are malignant |
| Radiation exposure, family history of thyroid cancer or MEN 2 | Raised baseline risk |

No clinical feature is sufficient on its own; many cancers present as a soft, mobile nodule, which is why investigation follows the same pathway for every clinically relevant nodule.`,
        },
        {
          title: `Differential diagnosis of an anterior neck swelling`,
          content: `- Thyroglossal duct cyst (midline, moves with tongue protrusion)
- Thyroid goitre or nodule (moves with swallowing)
- Enlarged lymph nodes: reactive, tuberculous, lymphoma, metastatic
- Dermoid cyst (midline, does not move with swallowing)
- Branchial cyst (anterior border of sternocleidomastoid at the junction of upper and middle thirds)
- Pharyngeal pouch (left side, gurgling, regurgitation)
- Lipoma, sebaceous cyst, and carotid body tumour (pulsatile, moves side to side but not vertically)
- Laryngocele (expands with Valsalva)`,
        },
      ],
    },
    {
      title: `Investigations and their interpretation`,
      content: `Investigations should follow a logical sequence: function first, then imaging, then tissue diagnosis, then staging and preoperative assessment. Ordering everything at once is expensive, often unhelpful, and in resource-limited settings may consume money the patient needs for the operation.`,
      subsections: [
        {
          title: `Ultrasound and TI-RADS`,
          content: `Ultrasound is the imaging test of choice for every thyroid nodule. It confirms that the lesion is thyroid, counts and measures the nodules, characterises them, assesses the cervical lymph nodes and guides FNAC. Features that raise the risk of malignancy are:

- solid composition and marked hypoechogenicity (darker than the strap muscles)
- irregular, lobulated or infiltrative margins
- **taller-than-wide** shape on transverse view
- microcalcifications (punctate echogenic foci, corresponding to psammoma bodies)
- rim calcification with extrusion of soft tissue
- extrathyroidal extension
- abnormal cervical lymph nodes: rounded, loss of fatty hilum, cystic change, microcalcification, peripheral vascularity

Features suggesting benignity are pure cystic content and a **spongiform** appearance (more than half of the nodule made up of small cystic spaces).

The ACR TI-RADS scores composition, echogenicity, shape, margin and echogenic foci, and the total places the nodule in one of five categories with size thresholds for FNAC:

| ACR TI-RADS category | Points | FNAC if largest diameter | Follow-up ultrasound if |
|---|---|---|---|
| TR1 Benign | 0 | No FNAC | Not needed |
| TR2 Not suspicious | 2 | No FNAC | Not needed |
| TR3 Mildly suspicious | 3 | 2.5 cm or more | 1.5 cm or more |
| TR4 Moderately suspicious | 4–6 | 1.5 cm or more | 1.0 cm or more |
| TR5 Highly suspicious | 7 or more | 1.0 cm or more | 0.5 cm or more |

The 2015 ATA guideline uses sonographic patterns instead: high suspicion (estimated malignancy risk above 70–90%, FNAC at 1 cm or more), intermediate (10–20%, FNAC at 1 cm), low (5–10%, FNAC at 1.5 cm), very low (under 3%, FNAC at 2 cm or observe) and benign purely cystic nodules (no FNAC). Either system is acceptable; the important thing is to use one consistently and to report it.`,
        },
        {
          title: `Fine needle aspiration cytology and Bethesda`,
          content: `FNAC is the key diagnostic test for a nodule. It is done with a 23–27 gauge needle, preferably under ultrasound guidance, which reduces non-diagnostic samples and allows the solid or most suspicious part of a mixed nodule to be targeted. Results are reported using the Bethesda System for Reporting Thyroid Cytopathology:

| Bethesda category | Description | Approximate risk of malignancy | Usual management |
|---|---|---|---|
| I | Non-diagnostic (unsatisfactory) | About 5–10% | Repeat FNAC under ultrasound guidance |
| II | Benign (colloid nodule, thyroiditis) | About 0–3% | Clinical and ultrasound follow-up |
| III | Atypia of undetermined significance (AUS) | About 10–30% | Repeat FNAC, molecular testing, or diagnostic lobectomy |
| IV | Follicular neoplasm (suspicious for follicular neoplasm) | About 25–40% | Diagnostic lobectomy (or molecular testing) |
| V | Suspicious for malignancy | About 50–75% | Surgery as for malignancy |
| VI | Malignant | About 97–99% | Surgery appropriate to tumour type |

The risk figures above are those of the second (2017) edition; the third (2023) edition gives somewhat different averages, removes the term "follicular lesion of undetermined significance" and adds paediatric figures. Local laboratory performance varies, so quote ranges, not single numbers.

The crucial limitation: **cytology cannot distinguish follicular adenoma from follicular carcinoma**, because the diagnosis of carcinoma depends on capsular or vascular invasion, which is a histological feature of the whole lesion. That is why Bethesda IV usually means diagnostic lobectomy, and why frozen section is unhelpful for follicular lesions.

Where available, molecular tests on FNAC material (gene expression classifiers, mutation and fusion panels for BRAF, RAS, RET/PTC and others) help refine the risk of Bethesda III and IV nodules and may avoid a diagnostic operation. They are rarely available in Nigeria, and their predictive values depend on the local prevalence of malignancy.`,
        },
        {
          title: `Radionuclide scanning`,
          content: `Technetium-99m pertechnetate or iodine-123 scanning shows the functional activity of nodules. Its main modern indication is a nodule with a **low TSH**: a "hot" (hyperfunctioning) nodule is almost never malignant and does not need FNAC. A "cold" nodule is non-functioning, but most cold nodules are benign, so a cold nodule is not an indication for surgery on its own. Scanning is also used to distinguish Graves disease (diffuse increased uptake) from toxic multinodular goitre (patchy uptake), toxic adenoma (single hot nodule with suppression of the rest) and thyroiditis (low uptake), to identify ectopic thyroid tissue, and after thyroidectomy for cancer (whole-body iodine-131 scanning).`,
        },
        {
          title: `Other investigations`,
          content: `- **Laryngoscopy:** examine the vocal cords before every thyroidectomy. Preoperative cord palsy changes the operation (and the consent), may indicate invasive cancer, and is medicolegally essential; a substantial proportion of preoperative palsies are asymptomatic. Flexible nasendoscopy or indirect laryngoscopy are both acceptable.
- **Chest radiograph and thoracic inlet view:** shows tracheal deviation and compression, retrosternal extension and lung metastases.
- **CT of the neck and chest:** for retrosternal goitre, suspected tracheal or oesophageal invasion, fixed or advanced cancer and bulky nodal disease. Iodinated contrast delays radioiodine by roughly 4–8 weeks, but the 2015 ATA guideline regards contrast as appropriate when it is needed to define invasion or nodal disease; a non-contrast CT is often enough simply to show retrosternal extent and tracheal narrowing.
- **Serum calcium** (and albumin) before surgery as a baseline; parathyroid hormone if available.
- **Calcitonin and CEA** when medullary carcinoma is suspected, and **plasma or urinary metanephrines** in every patient with medullary carcinoma before thyroidectomy to exclude phaeochromocytoma.
- **Core needle biopsy:** useful for suspected anaplastic carcinoma or lymphoma, where architecture and immunohistochemistry are needed.
- **Fitness for anaesthesia:** full blood count, electrolytes, ECG and echocardiography where thyrotoxic heart disease is suspected, and an airway assessment by the anaesthetist for large goitres.`,
        },
      ],
    },
    {
      title: `Management of the thyroid nodule`,
      content: `A clear algorithm prevents both over-investigation and missed cancer. The steps below follow the 2015 ATA guideline, adapted for practice where some tests may be unavailable.`,
      subsections: [
        {
          title: `Step-by-step algorithm`,
          content: `1. Take a focused history (radiation, family history, rate of growth, pressure symptoms, voice) and examine the neck and lymph nodes.
2. Measure serum TSH.
3. If TSH is low, perform a radionuclide scan. A hot nodule is treated as hyperthyroidism and does not need FNAC; an isofunctioning or cold nodule is evaluated as below.
4. If TSH is normal or raised, perform diagnostic ultrasound of the thyroid and cervical nodes.
5. Decide on FNAC using the TI-RADS or ATA pattern and the size threshold, and aspirate any suspicious lymph node directly (with thyroglobulin washout of the aspirate if available).
6. Manage according to the Bethesda category: repeat FNAC for category I; follow-up for category II; repeat FNAC, molecular testing or diagnostic lobectomy for category III; diagnostic lobectomy for category IV; and definitive surgery for categories V and VI.
7. Benign nodules are followed with ultrasound at intervals guided by the ultrasound pattern; significant growth (commonly defined as a 20% increase in at least two dimensions with a minimum increase of 2 mm, or more than 50% increase in volume) or new suspicious features prompts repeat FNAC.
8. Offer surgery regardless of cytology for nodules causing pressure symptoms, cosmetic concern or patient anxiety after counselling.`,
        },
        {
          title: `Benign nodules and cysts`,
          content: `Most benign nodules need no treatment. TSH suppression with levothyroxine to shrink benign nodules is no longer recommended in iodine-sufficient populations, because its benefit is small and it causes iatrogenic subclinical hyperthyroidism with risks of atrial fibrillation and bone loss, particularly in older people.

Simple cysts can be aspirated, but they frequently recur; ethanol ablation is used for recurrent benign cysts in some centres, and lobectomy is the definitive treatment for recurrent or large cysts. Any cyst that recurs with a solid component should be re-aspirated from the solid part, because cystic papillary carcinoma and its cystic nodal metastases can masquerade as benign cysts. Radiofrequency and laser ablation of benign solid nodules are emerging techniques in specialised centres.`,
        },
        {
          title: `When cytology is not available`,
          content: `In some district hospitals ultrasound-guided FNAC or an experienced cytopathologist is not available. The surgeon must then avoid two errors: operating on every nodule because cytology is missing, and observing a clinically suspicious nodule indefinitely.

- Refer or send the patient for FNAC if this is feasible; slides can be sent to a cytopathologist at a referral centre.
- If a nodule has strong clinical or sonographic suspicion and cytology cannot be obtained, a **diagnostic lobectomy** (total lobectomy with isthmusectomy, never partial nodule excision) gives a histological diagnosis and is definitive treatment for most benign lesions and many low-risk cancers.
- Enucleation or "nodulectomy" must not be done, because a cancer found afterwards then requires reoperation in a scarred field with a higher risk to the nerve and parathyroids.`,
        },
      ],
    },
    {
      title: `Hyperthyroidism and its surgical treatment`,
      content: `Graves disease, toxic multinodular goitre and toxic adenoma are the three main causes of hyperthyroidism seen by surgeons. Thyroiditis causes transient thyrotoxicosis through release of stored hormone, with low radionuclide uptake; it does not respond to thionamides and is not treated surgically, so it must be excluded before surgery is planned.

| Feature | Graves disease | Toxic multinodular goitre | Toxic adenoma |
|---|---|---|---|
| Typical patient | Young to middle-aged women | Older patients with long-standing goitre | Any age, often 30–50 years |
| Gland | Diffuse, smooth, often with bruit | Nodular | Single nodule, rest of gland may be impalpable |
| Eye signs, pretibial myxoedema | Present in many | Absent | Absent |
| Antibodies | TRAb positive | Usually negative | Negative |
| Scan | Diffuse increased uptake | Patchy uptake in several nodules | Single hot nodule, suppressed remainder |
| Spontaneous remission | Possible | No | No |
| Main treatment options | Antithyroid drugs, radioiodine or total thyroidectomy | Radioiodine or total thyroidectomy (long-term drugs in the unfit) | Radioiodine or lobectomy |`,
      subsections: [
        {
          title: `Antithyroid drugs and beta-blockade`,
          content: `- **Carbimazole** (converted to methimazole) is the first-line thionamide. A common starting dose is 20–40 mg orally daily depending on severity (the British National Formulary allows up to 60 mg daily in divided doses), titrated against free T4 every 4–6 weeks; regimens vary between "titration" and "block and replace" approaches. In Graves disease a course of 12–18 months gives long-term remission in roughly half of patients or fewer; relapse is more likely with large goitres, high TRAb titres and smoking. Toxic nodular disease does not remit, so drugs are only a bridge to definitive treatment.
- **Propylthiouracil** (typically 100–150 mg orally three times daily initially) is preferred in the first trimester of pregnancy and in thyroid storm, but carries a greater risk of severe hepatotoxicity.
- **Adverse effects:** rash, pruritus and arthralgia are common; **agranulocytosis** is rare (well under 1%) but potentially fatal. Every patient must be told to stop the drug and have an urgent full blood count if sore throat, mouth ulcers or fever develop.
- **Beta-blockers** such as propranolol (for example 20–40 mg orally 6–8 hourly) control tremor, tachycardia and anxiety rapidly and are given while the thionamide takes effect.`,
        },
        {
          title: `Choosing radioiodine or surgery`,
          content: `Radioiodine (iodine-131) is simple and effective and is the most common definitive treatment in many countries, but in Nigeria it is available in few centres. It is contraindicated in pregnancy and breastfeeding, and pregnancy should be avoided for at least 6 months afterwards. It can worsen active, moderate to severe Graves ophthalmopathy (steroid cover reduces this), and it causes hypothyroidism in most patients.

Surgery is preferred when:

- the goitre is large or causing compression
- malignancy is suspected or proven in a coexisting nodule
- there is moderate to severe active Graves ophthalmopathy
- the patient wants rapid, definitive control, or wishes to become pregnant soon
- radioiodine is unavailable, refused or has failed
- antithyroid drugs have failed or caused serious adverse effects

**Total (or near-total) thyroidectomy** is now the operation of choice for Graves disease, because subtotal thyroidectomy carries a significant risk of recurrent hyperthyroidism, and reoperation for recurrence is hazardous. Lifelong levothyroxine (roughly 1.6 microgram/kg/day orally for an adult, adjusted to TSH) is required. Toxic multinodular goitre is treated by total thyroidectomy, and toxic adenoma by lobectomy.`,
        },
        {
          title: `Preoperative preparation of the toxic patient`,
          content: `Operating on an uncontrolled thyrotoxic patient risks **thyroid storm**, arrhythmia and death. The patient should be rendered clinically and biochemically euthyroid before elective surgery:

1. Start a thionamide and a beta-blocker; continue until the patient is euthyroid, usually 6–8 weeks.
2. Check the resting pulse (target below about 80–90 per minute), weight gain, and free T4 and T3. TSH may remain suppressed for months and is not the target.
3. In Graves disease, give potassium iodide or Lugol iodine for about 7–10 days before surgery to reduce gland vascularity and blood loss. A frequently cited ATA regimen is Lugol solution 5–7 drops (0.25–0.35 mL) orally three times daily for 10 days; local protocols differ. Iodine is not used in this way for toxic nodular goitre because it can worsen the toxicity (the Jod–Basedow effect).
4. When thionamides cannot be used (agranulocytosis, allergy), rapid preparation over 1–2 weeks with high-dose beta-blockade, iodine, corticosteroid and, if available, cholestyramine is possible in specialist hands.
5. Continue the beta-blocker on the morning of surgery and for about a week afterwards; stop the thionamide after total thyroidectomy.`,
        },
        {
          title: `Thyroid storm`,
          content: `Thyroid storm is a life-threatening decompensation of thyrotoxicosis precipitated by surgery, infection, trauma, childbirth or withdrawal of drugs. Features are fever, tachycardia or atrial fibrillation, heart failure, agitation, delirium or coma, vomiting, diarrhoea and jaundice. Scoring systems such as the Burch–Wartofsky score support but do not replace clinical judgement. Mortality remains substantial even with treatment.

Management in a high-dependency or intensive care setting:

- **Block synthesis:** propylthiouracil (loading dose 500–1000 mg, then 250 mg orally or by nasogastric tube 4-hourly) or methimazole 60–80 mg daily.
- **Block release:** iodine (for example Lugol solution or potassium iodide) at least 1 hour after the first thionamide dose, so that iodine is not used as substrate for new hormone.
- **Block peripheral effects:** propranolol 60–80 mg orally 4-hourly (or intravenous esmolol or propranolol with monitoring), with caution in heart failure.
- **Block conversion and treat relative adrenal insufficiency:** hydrocortisone (for example 300 mg intravenous loading dose, then 100 mg 8-hourly).
- **Supportive care:** cooling (paracetamol, not aspirin, which displaces thyroid hormone from binding proteins), intravenous fluids, glucose, oxygen, treatment of the precipitating cause, and anticoagulation for atrial fibrillation where appropriate.

Doses follow the 2016 ATA guideline; local formularies may differ.`,
        },
        {
          title: `Thyroiditis: what the surgeon must recognise`,
          content: `Thyroiditis is rarely treated by operation, but it is a common source of diagnostic error, and an unnecessary thyroidectomy for a self-limiting inflammation is an avoidable harm.

| Type | Clinical picture | Key tests | Management |
|---|---|---|---|
| Hashimoto (chronic autoimmune) | Firm, diffuse, rubbery goitre, often hypothyroid; mostly women | High TPO antibodies; heterogeneous gland on ultrasound | Levothyroxine if hypothyroid; surgery only for compression or a suspicious nodule; watch for lymphoma |
| Subacute (de Quervain) granulomatous | Painful, tender gland after a viral illness, fever, transient thyrotoxicosis | High ESR or CRP; very low radionuclide uptake | NSAIDs or a short course of prednisolone; beta-blocker; thionamides are useless |
| Silent and postpartum | Painless transient thyrotoxicosis, then often hypothyroid phase | Low uptake; postpartum form within a year of delivery | Beta-blocker; levothyroxine if hypothyroid phase is prolonged |
| Acute suppurative | Painful, red, fluctuant swelling with fever; often left-sided in children | Ultrasound or CT shows abscess; look for a piriform sinus fistula | Antibiotics and drainage; later excision of the fistula tract |
| Riedel | Stony hard, fixed gland mimicking cancer; part of IgG4-related disease | Open biopsy for diagnosis | Steroids or tamoxifen; limited isthmusectomy to relieve tracheal compression |

A recurrent left-sided neck abscess in a child should prompt barium swallow or endoscopy for a **piriform sinus fistula**, a remnant of the third or fourth pharyngeal pouch.`,
        },
      ],
    },
    {
      title: `Nontoxic multinodular and retrosternal goitre`,
      content: `Simple multinodular goitre is the most frequent goitre operated on in Nigerian practice. Most patients are euthyroid, although long-standing nodular glands may become autonomous and progress to subclinical or overt hyperthyroidism, especially after iodine exposure.`,
      subsections: [
        {
          title: `Indications for surgery`,
          content: `- **Compression:** dyspnoea, stridor, dysphagia, orthopnoea, superior vena cava obstruction, or significant tracheal narrowing on imaging.
- **Retrosternal extension:** generally an indication for surgery because the goitre will continue to grow in a confined space, cannot be followed clinically, cannot be sampled easily and may cause acute airway obstruction, particularly after haemorrhage into a nodule.
- **Suspicion of malignancy:** a suspicious or rapidly growing dominant nodule, Bethesda III–VI cytology, or suspicious nodes.
- **Toxicity:** toxic multinodular goitre where radioiodine is unavailable or unsuitable.
- **Cosmesis and patient preference:** a legitimate indication in an informed patient, especially for the large visible goitres that carry social stigma.

The operation for a multinodular goitre involving both lobes is **total thyroidectomy**. Bilateral subtotal thyroidectomy, widely practised in the past and still in some centres, leaves nodular tissue that recurs in a significant proportion of patients over the following decades, and reoperation for recurrent goitre carries several times the risk of nerve and parathyroid injury. Where disease is confined to one lobe, lobectomy is appropriate.`,
        },
        {
          title: `Retrosternal goitre and the airway`,
          content: `Most retrosternal goitres can be removed through a cervical collar incision, because their blood supply comes from the neck and they can be delivered upwards by gentle finger dissection once the superior pole and lateral vessels have been controlled. A sternotomy or thoracic approach is needed in a small minority: primary mediastinal goitres with intrathoracic blood supply, goitres extending into the posterior mediastinum or below the aortic arch, recurrent retrosternal goitre, suspected invasive cancer, or a mass wider than the thoracic inlet. A cardiothoracic surgeon should be available for these cases.

Anaesthesia for large goitres demands planning: CT to measure tracheal narrowing, a clear airway strategy agreed with the anaesthetist, and preparation for awake fibreoptic intubation where narrowing is severe. Tracheal deviation is common and usually manageable; severe compression with stridor is an anaesthetic emergency.

**Tracheomalacia** (softening of tracheal cartilage after prolonged compression) is often feared but uncommon. If the trachea collapses after extubation, reintubation and either delayed extubation, tracheostomy, or tracheopexy is required; testing for collapse under direct vision at extubation is wise after removal of very large goitres.`,
        },
      ],
    },
    {
      title: `Thyroid cancer: pathology and staging`,
      content: `Thyroid cancers arise from follicular cells (papillary, follicular, oncocytic, poorly differentiated and anaplastic carcinoma) or from parafollicular C cells (medullary carcinoma). Lymphoma and metastases also occur. Terminology has changed in recent WHO classifications. Noninvasive follicular thyroid neoplasm with papillary-like nuclear features (NIFTP), formerly classified as noninvasive encapsulated follicular variant of papillary carcinoma, was renamed in 2016 and adopted in the 2017 WHO classification as a very low-risk neoplasm rather than a carcinoma. The 2022 WHO classification replaced "Hürthle cell" with "oncocytic" carcinoma and added differentiated high-grade thyroid carcinoma alongside poorly differentiated carcinoma as an intermediate-risk group between differentiated and anaplastic cancer.

| Type | Approximate share | Origin and markers | Spread | Prognosis |
|---|---|---|---|---|
| Papillary | Most common (around 80% in iodine-sufficient regions) | Follicular cell; BRAF V600E common; psammoma bodies, "Orphan Annie" nuclei, grooves, inclusions | Lymphatic to central then lateral neck nodes | Excellent; 10-year survival well above 90% |
| Follicular | About 10–15% (higher in iodine-deficient regions) | Follicular cell; RAS mutations; capsular or vascular invasion defines it | Haematogenous to bone and lung | Good when minimally invasive; worse when widely angioinvasive |
| Oncocytic (Hürthle cell) | Small proportion | Follicular cell, mitochondria-rich cells | Nodal and distant; takes up radioiodine poorly | Intermediate |
| Medullary | About 2–5% | C cell; calcitonin, CEA; amyloid stroma; RET mutations | Early nodal spread; distant | Depends on stage and genotype |
| Anaplastic | Under 2% | Dedifferentiated follicular cell; TP53, often BRAF | Rapid local invasion and distant | Very poor; median survival a few months |
| Lymphoma | Rare | Usually diffuse large B-cell or MALT, on Hashimoto background | Local and systemic | Depends on subtype; treated with chemoradiotherapy |`,
      subsections: [
        {
          title: `AJCC staging for differentiated cancer`,
          content: `The AJCC eighth edition (TNM) staging of differentiated thyroid cancer is unusual because **age is part of the stage**, with a cut-off at 55 years.

| Category | Definition |
|---|---|
| T1 | Tumour 2 cm or less, limited to thyroid (T1a 1 cm or less; T1b over 1 cm up to 2 cm) |
| T2 | Over 2 cm up to 4 cm, limited to thyroid |
| T3a | Over 4 cm, limited to thyroid |
| T3b | Gross extrathyroidal extension into strap muscles only, any size |
| T4a | Gross extension into subcutaneous tissue, larynx, trachea, oesophagus or recurrent laryngeal nerve |
| T4b | Invasion of prevertebral fascia or encasement of carotid artery or mediastinal vessels |
| N1a | Central compartment (level VI or VII) nodes |
| N1b | Lateral neck (levels I–V) or retropharyngeal nodes |

| Age group | Stage I | Stage II | Stage III | Stage IV |
|---|---|---|---|---|
| Under 55 years | Any T, any N, M0 | Any T, any N, M1 | Not used | Not used |
| 55 years and over | T1–T2, N0 or NX | T1–T2 with N1, or T3a/T3b with any N | T4a | T4b (IVA) or M1 (IVB) |

Staging predicts the risk of death. The **ATA risk of recurrence** system (low, intermediate and high risk, based on histology, extrathyroidal extension, completeness of resection, nodal burden, vascular invasion and mutation status) is used separately to decide on radioiodine and the intensity of follow-up. Anaplastic carcinoma is always stage IV.`,
        },
        {
          title: `Hereditary medullary carcinoma and MEN 2`,
          content: `About a quarter of medullary carcinomas are hereditary, caused by germline activating mutations of the **RET proto-oncogene**, inherited in an autosomal dominant pattern:

- **MEN 2A:** medullary carcinoma, phaeochromocytoma and primary hyperparathyroidism.
- **MEN 2B:** medullary carcinoma (earlier and more aggressive), phaeochromocytoma, mucosal neuromas, intestinal ganglioneuromatosis and marfanoid habitus; no hyperparathyroidism.
- **Familial MTC** is now regarded as a variant of MEN 2A.

Every patient with medullary carcinoma should be offered RET testing, because a positive result identifies relatives who can be cured by prophylactic thyroidectomy before cancer develops. The 2015 ATA guideline grades mutations by risk: the highest-risk codon M918T (MEN 2B) warrants thyroidectomy in the first year of life; high-risk codon 634 mutations warrant thyroidectomy at or before 5 years of age; for moderate-risk mutations timing is guided by serum calcitonin.

Before any operation on a patient with medullary carcinoma, **exclude phaeochromocytoma**; if present, it is removed first after alpha-blockade, because an unrecognised phaeochromocytoma can cause fatal hypertensive crisis under anaesthesia.`,
        },
      ],
    },
    {
      title: `Thyroid cancer: treatment and follow-up`,
      content: `Treatment is decided in a multidisciplinary setting where possible, involving the surgeon, endocrinologist, pathologist, radiologist, nuclear physician and oncologist.`,
      subsections: [
        {
          title: `Extent of thyroidectomy in differentiated cancer`,
          content: `The 2015 ATA guideline recommends:

| Tumour | Recommended operation |
|---|---|
| Under 1 cm, no extrathyroidal extension, clinically node negative | Lobectomy; active surveillance is an alternative for very low-risk microcarcinoma in selected centres |
| 1–4 cm, no extrathyroidal extension, clinically node negative | Lobectomy or total thyroidectomy; total thyroidectomy if radioiodine is planned or patient factors favour it |
| Over 4 cm, gross extrathyroidal extension, clinical nodal disease or distant metastases | Total thyroidectomy with removal of all macroscopic disease |
| Bethesda IV or III after diagnostic lobectomy reveals cancer | Completion thyroidectomy if the cancer is high risk or radioiodine is needed |

Arguments for total thyroidectomy include multifocal disease, the ability to give radioiodine, and the use of thyroglobulin as a tumour marker. Arguments for lobectomy include lower risks of hypoparathyroidism and bilateral nerve injury, and the fact that many patients do not need levothyroxine. In settings where ultrasound surveillance, thyroglobulin assays and specialist follow-up are unreliable, and where many patients present with larger tumours, many surgeons in West Africa favour total thyroidectomy more often; the decision should be individualised and documented.`,
        },
        {
          title: `Lymph node surgery`,
          content: `- **Therapeutic central neck dissection** (level VI) is performed when central nodes are clinically or radiologically involved.
- **Prophylactic central neck dissection** is considered for advanced primary tumours (T3 or T4) or clinically involved lateral nodes; it is not routinely recommended for small node-negative papillary cancers because it increases hypoparathyroidism without proven survival benefit.
- **Therapeutic lateral neck dissection** (selective, usually levels IIa, III, IV and Vb) is performed for biopsy-proven lateral nodal metastases. "Berry picking" of individual nodes is inadequate and leads to recurrence.
- **Medullary carcinoma:** total thyroidectomy with central neck dissection is standard; lateral neck dissection depends on imaging and calcitonin level.`,
        },
        {
          title: `Radioiodine, TSH suppression and surveillance`,
          content: `- **Radioiodine (iodine-131):** used after total thyroidectomy for remnant ablation, adjuvant therapy in intermediate-risk disease, and treatment of known residual or metastatic disease in high-risk disease. It is not routinely needed for ATA low-risk tumours. Uptake requires a high TSH, achieved by withdrawal of thyroid hormone or recombinant human TSH, and a low-iodine diet. Medullary and anaplastic cancers do not concentrate iodine, and many oncocytic cancers concentrate it poorly.
- **TSH suppression:** levothyroxine is given in doses that keep TSH below the normal range in high-risk patients and in the low-normal range in low-risk patients, balancing recurrence risk against cardiac and bone harm.
- **Follow-up:** clinical examination, neck ultrasound and serum thyroglobulin with thyroglobulin antibodies. A rising thyroglobulin after total thyroidectomy and ablation indicates persistent or recurrent disease.
- **Radioiodine-refractory disease:** options include surgery or external beam radiotherapy for local disease and multikinase or targeted inhibitors (such as lenvatinib or sorafenib, or selective RET and BRAF inhibitors where indicated) in specialist centres.`,
        },
        {
          title: `Anaplastic carcinoma and thyroid lymphoma`,
          content: `**Anaplastic carcinoma** presents typically in an elderly patient, often with a long-standing goitre, as a rapidly enlarging, hard, fixed mass with hoarseness, dysphagia and stridor over a few weeks. Diagnosis is by core or open biopsy. Surgery is reserved for the minority with resectable disease; for most, treatment is palliative, with external beam radiotherapy and chemotherapy. Testing for BRAF V600E is now important, because combined BRAF and MEK inhibition (dabrafenib with trametinib) has substantially improved outcomes in mutation-positive patients where available. Tracheostomy for impending airway obstruction should be a considered decision, as it can be technically difficult through tumour and may prolong suffering without changing the outcome; discuss goals of care with the patient and family.

**Primary thyroid lymphoma** also presents as a rapidly growing goitre in older women, usually against a background of Hashimoto thyroiditis. Core biopsy with immunohistochemistry establishes the diagnosis. Treatment is chemotherapy with or without radiotherapy; surgery is limited to biopsy and, rarely, airway relief. Distinguishing lymphoma from anaplastic carcinoma is essential because lymphoma is often curable.`,
        },
      ],
    },
    {
      title: `Thyroidectomy: operative principles`,
      content: `The operations performed on the thyroid are defined precisely, and the terms should be used accurately in notes, consent forms and examinations.

| Operation | Definition | Typical indications |
|---|---|---|
| Lobectomy (hemithyroidectomy) | Removal of one entire lobe with the isthmus | Unilateral nodule with indeterminate cytology, toxic adenoma, low-risk cancer, unilateral benign disease |
| Isthmusectomy | Removal of the isthmus alone | Small isthmic nodule (selected cases) |
| Total thyroidectomy | Removal of all visible thyroid tissue | Graves disease, bilateral multinodular goitre, most cancers above 4 cm or with spread |
| Near-total thyroidectomy | Total on one side, leaving under about 1 g of tissue on the other near the RLN entry | Where preservation of the nerve or parathyroid on one side is a concern |
| Subtotal thyroidectomy | Bilateral removal leaving remnants of several grams | Historical; largely abandoned because of recurrence |
| Completion thyroidectomy | Removal of the remaining lobe after previous lobectomy | Cancer found on lobectomy histology needing radioiodine |`,
      subsections: [
        {
          title: `Preoperative checklist`,
          content: `- Confirmed diagnosis and indication, with cytology and imaging reviewed.
- Euthyroid state documented in toxic patients.
- Vocal cord examination recorded.
- Baseline calcium (and parathyroid hormone if available).
- Airway assessment and plan, with CT for retrosternal or compressive goitres.
- Blood grouped and saved; crossmatch for large vascular or retrosternal goitres.
- Informed consent covering voice change (temporary and permanent), hypocalcaemia (temporary and permanent), bleeding and airway compromise, need for lifelong thyroxine after total thyroidectomy, scarring including keloid, and the possibility of further surgery if cancer is found.`,
        },
        {
          title: `Operative steps`,
          content: `1. General anaesthesia with a reinforced endotracheal tube; patient supine with a sandbag between the scapulae, neck extended on a head ring, and the table tilted head up to reduce venous congestion.
2. A transverse collar incision in or parallel to a natural skin crease, about two fingerbreadths above the sternal notch; its length is tailored to the gland.
3. Raise subplatysmal flaps superiorly to the thyroid cartilage and inferiorly to the sternal notch.
4. Open the investing fascia in the midline between the strap muscles; retract (or, for very large glands, divide high) the strap muscles.
5. Mobilise the lobe medially; ligate the middle thyroid vein.
6. Dissect the superior pole with downward and lateral traction, entering the space between the pole and cricothyroid; ligate the superior vessels individually on the capsule to protect the EBSLN.
7. Identify the parathyroids and preserve them on their vascular pedicle by dissecting on the thyroid capsule, ligating the tertiary branches of the inferior thyroid artery close to the gland (capsular dissection).
8. Identify the RLN, usually low in the tracheo-oesophageal groove or at its crossing with the inferior thyroid artery, and trace it to its entry into the larynx beneath the inferior constrictor.
9. Divide the ligament of Berry with care under direct vision of the nerve; avoid diathermy close to the nerve.
10. Divide the isthmus or proceed to the other side; remove the pyramidal lobe when doing a total thyroidectomy.
11. Inspect the specimen for an inadvertently removed parathyroid and autotransplant it if found.
12. Secure haemostasis with a Valsalva manoeuvre (raising intrathoracic pressure) to reveal venous bleeders; close the strap muscles loosely in the midline so that a haematoma can decompress superficially, then close the platysma and skin. Routine drains do not prevent haematoma and are not needed in most cases.`,
        },
        {
          title: `Nerve monitoring and energy devices`,
          content: `**Intraoperative nerve monitoring (IONM)** uses electrodes on the endotracheal tube to record vocalis activity when the nerve is stimulated. It helps locate the nerve, confirms its function, and above all predicts postoperative palsy: loss of signal after the first side should lead the surgeon to consider staging the operation rather than proceeding to the second side, avoiding bilateral palsy. It does not replace visual identification of the nerve, and large trials have not shown a clear reduction in permanent palsy rates in experienced hands. Ultrasonic and bipolar vessel-sealing devices shorten operating time but spread heat; keep them a safe distance from the nerve and parathyroids.

Remote-access (transaxillary, retroauricular) and transoral endoscopic thyroidectomy avoid a neck scar and are performed in specialised centres for selected patients; they are not standard practice in most Nigerian hospitals.`,
        },
      ],
    },
    {
      title: `Complications of thyroidectomy`,
      content: `Complications can be grouped as immediate (within 24 hours), early and late. The most dangerous are **haematoma with airway compromise** and **bilateral RLN palsy**; the most common long-term disabilities are **permanent hypoparathyroidism** and **unilateral nerve palsy**.

| Complication | Usual timing | Key point |
|---|---|---|
| Haemorrhage and haematoma | First 6–24 hours | Can obstruct the airway; open the wound at the bedside |
| Recurrent laryngeal nerve palsy | Immediate | Unilateral causes hoarseness; bilateral causes stridor |
| EBSLN injury | Immediate | Loss of high pitch and voice projection |
| Hypocalcaemia | 24–72 hours | Most is temporary; permanent in a small percentage |
| Thyroid storm | Intraoperative or first 24 hours | Prevented by preoperative preparation |
| Tracheomalacia | At extubation | Uncommon; prepare for reintubation |
| Wound infection, seroma | Days | Uncommon in this clean operation |
| Hypothyroidism | Weeks to years | Expected after total thyroidectomy; possible after lobectomy |
| Recurrent goitre or hyperthyroidism | Years | After subtotal procedures |
| Hypertrophic scar or keloid | Weeks to months | Important in people of African descent |`,
      subsections: [
        {
          title: `Postoperative haematoma`,
          content: `Bleeding deep to the strap muscles, usually from a slipped ligature on a thyroid vessel or from venous bleeders, occurs in roughly 1–2% of thyroidectomies, mostly within the first 6 hours, though later bleeds occur. It compresses the veins and lymphatics of the larynx, causing laryngeal oedema; airway obstruction may then progress rapidly, and relieving the haematoma does not immediately resolve the oedema.

Signs: a tense swelling in the neck, pain, a sensation of pressure, difficulty swallowing, restlessness, rising respiratory rate, stridor, and falling oxygen saturation.

Management:

1. Call for senior surgical and anaesthetic help immediately.
2. If there is airway compromise, open the wound **at the bedside**: cut the skin sutures and the strap muscle sutures and evacuate the clot. Clip removers or suture cutters should be kept at the bedside of every thyroidectomy patient.
3. Give high-flow oxygen; intubate early if the airway remains compromised, anticipating laryngeal oedema.
4. Return to theatre to find and control the bleeding point, wash out and close.

A period of intubation and observation in a high-dependency area may be required if laryngeal oedema is marked. Nurses must be trained to recognise this complication and to act without waiting for a doctor when the airway is failing.`,
        },
        {
          title: `Recurrent laryngeal nerve injury`,
          content: `The nerve may be divided, ligated, crushed, stretched, or heated by diathermy. Reported rates vary widely; temporary palsy occurs in a few per cent of nerves at risk and usually recovers within weeks to 6–12 months, while permanent palsy should occur in under about 1–2% of nerves in experienced hands. Risks are higher with cancer, reoperation, retrosternal goitre, Graves disease and inexperience.

- **Unilateral palsy:** the cord lies in a paramedian position, giving a weak, breathy, hoarse voice, ineffective cough and sometimes aspiration of thin fluids. Many patients compensate as the opposite cord crosses the midline. Speech therapy is the first treatment; if the palsy persists, medialisation procedures (injection laryngoplasty, thyroplasty) or reinnervation help.
- **Bilateral palsy:** both cords lie near the midline, so the voice may be surprisingly good but the airway is narrowed, causing stridor and respiratory distress, usually evident on extubation. Reintubate, give steroids, and if the cords do not recover, perform a tracheostomy; later procedures such as cordotomy or arytenoidectomy enlarge the glottic airway at some cost to the voice.
- **Recognised division at operation:** perform primary tension-free repair under magnification, or use a nerve graft or ansa cervicalis to RLN anastomosis. Movement rarely returns, but repair preserves muscle bulk and tone and improves the voice.

Every patient should have the cords examined after surgery when there is voice change, and ideally routinely, because asymptomatic palsy is common and affects decisions about future surgery on the other side.`,
        },
        {
          title: `Hypocalcaemia and hypoparathyroidism`,
          content: `Hypocalcaemia after total or completion thyroidectomy is caused mainly by parathyroid devascularisation, removal or bruising, with a contribution from "hungry bone" syndrome in patients with severe thyrotoxicosis. Temporary hypocalcaemia is common after total thyroidectomy (rates of roughly 20–30% are often quoted, but definitions vary); **permanent hypoparathyroidism**, defined as needing treatment beyond 6 months (some use 12 months), occurs in a small percentage, commonly quoted at 1–3%. It is rare after lobectomy because the other side's parathyroids are intact.

**Clinical features:** perioral and fingertip tingling (often the first sign), muscle cramps, carpopedal spasm, laryngospasm, seizures, anxiety, prolonged QT interval and arrhythmia. **Chvostek sign** (twitching of the facial muscles on tapping the facial nerve in front of the ear) is present in some normal people; **Trousseau sign** (carpal spasm after inflating a blood pressure cuff above systolic pressure for up to 3 minutes) is more specific.

**Prevention and monitoring:**

- Capsular dissection and preservation of parathyroid blood supply; autotransplant any devascularised gland.
- Measure serum calcium (corrected for albumin) and, where available, parathyroid hormone after total thyroidectomy. A low parathyroid hormone level on the day of surgery predicts hypocalcaemia and allows early treatment and safe early discharge in centres that use it.
- Where calcium and parathyroid hormone measurement is limited, monitor clinically for symptoms twice daily and check calcium at least once at about 24 hours and before discharge.

**Treatment:**

- **Mild symptoms:** oral calcium (for example 1–3 g elemental calcium daily in divided doses as calcium carbonate), with an active vitamin D analogue such as alfacalcidol or calcitriol (for example calcitriol 0.25–0.5 microgram twice daily) if hypocalcaemia is significant or parathyroid hormone is low.
- **Severe or symptomatic hypocalcaemia (tetany, laryngospasm, seizures, arrhythmia):** 10–20 mL of 10% calcium gluconate in 50–100 mL of 5% dextrose intravenously over about 10 minutes with cardiac monitoring, followed by a calcium gluconate infusion titrated to serum calcium, while oral calcium and active vitamin D are started. Check and correct magnesium, because hypomagnesaemia prevents correction of calcium. Avoid extravasation, which causes tissue necrosis.
- Wean supplements gradually over weeks while monitoring calcium; most patients recover.`,
        },
        {
          title: `Late complications and scars`,
          content: `- **Hypothyroidism:** expected after total thyroidectomy; levothyroxine is started on the first or second postoperative day (unless radioiodine is planned and the oncologist prefers withdrawal). After lobectomy, a proportion of patients, especially those with thyroiditis, become hypothyroid; check TSH at about 6–8 weeks.
- **Recurrent hyperthyroidism:** after subtotal thyroidectomy for Graves disease; treated with radioiodine if possible, because reoperation is hazardous.
- **Recurrent goitre:** after subtotal thyroidectomy for multinodular goitre; reoperation carries a higher risk to the nerves and parathyroids.
- **Hypertrophic scar and keloid:** a serious concern in people of African descent and a cause of real distress after an otherwise successful operation. Place the incision in a skin crease, keep it no longer than necessary, close without tension and with fine sutures, and counsel the patient preoperatively. Early silicone gel and, for established keloid, intralesional triamcinolone are used; refer recurrent or large keloids to a plastic surgeon.`,
        },
      ],
    },
    {
      title: `Special groups and resource-limited practice`,
      content: `Age, pregnancy and the realities of health care in Nigeria change both the probability of disease and the safest plan.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `- Goitre may enlarge physiologically in pregnancy, particularly with marginal iodine intake. TSH reference ranges are lower in the first trimester because human chorionic gonadotrophin stimulates the TSH receptor; gestational transient thyrotoxicosis, often associated with hyperemesis, must be distinguished from Graves disease.
- **Hyperthyroidism:** propylthiouracil is preferred in the first trimester because carbimazole and methimazole are associated with a specific embryopathy (aplasia cutis, choanal and oesophageal atresia); some guidelines advise switching to carbimazole or methimazole after the first trimester because of propylthiouracil hepatotoxicity, while the 2017 ATA pregnancy guideline states that the benefit of switching is uncertain and leaves it to clinical judgement. Use the lowest dose that keeps free T4 at or just above the upper limit of normal. Measure TRAb, because high levels predict fetal and neonatal thyrotoxicosis. Radioiodine is absolutely contraindicated.
- **Surgery in pregnancy**, if necessary (failure or intolerance of drugs, compressive goitre, aggressive cancer), is safest in the second trimester.
- **Nodules and cancer:** a nodule found in pregnancy is evaluated with TSH, ultrasound and FNAC as in non-pregnant women; radionuclide scanning is contraindicated. Most differentiated cancers diagnosed in pregnancy can be operated on safely after delivery without worsening the outcome, unless there is substantial growth before 24 weeks or advanced disease.
- Levothyroxine requirements rise by about 25–50% in pregnancy in hypothyroid women, including those after thyroidectomy; check TFTs as soon as pregnancy is confirmed.`,
        },
        {
          title: `Children and adolescents`,
          content: `- Thyroid nodules are less common in children, but a higher proportion are malignant than in adults; papillary carcinoma predominates. The 2015 ATA paediatric guideline applies to these patients.
- Paediatric differentiated cancer more often presents with extensive nodal disease and lung metastases, yet survival is excellent. Total thyroidectomy is usually recommended, with neck dissection guided by nodal disease.
- Most thyroid swellings in young children are thyroglossal cysts or ectopic thyroid, not goitres.
- Graves disease in children responds less durably to drugs; surgery or radioiodine (avoided in very young children) are options.
- Children who carry RET mutations need prophylactic thyroidectomy at ages determined by the mutation risk class, as described above; parathyroid preservation in small children requires particular skill.`,
        },
        {
          title: `The elderly`,
          content: `- Thyrotoxicosis in the elderly may be **apathetic**, presenting with weight loss, atrial fibrillation, heart failure or depression rather than the classic hyperkinetic picture. Always check TSH in new atrial fibrillation.
- Toxic multinodular goitre is the usual cause of hyperthyroidism at this age.
- A rapidly enlarging thyroid mass in an older patient raises concern for anaplastic carcinoma or lymphoma, and a biopsy should be obtained without delay.
- Large long-standing goitres with retrosternal extension are common; comorbidity and cardiac status must be optimised, but advanced age alone is not a contraindication to thyroidectomy for compressive disease.
- Avoid excessive TSH suppression, which increases atrial fibrillation and osteoporotic fracture risk.`,
        },
        {
          title: `Thyroid surgery with limited resources`,
          content: `Safe thyroid surgery is possible in district and general hospitals in Nigeria when the essentials are respected. Practical points:

- **Diagnosis:** clinical examination, TSH and ultrasound are the minimum; where FNAC is not available locally, slides or patients can be referred. Do not operate on a toxic patient who has not been made euthyroid.
- **Drug availability:** carbimazole and propranolol are widely available and inexpensive; Lugol iodine can be prepared by hospital pharmacies. Plan supplies of levothyroxine before total thyroidectomy, because a patient who cannot afford lifelong thyroxine may be better served by lobectomy where it is oncologically acceptable.
- **Choice of operation:** perform a lobectomy or total thyroidectomy, never nodule excision; avoid subtotal procedures that guarantee recurrence.
- **Calcium:** where calcium assays are slow, monitor clinically, keep calcium gluconate and oral calcium on the ward, and teach patients the symptoms of hypocalcaemia before discharge.
- **Airway:** clip removers at every bedside, nurses trained in haematoma evacuation, and a clear escalation plan for night-time emergencies.
- **Cancer care:** referral for radioiodine and specialist follow-up may involve long travel and cost; discuss this before choosing between lobectomy and total thyroidectomy, and make sure the histology report reaches the patient's surgeon.
- **Audit:** record nerve palsy, hypocalcaemia and haematoma rates for every surgeon and unit; a unit cannot claim safe thyroid surgery without measuring it.`,
        },
      ],
    },
    {
      title: `Prognosis and long-term follow-up`,
      content: `Benign thyroid disease treated by total thyroidectomy has an excellent outcome provided the patient takes levothyroxine reliably and the complications are avoided. Recurrence is a problem mainly after subtotal operations. Graves ophthalmopathy may continue on its own course after thyroidectomy and needs joint care with ophthalmologists.

Differentiated thyroid cancer, particularly papillary carcinoma, has one of the best prognoses of all cancers: most patients die with, not of, their disease, and recurrence (often in the neck) can usually be treated successfully. Poor prognostic factors include age over 55 years, large primary tumour, gross extrathyroidal extension, distant metastases, incomplete resection, aggressive histological subtypes (tall cell, hobnail, columnar, widely invasive follicular, poorly differentiated) and loss of radioiodine avidity. Medullary carcinoma prognosis depends on stage at diagnosis and postoperative calcitonin; patients with undetectable calcitonin after surgery have an excellent outlook. Anaplastic carcinoma remains one of the most lethal human cancers.

The late presentation common in Nigerian series means that more patients present with advanced, nodal or metastatic disease than in high-income countries, and outcomes reflect this. Improving outcomes depends less on new technology than on earlier presentation, consistent use of ultrasound and FNAC, appropriate first operations, safe surgery and reliable follow-up, including thyroglobulin and ultrasound surveillance, access to radioiodine, and assured supplies of levothyroxine.

**A suggested long-term follow-up plan** for most patients after thyroidectomy:

- review within 2–6 weeks for wound, voice, calcium and histology
- TSH and free T4 at 6–8 weeks after starting or changing levothyroxine
- for cancer, risk-adapted surveillance with ultrasound and thyroglobulin, initially every 6–12 months
- annual review once stable, with lifelong availability of thyroxine assured`,
    },
  ],

  keyPoints: [
    `Thyroid nodules are very common and most are benign; the task of evaluation is to identify the minority that are malignant without operating on everyone.`,
    `TSH is the first test for every thyroid nodule or goitre; a radionuclide scan is indicated mainly when TSH is low, to find a hot nodule that does not need FNAC.`,
    `Ultrasound with a risk system (ACR TI-RADS or ATA patterns) decides which nodules need FNAC and at what size.`,
    `The Bethesda system gives each cytology category a risk of malignancy; Bethesda IV usually means diagnostic lobectomy because cytology cannot show capsular or vascular invasion.`,
    `Never enucleate a thyroid nodule: the minimum operation for a thyroid nodule is lobectomy with isthmusectomy.`,
    `Total thyroidectomy is the preferred operation for Graves disease and bilateral multinodular goitre because subtotal operations recur and reoperation is hazardous.`,
    `Thyrotoxic patients must be made euthyroid before surgery; Lugol iodine for 7–10 days reduces vascularity in Graves disease.`,
    `Papillary carcinoma spreads to lymph nodes and has an excellent prognosis; follicular carcinoma spreads by blood to bone and lung; medullary carcinoma arises from C cells and may be hereditary (RET, MEN 2).`,
    `Exclude phaeochromocytoma before operating on any patient with medullary carcinoma, and offer RET testing to all.`,
    `Age (cut-off 55 years) is part of the AJCC staging of differentiated thyroid cancer; patients under 55 are stage I unless they have distant metastases.`,
    `Haematoma after thyroidectomy is an airway emergency: open the wound at the bedside, then return to theatre.`,
    `Hypocalcaemia after total thyroidectomy is usually temporary and caused by parathyroid devascularisation; severe symptoms need intravenous calcium gluconate and magnesium correction.`,
    `Examine the vocal cords before every thyroidectomy and whenever the voice changes afterwards.`,
  ],

  examTips: [
    `In a thyroid long case, state the swelling's functional status and morphology first ("a euthyroid patient with a nontoxic multinodular goitre and retrosternal extension") and then list pressure symptoms and malignancy features.`,
    `Always demonstrate movement with swallowing, palpate from behind, try to get below the lower border, examine the lymph nodes and check for Pemberton sign; examiners notice when candidates forget the lymph nodes.`,
    `When asked how you would investigate a nodule, follow the sequence TSH, ultrasound, FNAC with Bethesda reporting, then indicate when scanning, CT and laryngoscopy are added; do not start with a radionuclide scan or thyroglobulin.`,
    `Know the AJCC age cut-off of 55 years and the ATA lobectomy threshold of 4 cm; both are commonly examined in Part I and Part II.`,
    `Be able to describe the RLN course on both sides, the non-recurrent nerve with an aberrant subclavian artery, and the relationship of the superior and inferior parathyroids to the nerve.`,
    `For complications, give a structured answer: immediate, early and late, then focus on haematoma, nerve palsy and hypocalcaemia with exact management steps and drug doses.`,
    `In MEN 2 questions, remember that phaeochromocytoma is treated before thyroidectomy and that RET codon determines the timing of prophylactic surgery.`,
  ],

  clinicalPearls: [
    `A previously stable goitre that becomes painful and enlarges overnight has usually bled into a nodule; a goitre that enlarges painlessly over weeks in an older patient is anaplastic carcinoma or lymphoma until proved otherwise.`,
    `Hoarseness with a thyroid mass is malignancy until proved otherwise, but always confirm with laryngoscopy: many cord palsies are silent and some voice changes are not palsies.`,
    `A cervical lymph node with cystic change on ultrasound in a young adult is a classic presentation of metastatic papillary carcinoma, even when the thyroid primary is tiny.`,
    `If you cannot find the recurrent laryngeal nerve on the right side in its usual position, think of a non-recurrent nerve arising directly from the vagus, especially if preoperative imaging showed an aberrant subclavian artery.`,
    `Look at the specimen before it goes to the laboratory: a tan, bean-shaped nodule on the capsule may be a parathyroid that can still be autotransplanted.`,
    `Perioral tingling on the first postoperative night after total thyroidectomy is an early warning; treat it promptly rather than waiting for tetany.`,
    `A patient with stridor after thyroidectomy who still has a reasonable voice may have bilateral cord palsy: the cords lie near the midline, so the voice is preserved while the airway is not.`,
    `Iodinated contrast given for a CT neck delays radioiodine treatment by several weeks; use it when it will genuinely change the operation (invasion, bulky nodes), but do not order it by reflex in a patient with suspected differentiated cancer.`,
  ],

  commonMistakes: [
    `Excising only the nodule ("nodulectomy" or enucleation) instead of a lobectomy, which leaves cancer behind and forces a hazardous reoperation.`,
    `Using a radionuclide scan or serum thyroglobulin as the first test for a euthyroid nodule; neither distinguishes benign from malignant in that setting.`,
    `Operating on a patient with Graves disease before they are euthyroid, or giving Lugol iodine to a patient with toxic nodular goitre who has not been blocked with a thionamide.`,
    `Performing subtotal thyroidectomy for Graves disease or bilateral multinodular goitre, which leads to recurrence and a much riskier second operation.`,
    `Mass ligation of the superior pole, which injures the external branch of the superior laryngeal nerve, or ligation of the inferior thyroid artery trunk laterally, which devascularises the parathyroids.`,
    `Failing to examine the vocal cords before surgery, so that a pre-existing palsy is attributed to the operation or a contralateral operation is undertaken without knowing the cord status.`,
    `Taking a postoperative haematoma with stridor to the theatre queue instead of opening the wound at the bedside immediately.`,
    `Forgetting to check magnesium in refractory post-thyroidectomy hypocalcaemia.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the thyroid gland.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the thyroid.`,
    `Haugen BR, Alexander EK, Bible KC, et al. 2015 American Thyroid Association management guidelines for adult patients with thyroid nodules and differentiated thyroid cancer. Thyroid. 2016;26(1):1–133.`,
    `Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26(10):1343–1421.`,
    `Tessler FN, Middleton WD, Grant EG, et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of the ACR TI-RADS Committee. J Am Coll Radiol. 2017;14(5):587–595.`,
    `Cibas ES, Ali SZ. The 2017 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2017;27(11):1341–1346.`,
    `Ali SZ, Baloch ZW, Cochand-Priollet B, Schmitt FC, Vielh P, VanderLaan PA. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2023;33(9):1039–1044.`,
    `Wells SA Jr, Asa SL, Dralle H, et al. Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma. Thyroid. 2015;25(6):567–610.`,
    `Francis GL, Waguespack SG, Bauer AJ, et al. Management guidelines for children with thyroid nodules and differentiated thyroid cancer: the American Thyroid Association guidelines task force on pediatric thyroid cancer. Thyroid. 2015;25(7):716–759.`,
    `Alexander EK, Pearce EN, Brent GA, et al. 2017 Guidelines of the American Thyroid Association for the diagnosis and management of thyroid disease during pregnancy and the postpartum. Thyroid. 2017;27(3):315–389.`,
    `Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `World Health Organization, UNICEF, ICCIDD. Assessment of iodine deficiency disorders and monitoring their elimination: a guide for programme managers. 3rd ed. Geneva: WHO; 2007.`,
    `Bible KC, Kebebew E, Brierley J, et al. 2021 American Thyroid Association guidelines for management of patients with anaplastic thyroid cancer. Thyroid. 2021;31(3):337–386.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman has a 2.5 cm nodule in the right thyroid lobe found on examination. She has no symptoms. What is the most appropriate first investigation?`,
      options: [
        `Technetium-99m thyroid scan`,
        `Serum TSH`,
        `Fine needle aspiration cytology without imaging`,
        `Serum thyroglobulin`,
        `CT scan of the neck`,
      ],
      correctAnswer: 1,
      explanation: `TSH is the first test because it determines the pathway. A low TSH leads to a radionuclide scan, and a hot nodule is almost never malignant and needs no FNAC; a normal or high TSH leads to ultrasound and FNAC by risk criteria. Scanning every nodule first is wasteful because most cold nodules are benign. Blind FNAC without ultrasound gives more non-diagnostic samples. Thyroglobulin cannot distinguish benign from malignant nodules, and CT is reserved for retrosternal or invasive disease.`,
    },
    {
      id: 'q2',
      question: `A 41-year-old woman with normal TSH has a 1.3 cm solid, markedly hypoechoic nodule that is taller than wide on transverse ultrasound and contains punctate echogenic foci. What is the best next step?`,
      options: [
        `Repeat ultrasound in 12 months`,
        `Levothyroxine suppression therapy and review`,
        `Radionuclide scan`,
        `Ultrasound-guided fine needle aspiration cytology`,
        `Total thyroidectomy without cytology`,
      ],
      correctAnswer: 3,
      explanation: `Solid composition, marked hypoechogenicity, taller-than-wide shape and microcalcifications place this nodule in the highest risk group (ACR TR5 or ATA high suspicion), where FNAC is recommended at 1 cm or more. Observation would delay diagnosis of a probable papillary carcinoma. Levothyroxine suppression is not recommended and does not treat cancer. A scan is not indicated with normal TSH. Total thyroidectomy without cytology may be excessive; cytology guides the extent of surgery and lymph node management.`,
    },
    {
      id: 'q3',
      question: `Ultrasound-guided FNAC of a 3 cm solitary right thyroid nodule in a euthyroid 45-year-old man is reported as Bethesda category IV (follicular neoplasm). Ultrasound shows no abnormal nodes. What is the most appropriate management?`,
      options: [
        `Diagnostic right lobectomy with isthmusectomy`,
        `Repeat FNAC in 3 months`,
        `Enucleation of the nodule`,
        `Radioiodine ablation`,
        `Reassurance and discharge`,
      ],
      correctAnswer: 0,
      explanation: `Cytology cannot distinguish follicular adenoma from carcinoma, which is defined by capsular or vascular invasion seen only on histology of the whole lesion. Diagnostic lobectomy is therefore the standard (molecular testing is an alternative where available). Repeat FNAC will give the same indeterminate result. Enucleation risks leaving tumour and requires dangerous reoperation. Radioiodine has no role before a cancer diagnosis and thyroidectomy. Discharge ignores a malignancy risk of roughly a quarter to a third.`,
    },
    {
      id: 'q4',
      question: `During a right thyroid lobectomy, the surgeon cannot find the recurrent laryngeal nerve in the tracheo-oesophageal groove. Preoperative CT had reported a retro-oesophageal right subclavian artery. What is the most likely explanation?`,
      options: [
        `The nerve has been divided earlier in the dissection`,
        `The nerve lies anterior to the inferior thyroid artery`,
        `A non-recurrent laryngeal nerve arises directly from the vagus in the neck`,
        `The nerve runs within the ligament of Berry`,
        `The nerve passes lateral to the common carotid artery`,
      ],
      correctAnswer: 2,
      explanation: `An aberrant retro-oesophageal right subclavian artery removes the vessel around which the right nerve normally recurs, so the nerve arises from the vagus at the level of the larynx and runs transversely to it, a non-recurrent nerve. It can be mistaken for a vessel and divided. The nerve can lie anterior to the inferior thyroid artery or within Berry's ligament, but these variants do not explain its absence from the groove or the CT finding. Assuming prior division is premature.`,
    },
    {
      id: 'q5',
      question: `A 29-year-old secondary-school music teacher notices she can no longer reach high notes after total thyroidectomy. Her speaking voice is near normal and laryngoscopy shows both cords moving normally. Which structure has most likely been injured?`,
      options: [
        `Left recurrent laryngeal nerve`,
        `Internal branch of the superior laryngeal nerve`,
        `Ansa cervicalis`,
        `Hypoglossal nerve`,
        `External branch of the superior laryngeal nerve`,
      ],
      correctAnswer: 4,
      explanation: `The external branch of the superior laryngeal nerve supplies cricothyroid, which tenses the vocal folds; injury causes loss of pitch and voice projection with normally mobile cords. It is injured by mass ligation of the superior pole vessels. Recurrent nerve injury causes cord immobility and hoarseness. The internal branch is sensory to the supraglottis, so injury causes aspiration rather than pitch loss. Ansa cervicalis injury weakens strap muscles without voice change, and hypoglossal injury affects the tongue.`,
    },
    {
      id: 'q6',
      question: `Four hours after total thyroidectomy, a 52-year-old woman becomes restless with a tense swelling under the wound, rising respiratory rate and early stridor. What is the most appropriate immediate action?`,
      options: [
        `Open the skin and strap muscle sutures at the bedside to evacuate the haematoma`,
        `Give intravenous dexamethasone and observe for 1 hour`,
        `Arrange urgent CT of the neck`,
        `Give intravenous calcium gluconate`,
        `Book the next available theatre slot`,
      ],
      correctAnswer: 0,
      explanation: `A tense neck swelling with stridor after thyroidectomy is a haematoma compressing the airway and causing laryngeal oedema. The wound must be opened immediately at the bedside, skin and strap layers, to decompress it, followed by senior help, airway support and return to theatre for haemostasis. Steroids and observation waste time. CT is dangerous delay. Calcium treats hypocalcaemic laryngospasm, which occurs later and lacks a neck swelling. Waiting for theatre risks death from airway obstruction.`,
    },
    {
      id: 'q7',
      question: `On the second day after total thyroidectomy for Graves disease, a 33-year-old woman reports tingling around the mouth and in her fingers and has carpopedal spasm. Corrected calcium is 1.6 mmol/L. Which treatment should be given first?`,
      options: [
        `Oral calcium carbonate alone`,
        `Oral alfacalcidol alone`,
        `Intravenous magnesium alone`,
        `Intravenous 10% calcium gluconate over about 10 minutes with cardiac monitoring`,
        `Intramuscular parathyroid hormone`,
      ],
      correctAnswer: 3,
      explanation: `Symptomatic hypocalcaemia with carpopedal spasm and a calcium this low requires intravenous calcium gluconate, given slowly with ECG monitoring, followed by an infusion and oral calcium plus active vitamin D. Oral calcium alone is too slow for tetany. Alfacalcidol takes days to act. Magnesium should be checked and corrected, because deficiency prevents calcium correction, but it does not replace calcium. Parathyroid hormone analogues are not first-line emergency treatment and are not given intramuscularly in this setting.`,
    },
    {
      id: 'q8',
      question: `A 27-year-old woman with Graves disease, a large diffuse goitre and active moderate ophthalmopathy has relapsed after 18 months of carbimazole. She wants to conceive within the year. What is the most appropriate definitive treatment?`,
      options: [
        `Radioiodine without steroid cover`,
        `Total thyroidectomy after rendering her euthyroid`,
        `Bilateral subtotal thyroidectomy`,
        `Lifelong high-dose propylthiouracil`,
        `Right lobectomy`,
      ],
      correctAnswer: 1,
      explanation: `Total thyroidectomy gives rapid definitive control, does not worsen ophthalmopathy, deals with a large goitre and allows early pregnancy. Radioiodine can worsen active moderate eye disease, particularly without steroids, and pregnancy must be delayed for at least 6 months. Subtotal thyroidectomy carries a recurrence risk and a hazardous reoperation. Long-term propylthiouracil risks hepatotoxicity and relapse is likely. Lobectomy leaves half the Graves gland and will not cure her.`,
    },
    {
      id: 'q9',
      question: `A 36-year-old woman with Graves disease is scheduled for total thyroidectomy. She has taken carbimazole and propranolol for 8 weeks and is clinically and biochemically euthyroid. What additional preoperative measure is recommended?`,
      options: [
        `Stop carbimazole 2 weeks before surgery`,
        `Begin levothyroxine 2 weeks before surgery`,
        `Give radioiodine 1 week before surgery`,
        `Stop propranolol 48 hours before surgery`,
        `Give Lugol iodine for about 10 days before surgery`,
      ],
      correctAnswer: 4,
      explanation: `In Graves disease, a short course of Lugol iodine or potassium iodide before surgery reduces gland vascularity and blood loss, through the Wolff–Chaikoff effect. Stopping carbimazole early risks relapse of toxicity before surgery. Levothyroxine is started after total thyroidectomy, not before. Radioiodine just before surgery is illogical and hazardous. Propranolol should be continued through the morning of surgery and for several days after, because stopping it early exposes her to tachycardia and storm.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old man with long-standing nodular goitre has a CT scan with iodinated contrast for chest pain. Three weeks later he develops weight loss, palpitations and atrial fibrillation; TSH is suppressed. What is the most likely mechanism?`,
      options: [
        `Wolff–Chaikoff effect`,
        `Subacute thyroiditis`,
        `Jod–Basedow phenomenon`,
        `Development of Graves disease`,
        `Anaplastic transformation`,
      ],
      correctAnswer: 2,
      explanation: `Autonomous nodules in a long-standing multinodular goitre can produce excess hormone when supplied with an iodine load, such as contrast or amiodarone; this is the Jod–Basedow phenomenon. The Wolff–Chaikoff effect is the opposite, a transient suppression of hormone synthesis by excess iodide. Subacute thyroiditis is painful and follows viral illness. New Graves disease is possible but less likely in this setting. Anaplastic transformation presents as a rapidly enlarging hard mass, not thyrotoxicosis.`,
    },
    {
      id: 'q11',
      question: `A 47-year-old woman has a 6 cm right thyroid nodule. FNAC shows papillary carcinoma, and ultrasound-guided FNAC of an enlarged level III node is also positive. Chest radiograph is normal. What is the most appropriate surgical treatment?`,
      options: [
        `Total thyroidectomy with central and right lateral neck dissection`,
        `Right lobectomy alone`,
        `Total thyroidectomy alone`,
        `Right lobectomy with excision of the palpable node`,
        `Radioiodine without surgery`,
      ],
      correctAnswer: 0,
      explanation: `A tumour over 4 cm with biopsy-proven lateral nodal metastases needs total thyroidectomy, therapeutic central neck dissection and a compartmental lateral neck dissection (levels IIa–IV and Vb), followed by consideration of radioiodine. Lobectomy alone is inadequate for a tumour over 4 cm with nodal disease. Total thyroidectomy alone leaves known nodal disease. Picking out the single palpable node leads to recurrence. Radioiodine cannot treat bulky disease and needs prior total thyroidectomy.`,
    },
    {
      id: 'q12',
      question: `A 42-year-old woman has a 1.5 cm unifocal papillary carcinoma confined to the left lobe with no suspicious nodes on ultrasound and no history of radiation. Which statement about her management is most accurate according to the 2015 ATA guideline?`,
      options: [
        `Total thyroidectomy and prophylactic bilateral neck dissection are mandatory`,
        `Total thyroidectomy is required because all papillary cancers are multifocal`,
        `External beam radiotherapy is the treatment of choice`,
        `Lobectomy alone is an acceptable initial operation`,
        `Observation without surgery is the standard of care`,
      ],
      correctAnswer: 3,
      explanation: `For differentiated cancers 1–4 cm without extrathyroidal extension or clinical nodal disease, the 2015 ATA guideline accepts either lobectomy or total thyroidectomy; lobectomy reduces the risks of hypoparathyroidism and bilateral nerve injury. Prophylactic lateral neck dissection is not indicated in node-negative disease. Multifocality is common but often clinically insignificant. External beam radiotherapy is not primary treatment. Active surveillance applies to very low-risk microcarcinomas under 1 cm in selected centres, not to this tumour.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old man has a 3 cm left thyroid mass, a hard left level IV node and serum calcitonin markedly raised. His brother had a neck operation for a "thyroid tumour" and died suddenly during an operation for hypertension. Before thyroidectomy, which investigation is most essential?`,
      options: [
        `Serum thyroglobulin`,
        `Plasma or urinary metanephrines`,
        `Radioiodine whole-body scan`,
        `Thyroid peroxidase antibodies`,
        `Technetium thyroid scan`,
      ],
      correctAnswer: 1,
      explanation: `Raised calcitonin indicates medullary carcinoma, and the family history suggests MEN 2. Phaeochromocytoma must be excluded with metanephrines before thyroidectomy, because an undetected tumour can cause fatal hypertensive crisis under anaesthesia; if present it is removed first after alpha-blockade. Thyroglobulin is a marker for differentiated, not medullary, cancer. Medullary carcinoma does not take up iodine, so a radioiodine scan is useless. Antibodies and technetium scanning do not alter management.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old girl is found on family screening to carry a RET codon 634 mutation. Her father has medullary thyroid carcinoma. Her neck examination and ultrasound are normal. What is the most appropriate management?`,
      options: [
        `Annual calcitonin and operate only when a nodule appears`,
        `Radioiodine ablation of the thyroid`,
        `Lobectomy at age 18 years`,
        `No action unless calcitonin exceeds the adult reference range`,
        `Prophylactic total thyroidectomy at or before about 5 years of age`,
      ],
      correctAnswer: 4,
      explanation: `RET codon 634 mutations are classed as high risk by the 2015 ATA medullary guideline, and prophylactic total thyroidectomy is recommended at or before 5 years of age, ideally before nodal metastasis develops. Waiting for a nodule means waiting for established cancer. Medullary cancer is a C-cell tumour that does not take up iodine. Lobectomy leaves C cells in the other lobe. Paediatric calcitonin levels must be interpreted against age-specific ranges and do not justify delay for this high-risk mutation.`,
    },
    {
      id: 'q15',
      question: `A 74-year-old woman with a goitre for 30 years notices rapid painless enlargement over 5 weeks, with hoarseness and dysphagia. The mass is hard and fixed. What is the most likely diagnosis?`,
      options: [
        `Haemorrhage into a colloid nodule`,
        `Subacute thyroiditis`,
        `Anaplastic thyroid carcinoma`,
        `Follicular adenoma`,
        `Graves disease`,
      ],
      correctAnswer: 2,
      explanation: `Rapid painless enlargement over weeks of a long-standing goitre in an elderly patient, with a hard fixed mass, hoarseness and dysphagia, is classic for anaplastic carcinoma, which often arises by dedifferentiation within pre-existing goitre. Lymphoma is the main differential, so core biopsy is needed. Haemorrhage into a nodule is sudden and painful. Subacute thyroiditis is tender and follows a viral illness. Follicular adenoma grows slowly and does not invade. Graves disease does not cause a hard fixed mass.`,
    },
    {
      id: 'q16',
      question: `A 58-year-old woman with Hashimoto thyroiditis develops rapidly progressive enlargement of the gland over 2 months. FNAC shows atypical lymphoid cells. What is the best next step?`,
      options: [
        `Total thyroidectomy and bilateral neck dissection`,
        `Radioiodine ablation`,
        `Start levothyroxine and review in 6 months`,
        `Core needle or open biopsy for histology and immunohistochemistry`,
        `Repeat FNAC in 6 months`,
      ],
      correctAnswer: 3,
      explanation: `Rapid enlargement of a Hashimoto gland in an older woman with atypical lymphoid cells suggests primary thyroid lymphoma. Architecture and immunohistochemistry are needed for subtyping, so core or open biopsy is the next step. Treatment is chemotherapy with or without radiotherapy, so major surgery is unnecessary and adds morbidity. Radioiodine has no role. Levothyroxine and delayed review would allow a potentially curable lymphoma to progress, as would repeating FNAC months later.`,
    },
    {
      id: 'q17',
      question: `A 54-year-old woman with a large multinodular goitre reports choking when lying flat. When she raises both arms above her head, her face becomes plethoric and the neck veins distend. What does this finding most strongly indicate?`,
      options: [
        `Retrosternal extension obstructing the thoracic inlet`,
        `Bilateral recurrent laryngeal nerve palsy`,
        `Graves ophthalmopathy`,
        `Malignant invasion of the carotid sheath`,
        `Tracheomalacia`,
      ],
      correctAnswer: 0,
      explanation: `This is Pemberton sign: raising the arms narrows the thoracic inlet, and a retrosternal goitre then compresses the great veins, causing facial plethora and venous distension. It indicates retrosternal extension and is a reason for CT and surgery. Bilateral cord palsy causes stridor but not venous congestion. Ophthalmopathy is unrelated. Carotid invasion causes an absent carotid pulsation rather than a positive Pemberton sign. Tracheomalacia is a diagnosis made at operation or extubation, not by this manoeuvre.`,
    },
    {
      id: 'q18',
      question: `A 31-year-old woman, 9 weeks pregnant, is newly diagnosed with Graves disease with significantly raised free T4. Which treatment is most appropriate now?`,
      options: [
        `Radioiodine`,
        `Carbimazole 40 mg daily`,
        `Immediate total thyroidectomy`,
        `Lugol iodine alone until delivery`,
        `Propylthiouracil at the lowest effective dose`,
      ],
      correctAnswer: 4,
      explanation: `Propylthiouracil is preferred in the first trimester because carbimazole and methimazole are associated with an embryopathy including aplasia cutis and choanal or oesophageal atresia. The dose should keep free T4 at or just above the upper limit of normal. Radioiodine is absolutely contraindicated in pregnancy. Surgery, if needed, is safest in the second trimester and is not first-line. Long-term iodine alone is ineffective, as the gland escapes the Wolff–Chaikoff effect, and may cause fetal goitre.`,
    },
    {
      id: 'q19',
      question: `After total thyroidectomy for a large goitre, a 45-year-old woman develops stridor on extubation. Her voice is weak but present. Laryngoscopy shows both vocal cords lying close to the midline and not abducting. What is the most appropriate immediate management?`,
      options: [
        `Reassure her and discharge with speech therapy`,
        `Reintubate, give steroids and plan tracheostomy if the cords do not recover`,
        `Immediate injection laryngoplasty of both cords`,
        `Intravenous calcium gluconate`,
        `Re-explore the neck to evacuate haematoma`,
      ],
      correctAnswer: 1,
      explanation: `Bilateral recurrent laryngeal nerve palsy leaves both cords near the midline: the voice may be preserved but the glottic airway is narrow, causing stridor. The airway must be secured by reintubation, steroids reduce oedema, and a tracheostomy is needed if function does not return. Discharge is dangerous. Injection laryngoplasty medialises cords and would worsen the airway. Calcium treats hypocalcaemic laryngospasm, which does not produce fixed midline cords on laryngoscopy. There is no neck swelling to suggest haematoma.`,
    },
    {
      id: 'q20',
      question: `A 25-year-old man has a 1.8 cm nodule. FNAC shows papillary carcinoma. He asks about his stage. Ultrasound shows a 1.5 cm involved level VI node, and CT shows multiple small lung nodules consistent with metastases. What is his AJCC eighth edition stage?`,
      options: [
        `Stage I`,
        `Stage III`,
        `Stage II`,
        `Stage IVA`,
        `Stage IVB`,
      ],
      correctAnswer: 2,
      explanation: `In differentiated thyroid cancer, patients under 55 years have only two stages: stage I for any T and any N without distant metastasis, and stage II with distant metastasis. With lung metastases he is stage II, despite nodal disease. Stage I would apply without metastases. Stages III, IVA and IVB are used only for patients aged 55 years or older, so they cannot apply. This age effect reflects the excellent survival of young patients, even with metastatic papillary carcinoma.`,
    },
    {
      id: 'q21',
      question: `A 39-year-old woman underwent right lobectomy for a Bethesda III nodule. Histology shows a 4.8 cm widely invasive follicular carcinoma with extensive vascular invasion. What is the most appropriate next step?`,
      options: [
        `Completion thyroidectomy followed by consideration of radioiodine`,
        `No further treatment, as the tumour was removed`,
        `External beam radiotherapy to the neck`,
        `Repeat FNAC of the left lobe`,
        `Levothyroxine suppression alone`,
      ],
      correctAnswer: 0,
      explanation: `A widely invasive follicular carcinoma over 4 cm with extensive vascular invasion is high risk for recurrence and distant spread. Completion thyroidectomy allows radioiodine treatment and thyroglobulin surveillance. Leaving the other lobe prevents effective radioiodine and monitoring. External beam radiotherapy is reserved for unresectable or non-iodine-avid local disease. FNAC of a normal lobe adds nothing. TSH suppression is an adjunct, not a substitute for completion surgery and radioiodine in high-risk disease.`,
    },
    {
      id: 'q22',
      question: `A 48-year-old woman has a nontoxic multinodular goitre with nodules in both lobes, dysphagia and tracheal narrowing on CT. Cytology of the dominant nodule is benign. Which operation is preferred?`,
      options: [
        `Bilateral subtotal thyroidectomy`,
        `Enucleation of the dominant nodule`,
        `Isthmusectomy`,
        `Total thyroidectomy`,
        `Lobectomy of the larger side`,
      ],
      correctAnswer: 3,
      explanation: `Total thyroidectomy is preferred for symptomatic bilateral multinodular goitre because it removes all nodular tissue, relieves compression and prevents recurrence. Subtotal thyroidectomy leaves nodular remnants that may recur after years, and reoperation has much higher nerve and parathyroid risk. Enucleation is never appropriate. Isthmusectomy does not relieve compression from the lobes. Lobectomy of one side leaves the other nodular lobe, likely to enlarge and need a second operation.`,
    },
    {
      id: 'q23',
      question: `During total thyroidectomy, which surgical technique best protects the blood supply of the parathyroid glands?`,
      options: [
        `Ligation of the inferior thyroid artery trunk lateral to the carotid sheath`,
        `Ligation of tertiary branches of the inferior thyroid artery on the thyroid capsule`,
        `Mass ligation of the superior pole`,
        `Routine removal of all visible fat from the tracheo-oesophageal groove`,
        `Ligation of the middle thyroid vein before mobilisation`,
      ],
      correctAnswer: 1,
      explanation: `The parathyroids are usually supplied by end branches of the inferior thyroid artery. Capsular dissection, dividing tertiary branches close to the gland, preserves their blood supply. Ligating the main trunk laterally devascularises both glands on that side. Mass ligation of the superior pole endangers the external laryngeal nerve and the superior parathyroid's vessels. Clearing all fat from the groove removes or devascularises parathyroids. Ligating the middle thyroid vein is a routine step but does not influence parathyroid perfusion.`,
    },
    {
      id: 'q24',
      question: `A 30-year-old man with Graves disease, treated with carbimazole for 6 weeks, develops a sore throat and fever of 39 °C. What is the most appropriate action?`,
      options: [
        `Continue carbimazole and give oral antibiotics`,
        `Double the dose of carbimazole`,
        `Change to propylthiouracil immediately`,
        `Start Lugol iodine`,
        `Stop carbimazole and check an urgent full blood count`,
      ],
      correctAnswer: 4,
      explanation: `Sore throat and fever on a thionamide suggest agranulocytosis until proved otherwise. The drug must be stopped and an urgent full blood count obtained; if neutropenic, he needs isolation and broad-spectrum intravenous antibiotics. Continuing carbimazole could be fatal. Increasing the dose worsens the risk. Switching to propylthiouracil is contraindicated after thionamide agranulocytosis because of cross-reactivity. Lugol iodine is used before surgery or in storm, not as treatment of this complication.`,
    },
    {
      id: 'q25',
      question: `A 23-year-old woman has a painless 2 cm cystic swelling in the right lateral neck. FNAC yields brown fluid, and the cyst recurs after aspiration. The thyroid feels normal. Which investigation is most likely to establish the diagnosis?`,
      options: [
        `Serum TSH`,
        `Barium swallow`,
        `Ultrasound of the thyroid with thyroglobulin measurement in the node aspirate`,
        `Chest radiograph`,
        `Serum calcium`,
      ],
      correctAnswer: 2,
      explanation: `A recurrent cystic lateral neck node in a young adult is a classic presentation of metastatic papillary carcinoma, which often has a tiny thyroid primary. Ultrasound of the thyroid and nodes, with thyroglobulin measured in the aspirate washout, confirms thyroid origin. TSH is usually normal and does not distinguish cancer. Barium swallow investigates a pharyngeal pouch, which is left-sided and causes regurgitation. Chest radiograph and calcium are not diagnostic for this lesion.`,
    },
  ],
};

export default article;
