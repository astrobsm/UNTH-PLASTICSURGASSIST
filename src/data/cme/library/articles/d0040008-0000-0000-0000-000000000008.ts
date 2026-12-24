import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Breast Cancer: Diagnosis, Staging and Surgical Management`,

  overview: `Breast cancer is the commonest cancer in women worldwide and the commonest cancer in Nigerian women. In high-income countries most women now present with small, screen-detected or early symptomatic tumours, are treated with breast-conserving surgery, sentinel node biopsy and tailored systemic therapy, and the large majority survive. In Nigeria and most of sub-Saharan Africa the picture is different: women present younger, frequently with large, fungating or fixed tumours and matted axillary nodes, often after months of delay spent with traditional or faith healers, and a large proportion already have locally advanced or metastatic disease. Survival is correspondingly lower. The surgeon in Enugu therefore needs two skill sets at once: the modern, de-escalated, evidence-based approach to early breast cancer, and the pragmatic management of locally advanced disease with limited radiotherapy, limited access to receptor testing and expensive targeted drugs.

Surgery remains the cornerstone of curative treatment, but it is no longer planned in isolation. Every decision, from the type of biopsy to the extent of axillary surgery, depends on the tumour stage, its biology (oestrogen receptor, progesterone receptor and HER2 status, grade and proliferation), the patient's wishes and the radiotherapy and systemic therapy that will follow. The multidisciplinary team (surgeon, radiologist, pathologist, medical and radiation oncologists, plastic surgeon, breast care nurse and palliative care) is the unit of care.

This lecture follows the patient from presentation to follow-up. It begins with definitions, epidemiology and risk factors, the applied anatomy of the breast and axilla, and the pathology and molecular classification of breast cancer. It then covers clinical assessment, triple assessment with BI-RADS and core biopsy, and staging by the AJCC eighth edition TNM system. The core of the lecture is surgical: the treatment algorithm, breast-conserving surgery and margins, oncoplastic techniques, mastectomy and its variants, breast reconstruction, and the modern management of the axilla built on the NSABP B-32, ACOSOG Z0011 and AMAROS trials. Systemic therapy and radiotherapy are covered as far as the surgeon must understand them to sequence treatment. The final sections deal with locally advanced, inflammatory and metastatic disease, complications, special groups (pregnancy, the elderly, young women, men and carriers of BRCA mutations), prognosis and follow-up, and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe the epidemiology of breast cancer globally and in Nigeria, and list its major risk factors, including hereditary syndromes.`,
    `Apply the applied anatomy of the breast and axilla, including the levels of axillary nodes and the nerves at risk, to safe breast and axillary surgery.`,
    `Classify breast cancer by histology, grade, receptor status and surrogate molecular subtype, and explain how each guides treatment.`,
    `Conduct triple assessment, interpret BI-RADS categories and choose the appropriate biopsy technique.`,
    `Stage breast cancer with the AJCC eighth edition TNM system and select staging investigations appropriate to the clinical stage.`,
    `Select patients for breast-conserving surgery or mastectomy, explain margin standards and outline the principles of oncoplastic surgery and reconstruction.`,
    `Manage the axilla using evidence from NSABP B-32, ACOSOG Z0011 and AMAROS, including after neoadjuvant chemotherapy.`,
    `Sequence surgery with neoadjuvant and adjuvant chemotherapy, endocrine therapy, HER2-directed therapy and radiotherapy.`,
    `Manage locally advanced, inflammatory and metastatic breast cancer, the complications of breast surgery, and breast cancer in pregnancy, the elderly and men.`,
    `Adapt the management of breast cancer to a resource-limited setting without abandoning its oncological principles.`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Risk Factors`,
      content: `Breast cancer is a malignant neoplasm arising from the epithelium of the terminal duct lobular unit of the breast. **Invasive (infiltrating) carcinoma** has breached the basement membrane and can metastasise; **carcinoma in situ** (ductal carcinoma in situ, DCIS) is confined within the basement membrane and cannot metastasise, although it is a non-obligate precursor of invasive cancer. **Early breast cancer** is disease confined to the breast with or without mobile ipsilateral axillary nodes that can be removed surgically at the outset (broadly stages I, IIA, IIB and T3N1). **Locally advanced breast cancer** (LABC) is large or fixed disease without distant metastases: tumours involving skin or chest wall, fixed or matted axillary nodes, or infraclavicular, internal mammary or supraclavicular nodes (broadly stage III). **Metastatic (advanced) breast cancer** has spread beyond the regional nodes (stage IV).`,
      subsections: [
        {
          title: `Global burden`,
          content: `Breast cancer is the most frequently diagnosed cancer in women worldwide. GLOBOCAN estimates for 2022 were about 2.3 million new cases and about 670,000 deaths. Incidence is highest in high-income countries, where the lifetime risk for a woman is about one in eight, but mortality relative to incidence is far higher in low- and middle-income countries, reflecting late presentation and incomplete treatment rather than biology alone. Mortality has fallen steadily in high-income countries since the late 1980s through earlier diagnosis (including screening) and effective adjuvant systemic therapy.

About 1% of breast cancers occur in men.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Population-based cancer registries in Nigeria report breast cancer as the commonest cancer in women, and its incidence is rising with urbanisation, later and fewer pregnancies, shorter breastfeeding, obesity and longer life expectancy. Recurrent features of Nigerian and West African series are:

- **Younger age at presentation:** the mean age is commonly about a decade younger than in Europe and North America, partly because the population is young.
- **Late presentation:** most hospital series report that the majority of patients present with stage III or IV disease, often with ulcerated tumours.
- **Long delays:** patient delay (fear, stigma, cost, belief in spiritual or herbal treatment) and system delay (referral, biopsy, pathology turnaround) both contribute.
- **Aggressive biology in a substantial proportion:** many series report higher proportions of high-grade and triple-negative tumours than in European populations, although rates vary widely between studies and receptor testing quality has been inconsistent.
- **Hereditary disease:** a large multicentre study of Nigerian women with breast cancer found inherited mutations in breast cancer susceptibility genes (most often BRCA1 and BRCA2) in roughly one in seven patients, a higher proportion than usually reported in unselected Western patients.
- **Incomplete treatment:** abandonment of chemotherapy, inability to afford trastuzumab, and long waits for radiotherapy are common, and they lower survival in their own right.`,
        },
        {
          title: `Risk factors`,
          content: `Most risk factors act through lifetime exposure to oestrogen or through inherited susceptibility.

| Category | Risk factor | Comment |
|---|---|---|
| Demographic | Female sex, increasing age | Age is the strongest single risk factor |
| Genetic | BRCA1, BRCA2, TP53 (Li–Fraumeni), PTEN (Cowden), PALB2, CHEK2, ATM | Autosomal dominant; often young onset, bilateral |
| Family history | First-degree relative, especially if young or bilateral | Risk rises with number of affected relatives |
| Reproductive | Early menarche, late menopause, nulliparity, first pregnancy after 30 years, not breastfeeding | Prolonged unopposed oestrogen exposure |
| Hormonal | Combined HRT, possibly combined oral contraceptives (small, reversible) | Risk falls after stopping |
| Lifestyle | Postmenopausal obesity, alcohol, physical inactivity | Modifiable |
| Breast | Previous breast cancer, atypical hyperplasia, LCIS, dense breasts | Markers of increased risk |
| Radiation | Mantle radiotherapy for lymphoma in youth | Very high risk; screen early |

Breastfeeding, multiparity, early first pregnancy and physical activity are protective.`,
        },
        {
          title: `Screening, risk assessment and risk reduction`,
          content: `**Population screening** by mammography reduces breast cancer mortality in women invited for screening; the UK Independent Panel (2012) estimated a relative reduction of about 20%, at the cost of some overdiagnosis. Programmes differ: the UK screens women aged 50–70 years every three years, while the US Preventive Services Task Force (2024) recommends mammography every two years from 40 to 74 years. Nigeria has no organised mammographic screening programme; the realistic strategy is breast awareness and clinical breast examination by trained health workers, aimed at downstaging (finding cancers when smaller), with prompt access to diagnosis.

**Women at increased risk** (strong family history, known mutation, previous chest irradiation, atypical hyperplasia or LCIS) are identified by history and risk models (for example the Tyrer–Cuzick or CanRisk/BOADICEA models) and referred for genetic counselling where available. Options are:

- **Enhanced surveillance:** earlier and more frequent imaging; annual MRI from about 30 years for BRCA carriers in high-income settings.
- **Chemoprevention:** tamoxifen (pre- or postmenopausal) or an aromatase inhibitor such as anastrozole (postmenopausal) for five years reduces the incidence of ER-positive breast cancer by roughly a third to a half in high-risk women (NSABP P-1, IBIS-I, IBIS-II); it does not reduce ER-negative cancer.
- **Risk-reducing surgery:** bilateral mastectomy and salpingo-oophorectomy for mutation carriers (see Special Groups).`,
        },
      ],
    },
    {
      title: `Applied Surgical Anatomy of the Breast and Axilla`,
      content: `The adult female breast is a modified apocrine sweat gland lying in the superficial fascia of the anterior chest wall. It extends vertically from the second to the sixth rib and horizontally from the lateral sternal border to the mid-axillary line. Its upper outer quadrant extends into the axilla as the **axillary tail of Spence**, which pierces the deep fascia; this quadrant contains the most glandular tissue and is the commonest site of cancer. About two-thirds of the breast lies on pectoralis major and the rest on serratus anterior and the upper rectus sheath. The **retromammary space** of loose areolar tissue separates the breast from the pectoral fascia and allows the breast to move; fixation of a tumour to muscle is tested by contracting the pectoralis.

The gland consists of 15–20 lobes, each drained by a lactiferous duct opening on the nipple. **Cooper's suspensory ligaments** run from the deep fascia to the dermis; tumour infiltration shortens them, producing skin dimpling and tethering. Obstruction of dermal lymphatics causes oedema between the anchored hair follicles, giving **peau d'orange**. Involvement of the ducts behind the nipple causes nipple retraction.`,
      subsections: [
        {
          title: `Blood supply and venous drainage`,
          content: `- **Internal thoracic (mammary) artery:** perforating branches through the second to fourth intercostal spaces supply the medial half; the second and third perforators are large and must be controlled during mastectomy, and they are recipient vessels in free flap reconstruction.
- **Lateral thoracic artery** and the pectoral branches of the **thoracoacromial artery:** supply the lateral and upper breast.
- **Posterior intercostal arteries:** lateral branches supply the deep lateral breast.

Veins follow the arteries. Drainage through the intercostal veins into the vertebral venous plexus (Batson's plexus) explains spread to the vertebrae, pelvis and skull without lung involvement.`,
        },
        {
          title: `Lymphatic drainage and axillary levels`,
          content: `About 75% of breast lymph drains to the axillary nodes, most of the rest to the internal mammary nodes along the internal thoracic vessels, and a little to posterior intercostal nodes. Any quadrant can drain to either basin, but medial and central tumours more often drain to the internal mammary chain. The subareolar plexus of Sappey links the breast lymphatics, which is why injection of tracer beneath the areola maps the sentinel node.

Axillary nodes are described surgically by their relation to pectoralis minor (Berg levels):

| Level | Position | Nodes included |
|---|---|---|
| I | Lateral to (below) the lateral border of pectoralis minor | Anterior (pectoral), posterior (subscapular) and lateral (humeral) groups |
| II | Behind pectoralis minor | Central nodes and the interpectoral (Rotter's) nodes |
| III | Medial to (above) the medial border of pectoralis minor | Apical (infraclavicular) nodes |

Spread is usually orderly from level I to II to III; skip metastases to level III alone are uncommon. A standard axillary lymph node dissection removes levels I and II.`,
        },
        {
          title: `Nerves at risk in axillary surgery`,
          content: `| Nerve | Course | Effect of injury |
|---|---|---|
| Long thoracic nerve (C5–C7) | Vertically on the medial wall of the axilla, on serratus anterior, behind the midaxillary line | Winging of the scapula; weak arm elevation |
| Thoracodorsal nerve (C6–C8) | With the thoracodorsal vessels on the posterior wall to latissimus dorsi | Weak adduction and internal rotation; loss of a latissimus dorsi flap option |
| Medial pectoral nerve | Pierces pectoralis minor to supply both pectoral muscles | Atrophy of the lower pectoralis major |
| Lateral pectoral nerve | Medial to pectoralis minor, supplying pectoralis major | Atrophy of the upper pectoralis major |
| Intercostobrachial nerve (T2) | Crosses the axilla transversely to the medial upper arm | Numbness or pain of the inner arm and axilla (commonest nerve complaint) |

The **axillary vein** marks the upper limit of a standard dissection; dissection above it risks the brachial plexus and causes severe lymphoedema.`,
        },
      ],
    },
    {
      title: `Pathology and Molecular Classification`,
      content: `Breast cancer is a group of diseases with different natural histories. The pathology report determines treatment as much as the stage does, and the surgeon must be able to read it.`,
      subsections: [
        {
          title: `Histological types`,
          content: `| Type | Approximate frequency | Features |
|---|---|---|
| Invasive carcinoma of no special type (ductal) | About 70–80% | Hard, gritty, stellate mass; graded by Nottingham system |
| Invasive lobular carcinoma | About 10–15% | Single-file cells, loss of E-cadherin; often multifocal and bilateral; poorly seen on mammography; spreads to peritoneum, ovaries, meninges |
| Tubular, cribriform, mucinous | Uncommon | Usually low grade, ER positive, good prognosis |
| Medullary-pattern (now grouped with no special type) | Uncommon | Well circumscribed, lymphocytic infiltrate; associated with BRCA1 |
| Metaplastic carcinoma | Rare | Often triple negative, chemoresistant |
| Inflammatory carcinoma | 1–5% | A clinical diagnosis (dermal lymphatic tumour emboli are typical but not required) |
| Paget's disease of the nipple | 1–3% | Eczema-like nipple change; nearly always an underlying DCIS or invasive cancer |

**Nottingham (Elston–Ellis) grade** scores tubule formation, nuclear pleomorphism and mitotic count (each 1–3): total 3–5 is grade 1, 6–7 grade 2, 8–9 grade 3.`,
        },
        {
          title: `Carcinoma in situ`,
          content: `**DCIS** is a proliferation of malignant epithelial cells within the ducts. It usually presents as microcalcification on screening mammography, less often as a mass, nipple discharge or Paget's disease. It is graded (low, intermediate, high), and high-grade comedo DCIS behaves most aggressively. Treatment is surgical excision with clear margins (at least 2 mm is the consensus for DCIS treated by breast conservation with whole-breast radiotherapy), usually followed by radiotherapy; mastectomy is needed for extensive disease. Axillary staging is not needed for DCIS treated by wide excision, but sentinel node biopsy is performed with mastectomy for DCIS, because a later sentinel node procedure is impossible if invasion is found in the specimen. Tamoxifen reduces recurrence in ER-positive DCIS.

**Lobular carcinoma in situ** (LCIS) is a marker of increased risk in both breasts rather than a direct precursor; classical LCIS does not need clear margins, but pleomorphic LCIS is managed like DCIS.`,
        },
        {
          title: `Receptors and surrogate subtypes`,
          content: `Every invasive cancer should be tested by immunohistochemistry (IHC) for oestrogen receptor (ER), progesterone receptor (PR) and HER2, ideally on the core biopsy so that treatment can be planned before surgery. Under ASCO/CAP guidance a tumour is ER positive if 1% or more of tumour nuclei stain (1–10% is reported as low positive). HER2 is positive with IHC 3+; IHC 2+ is equivocal and needs in situ hybridisation (ISH) for gene amplification; IHC 0 or 1+ is negative. Tumours scoring IHC 1+, or 2+ without amplification, are now called **HER2-low**; this does not change early breast cancer treatment, but it makes metastatic disease eligible for the antibody–drug conjugate trastuzumab deruxtecan (DESTINY-Breast04). Ki-67 measures proliferation. Fixation matters: delay to formalin of more than an hour, or under-fixation, produces false-negative receptor results, a recognised problem in many African laboratories.

Gene expression profiling defined intrinsic subtypes; in practice IHC surrogates are used:

| Surrogate subtype | Typical IHC profile | Behaviour | Main systemic therapy |
|---|---|---|---|
| Luminal A-like | ER+, PR high, HER2 negative, low Ki-67, low grade | Indolent, late recurrences | Endocrine therapy; chemotherapy rarely |
| Luminal B-like (HER2 negative) | ER+, HER2 negative, high Ki-67 or low PR, higher grade | Intermediate | Endocrine therapy, often chemotherapy |
| Luminal B-like (HER2 positive) | ER+, HER2 positive | Intermediate to aggressive | Chemotherapy, trastuzumab, endocrine therapy |
| HER2-enriched (non-luminal) | ER and PR negative, HER2 positive | Aggressive, chemosensitive | Chemotherapy with trastuzumab (and pertuzumab) |
| Triple negative | ER, PR and HER2 negative | Aggressive, early visceral and brain recurrence; BRCA1-associated | Chemotherapy; immunotherapy and PARP inhibitors in selected cases |

Multigene assays (for example Oncotype DX) refine the chemotherapy decision in ER-positive, HER2-negative disease in high-income settings but are rarely available locally.`,
        },
      ],
    },
    {
      title: `Clinical Presentation and Examination`,
      content: `Most patients in Nigeria present with a breast lump, often painless and noticed while bathing. Other presentations are nipple retraction, bloody nipple discharge, skin changes, an eczematous nipple, an axillary mass, symptoms of metastasis (bone pain, breathlessness, jaundice, headache) or a fungating, bleeding, foul-smelling ulcer.`,
      subsections: [
        {
          title: `History`,
          content: `- Duration and rate of growth of the lump, pain, discharge and skin change.
- Symptoms of metastases: bone pain, pathological fracture, back pain with leg weakness (cord compression), cough, breathlessness, pleuritic pain, right upper quadrant pain, jaundice, weight loss, headache, vomiting, seizures.
- Menstrual and reproductive history: menarche, menopause, parity, age at first birth, breastfeeding, hormonal contraception and HRT, and the possibility of pregnancy.
- Family history of breast, ovarian, prostate or pancreatic cancer and the ages at diagnosis, to identify possible hereditary disease.
- Previous breast disease, biopsies or chest irradiation.
- Treatment already received, including herbal applications or incisions by traditional healers.
- Performance status, comorbidity (diabetes, hypertension, cardiac disease that may affect anthracycline or trastuzumab use), social support and financial capacity, which in this setting shape what is achievable.`,
        },
        {
          title: `Examination`,
          content: `Examine both breasts, both axillae and the supraclavicular fossae with a chaperone present, first with the patient sitting with hands on hips and arms raised (to show asymmetry, dimpling and tethering), then lying with the arm behind the head.

- **The lump:** site (quadrant or clock position and distance from the nipple), size in two dimensions with calipers, shape, consistency, surface, margins, and fixity to skin (pinch test) and to pectoralis major (move the lump with the muscle relaxed and contracted against hips).
- **Skin:** dimpling, peau d'orange, erythema, ulceration, satellite nodules.
- **Nipple:** recent retraction, deviation, discharge, Paget's change.
- **Axilla:** examine each axilla with the patient's arm supported, palpating the anterior, medial, posterior, lateral walls and apex; note size, number, matting and fixity.
- **Supraclavicular and cervical nodes**, the contralateral breast and axilla.
- **Systemic:** chest (effusion), liver, spine tenderness, neurological deficit, and arm oedema.

Clinical assessment of the axilla is unreliable: about a third of clinically negative axillae contain metastases, and palpable nodes are sometimes reactive.`,
        },
      ],
    },
    {
      title: `Triple Assessment and Staging`,
      content: `Every new breast lump is evaluated by **triple assessment**: clinical examination, imaging (mammography and/or ultrasound) and tissue sampling, preferably image-guided core needle biopsy. Each limb is scored (for example P1–P5 clinical, M1–M5 or U1–U5 imaging, B1–B5 core). The combination has a very high sensitivity, and the key rule is **concordance**: if any one limb is suspicious and the others are not, the discrepancy must be resolved, usually by repeat biopsy or excision, and never ignored.`,
      subsections: [
        {
          title: `Mammography and BI-RADS`,
          content: `Mammography (craniocaudal and mediolateral oblique views) is the main imaging test from about 35–40 years of age; dense breasts in young women reduce its sensitivity, and ultrasound is the first test below that age. Signs of malignancy are a spiculated or irregular mass, clustered pleomorphic or linear branching microcalcifications, architectural distortion and asymmetry. Digital breast tomosynthesis improves detection in dense breasts.

| BI-RADS category | Meaning | Management |
|---|---|---|
| 0 | Incomplete | Further imaging needed |
| 1 | Negative | Routine screening |
| 2 | Benign | Routine screening |
| 3 | Probably benign (malignancy likelihood 2% or less) | Short-interval follow-up, or biopsy if a palpable lump or anxious patient |
| 4 (4A, 4B, 4C) | Suspicious (above 2% to below 95%) | Biopsy |
| 5 | Highly suggestive of malignancy (95% or more) | Biopsy |
| 6 | Known biopsy-proven malignancy | Definitive treatment |

A suspicious clinical lump is biopsied whatever the mammogram shows.`,
        },
        {
          title: `Ultrasound and MRI`,
          content: `**Ultrasound** distinguishes cystic from solid lesions, characterises masses (malignant features are taller-than-wide orientation, irregular or angular margins, posterior acoustic shadowing and an echogenic halo), measures tumour size, guides biopsy and assesses the axilla. Axillary ultrasound with core biopsy or fine-needle aspiration of morphologically abnormal nodes (cortical thickening, loss of the fatty hilum) identifies many node-positive patients before surgery, allowing them to proceed directly to axillary treatment and sparing them a sentinel node procedure.

**Magnetic resonance imaging** has the highest sensitivity but lower specificity. Its accepted uses are screening of very high-risk women (BRCA carriers, prior mantle irradiation), occult primary presenting with axillary nodes, assessing extent in lobular cancer or where mammography and ultrasound disagree on size, assessing response to neoadjuvant chemotherapy, and evaluating implants. Routine preoperative MRI has not been shown to reduce reoperation or recurrence and increases mastectomy rates.`,
        },
        {
          title: `Tissue diagnosis`,
          content: `- **Core needle biopsy** (14G, several cores, ideally image-guided) is the standard. It distinguishes invasive from in situ cancer, gives the histological type and grade, and provides tissue for ER, PR and HER2 testing before treatment.
- **Vacuum-assisted biopsy** samples microcalcifications and small lesions more completely.
- **Fine-needle aspiration cytology** is cheap and quick and remains useful for cysts and axillary nodes, but it cannot distinguish in situ from invasive cancer and receptor testing on cytology is unreliable. In settings without core needles, a positive FNA allows planning, but a core should be obtained before neoadjuvant therapy.
- **Incisional biopsy** of a large or ulcerated tumour is acceptable when core needles are unavailable; place it where the mastectomy will excise it.
- **Excision biopsy** should be avoided as a diagnostic step for suspected cancer: it usually leaves involved margins, distorts later surgery and delays definitive treatment.
- **Punch biopsy** of skin confirms Paget's disease or dermal involvement.

Place a radio-opaque marker clip in the tumour (and in a biopsy-proven node) before neoadjuvant therapy so that the site can be found if it responds completely.`,
        },
        {
          title: `TNM categories`,
          content: `Breast cancer is staged by the AJCC/UICC TNM system (eighth edition). The AJCC eighth edition introduced prognostic stage groups that incorporate grade, ER, PR and HER2 status (and, where used, a multigene score); the **anatomic stage groups** remain the basis for teaching and are used where biomarker testing is unavailable.

| Category | Definition |
|---|---|
| Tis | DCIS (or Paget's disease without an underlying tumour) |
| T1 | Tumour 20 mm or less (T1mi 1 mm or less; T1a over 1–5 mm; T1b over 5–10 mm; T1c over 10–20 mm) |
| T2 | Tumour over 20 mm up to 50 mm |
| T3 | Tumour over 50 mm |
| T4a | Extension to the chest wall (invasion of pectoralis alone does not count) |
| T4b | Skin ulceration, satellite skin nodules or skin oedema (including peau d'orange) not meeting inflammatory criteria |
| T4c | Both T4a and T4b |
| T4d | Inflammatory carcinoma |
| cN1 | Movable ipsilateral level I and II axillary nodes |
| cN2a | Ipsilateral level I and II nodes fixed to one another (matted) or to other structures |
| cN2b | Ipsilateral internal mammary nodes without axillary nodes |
| cN3a | Ipsilateral infraclavicular (level III) nodes |
| cN3b | Ipsilateral internal mammary and axillary nodes |
| cN3c | Ipsilateral supraclavicular nodes |
| M1 | Distant metastases (contralateral axillary nodes count as M1) |

Pathological nodal staging counts involved nodes: isolated tumour cells (0.2 mm or less) are pN0(i+); micrometastases (over 0.2 mm to 2 mm) are pN1mi; 1–3 nodes pN1a; 4–9 nodes pN2a; 10 or more nodes pN3a.`,
        },
        {
          title: `Anatomic stage groups`,
          content: `| Stage | TNM |
|---|---|
| 0 | Tis N0 M0 |
| IA | T1 N0 M0 |
| IB | T0–T1 N1mi M0 |
| IIA | T0–T1 N1 M0; T2 N0 M0 |
| IIB | T2 N1 M0; T3 N0 M0 |
| IIIA | T0–T2 N2 M0; T3 N1–N2 M0 |
| IIIB | T4 N0–N2 M0 |
| IIIC | Any T N3 M0 |
| IV | Any T any N M1 |

Note that supraclavicular node involvement is regional (N3c, stage IIIC) and treated with curative intent, not stage IV.`,
        },
        {
          title: `Staging investigations`,
          content: `Systemic staging is not needed in asymptomatic stage I and most stage II disease because the yield is very low and false positives cause harm and delay. It is indicated for clinical stage III disease, T3 or node-positive disease being considered for neoadjuvant therapy, inflammatory cancer, symptoms or signs of metastasis, and abnormal liver function tests or raised alkaline phosphatase.

- **Baseline tests for all:** full blood count, urea, electrolytes and creatinine, liver function tests, calcium, and pregnancy test in women of childbearing age.
- **High-income standard for stage III:** CT of chest, abdomen and pelvis and an isotope bone scan, or PET-CT.
- **Pragmatic minimum in limited settings:** chest radiograph, abdominal ultrasound (liver), and plain radiographs of painful bones or a bone scan where available.
- **Cardiac assessment:** echocardiography before anthracyclines or trastuzumab where available.
- **Tumour markers** (CA 15-3, CEA) have no role in diagnosis or staging of early disease.`,
        },
      ],
    },
    {
      title: `The Multidisciplinary Treatment Algorithm`,
      content: `Treatment is planned at a multidisciplinary team meeting once the core biopsy, receptor status and staging are available, and the plan is discussed with the patient. The aims are cure where possible, the least morbid treatment that achieves local control, and a good cosmetic and psychological outcome.`,
      subsections: [
        {
          title: `Early operable breast cancer`,
          content: `1. Confirm the diagnosis by core biopsy with ER, PR and HER2 status; image the axilla with ultrasound and biopsy suspicious nodes.
2. Decide whether neoadjuvant systemic therapy is preferable. It is favoured for HER2-positive and triple-negative tumours of T2 size or larger or node-positive disease (response guides further therapy), and for any tumour too large for good breast conservation where downstaging would allow it.
3. If surgery comes first, choose breast-conserving surgery or mastectomy (with or without reconstruction) on tumour size relative to breast size, multicentricity, access to radiotherapy, genetic status and patient preference.
4. Stage the axilla: sentinel node biopsy for clinically and sonographically node-negative patients; axillary treatment for biopsy-proven node-positive disease.
5. Plan adjuvant therapy on the final pathology: chemotherapy, HER2-directed therapy, endocrine therapy, and radiotherapy to the breast or chest wall and regional nodes.`,
        },
        {
          title: `Locally advanced and metastatic disease`,
          content: `For **locally advanced (stage III) and inflammatory disease**, the sequence is neoadjuvant systemic therapy, then surgery (usually modified radical mastectomy), then radiotherapy, then completion of systemic and endocrine therapy. Primary surgery in inoperable LABC rarely achieves clear margins and should be avoided except for palliation.

For **metastatic disease**, systemic therapy is the main treatment, chosen by receptor status, and the aim is prolonged survival with good quality of life. Surgery of the primary has a limited role (see the section on advanced disease).

| Clinical situation | Usual first treatment |
|---|---|
| T1–T2, cN0, any subtype (small) | Surgery first |
| HER2+ or triple negative, T2 or larger or node positive | Neoadjuvant chemotherapy with HER2-directed therapy if HER2+ |
| ER+ HER2−, operable, suitable for BCS | Surgery first |
| Large tumour relative to breast, wishes to conserve | Neoadjuvant chemotherapy (or endocrine therapy in postmenopausal ER+) |
| Stage III or inflammatory | Neoadjuvant chemotherapy, then mastectomy and radiotherapy |
| Stage IV | Systemic therapy; local treatment for symptoms |
| Frail elderly, ER+ | Primary endocrine therapy or surgery under local anaesthesia |`,
        },
      ],
    },
    {
      title: `Breast-Conserving Surgery`,
      content: `Breast-conserving surgery (BCS, wide local excision, lumpectomy) followed by whole-breast radiotherapy gives overall survival equal to mastectomy for suitable early breast cancer. This was established by NSABP B-06 in the United States and the Milan trial of Veronesi, both with 20-year follow-up published in 2002, and confirmed by meta-analysis. Radiotherapy is an integral part of breast conservation: without it the ipsilateral recurrence rate is several times higher, and the Early Breast Cancer Trialists' meta-analysis showed that preventing local recurrence also reduces breast cancer mortality.`,
      subsections: [
        {
          title: `Patient selection`,
          content: `The question is whether the tumour can be removed with clear margins and an acceptable cosmetic result, and whether radiotherapy can be given.

| Indications for mastectomy rather than BCS | Comment |
|---|---|
| Large tumour relative to breast size | Poor cosmesis; consider neoadjuvant therapy or oncoplastic surgery |
| Multicentric disease (separate quadrants) | Multifocal disease in one quadrant can often be conserved |
| Diffuse malignant microcalcification | Cannot be cleared |
| Persistently positive margins after re-excision | |
| Radiotherapy contraindicated or unavailable | Previous chest wall irradiation, pregnancy (first trimester), some connective tissue diseases, no realistic access |
| Inflammatory carcinoma | Mastectomy after neoadjuvant therapy |
| Patient preference, or high-risk gene carrier choosing risk reduction | Informed choice |

Young age, a central tumour, lobular histology and BRCA carriage are **not** absolute contraindications.`,
        },
        {
          title: `Technique of wide local excision`,
          content: `1. Localise impalpable lesions preoperatively with an ultrasound- or mammography-guided wire, a radioactive seed, a magnetic seed or skin marking under ultrasound.
2. Place the incision over the tumour, curvilinear along Langer's lines in the upper breast and radial in the lower breast, or circumareolar where the tumour is near the areola; plan it so that a mastectomy incision can incorporate it later.
3. Excise the tumour with a rim of normal tissue (about 1 cm is a practical aim, not a requirement), down to the pectoral fascia for deep tumours; avoid excessive skin excision unless the skin is involved.
4. Orient the specimen with sutures (for example short superior, long lateral) or clips, and ink the margins; send for specimen radiography if the lesion was impalpable or calcified.
5. Take cavity shave margins where indicated, place titanium clips in the cavity to guide radiotherapy boost, and achieve haemostasis.
6. Close the glandular defect if this improves contour, then close the skin with absorbable subcuticular sutures; drains are usually unnecessary.`,
        },
        {
          title: `Margins`,
          content: `The SSO-ASTRO consensus guideline (2014) for invasive cancer treated with BCS and whole-breast radiotherapy defines an adequate margin as **no ink on tumour**. Wider margins do not further reduce recurrence and re-excision for close but clear margins is not needed. For **DCIS** the consensus margin is 2 mm. A positive margin (ink on invasive cancer or DCIS) requires re-excision of that margin, or mastectomy if repeated re-excision fails or the disease is extensive. Re-excision rates of 15–20% or so are common in practice; reported rates vary widely between units.`,
        },
        {
          title: `Oncoplastic breast surgery`,
          content: `Oncoplastic surgery combines tumour excision with plastic surgical techniques so that larger tumours can be conserved with a good shape, and is a natural meeting ground for the breast and plastic surgeon.

- **Level I (volume displacement, under about 20% of breast volume):** wide undermining and glandular advancement flaps to close the defect.
- **Level II (therapeutic mammoplasty, about 20–50%):** reduction mammoplasty patterns (Wise, vertical, round block) that excise the tumour within the reduction specimen, usually with a contralateral symmetrising reduction; ideal for large ptotic breasts.
- **Volume replacement:** chest wall perforator flaps (lateral intercostal artery perforator, thoracodorsal artery perforator) or a mini latissimus dorsi flap fill defects in small to moderate breasts.

The tumour bed must be clipped before glandular rearrangement, because after mammoplasty the original site cannot otherwise be identified for re-excision or radiotherapy boost.`,
        },
      ],
    },
    {
      title: `Mastectomy and Breast Reconstruction`,
      content: `Mastectomy remains the most common breast cancer operation in Nigeria because of late presentation, large tumour-to-breast ratios and limited access to radiotherapy. It should be performed as a precise oncological operation, not a hurried excision of a mass.`,
      subsections: [
        {
          title: `Types of mastectomy`,
          content: `| Operation | What is removed | Current role |
|---|---|---|
| Halsted radical mastectomy | Breast, both pectoral muscles, axillary nodes levels I–III | Obsolete; occasionally for tumour invading pectoralis major after poor response |
| Modified radical mastectomy, Patey | Breast and axillary nodes, with pectoralis minor excised to reach level III | Used for bulky nodal disease |
| Modified radical mastectomy, Scanlon | As Patey, but pectoralis minor divided rather than excised | |
| Modified radical mastectomy, Auchincloss | Breast and levels I–II nodes, both pectorals preserved | The standard modified radical mastectomy |
| Simple (total) mastectomy | Breast and nipple–areola, no axillary dissection | With sentinel node biopsy; DCIS; risk reduction; palliation |
| Skin-sparing mastectomy | Breast and nipple–areola through a limited incision, preserving the skin envelope | With immediate reconstruction |
| Nipple-sparing mastectomy | As skin-sparing, preserving the nipple–areola complex | Selected small tumours distant from the nipple, and risk reduction |

The Halsted operation was abandoned after trials showed no survival advantage over less radical surgery and markedly worse morbidity.`,
        },
        {
          title: `Modified radical mastectomy: steps`,
          content: `1. Position supine with the arm abducted on an arm board (not beyond 90 degrees, to protect the brachial plexus), and prepare the chest, axilla and arm.
2. Mark a transverse or oblique elliptical incision (Stewart) that includes the nipple–areola complex, the biopsy site and any involved skin, with at least 1–2 cm clearance around the tumour, while leaving enough skin to close without tension.
3. Raise skin flaps in the plane between the subcutaneous fat and the breast tissue (the superficial fascia), keeping flaps of even thickness; limits are the clavicle above, the sternal edge medially, the upper rectus sheath below and the anterior border of latissimus dorsi laterally.
4. Remove the breast with the pectoralis major fascia from medial to lateral, controlling internal mammary perforators near the sternum.
5. Open the clavipectoral fascia, identify the axillary vein and clear the nodes of levels I and II (and level III for bulky disease, retracting or dividing pectoralis minor), preserving the long thoracic and thoracodorsal nerves and the medial pectoral nerve; the intercostobrachial nerve is preserved where possible.
6. Deliver the specimen in continuity with the axillary contents, oriented for the pathologist.
7. Irrigate, secure haemostasis, insert one or two suction drains (chest wall and axilla), and close in two layers.

Excessive tension, thin flaps and devascularised skin cause flap necrosis; if closure is impossible, use a skin graft or a local flap (for example a thoracoabdominal advancement or latissimus dorsi flap) rather than closing under tension.`,
        },
        {
          title: `Breast reconstruction`,
          content: `Every woman undergoing mastectomy should be offered a discussion of reconstruction, immediate or delayed, even where options are limited.

| Method | Description | Advantages | Disadvantages |
|---|---|---|---|
| Tissue expander then implant | Expander under pectoralis or prepectoral, later exchanged for implant | Short surgery, no donor site | Capsular contracture, poor results after radiotherapy, cost |
| Latissimus dorsi flap (pedicled) | Thoracodorsal vessels; often with implant | Reliable, robust after radiotherapy | Back scar, seroma, usually needs implant for volume |
| Pedicled TRAM flap | Rectus abdominis carrying lower abdominal skin and fat on the superior epigastric vessels | Autologous, no microsurgery | Abdominal wall weakness, hernia, partial flap loss |
| Free DIEP flap | Lower abdominal tissue on deep inferior epigastric perforators, anastomosed to internal mammary vessels | Natural, durable, spares rectus | Microsurgery, long operation, flap failure risk |
| Nipple reconstruction and tattoo | Local flaps and pigmentation | Completes the result | Further procedure |

Immediate reconstruction does not delay detection of recurrence or reduce survival, provided it does not delay adjuvant therapy. Where postmastectomy radiotherapy is planned, many surgeons delay autologous reconstruction or use a temporary expander, because radiotherapy damages flaps and implants.`,
        },
        {
          title: `Postmastectomy radiotherapy`,
          content: `Chest wall and regional nodal radiotherapy after mastectomy reduces locoregional recurrence and breast cancer mortality in node-positive women. The Early Breast Cancer Trialists' Collaborative Group meta-analysis (Lancet 2014) showed a mortality benefit even with one to three positive nodes. Standard indications are four or more positive nodes, T3 or T4 tumours, and positive margins; it is considered for one to three positive nodes, and after neoadjuvant chemotherapy it is guided by the pretreatment clinical stage.`,
        },
      ],
    },
    {
      title: `Surgical Management of the Axilla`,
      content: `The axillary nodal status is the single most important prognostic factor in early breast cancer. The aim of axillary surgery has shifted from treatment by routine clearance to accurate staging with the least morbidity, because staging information can now be obtained with a sentinel node biopsy and because systemic therapy and radiotherapy control microscopic nodal disease well.`,
      subsections: [
        {
          title: `Sentinel lymph node biopsy`,
          content: `The sentinel node is the first node (or nodes) to receive lymph from the tumour; if it is free of tumour, the rest of the axilla is very likely to be free. Sentinel lymph node biopsy (SLNB) is the standard staging procedure for invasive cancer with a clinically and sonographically negative axilla.

- **Tracers:** technetium-99m labelled colloid (injected hours before or the day before surgery, detected with a gamma probe) and a blue dye (patent blue, isosulfan blue or methylene blue) injected subareolar or peritumoral at the start of surgery. The dual technique gives identification rates above 95% and the lowest false-negative rate. Indocyanine green fluorescence and superparamagnetic iron oxide are newer alternatives. In units without nuclear medicine, blue dye alone is used; it has a lower identification rate, so surgeons should audit their results and perform validation dissections while learning.
- **Procedure:** a small incision in the lower axillary hairline; follow blue lymphatics and the probe signal to every blue, hot (10% or more of the hottest node count) or palpably suspicious node; usually 1–3 nodes are removed.
- **Evidence:** NSABP B-32 showed equal overall survival and regional control for SLNB alone versus SLNB plus axillary dissection in sentinel node-negative women. ALMANAC showed markedly less arm morbidity and better quality of life with SLNB.
- **Side effects:** allergic reactions to blue dyes (including anaphylaxis with isosulfan blue, and less often patent blue), blue skin staining and transient blue urine; methylene blue injected intradermally can cause skin necrosis, so inject it deeper into the parenchyma.

Contraindications include inflammatory cancer, clinically or biopsy-proven node-positive disease before treatment (except the neoadjuvant pathway below) and, relatively, previous extensive axillary surgery.`,
        },
        {
          title: `When the sentinel node is positive`,
          content: `| Trial | Population | Comparison | Finding |
|---|---|---|---|
| ACOSOG Z0011 | T1–T2, clinically N0, 1–2 positive sentinel nodes, BCS with whole-breast radiotherapy and systemic therapy | Axillary dissection versus none | No difference in survival or regional recurrence at 10 years |
| AMAROS | T1–T2, clinically N0, positive sentinel node | Axillary dissection versus axillary radiotherapy | Equal axillary control; lymphoedema about half as frequent with radiotherapy |
| IBCSG 23-01 | Sentinel node micrometastases only | Dissection versus none | No difference in survival |

Consequently, many patients with limited sentinel node disease no longer need axillary dissection. More recent trials go further: SENOMAC supported omitting dissection for one or two sentinel macrometastases in a wider population that included some mastectomy patients given radiotherapy, and SOUND and INSEMA found that omitting sentinel node biopsy altogether was non-inferior in selected women with small (2 cm or less in SOUND; up to 5 cm in INSEMA, most of them small), clinically and sonographically node-negative tumours treated by BCS and radiotherapy. These are not yet universal practice and need radiotherapy and reliable axillary ultrasound. **Z0011 criteria do not apply** to patients having mastectomy without radiotherapy, to three or more positive sentinel nodes, to matted nodes or extranodal disease with gross extension, or to patients given neoadjuvant chemotherapy; these patients need axillary dissection or axillary radiotherapy by MDT decision. Where radiotherapy is not reliably available, axillary dissection remains the safe treatment for a positive sentinel node.`,
        },
        {
          title: `Axillary lymph node dissection`,
          content: `Axillary lymph node dissection (ALND, axillary clearance) of levels I and II is indicated for biopsy-proven node-positive disease (when surgery comes first), inflammatory cancer, failed sentinel node mapping, sentinel node-positive patients outside the de-escalation criteria, and residual nodal disease after neoadjuvant chemotherapy. At least 10 nodes should be examined for an adequate dissection. Level III is added for gross disease at level II.

The boundaries are the axillary vein superiorly, latissimus dorsi laterally, serratus anterior medially and the subscapularis posteriorly. Morbidity is substantial: lymphoedema in about one in five women, shoulder stiffness, seroma and numbness of the inner arm are common, which is the reason for de-escalation.`,
        },
        {
          title: `The axilla after neoadjuvant chemotherapy`,
          content: `- **Clinically node-negative before chemotherapy:** SLNB after chemotherapy is standard; identification and false-negative rates are acceptable.
- **Node-positive (biopsy-proven) before chemotherapy and clinically negative after:** SLNB after chemotherapy is acceptable if the false-negative rate is minimised. ACOSOG Z1071 reported an overall false-negative rate above 10%, which fell below 10% when dual tracer was used and at least three sentinel nodes were removed. Retrieving the clipped, biopsy-proven node together with the sentinel nodes (targeted axillary dissection) lowers it further.
- **Any residual nodal disease after chemotherapy**, or persistent clinically positive nodes: axillary dissection remains standard, although trials of axillary radiotherapy instead are in progress.
- **Inflammatory cancer:** axillary dissection, never SLNB.

In practice in many Nigerian units, where marker clips and isotope are not available and most patients have N2 disease at presentation, level I–II dissection after neoadjuvant chemotherapy remains the usual operation.`,
        },
      ],
    },
    {
      title: `Systemic Therapy and Radiotherapy for the Surgeon`,
      content: `The surgeon does not prescribe chemotherapy, but must understand its timing and its implications for operation. Adjuvant chemotherapy usually starts within about 4–6 weeks of surgery; avoidable wound complications that delay it worsen outcome. Doses below are standard regimens for illustration; actual prescribing follows the oncologist and local protocol, and guidelines differ in detail.`,
      subsections: [
        {
          title: `Chemotherapy`,
          content: `- **Indications:** triple-negative tumours over about 5 mm, HER2-positive tumours (with trastuzumab), node-positive disease, high-grade or high-proliferation ER-positive disease, and all locally advanced disease.
- **Standard regimens:** an anthracycline and a taxane in sequence, for example doxorubicin 60 mg/m2 with cyclophosphamide 600 mg/m2 intravenously every 21 days (or every 14 days, dose-dense) for four cycles, followed by paclitaxel 80 mg/m2 intravenously weekly for 12 weeks or docetaxel every 3 weeks. Older regimens such as FAC or CAF (fluorouracil, doxorubicin, cyclophosphamide) remain widely used in Nigeria.
- **Neoadjuvant chemotherapy** gives the same survival as adjuvant chemotherapy when the same drugs are given, but downstages the tumour (more breast conservation), tests chemosensitivity in vivo, and identifies patients without pathological complete response (pCR) who benefit from additional post-operative therapy: capecitabine in triple-negative disease (CREATE-X) and trastuzumab emtansine in HER2-positive disease (KATHERINE). In stage II–III triple-negative disease, adding the immune checkpoint inhibitor pembrolizumab to neoadjuvant chemotherapy, continued after surgery, increased pCR and event-free survival (KEYNOTE-522), where it is available and affordable. pCR predicts excellent survival, especially in triple-negative and HER2-positive disease.
- **Toxicity relevant to surgery:** neutropenia (operate after count recovery, usually 3–4 weeks after the last cycle), anthracycline and trastuzumab cardiotoxicity, and extravasation injuries that may need plastic surgical debridement.`,
        },
        {
          title: `Endocrine therapy`,
          content: `All ER-positive invasive cancers (and ER-positive DCIS, optionally) are offered endocrine therapy, which reduces recurrence and mortality.

| Drug | Dose | Use | Important adverse effects |
|---|---|---|---|
| Tamoxifen | 20 mg orally daily for 5–10 years | Premenopausal and postmenopausal; men | Hot flushes, endometrial cancer, venous thromboembolism, cataract |
| Anastrozole | 1 mg orally daily | Postmenopausal (or premenopausal with ovarian suppression) | Arthralgia, osteoporosis, fractures |
| Letrozole | 2.5 mg orally daily | As anastrozole | As anastrozole |
| Exemestane | 25 mg orally daily | As anastrozole | As anastrozole |
| Ovarian suppression | GnRH agonist (for example goserelin), or bilateral oophorectomy | Higher-risk premenopausal women | Menopausal symptoms, bone loss |

Bilateral oophorectomy (laparoscopic or open) is a cheap, effective and permanent form of ovarian suppression that remains valuable in resource-limited settings for premenopausal ER-positive patients. Aromatase inhibitors alone are ineffective, and potentially harmful, in premenopausal women with functioning ovaries.`,
        },
        {
          title: `HER2-directed therapy`,
          content: `Trastuzumab, a monoclonal antibody against HER2, given for one year with chemotherapy roughly halves recurrence in HER2-positive early breast cancer. A common three-weekly schedule is a loading dose of 8 mg/kg intravenously followed by 6 mg/kg every 3 weeks (a subcutaneous fixed-dose form also exists). Pertuzumab is added in node-positive or neoadjuvant settings. Left ventricular function is monitored because trastuzumab can cause reversible cardiac dysfunction, and it must not be given with anthracyclines concurrently. Cost is a major barrier in Nigeria; biosimilars and shorter durations are being used in some programmes.`,
        },
        {
          title: `Radiotherapy`,
          content: `- **After BCS:** whole-breast radiotherapy, now usually hypofractionated: 40 Gy in 15 fractions over 3 weeks (START B) or 26 Gy in 5 fractions over one week (FAST-Forward), with a tumour bed boost for younger or higher-risk patients. Partial breast irradiation or omission may be considered for selected older women with small, low-risk ER-positive tumours who take endocrine therapy.
- **After mastectomy:** chest wall and regional nodes for the indications above.
- **Regional nodal irradiation** for node-positive disease and as the alternative to axillary dissection (AMAROS).
- **Palliative:** bone pain, spinal cord compression, brain metastases, bleeding fungating tumours.

Radiotherapy machines are few in Nigeria and are frequently out of service, so waiting lists are long. This must be weighed honestly when offering breast conservation: a woman who cannot realistically receive radiotherapy should not have BCS.`,
        },
      ],
    },
    {
      title: `Locally Advanced, Inflammatory and Metastatic Disease`,
      content: `Locally advanced disease is the common presentation in Nigerian practice, and it is where surgical judgement matters most.`,
      subsections: [
        {
          title: `Locally advanced breast cancer`,
          content: `1. Confirm the diagnosis with core or incisional biopsy and receptors; stage systemically, because a large proportion of these patients already have metastases.
2. Give neoadjuvant chemotherapy (anthracycline and taxane, with trastuzumab if HER2 positive), assessing response clinically every cycle and by imaging. Neoadjuvant endocrine therapy for 4–6 months or longer is an alternative for postmenopausal, strongly ER-positive, frail patients.
3. Reassess for operability: a tumour that has become mobile with skin changes resolving and nodes no longer fixed can be resected with clear margins.
4. Perform modified radical mastectomy with level I–II axillary dissection (BCS is possible after an excellent response in selected non-inflammatory cases with access to radiotherapy).
5. Give postmastectomy radiotherapy to the chest wall and regional nodes, then complete systemic and endocrine therapy.

Progression during neoadjuvant chemotherapy calls for a switch of regimen, radiotherapy, or surgery if the tumour remains resectable; do not continue an ineffective regimen.`,
        },
        {
          title: `Inflammatory breast cancer`,
          content: `Inflammatory breast cancer (T4d) is a clinical diagnosis: rapid onset (within about 6 months) of erythema, oedema (peau d'orange) and warmth involving a third or more of the breast skin, often without a discrete mass, with biopsy-proven invasive cancer. It is frequently mistaken for mastitis or a breast abscess; any "mastitis" in a non-lactating woman that does not resolve within 1–2 weeks of antibiotics must be biopsied, including a skin punch biopsy. Nearly all patients have nodal involvement and many have metastases at diagnosis.

Treatment is trimodality: neoadjuvant chemotherapy (with HER2 therapy if positive), then modified radical mastectomy with axillary dissection (not BCS, not SLNB, and immediate reconstruction is generally avoided), then chest wall and nodal radiotherapy. Survival has improved substantially with this approach but remains worse than for other stage III disease.`,
        },
        {
          title: `Metastatic breast cancer`,
          content: `The commonest sites are bone, lung and pleura, liver and brain. A new metastasis should be biopsied where feasible, both to confirm it and because receptor status may change. Treatment is primarily systemic: endocrine therapy (with CDK4/6 inhibitors where affordable) for ER-positive disease, HER2-directed therapy for HER2-positive disease and chemotherapy for triple-negative or visceral crisis. Bisphosphonates (for example zoledronic acid) or denosumab reduce skeletal events.

**Surgery in stage IV disease:**
- Removal of the intact primary in de novo metastatic disease has not consistently improved survival in randomised trials, and it is not routine. It is reserved for symptomatic local disease or selected patients with excellent systemic response, by MDT decision.
- **Toilet (palliative) mastectomy** removes a fungating, bleeding, foul-smelling tumour to improve quality of life, dignity and social reintegration when systemic therapy and radiotherapy cannot control it; it often needs a skin graft or flap for closure.
- Orthopaedic fixation of impending pathological fractures, decompression of spinal cord compression, pleurodesis for malignant effusion and resection of solitary brain metastases are other surgical contributions.

Palliative care (pain control with the WHO approach, wound care with metronidazole for odour, psychosocial and spiritual support) should begin at diagnosis of metastatic disease, not at the end of life.`,
        },
      ],
    },
    {
      title: `Complications of Breast and Axillary Surgery`,
      content: `| Complication | Cause and features | Prevention and management |
|---|---|---|
| Seroma | Commonest; collection under flaps or in axilla | Drains, flap quilting sutures, avoiding vigorous shoulder exercise in the first week; aspirate symptomatic seromas aseptically |
| Haematoma | Bleeding from perforators or axillary vessels | Careful haemostasis; evacuate if expanding or tense |
| Wound infection | More common with obesity, diabetes, smoking, drains left long | Antibiotic prophylaxis (single dose, for example cefazolin 2 g IV); treat cellulitis, drain abscess |
| Skin flap necrosis | Thin or long flaps, tension, diathermy injury, smoking | Even flap thickness, tension-free closure; debride and graft or flap |
| Lymphoedema | Axillary dissection plus radiotherapy, obesity, infection | SLNB where possible; avoid regional overtreatment; compression, decongestive therapy, skin care, early treatment of cellulitis |
| Shoulder stiffness | Pain and immobility | Physiotherapy from the first postoperative days, progressing after drain removal |
| Intercostobrachial nerve injury | Division during ALND | Preserve where possible; counsel about numbness |
| Winged scapula | Long thoracic nerve injury | Identify and preserve the nerve on serratus anterior |
| Axillary web syndrome (cording) | Thrombosed lymphatics in axilla and arm | Self-limiting; physiotherapy |
| Chronic post-mastectomy pain | Neuropathic pain in chest wall, axilla and arm | Neuropathic analgesics, multidisciplinary pain management |
| Phantom breast sensation | Common after mastectomy | Reassurance |
| Local recurrence | Inadequate margins, aggressive biology, no radiotherapy | Adequate surgery and radiotherapy; treat by excision or mastectomy and systemic therapy |
| Lymphangiosarcoma (Stewart–Treves) | Rare, years after chronic lymphoedema | Biopsy any purple nodule in a lymphoedematous arm; radical excision or amputation |
| Psychological morbidity | Altered body image, fear of recurrence | Breast care nurse, counselling, reconstruction |

Venous thromboembolism prophylaxis follows risk assessment; patients with cancer having major surgery are at increased risk.`,
    },
    {
      title: `Special Groups`,
      content: `Some patients need a modified approach because of physiology, life stage or genetics.`,
      subsections: [
        {
          title: `Breast cancer in pregnancy`,
          content: `Pregnancy-associated breast cancer (during pregnancy or within about a year of delivery) is diagnosed late because breast changes of pregnancy mask the lump. Any persistent lump in pregnancy needs ultrasound and core biopsy; mammography with abdominal shielding is safe. Termination of pregnancy does not improve survival.

| Trimester | Surgery | Chemotherapy | Radiotherapy, endocrine and HER2 therapy |
|---|---|---|---|
| First | Mastectomy preferred (radiotherapy would be delayed too long after BCS); safe with obstetric input | Avoided (organogenesis) | All avoided |
| Second | Mastectomy or BCS | Anthracycline-based regimens are safe | Deferred until after delivery |
| Third | Mastectomy or BCS; radiotherapy after delivery | Safe until about 3 weeks before delivery (avoid neutropenia at birth) | Deferred until after delivery |

Sentinel node biopsy with technetium-99m alone is considered safe (fetal dose is very low); blue dyes are avoided because of anaphylaxis risk (isosulfan, patent blue) and possible teratogenicity (methylene blue). Tamoxifen and trastuzumab are contraindicated in pregnancy (tamoxifen is teratogenic; trastuzumab causes oligohydramnios). Taxanes are increasingly used in the second and third trimesters.`,
        },
        {
          title: `The elderly`,
          content: `Age alone should not dictate undertreatment: fit older women benefit from standard surgery. Comprehensive geriatric assessment guides treatment. For frail women with ER-positive tumours and limited life expectancy, **primary endocrine therapy** (an aromatase inhibitor) controls the disease for years in many patients, with surgery reserved for progression. Wide excision or simple mastectomy can be done under local anaesthesia. Omission of radiotherapy after BCS (PRIME II) and omission of sentinel node biopsy may be reasonable in selected older women with small, low-risk, ER-positive tumours taking endocrine therapy.`,
        },
        {
          title: `Young women and hereditary breast cancer`,
          content: `Breast cancer under 40 years tends to be more aggressive (higher grade, more triple-negative and HER2-positive). Every young patient should be considered for genetic counselling and testing where available, and offered fertility counselling (embryo or oocyte cryopreservation, GnRH agonist during chemotherapy) before chemotherapy.

Carriers of **BRCA1** (chromosome 17, often triple negative) and **BRCA2** (chromosome 13, often ER positive) mutations have a high lifetime risk of breast and ovarian cancer and of contralateral breast cancer. BCS with radiotherapy remains oncologically safe for the index cancer, but many carriers choose bilateral mastectomy. Risk-reducing bilateral mastectomy reduces breast cancer risk by about 90% or more, and risk-reducing salpingo-oophorectomy (usually around 35–45 years, after childbearing) reduces ovarian cancer risk and mortality. Olaparib after chemotherapy improves outcome in high-risk HER2-negative germline BRCA carriers (OlympiA). Given the Nigerian data on inherited mutations, family history should be taken in every patient, and testing offered where it is affordable.`,
        },
        {
          title: `Male breast cancer`,
          content: `Male breast cancer accounts for about 1% of breast cancers. Risk factors are BRCA2 mutation (strongest), Klinefelter syndrome, hyperoestrogenic states (liver cirrhosis, obesity, exogenous oestrogens), chest irradiation and family history. Gynaecomastia itself is not a precursor but must be distinguished: gynaecomastia is a central, rubbery, often bilateral and tender subareolar disc, whereas cancer is usually an eccentric, hard, painless lump, often with early nipple and skin involvement because of the small breast volume. Most are invasive ductal and over 90% are ER positive. Treatment is mastectomy (the small breast and central location rarely allow BCS) with sentinel node biopsy or axillary dissection, and tamoxifen is the preferred endocrine therapy (aromatase inhibitors alone are less effective in men). Stage for stage, prognosis is similar to that in women, but men often present late.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Resource-Limited Practice`,
      content: `Prognosis depends on stage (above all nodal status and tumour size), grade, receptor and HER2 status, lymphovascular invasion, age, response to neoadjuvant therapy and, critically, whether the full planned treatment is completed.`,
      subsections: [
        {
          title: `Prognostic factors and survival`,
          content: `The **Nottingham Prognostic Index** combines three factors: NPI = 0.2 × tumour size (cm) + grade (1–3) + nodal stage (1 = node negative, 2 = 1–3 nodes positive, 3 = four or more nodes positive). Lower scores predict better survival. PREDICT, an online tool, estimates the benefit of each adjuvant therapy.

In high-income countries, five-year survival exceeds 90% for stage I disease and falls progressively to about 30% or less for stage IV disease. In sub-Saharan Africa, the prospective ABC-DO cohort showed substantially lower survival, driven largely by late stage at diagnosis and by incomplete treatment, and estimated that a large share of deaths could be prevented by earlier diagnosis and full treatment.`,
        },
        {
          title: `Follow-up`,
          content: `- Clinical review every 3–6 months for the first few years, then annually, combined with the oncologist's visits.
- **Annual mammography** of the treated and contralateral breast (after mastectomy, of the remaining breast). Routine blood tests, tumour markers, chest radiographs, bone scans and CT in asymptomatic women do not improve survival and are not recommended.
- Encourage adherence to endocrine therapy for its full duration; non-adherence is common and costly.
- Monitor and manage lymphoedema, bone health on aromatase inhibitors (bone density, calcium and vitamin D), endometrial bleeding on tamoxifen, and cardiac function after anthracyclines and trastuzumab.
- Teach the patient to report a new lump, skin nodule, persistent bone pain, breathlessness or headache promptly.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `The Breast Health Global Initiative (BHGI) resource-stratified guidelines and the WHO Global Breast Cancer Initiative (launched in 2021) provide the framework. The GBCI's three pillars are health promotion for early detection, timely diagnosis (within 60 days of presentation) and comprehensive treatment (with at least 80% of patients completing it).

- **Early detection:** in the absence of organised mammographic screening, clinical breast examination by trained health workers and breast awareness campaigns (in churches, markets and women's groups) shift stage downward. Community myths about biopsy "spreading" cancer must be countered.
- **Fast, reliable diagnosis:** core biopsy at the first visit, adequate formalin fixation within an hour, and access to quality-assured receptor testing; where testing is unavailable or unreliable, many ER-positive patients will benefit from empirical tamoxifen, but this should be a deliberate MDT decision, not a default.
- **Surgery:** modified radical mastectomy with level I–II dissection remains appropriate where radiotherapy and sentinel node technology are unavailable; offer BCS only when radiotherapy is truly accessible. Blue dye alone is an acceptable sentinel method in trained hands with audit.
- **Systemic therapy:** anthracycline and cyclophosphamide regimens, tamoxifen and bilateral oophorectomy are affordable and effective. Trastuzumab access through national programmes and biosimilars should be sought for HER2-positive patients.
- **Preventing abandonment:** patient navigation, clear explanation, health insurance enrolment and social support reduce dropout between chemotherapy cycles and surgery.
- **Palliative care:** morphine availability, wound care and home-based care for patients with incurable disease.
- **Data:** keep a unit breast cancer register of stage, receptor status, treatment completion and outcome; it is the basis of every improvement.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Breast cancer is the commonest cancer in women worldwide and in Nigeria, where patients present younger and mostly with locally advanced or metastatic disease.`,
    `Triple assessment (clinical, imaging, pathology) with concordance between all three is the standard for every breast lump; core needle biopsy is the preferred tissue test.`,
    `ER, PR and HER2 status from the core biopsy defines the surrogate subtype and determines systemic therapy and the sequence of treatment.`,
    `Staging uses the AJCC eighth edition TNM system; supraclavicular nodes are N3c (stage IIIC), not metastatic disease.`,
    `Systemic staging is for stage III, symptomatic or neoadjuvant candidates, not asymptomatic stage I disease.`,
    `Breast-conserving surgery plus whole-breast radiotherapy gives the same survival as mastectomy (NSABP B-06, Milan), but BCS should not be offered without realistic access to radiotherapy.`,
    `For invasive cancer treated by BCS with radiotherapy, an adequate margin is no ink on tumour; for DCIS it is 2 mm.`,
    `Sentinel node biopsy is the standard axillary staging for clinically and sonographically node-negative invasive cancer (NSABP B-32).`,
    `Selected women with one or two positive sentinel nodes can avoid axillary dissection (Z0011), and axillary radiotherapy is an alternative to dissection with less lymphoedema (AMAROS).`,
    `Locally advanced and inflammatory cancer are treated by neoadjuvant chemotherapy, then mastectomy with axillary dissection, then radiotherapy.`,
    `Endocrine therapy is for ER-positive disease: tamoxifen for premenopausal women and men, aromatase inhibitors for postmenopausal women; bilateral oophorectomy is an affordable form of ovarian suppression.`,
    `Non-resolving "mastitis" or "abscess" in a non-lactating woman must be biopsied to exclude inflammatory carcinoma.`,
    `In pregnancy, surgery is safe in all trimesters, anthracycline chemotherapy is safe after the first trimester, and radiotherapy, tamoxifen and trastuzumab are deferred.`,
    `Treatment completion is as important as the operation: abandonment of therapy is a major cause of poor survival in Nigeria.`,
  ],

  examTips: [
    `In any long case, state the stage with its TNM categories, the receptor status and the menopausal status before proposing treatment; examiners expect the plan to follow from these three.`,
    `Know the anatomic stage groups by heart, especially that T3N0 is IIB, T4 any N0–N2 is IIIB and any N3 is IIIC.`,
    `When asked about BCS, always mention the obligation to give radiotherapy and list the contraindications; in a Nigerian setting, mention access to radiotherapy explicitly.`,
    `Be ready to name the three landmark axillary trials (NSABP B-32, ACOSOG Z0011, AMAROS), their populations and their conclusions, and to say who does not fit Z0011.`,
    `For the viva on mastectomy, describe the flap limits, the boundaries of axillary dissection and the three nerves you preserve, and the types of modified radical mastectomy (Patey, Scanlon, Auchincloss).`,
    `For inflammatory cancer, state the clinical definition (erythema and oedema of a third or more of the breast, rapid onset) and the trimodality sequence; SLNB and BCS are contraindicated.`,
    `In pregnancy questions, examiners test the trimester rules: chemotherapy after the first trimester, no radiotherapy, tamoxifen or trastuzumab, and isotope-only sentinel node mapping.`,
  ],

  clinicalPearls: [
    `An excision biopsy of a suspected cancer usually leaves positive margins and makes later breast conservation and sentinel mapping harder; get a core first.`,
    `Fix the core in formalin within an hour; many "receptor-negative" results in our laboratories are fixation artefact, and a false-negative ER denies a woman cheap, effective tamoxifen.`,
    `Clip the tumour and any biopsy-proven node before neoadjuvant chemotherapy; after a complete response there is nothing left to feel or see.`,
    `Clip the tumour bed before oncoplastic glandular rearrangement, or the radiotherapist and the re-excision surgeon will be lost.`,
    `A bloody, eczematous nipple that does not heal in two weeks of topical treatment is Paget's disease until a punch biopsy proves otherwise.`,
    `Supraclavicular nodes make a patient stage IIIC, potentially curable with trimodality treatment; do not label her as metastatic and palliative.`,
    `A thin, tense mastectomy flap closed under strain will necrose and delay chemotherapy; graft or flap the defect at the first operation.`,
    `Bilateral oophorectomy costs less than a single month of many modern drugs and is effective endocrine therapy for premenopausal ER-positive disease.`,
  ],

  commonMistakes: [
    `Treating a persistent breast "abscess" or "mastitis" in a non-lactating woman with repeated antibiotics and incision instead of biopsying it.`,
    `Offering breast-conserving surgery to a woman who cannot realistically receive radiotherapy, then leaving the breast unirradiated.`,
    `Performing primary mastectomy on inoperable locally advanced cancer, leaving positive margins and an early chest wall recurrence, instead of giving neoadjuvant chemotherapy.`,
    `Ordering bone scans, CT and tumour markers for asymptomatic stage I disease, causing delay and false positives.`,
    `Giving an aromatase inhibitor alone to a premenopausal woman with functioning ovaries.`,
    `Applying the Z0011 de-escalation to a patient having mastectomy without radiotherapy, or with three or more positive nodes.`,
    `Performing sentinel node biopsy in inflammatory breast cancer or in a patient with biopsy-proven node-positive disease without a planned neoadjuvant protocol.`,
    `Neglecting family history, fertility counselling and genetic risk in young women with breast cancer.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapter on the breast).`,
    `Amin MB, Edge SB, Greene FL, et al, eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Fisher B, Anderson S, Bryant J, et al. Twenty-year follow-up of a randomized trial comparing total mastectomy, lumpectomy, and lumpectomy plus irradiation for the treatment of invasive breast cancer. N Engl J Med. 2002;347(16):1233–1241.`,
    `Veronesi U, Cascinelli N, Mariani L, et al. Twenty-year follow-up of a randomized study comparing breast-conserving surgery with radical mastectomy for early breast cancer. N Engl J Med. 2002;347(16):1227–1232.`,
    `Krag DN, Anderson SJ, Julian TB, et al. Sentinel-lymph-node resection compared with conventional axillary-lymph-node dissection in clinically node-negative patients with breast cancer: overall survival findings from the NSABP B-32 randomised phase 3 trial. Lancet Oncol. 2010;11(10):927–933.`,
    `Giuliano AE, Ballman KV, McCall L, et al. Effect of axillary dissection vs no axillary dissection on 10-year overall survival among women with invasive breast cancer and sentinel node metastasis: the ACOSOG Z0011 (Alliance) randomized clinical trial. JAMA. 2017;318(10):918–926.`,
    `Donker M, van Tienhoven G, Straver ME, et al. Radiotherapy or surgery of the axilla after a positive sentinel node in breast cancer (EORTC 10981-22023 AMAROS): a randomised, multicentre, open-label, phase 3 non-inferiority trial. Lancet Oncol. 2014;15(12):1303–1310.`,
    `Moran MS, Schnitt SJ, Giuliano AE, et al. Society of Surgical Oncology–American Society for Radiation Oncology consensus guideline on margins for breast-conserving surgery with whole-breast irradiation in stages I and II invasive breast cancer. J Clin Oncol. 2014;32(14):1507–1515.`,
    `EBCTCG (Early Breast Cancer Trialists' Collaborative Group). Effect of radiotherapy after mastectomy and axillary surgery on 10-year recurrence and 20-year breast cancer mortality: meta-analysis of individual patient data for 8135 women in 22 randomised trials. Lancet. 2014;383(9935):2127–2135.`,
    `Cardoso F, Kyriakides S, Ohno S, et al. Early breast cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2019;30(8):1194–1220.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Breast Cancer. Current version. Plymouth Meeting, PA: NCCN.`,
    `Zheng Y, Walsh T, Gulsuner S, et al. Inherited breast cancer in Nigerian women. J Clin Oncol. 2018;36(28):2820–2825.`,
    `McCormack V, McKenzie F, Foerster M, et al. Breast cancer survival and survival gap apportionment in sub-Saharan Africa (ABC-DO): a prospective cohort study. Lancet Glob Health. 2020;8(9):e1203–e1212.`,
    `Murray Brunt A, Haviland JS, Wheatley DA, et al. Hypofractionated breast radiotherapy for 1 week versus 3 weeks (FAST-Forward): 5-year efficacy and late normal tissue effects results from a multicentre, non-inferiority, randomised, phase 3 trial. Lancet. 2020;395(10237):1613–1626.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old woman has a 2.5 cm hard, mobile lump in the upper outer quadrant of the left breast. Ultrasound shows an irregular, taller-than-wide hypoechoic mass with posterior shadowing (U5) and a normal-looking axilla. What is the most appropriate next step?`,
      options: [
        `Excision biopsy under general anaesthesia`,
        `Ultrasound-guided core needle biopsy of the mass`,
        `Fine-needle aspiration cytology of the mass`,
        `MRI of both breasts before any biopsy`,
        `Wide local excision with sentinel node biopsy`,
      ],
      correctAnswer: 1,
      explanation: `Image-guided core biopsy completes triple assessment: it distinguishes invasive from in situ cancer, gives grade and type, and provides tissue for ER, PR and HER2 testing so that treatment, including possible neoadjuvant therapy, can be planned before any operation. Excision biopsy leaves positive margins and compromises later surgery. FNA cannot confirm invasion and is unreliable for receptors. MRI is not a routine preoperative test. Definitive surgery before a tissue diagnosis is never appropriate.`,
    },
    {
      id: 'q2',
      question: `A 52-year-old woman has a 4 cm tumour of the right breast with two mobile, palpable ipsilateral axillary nodes. There is no skin or chest wall involvement and staging is negative. What is her anatomic stage?`,
      options: [
        `Stage IIA`,
        `Stage IIIA`,
        `Stage IIIB`,
        `Stage IIB`,
        `Stage IIIC`,
      ],
      correctAnswer: 3,
      explanation: `A 4 cm tumour is T2 (over 20 mm up to 50 mm), and mobile ipsilateral level I/II nodes are cN1, with M0. T2 N1 M0 is stage IIB. Stage IIA would be T2 N0 or T1 N1. Stage IIIA requires matted or fixed nodes (N2) or a T3 tumour with nodes. Stage IIIB requires T4 disease (skin or chest wall), and stage IIIC requires N3 disease such as infraclavicular or supraclavicular nodes.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old woman with a biopsy-proven invasive carcinoma has a hard, fixed node in the ipsilateral supraclavicular fossa, confirmed on FNA. CT of chest, abdomen and pelvis and a bone scan show no other disease. How should she be classified and treated?`,
      options: [
        `Stage IIIC; neoadjuvant chemotherapy, then surgery and radiotherapy with curative intent`,
        `Stage IV; palliative endocrine therapy only`,
        `Stage IV; toilet mastectomy and palliative radiotherapy`,
        `Stage IIIB; primary modified radical mastectomy`,
        `Stage IIIA; breast-conserving surgery and sentinel node biopsy`,
      ],
      correctAnswer: 0,
      explanation: `Ipsilateral supraclavicular nodal disease is N3c in the AJCC eighth edition, which makes her stage IIIC: regional, not distant, disease. She should be treated with curative intent using neoadjuvant chemotherapy, then mastectomy with axillary dissection and radiotherapy including the supraclavicular fossa. Labelling her as stage IV and giving palliative treatment only would deny her a chance of cure. Stage IIIB is defined by T4 disease, and primary surgery or BCS with SLNB is inappropriate for N3 disease.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old non-lactating woman has been treated for "mastitis" for 5 weeks with two courses of antibiotics. The whole lower half of the right breast is red, warm, oedematous with peau d'orange, and there is no discrete mass. The axilla contains firm nodes. What is the most appropriate next step?`,
      options: [
        `A third course of broad-spectrum antibiotics`,
        `Incision and drainage under general anaesthesia`,
        `Mammography and review in 6 weeks`,
        `Sentinel node biopsy to stage the axilla`,
        `Core biopsy of the breast with punch biopsy of the skin`,
      ],
      correctAnswer: 4,
      explanation: `Rapid-onset erythema and oedema of a third or more of the breast that fails to respond to antibiotics in a non-lactating woman is inflammatory breast cancer until proven otherwise. Core biopsy of the breast and punch skin biopsy confirm the diagnosis and give receptor status. Further antibiotics or a delayed review waste time. Incision of an inflammatory cancer causes a non-healing wound. Sentinel node biopsy is contraindicated in inflammatory cancer, where the lymphatics are obstructed.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old woman has had a wide local excision for a 1.8 cm ER-positive, HER2-negative invasive carcinoma. Pathology shows the closest margin is 0.5 mm, with no tumour at the inked margin. She will receive whole-breast radiotherapy. What should be done about the margin?`,
      options: [
        `Re-excise to obtain a 1 cm margin`,
        `Re-excise to obtain a 2 mm margin`,
        `No further surgery; the margin is adequate`,
        `Completion mastectomy`,
        `Omit radiotherapy and re-excise`,
      ],
      correctAnswer: 2,
      explanation: `For invasive cancer treated with BCS and whole-breast radiotherapy, the SSO-ASTRO consensus defines an adequate margin as no ink on tumour. Wider margins do not further lower ipsilateral recurrence, so re-excision for a close but clear margin adds morbidity and cost without benefit. The 2 mm margin applies to pure DCIS. Completion mastectomy is for persistently positive margins or extensive disease. Radiotherapy is an integral part of breast conservation and should not be omitted.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old woman with a 2 cm invasive carcinoma and a clinically and sonographically normal axilla has wide local excision and sentinel node biopsy. Two of three sentinel nodes contain macrometastases without extranodal extension. She will have whole-breast radiotherapy and systemic therapy. What is the best axillary management?`,
      options: [
        `No further axillary surgery`,
        `Completion level I–III axillary dissection`,
        `Completion level I–II axillary dissection`,
        `Repeat sentinel node biopsy with isotope`,
        `Excision of the internal mammary nodes`,
      ],
      correctAnswer: 0,
      explanation: `She fits the ACOSOG Z0011 population exactly: T1–T2, clinically node negative, one or two positive sentinel nodes, breast-conserving surgery with whole-breast radiotherapy and systemic therapy. In that trial omission of axillary dissection gave equivalent 10-year survival and regional control, with much less morbidity. Completion dissection, at any level, adds lymphoedema risk without benefit in this group. Repeat sentinel biopsy and internal mammary node excision have no role.`,
    },
    {
      id: 'q7',
      question: `A 55-year-old woman with a 3 cm tumour and a clinically negative axilla has a mastectomy and sentinel node biopsy. One sentinel node contains a 6 mm macrometastasis. She does not want axillary dissection because she fears lymphoedema. Which option has randomised evidence of equivalent axillary control with less lymphoedema?`,
      options: [
        `Observation alone, as in ACOSOG Z0011`,
        `Tamoxifen alone without axillary treatment`,
        `Axillary radiotherapy, as in AMAROS`,
        `Level III axillary dissection only`,
        `Repeat sentinel mapping with blue dye`,
      ],
      correctAnswer: 2,
      explanation: `AMAROS randomised sentinel node-positive patients to axillary dissection or axillary radiotherapy and found equivalent axillary control with about half the lymphoedema after radiotherapy, and it included mastectomy patients. Z0011 included only breast-conserving surgery with whole-breast radiotherapy, so observation alone cannot be extrapolated to mastectomy. Endocrine therapy alone does not treat a macrometastatic axilla. Level III dissection alone is illogical, and repeat mapping adds nothing.`,
    },
    {
      id: 'q8',
      question: `During level I–II axillary dissection, a surgeon divides a nerve lying on the medial wall of the axilla on serratus anterior. Which postoperative finding is most likely?`,
      options: [
        `Numbness of the medial upper arm`,
        `Weakness of shoulder adduction and internal rotation`,
        `Wasting of the lower fibres of pectoralis major`,
        `Weakness of elbow flexion`,
        `Winging of the scapula on pushing against a wall`,
      ],
      correctAnswer: 4,
      explanation: `The long thoracic nerve (C5–C7) runs vertically on serratus anterior on the medial wall of the axilla; its division paralyses serratus anterior and causes winging of the scapula. Numbness of the medial arm follows intercostobrachial nerve division. Weak adduction and internal rotation follow thoracodorsal nerve injury to latissimus dorsi on the posterior wall. Lower pectoralis major wasting follows medial pectoral nerve injury. Elbow flexion is supplied by the musculocutaneous nerve, which lies outside the field.`,
    },
    {
      id: 'q9',
      question: `A 41-year-old premenopausal woman has a 2 cm grade 3 tumour that is ER 0%, PR 0% and HER2 IHC 2+. What is the most appropriate next step in establishing her receptor profile?`,
      options: [
        `Classify her as HER2 positive and start trastuzumab`,
        `Perform in situ hybridisation for HER2 gene amplification`,
        `Classify her as triple negative and plan chemotherapy alone`,
        `Repeat ER testing with Ki-67`,
        `Request a multigene recurrence score`,
      ],
      correctAnswer: 1,
      explanation: `HER2 IHC 2+ is equivocal and must be resolved by in situ hybridisation (FISH or another ISH method) for gene amplification. If amplified she is HER2 positive and needs trastuzumab with chemotherapy; if not, she is triple negative. Labelling her either way without ISH risks withholding or wrongly giving expensive, cardiotoxic therapy. Ki-67 does not resolve HER2 status. Multigene scores are validated for ER-positive, HER2-negative disease, not this tumour.`,
    },
    {
      id: 'q10',
      question: `A 36-year-old woman presents with an 8 cm triple-negative tumour of the left breast with matted, fixed axillary nodes (T3 N2). There is no skin involvement and staging is negative. What is the best initial treatment?`,
      options: [
        `Immediate modified radical mastectomy`,
        `Wide local excision and axillary dissection`,
        `Primary radiotherapy to breast and axilla`,
        `Neoadjuvant anthracycline and taxane chemotherapy`,
        `Tamoxifen and bilateral oophorectomy`,
      ],
      correctAnswer: 3,
      explanation: `This is locally advanced (stage IIIA) triple-negative cancer. Neoadjuvant chemotherapy with an anthracycline and a taxane treats micrometastatic disease early, downstages the tumour and nodes to allow clear-margin surgery, and gives prognostic information from the response. Primary surgery on matted N2 disease risks positive margins and early recurrence. Breast conservation is inappropriate at this size. Radiotherapy alone is not curative first-line treatment, and endocrine therapy is useless in ER-negative disease.`,
    },
    {
      id: 'q11',
      question: `A 44-year-old premenopausal woman has completed surgery and chemotherapy for a stage II ER-positive, HER2-negative cancer. She cannot afford a GnRH agonist. Which endocrine plan is inappropriate for her?`,
      options: [
        `Tamoxifen 20 mg orally daily for 5–10 years`,
        `Bilateral oophorectomy followed by an aromatase inhibitor`,
        `Letrozole 2.5 mg orally daily alone with functioning ovaries`,
        `Bilateral oophorectomy followed by tamoxifen`,
        `Tamoxifen with later switch to an aromatase inhibitor if she becomes postmenopausal`,
      ],
      correctAnswer: 2,
      explanation: `Aromatase inhibitors block peripheral conversion of androgens to oestrogen, but in premenopausal women the ovaries remain the main source of oestrogen and reduced feedback can even stimulate ovarian function, so letrozole alone is ineffective and inappropriate. Tamoxifen alone is standard for premenopausal women. Bilateral oophorectomy is an affordable, permanent form of ovarian suppression after which either an aromatase inhibitor or tamoxifen is appropriate. Switching to an aromatase inhibitor after confirmed menopause is also acceptable.`,
    },
    {
      id: 'q12',
      question: `A 29-year-old woman is 10 weeks pregnant and has a biopsy-proven 3 cm invasive ductal carcinoma with a clinically negative axilla. She wishes to continue the pregnancy. What is the most appropriate surgical plan now?`,
      options: [
        `Mastectomy with sentinel node biopsy using technetium-99m alone`,
        `Wide local excision with immediate radiotherapy`,
        `Defer all treatment until after delivery`,
        `Mastectomy with sentinel node biopsy using isosulfan blue dye`,
        `Termination of pregnancy, then breast conservation`,
      ],
      correctAnswer: 0,
      explanation: `In the first trimester, mastectomy is preferred because breast conservation would need radiotherapy, which cannot be given in pregnancy and would be delayed for months. Sentinel node biopsy with technetium-99m alone is considered safe as the fetal dose is very low; blue dyes are avoided because of anaphylaxis and, for methylene blue, possible teratogenicity. Deferring treatment allows progression. Termination does not improve maternal survival and is not required.`,
    },
    {
      id: 'q13',
      question: `A 46-year-old woman presents with a 12 cm fungating, bleeding, foul-smelling tumour of the right breast with multiple liver and bone metastases. She is ambulant and her liver function is preserved. Chemotherapy and a course of palliative radiotherapy have not controlled the breast wound, which now dominates her life and leaves her socially isolated. Which option best addresses her main problem?`,
      options: [
        `Stop all treatment and refer for terminal care only`,
        `Wide local excision of the ulcer edge`,
        `Axillary dissection to control nodal disease`,
        `Palliative (toilet) mastectomy with graft or flap closure if needed`,
        `Radical mastectomy including both pectoral muscles`,
      ],
      correctAnswer: 3,
      explanation: `A toilet mastectomy removes a fungating, bleeding, malodorous tumour to improve dignity, hygiene and quality of life in metastatic disease when systemic therapy and radiotherapy have not controlled it; a skin graft or flap is often needed for closure. Stopping all active care ignores a treatable symptom. Edge excision of the ulcer does not remove the tumour. Axillary dissection does not address the wound. Radical (Halsted) mastectomy adds morbidity without benefit.`,
    },
    {
      id: 'q14',
      question: `A 58-year-old woman is planned for breast-conserving surgery for a 1.5 cm tumour. Which one of the following is the strongest contraindication to breast conservation?`,
      options: [
        `Age under 40 years`,
        `Previous mantle radiotherapy for Hodgkin lymphoma`,
        `A central tumour just behind the areola`,
        `Invasive lobular histology`,
        `A family history of breast cancer in her sister`,
      ],
      correctAnswer: 1,
      explanation: `Breast conservation depends on whole-breast radiotherapy, and previous radiotherapy to the chest wall, such as mantle fields for lymphoma, usually precludes further irradiation, making mastectomy the safer choice. Young age is associated with higher local recurrence but is not a contraindication. Central tumours can be treated by central excision or oncoplastic techniques. Lobular histology needs careful imaging of extent but can be conserved. A family history alone does not prevent BCS.`,
    },
    {
      id: 'q15',
      question: `A 70-year-old woman has a 2.5 cm invasive cancer of the left breast. Clinical examination and axillary ultrasound are normal, liver function tests are normal and she has no bone pain. Which preoperative investigation is unnecessary?`,
      options: [
        `Bilateral mammography`,
        `Core biopsy with ER, PR and HER2 status`,
        `Full blood count and renal function`,
        `Axillary ultrasound`,
        `Isotope bone scan and CT of chest, abdomen and pelvis`,
      ],
      correctAnswer: 4,
      explanation: `In asymptomatic stage I and most stage II disease, the yield of systemic staging is very low and false positives cause delay, anxiety and further tests, so routine bone scan and CT are not recommended. They are indicated for stage III disease, symptoms, abnormal blood tests or neoadjuvant planning. Bilateral mammography assesses extent and the other breast, core biopsy with receptors is essential, baseline bloods are needed for anaesthesia and therapy, and axillary ultrasound guides axillary surgery.`,
    },
    {
      id: 'q16',
      question: `A 42-year-old woman with a 2 cm tumour and a clinically and sonographically negative axilla is to have sentinel node biopsy. The hospital has no nuclear medicine service. Which approach is most appropriate?`,
      options: [
        `Abandon sentinel node biopsy and perform level I–III dissection`,
        `Perform axillary node sampling of any four nodes`,
        `Omit axillary staging altogether`,
        `Blue dye sentinel node biopsy, with audit of identification rates and dissection if mapping fails`,
        `Wait until isotope becomes available before operating`,
      ],
      correctAnswer: 3,
      explanation: `Blue dye alone is an accepted sentinel node technique where isotope is unavailable, although identification rates are lower than with dual tracer; surgeons should audit their results and proceed to level I–II dissection if no sentinel node is found. Routine level I–III dissection overtreats a probably negative axilla. Random sampling is less accurate. Omitting staging loses key prognostic information that guides adjuvant therapy, and delaying surgery indefinitely risks progression.`,
    },
    {
      id: 'q17',
      question: `A 39-year-old woman with biopsy-proven axillary node metastasis (cN1) from a HER2-positive cancer receives neoadjuvant chemotherapy with trastuzumab. After treatment the axilla is clinically and sonographically normal. Which axillary procedure gives the lowest false-negative rate if sentinel node biopsy is chosen?`,
      options: [
        `Single-tracer blue dye mapping removing one node`,
        `Dual-tracer mapping removing at least three nodes, including the clipped biopsy-proven node`,
        `Removal of the hottest node only`,
        `Palpation-guided removal of any enlarged node`,
        `Internal mammary node sampling`,
      ],
      correctAnswer: 1,
      explanation: `After neoadjuvant chemotherapy in initially node-positive patients, the false-negative rate of sentinel node biopsy exceeded 10% overall in ACOSOG Z1071, but fell below 10% with dual tracer and three or more nodes, and falls further when the clipped, biopsy-proven node is also retrieved (targeted axillary dissection). Single-tracer, single-node or hottest-node-only approaches miss residual disease. Palpation alone is unreliable, and internal mammary sampling does not stage the axilla.`,
    },
    {
      id: 'q18',
      question: `A 62-year-old man has a hard, painless 2 cm lump eccentric to the left nipple, with nipple retraction. He has a sister treated for breast cancer at 40 years. Core biopsy confirms ER-positive invasive ductal carcinoma. Which statement about his management is most accurate?`,
      options: [
        `Mastectomy with axillary staging, then tamoxifen as the preferred endocrine therapy`,
        `Breast-conserving surgery is the standard, as the tumour is small`,
        `An aromatase inhibitor alone is preferred over tamoxifen in men`,
        `Genetic testing is not indicated because men rarely carry BRCA mutations`,
        `This is likely gynaecomastia and should be observed`,
      ],
      correctAnswer: 0,
      explanation: `Male breast cancer is usually treated by mastectomy, because the small breast volume and central position rarely allow good breast conservation, with sentinel node biopsy or axillary dissection. Most male cancers are ER positive and tamoxifen is preferred; aromatase inhibitors alone are less effective in men because they do not suppress testicular oestrogen production. BRCA2 is the strongest risk factor, so genetic testing is indicated. A hard, eccentric lump with nipple retraction is not gynaecomastia.`,
    },
    {
      id: 'q19',
      question: `On the fourth day after modified radical mastectomy, a 50-year-old diabetic woman has a dusky, black area 4 cm across at the centre of the lower skin flap. There is no fever and the drain output is serous. Which factor most likely contributed?`,
      options: [
        `Use of suction drains`,
        `Preservation of the intercostobrachial nerve`,
        `Early shoulder physiotherapy`,
        `Single-dose antibiotic prophylaxis`,
        `Thin skin flaps closed under tension`,
      ],
      correctAnswer: 4,
      explanation: `Skin flap necrosis results from devascularisation: flaps raised too thin, uneven or diathermy-damaged, closed under tension, often worsened by smoking and diabetes. It is prevented by raising flaps in the correct plane and grafting or using a flap rather than forcing closure. Suction drains reduce seroma and improve flap adherence. Preserving the intercostobrachial nerve does not affect flap blood supply. Gentle early physiotherapy and antibiotic prophylaxis do not cause necrosis.`,
    },
    {
      id: 'q20',
      question: `A 48-year-old woman has a 1 cm area of pleomorphic microcalcification on screening mammography. Stereotactic vacuum-assisted biopsy shows high-grade DCIS without invasion. She is to have wide local excision. What is the appropriate axillary management?`,
      options: [
        `Level I–II axillary dissection`,
        `Axillary radiotherapy`,
        `No axillary surgery`,
        `Sentinel node biopsy in all cases`,
        `Axillary ultrasound every 3 months`,
      ],
      correctAnswer: 2,
      explanation: `Pure DCIS cannot metastasise, so axillary staging is not needed when it is treated by wide local excision; if invasion is found in the specimen, a sentinel node biopsy can still be performed later. Sentinel node biopsy is performed for DCIS treated by mastectomy, or for large or high-risk lesions suspected to contain invasion, because later mapping after mastectomy is impossible. Dissection and axillary radiotherapy are overtreatment, and serial ultrasound has no role.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old woman from Enugu is found to carry a pathogenic BRCA1 mutation after treatment for triple-negative breast cancer. She has two children and does not want more. Which risk-reducing procedure has been shown to reduce mortality from ovarian cancer?`,
      options: [
        `Annual CA-125 and pelvic ultrasound`,
        `Contralateral breast MRI screening`,
        `Prophylactic tamoxifen for 5 years`,
        `Bilateral mastectomy`,
        `Risk-reducing bilateral salpingo-oophorectomy`,
      ],
      correctAnswer: 4,
      explanation: `Risk-reducing bilateral salpingo-oophorectomy, usually advised around 35–40 years for BRCA1 carriers once childbearing is complete, substantially reduces the risk of ovarian and fallopian tube cancer and reduces all-cause mortality. Surveillance with CA-125 and ultrasound has not been shown to reduce ovarian cancer mortality. MRI and bilateral mastectomy address breast cancer risk, not ovarian. Tamoxifen does not prevent ovarian cancer and is less useful in BRCA1 carriers, whose cancers are usually ER negative.`,
    },
    {
      id: 'q22',
      question: `A 64-year-old woman had mastectomy and axillary dissection for a 6 cm tumour with 5 of 14 nodes positive (pT3 N2a). What is the role of postmastectomy radiotherapy?`,
      options: [
        `Not indicated, because mastectomy has removed the breast`,
        `Indicated only if margins are positive`,
        `Indicated to the chest wall and regional nodes because of T3 size and four or more positive nodes`,
        `Indicated only for the axilla, as the dissection was incomplete`,
        `Indicated only if she declines chemotherapy`,
      ],
      correctAnswer: 2,
      explanation: `Postmastectomy radiotherapy to the chest wall and regional nodes is standard for four or more positive nodes and for T3 or T4 tumours; she has both. The EBCTCG meta-analysis showed it reduces locoregional recurrence and breast cancer mortality in node-positive women. Mastectomy alone does not remove the risk of chest wall recurrence. Positive margins are another indication, not the only one. A dissection retrieving 14 nodes is adequate, and radiotherapy complements, not replaces, chemotherapy.`,
    },
    {
      id: 'q23',
      question: `A 79-year-old frail woman with heart failure and dementia has a 3 cm strongly ER-positive, HER2-negative breast cancer with a clinically negative axilla. Her family want treatment that keeps her comfortable at home. What is the most appropriate management?`,
      options: [
        `Primary endocrine therapy with an aromatase inhibitor, with monitoring of response`,
        `Modified radical mastectomy under general anaesthesia`,
        `Neoadjuvant anthracycline chemotherapy`,
        `Wide local excision followed by whole-breast radiotherapy over 3 weeks`,
        `No treatment because of her age`,
      ],
      correctAnswer: 0,
      explanation: `For frail older women with strongly ER-positive tumours and limited life expectancy, primary endocrine therapy with an aromatase inhibitor controls disease for long periods in many patients with minimal toxicity, and surgery under local anaesthesia can be reserved for progression. Major surgery under general anaesthesia and anthracycline chemotherapy carry high risk in heart failure. Daily radiotherapy visits are burdensome. Withholding all treatment on age alone is inappropriate when an effective, gentle option exists.`,
    },
    {
      id: 'q24',
      question: `A 44-year-old woman with a 5 cm tumour in a moderate-sized breast wishes to keep her breast. Core biopsy shows a HER2-positive, ER-negative invasive carcinoma with a clinically negative axilla, and radiotherapy is available. What is the best plan to give her the chance of breast conservation?`,
      options: [
        `Immediate wide local excision accepting a poor cosmetic result`,
        `Mastectomy, as conservation is impossible at this size`,
        `Endocrine therapy for 6 months, then reassess`,
        `Neoadjuvant chemotherapy with trastuzumab, then breast-conserving surgery if the tumour shrinks`,
        `Radiotherapy first, then wide local excision`,
      ],
      correctAnswer: 3,
      explanation: `Neoadjuvant chemotherapy with HER2-directed therapy produces high response rates in HER2-positive disease, often allowing breast conservation in a tumour initially too large relative to the breast, and identifies patients without complete response who benefit from further therapy. Immediate excision gives poor cosmesis or positive margins, and mastectomy is premature. Endocrine therapy is ineffective in ER-negative disease. Preoperative radiotherapy is not standard and complicates surgery and reconstruction. A marker clip should be placed first.`,
    },
    {
      id: 'q25',
      question: `A 61-year-old woman has had a chronically swollen right arm for most of the eleven years since mastectomy, axillary dissection and nodal radiotherapy. She now has a raised purple nodule on the swollen forearm that bleeds easily. What is the most important next step?`,
      options: [
        `Increase compression bandaging`,
        `Biopsy of the nodule`,
        `Oral antibiotics for cellulitis`,
        `Reassure her that this is a haemangioma`,
        `Manual lymphatic drainage only`,
      ],
      correctAnswer: 1,
      explanation: `A purple, bleeding nodule in a chronically lymphoedematous arm after breast cancer treatment raises the suspicion of lymphangiosarcoma (Stewart–Treves syndrome), a rare but aggressive angiosarcoma, or of cutaneous recurrence. Biopsy is mandatory. Compression and manual lymphatic drainage treat lymphoedema but not the nodule. Antibiotics are for cellulitis, which presents as spreading erythema, warmth and fever. Reassurance without histology risks missing a lethal tumour that needs radical excision.`,
    },
  ],
};

export default article;
