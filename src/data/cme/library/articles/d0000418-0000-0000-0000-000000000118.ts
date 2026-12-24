import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Management of Breast Cancer: Current Evidence and Practice`,

  overview: `Breast cancer is the commonest cancer in women worldwide and the commonest cancer in Nigerian women. Every surgical unit in a Nigerian teaching hospital sees it weekly, and most of the patients we see in Enugu arrive with a large, often ulcerated, mass and palpable axillary nodes, months or years after they first felt the lump. The surgeon is usually the first specialist the patient meets, and the decisions made at that first visit (how the diagnosis is confirmed, whether the receptor status is known, whether the disease is operable, whether chemotherapy should come first, and which operation is chosen) shape everything that follows.

The surgical management of breast cancer has changed more in the last fifty years than that of almost any other solid tumour. The Halsted radical mastectomy, which removed the breast, both pectoral muscles and the whole axilla on the theory that breast cancer spreads in an orderly way from the breast to the nodes and then to the body, gave way to the modified radical mastectomy and then to breast conservation when randomised trials showed that a smaller operation plus radiotherapy gave the same survival. The routine axillary dissection gave way to sentinel lymph node biopsy, and more recently trials have shown that many women with a positive sentinel node do not need further axillary surgery at all. Systemic therapy is increasingly given before surgery, which turns the operation into a test of how the tumour has responded. Oncoplastic and reconstructive techniques now allow the surgeon to remove the cancer and leave a breast that looks natural.

The modern view is that breast cancer is frequently a systemic disease at diagnosis, that its behaviour is driven by its biology (hormone receptor and HER2 status, grade and proliferation) as much as by its size, and that local treatment controls the breast and axilla while systemic treatment determines survival for most women. Good local control still matters: the Early Breast Cancer Trialists' Collaborative Group (EBCTCG) meta-analyses showed that for every four local recurrences avoided, roughly one breast cancer death is avoided at 15 years. The surgeon's job is therefore to achieve durable local control with the least morbidity and the best cosmetic result, as one member of a multidisciplinary team.

This lecture covers the epidemiology and risk factors of breast cancer, the surgical anatomy of the breast and axilla, the pathology and molecular subtypes, clinical assessment and the triple assessment, staging, the principles of treatment planning, breast-conserving surgery, mastectomy, management of the axilla, neoadjuvant therapy, reconstruction and oncoplastic surgery, locally advanced and metastatic disease, complications, follow-up and prognosis, special groups and practice where resources are limited. It is pitched for the final MBBS examination, with the depth needed for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Describe the epidemiology, risk factors and presentation pattern of breast cancer globally and in Nigeria, and explain why late presentation dominates local practice.`,
    `Describe the surgical anatomy of the breast and axilla, including the levels of axillary nodes and the nerves at risk during axillary surgery.`,
    `Classify breast cancer by histology, grade, molecular subtype and AJCC TNM stage, and explain how each influences treatment.`,
    `Plan the triple assessment of a breast lump and interpret its results, including BI-RADS categories and core biopsy reports.`,
    `Select between breast-conserving surgery and mastectomy for a given patient, stating the indications, contraindications and margin standards.`,
    `Apply the evidence from the landmark axillary trials (NSABP B-32, ACOSOG Z0011, AMAROS, Z1071) to manage the clinically negative and clinically positive axilla, before and after neoadjuvant therapy.`,
    `Explain the indications for neoadjuvant systemic therapy and how it changes the operation.`,
    `Outline the options and timing of breast reconstruction and the principles of oncoplastic surgery.`,
    `Recognise and manage the complications of breast and axillary surgery, including seroma, flap necrosis, nerve injury and lymphoedema.`,
    `Adapt management for pregnancy, elderly women, men, high-risk mutation carriers and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Epidemiology and Risk Factors`,
      content: `Breast cancer is the most frequently diagnosed cancer in the world. GLOBOCAN estimates for 2022 recorded about 2.3 million new cases and about 670,000 deaths, making it the leading cause of cancer death in women in most countries. Incidence is highest in high-income countries, but mortality relative to incidence is much higher in low- and middle-income countries, including those of sub-Saharan Africa, because women present late and access to complete treatment is limited.

In Nigeria, breast cancer is the commonest cancer in women in hospital- and population-based registries, and with cervical cancer it accounts for the majority of cancers in Nigerian women. Three features distinguish the West African pattern from the textbook Western pattern, and examiners expect you to know them:

- **Younger age at presentation.** The mean age in most Nigerian series is in the fifth decade, roughly ten years younger than in Europe and North America. Part of this reflects the young population structure rather than a higher age-specific risk, but premenopausal disease is common.
- **Late stage at presentation.** Most Nigerian hospital series report that the majority of patients present with stage III or IV disease. Reasons include lack of awareness, fear of mastectomy, cost, distance, belief in spiritual or traditional remedies and the absence of organised screening.
- **Aggressive biology.** A higher proportion of triple-negative and high-grade tumours has been reported in West African women and in women of West African ancestry than in white women, although receptor testing is incomplete in many local series and fixation delays can produce falsely negative results.

Men account for about 1% of all breast cancers.`,
      subsections: [
        {
          title: `Risk factors`,
          content: `Most women who develop breast cancer have no identifiable risk factor other than being female and getting older. The established risk factors are summarised below.

| Category | Risk factor | Comment |
| --- | --- | --- |
| Demographic | Female sex, increasing age | The two strongest risk factors |
| Genetic | BRCA1, BRCA2, PALB2, TP53, PTEN, CDH1, CHEK2, ATM | BRCA1 and BRCA2 carry a lifetime risk of roughly 60–70% |
| Family history | First-degree relatives affected, especially young or bilateral | Risk rises with number and youth of affected relatives |
| Hormonal (endogenous) | Early menarche, late menopause, nulliparity, first birth after 30 years | Longer unopposed oestrogen exposure |
| Hormonal (exogenous) | Combined hormone replacement therapy, current combined oral contraceptive use | Risk falls after stopping |
| Breast disease | Atypical ductal or lobular hyperplasia, LCIS, previous breast cancer | Atypia raises risk about fourfold |
| Radiation | Mantle radiotherapy for lymphoma in childhood or adolescence | High risk; screen with MRI |
| Lifestyle | Postmenopausal obesity, alcohol, physical inactivity | Modifiable |
| Breast density | Dense breasts on mammography | Also reduces mammographic sensitivity |
| Protective | Breastfeeding, early first full-term pregnancy, physical activity | Prolonged breastfeeding common in Nigeria is protective |

**Hereditary breast cancer** accounts for about 5–10% of cases. BRCA1 tumours are typically triple-negative and high grade; BRCA2 tumours are more often hormone receptor positive, and BRCA2 is the commonest germline cause of male breast cancer. Features that should prompt genetic referral include diagnosis before 40 years, triple-negative cancer at a young age, bilateral disease, male breast cancer, ovarian cancer in the family and several affected relatives on one side.`,
        },
        {
          title: `Screening`,
          content: `Screening mammography in women aged about 50–69 years reduces breast cancer mortality in randomised trials, at the cost of overdiagnosis of some indolent cancers and DCIS. Ultrasound is an adjunct for dense breasts, and annual MRI with mammography is recommended for very high-risk women such as BRCA carriers and those who received chest radiotherapy when young.

Nigeria has no national population mammography programme. The realistic strategy in our setting is **early detection** through breast awareness, clinical breast examination by trained health workers and rapid referral of women with lumps. The aim is to **downstage** disease at presentation, which is the single change most likely to improve survival in our patients.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Breast and Axilla`,
      content: `The adult female breast is a modified apocrine sweat gland lying in the superficial fascia of the anterior chest wall. It extends from the second to the sixth rib vertically and from the lateral border of the sternum to the midaxillary line horizontally. The **axillary tail of Spence** passes through an opening in the deep fascia (the foramen of Langer) into the axilla, which is why tumours of the upper outer quadrant may present as axillary masses. The upper outer quadrant contains the greatest volume of glandular tissue and is the commonest site of cancer.

About two-thirds of the breast lies on the pectoralis major and one-third on serratus anterior and the upper rectus sheath. Between the deep layer of superficial fascia and the pectoral fascia lies the **retromammary space**, a loose areolar plane that allows breast mobility and is the plane in which the breast is lifted off the muscle at mastectomy. Fixation of a tumour to the pectoralis means invasion across this plane.

The gland consists of 15–20 lobes, each drained by a lactiferous duct opening on the nipple. **Suspensory ligaments of Cooper** run from the dermis to the pectoral fascia; when infiltrated and shortened by tumour they produce skin dimpling, and lymphatic obstruction in the dermis with tethering at hair follicles produces **peau d'orange**.`,
      subsections: [
        {
          title: `Blood supply and lymphatic drainage`,
          content: `The breast is supplied by perforating branches of the **internal thoracic (internal mammary) artery**, mainly from the second to fourth intercostal spaces, which supply about 60% of the breast and dominate the medial half; the **lateral thoracic artery** and the pectoral branches of the **thoracoacromial artery**; and lateral branches of the **posterior intercostal arteries**. Veins follow the arteries, and the intercostal veins communicate with the vertebral venous plexus of Batson, explaining spread to the vertebrae, pelvis and skull without lung involvement.

About 75% of lymph from the breast drains to the **axillary nodes**, most of the remainder to the **internal mammary nodes** (especially from medial and central tumours), and a small amount to the posterior intercostal nodes. The subareolar plexus of Sappey collects lymph from the nipple and areola, which is why periareolar injection of tracer identifies the sentinel node for tumours anywhere in the breast.`,
        },
        {
          title: `Levels of the axilla`,
          content: `The axillary nodes are described surgically by their relationship to the **pectoralis minor** muscle.

| Level | Position | Nodes included |
| --- | --- | --- |
| Level I | Lateral to (below) pectoralis minor | Anterior (pectoral), posterior (subscapular), lateral (humeral) groups, external mammary |
| Level II | Behind pectoralis minor | Central nodes, interpectoral (Rotter) nodes between the pectoral muscles |
| Level III | Medial to (above) pectoralis minor | Apical (subclavicular) nodes, draining to the supraclavicular nodes |

Disease usually spreads in sequence from level I to III, and skip metastases to level III without level I or II involvement are uncommon (a few percent). A standard axillary lymph node dissection removes levels I and II, and level III is cleared only if it contains palpable disease. An adequate dissection yields at least 10 nodes.

**Boundaries of the axilla** at dissection: the axillary vein superiorly, the latissimus dorsi laterally, serratus anterior and the chest wall medially, subscapularis posteriorly and the pectoral muscles anteriorly.`,
        },
        {
          title: `Nerves at risk in axillary surgery`,
          content: `| Nerve | Root and course | Supplies | Effect of injury |
| --- | --- | --- | --- |
| Long thoracic nerve (of Bell) | C5–C7; runs vertically on serratus anterior in the medial wall | Serratus anterior | Winging of the scapula, weak forward push |
| Thoracodorsal nerve | C6–C8; runs with the thoracodorsal vessels to latissimus dorsi | Latissimus dorsi | Weak adduction and internal rotation; loss of a reconstruction flap pedicle |
| Intercostobrachial nerve | Lateral cutaneous branch of T2; crosses the axilla transversely | Skin of the axilla and medial upper arm | Numbness or painful paraesthesia of the medial arm |
| Medial pectoral nerve | C8–T1; pierces pectoralis minor | Pectoralis minor and lower pectoralis major | Atrophy of the lower pectoralis major |
| Lateral pectoral nerve | C5–C7; medial to pectoralis minor | Pectoralis major (clavicular and sternal heads) | Atrophy of pectoralis major |

The medial and lateral pectoral nerves are named for the cords of the brachial plexus from which they arise, not for their position; the medial pectoral nerve actually lies lateral to the lateral pectoral nerve. This is a favourite viva question. The intercostobrachial nerve is often sacrificed when nodes surround it, and the patient should be warned of medial arm numbness.`,
        },
      ],
    },
    {
      title: `Pathology, Grade and Molecular Subtypes`,
      content: `Breast cancers arise from the terminal duct lobular unit. They are classified as **in situ** (confined by the basement membrane) or **invasive**, and then by histological type, grade and receptor status. For treatment planning, receptor status and grade matter more than histological type.`,
      subsections: [
        {
          title: `In situ disease`,
          content: `**Ductal carcinoma in situ (DCIS)** is a non-obligate precursor of invasive cancer. It is usually found as microcalcification on screening mammography and is uncommon as a palpable lump in our setting. It is graded low, intermediate and high, with comedo necrosis typical of high grade. Treatment is excision with clear margins (at least 2 mm is the consensus standard when whole-breast radiotherapy follows) or mastectomy for extensive disease, with radiotherapy after breast conservation to reduce local recurrence. Because DCIS does not metastasise, sentinel node biopsy is not routine after breast conservation, but it is performed at mastectomy for DCIS because the sentinel node cannot be found once the breast is removed, and invasive foci are found in a proportion of mastectomy specimens.

**Lobular carcinoma in situ (LCIS)** in its classic form is a marker of increased risk in both breasts rather than a direct precursor. It is managed by surveillance and risk reduction. Pleomorphic LCIS behaves more like DCIS and is excised.`,
        },
        {
          title: `Invasive histological types`,
          content: `| Type | Approximate share | Features |
| --- | --- | --- |
| Invasive carcinoma of no special type (ductal) | 70–80% | Hard, gritty, stellate mass; the default type |
| Invasive lobular carcinoma | 10–15% | Single-file infiltration, loss of E-cadherin; often multifocal or bilateral, underestimated on mammography; spreads to peritoneum, ovaries and gut |
| Tubular and cribriform | Few percent | Well differentiated, excellent prognosis |
| Mucinous (colloid) | Few percent | Elderly women, soft mass, good prognosis |
| Medullary pattern | Uncommon | Well circumscribed, lymphoid infiltrate, often triple-negative and BRCA1-associated |
| Metaplastic | Uncommon | Triple-negative, chemoresistant, poor prognosis |
| Inflammatory carcinoma | 1–5% | A clinical diagnosis (dermal lymphatic tumour emboli) of rapid onset; T4d |

**Phyllodes tumour** and **sarcomas** of the breast are not carcinomas. They do not spread to lymph nodes as a rule and are managed by wide excision without axillary surgery, which is a frequent examination trap.`,
        },
        {
          title: `Histological grade`,
          content: `The **Nottingham (Elston–Ellis) modification of the Bloom–Richardson system** scores three features from 1 to 3: tubule formation, nuclear pleomorphism and mitotic count. The total of 3–5 is grade 1, 6–7 is grade 2 and 8–9 is grade 3 (poorly differentiated). Grade is an independent prognostic factor and is one of the three components of the Nottingham Prognostic Index.`,
        },
        {
          title: `Receptors and molecular subtypes`,
          content: `Every invasive cancer must have **oestrogen receptor (ER), progesterone receptor (PR) and HER2** status determined on the core biopsy, because these decide systemic treatment. ER is positive when at least 1% of tumour nuclei stain (ASCO/CAP); tumours with 1–10% staining are reported as ER-low. HER2 is scored by immunohistochemistry as 0, 1+, 2+ or 3+; 3+ is positive, 0 and 1+ are negative, and 2+ is equivocal and needs in situ hybridisation (ISH) for gene amplification. Ki-67 measures proliferation.

| Surrogate subtype | Receptor profile | Behaviour | Main systemic therapy |
| --- | --- | --- | --- |
| Luminal A-like | ER+, PR high, HER2−, low Ki-67, low grade | Best prognosis, late recurrences | Endocrine therapy; chemotherapy seldom needed |
| Luminal B-like (HER2−) | ER+, PR low or negative, HER2−, high Ki-67 or grade | Intermediate | Endocrine therapy, often with chemotherapy |
| Luminal B-like (HER2+) | ER+, HER2+ | Intermediate | Chemotherapy, anti-HER2 therapy and endocrine therapy |
| HER2-enriched | ER−, PR−, HER2+ | Aggressive but highly responsive to anti-HER2 drugs | Chemotherapy with trastuzumab (with or without pertuzumab) |
| Triple-negative (basal-like) | ER−, PR−, HER2− | Aggressive, early visceral and brain metastases, recurrences peak in the first 3–5 years | Chemotherapy; immunotherapy in selected settings |

Gene-expression assays such as Oncotype DX and MammaPrint refine the decision about chemotherapy in ER-positive, HER2-negative disease (TAILORx and MINDACT trials) but are rarely affordable in Nigeria, where grade, node status and Ki-67 must guide the decision.

**Practical point.** Delayed or inadequate formalin fixation (cold ischaemia beyond about an hour, fixation outside 6–72 hours) causes false-negative ER results. A biopsy that sits in a ward tray before reaching formalin can deny a woman tamoxifen. Put the core into 10% neutral buffered formalin at once.`,
        },
      ],
    },
    {
      title: `Clinical Presentation and Triple Assessment`,
      content: `The commonest presentation is a **painless breast lump**. Others are nipple discharge (especially bloodstained and single-duct), nipple retraction or eczematous change, skin changes, an axillary mass, a screen-detected abnormality, or symptoms of metastasis such as bone pain, pathological fracture, breathlessness from effusion, jaundice or headache. In our clinics, fungating ulcers, satellite nodules and an arm swollen by axillary disease are common first presentations.`,
      subsections: [
        {
          title: `History and examination`,
          content: `The history records duration and growth of the lump, pain, discharge, menstrual and reproductive history (menarche, parity, age at first birth, breastfeeding, menopause), hormonal medication, family history of breast and ovarian cancer, previous breast disease or radiotherapy, comorbidity and performance status, and symptoms of metastases. Ask what treatments have been tried; many patients have had herbal applications, incision by a non-surgeon or partial excision elsewhere, which complicates staging.

Examine both breasts and both axillae and supraclavicular fossae, with the patient sitting (arms by the sides, then raised, then hands pressed on the hips to contract pectoralis major) and lying with the arm behind the head. Record:

- Site (quadrant and clock position, distance from the nipple), size in two dimensions with calipers, shape, consistency and surface.
- **Skin**: dimpling, peau d'orange, erythema, ulceration, satellite nodules.
- **Fixity**: to skin, and to pectoralis major (tested with the muscle contracted) and to the chest wall (fixed even with the muscle relaxed).
- Nipple retraction, deviation, Paget disease.
- Axillary nodes (size, number, mobile or matted, fixed), supraclavicular nodes, arm oedema.
- Liver, spine tenderness, chest signs, neurological signs.

Clinical features suggesting malignancy are a hard, irregular, painless lump in an older woman, skin tethering, nipple retraction and fixed nodes. No single feature is reliable, which is why the triple assessment exists.`,
        },
        {
          title: `The triple assessment`,
          content: `Every discrete breast lump is assessed by **clinical examination, imaging and needle biopsy**. Each is scored on a five-point scale (for example P1–P5 for palpation, M1–M5 or U1–U5 for imaging, B1–B5 for core biopsy), and the diagnosis is accepted only when the three agree. **If any one of the three is suspicious, the lesion is treated as malignant until proven otherwise**; a benign core from a clinically and radiologically malignant lump means the biopsy missed the lesion and must be repeated.

**Imaging.**

- **Mammography** (craniocaudal and mediolateral oblique views) is the first imaging test in women aged about 35–40 years and above. Signs of malignancy are a spiculated mass, architectural distortion, clustered pleomorphic microcalcifications and asymmetric density. Bilateral mammography also looks for multifocal, multicentric and contralateral disease.
- **Ultrasound** is the first test in women under about 35–40 years and in pregnancy, characterises masses as solid or cystic, guides biopsy and assesses the axilla. Malignant features include an irregular, taller-than-wide, hypoechoic mass with angular margins and posterior acoustic shadowing.
- **MRI** is the most sensitive test. It is used for lobular cancer, mammographically occult cancer (axillary nodal metastasis with no breast primary), dense breasts in high-risk women, assessing response to neoadjuvant therapy and screening mutation carriers. It is not routine for every cancer, because it increases mastectomy rates without proven survival benefit.

| BI-RADS category | Meaning | Action |
| --- | --- | --- |
| 0 | Incomplete | Further imaging needed |
| 1 | Negative | Routine screening |
| 2 | Benign | Routine screening |
| 3 | Probably benign (under 2% malignancy) | Short-interval follow-up, or biopsy if clinically suspicious |
| 4 (4A, 4B, 4C) | Suspicious (2–95%) | Biopsy |
| 5 | Highly suggestive of malignancy (95% or more) | Biopsy |
| 6 | Biopsy-proven malignancy | Treatment planning |

**Biopsy.** Image-guided **core needle biopsy** (usually 14-gauge, several cores) is the standard. It distinguishes in situ from invasive cancer, gives the histological type and grade, and provides tissue for ER, PR and HER2. Fine needle aspiration cytology (FNAC) is cheap and fast and remains useful for cysts and suspicious axillary nodes, but it cannot distinguish invasive from in situ disease and gives no reliable receptor status, so it should not be the basis for planning definitive treatment when core biopsy is available. Open (excision or incision) biopsy is a last resort; a poorly placed incision for an excision biopsy can compromise later breast conservation or mastectomy flaps. For a fungating tumour, a punch or wedge biopsy of the viable edge is adequate.

Before neoadjuvant therapy, a **radiopaque marker clip** must be placed in the tumour (and in a biopsy-proven positive axillary node), because a complete response may leave nothing to find at surgery.`,
        },
        {
          title: `Paget disease and nipple discharge`,
          content: `**Paget disease of the nipple** is an eczema-like change that begins on the nipple and spreads to the areola: redness, scaling, crusting, itching, bleeding and eventually ulceration and nipple destruction. Benign eczema usually begins on the areola, is often bilateral, spares the nipple and settles with a topical steroid. Histology shows large Paget cells with pale cytoplasm within the epidermis. An underlying DCIS or invasive carcinoma is present in the great majority of patients, often without a palpable lump, so every case needs bilateral mammography and ultrasound (MRI if these are normal) and a punch or wedge biopsy of the nipple. Never treat a unilateral nipple rash with repeated creams for months.

Treatment follows the underlying disease: central excision of the nipple–areola complex with whole-breast radiotherapy when the disease is localised behind the nipple, or mastectomy when it is extensive or radiotherapy is not accessible. Sentinel node biopsy is added when invasive disease is present and at mastectomy.

**Nipple discharge** is assessed by asking whether it is spontaneous, from one duct or many, one breast or both, and its colour.

| Feature | Usually physiological or benign | Needs investigation |
| --- | --- | --- |
| Number of ducts | Several ducts, often both breasts | Single duct, one breast |
| Onset | Only on expression | Spontaneous, staining clothes |
| Colour | Milky, green, grey or yellow | Bloodstained or clear serous |
| Associated findings | None | Lump, nipple retraction, age over about 50 years |

The commonest cause of a single-duct bloodstained discharge is an **intraductal papilloma**; duct ectasia causes thick multiduct discharge with nipple retraction that is slit-like rather than circumferential; carcinoma accounts for a minority. Investigate with clinical examination, mammography and ultrasound (which may show a dilated duct or intraductal mass) and biopsy of any lesion. Cytology of discharge has low sensitivity. A persistent single-duct discharge is treated by **microdochectomy** (excision of the affected duct), which is both diagnostic and therapeutic; troublesome multiduct discharge in an older woman is treated by total duct excision (Hadfield operation). Bilateral milky discharge (galactorrhoea) is a medical problem: check pregnancy, drugs such as metoclopramide and antipsychotics, thyroid function and serum prolactin.`,
        },
        {
          title: `Differential diagnosis of a breast lump`,
          content: `| Condition | Typical patient | Distinguishing features |
| --- | --- | --- |
| Fibroadenoma | 15–35 years | Smooth, rubbery, highly mobile; well-defined oval on ultrasound |
| Breast cyst | 35–55 years, perimenopausal | Smooth, may be tender; anechoic on ultrasound; resolves on aspiration |
| Fibrocystic change | 20–50 years | Cyclical nodularity and pain, often bilateral |
| Breast abscess | Lactating women | Painful, hot, fluctuant; fever; if not lactating, exclude cancer |
| Fat necrosis | History of trauma | Hard, may tether the skin; mimics cancer, so biopsy |
| Phyllodes tumour | 40–50 years | Rapidly enlarging, large, lobulated; needs wide excision |
| Tuberculous mastitis | Any age in endemic areas | Sinuses, axillary nodes; biopsy shows caseating granulomas |
| Breast carcinoma | Any adult, peak in middle age in Nigeria | Hard, irregular, fixed, skin and nipple changes, nodes |`,
        },
      ],
    },
    {
      title: `Staging and Pre-treatment Workup`,
      content: `Staging uses the **AJCC TNM system, 8th edition**. The 8th edition added prognostic stage groups that incorporate grade, ER, PR and HER2 (and gene scores where available), but the **anatomic stage groups** below remain the basis of teaching and are used where biomarker testing is incomplete.`,
      subsections: [
        {
          title: `TNM classification (clinical)`,
          content: `| Category | Definition |
| --- | --- |
| Tis | DCIS (Paget disease without an underlying tumour is classified by the underlying lesion or as Tis) |
| T1 | 20 mm or less (T1mi up to 1 mm; T1a over 1–5 mm; T1b over 5–10 mm; T1c over 10–20 mm) |
| T2 | Over 20 mm but not more than 50 mm |
| T3 | Over 50 mm |
| T4a | Extension to the chest wall (ribs, intercostal muscles, serratus anterior; not pectoral muscle alone) |
| T4b | Skin ulceration, satellite skin nodules or oedema including peau d'orange (not meeting inflammatory criteria) |
| T4c | Both T4a and T4b |
| T4d | Inflammatory carcinoma |
| cN1 | Movable ipsilateral level I or II axillary nodes |
| cN2a | Ipsilateral level I or II nodes fixed to one another (matted) or to other structures |
| cN2b | Ipsilateral internal mammary nodes without axillary nodes |
| cN3a | Ipsilateral infraclavicular (level III) nodes |
| cN3b | Ipsilateral internal mammary and axillary nodes |
| cN3c | Ipsilateral supraclavicular nodes |
| M1 | Distant metastases (contralateral axillary nodes and contralateral supraclavicular nodes count as M1) |

Note two common errors: skin dimpling or nipple retraction alone does not make a tumour T4b, and invasion of pectoralis major alone is not chest wall invasion.`,
        },
        {
          title: `Anatomic stage groups`,
          content: `| Stage | T and N combinations (M0 unless stated) |
| --- | --- |
| 0 | Tis N0 |
| IA | T1 N0 |
| IB | T0–T1 with nodal micrometastases (N1mi) |
| IIA | T0–T1 N1, or T2 N0 |
| IIB | T2 N1, or T3 N0 |
| IIIA | T0–T2 N2, or T3 N1–N2 |
| IIIB | T4 N0–N2 |
| IIIC | Any T, N3 |
| IV | Any T, any N, M1 |

**Early breast cancer** means stage I–IIA and some IIB disease that is operable at presentation. **Locally advanced breast cancer (LABC)** generally means stage III (T3 N1, any T4, N2 or N3) and is treated with systemic therapy first.`,
        },
        {
          title: `Investigations for staging and fitness`,
          content: `- **Baseline tests**: full blood count, urea and electrolytes, liver function tests including alkaline phosphatase, calcium, blood group, and HIV and hepatitis B screening in our setting. Echocardiography before anthracyclines or trastuzumab.
- **Systemic staging is not needed for asymptomatic stage I–II disease**, because the yield of metastases is very low and false positives cause harm and delay.
- **Systemic staging is indicated** for clinical stage III disease, inflammatory cancer, symptoms or signs of metastasis (bone pain, raised ALP, abnormal liver tests, respiratory symptoms) and before neoadjuvant therapy in node-positive or large tumours. Options are CT of the chest, abdomen and pelvis with an isotope bone scan, or FDG PET-CT where available.
- **Resource-limited alternative**: chest radiograph, abdominal ultrasound of the liver, and plain radiographs of painful bones. These are insensitive, so a normal result does not exclude metastasis.
- Tumour markers (CA 15-3, CEA) have no role in diagnosis or routine staging.

**Fitness assessment** includes performance status (ECOG), comorbidity (hypertension, diabetes and HIV are common), nutritional state and psychosocial readiness. Counselling of the patient and her family, with honest discussion of mastectomy, breast conservation and reconstruction, reduces refusal and abandonment of treatment.`,
        },
      ],
    },
    {
      title: `Principles of Multidisciplinary Treatment Planning`,
      content: `Breast cancer care should be planned by a **multidisciplinary team (MDT)**: breast or general surgeon, plastic surgeon, radiologist, pathologist, clinical and radiation oncologists, breast care nurse, and where possible a psychologist and physiotherapist. Every patient should be discussed before treatment and again after surgery when the final pathology is known. The questions the MDT answers in turn are:

1. Is the diagnosis of invasive cancer confirmed by core biopsy, and are ER, PR and HER2 known?
2. Is there distant metastasis?
3. Is the disease operable at presentation, or locally advanced?
4. Would systemic therapy before surgery help (to downstage, to test response, or because the subtype is HER2-positive or triple-negative)?
5. Is breast conservation possible and does the patient want it, and is radiotherapy available and accessible to her?
6. How will the axilla be managed?
7. Is reconstruction wanted and feasible, immediately or later?
8. Does she need genetic counselling?`,
      subsections: [
        {
          title: `A practical treatment algorithm`,
          content: `1. **Operable early disease (T1–T2, cN0–N1, M0) with favourable biology** (ER-positive, HER2-negative): primary surgery (breast-conserving surgery or mastectomy, with axillary staging), then adjuvant therapy guided by the final pathology.
2. **Operable disease that is HER2-positive or triple-negative, generally T2 or node-positive (and in many guidelines from T1c)**: neoadjuvant chemotherapy (with anti-HER2 therapy if HER2-positive), then surgery, with further adjuvant therapy chosen by whether a pathological complete response was achieved.
3. **Operable disease where the tumour is too large for breast conservation** but the patient wants it: neoadjuvant systemic therapy to downstage.
4. **Locally advanced disease (stage III) and inflammatory cancer**: neoadjuvant systemic therapy, then surgery (usually modified radical mastectomy), then post-mastectomy radiotherapy.
5. **Metastatic disease (stage IV)**: systemic therapy is the main treatment; surgery is for palliation of the local tumour or selected situations.

**Adjuvant therapy in outline.** Radiotherapy follows breast-conserving surgery and selected mastectomies. Chemotherapy is offered for high-risk disease (node-positive, high grade, HER2-positive, triple-negative, large tumours); regimens are usually anthracycline- and taxane-based. HER2-positive disease receives trastuzumab for one year. ER-positive disease receives endocrine therapy for at least 5 years: tamoxifen 20 mg orally once daily in premenopausal women (sometimes with ovarian suppression in high-risk disease), and an aromatase inhibitor (anastrozole 1 mg or letrozole 2.5 mg orally once daily) or tamoxifen in postmenopausal women, with extension to 10 years considered for higher-risk disease. Further adjuvant options in high-risk disease include a year of olaparib for germline BRCA carriers with high-risk HER2-negative cancer (OlympiA), abemaciclib with endocrine therapy for high-risk node-positive ER-positive disease (monarchE), and bisphosphonates (for example zoledronic acid) in postmenopausal women to reduce bone recurrence (EBCTCG meta-analysis); guidelines and access differ. The details belong to oncology, but the surgeon must know them in order to sequence treatment correctly and counsel patients.`,
        },
        {
          title: `Timing and waiting`,
          content: `Delay between diagnosis and treatment worsens outcome, and in our setting patients who wait are often lost. Aim to start the first definitive treatment (surgery or neoadjuvant therapy) within weeks of diagnosis, and to begin adjuvant chemotherapy within about 4–6 weeks of surgery once the wound is healed. A patient who cannot afford all the planned treatment should be helped to plan the most effective sequence she can complete, rather than starting a course she will abandon midway.`,
        },
      ],
    },
    {
      title: `Breast-Conserving Surgery`,
      content: `**Breast-conserving therapy (BCT)** means excision of the tumour with a margin of normal tissue (wide local excision, lumpectomy or, with a wider margin, quadrantectomy), assessment of the axilla, and **whole-breast radiotherapy**. The radiotherapy is not optional: it is part of the treatment.

The evidence comes from randomised trials begun in the 1970s. In **NSABP B-06** (Fisher and colleagues, 20-year results 2002), lumpectomy plus radiotherapy gave the same overall and disease-free survival as total mastectomy, and radiotherapy reduced in-breast recurrence after lumpectomy from about 39% to about 14% at 20 years. The **Milan trial** (Veronesi and colleagues, 2002) found quadrantectomy plus radiotherapy equivalent to radical mastectomy at 20 years. The EBCTCG meta-analysis showed that radiotherapy after breast conservation roughly halves the 10-year risk of any recurrence and reduces breast cancer death. In appropriately selected women, breast conservation is therefore oncologically as safe as mastectomy, with better body image.`,
      subsections: [
        {
          title: `Selection of patients`,
          content: `The deciding factors are whether the tumour can be removed with clear margins and an acceptable cosmetic result, and whether the patient can receive radiotherapy.

| Absolute or strong contraindications | Relative contraindications |
| --- | --- |
| Inflammatory breast cancer | Large tumour relative to breast size (consider oncoplastic surgery or neoadjuvant therapy) |
| Diffuse suspicious or malignant microcalcifications | Multicentric disease in separate quadrants (selected cases now treated by conservation) |
| Persistently positive margins after reasonable re-excision | Previous radiotherapy to the breast or chest wall (partial re-irradiation possible in specialist centres) |
| Radiotherapy needed during pregnancy (surgery can be done and RT deferred until after delivery in the third trimester) | Active connective tissue disease, especially scleroderma or active lupus (poor radiation tolerance) |
| Radiotherapy unavailable or the patient cannot complete it | Known BRCA mutation (high risk of new primaries; conservation is safe but many choose mastectomy) |
| Patient preference for mastectomy | Central tumours (feasible with excision of the nipple–areola complex) |

Young age, a positive family history, node positivity, lobular histology and triple-negative subtype are **not** contraindications in themselves. Tumour size alone is not a contraindication; what matters is the ratio of tumour to breast volume. As a rough guide, removal of more than 10–20% of breast volume with simple wide excision gives a poor cosmetic result, and oncoplastic techniques are then needed.`,
        },
        {
          title: `Operative technique`,
          content: `1. Confirm the side and mark the tumour and planned incision with the patient awake and sitting.
2. Localise impalpable lesions preoperatively, by an ultrasound- or mammogram-guided **hookwire**, a radioactive iodine seed, a magnetic seed or a radar reflector, or by intraoperative ultrasound.
3. Place the incision over the tumour, along Langer lines (curvilinear in the upper half, radial or curvilinear in the lower half), or in a periareolar or inframammary position where the tumour can be reached. Think ahead: the incision should be includable in a mastectomy ellipse if one is later needed.
4. Excise the tumour with a rim of normal tissue down to the pectoral fascia, aiming for a grossly clear margin of about 1 cm without excessive tissue sacrifice. Do not excise skin unless the tumour is close to it.
5. **Orient the specimen** with sutures or clips (a common convention is a short suture superior and a long suture lateral), and ink the margins if the pathology protocol requires it.
6. Perform **specimen radiography** (or specimen ultrasound) for impalpable lesions and microcalcifications to confirm removal; take additional cavity shaves from any margin that looks close.
7. Mark the cavity with **titanium clips** to guide the radiotherapy boost.
8. Achieve meticulous haemostasis. Close the breast tissue to avoid a dent where this can be done without distortion (glandular advancement), and close the skin in layers. Drains are not usually needed in the breast.`,
        },
        {
          title: `Margins and re-excision`,
          content: `The **SSO–ASTRO consensus (2014)** established that for invasive cancer treated with whole-breast radiotherapy, an adequate margin is **no ink on tumour**. Wider margins do not further reduce in-breast recurrence, and re-excision to obtain them adds cost and harms cosmesis without benefit. For **pure DCIS**, the 2016 SSO–ASTRO–ASCO consensus recommends a margin of **2 mm**.

A positive margin (tumour at ink) requires **re-excision** of that margin, or mastectomy if the disease is extensive or repeated re-excision fails. Re-excision rates of 15–25% are reported in many series, which is why careful preoperative imaging, intraoperative specimen radiography and cavity shaves are used.`,
        },
        {
          title: `Radiotherapy after breast conservation`,
          content: `Whole-breast radiotherapy is now commonly given as a **hypofractionated** course (for example 40 Gy in 15 fractions over 3 weeks, supported by the UK START trials, or 26 Gy in 5 fractions in the FAST-Forward trial), often with a **tumour bed boost** for women at higher risk of local recurrence. Shorter courses matter in Nigeria, where travel to one of the few radiotherapy centres and accommodation costs are a major barrier.

In women aged about 65–70 years and over with small, node-negative, ER-positive tumours who will take endocrine therapy, omission of radiotherapy is an evidence-based option (CALGB 9343; PRIME II). It increases local recurrence modestly without affecting survival.`,
        },
      ],
    },
    {
      title: `Mastectomy`,
      content: `Mastectomy remains the commonest breast cancer operation in Nigeria, because most patients present with large tumours and because radiotherapy access is limited. Its indications are:

- Patient choice after informed counselling.
- Contraindication to breast conservation (inflammatory cancer, diffuse microcalcification, persistently positive margins, multicentric disease not amenable to conservation, inability to receive radiotherapy).
- Large tumour in a small breast where neither neoadjuvant therapy nor oncoplastic surgery will allow a good result.
- Locally advanced disease after neoadjuvant therapy, in most cases.
- Local recurrence after previous breast conservation (salvage mastectomy).
- Risk reduction in high-risk mutation carriers.`,
      subsections: [
        {
          title: `Types of mastectomy`,
          content: `| Operation | What is removed | Current role |
| --- | --- | --- |
| Halsted radical mastectomy | Breast, overlying skin, pectoralis major and minor, levels I–III axillary nodes | Historical; rarely needed except for tumour invading pectoralis major not responding to systemic therapy |
| Modified radical mastectomy, Patey | Breast and levels I–III nodes, with pectoralis minor removed | Used for heavy level III disease |
| Modified radical mastectomy, Scanlon | Pectoralis minor divided, not removed, to reach level III | Variant |
| Modified radical mastectomy, Auchincloss | Breast and level I–II nodes, both pectorals preserved | The standard modified radical mastectomy today |
| Total (simple) mastectomy | Breast and nipple–areola complex with pectoral fascia, no axillary dissection | With sentinel node biopsy for cN0 disease; for DCIS; for palliation |
| Skin-sparing mastectomy | Breast and nipple–areola complex through a limited incision, preserving the skin envelope | With immediate reconstruction |
| Nipple-sparing mastectomy | Breast through a hidden incision, preserving skin and nipple–areola complex | Risk reduction, or small peripheral tumours with a tumour-free retroareolar margin, with immediate reconstruction |

The **NSABP B-04** trial (Fisher and colleagues, 25-year results 2002) compared radical mastectomy, total mastectomy with radiotherapy and total mastectomy alone (with axillary dissection only if nodes later became palpable) in clinically node-negative women. Survival did not differ. This trial, together with B-06, overturned the Halstedian concept and established that removing more tissue does not cure more women.`,
        },
        {
          title: `Steps of a modified radical mastectomy`,
          content: `1. Position the patient supine with the arm abducted on an arm board, the shoulder slightly elevated, and the arm draped free if access to the axilla requires movement. Give prophylactic antibiotics (for example cefazolin 2 g intravenously at induction).
2. Mark a transverse or slightly oblique **elliptical incision** (the Stewart incision) that includes the nipple–areola complex, the tumour and any biopsy scar, with at least 1–2 cm of skin around the tumour if the skin is involved. Check before incising that the flaps will close without tension; plan a skin graft or local flap if they will not.
3. Raise **skin flaps** in the plane just deep to the subcutaneous fat (the plane between the superficial fascia and the breast tissue), keeping flaps of even thickness, typically about 5–8 mm depending on body habitus. Too thin a flap necroses; too thick a flap leaves breast tissue behind. Limits: clavicle superiorly, sternal edge medially, upper rectus sheath (about 2–3 cm below the inframammary fold) inferiorly, and the anterior border of latissimus dorsi laterally.
4. Remove the breast with the **pectoralis major fascia** from medial to lateral, ligating the internal mammary perforators near the sternum (they retract and bleed if divided blind).
5. Continue laterally into the axilla in continuity, clearing levels I and II (and III if involved): identify the lateral border of pectoralis major, the axillary vein (the superior limit of dissection; do not strip its adventitia), the long thoracic nerve on the chest wall and the thoracodorsal bundle, and preserve them. Preserve the intercostobrachial nerve if nodes allow.
6. Irrigate, secure haemostasis, and place one or two **suction drains** (one under the flaps and one in the axilla).
7. Close the skin without tension, avoiding redundant lateral "dog ears" by extending the ellipse laterally.
8. Send the specimen oriented, with the axillary tail marked.`,
        },
        {
          title: `Post-mastectomy radiotherapy`,
          content: `Radiotherapy to the chest wall and regional nodes after mastectomy reduces local recurrence and, in node-positive disease, breast cancer mortality (EBCTCG 2014). Accepted indications are:

- Four or more positive axillary nodes.
- T3 tumours with positive nodes, and T4 tumours including inflammatory cancer.
- Positive deep margins that cannot be re-excised.
- One to three positive nodes: radiotherapy is recommended or strongly considered by most guidelines, since the EBCTCG analysis showed a survival benefit; decisions weigh other risk factors.
- After neoadjuvant therapy, decisions are based on the stage before treatment as well as the pathological response; clinical stage III disease generally receives radiotherapy whatever the response.

The need for post-mastectomy radiotherapy affects reconstruction planning, because radiotherapy damages implants and can shrink and harden flaps.`,
        },
      ],
    },
    {
      title: `Management of the Axilla`,
      content: `Axillary nodal status is the single most powerful prognostic factor in early breast cancer and guides adjuvant therapy. Axillary surgery serves two purposes: **staging** (finding out whether nodes are involved) and **regional control** (removing disease). The modern trend is to stage the axilla with the least morbid procedure and to remove nodes only when doing so changes outcome.

The axilla is assessed before surgery by examination and **axillary ultrasound**, with core biopsy or FNAC of any suspicious node (thickened cortex, loss of the fatty hilum, rounded shape). A biopsy-proven positive node makes the axilla clinically node-positive.`,
      subsections: [
        {
          title: `Sentinel lymph node biopsy`,
          content: `The **sentinel lymph node (SLN)** is the first node or nodes to receive lymph from the tumour. If it is free of tumour, the rest of the axilla is almost always free too.

**Indications.** Clinically and sonographically node-negative invasive cancer (T1–T3), DCIS treated by mastectomy, and selected node-positive patients who become node-negative after neoadjuvant therapy (see below).

**Contraindications.** Inflammatory cancer, biopsy-proven node-positive disease at surgery (when no neoadjuvant therapy has been given), and allergy to the mapping agent.

**Technique.**

- **Radioisotope** (technetium-99m labelled colloid) injected periareolarly or peritumourally hours before or the day before surgery, detected with a handheld gamma probe.
- **Blue dye** (patent blue V or isosulfan blue; methylene blue is a cheaper alternative) injected subareolarly 5–15 minutes before incision, with gentle massage; blue lymphatics are followed to blue nodes.
- **The dual technique** (isotope and blue dye) gives the highest identification rate (over 95%) and the lowest false-negative rate. All nodes that are blue, radioactive (often defined as more than 10% of the hottest node count) or palpably suspicious are removed; usually 1–3 nodes.
- Newer agents include indocyanine green fluorescence and superparamagnetic iron oxide with a magnetometer, which avoid radioactivity.

**Evidence.** **NSABP B-32** (Krag and colleagues, 2010) showed no difference in overall survival, disease-free survival or regional control between SLNB followed by ALND only if positive and routine ALND in clinically node-negative women. The **ALMANAC** trial showed less lymphoedema, sensory loss and arm morbidity with SLNB. The false-negative rate of SLNB in experienced hands is about 5–10%.

**Complications of blue dye.** Blue urine and blue discolouration of skin that may persist for months, interference with pulse oximetry readings, and allergic or anaphylactic reactions in up to about 1% (isosulfan and patent blue). Methylene blue injected intradermally can cause skin necrosis, so it is injected deeper (subareolar parenchyma).

**Resource-limited practice.** Where isotope and gamma probes are unavailable, SLNB with blue dye alone (including methylene blue) is practised in several Nigerian centres. Identification and false-negative rates are less favourable than with the dual technique, so a surgeon must first validate the technique (for example by performing SLNB followed by completion ALND in an initial series) and remove any palpably suspicious node.`,
        },
        {
          title: `The positive sentinel node`,
          content: `Historically every positive SLN led to completion axillary dissection. Three trials changed this:

| Trial | Population | Comparison | Result |
| --- | --- | --- | --- |
| ACOSOG Z0011 (Giuliano, 2011; 10-year results 2017) | T1–T2, cN0, 1–2 positive SLNs, breast conservation with whole-breast RT and systemic therapy | ALND vs no further axillary surgery | No difference in overall survival, disease-free survival or regional recurrence |
| AMAROS (Donker, 2014) | T1–T2, cN0, positive SLN | ALND vs axillary radiotherapy | Equivalent axillary control; lymphoedema roughly halved with radiotherapy |
| IBCSG 23-01 (Galimberti, 2013) | SLN micrometastases (0.2–2 mm) | ALND vs none | No difference in survival; ALND omitted for micrometastases |

**Practical rules.**

- Isolated tumour cells or micrometastases in the SLN: no further axillary treatment.
- One or two macrometastatic SLNs in a woman meeting Z0011 criteria (T1–T2, clinically node-negative, breast conservation with whole-breast radiotherapy): no ALND.
- Positive SLN at mastectomy, or not meeting Z0011 criteria: ALND or axillary radiotherapy (AMAROS), decided by the MDT. The **SENOMAC** trial (de Boniface, 2024), which included women treated by mastectomy, found that omitting completion dissection for one or two sentinel macrometastases did not reduce overall survival at a median follow-up of about four years; almost all patients received nodal radiotherapy, so this de-escalation assumes radiotherapy is available.
- Three or more positive SLNs, or gross extranodal extension or matted nodes: ALND.

The trend continues: the **SOUND** trial (Gentilini, 2023) and **INSEMA** trial (Reimer, 2024) showed that in selected women with small tumours, a negative axillary ultrasound and breast conservation, SLNB itself can be omitted without compromising outcome. These findings apply to small, low-risk, screen-detected-type tumours that are uncommon in our clinics.`,
        },
        {
          title: `Axillary lymph node dissection`,
          content: `**Axillary lymph node dissection (ALND)** removes level I and II nodes (and level III when grossly involved). It remains indicated for:

- Clinically node-positive disease (biopsy-proven) treated by primary surgery.
- Residual nodal disease after neoadjuvant therapy.
- Failed SLN mapping in a patient who needs axillary staging.
- Positive SLNs outside the Z0011 and AMAROS criteria.
- Inflammatory breast cancer.
- Axillary recurrence.

It is the standard axillary operation in most Nigerian centres because most patients have clinically involved nodes. Its morbidity (lymphoedema, seroma, shoulder stiffness, numbness, nerve injury) is substantially greater than that of SLNB.`,
        },
      ],
    },
    {
      title: `Neoadjuvant Systemic Therapy and Surgery`,
      content: `**Neoadjuvant (primary or preoperative) systemic therapy** means chemotherapy, anti-HER2 therapy or endocrine therapy given before surgery. The **NSABP B-18** and **B-27** trials showed that giving the same chemotherapy before rather than after surgery produced equivalent overall survival while increasing the rate of breast conservation. Women who achieved a **pathological complete response (pCR)**, meaning no residual invasive cancer in the breast and nodes, had better survival; the pooled CTNeoBC analysis (Cortazar and colleagues, 2014) confirmed that pCR is most strongly prognostic in HER2-positive and triple-negative disease. Note that the EBCTCG meta-analysis of neoadjuvant chemotherapy found a modest increase in local recurrence after neoadjuvant therapy followed by breast conservation, emphasising the importance of accurate tumour localisation and clear margins.`,
      subsections: [
        {
          title: `Indications`,
          content: `- **Locally advanced breast cancer** (stage III) and **inflammatory breast cancer**: always systemic therapy first.
- **HER2-positive and triple-negative** operable cancers, generally from T2 or node-positive disease (many guidelines include T1c): to test chemosensitivity and to tailor adjuvant therapy to the response.
- **Downstaging** a tumour too large for breast conservation in a woman who wants it.
- **Downstaging the axilla**, which may allow SLNB rather than ALND.
- **Neoadjuvant endocrine therapy** (usually an aromatase inhibitor for 4–6 months or longer) for postmenopausal women with strongly ER-positive tumours, especially the elderly or unfit.
- Time to complete genetic testing or reconstruction planning.

**Response-adapted adjuvant therapy.** Women with residual triple-negative disease after neoadjuvant chemotherapy benefit from adjuvant capecitabine (CREATE-X), and those with residual HER2-positive disease benefit from switching trastuzumab to trastuzumab emtansine (KATHERINE). Pembrolizumab added to neoadjuvant chemotherapy improved pCR and event-free survival in high-risk triple-negative disease (KEYNOTE-522). The surgeon's specimen therefore directly determines the next drug.`,
        },
        {
          title: `Surgical implications`,
          content: `1. **Mark the tumour with a clip before treatment starts.** Up to a third or more of HER2-positive and triple-negative tumours may disappear clinically and radiologically; without a clip the surgeon cannot find the tumour bed.
2. **Biopsy and clip a suspicious axillary node** at diagnosis.
3. **Monitor response** clinically at each cycle (calipers) and by imaging. Progression on treatment calls for a change of regimen or early surgery rather than continuing an ineffective drug.
4. **Operate about 3–6 weeks after the last cycle** of chemotherapy, when the blood count has recovered.
5. **Extent of breast excision** is planned on the residual tumour, not the original size. Excising the entire original tumour volume is not necessary when the response is concentric, but it is wiser after scattered (patchy) responses, which are common in lobular and ER-positive cancers.
6. **Inflammatory cancer** always requires modified radical mastectomy after neoadjuvant therapy, regardless of response; breast conservation, skin-sparing mastectomy and SLNB are not appropriate.`,
        },
        {
          title: `The axilla after neoadjuvant therapy`,
          content: `| Axillary status before treatment | After treatment | Surgery |
| --- | --- | --- |
| cN0 | cN0 | SLNB (after treatment, the usual approach) |
| cN1, biopsy-proven | Clinically and sonographically negative | SLNB with dual tracer, at least 3 nodes, or targeted axillary dissection (removal of the clipped node plus sentinel nodes); ALND if any node is positive |
| cN1 | Still clinically positive | ALND |
| cN2–N3 or inflammatory | Any | ALND |

The **ACOSOG Z1071** trial (Boughey, 2013) found an overall false-negative rate of SLNB after neoadjuvant chemotherapy in initially node-positive women of about 13%, which fell below 10% when dual tracers were used and three or more nodes were removed. Removing the clipped, originally positive node together with the sentinel nodes (**targeted axillary dissection**, Caudle 2016) reduced the false-negative rate further. Where dual mapping, clips and frozen section are not available, ALND remains the safe standard for women who were node-positive at presentation.`,
        },
      ],
    },
    {
      title: `Breast Reconstruction and Oncoplastic Surgery`,
      content: `Every woman facing mastectomy should be told that reconstruction exists, even if it is not available locally or she does not want it. Reconstruction does not increase the risk of recurrence or hinder its detection, and it improves body image and quality of life. Uptake in Nigeria is low, owing to cost, the limited number of trained surgeons, the late stage of disease and cultural attitudes, but it is growing in teaching hospitals with plastic surgery units such as ours.`,
      subsections: [
        {
          title: `Timing of reconstruction`,
          content: `| Timing | Advantages | Disadvantages |
| --- | --- | --- |
| Immediate (at the mastectomy) | One anaesthetic, better use of preserved skin envelope (skin-sparing or nipple-sparing mastectomy), better cosmetic result, avoids the experience of a flat chest | Longer operation, risk that complications delay adjuvant chemotherapy, radiotherapy may damage the reconstruction |
| Delayed (months or years later) | Final pathology and adjuvant treatment known, radiotherapy completed, patient has time to decide | Second major operation, more skin needed, scarred and irradiated tissues |
| Delayed-immediate | Tissue expander placed at mastectomy to preserve the skin envelope, definitive reconstruction after radiotherapy | Two stages, expander complications |

Immediate reconstruction is generally unsuitable for inflammatory cancer and is approached with caution in locally advanced disease where post-mastectomy radiotherapy is certain.`,
        },
        {
          title: `Methods of reconstruction`,
          content: `| Method | Description | Notes |
| --- | --- | --- |
| Implant-based (one or two stage) | Tissue expander then permanent silicone implant, or direct-to-implant, often with acellular dermal matrix or mesh | Shorter operation; capsular contracture and failure higher after radiotherapy; breast implant-associated anaplastic large cell lymphoma is a rare association of textured implants |
| Latissimus dorsi myocutaneous flap | Pedicled on the thoracodorsal vessels, often with an implant | Reliable; useful after radiotherapy; depends on an intact thoracodorsal pedicle at axillary surgery |
| Pedicled TRAM flap | Lower abdominal skin and fat on the rectus abdominis and superior epigastric vessels | Abdominal wall weakness and hernia |
| Free DIEP flap | Lower abdominal skin and fat on deep inferior epigastric perforators, muscle preserved, microvascular anastomosis to internal mammary vessels | The modern autologous standard; needs microsurgical expertise |
| Other free flaps | TUG, PAP, SGAP | When abdominal tissue is insufficient |
| Nipple–areola reconstruction | Local flaps and tattooing | Usually the final stage |

Autologous tissue tolerates radiotherapy better than implants and ages naturally with the patient. Smoking, obesity, diabetes and radiotherapy increase complications of every method. Symmetrising surgery to the other breast (reduction or mastopexy) is often part of the plan.`,
        },
        {
          title: `Oncoplastic breast surgery`,
          content: `**Oncoplastic surgery** combines tumour excision with plastic surgical reshaping, allowing larger excisions with wider margins while preserving or improving breast shape. It extends the reach of breast conservation and may reduce re-excision rates.

- **Volume displacement** (level I under about 20% of breast volume; level II about 20–50% with therapeutic mammoplasty): the remaining gland is rearranged to fill the defect. Examples include round-block (periareolar) techniques, therapeutic reduction mammoplasty with Wise-pattern or vertical scar designs, batwing and central (Grisotti) excisions. Best suited to women with medium to large ptotic breasts, who are common in our population.
- **Volume replacement**: tissue from outside the breast fills the defect, for small breasts or large defects. Examples are chest wall perforator flaps (lateral intercostal artery perforator, LICAP; thoracodorsal artery perforator, TDAP) and the latissimus dorsi mini-flap.

Principles: plan the resection and reconstruction together, mark the tumour bed with clips before glandular rearrangement (because the cavity is moved and the radiotherapy boost must still find it), orient the specimen meticulously, and consider symmetrisation of the other breast. Because rearrangement makes re-excision of a particular margin difficult, a positive margin after oncoplastic surgery more often leads to mastectomy.`,
        },
      ],
    },
    {
      title: `Locally Advanced, Metastatic and Recurrent Disease`,
      content: `In our hospitals, locally advanced and metastatic disease are the commonest situations the surgeon faces, and management requires judgement rather than a single operation.`,
      subsections: [
        {
          title: `Locally advanced breast cancer`,
          content: `LABC includes large tumours (T3 with nodes), tumours fixed to the chest wall or involving the skin (T4), and fixed, matted or supraclavicular nodes (N2–N3). The standard is **trimodality treatment**:

1. Confirm the diagnosis and receptors by core biopsy and stage systemically.
2. **Neoadjuvant systemic therapy** (anthracycline and taxane chemotherapy, with anti-HER2 therapy for HER2-positive disease; neoadjuvant endocrine therapy for selected elderly ER-positive patients).
3. **Surgery** once the tumour is operable: usually modified radical mastectomy with ALND. Breast conservation is possible after excellent responses in non-inflammatory LABC in selected women with access to radiotherapy.
4. **Post-mastectomy radiotherapy** to the chest wall and nodal regions.
5. Adjuvant endocrine and anti-HER2 therapy as indicated.

Large skin defects after mastectomy for T4 disease can be closed with a split-thickness skin graft, a thoracoabdominal advancement flap or a latissimus dorsi flap. Primary closure under tension invites flap necrosis that delays radiotherapy.`,
        },
        {
          title: `Inflammatory breast cancer`,
          content: `Inflammatory breast cancer (T4d) is a clinical diagnosis: diffuse erythema and oedema (peau d'orange) involving a third or more of the breast skin, developing over less than about 6 months, with a pathological diagnosis of invasive cancer. It is often mistaken for mastitis or breast abscess, and an incision for drainage is a disaster. Any woman, especially a non-lactating one, with "mastitis" not resolving after one course of antibiotics needs imaging and biopsy, including a skin punch biopsy. Treatment is neoadjuvant chemotherapy, modified radical mastectomy (never breast conservation, skin-sparing mastectomy or SLNB) and post-mastectomy radiotherapy.`,
        },
        {
          title: `Metastatic breast cancer`,
          content: `Stage IV disease is treated principally with systemic therapy: endocrine therapy (with CDK4/6 inhibitors where affordable) for ER-positive disease, anti-HER2 therapy for HER2-positive disease, and chemotherapy. Bisphosphonates or denosumab reduce skeletal events. Radiotherapy palliates painful bone metastases, spinal cord compression and brain metastases.

The role of **surgery for the intact primary** in de novo metastatic disease has been tested in randomised trials. The **Tata Memorial trial** (Badwe and colleagues, 2015) and **ECOG-ACRIN E2108** (Khan and colleagues, 2022) found no overall survival benefit from locoregional treatment of the primary, whereas a Turkish trial (MF07-01) reported a survival benefit in some subgroups after longer follow-up. Routine surgery for the primary is therefore not recommended for survival, but **palliative ("toilet") mastectomy** is appropriate for a fungating, bleeding, infected or painful primary to improve quality of life, provided the wound can be closed or grafted. Surgery is also used for spinal cord compression, pathological fractures and, rarely, resection of isolated oligometastases in specialist centres.`,
        },
        {
          title: `Local and regional recurrence`,
          content: `| Recurrence | Investigation | Management |
| --- | --- | --- |
| In-breast after breast conservation | Biopsy; restage systemically | Salvage mastectomy (repeat conservation and re-irradiation only in selected specialist cases); further systemic therapy |
| Chest wall after mastectomy | Biopsy; restage | Wide excision where feasible, radiotherapy if not previously given, systemic therapy |
| Axillary recurrence | Biopsy; restage | ALND if not done, radiotherapy, systemic therapy |
| Supraclavicular or internal mammary recurrence | Restage; behaves like systemic disease | Radiotherapy and systemic therapy |

Isolated local recurrence is potentially curable, but it is frequently a herald of distant disease, so full restaging is required before any operation.`,
        },
      ],
    },
    {
      title: `Complications, Follow-up and Prognosis`,
      content: `Breast surgery is clean surgery with low mortality, but its morbidity, particularly after axillary dissection, can be lifelong. Patients must be warned about the common and the serious complications when consent is taken.`,
      subsections: [
        {
          title: `Complications of breast and axillary surgery`,
          content: `| Complication | Cause and features | Prevention and management |
| --- | --- | --- |
| Seroma | Commonest complication after mastectomy and ALND; collection of serous fluid under flaps or in the axilla | Suction drains, flap fixation (quilting) sutures; aspirate symptomatic seromas aseptically |
| Haematoma | Bleeding from perforators or axillary vessels, usually in the first 24 hours | Meticulous haemostasis; return to theatre for expanding haematoma |
| Wound infection | Skin flora; higher with diabetes, obesity, long drain duration | Prophylactic antibiotics, aseptic drain care; drain abscesses |
| Skin flap necrosis | Thin flaps, tension, diathermy injury, smoking | Even flap thickness, tension-free closure; debride and graft if extensive |
| Lymphoedema | Disruption of axillary lymphatics; worse with ALND plus axillary radiotherapy, obesity, infection | Least axillary surgery needed; early detection; complete decongestive therapy (manual lymphatic drainage, compression, exercise, skin care); prompt treatment of cellulitis |
| Shoulder stiffness | Pain and immobility | Early graded physiotherapy once drains are out |
| Numbness of the medial arm | Division of the intercostobrachial nerve | Warn the patient; preserve the nerve when possible |
| Winged scapula | Long thoracic nerve injury | Identify and preserve the nerve; physiotherapy |
| Axillary web syndrome (cording) | Thrombosed lymphatics felt as cords from axilla to arm | Self-limiting; stretching physiotherapy |
| Chronic post-mastectomy pain | Neuropathic pain in the chest wall, axilla and arm | Neuropathic analgesics, pain clinic |
| Blue dye reactions | Allergy, anaphylaxis, skin staining, false low oximetry | Warn anaesthetist; resuscitation readiness |

Lymphoedema follows ALND in roughly one woman in five, compared with a few percent after SLNB alone, although reported figures vary with definition and follow-up. **Lymphangiosarcoma (Stewart–Treves syndrome)** is a rare, highly lethal sarcoma arising years later in a chronically lymphoedematous arm.`,
        },
        {
          title: `Follow-up`,
          content: `- Clinical review (history and examination) every 3–6 months for the first 3 years, every 6–12 months for the next 2 years, then annually.
- **Annual mammography** of the conserved and the contralateral breast.
- No routine blood tumour markers, liver ultrasound, bone scans or CT in asymptomatic women: randomised trials showed that intensive surveillance does not improve survival. Investigate symptoms promptly.
- Monitor adherence to endocrine therapy, which is often poor because of side effects and cost.
- Tamoxifen users need gynaecological review of abnormal vaginal bleeding (endometrial cancer risk); aromatase inhibitor users need bone density assessment where available, calcium and vitamin D.
- Address lymphoedema, psychological health, sexuality, fertility and return to work.`,
        },
        {
          title: `Prognostic factors`,
          content: `The main prognostic factors are **axillary nodal status** (the strongest), tumour size, histological grade, receptor and HER2 status, lymphovascular invasion, age (very young women do worse), and response to neoadjuvant therapy.

The **Nottingham Prognostic Index (NPI)** combines three of these:

NPI = (0.2 × tumour size in cm) + grade (1–3) + nodal score (1 for no nodes, 2 for 1–3 positive nodes, 3 for four or more positive nodes).

A score up to 3.4 indicates a good prognosis, 3.41–5.4 a moderate prognosis and above 5.4 a poor prognosis. Online tools such as PREDICT estimate the survival benefit of adjuvant treatments.

Survival is strongly stage-dependent: 5-year survival exceeds 90% for stage I disease in high-income countries and falls steeply in stage III and IV. Five-year survival in Nigerian series is much lower overall than in high-income countries, mainly because of advanced stage at presentation and incomplete treatment, with many patients lost to follow-up. Improving survival in our setting depends on early presentation and on patients completing multimodal treatment.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Breast cancer in pregnant, elderly, male and genetically high-risk patients raises specific surgical questions, and practice in Nigeria requires adapting international guidelines to the resources actually available.`,
      subsections: [
        {
          title: `Pregnancy-associated breast cancer`,
          content: `Breast cancer diagnosed during pregnancy or within a year of delivery is often diagnosed late because breast changes are attributed to pregnancy or lactation. Any lump persisting beyond about 2 weeks in a pregnant or lactating woman needs ultrasound and core biopsy.

- **Imaging**: ultrasound first; mammography with abdominal shielding is safe; staging uses chest radiograph with shielding and liver ultrasound; avoid CT, bone scans and gadolinium MRI where possible.
- **Surgery** is safe in all trimesters, with obstetric input and fetal monitoring from viability.
- **Mastectomy** is generally preferred in the first trimester because radiotherapy cannot be given during pregnancy. Breast conservation is possible in the second and third trimesters if radiotherapy can be delayed until after delivery, especially when chemotherapy will be given first.
- **SLNB** with technetium-99m alone is considered safe (low fetal dose); blue dyes are avoided because of the risk of maternal anaphylaxis.
- **Chemotherapy** (anthracycline-based) can be given in the second and third trimesters, not in the first. Trastuzumab (oligohydramnios), tamoxifen (teratogenic) and radiotherapy are deferred until after delivery.
- Termination of pregnancy does not improve maternal survival and is not routinely advised.`,
        },
        {
          title: `Elderly women`,
          content: `Decisions are based on biological and functional age, not chronological age; a geriatric assessment helps. Fit elderly women should receive standard surgery, which is well tolerated under general anaesthesia and can be done under local anaesthesia with sedation for wide excision. Omission of SLNB in women aged 70 and over with small, clinically node-negative, ER-positive tumours, and omission of radiotherapy after conservation (CALGB 9343; PRIME II), are evidence-based de-escalations. **Primary endocrine therapy** (usually an aromatase inhibitor) is an option for frail women with ER-positive tumours who are unfit or unwilling to have surgery, accepting that local control is less durable than with surgery.`,
        },
        {
          title: `Male breast cancer`,
          content: `Male breast cancer makes up about 1% of breast cancers. It presents at an older age as a firm, eccentric, subareolar mass, often with early nipple and skin involvement because the breast is small. Risk factors include BRCA2 mutation, Klinefelter syndrome, oestrogen excess (liver cirrhosis, exogenous oestrogens), radiation and family history. Gynaecomastia is the main differential: it is central, concentric, rubbery and often bilateral and tender. Most male cancers are ER-positive. Treatment is total mastectomy (breast conservation is rarely practical) with SLNB or ALND according to nodal status, then **tamoxifen** as the endocrine therapy of choice. Every man with breast cancer should be offered genetic counselling.`,
        },
        {
          title: `High-risk mutation carriers and young women`,
          content: `Women with BRCA1 or BRCA2 mutations face high risks of breast and ovarian cancer and of a new primary in the other breast. Options include intensive surveillance (annual MRI and mammography), chemoprevention, **bilateral risk-reducing mastectomy** (which reduces breast cancer risk by about 90% or more) and **risk-reducing bilateral salpingo-oophorectomy** after childbearing (usually by about 35–40 years for BRCA1 and 40–45 years for BRCA2), which reduces ovarian cancer risk and mortality. Breast conservation is oncologically safe for the index cancer in carriers, but many choose bilateral mastectomy. Young women also need fertility counselling before chemotherapy.

**Children and adolescents**: carcinoma of the breast is exceedingly rare before 20 years of age. Breast masses in this group are almost always fibroadenoma (including juvenile giant fibroadenoma), phyllodes tumour or abscess; ultrasound is the imaging of choice, and mammography and aggressive surgery are avoided. Excision must spare the developing breast bud in prepubertal girls.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `The Breast Health Global Initiative (BHGI) guidelines stratify breast cancer care into basic, limited, enhanced and maximal resource levels and are a useful framework for Nigerian practice. Key adaptations:

- **Promote early presentation**: community awareness, clinical breast examination by trained nurses and community health workers, fast-track clinics. Downstaging is the most cost-effective intervention available.
- **Always obtain a tissue diagnosis before mastectomy**, preferably by core biopsy. FNAC is acceptable when core biopsy is unavailable, but receptors should then be obtained from the mastectomy specimen.
- **Insist on ER, PR and HER2 testing** on every invasive cancer. When receptor status truly cannot be obtained, many clinicians give tamoxifen empirically after considering the menopausal status and clinical features, but this is a fall-back, not a standard.
- **Choose the operation the patient can complete**: breast conservation only if radiotherapy is genuinely accessible to that woman; otherwise modified radical mastectomy, which does not depend on radiotherapy for local control in early disease.
- **Axillary surgery**: ALND for clinically node-positive disease; validated blue-dye SLNB where isotope is unavailable.
- **Hypofractionated radiotherapy** reduces the number of journeys and costs.
- **Endocrine therapy**: tamoxifen is cheap, effective and on the essential medicines list; adherence must be supported.
- **Palliative care**: oral morphine, wound care for fungating tumours (metronidazole for odour), and psychosocial support are essential, because many patients present beyond cure.
- **Reduce treatment abandonment**: counsel the family, clarify the whole treatment pathway and cost at the start, use patient navigators, and link patients to the National Health Insurance Authority and charitable funds where available.

These adaptations do not lower the standard: the principles of tissue diagnosis, receptor testing, adequate local control and completion of systemic treatment are the same everywhere.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Breast cancer is the commonest cancer in women worldwide and in Nigeria; Nigerian patients are younger on average, present mostly with stage III or IV disease and more often have triple-negative tumours.`,
    `Every discrete breast lump undergoes triple assessment (clinical examination, imaging and core biopsy); if any one component is suspicious, the lesion is treated as malignant until proven otherwise.`,
    `Core needle biopsy, not FNAC, is the standard tissue diagnosis because it distinguishes invasive from in situ disease and provides ER, PR and HER2 status.`,
    `Receptor status (ER, PR, HER2) and grade determine systemic therapy and are as important as size and nodal status in planning treatment.`,
    `Breast-conserving surgery plus whole-breast radiotherapy gives the same survival as mastectomy (NSABP B-06, Milan); radiotherapy is an essential part of breast conservation, not an optional extra.`,
    `For invasive cancer the adequate margin is no ink on tumour; for pure DCIS it is 2 mm.`,
    `Sentinel lymph node biopsy is the standard axillary staging for clinically node-negative invasive cancer (NSABP B-32), with less morbidity than axillary dissection.`,
    `Women meeting ACOSOG Z0011 criteria with one or two positive sentinel nodes do not need axillary dissection; AMAROS showed axillary radiotherapy is an alternative to dissection with less lymphoedema.`,
    `Neoadjuvant systemic therapy is standard for locally advanced and inflammatory cancer and for most HER2-positive and triple-negative cancers; place a marker clip in the tumour before starting.`,
    `Inflammatory breast cancer is treated with neoadjuvant chemotherapy, modified radical mastectomy and post-mastectomy radiotherapy; never breast conservation, skin-sparing mastectomy or SLNB.`,
    `Surgery of the primary in de novo metastatic disease does not improve survival in randomised trials, but palliative mastectomy is valuable for fungating or bleeding tumours.`,
    `Axillary nodal status is the strongest prognostic factor, and the Nottingham Prognostic Index combines size, grade and nodal stage.`,
  ],

  examTips: [
    `In a viva on a breast lump, always say "triple assessment" and explain the concordance rule; examiners fail candidates who plan mastectomy on clinical diagnosis alone.`,
    `Know the levels of the axilla by their relation to pectoralis minor and be ready to name the nerves preserved in axillary dissection and the effect of injuring each.`,
    `Quote the landmark trials by name with their one-line conclusion: NSABP B-04, B-06, B-18, B-32, Milan, ACOSOG Z0011, AMAROS, IBCSG 23-01 and Z1071.`,
    `In staging questions remember that pectoralis major invasion alone is not T4a, dimpling alone is not T4b, and contralateral or supraclavicular findings change N and M categories.`,
    `When asked about breast conservation in Nigeria, examiners want you to say that availability of radiotherapy to that particular patient is a precondition.`,
    `For the clinical long case, present stage, receptor status and a multidisciplinary plan (neoadjuvant or primary surgery, operation, axilla, adjuvant therapy) rather than only "modified radical mastectomy".`,
    `Know how to calculate the Nottingham Prognostic Index and the Nottingham grade from its three components.`,
  ],

  clinicalPearls: [
    `A non-lactating woman with "mastitis" that has not settled after one course of antibiotics has inflammatory cancer until proven otherwise; biopsy it, including the skin, and do not incise it.`,
    `Drop the biopsy core into formalin immediately; delayed fixation gives false-negative ER results and can deny the patient endocrine therapy.`,
    `Clip the tumour and any biopsy-proven node before neoadjuvant chemotherapy; after a complete response there will be nothing to feel or see.`,
    `Plan any diagnostic excision incision so that it can be included in a later mastectomy ellipse or a cosmetic re-excision; a badly placed scar can cost the patient her breast or her flaps.`,
    `Ligate the internal mammary perforators near the sternum under vision; when divided blind they retract and bleed into the chest wall.`,
    `The axillary vein is the upper limit of a standard dissection; stay below it and do not strip its adventitia, to reduce lymphoedema and avoid venous injury.`,
    `Mark the lumpectomy cavity with clips before oncoplastic rearrangement, or the radiotherapist cannot find the tumour bed for the boost.`,
    `A woman with a fixed axillary mass but a normal breast on examination needs mammography and MRI to look for an occult breast primary before treating it as lymphoma or tuberculosis.`,
  ],

  commonMistakes: [
    `Performing mastectomy on a clinical or FNAC diagnosis without core histology and receptor status, leaving the oncologist with no basis for systemic therapy.`,
    `Offering breast conservation to a woman who cannot realistically reach or afford radiotherapy, so that she receives an incomplete and inferior treatment.`,
    `Treating inflammatory breast cancer as a breast abscess and incising it, or proceeding straight to surgery without neoadjuvant chemotherapy.`,
    `Performing full axillary dissection routinely in clinically node-negative women when sentinel node biopsy is available, or performing SLNB in a biopsy-proven node-positive axilla without neoadjuvant therapy.`,
    `Requesting bone scans and CT for asymptomatic stage I and II disease, which delays treatment and generates false positives.`,
    `Re-excising margins that are clear but under 1 mm in invasive cancer treated with radiotherapy; no ink on tumour is adequate.`,
    `Treating a phyllodes tumour or breast sarcoma with axillary dissection as if it were a carcinoma.`,
    `Closing a mastectomy wound under tension after resecting a large T4 tumour, resulting in flap necrosis that delays chemotherapy and radiotherapy; plan a graft or flap instead.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the breast.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on diseases of the breast and breast reconstruction.`,
    `Harris JR, Lippman ME, Morrow M, Osborne CK, editors. Diseases of the Breast. 5th ed. Philadelphia: Wolters Kluwer; 2014.`,
    `Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017. Breast chapter.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Breast Cancer. Current version. Plymouth Meeting, PA: NCCN.`,
    `Fisher B, Anderson S, Bryant J, et al. Twenty-year follow-up of a randomized trial comparing total mastectomy, lumpectomy, and lumpectomy plus irradiation for the treatment of invasive breast cancer. N Engl J Med. 2002;347(16):1233–1241.`,
    `Veronesi U, Cascinelli N, Mariani L, et al. Twenty-year follow-up of a randomized study comparing breast-conserving surgery with radical mastectomy for early breast cancer. N Engl J Med. 2002;347(16):1227–1232.`,
    `Krag DN, Anderson SJ, Julian TB, et al. Sentinel-lymph-node resection compared with conventional axillary-lymph-node dissection in clinically node-negative patients with breast cancer: overall survival findings from the NSABP B-32 randomised phase 3 trial. Lancet Oncol. 2010;11(10):927–933.`,
    `Giuliano AE, Ballman KV, McCall L, et al. Effect of axillary dissection vs no axillary dissection on 10-year overall survival among women with invasive breast cancer and sentinel node metastasis: the ACOSOG Z0011 (Alliance) randomized clinical trial. JAMA. 2017;318(10):918–926.`,
    `Donker M, van Tienhoven G, Straver ME, et al. Radiotherapy or surgery of the axilla after a positive sentinel node in breast cancer (EORTC 10981-22023 AMAROS): a randomised, multicentre, open-label, phase 3 non-inferiority trial. Lancet Oncol. 2014;15(12):1303–1310.`,
    `Boughey JC, Suman VJ, Mittendorf EA, et al. Sentinel lymph node surgery after neoadjuvant chemotherapy in patients with node-positive breast cancer: the ACOSOG Z1071 (Alliance) clinical trial. JAMA. 2013;310(14):1455–1461.`,
    `Moran MS, Schnitt SJ, Giuliano AE, et al. Society of Surgical Oncology–American Society for Radiation Oncology consensus guideline on margins for breast-conserving surgery with whole-breast irradiation in stages I and II invasive breast cancer. J Clin Oncol. 2014;32(14):1507–1515.`,
    `Cortazar P, Zhang L, Untch M, et al. Pathological complete response and long-term clinical benefit in breast cancer: the CTNeoBC pooled analysis. Lancet. 2014;384(9938):164–172.`,
    `EBCTCG (Early Breast Cancer Trialists' Collaborative Group). Effect of radiotherapy after mastectomy and axillary surgery on 10-year recurrence and 20-year breast cancer mortality: meta-analysis of individual patient data for 8135 women in 22 randomised trials. Lancet. 2014;383(9935):2127–2135.`,
    `de Boniface J, Filtenborg Tvedskov T, Rydén L, et al. Omitting axillary dissection in breast cancer with sentinel-node metastases. N Engl J Med. 2024;390(13):1163–1175.`,
    `Badwe R, Hawaldar R, Nair N, et al. Locoregional treatment versus no treatment of the primary tumour in metastatic breast cancer: an open-label randomised controlled trial. Lancet Oncol. 2015;16(13):1380–1388.`,
    `Anderson BO, Yip CH, Smith RA, et al. Guideline implementation for breast healthcare in low-income and middle-income countries: overview of the Breast Health Global Initiative Global Summit 2007. Cancer. 2008;113(8 Suppl):2221–2243.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 42-year-old woman has a 3 cm hard, irregular lump in the upper outer quadrant of the left breast. Mammography and ultrasound report a BI-RADS 5 lesion. Ultrasound-guided core biopsy shows benign fibrocystic change only. What is the most appropriate next step?`,
      options: [
        `Reassure her and review in 6 months with repeat ultrasound`,
        `Repeat the image-guided core biopsy, or perform a diagnostic excision if it is again non-diagnostic`,
        `Proceed directly to modified radical mastectomy`,
        `Perform fine needle aspiration cytology to settle the discordance`,
        `Request MRI and discharge her if MRI is normal`,
      ],
      correctAnswer: 1,
      explanation: `The triple assessment is discordant: clinical and radiological findings are highly suspicious while the core is benign, which means the biopsy probably missed the lesion. The lesion must be treated as malignant until proven otherwise, so the core biopsy is repeated, with diagnostic excision if still non-diagnostic. Reassurance is dangerous. Mastectomy without histology and receptors is wrong. FNAC is less informative than core biopsy and cannot resolve the discordance, and a normal MRI cannot override a BI-RADS 5 lesion.`,
    },
    {
      id: 'q2',
      question: `During a level I–II axillary dissection, the surgeon divides a nerve running vertically on the medial wall of the axilla, superficial to the serratus anterior. Which deficit will the patient most likely have after surgery?`,
      options: [
        `Numbness of the skin over the medial upper arm`,
        `Weakness of shoulder adduction and internal rotation`,
        `Wasting of the lower part of pectoralis major`,
        `Winging of the scapula when she pushes against a wall`,
        `Inability to initiate abduction of the shoulder`,
      ],
      correctAnswer: 3,
      explanation: `The nerve on the medial wall running vertically on serratus anterior is the long thoracic nerve (C5–C7). Its injury paralyses serratus anterior, producing winging of the scapula on pushing forward. Medial arm numbness follows division of the intercostobrachial nerve, which crosses the axilla transversely. Weak adduction and internal rotation follow thoracodorsal nerve injury to latissimus dorsi. Lower pectoralis major wasting follows medial pectoral nerve injury, and inability to initiate abduction is a suprascapular nerve (supraspinatus) problem, not a hazard of axillary dissection.`,
    },
    {
      id: 'q3',
      question: `A 50-year-old woman has a 2.5 cm invasive carcinoma of no special type, ER-positive, HER2-negative, with clinically and sonographically negative axillary nodes. She has breast-conserving surgery with sentinel node biopsy. Two of three sentinel nodes contain macrometastases without extranodal extension. Whole-breast radiotherapy and endocrine therapy are planned. What is the most appropriate axillary management?`,
      options: [
        `No further axillary surgery`,
        `Completion level I–III axillary dissection`,
        `Completion level I–II axillary dissection`,
        `Axillary ultrasound every 3 months for 2 years and dissection if nodes enlarge`,
        `Mastectomy with axillary dissection`,
      ],
      correctAnswer: 0,
      explanation: `She meets the ACOSOG Z0011 criteria: T1–T2, clinically node-negative, one or two positive sentinel nodes, breast conservation with whole-breast radiotherapy and systemic therapy. Z0011 showed no difference in 10-year overall survival, disease-free survival or regional recurrence when axillary dissection was omitted. Completion dissection, whether to level II or III, adds lymphoedema and morbidity without benefit in this group. Intensive ultrasound surveillance is not an evidence-based substitute, and converting to mastectomy is unnecessary.`,
    },
    {
      id: 'q4',
      question: `A 38-year-old woman presents with a 4 cm left breast mass. Core biopsy shows grade 3 invasive carcinoma, ER-negative, PR-negative, HER2 3+ on immunohistochemistry. Ultrasound shows one suspicious axillary node, which is positive on biopsy. Staging shows no metastases. What is the most appropriate first treatment?`,
      options: [
        `Modified radical mastectomy, then adjuvant chemotherapy`,
        `Breast-conserving surgery with axillary dissection`,
        `Tamoxifen for 6 months, then surgery`,
        `Radiotherapy to the breast and axilla, then surgery`,
        `Clip placement in the tumour and node, then neoadjuvant chemotherapy with trastuzumab-based anti-HER2 therapy`,
      ],
      correctAnswer: 4,
      explanation: `This is HER2-positive, node-positive operable disease (T2 N1). Neoadjuvant chemotherapy with anti-HER2 therapy is the preferred first treatment: response rates are high, breast conservation may become possible, and residual disease after treatment identifies women who benefit from switching to trastuzumab emtansine. Clips must be placed first because the tumour may disappear. Primary mastectomy is acceptable but loses these advantages. Tamoxifen is useless in an ER-negative tumour, and preoperative radiotherapy is not standard.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old non-lactating woman has had a red, swollen, warm right breast for 6 weeks despite two courses of oral antibiotics. Over half the breast skin shows erythema and peau d'orange, and there is a 2 cm mobile axillary node. No discrete mass is felt. What is the most appropriate next step?`,
      options: [
        `Incision and drainage under general anaesthesia`,
        `A third course of antibiotics, intravenously`,
        `Mammography and ultrasound with core biopsy of the breast and a skin punch biopsy`,
        `Immediate modified radical mastectomy`,
        `Fine needle aspiration of the axillary node only`,
      ],
      correctAnswer: 2,
      explanation: `Persistent erythema and peau d'orange over more than a third of the breast in a non-lactating woman, not responding to antibiotics, is inflammatory breast cancer until proven otherwise. Imaging and core biopsy of the breast with a skin punch biopsy confirm invasive carcinoma and provide receptors. Incision of a presumed abscess is a classic disaster. Further antibiotics only delay diagnosis. Immediate mastectomy is wrong because inflammatory cancer needs neoadjuvant chemotherapy first, and FNAC of the node alone gives no receptor status.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old woman underwent wide local excision for a 1.8 cm invasive carcinoma. The pathology report states that the nearest (inferior) margin is 0.5 mm, with no tumour at the inked surface. Whole-breast radiotherapy is planned. What should be done about the margin?`,
      options: [
        `Nothing further; the margin is adequate`,
        `Re-excise the inferior margin to achieve at least 2 mm`,
        `Re-excise the inferior margin to achieve at least 1 cm`,
        `Convert to total mastectomy`,
        `Add a radiotherapy boost instead of whole-breast radiotherapy`,
      ],
      correctAnswer: 0,
      explanation: `The SSO–ASTRO consensus defines an adequate margin for invasive cancer treated with whole-breast radiotherapy as no ink on tumour. Wider margins do not reduce in-breast recurrence further, so re-excision to 2 mm or 1 cm adds morbidity and harms cosmesis without benefit. The 2 mm standard applies to pure DCIS. Mastectomy is unnecessary. A boost may be added for higher-risk women but replaces nothing; whole-breast radiotherapy remains essential after breast conservation.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old woman is 10 weeks pregnant and has a 2.5 cm invasive carcinoma of the right breast with clinically negative axillary nodes. She wishes to continue the pregnancy. Which management plan is most appropriate?`,
      options: [
        `Termination of pregnancy, then standard treatment`,
        `Wide local excision now and whole-breast radiotherapy immediately afterwards`,
        `Defer all treatment until after delivery`,
        `Mastectomy with sentinel node biopsy using technetium-99m alone, with chemotherapy from the second trimester if indicated`,
        `Neoadjuvant chemotherapy starting immediately, then surgery after delivery`,
      ],
      correctAnswer: 3,
      explanation: `In the first trimester mastectomy is preferred, because breast conservation requires radiotherapy, which cannot be given during pregnancy and cannot be delayed for 6 or more months. Sentinel node biopsy with technetium alone is considered safe; blue dyes are avoided because of anaphylaxis risk. Chemotherapy is contraindicated in the first trimester but can be given from the second. Termination does not improve maternal survival, deferring all treatment is unsafe, and immediate first-trimester chemotherapy is teratogenic.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old postmenopausal woman has a 2 cm grade 2 invasive carcinoma, ER-positive, PR-positive, HER2-negative, with no palpable axillary nodes and a normal axillary ultrasound. She has no symptoms of metastasis and her liver function tests are normal. Which staging investigation is most appropriate before surgery?`,
      options: [
        `CT of the chest, abdomen and pelvis with an isotope bone scan`,
        `No further systemic staging imaging`,
        `Whole-body FDG PET-CT`,
        `Serum CA 15-3 and CEA`,
        `MRI of the brain`,
      ],
      correctAnswer: 1,
      explanation: `This is clinical stage I disease (T1c N0) with no symptoms or biochemical clues to metastasis. The yield of systemic staging in asymptomatic stage I–II disease is very low, and false-positive findings cause anxiety, further tests and delay, so guidelines advise against routine CT, bone scan or PET-CT. Tumour markers have no role in staging. Brain MRI is reserved for neurological symptoms. She should proceed to surgery after baseline blood tests.`,
    },
    {
      id: 'q9',
      question: `A 41-year-old woman with a 3 cm triple-negative cancer and a biopsy-proven positive axillary node (clipped) completes neoadjuvant chemotherapy. The node is now impalpable and sonographically normal. Your centre has isotope, blue dye and clip localisation. What is the most appropriate axillary surgery?`,
      options: [
        `No axillary surgery, as the node has responded`,
        `Sentinel node biopsy with blue dye alone, removing one node`,
        `Axillary radiotherapy without surgery`,
        `Level I–III axillary dissection`,
        `Targeted axillary dissection: dual-tracer sentinel node biopsy plus removal of the clipped node, with dissection if any node is positive`,
      ],
      correctAnswer: 4,
      explanation: `In women converting from node-positive to clinically node-negative after neoadjuvant chemotherapy, ACOSOG Z1071 showed a false-negative rate of about 13% for sentinel biopsy, which falls below 10% with dual tracers and at least three nodes, and further when the clipped node is retrieved (targeted axillary dissection). Single-agent mapping removing one node is unreliable. Omitting surgery or giving radiotherapy alone leaves residual disease unstaged, which also decides adjuvant therapy. Routine level III dissection is unnecessary morbidity.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman had a modified radical mastectomy for a 6 cm tumour. Pathology shows a 5.8 cm grade 3 carcinoma with 5 of 14 axillary nodes positive and clear margins. Which further local treatment is indicated?`,
      options: [
        `None, because the margins are clear`,
        `Completion level III axillary dissection`,
        `Post-mastectomy radiotherapy to the chest wall and regional nodes`,
        `Wide re-excision of the mastectomy scar`,
        `Radiotherapy only if a local recurrence appears`,
      ],
      correctAnswer: 2,
      explanation: `Four or more positive nodes and a T3 tumour are each clear indications for post-mastectomy radiotherapy, which reduces locoregional recurrence and, in node-positive disease, breast cancer mortality (EBCTCG). Clear margins do not remove this need, because the risk lies in residual microscopic disease in the chest wall and nodal basins. Further axillary surgery after a 14-node level I–II dissection adds morbidity without benefit, scar re-excision has no rationale, and waiting for recurrence forfeits the survival benefit.`,
    },
    {
      id: 'q11',
      question: `A 46-year-old woman with a 2 cm tumour wants breast conservation. Which one of the following is an absolute or strong contraindication to breast-conserving therapy?`,
      options: [
        `A strong family history of breast cancer`,
        `Diffuse malignant-appearing microcalcifications throughout the breast on mammography`,
        `Lobular histology on core biopsy`,
        `Triple-negative receptor status`,
        `Age under 40 years`,
      ],
      correctAnswer: 1,
      explanation: `Diffuse suspicious microcalcifications imply extensive disease that cannot be excised with clear margins and an acceptable cosmetic result, so mastectomy is required. Family history, lobular histology, triple-negative status and young age are not contraindications to breast conservation in themselves; survival after breast conservation and mastectomy is equivalent in these groups, although young age and some subtypes carry higher local recurrence that is managed with a radiotherapy boost and systemic therapy rather than mastectomy.`,
    },
    {
      id: 'q12',
      question: `A woman's tumour measures 2.0 cm, is histological grade 3, and 2 of 12 axillary nodes are positive. What is her Nottingham Prognostic Index, and which prognostic group does it fall in?`,
      options: [
        `5.4, moderate prognosis`,
        `4.4, moderate prognosis`,
        `5.4, poor prognosis`,
        `6.4, poor prognosis`,
        `3.4, good prognosis`,
      ],
      correctAnswer: 0,
      explanation: `The NPI is 0.2 × size in centimetres plus grade plus nodal score. Here 0.2 × 2.0 = 0.4, grade 3 adds 3, and one to three positive nodes give a nodal score of 2, totalling 5.4. The moderate group runs from 3.41 to 5.4, so 5.4 is the upper limit of moderate; poor prognosis is above 5.4. A score of 4.4 would use a nodal score of 1, and 6.4 would use a score of 3, which applies only to four or more nodes.`,
    },
    {
      id: 'q13',
      question: `A 52-year-old woman presents with a fungating, foul-smelling, bleeding 9 cm breast tumour. Staging shows multiple liver metastases. She is ECOG 1 and her tumour is ER-positive, HER2-negative. Which statement about local surgery best reflects current evidence?`,
      options: [
        `Mastectomy of the primary improves overall survival and should be offered to all stage IV patients`,
        `Surgery is contraindicated in any patient with metastases`,
        `Radical mastectomy is required to prevent chest wall recurrence`,
        `Axillary dissection should be added to improve survival`,
        `Systemic therapy is the main treatment, and a palliative (toilet) mastectomy is justified to control bleeding, infection and odour`,
      ],
      correctAnswer: 4,
      explanation: `Randomised trials (Tata Memorial; ECOG-ACRIN E2108) found no overall survival benefit from surgery of the primary in de novo metastatic disease, although one Turkish trial reported benefit in subgroups. Systemic therapy, here endocrine-based, is the main treatment. Palliative mastectomy is nonetheless justified to relieve a fungating, bleeding, infected primary and improve quality of life. Surgery is not absolutely contraindicated, radical mastectomy is outdated, and axillary dissection does not improve survival in stage IV disease.`,
    },
    {
      id: 'q14',
      question: `A 37-year-old woman has a 2 cm invasive carcinoma. Her mother had ovarian cancer at 48 and her sister breast cancer at 39. Genetic testing reveals a pathogenic BRCA1 mutation. Which statement is most accurate?`,
      options: [
        `Breast conservation is absolutely contraindicated in BRCA1 carriers`,
        `Her tumour is most likely to be ER-positive and low grade`,
        `Risk-reducing salpingo-oophorectomy should be delayed until after menopause`,
        `Bilateral mastectomy is a reasonable option, and risk-reducing salpingo-oophorectomy is advised after childbearing, usually by about 35–40 years`,
        `Annual mammography alone is sufficient surveillance of the other breast`,
      ],
      correctAnswer: 3,
      explanation: `BRCA1 carriers face high risks of a contralateral primary and of ovarian cancer. Many choose bilateral mastectomy, and risk-reducing salpingo-oophorectomy is recommended after childbearing, usually by about 35–40 years for BRCA1, which reduces ovarian cancer risk and mortality. Breast conservation is oncologically safe for the index cancer, so it is not absolutely contraindicated. BRCA1 tumours are typically triple-negative and high grade. Delaying oophorectomy until menopause forfeits benefit, and carriers need annual MRI with mammography.`,
    },
    {
      id: 'q15',
      question: `A 48-year-old woman has a 6 cm tumour with peau d'orange over the lower quadrant (less than a third of the breast skin), not fixed to the chest wall, and mobile ipsilateral axillary nodes. There are no distant metastases. What is the clinical stage?`,
      options: [
        `IIB (T3 N1 M0)`,
        `IIIA (T3 N1 M0)`,
        `IIIB (T4b N1 M0)`,
        `IIIC (T4d N1 M0)`,
        `IIIA (T4b N1 M0)`,
      ],
      correctAnswer: 2,
      explanation: `Skin oedema including peau d'orange, not meeting the clinical criteria for inflammatory cancer, makes the tumour T4b regardless of its size. Mobile ipsilateral level I–II nodes are N1. Any T4 with N0–N2 is stage IIIB. Classifying by size alone (T3 N1, stage IIIA) ignores the skin involvement; T3 N1 is IIIA, never IIB. T4d requires diffuse erythema and oedema over a third or more of the skin with rapid onset, and stage IIIC requires N3 disease.`,
    },
    {
      id: 'q16',
      question: `A 32-year-old woman has a rapidly enlarging, smooth, lobulated 8 cm breast mass. Core biopsy shows a fibroepithelial lesion with stromal overgrowth and increased stromal mitoses, consistent with a borderline phyllodes tumour. The axillary nodes are not palpable. What is the most appropriate operation?`,
      options: [
        `Modified radical mastectomy`,
        `Enucleation of the mass through a periareolar incision`,
        `Wide local excision with sentinel node biopsy`,
        `Neoadjuvant chemotherapy followed by mastectomy`,
        `Wide excision with a clear margin (or total mastectomy if the breast cannot be preserved), without axillary surgery`,
      ],
      correctAnswer: 4,
      explanation: `Phyllodes tumours are fibroepithelial lesions, not carcinomas, and rarely spread to lymph nodes, so axillary surgery (sentinel biopsy or dissection) is not indicated. They recur locally if shelled out, so enucleation is inadequate; wide excision with a clear margin, often quoted as about 1 cm, or total mastectomy for very large tumours in small breasts is the treatment. Modified radical mastectomy adds needless axillary morbidity, and chemotherapy has no established role for borderline phyllodes.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old man presents with a firm, painless 2.5 cm eccentric mass beneath the left areola with nipple retraction. Which is the most appropriate approach?`,
      options: [
        `Reassure him that this is gynaecomastia and review in 3 months`,
        `Triple assessment with core biopsy; if carcinoma, total mastectomy with axillary staging, tamoxifen if ER-positive, and genetic counselling`,
        `Wide local excision and breast radiotherapy as first choice`,
        `Aromatase inhibitor alone as the endocrine therapy of choice`,
        `Excision biopsy through a circumareolar incision as the first investigation`,
      ],
      correctAnswer: 1,
      explanation: `A firm, eccentric, painless mass with nipple retraction in an older man is suspicious for carcinoma; gynaecomastia is usually central, concentric, rubbery and often tender. Triple assessment with core biopsy comes first. Treatment is usually total mastectomy because the male breast is small, with axillary staging by nodal status. Tamoxifen is the endocrine therapy of choice in men; aromatase inhibitors alone are less effective because testicular oestrogen production continues. BRCA2 is the commonest germline cause, so genetic counselling is offered.`,
    },
    {
      id: 'q18',
      question: `During sentinel node biopsy with isosulfan blue dye, the anaesthetist reports a sudden fall in blood pressure, widespread urticaria and an oxygen saturation reading of 89% with normal airway pressures. What is the most likely explanation?`,
      options: [
        `Anaphylaxis to the blue dye, with the oximetry reading partly falsely lowered by the dye`,
        `Pneumothorax from the axillary dissection`,
        `Air embolism through an opened axillary vein`,
        `Local anaesthetic toxicity`,
        `Malignant hyperthermia`,
      ],
      correctAnswer: 0,
      explanation: `Isosulfan and patent blue cause allergic reactions, including anaphylaxis with hypotension and urticaria, in up to about 1% of patients. The dyes also interfere with pulse oximetry and produce falsely low saturation readings. Management is standard anaphylaxis treatment with intramuscular adrenaline and fluids. Pneumothorax would raise airway pressures and is unlikely in axillary surgery. Air embolism produces cardiovascular collapse without urticaria, and neither local anaesthetic toxicity nor malignant hyperthermia explains urticaria.`,
    },
    {
      id: 'q19',
      question: `A 58-year-old woman had a modified radical mastectomy with level I–II axillary dissection. Ten days after her drains were removed she returns with a soft, fluctuant, non-tender swelling under the flap. She is afebrile. What is the most appropriate management?`,
      options: [
        `Return to theatre for exploration and re-closure`,
        `Start intravenous antibiotics`,
        `Aseptic needle aspiration, repeated as necessary`,
        `Insert a large-bore open drain under local anaesthesia`,
        `Apply a tight compression bandage and ignore it`,
      ],
      correctAnswer: 2,
      explanation: `A soft, fluctuant, non-tender collection under the flap without fever is a seroma, the commonest complication after mastectomy and axillary dissection. Symptomatic seromas are managed by aseptic needle aspiration, repeated as needed, and most resolve. Re-exploration is unnecessary. Antibiotics are reserved for signs of infection. Open drains invite infection, and compression alone does not drain an established seroma; ignoring a large seroma can delay adjuvant therapy and cause flap problems.`,
    },
    {
      id: 'q20',
      question: `A 39-year-old woman with a 5 cm ER-negative, HER2-negative tumour in a medium-sized breast wants to keep her breast. There is no nodal involvement on ultrasound. What is the best approach to allow breast conservation?`,
      options: [
        `Primary wide local excision without systemic therapy`,
        `Tamoxifen for 6 months before surgery`,
        `Radiotherapy first to shrink the tumour`,
        `Place a clip in the tumour, give neoadjuvant chemotherapy, then plan excision on the residual tumour`,
        `Mastectomy, as breast conservation is impossible for tumours over 5 cm`,
      ],
      correctAnswer: 3,
      explanation: `Neoadjuvant chemotherapy is standard for triple-negative tumours of this size and can downstage the tumour enough to permit breast conservation (NSABP B-18 and B-27 showed more breast conservation with equivalent survival). A clip is essential because triple-negative tumours often respond completely. Primary excision of 5 cm in a medium breast risks poor cosmesis and positive margins. Tamoxifen is ineffective in ER-negative disease, preoperative radiotherapy is not standard, and size alone is not an absolute bar to conservation.`,
    },
    {
      id: 'q21',
      question: `A woman's core biopsy reports invasive carcinoma with ER 0%, PR 0% and HER2 2+ on immunohistochemistry. What is the most appropriate next step before deciding on systemic therapy?`,
      options: [
        `Classify the tumour as triple-negative and treat accordingly`,
        `Classify the tumour as HER2-positive and start trastuzumab`,
        `Request in situ hybridisation (ISH) for HER2 gene amplification`,
        `Repeat the immunohistochemistry on a new biopsy only`,
        `Request Ki-67 to decide HER2 status`,
      ],
      correctAnswer: 2,
      explanation: `HER2 2+ on immunohistochemistry is equivocal. ASCO/CAP guidance requires reflex in situ hybridisation to detect HER2 gene amplification: if amplified, the tumour is HER2-positive and anti-HER2 therapy is indicated; if not, it is HER2-negative (and here triple-negative). Labelling it triple-negative or HER2-positive without ISH risks withholding or wasting trastuzumab. A repeat biopsy for IHC alone is unnecessary when ISH can be done on the existing tissue, and Ki-67 measures proliferation, not HER2.`,
    },
    {
      id: 'q22',
      question: `A 78-year-old woman with heart failure (ECOG 3) has a 3 cm strongly ER-positive, HER2-negative breast cancer with clinically negative nodes. She declines general anaesthesia. Which is the most appropriate treatment?`,
      options: [
        `Modified radical mastectomy under general anaesthesia`,
        `Anthracycline-based chemotherapy`,
        `Whole-breast radiotherapy alone`,
        `Tamoxifen with ovarian suppression`,
        `Primary endocrine therapy with an aromatase inhibitor, monitoring response clinically`,
      ],
      correctAnswer: 4,
      explanation: `For frail elderly women with strongly ER-positive tumours who are unfit for or decline surgery, primary endocrine therapy with an aromatase inhibitor gives worthwhile disease control, though local control is less durable than with surgery; response is monitored and wide excision under local anaesthesia remains an option if the tumour progresses. General anaesthesia was declined, and her cardiac status makes it risky. Anthracyclines are cardiotoxic and inappropriate. Radiotherapy alone is inferior, and ovarian suppression is meaningless after menopause.`,
    },
    {
      id: 'q23',
      question: `A 44-year-old woman in a district hospital has a 2.5 cm cancer suitable for breast conservation. The nearest radiotherapy centre is 400 km away, and she says she cannot afford travel or accommodation for several weeks of treatment. Which advice is most appropriate?`,
      options: [
        `Recommend mastectomy with axillary staging, explaining that breast conservation without radiotherapy carries a high local recurrence rate`,
        `Perform wide local excision and omit radiotherapy, as survival is the same`,
        `Perform wide local excision and rely on tamoxifen instead of radiotherapy`,
        `Defer surgery until she can arrange radiotherapy`,
        `Perform quadrantectomy without radiotherapy, as wider excision makes radiotherapy unnecessary`,
      ],
      correctAnswer: 0,
      explanation: `Radiotherapy is an essential component of breast-conserving therapy; without it in-breast recurrence was about 39% at 20 years in NSABP B-06. If she cannot realistically receive radiotherapy, mastectomy with axillary staging offers equivalent survival with reliable local control. Omitting radiotherapy is evidence-based only in selected women aged about 65–70 or older with small ER-positive tumours. Tamoxifen does not replace radiotherapy at her age, delay is harmful, and quadrantectomy without radiotherapy still leaves an unacceptable recurrence risk.`,
    },
    {
      id: 'q24',
      question: `A 45-year-old woman with locally advanced cancer is to have a mastectomy after neoadjuvant chemotherapy and asks about reconstruction. The MDT advises that post-mastectomy radiotherapy is certain. She has a moderate amount of lower abdominal tissue. Which reconstructive approach is most appropriate?`,
      options: [
        `Immediate direct-to-implant reconstruction`,
        `Delayed (or delayed-immediate) reconstruction, favouring autologous tissue such as a DIEP or latissimus dorsi flap after radiotherapy`,
        `Immediate nipple-sparing mastectomy with implant reconstruction`,
        `No reconstruction should ever be offered after radiotherapy`,
        `Immediate pedicled TRAM flap irradiated in place as the preferred option`,
      ],
      correctAnswer: 1,
      explanation: `Radiotherapy damages implants, causing capsular contracture and failure, and can shrink and harden flaps. When post-mastectomy radiotherapy is certain, many teams prefer delayed or delayed-immediate reconstruction, using autologous tissue such as a DIEP or latissimus dorsi flap, which tolerates irradiated fields best. Direct-to-implant reconstruction carries a high failure rate after radiotherapy. Nipple-sparing mastectomy is inappropriate in locally advanced disease. Reconstruction remains possible after radiotherapy, and irradiating an immediate flap risks fibrosis and shrinkage.`,
    },
    {
      id: 'q25',
      question: `Which landmark trial showed that, in clinically node-negative women, sentinel node biopsy followed by axillary dissection only if the sentinel node was positive gave the same overall survival as routine axillary dissection?`,
      options: [
        `NSABP B-06`,
        `ACOSOG Z0011`,
        `AMAROS`,
        `NSABP B-32`,
        `NSABP B-18`,
      ],
      correctAnswer: 3,
      explanation: `NSABP B-32 randomised clinically node-negative women to sentinel node biopsy plus axillary dissection or sentinel node biopsy alone with dissection only if positive, and found no difference in overall survival, disease-free survival or regional control. B-06 compared lumpectomy with or without radiotherapy against mastectomy. Z0011 addressed women with one or two positive sentinel nodes. AMAROS compared axillary radiotherapy with dissection for positive sentinel nodes, and B-18 compared preoperative with postoperative chemotherapy.`,
    },
  ],
};

export default article;
