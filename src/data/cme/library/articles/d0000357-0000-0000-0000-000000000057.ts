import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Breast Disease: From Benign Conditions to Malignancy',

  overview: `The breast clinic is one of the busiest outpatient services in any Nigerian teaching hospital, and the woman who walks into it with "a lump in my breast" is usually frightened, often late, and almost always asking one question: is it cancer? Most breast complaints seen in a general surgical clinic are benign. Fibroadenomas, cysts, nodularity, cyclical pain, infection and nipple discharge together far outnumber cancer, especially in women under 35 years. Yet breast cancer is now the most commonly diagnosed cancer among women worldwide and in Nigeria, and in our setting it presents at a younger age and a later stage than in high-income countries. The surgeon's task is therefore twofold: to reassure and discharge the many women with benign disease after a sound assessment, and to identify, stage and treat the women with cancer without delay.

This lecture follows the clinical journey from benign to malignant. It begins with the applied anatomy, development and physiology of the breast, because almost every benign condition is best understood as an aberration of normal development, cyclical change or involution. It then sets out the structured clinical assessment and the principle of triple assessment, the imaging and tissue diagnosis on which every decision rests, and the classification and management of the common benign conditions: fibroadenoma and phyllodes tumour, cysts, mastalgia, infections and inflammatory conditions, and nipple discharge. Proliferative lesions and in situ carcinoma form the bridge between benign and malignant disease, and the lecture explains which benign histological findings carry a meaningful cancer risk.

The second half deals with breast cancer: epidemiology and risk factors (including hereditary cancer), pathology and molecular subtypes, clinical presentation, TNM staging and the staging work-up, surgical management of the breast and axilla, systemic therapy and radiotherapy, locally advanced and metastatic disease, and follow-up. Special groups (men, pregnant and lactating women, adolescents and the elderly) are considered separately, and a final section addresses practice in resource-limited settings, where the gap between guideline and reality is widest and where the surgeon's judgement matters most.

For the final-year student the aim is safe, examinable competence: to take a breast history, examine properly, request the right tests in the right order, recognise a cancer clinically, and explain a management plan. For the resident preparing for Part I and Part II examinations the lecture adds the evidence base behind modern practice: the landmark trials of breast conservation and axillary surgery, the biology that drives systemic therapy, and the decisions that must be made at a multidisciplinary team meeting.`,

  learningObjectives: [
    'Describe the development, anatomy, blood supply and lymphatic drainage of the breast and relate them to clinical findings and surgical procedures',
    'Take a focused breast history, perform a complete breast and axillary examination, and apply triple assessment with correct interpretation of imaging (BI-RADS) and tissue diagnosis',
    'Classify benign breast disorders using the ANDI framework and manage fibroadenoma, phyllodes tumour, cysts, mastalgia, breast infections and nipple discharge',
    'Explain the cancer risk attached to non-proliferative, proliferative and atypical lesions and the management of lobular neoplasia and ductal carcinoma in situ',
    'Summarise the epidemiology and risk factors of breast cancer globally and in Nigeria, including hereditary breast cancer and the indications for genetic referral',
    'Describe the histological types, grading and molecular subtypes of breast cancer and use the AJCC TNM system to stage a patient and plan a staging work-up',
    'Outline the surgical options for the breast and axilla, including breast-conserving surgery, mastectomy, sentinel lymph node biopsy and axillary dissection, with their indications and complications',
    'Explain the principles of neoadjuvant and adjuvant chemotherapy, endocrine therapy, HER2-targeted therapy and radiotherapy, and adapt management to resource-limited settings and special groups',
  ],

  sections: [
    {
      title: 'Applied Anatomy, Development and Physiology',
      content: `The breast is a modified apocrine sweat gland lying in the superficial fascia of the anterior chest wall. Understanding its development explains congenital anomalies; understanding its anatomy explains the spread of cancer and the conduct of surgery; and understanding its cyclical physiology explains most benign disease.`,
      subsections: [
        {
          title: 'Development and congenital anomalies',
          content: `The breast develops from the mammary ridge (milk line), a band of ectodermal thickening that runs from the axilla to the groin in the sixth week of fetal life. Most of the ridge regresses, leaving a single pectoral bud on each side. Failure of regression produces accessory nipples (polythelia) or accessory breast tissue (polymastia) anywhere along the line, most commonly in the axilla. Accessory axillary breast tissue is common in Nigerian women, often noticed first in pregnancy or lactation as a tender swelling, and it can develop any disease that affects the breast, including cancer.

Other anomalies include amastia (absence of the breast, sometimes with absent pectoralis major in Poland syndrome), hypoplasia, juvenile (virginal) hypertrophy, tuberous breast deformity and inverted nipples. At puberty, oestrogen drives ductal growth and progesterone lobular development; asymmetry is common and usually physiological. In the neonate, maternal hormones can cause transient breast enlargement and even "witch's milk"; this resolves without treatment and the bud must never be biopsied or incised, because removal of the breast bud in a child causes amastia.`,
        },
        {
          title: 'Gross anatomy and blood supply',
          content: `The adult breast extends from the second to the sixth rib and from the lateral border of the sternum to the mid-axillary line. Its axillary tail (of Spence) passes through the deep fascia into the axilla. The gland lies on the pectoralis major, serratus anterior and the aponeurosis of the external oblique, separated from them by the retromammary space, which is why a benign or early malignant lump moves freely on the contracted pectoral muscle.

The breast consists of 15–20 lobes, each drained by a lactiferous duct that opens on the nipple. Each lobe contains many terminal duct lobular units (TDLU), the functional unit of the breast and the site where most benign and malignant disease arises. Fibrous bands, the suspensory ligaments of Cooper, run from the dermis to the deep fascia; infiltration and shortening of these ligaments by tumour produces skin dimpling and tethering.

Arterial supply comes from the internal thoracic (mammary) artery through its perforating branches (mainly the second to fourth intercostal spaces), the lateral thoracic and thoracoacromial branches of the axillary artery, and the lateral branches of the posterior intercostal arteries. Venous drainage follows the arteries; communication with the vertebral venous plexus (Batson plexus) explains spread to the vertebrae. The nipple–areola complex receives sensation mainly from the fourth intercostal nerve.`,
        },
        {
          title: 'Lymphatic drainage and the axilla',
          content: `About three quarters of breast lymph drains to the axillary nodes; most of the rest drains to the internal mammary nodes, with a small contribution to supraclavicular, interpectoral (Rotter) and contralateral routes. Medial and central tumours can drain to the internal mammary chain, but all quadrants drain predominantly to the axilla.

Axillary nodes are described surgically by their relation to the pectoralis minor:

| Level | Position | Clinical relevance |
|---|---|---|
| Level I | Lateral to (below) pectoralis minor | First nodes involved; usually contain the sentinel node |
| Level II | Behind pectoralis minor, includes interpectoral nodes | Removed with level I in a standard axillary dissection |
| Level III | Medial to (above) pectoralis minor, apical/infraclavicular | Involvement implies advanced nodal disease (N3a) |

Important nerves in the axilla are the long thoracic nerve (to serratus anterior; injury causes winging of the scapula), the thoracodorsal nerve (to latissimus dorsi, with its vessels the pedicle of the latissimus dorsi flap), the intercostobrachial nerve (sensation of the medial upper arm; often sacrificed, causing numbness) and the medial and lateral pectoral nerves. The axillary vein forms the upper limit of a standard dissection.`,
        },
        {
          title: 'Physiology across the life cycle',
          content: `The breast is never static. During each menstrual cycle, rising oestrogen and progesterone in the luteal phase cause stromal oedema, ductal proliferation and premenstrual swelling and tenderness, which resolve with menstruation. This is why breasts are best examined and imaged in the week after the period. In pregnancy, oestrogen, progesterone, prolactin and human placental lactogen produce marked lobular proliferation; after delivery the fall in progesterone with high prolactin initiates lactation, and suckling sustains it through prolactin and oxytocin.

From about the age of 35 years the breast begins to involute: lobules regress and glandular tissue is replaced by fat, a process complete after the menopause. Involution is untidy. Lobules that regress unevenly form cysts, stroma that persists forms areas of nodularity, and ducts that dilate become duct ectasia. As breasts become more fatty with age, mammography becomes more sensitive, which is one reason why it is the first imaging test after 40 years but ultrasound is preferred in young, dense breasts.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment and Triple Assessment',
      content: `Every woman with a breast symptom deserves a structured assessment that ends in a confident diagnosis. The principle is triple assessment: clinical assessment, imaging and tissue sampling (cytology or histology). A diagnosis of a benign condition is safe only when all three are concordant. If any one of the three is suspicious, the lesion is treated as suspicious until proven otherwise.`,
      subsections: [
        {
          title: 'History',
          content: `Ask about the presenting symptom (lump, pain, nipple discharge, nipple change, skin change, axillary swelling), its duration and change, and its relation to the menstrual cycle. Record the age, parity, age at first full-term pregnancy, breastfeeding history, age at menarche and menopause, use of hormonal contraception or menopausal hormone therapy, previous breast biopsies and their histology, and prior chest irradiation. Take a careful family history of breast, ovarian, prostate and pancreatic cancer on both sides of the family, with the age at diagnosis of each relative.

Ask also about symptoms of metastasis: bone pain (especially back pain), breathlessness or cough, abdominal distension or jaundice, headache, vomiting or weakness. Many Nigerian women present after a long interval and may already have used herbal preparations, incisions or traditional treatments on the breast; ask about these without judgement, because they explain ulceration, infection and delay, and the answers shape counselling.`,
        },
        {
          title: 'Examination',
          content: `Examination is done with a chaperone, with the patient sitting and then lying with the arm behind the head.

1. Inspect with the arms by the side, then raised above the head, then pressing on the hips to contract the pectorals. Look for asymmetry, skin dimpling or tethering, peau d'orange, erythema, ulceration, nipple retraction, deviation or eczema, and visible lumps.
2. Palpate both breasts systematically with the flat of the fingers, including the axillary tail and the area behind the nipple, starting with the normal side.
3. For a lump, record site (quadrant and clock face, distance from the nipple), size in centimetres, shape, surface, consistency, margins, mobility, tenderness and fixity to skin or to the pectoral muscle (test with the muscle contracted).
4. Examine both axillae, supporting the patient's arm, and both supraclavicular fossae.
5. Examine for distant spread: liver, lungs (effusion), spine tenderness, and neurological signs where indicated.

Clinical features of a cancer include a hard, irregular, painless lump with ill-defined margins, skin tethering or fixity, nipple retraction of recent onset, peau d'orange, and hard, matted or fixed nodes. None of these features is perfectly reliable: a young woman's cancer may feel smooth and mobile, and a fibroadenoma in an older woman may feel hard. This is why tissue diagnosis is compulsory.`,
        },
        {
          title: 'Imaging and the BI-RADS scale',
          content: `Ultrasound is the first-line imaging test in women under about 35–40 years, in pregnancy and lactation, and for characterising any palpable lump at any age (solid versus cystic). Mammography is the first-line test in women over 35–40 years and is the only test that reliably shows microcalcification, the usual sign of ductal carcinoma in situ. A suspicious lump in an older woman therefore needs both. MRI is reserved for specific indications: invasive lobular cancer when extent is uncertain, discordance between examination and imaging, occult primary with axillary nodal metastasis, assessment of response to neoadjuvant therapy, implant integrity, and screening of very high-risk women.

Imaging reports use the American College of Radiology Breast Imaging Reporting and Data System (BI-RADS):

| BI-RADS | Meaning | Action |
|---|---|---|
| 0 | Incomplete | Further imaging needed |
| 1 | Negative | Routine care |
| 2 | Benign finding | Routine care |
| 3 | Probably benign (malignancy risk 2% or less) | Short-interval follow-up, or biopsy if palpable or anxious |
| 4 | Suspicious (subdivided 4A, 4B, 4C) | Tissue diagnosis |
| 5 | Highly suggestive of malignancy (risk 95% or more) | Tissue diagnosis |
| 6 | Known biopsy-proven cancer | Treatment |

The UK uses a similar five-point scale (U1–U5 for ultrasound, M1–M5 for mammography, P1–P5 for clinical assessment), and many Nigerian centres follow it. Typical malignant features are a spiculated or irregular mass, a mass taller than it is wide on ultrasound with posterior acoustic shadowing, and clustered pleomorphic or linear branching microcalcification.`,
        },
        {
          title: 'Tissue diagnosis',
          content: `Core needle biopsy (14G or 16G, ideally under ultrasound guidance) is the preferred method because it provides histology: it distinguishes invasive from in situ cancer, gives the histological type and grade, and supplies tissue for oestrogen receptor (ER), progesterone receptor (PR) and HER2 testing before any treatment. In locally advanced or inoperable cancer, it is the only way to obtain receptor status before neoadjuvant therapy, and it should always precede chemotherapy.

Fine needle aspiration cytology (FNAC) is cheap, quick and widely available, and it remains useful for aspirating cysts, sampling axillary nodes and confirming obvious cancer where core biopsy is not available. Its limitations are that it cannot reliably distinguish in situ from invasive disease, it needs an experienced cytopathologist, and an inadequate or benign result does not exclude cancer. Cytology is reported C1 (inadequate) to C5 (malignant); core biopsy B1 (normal tissue) to B5 (malignant, with B5a in situ and B5b invasive).

Excision biopsy is now rarely the first diagnostic step. It is reserved for discordant results, lesions that cannot be sampled otherwise, and suspected phyllodes tumour or papillary lesions where a core may be unrepresentative. An incisional biopsy of a fungating mass or a punch biopsy of skin is appropriate when the diagnosis is clinically obvious and the tumour is inoperable.`,
        },
      ],
    },
    {
      title: 'Classification of Benign Breast Disorders',
      content: `Benign breast disorders are best understood through the concept of aberrations of normal development and involution (ANDI), proposed by Hughes, Mansel and Webster. Most so-called benign "diseases" are exaggerations of normal processes occurring at a predictable stage of reproductive life, and only at the extreme of the spectrum do they become disease. The framework explains why fibroadenomas appear in young women, cysts in women approaching the menopause and duct ectasia in older women, and it discourages the outdated catch-all term "fibrocystic disease".`,
      subsections: [
        {
          title: 'The ANDI framework',
          content: `| Life stage | Normal process | Aberration | Disease end of spectrum |
|---|---|---|---|
| Early reproductive (15–25 years) | Lobule formation, stromal growth | Fibroadenoma, juvenile hypertrophy | Giant fibroadenoma, gigantomastia, multiple fibroadenomas |
| Mature reproductive (25–40 years) | Cyclical hormonal change | Cyclical mastalgia, nodularity | Incapacitating mastalgia |
| Involution (35–55 years) | Lobular involution, ductal involution, epithelial turnover | Macrocysts, sclerosing adenosis, duct dilatation, mild hyperplasia | Periductal mastitis with abscess and fistula, epithelial hyperplasia with atypia |

A practical clinical classification groups benign conditions by the presenting complaint, which is how patients present to the clinic: discrete lumps (fibroadenoma, cyst, phyllodes tumour, fat necrosis, lipoma, galactocele), nodularity and pain, infection and inflammation, and nipple discharge or nipple change.`,
        },
        {
          title: 'Fibroadenoma',
          content: `Fibroadenoma is the commonest benign breast tumour and the commonest cause of a discrete breast lump in women under 30 years. It arises from a whole lobule and contains both stromal and epithelial elements. It is often multiple and bilateral, and in clinical series from Nigeria and elsewhere in Africa it is a very frequent indication for breast surgery in young women.

Clinically it is a smooth, firm, rubbery, well-defined, highly mobile, painless lump, the "breast mouse". On ultrasound it is a well-circumscribed, oval, homogeneous hypoechoic mass, wider than tall. Diagnosis rests on triple assessment; a core biopsy is advised for lumps in women over about 25 years, for any atypical imaging feature, and for lumps that are enlarging.

Management:
- A small fibroadenoma with concordant benign triple assessment can be left alone with reassurance; a substantial minority regress spontaneously over several years and most stop growing.
- Excision is offered for lumps larger than about 3–4 cm, those that grow, those with atypical features, and at patient request.
- Excision is through a cosmetically placed incision (circumareolar or along Langer lines), shelling the lump out with minimal removal of normal tissue.

Giant fibroadenoma (usually defined as larger than 5 cm) and juvenile fibroadenoma in adolescents grow rapidly and can distort the breast; they are enucleated with care to preserve the developing breast. A complex fibroadenoma (containing cysts, sclerosing adenosis or calcification) carries a slightly increased long-term cancer risk, but this does not change management of the lump itself.`,
        },
        {
          title: 'Phyllodes tumour',
          content: `Phyllodes tumour (previously cystosarcoma phyllodes) is a fibroepithelial tumour with a cellular stroma that forms leaf-like projections into cleft-like spaces. It usually occurs in women aged 35–55 years, about a decade or more older than the typical fibroadenoma patient, and presents as a rapidly enlarging, smooth, lobulated mass that may become very large, stretch the skin with dilated veins, and even ulcerate from pressure without being malignant.

Tumours are classified as benign, borderline or malignant according to stromal cellularity, atypia, mitotic count, stromal overgrowth and the nature of the margin. Malignant phyllodes tumours behave like sarcomas: they spread by the blood (mainly to the lungs and bone) and rarely to the axillary nodes, so axillary surgery is not routinely indicated.

Core biopsy may not distinguish a phyllodes tumour from a cellular fibroadenoma. Suspect it in a lump that is large, growing quickly, or occurs in an older woman. Treatment is wide local excision with a clear margin (a margin of about 1 cm has been traditional, although recent evidence suggests that a clear margin matters more than its width for benign tumours); simple mastectomy is needed for very large tumours. Local recurrence is the main problem after inadequate excision, which is why simple enucleation, appropriate for a fibroadenoma, is inadequate for phyllodes. Radiotherapy is considered for malignant tumours after excision.`,
        },
        {
          title: 'Breast cysts',
          content: `Cysts are fluid-filled, distended involuting lobules. They are commonest in women aged 35–50 years and are rare after the menopause unless the woman takes hormone therapy. They may be single or multiple, appear suddenly and be painful. Clinically a cyst is smooth and well defined; it may be fluctuant or tense and hard.

Ultrasound is diagnostic: a simple cyst is anechoic with a thin wall and posterior acoustic enhancement. Symptomatic simple cysts can be aspirated to dryness. Aspirated fluid is usually straw-coloured, green or brown; it need not be sent for cytology unless it is bloodstained. Indications for further investigation (core biopsy or excision) are a bloodstained aspirate, a residual mass after aspiration, rapid refilling of the same cyst, and a complex cyst with a solid intracystic component on ultrasound, which raises the possibility of an intracystic papilloma or carcinoma. Simple cysts do not need follow-up imaging. Women with cysts have a very small increase in later cancer risk, not enough to justify special surveillance.`,
        },
        {
          title: 'Mastalgia and nodularity',
          content: `Breast pain is the most common breast symptom. It is classified as cyclical (related to the menstrual cycle, usually bilateral, upper outer quadrant, worse premenstrually), non-cyclical (often unilateral, localised, older women), and extramammary (musculoskeletal chest wall pain, costochondritis or Tietze syndrome, cervical radiculopathy, angina, gallbladder disease). Pain alone is a rare presentation of breast cancer, but every patient must be examined and, if over 35–40 years, offered mammography to exclude a lesion and to reassure.

A pain chart kept over two or three cycles distinguishes cyclical from non-cyclical pain. Management is stepwise:
1. Reassurance after a normal assessment, which is all that most women need.
2. A well-fitted, supportive bra, worn at night as well in severe cases.
3. Simple analgesia and topical non-steroidal anti-inflammatory gel, which has trial support for non-cyclical pain.
4. Review of hormonal medication, and reduction of caffeine if the patient wishes (evidence is weak).
5. For severe, persistent cyclical pain, specialist use of hormonal agents such as tamoxifen 10 mg orally daily (off-label, with counselling about side effects) or danazol; bromocriptine is no longer recommended because of side effects.

Evening primrose oil has not been shown to be better than placebo in controlled trials. Diffuse lumpiness (nodularity) without a dominant mass is common and normal; it should be re-examined after the next menstrual period, and any persisting asymmetric area should undergo triple assessment.`,
        },
      ],
    },
    {
      title: 'Infective and Inflammatory Conditions',
      content: `Breast infection is common in Nigerian practice, both in lactating women and in non-lactating women with periductal mastitis. The surgeon's two duties are to treat the infection adequately and to avoid missing an inflammatory or locally advanced cancer that mimics infection. A "breast abscess" that does not resolve, recurs, or occurs in a non-lactating woman over 40 years must be biopsied.`,
      subsections: [
        {
          title: 'Lactational mastitis and abscess',
          content: `Lactational infection usually occurs in the first weeks after delivery or at weaning. Milk stasis from poor attachment or infrequent feeding is followed by infection, most often with Staphylococcus aureus entering through a cracked nipple. The breast becomes painful, red, warm and swollen, and the patient is febrile.

Management of mastitis:
- Continue breastfeeding or express from the affected breast; stopping causes stasis and worsens infection. The milk is safe for a healthy term infant.
- Correct latch and feeding technique with help from a midwife or lactation nurse.
- Give analgesia and an anti-staphylococcal antibiotic early, for example flucloxacillin 500 mg orally 6-hourly (doses up to 1 g are used) or, in penicillin allergy, erythromycin or clarithromycin; continue for 10–14 days.

If a fluctuant or ultrasound-proven abscess forms, the modern first-line treatment is ultrasound-guided needle aspiration (repeated every 2–3 days as needed) with antibiotics. Many small abscesses settle without incision, giving better cosmetic results. Incision and drainage is reserved for large, multiloculated abscesses, abscesses with thinned or necrotic overlying skin, and failure of aspiration; a small incision over the point of maximal fluctuance, along the skin crease, with breaking of loculi and loose packing, is enough. Pus is sent for culture, especially as methicillin-resistant Staphylococcus aureus is increasingly reported.`,
        },
        {
          title: 'Periductal mastitis and duct ectasia',
          content: `Periductal mastitis and duct ectasia were once regarded as one condition but are now considered distinct. Periductal mastitis affects younger women, is strongly associated with cigarette smoking, and presents with periareolar inflammation, a subareolar abscess, or a mammary duct fistula that discharges at the edge of the areola. Anaerobes and mixed organisms are common, so treatment is with co-amoxiclav, or flucloxacillin with metronidazole. Recurrent infection is typical. Definitive treatment for recurrent disease is excision of the major ducts (Hadfield operation), or fistulectomy with excision of the diseased duct, and smoking cessation is essential.

Duct ectasia is an involutional dilatation of the major subareolar ducts in older women. It causes thick, creamy, multicoloured nipple discharge from several ducts, slit-like nipple retraction, and sometimes a subareolar mass. Slit-like central retraction is typical of benign disease, whereas recent circumferential retraction or retraction pulling the nipple to one side suggests cancer. Mammography may show coarse rod-like calcification. Treatment is reassurance, with total duct excision for troublesome discharge or retraction after cancer is excluded.`,
        },
        {
          title: 'Granulomatous and tuberculous mastitis',
          content: `Idiopathic granulomatous mastitis affects young, parous women within a few years of pregnancy. It presents with a firm, often painful mass with inflammation, multiple abscesses and sinuses, and it is notorious for mimicking cancer on examination and imaging. Diagnosis is by core biopsy showing non-caseating lobulocentric granulomas, with exclusion of tuberculosis, fungal infection and sarcoidosis; Corynebacterium species are associated in some cases. Treatment is conservative where possible: drainage of abscesses, observation, corticosteroids or methotrexate in selected cases; wide excision often leads to recurrence and poor wound healing.

Tuberculous mastitis is uncommon but seen in endemic regions including Nigeria. It may be primary or secondary to pulmonary or nodal tuberculosis and presents as a mass, abscess or chronic discharging sinus, often with axillary nodes. Diagnosis is by histology showing caseating granulomas, with acid-fast bacilli or a positive Xpert MTB/RIF assay on tissue or pus. Treatment is standard antituberculous chemotherapy, with drainage or limited excision as needed. Coexistence with HIV infection should be sought.`,
        },
        {
          title: 'Fat necrosis and other conditions',
          content: `Fat necrosis follows trauma, surgery, radiotherapy or anticoagulation, although many patients recall no injury. It produces a hard, irregular lump that may tether the skin and may calcify, mimicking cancer clinically and radiologically. Triple assessment is mandatory; once core biopsy confirms fat necrosis, no further treatment is needed and the lump often shrinks.

Other conditions include galactocele (a milk-filled cyst during or after lactation, diagnosed and treated by aspiration), lipoma, hamartoma, Mondor disease (superficial thrombophlebitis of a breast vein producing a tender cord, which is self-limiting but occasionally associated with an underlying cancer), and skin conditions such as sebaceous cysts and hidradenitis suppurativa in the inframammary fold.`,
        },
      ],
    },
    {
      title: 'Nipple Discharge and Nipple Disorders',
      content: `Nipple discharge accounts for a modest proportion of breast clinic referrals but causes great anxiety. The key distinction is between physiological discharge (bilateral, multiple ducts, expressed rather than spontaneous, clear, milky or green) and pathological discharge (unilateral, single duct, spontaneous, persistent, bloodstained or clear watery). Only a small proportion of women with pathological discharge have cancer, but it must be excluded.`,
      subsections: [
        {
          title: 'Causes of nipple discharge',
          content: `| Character | Usual cause | Key points |
|---|---|---|
| Milky, bilateral | Galactorrhoea | Pregnancy test, prolactin, drug history, thyroid function |
| Multicoloured, thick, several ducts | Duct ectasia | Benign; reassure |
| Purulent | Periductal mastitis or abscess | Antibiotics; look for smoking |
| Bloodstained or serous, single duct | Intraductal papilloma (most), DCIS or cancer (minority) | Imaging and investigation of the duct |
| Bloodstained in pregnancy | Epithelial proliferation of pregnancy | Usually benign; still image the breast |

Galactorrhoea outside pregnancy and lactation should prompt a drug history (antipsychotics, metoclopramide, methyldopa, some antidepressants), pregnancy testing, serum prolactin and thyroid function; a raised prolactin requires evaluation for a pituitary adenoma.`,
        },
        {
          title: 'Investigation of pathological discharge',
          content: `Examination identifies the discharging duct and any associated mass; pressure around the areola may reveal a trigger point corresponding to the duct. Test the discharge for blood if needed. Imaging comprises mammography (over 35–40 years) and ultrasound of the retroareolar area, which may show a dilated duct with an intraluminal mass. Cytology of the discharge has low sensitivity and a negative result is not reassuring.

Intraductal papilloma is the commonest cause of a single-duct bloodstained discharge. A solitary central papilloma without atypia carries little extra cancer risk; multiple peripheral papillomas and papillomas with atypia carry more. Where imaging shows a lesion, ultrasound-guided core biopsy or vacuum-assisted excision is performed. Where the discharge is persistent and troublesome or bloodstained and imaging is normal, microdochectomy (excision of the single affected duct, after cannulating it with a lacrimal probe) gives both diagnosis and treatment in a woman who may wish to breastfeed; total duct excision is preferred in older women and for multiple-duct discharge.`,
        },
        {
          title: "Paget's disease of the nipple",
          content: `Paget's disease of the nipple is an eczematoid change of the nipple caused by malignant cells (Paget cells) within the epidermis, almost always associated with an underlying DCIS or invasive carcinoma. It begins on the nipple and spreads to the areola, whereas eczema usually begins on the areola, is often bilateral and itches, and spares the nipple. Persistent nipple erosion, crusting or ulceration must never be treated repeatedly with steroid creams: perform a punch or wedge biopsy of the nipple, with mammography and ultrasound to find the underlying lesion. Treatment is that of the underlying cancer; central breast-conserving surgery including the nipple–areola complex is possible when disease is limited, otherwise mastectomy.`,
        },
      ],
    },
    {
      title: 'Proliferative Lesions and In Situ Carcinoma',
      content: `Some benign histological findings indicate an increased risk of later breast cancer in either breast. The classic work of Dupont and Page divided benign breast lesions into non-proliferative, proliferative without atypia and atypical hyperplasia, with rising relative risks. Recognising these categories prevents two opposite errors: alarming women with harmless findings, and discharging women whose biopsy showed atypia.`,
      subsections: [
        {
          title: 'Risk attached to benign histology',
          content: `| Category | Examples | Approximate relative risk of later cancer |
|---|---|---|
| Non-proliferative | Cysts, mild hyperplasia, duct ectasia, simple fibroadenoma, apocrine metaplasia | No meaningful increase (about 1) |
| Proliferative without atypia | Usual ductal hyperplasia, sclerosing adenosis, complex fibroadenoma, papilloma, radial scar | Slight increase (about 1.5–2) |
| Atypical hyperplasia | Atypical ductal hyperplasia (ADH), atypical lobular hyperplasia (ALH) | Moderate increase (about 4–5) |
| Lobular carcinoma in situ | Classic LCIS | Increased (about 8–10), bilateral |

A family history of breast cancer adds to the risk in women with atypia. When ADH, a radial scar, a papilloma with atypia or flat epithelial atypia is found on core biopsy, the lesion is usually excised or removed by vacuum-assisted excision, because a proportion are upgraded to DCIS or invasive cancer when the whole lesion is examined.`,
        },
        {
          title: 'Lobular neoplasia (ALH and LCIS)',
          content: `Lobular carcinoma in situ is a proliferation of discohesive cells (with loss of E-cadherin) filling and distending the acini of the lobule. Classic LCIS is usually an incidental finding, does not form a lump and is not seen on mammography. It is regarded mainly as a marker of increased risk in both breasts rather than a direct precursor, and the cancers that follow may be ductal or lobular. When classic LCIS is found on core biopsy, excision or vacuum excision is advised if it is discordant with imaging or accompanies another lesion that needs excision; many centres now observe classic LCIS that is an incidental, radiologically concordant finding, because the upgrade rate in that setting is low. Thereafter management is surveillance with annual mammography, and discussion of risk-reducing endocrine therapy (tamoxifen, or an aromatase inhibitor after the menopause). Pleomorphic and florid LCIS behave more like DCIS and are excised to clear margins.`,
        },
        {
          title: 'Ductal carcinoma in situ (DCIS)',
          content: `DCIS is a proliferation of malignant epithelial cells confined within the ducts by an intact basement membrane. It cannot metastasise while it remains in situ, but it is a non-obligate precursor of invasive ductal cancer. It was rare before mammographic screening; today it forms a substantial proportion of screen-detected cancers. In unscreened populations, including most of Nigeria, it is seen less often and may present as a lump, nipple discharge or Paget's disease.

DCIS is graded low, intermediate or high; high-grade DCIS with comedo necrosis is most likely to recur and progress. On mammography it typically appears as clustered, pleomorphic or linear branching microcalcification.

Treatment aims to prevent invasive recurrence:
- Breast-conserving surgery with a clear margin (a margin of at least 2 mm is recommended by the SSO–ASTRO–ASCO consensus) followed by whole-breast radiotherapy, which roughly halves the risk of local recurrence. Omission of radiotherapy may be considered in carefully selected small, low-grade lesions.
- Mastectomy for extensive (large or multicentric) DCIS, or when clear margins cannot be achieved with a good cosmetic result; immediate reconstruction is ideal.
- Sentinel node biopsy is not needed for DCIS treated by breast conservation, but is performed with mastectomy (because it cannot be done afterwards) and when invasion is suspected.
- Endocrine therapy may be offered for ER-positive DCIS to reduce ipsilateral and contralateral events.`,
        },
      ],
    },
    {
      title: 'Breast Cancer: Epidemiology and Risk Factors',
      content: `Breast cancer is the most commonly diagnosed cancer worldwide and the leading cause of cancer death among women. GLOBOCAN 2020 estimated about 2.3 million new cases worldwide in that year, overtaking lung cancer as the most common cancer overall. Incidence is highest in high-income countries, but mortality relative to incidence is far higher in sub-Saharan Africa, where survival is substantially worse.

In Nigeria breast cancer is the most common cancer in women and the leading cause of female cancer death, ahead of cervical cancer. Hospital series from across the country, including Enugu, consistently describe three features: a younger age at presentation (the peak is commonly in the fourth and fifth decades, about a decade earlier than in Western populations, partly reflecting the younger age structure of the population), late presentation with most patients having stage III or IV disease at diagnosis, and a relatively high proportion of high-grade and hormone receptor-negative tumours in several series. Delay is driven by lack of awareness, fear, cost, distance, belief in spiritual or herbal remedies, and the absence of organised screening. Male breast cancer is rare but appears to form a slightly larger proportion of breast cancer in some African series than in Western ones.`,
      subsections: [
        {
          title: 'Risk factors',
          content: `| Category | Factor | Comment |
|---|---|---|
| Demographic | Female sex, increasing age | Age is the strongest single risk factor overall |
| Hormonal (endogenous) | Early menarche, late menopause, nulliparity, late first full-term pregnancy, not breastfeeding | Longer lifetime exposure to oestrogen and progesterone |
| Hormonal (exogenous) | Combined menopausal hormone therapy, current combined oral contraception | Small increases that fall after stopping |
| Lifestyle | Postmenopausal obesity, alcohol, physical inactivity | Modifiable |
| Breast-related | Dense breasts, atypical hyperplasia, LCIS, previous breast cancer | Prior cancer greatly raises contralateral risk |
| Radiation | Mantle irradiation for lymphoma in youth | Very high risk; needs early MRI surveillance |
| Genetic | Family history, BRCA1, BRCA2, TP53, PALB2, PTEN, CHEK2 | 5–10% of all breast cancers are hereditary |

Protective factors include early first full-term pregnancy, multiparity, prolonged breastfeeding and physical activity. Many risk models combine these factors; in the clinic, a careful family history is the most useful element.`,
        },
        {
          title: 'Hereditary breast cancer',
          content: `BRCA1 and BRCA2 are tumour suppressor genes involved in DNA repair by homologous recombination. Carriers of pathogenic variants have a high lifetime risk of breast cancer (of the order of 60–70% in many studies) and a substantial risk of ovarian cancer, higher with BRCA1. BRCA1-associated cancers are typically triple-negative and high grade; BRCA2 cancers are more often ER-positive, and BRCA2 also increases the risk of male breast, prostate and pancreatic cancer. Li–Fraumeni syndrome (TP53) causes very early breast cancer with sarcomas, brain tumours and adrenocortical carcinoma; Cowden syndrome (PTEN) and PALB2 are other important genes.

Features that should prompt referral for genetic counselling and testing:
- Breast cancer at a young age (commonly under 40–45 years, depending on the guideline)
- Triple-negative breast cancer at a young age
- Bilateral breast cancer, or breast and ovarian cancer in the same woman
- Male breast cancer
- Several relatives on the same side of the family with breast, ovarian, prostate or pancreatic cancer
- A known pathogenic variant in the family

Studies of Nigerian women with breast cancer have found BRCA1, BRCA2 and PALB2 variants in a meaningful proportion of cases unselected for family history, which supports wider testing where it becomes available. Management of carriers includes intensive surveillance (annual MRI and mammography), risk-reducing bilateral mastectomy (which reduces breast cancer risk by about 90% or more) and risk-reducing salpingo-oophorectomy after childbearing. PARP inhibitors such as olaparib are effective in carriers with HER2-negative cancer.`,
        },
        {
          title: 'Screening and early detection',
          content: `Mammographic screening reduces breast cancer mortality in women aged about 50–70 years, and many guidelines extend it to the 40s; programmes differ in starting age and interval (for example, the UK screens women aged 50–71 every three years, whereas the US Preventive Services Task Force in 2024 recommended biennial screening from 40 to 74 years). Harms include false-positive recalls, overdiagnosis of indolent cancers and radiation exposure. High-risk women, such as BRCA carriers, are screened from a younger age with annual MRI.

Population mammographic screening is not available in most of Nigeria. In this setting the emphasis is on early detection: breast awareness campaigns, training health workers in clinical breast examination, rapid referral pathways, and same-visit triple assessment in a one-stop clinic. Clinical breast examination by trained health workers has been shown in trials in India to shift the stage at diagnosis towards earlier disease, and this approach is endorsed by the WHO Global Breast Cancer Initiative, which aims to reduce breast cancer mortality through early diagnosis, timely diagnostic evaluation (within 60 days) and completion of treatment.`,
        },
      ],
    },
    {
      title: 'Pathology and Molecular Classification',
      content: `Invasive breast cancer is a heterogeneous disease. Treatment decisions now depend at least as much on tumour biology (receptor status, grade and proliferation) as on anatomical stage, so every pathology report for invasive cancer must include histological type, grade, size, margins, lymphovascular invasion, node status and ER, PR and HER2 status.`,
      subsections: [
        {
          title: 'Histological types',
          content: `| Type | Approximate frequency | Characteristic features |
|---|---|---|
| Invasive carcinoma of no special type (NST, formerly ductal NOS) | 70–80% | Commonest; any grade |
| Invasive lobular carcinoma | 10–15% | Single-file infiltration, loss of E-cadherin, often multifocal and bilateral, may be occult on mammography, spreads to peritoneum, ovaries and meninges |
| Tubular and cribriform | Small proportion | Low grade, excellent prognosis |
| Mucinous (colloid) | Small proportion | Older women, soft lump, favourable prognosis |
| Medullary pattern (now grouped with NST) | Rare | Well-circumscribed, lymphocytic infiltrate, often triple-negative, associated with BRCA1 |
| Metaplastic | Rare | Usually triple-negative, aggressive |
| Inflammatory carcinoma | 1–5% | A clinical diagnosis (T4d), dermal lymphatic tumour emboli |

Other rare tumours of the breast include lymphoma, angiosarcoma (especially after radiotherapy) and metastases from other primaries.`,
        },
        {
          title: 'Grade and receptors',
          content: `Histological grade is assigned using the Nottingham (Elston–Ellis) modification of the Bloom–Richardson system, which scores tubule formation, nuclear pleomorphism and mitotic count, each on a scale of 1–3, and totals of 3–5 indicate grade 1 (well differentiated), 6–7 grade 2, and 8–9 grade 3 (poorly differentiated). Grade is a powerful, independent prognostic factor.

ER and PR are assessed by immunohistochemistry; a tumour is considered ER-positive if 1% or more of tumour cell nuclei stain (with 1–10% reported as "low positive"). The Allred or quick score combines proportion and intensity. HER2 is assessed by immunohistochemistry scored 0, 1+, 2+ or 3+; 3+ is positive, 0 and 1+ are negative, and 2+ is equivocal and requires in situ hybridisation (FISH or a bright-field method) to test for gene amplification. HER2-low tumours (1+ or 2+ without amplification) have become relevant because of newer antibody–drug conjugates. Ki-67 measures proliferation and helps to separate luminal A from luminal B tumours, although cut-offs vary between laboratories.`,
        },
        {
          title: 'Molecular subtypes',
          content: `Gene expression profiling (Perou and colleagues, 2000) identified intrinsic subtypes that are approximated in practice by immunohistochemistry:

| Subtype | Surrogate definition | Behaviour | Main systemic therapy |
|---|---|---|---|
| Luminal A | ER+ and/or PR+ (PR high), HER2−, low Ki-67, low grade | Best prognosis, late recurrence | Endocrine therapy; chemotherapy only if high risk |
| Luminal B | ER+, HER2− with high Ki-67 or low PR, or ER+ HER2+ | Intermediate | Endocrine therapy plus chemotherapy (and anti-HER2 if HER2+) |
| HER2-enriched | ER−, PR−, HER2+ | Aggressive, responds well to targeted therapy | Chemotherapy plus trastuzumab (and pertuzumab) |
| Triple-negative (basal-like) | ER−, PR−, HER2− | Aggressive, early recurrence, visceral and brain metastasis | Chemotherapy; immunotherapy and PARP inhibitors in selected patients |

In Western populations luminal tumours make up most cancers and triple-negative tumours about 15%. Some Nigerian and West African series have reported higher proportions of triple-negative cancer, while others with better tissue handling report proportions closer to global figures; delayed formalin fixation and poor tissue processing can produce false ER-negative results, which is a real concern in resource-limited laboratories. Multigene assays (such as Oncotype DX and MammaPrint) refine the decision about chemotherapy in ER-positive, HER2-negative disease where they are affordable.`,
        },
      ],
    },
    {
      title: 'Clinical Presentation, Staging and Work-up',
      content: `Breast cancer most often presents as a painless lump, usually in the upper outer quadrant, where the greatest volume of breast tissue lies. Other presentations include nipple retraction or discharge, Paget's disease, skin changes, an axillary mass, symptoms of metastasis, and, where screening exists, an impalpable abnormality on a mammogram. In Nigerian practice, presentation with a large fungating tumour, satellite skin nodules, matted axillary nodes, a swollen arm or metastatic disease remains common.`,
      subsections: [
        {
          title: 'Signs of locally advanced disease',
          content: `Skin involvement produces tethering and then fixity, peau d'orange (oedema from blocked dermal lymphatics, with pitting at hair follicles), ulceration, satellite nodules and finally a "cancer en cuirasse", in which tumour encases the chest wall. Fixity to the chest wall (serratus anterior, intercostal muscles or ribs, not merely the pectoralis major) is a T4 feature. Nodal signs range from mobile palpable nodes, through matted or fixed axillary nodes, to infraclavicular or supraclavicular disease and lymphoedema of the arm.

Inflammatory breast cancer is a clinical diagnosis: rapid onset (within about 6 months) of erythema and oedema involving at least a third of the breast skin, often without a discrete mass, with tumour in dermal lymphatics. It is frequently misdiagnosed as mastitis. A non-lactating woman with a red, swollen breast that does not respond quickly to antibiotics needs imaging and a core and skin punch biopsy.`,
        },
        {
          title: 'TNM staging (AJCC eighth edition)',
          content: `The AJCC eighth edition introduced prognostic stage groups that incorporate grade and receptor status, but the anatomical stage groups remain the basis for teaching and are used where biomarkers are unavailable. A simplified summary of the clinical categories:

| Category | Definition |
|---|---|
| Tis | DCIS, or Paget's disease without an underlying invasive tumour |
| T1 | 2 cm or less (T1mi is microinvasion of 1 mm or less) |
| T2 | More than 2 cm but not more than 5 cm |
| T3 | More than 5 cm |
| T4a | Extension to the chest wall (not pectoralis major alone) |
| T4b | Skin ulceration, satellite skin nodules, or skin oedema including peau d'orange |
| T4c | Both T4a and T4b |
| T4d | Inflammatory carcinoma |
| cN1 | Mobile ipsilateral level I/II axillary nodes |
| cN2 | Fixed or matted level I/II axillary nodes, or internal mammary nodes without axillary nodes |
| cN3 | Infraclavicular nodes, internal mammary with axillary nodes, or supraclavicular nodes |
| M1 | Distant metastasis |

Anatomical stage groups, simplified:

| Stage | Typical combinations |
|---|---|
| 0 | Tis N0 M0 |
| I | T1 N0 M0 (IA); small node micrometastases (IB) |
| IIA | T0–1 N1, or T2 N0 |
| IIB | T2 N1, or T3 N0 |
| IIIA | T0–2 N2, or T3 N1–2 |
| IIIB | T4 N0–2 |
| IIIC | Any T N3 |
| IV | Any T any N M1 |

Early breast cancer usually refers to stages I–II (operable), and locally advanced breast cancer to stage III (T3 N1 and beyond, all T4, and N2–3 disease). In Nigeria, a large share of patients present with locally advanced or metastatic disease, which changes the order of treatment.`,
        },
        {
          title: 'Staging investigations',
          content: `The extent of the work-up depends on the stage. Over-investigating early disease wastes money and causes false positives; under-investigating advanced disease leads to futile operations.

- All patients: full blood count, urea, electrolytes and creatinine, liver function tests, and baseline chest radiograph (commonly done in our setting before anaesthesia).
- Early (stage I–II), asymptomatic: routine imaging for metastases is not recommended because the yield is very low.
- Locally advanced (stage III), or symptoms or abnormal blood tests at any stage: CT of the chest, abdomen and pelvis and an isotope bone scan, or PET-CT where available. Where these are unaffordable, a chest radiograph, abdominal ultrasound and plain films of painful bones are a reasonable minimum.
- Before anthracyclines or trastuzumab: an echocardiogram (or MUGA scan) to measure left ventricular ejection fraction.
- Raised alkaline phosphatase or calcium suggests bone or liver metastasis; tumour markers (CA 15-3) are not used for diagnosis or routine staging.

Every new case should be discussed at a multidisciplinary team meeting (surgeon, radiologist, pathologist, clinical oncologist, breast care nurse, and plastic surgeon where reconstruction is considered) before definitive treatment begins.`,
        },
      ],
    },
    {
      title: 'Surgical Management of Early Breast Cancer',
      content: `Surgery aims for local control of the disease in the breast and axilla and for accurate staging, with the best possible cosmetic and functional result. Halsted's radical mastectomy, based on the belief that breast cancer spreads in an orderly fashion through the lymphatics, was abandoned once trials showed that breast cancer is frequently a systemic disease at diagnosis and that less extensive local surgery gives equal survival. Fisher's NSABP B-04 and B-06 trials and Veronesi's Milan trial established this principle.`,
      subsections: [
        {
          title: 'Breast-conserving surgery',
          content: `Breast-conserving surgery (BCS), also called wide local excision or lumpectomy, removes the tumour with a margin of normal tissue and is followed by whole-breast radiotherapy. NSABP B-06 (20-year follow-up) and the Milan trial showed that BCS with radiotherapy gives the same overall survival as mastectomy for suitable tumours, and that radiotherapy is essential: without it, local recurrence is several times higher.

Requirements for BCS:
- A tumour that can be removed with clear margins and an acceptable cosmetic result, which depends on the tumour-to-breast volume ratio rather than tumour size alone
- Access to radiotherapy, and a patient able and willing to attend for it
- The patient's informed preference

Contraindications include multicentric disease in different quadrants, diffuse suspicious microcalcification, inflammatory cancer, persistently positive margins after re-excision, prior radiotherapy to the breast or chest wall, pregnancy where radiotherapy cannot be delayed safely, and some connective tissue diseases such as active scleroderma. Young age and a BRCA variant are not absolute contraindications.

The accepted margin for invasive cancer treated with BCS and radiotherapy is "no ink on tumour" (SSO–ASTRO consensus); wider margins do not further reduce recurrence. Impalpable lesions require pre-operative localisation (wire, clip, radioactive seed or magnetic seed) and specimen radiography. Oncoplastic techniques (volume displacement by therapeutic mammoplasty, or volume replacement with local perforator flaps) allow larger tumours to be removed with good cosmesis. After neoadjuvant chemotherapy, a clip must be placed in the tumour before treatment so that the tumour bed can be found if the tumour disappears.`,
        },
        {
          title: 'Mastectomy and reconstruction',
          content: `Simple (total) mastectomy removes the whole breast, the nipple–areola complex and the pectoral fascia. Modified radical mastectomy (Patey or Madden type) adds an axillary node dissection; it remains the most frequently performed breast cancer operation in many Nigerian centres because tumours are large, radiotherapy access is limited, and patients may not return for further surgery. Skin-sparing and nipple-sparing mastectomy preserve the skin envelope for immediate reconstruction.

Indications for mastectomy include a large tumour relative to the breast, multicentric disease, contraindications to radiotherapy or lack of access to it, inflammatory cancer (after neoadjuvant therapy), recurrence after BCS, risk reduction in gene carriers, and patient choice.

Key steps: elliptical incision including the nipple and the biopsy site, raising skin flaps in the plane between subcutaneous fat and breast tissue, excision of the breast with the pectoral fascia from the clavicle to the inframammary fold and from the sternum to latissimus dorsi, careful haemostasis, suction drains, and closure without tension.

Breast reconstruction may be immediate or delayed, using implants or expanders, or autologous tissue (latissimus dorsi flap, pedicled TRAM flap, or free DIEP flap). It does not impair cancer detection or survival and improves body image and quality of life. Women who decline reconstruction can use an external prosthesis.`,
        },
        {
          title: 'Sentinel lymph node biopsy',
          content: `Axillary node status is the single most important prognostic factor in early breast cancer. The sentinel node is the first node to receive lymph from the tumour; if it is free of tumour, the rest of the axilla is very likely to be clear, and the patient avoids the morbidity of a dissection. Sentinel lymph node biopsy (SLNB) is the standard staging procedure for clinically and radiologically node-negative invasive breast cancer.

Technique: a radioisotope (technetium-99m labelled colloid) is injected in the periareolar or peritumoral area, usually with a blue dye (patent blue or isosulfan blue, or methylene blue where these are unavailable) or with indocyanine green fluorescence or a superparamagnetic iron oxide tracer. Nodes that are hot (on a gamma probe), blue or fluorescent are removed, together with any palpable suspicious node. The dual technique gives identification rates above 95% and false-negative rates under 10%. Allergic reactions to blue dyes, including anaphylaxis, occur rarely, and patent blue stains the skin and urine temporarily.

Before surgery, ultrasound of the axilla with core biopsy or FNAC of abnormal nodes identifies node-positive patients, who proceed to axillary treatment directly. In centres without radioisotope, dye-only SLNB is practised with a learning curve; its false-negative rate is higher and each unit should audit its own results.`,
        },
        {
          title: 'Axillary dissection and the trials',
          content: `Axillary lymph node dissection (ALND) removes level I and II nodes (level III if grossly involved). It is indicated for biopsy-proven node-positive disease (traditionally), positive sentinel nodes in patients outside the trial criteria below, clinically node-positive disease, and failure to identify a sentinel node where no alternative exists.

Two trials changed practice for patients with limited sentinel node disease:

| Trial | Population | Finding |
|---|---|---|
| ACOSOG Z0011 | T1–2, clinically node-negative, 1–2 positive sentinel nodes, BCS with whole-breast radiotherapy | No difference in 10-year overall survival or regional recurrence between ALND and no further axillary surgery |
| EORTC AMAROS | T1–2, clinically node-negative, positive sentinel node | Axillary radiotherapy gave similar axillary control to ALND with much less lymphoedema |

These results allow many women with one or two positive sentinel nodes to avoid ALND. Z0011 did not include women having mastectomy, whereas AMAROS did, so after mastectomy a positive sentinel node is managed by ALND or axillary radiotherapy rather than observation. The results apply only to patients who meet the trial criteria and receive the corresponding radiotherapy and systemic therapy. After neoadjuvant chemotherapy, sentinel node biopsy with removal of the clipped node (targeted axillary dissection) may be used in patients whose nodes become clinically negative, with dissection if residual disease remains.

Complications of ALND include seroma (the commonest), wound infection, lymphoedema of the arm (in a substantial minority, more with radiotherapy), shoulder stiffness, numbness of the inner arm from intercostobrachial nerve division, winged scapula from long thoracic nerve injury, and axillary web syndrome.`,
        },
      ],
    },
    {
      title: 'Systemic Therapy and Radiotherapy',
      content: `Most deaths from breast cancer result from distant metastasis from micrometastatic disease present at diagnosis. Systemic therapy treats this hidden disease, and the Early Breast Cancer Trialists' Collaborative Group (EBCTCG) overviews have shown that adjuvant chemotherapy, endocrine therapy and HER2-targeted therapy each reduce recurrence and breast cancer mortality. The choice of systemic therapy depends on receptor status, stage, grade, age, fitness and patient preference. Regimens below are representative; the details are for the oncology team and vary between guidelines (NCCN, ESMO, NICE and the NCCN Harmonized Guidelines for Sub-Saharan Africa).`,
      subsections: [
        {
          title: 'Chemotherapy',
          content: `Indications for chemotherapy include triple-negative cancers (except very small tumours), HER2-positive cancers (given with anti-HER2 therapy), node-positive or high-grade luminal B tumours, and high genomic risk ER-positive cancers. Standard regimens are anthracycline and taxane based, for example doxorubicin and cyclophosphamide (AC) followed by paclitaxel or docetaxel, or FEC followed by docetaxel; CMF and docetaxel–cyclophosphamide are alternatives.

Neoadjuvant chemotherapy (given before surgery) produces the same survival as adjuvant chemotherapy but offers several advantages: it makes inoperable locally advanced tumours operable, allows breast conservation in women who would otherwise need mastectomy, tests the tumour's sensitivity in the body, and gives prognostic information. Pathological complete response is most frequent in HER2-positive and triple-negative cancers and predicts better survival; patients with residual disease may receive further therapy (for example, capecitabine in triple-negative disease, or trastuzumab emtansine in HER2-positive disease). For stage II–III triple-negative cancer, the KEYNOTE-522 trial showed that adding the immune checkpoint inhibitor pembrolizumab to neoadjuvant chemotherapy (continued after surgery) increases pathological complete response and improves event-free survival; this is now standard where the drug is available, at the price of immune-related adverse effects such as thyroiditis, adrenal insufficiency and colitis. For HER2-positive tumours larger than about 2 cm or node-positive, neoadjuvant chemotherapy with trastuzumab (and pertuzumab) is preferred, so that residual disease can be identified and treated.

In postmenopausal women (natural or induced), adjuvant bisphosphonates such as zoledronic acid given every 6 months for 3 years reduce bone recurrence and breast cancer mortality modestly (EBCTCG 2015 overview); they are inexpensive and are recommended by several guidelines for higher-risk patients, with dental review beforehand because of the risk of osteonecrosis of the jaw.

Side effects include alopecia, nausea and vomiting, myelosuppression and neutropenic sepsis, mucositis, peripheral neuropathy (taxanes), cardiotoxicity (anthracyclines), premature menopause and infertility (offer fertility counselling where possible), and rarely secondary leukaemia.`,
        },
        {
          title: 'Endocrine therapy',
          content: `Endocrine therapy is indicated for all ER-positive invasive cancers (and considered in ER-positive DCIS). The EBCTCG overview showed that about 5 years of tamoxifen reduces the annual breast cancer death rate by about a third in ER-positive disease, with benefit persisting long after treatment stops.

| Agent | Dose | Use | Main adverse effects |
|---|---|---|---|
| Tamoxifen (SERM) | 20 mg orally once daily | Pre- and postmenopausal women | Hot flushes, venous thromboembolism, endometrial hyperplasia and cancer (postmenopausal), cataracts |
| Anastrozole (aromatase inhibitor) | 1 mg orally once daily | Postmenopausal women | Arthralgia, bone loss and fracture, hot flushes |
| Letrozole | 2.5 mg orally once daily | Postmenopausal women | As for anastrozole |
| Exemestane | 25 mg orally once daily | Postmenopausal women | As for anastrozole |
| Ovarian function suppression | Goserelin 3.6 mg subcutaneously every 28 days, or oophorectomy | High-risk premenopausal women, with tamoxifen or an aromatase inhibitor | Menopausal symptoms, bone loss |

Aromatase inhibitors are slightly more effective than tamoxifen in postmenopausal women but are ineffective alone in premenopausal women with functioning ovaries, because reduced oestrogen feedback stimulates the ovaries. Duration is at least 5 years, extended to 7–10 years in higher-risk patients. Bone density should be monitored on aromatase inhibitors, with calcium, vitamin D and bisphosphonates as needed. CDK4/6 inhibitors (such as abemaciclib) are added in high-risk early disease and in metastatic ER-positive disease where available. In Nigeria, surgical oophorectomy is an inexpensive and effective means of ovarian ablation for premenopausal women with ER-positive disease, particularly in the metastatic setting.`,
        },
        {
          title: 'HER2-targeted therapy',
          content: `HER2 (ERBB2) is amplified or overexpressed in about 15–20% of breast cancers, which without targeted therapy behave aggressively. Trastuzumab, a humanised monoclonal antibody against the HER2 receptor, given with chemotherapy, roughly halves the risk of recurrence in early HER2-positive cancer and improves survival. A common intravenous schedule is a loading dose of 8 mg/kg followed by 6 mg/kg every 3 weeks to complete one year; a subcutaneous fixed-dose formulation (600 mg every 3 weeks) is also used. Pertuzumab is added for higher-risk disease, and trastuzumab emtansine is used for residual disease after neoadjuvant therapy.

The main toxicity is cardiac dysfunction (falling left ventricular ejection fraction), which is usually reversible and is more likely when trastuzumab is given with or after anthracyclines; ejection fraction is monitored every 3 months during treatment. Cost has been the main barrier in Nigeria, although biosimilars and access programmes have improved availability. HER2 testing should be performed on every invasive breast cancer, because a HER2-positive patient who cannot obtain trastuzumab still needs to know the result to plan the alternatives.`,
        },
        {
          title: 'Radiotherapy',
          content: `Radiotherapy reduces local recurrence and, through that, breast cancer mortality; the EBCTCG overview estimated that about one breast cancer death is prevented for every four recurrences avoided over 15 years.

Indications:
- After breast-conserving surgery: whole-breast radiotherapy is standard, with a boost to the tumour bed for younger or higher-risk patients; omission may be considered in some older women with small, low-risk ER-positive tumours who take endocrine therapy.
- After mastectomy (postmastectomy radiotherapy to the chest wall and regional nodes): T3–4 tumours, four or more involved nodes, involved margins, and many patients with one to three involved nodes.
- Regional nodal irradiation in node-positive disease and as an alternative to ALND (AMAROS).
- Palliation of painful bone metastases, brain metastases and bleeding or fungating tumours.

Hypofractionation is now standard in many countries: the UK START trials established 40 Gy in 15 fractions over 3 weeks, and FAST-Forward showed that 26 Gy in 5 fractions over one week was non-inferior for whole-breast radiotherapy. Shorter schedules are especially valuable in Nigeria, where radiotherapy machines are few, breakdowns are common and patients travel long distances. Adverse effects include skin reaction, breast fibrosis and shrinkage, lymphoedema, pneumonitis, and late cardiac toxicity with left-sided treatment.`,
        },
      ],
    },
    {
      title: 'Locally Advanced and Metastatic Disease',
      content: `Locally advanced and metastatic breast cancer form the bulk of the oncology work in many Nigerian hospitals. The principles are to treat systemically first, to operate only when surgery achieves a real goal, and to give equal attention to symptom control and the patient's quality of life.`,
      subsections: [
        {
          title: 'Locally advanced breast cancer',
          content: `Locally advanced breast cancer (stage III, including inflammatory cancer) is treated with multimodal therapy:
1. Confirm the diagnosis with core biopsy, obtain ER, PR and HER2 status, and stage the patient fully to exclude metastasis.
2. Give neoadjuvant systemic therapy: chemotherapy (with trastuzumab for HER2-positive disease), or endocrine therapy for elderly or frail patients with strongly ER-positive tumours.
3. Reassess response clinically and with imaging; progression during treatment is a poor sign and calls for a change of regimen or early surgery if the tumour is still operable.
4. Perform surgery, usually modified radical mastectomy; breast conservation can be considered after a good response in non-inflammatory cancer.
5. Give postmastectomy radiotherapy to the chest wall and regional nodes, then complete endocrine and HER2-targeted therapy as indicated.

For inflammatory breast cancer, breast conservation and sentinel node biopsy are contraindicated: the standard is neoadjuvant chemotherapy, modified radical mastectomy and postmastectomy radiotherapy. "Toilet" mastectomy for a fungating, bleeding or infected tumour may be justified to relieve symptoms even when metastases are present, provided the wound can be closed or covered, sometimes with a flap or skin graft.`,
        },
        {
          title: 'Metastatic breast cancer',
          content: `The commonest sites of metastasis are bone (especially the spine, pelvis and ribs), lung and pleura, liver and brain. Lobular cancers also spread to the peritoneum, ovaries and gastrointestinal tract, and triple-negative and HER2-positive cancers to the brain. Metastatic disease is treatable but generally not curable; median survival varies widely with subtype and has improved substantially in ER-positive and HER2-positive disease.

Biopsy of a metastasis is recommended where safe, because receptor status may differ from the primary tumour. Treatment is systemic and sequential:
- ER-positive, HER2-negative: endocrine therapy first (aromatase inhibitor, with a CDK4/6 inhibitor where available; ovarian suppression or oophorectomy in premenopausal women), switching to chemotherapy for visceral crisis or endocrine resistance.
- HER2-positive: chemotherapy with trastuzumab and pertuzumab, then other anti-HER2 agents.
- Triple-negative: sequential single-agent or combination chemotherapy, with immunotherapy or PARP inhibitors in selected patients.

Surgery of the primary tumour does not generally improve survival in metastatic disease and is reserved for symptom control. Bone metastases are managed with bisphosphonates (such as zoledronic acid) or denosumab to reduce skeletal events, radiotherapy for pain, and orthopaedic fixation for impending or actual pathological fracture.`,
        },
        {
          title: 'Oncological emergencies and palliation',
          content: `Surgeons and residents on call must recognise the emergencies of metastatic breast cancer:

| Emergency | Presentation | Immediate management |
|---|---|---|
| Malignant spinal cord compression | Back pain, leg weakness, sensory level, urinary retention | High-dose dexamethasone, urgent MRI, radiotherapy or decompressive surgery |
| Hypercalcaemia of malignancy | Thirst, polyuria, confusion, constipation, vomiting | Intravenous saline, then intravenous bisphosphonate |
| Malignant pleural effusion | Breathlessness | Thoracocentesis, then intercostal drainage and pleurodesis for recurrence |
| Neutropenic sepsis during chemotherapy | Fever with neutrophils below 0.5 × 10⁹/L | Blood cultures and broad-spectrum intravenous antibiotics within an hour |
| Brain metastases | Headache, seizures, focal signs | Dexamethasone, imaging, radiotherapy |

Palliative care should be introduced early, not only in the final days. It includes the WHO approach to pain with adequate oral morphine, management of fungating wounds (metronidazole gel or crushed tablets for odour, non-adherent and absorbent dressings, haemostatic dressings or tranexamic acid for bleeding, and palliative radiotherapy), lymphoedema care, nutritional and psychological support, and support for the family.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `Several groups need a different approach to breast disease: men, pregnant and lactating women, children and adolescents, and elderly patients. The principles of triple assessment remain the same, but the differential diagnosis, the choice of tests and the treatment options change.`,
      subsections: [
        {
          title: 'Men: gynaecomastia and male cancer',
          content: `Gynaecomastia is benign enlargement of male breast tissue, felt as a rubbery, concentric, often tender disc beneath the areola. It is physiological in neonates, at puberty (where it usually resolves within 1–2 years) and in older men. Pathological causes include drugs (spironolactone, cimetidine, digoxin, antiandrogens and 5-alpha-reductase inhibitors, anabolic steroids, cannabis, some antiretrovirals such as efavirenz), liver cirrhosis, renal failure, hyperthyroidism, hypogonadism (including Klinefelter syndrome) and oestrogen- or hCG-secreting tumours of the testis or adrenal. Assessment includes examination of the testes, liver function, and, where indicated, testosterone, LH, FSH, oestradiol, prolactin, beta-hCG and alpha-fetoprotein. Treatment is to remove the cause; tamoxifen may help painful recent-onset gynaecomastia, and surgery (subcutaneous mastectomy or liposuction) is offered for persistent cases.

Male breast cancer forms less than 1% of breast cancers and occurs in older men, often with a BRCA2 variant or Klinefelter syndrome. It presents as a hard, eccentric, painless subareolar lump, often with early nipple and skin involvement because there is little breast tissue. Most are ER-positive. Treatment is mastectomy with SLNB or ALND, then systemic therapy according to the same principles as in women, with tamoxifen the preferred endocrine agent. Every man with breast cancer should be offered genetic testing.`,
        },
        {
          title: 'Pregnancy and lactation',
          content: `Pregnancy-associated breast cancer is cancer diagnosed during pregnancy or within the first year after delivery. It is often diagnosed late because the pregnant breast is enlarged and nodular and because both patient and clinician attribute a lump to pregnancy. Any lump that persists for more than two weeks in a pregnant or lactating woman needs ultrasound and, if solid and not clearly benign, core biopsy. Mammography with abdominal shielding is safe when needed.

Management depends on the trimester and is planned jointly by surgeon, oncologist and obstetrician. Termination of pregnancy does not improve survival. Surgery (usually mastectomy, or BCS later in pregnancy if radiotherapy can follow delivery) is safe in all trimesters. Anthracycline-based chemotherapy can be given in the second and third trimesters, but not in the first; trastuzumab, endocrine therapy and radiotherapy are deferred until after delivery. Sentinel node biopsy with radioisotope is considered acceptable, but blue dyes are avoided because of the risk of anaphylaxis. Breastfeeding is avoided during chemotherapy. Prognosis stage for stage is similar to that of non-pregnant women of the same age.`,
        },
        {
          title: 'Children, adolescents and the elderly',
          content: `In children and adolescents almost all breast masses are benign: fibroadenoma, juvenile fibroadenoma, cysts, abscesses, and physiological asymmetry. Ultrasound is the imaging of choice, mammography is avoided, and surgery must preserve the developing breast; the breast bud must never be excised. Phyllodes tumour and, very rarely, secretory carcinoma or metastasis (from rhabdomyosarcoma or lymphoma) occur.

In elderly women the probability that a new lump is cancer is high, and cancers are more often ER-positive and lower grade. Treatment is based on physiological fitness and life expectancy, not age alone; a geriatric assessment helps. Fit older women should receive the same standard treatment as younger women. For frail women with strongly ER-positive tumours, primary endocrine therapy with an aromatase inhibitor is an acceptable alternative to surgery, although local control is less durable over several years. Chemotherapy is used selectively, and radiotherapy after BCS may be omitted in some women over 65–70 years with small, node-negative, ER-positive tumours who take endocrine therapy, accepting a small increase in local recurrence.`,
        },
      ],
    },
    {
      title: 'Follow-up, Prognosis and Resource-Limited Practice',
      content: `Treatment of breast cancer is a long journey. Follow-up aims to detect local recurrence and new primary cancers early, manage the adverse effects of treatment, support adherence to endocrine therapy over many years, and help the patient return to normal life.`,
      subsections: [
        {
          title: 'Follow-up and survivorship',
          content: `A typical follow-up schedule involves clinical review every 3–6 months for the first 2–3 years, every 6–12 months to 5 years, then annually, with annual mammography of the conserved and contralateral breasts. Routine blood tests, tumour markers and imaging for metastasis in asymptomatic patients do not improve survival and are not recommended. Patients are taught to report new symptoms promptly: a lump in the scar or breast, new bone pain, breathlessness or persistent cough, or neurological symptoms.

Survivorship care addresses lymphoedema (early recognition, skin care, exercise, compression garments and manual lymphatic drainage), menopausal symptoms, bone health on aromatase inhibitors, sexual health, fertility and contraception (non-hormonal methods are preferred), body image, depression and anxiety, and return to work. Adherence to endocrine therapy over 5–10 years is often poor and should be checked at every visit.`,
        },
        {
          title: 'Complications of breast surgery',
          content: `| Complication | Comment |
|---|---|
| Seroma | Commonest after mastectomy and ALND; aspirate if symptomatic; reduced by flap fixation |
| Haematoma | Early; may need evacuation |
| Wound infection and flap necrosis | Risk raised by obesity, smoking, diabetes and thin flaps |
| Lymphoedema of the arm | Higher with ALND plus radiotherapy; lifelong risk; treat early |
| Shoulder stiffness | Prevented by early physiotherapy |
| Nerve injury | Intercostobrachial (numbness), long thoracic (winging), thoracodorsal |
| Chronic post-mastectomy pain | Neuropathic; may need specialist management |
| Positive margins after BCS | Re-excision or mastectomy |
| Psychological morbidity | Body image, anxiety; involve the breast care nurse |`,
        },
        {
          title: 'Prognostic factors and outcome',
          content: `The most important prognostic factors are axillary node status (number of involved nodes), tumour size, histological grade, lymphovascular invasion, receptor status (ER, PR, HER2) and response to neoadjuvant therapy. The Nottingham Prognostic Index combines size, grade and node stage. Online tools such as PREDICT estimate the survival benefit of adjuvant therapies for an individual patient, although they were developed in Western populations.

In high-income countries 5-year survival for breast cancer now exceeds 85–90% overall and approaches 100% for stage I. In sub-Saharan Africa survival is much lower, largely because of late stage at diagnosis and incomplete treatment; studies of survival in Nigeria and the wider region report substantially poorer outcomes, with loss to follow-up making exact figures uncertain. The most powerful lever for improving survival in our setting is earlier diagnosis followed by complete, timely treatment.`,
        },
        {
          title: 'Adapting the pathway to limited resources',
          content: `The guidelines that govern breast care in high-income countries assume screening, rapid access to imaging and pathology, immunohistochemistry, radiotherapy and expensive drugs. Much of this is limited or intermittent in Nigeria. Resource-stratified guidelines, including those of the Breast Health Global Initiative and the NCCN Harmonized Guidelines for Sub-Saharan Africa, help the surgeon to deliver the best achievable care with the resources at hand.

- Establish a one-stop breast clinic where examination, ultrasound and needle sampling are done at the same visit, so that the patient leaves with a plan rather than a list of tests.
- Use core biopsy wherever possible; where it is unavailable, FNAC by a skilled operator for diagnosis, followed by receptor testing on the mastectomy specimen.
- Ensure that biopsy and surgical specimens are placed in adequate volumes of 10% neutral buffered formalin promptly, to prevent false-negative receptor results.
- Where HER2 testing is not available or affordable, ER status alone still guides endocrine therapy, which is cheap and highly effective; tamoxifen should be available to every woman with an ER-positive tumour.
- Where radiotherapy is unavailable or the wait is long, mastectomy rather than breast conservation may be the safer choice, and the counselling should say so honestly.
- Use hypofractionated radiotherapy schedules to reduce the number of visits.
- Bilateral oophorectomy is a cheap, single-step ovarian ablation for premenopausal women with ER-positive metastatic disease.
- Discuss every case at a multidisciplinary meeting, even an informal one, before treatment.`,
        },
        {
          title: 'Reducing delay and loss to follow-up',
          content: `Delay occurs at every stage: before the patient presents, between first presentation and diagnosis, and between diagnosis and completion of treatment. Women may seek help first from patent medicine vendors, traditional healers or prayer houses, and may abandon treatment because of cost, fear of mastectomy, or side effects. Practical measures include community breast awareness and training of primary care workers in clinical breast examination, clear referral pathways, enrolment of patients in health insurance schemes where available, patient navigators and breast care nurses who track patients and remind them of appointments, survivor support groups, and honest counselling that addresses fear of surgery and stigma. Every patient who misses treatment should be traced.

The surgeon should also resist harmful practices: incision and drainage of a "breast abscess" that is in fact a cancer, repeated antibiotic courses for a red breast in a non-lactating woman, and mastectomy without a tissue diagnosis, which should never occur.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Most breast complaints are benign, especially under 35 years, but every discrete lump needs triple assessment: clinical examination, imaging and tissue sampling, all three concordant',
    'Ultrasound is the first imaging test under about 35–40 years and in pregnancy; mammography is first-line in older women and is the only reliable way to see microcalcification',
    'Core needle biopsy is preferred to FNAC because it distinguishes invasive from in situ disease and provides tissue for ER, PR and HER2 before any treatment',
    'Benign breast disorders are best understood as aberrations of normal development and involution (ANDI): fibroadenomas in young women, cysts in the late reproductive years and duct ectasia in older women',
    'Phyllodes tumour must be excised with a clear margin; simple enucleation, adequate for a fibroadenoma, leads to recurrence',
    'Lactational abscesses are best treated by continued breastfeeding, antibiotics and ultrasound-guided aspiration; a non-resolving "abscess" in a non-lactating woman must be biopsied to exclude cancer',
    'Atypical hyperplasia and LCIS increase the risk of later cancer in both breasts; DCIS is a non-obligate precursor of invasive cancer treated by excision with clear margins, usually with radiotherapy',
    'In Nigeria breast cancer is the commonest female cancer, and it presents younger and later than in high-income countries; early detection through awareness and clinical breast examination is the main lever for improvement',
    'Molecular subtype (luminal A, luminal B, HER2-enriched, triple-negative) determines systemic therapy: endocrine therapy for ER-positive, trastuzumab with chemotherapy for HER2-positive, chemotherapy for triple-negative',
    'Breast-conserving surgery with radiotherapy gives the same survival as mastectomy in suitable patients (NSABP B-06, Milan), but requires clear margins and access to radiotherapy',
    'Sentinel node biopsy is the standard axillary staging for clinically node-negative disease; ACOSOG Z0011 and AMAROS allow many women with limited sentinel node disease to avoid axillary dissection',
    'Locally advanced and inflammatory cancers are treated with neoadjuvant systemic therapy, then mastectomy and postmastectomy radiotherapy; biopsy and receptor testing must precede chemotherapy',
  ],

  examTips: [
    'In any breast lump question, the answer almost always begins with triple assessment; examiners penalise candidates who jump to mastectomy or excision without a tissue diagnosis',
    'Know the age rule for imaging: ultrasound first under about 35–40 years, mammography (plus ultrasound for a lump) over that age, and why',
    'Be able to stage a clinical scenario using TNM: peau d\'orange or skin ulceration is T4b, chest wall fixation is T4a (not pectoralis major alone), inflammatory cancer is T4d, and fixed or matted axillary nodes are N2',
    'Quote the landmark trials by name and finding: NSABP B-06 and Milan for breast conservation, ACOSOG Z0011 and AMAROS for the axilla, EBCTCG overviews for adjuvant therapy, START and FAST-Forward for hypofractionation',
    'Distinguish Paget\'s disease of the nipple (starts on the nipple, unilateral, destroys the nipple) from eczema (starts on the areola, often bilateral, itchy, nipple spared), and state that persistent nipple eczema needs biopsy',
    'When asked about benign histology and risk, use the Dupont and Page categories: non-proliferative (no increase), proliferative without atypia (slight), atypical hyperplasia (moderate, about 4–5 times)',
    'Remember that aromatase inhibitors are not used alone in premenopausal women with functioning ovaries, and that tamoxifen increases endometrial cancer and thromboembolism risk',
  ],

  clinicalPearls: [
    'A breast lump that feels benign in a woman over 35 years is benign only when imaging and histology agree; a smooth mobile cancer is a classic trap, particularly in triple-negative disease',
    'A red, swollen breast in a non-lactating woman that has not improved within a week or two of antibiotics is inflammatory cancer until a core and skin punch biopsy prove otherwise',
    'Place a marker clip in the tumour before neoadjuvant chemotherapy; after a complete clinical response there may be nothing left to find at surgery',
    'Put the core biopsy into formalin immediately and in adequate volume; delayed fixation is a common, avoidable cause of false ER-negative results that deny women cheap, effective tamoxifen',
    'Bloodstained discharge from a single duct is usually a papilloma, but the decision to stop investigating is made only after imaging and, if the discharge persists, microdochectomy',
    'A rapidly enlarging "fibroadenoma" in a woman over 35 years, or one larger than 4–5 cm, should be treated as a possible phyllodes tumour and excised with a margin',
    'Never excise a breast lump in a prepubertal girl without imaging; the "lump" may be the developing breast bud, and its removal causes permanent amastia',
    'In a premenopausal woman with ER-positive metastatic disease and no access to expensive drugs, bilateral oophorectomy with tamoxifen or an aromatase inhibitor is a cheap and effective option',
  ],

  commonMistakes: [
    'Performing a mastectomy on clinical suspicion alone, without a preoperative tissue diagnosis',
    'Treating persistent nipple "eczema" with repeated courses of steroid cream instead of biopsying the nipple to exclude Paget\'s disease',
    'Incising and draining a breast "abscess" in a non-lactating woman without sending the wall for histology, and so missing a necrotic or inflammatory carcinoma',
    'Stopping breastfeeding in a woman with lactational mastitis, which causes milk stasis and worsens the infection',
    'Starting neoadjuvant chemotherapy on the basis of FNAC alone, so that receptor status is never known and the tumour bed is not marked',
    'Ordering bone scans and CT in every patient with small, asymptomatic stage I cancer, which causes cost and false positives without benefit',
    'Offering breast-conserving surgery to a woman who cannot access radiotherapy, which leaves her with a high risk of local recurrence',
    'Giving an aromatase inhibitor alone to a premenopausal woman with ER-positive cancer, in whom it is ineffective without ovarian suppression',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the breast.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on diseases of the breast.',
    'Dixon JM, editor. ABC of Breast Diseases. 4th ed. Chichester: Wiley-Blackwell; 2012.',
    'Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017. Chapter on breast.',
    'Hughes LE, Mansel RE, Webster DJ. Aberrations of normal development and involution (ANDI): a new perspective on pathogenesis and nomenclature of benign breast disorders. Lancet. 1987;2(8571):1316–1319.',
    'Dupont WD, Page DL. Risk factors for breast cancer in women with proliferative breast disease. N Engl J Med. 1985;312(3):146–151.',
    'Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.',
    'Perou CM, Sørlie T, Eisen MB, et al. Molecular portraits of human breast tumours. Nature. 2000;406(6797):747–752.',
    'Fisher B, Anderson S, Bryant J, et al. Twenty-year follow-up of a randomized trial comparing total mastectomy, lumpectomy, and lumpectomy plus irradiation for the treatment of invasive breast cancer. N Engl J Med. 2002;347(16):1233–1241.',
    'Veronesi U, Cascinelli N, Mariani L, et al. Twenty-year follow-up of a randomized study comparing breast-conserving surgery with radical mastectomy for early breast cancer. N Engl J Med. 2002;347(16):1227–1232.',
    'Giuliano AE, Ballman KV, McCall L, et al. Effect of axillary dissection vs no axillary dissection on 10-year overall survival among women with invasive breast cancer and sentinel node metastasis: the ACOSOG Z0011 (Alliance) randomized clinical trial. JAMA. 2017;318(10):918–926.',
    'Donker M, van Tienhoven G, Straver ME, et al. Radiotherapy or surgery of the axilla after a positive sentinel node in breast cancer (EORTC 10981-22023 AMAROS): a randomised, multicentre, open-label, phase 3 non-inferiority trial. Lancet Oncol. 2014;15(12):1303–1310.',
    'Early Breast Cancer Trialists\' Collaborative Group (EBCTCG). Effects of chemotherapy and hormonal therapy for early breast cancer on recurrence and 15-year survival: an overview of the randomised trials. Lancet. 2005;365(9472):1687–1717.',
    'Murray Brunt A, Haviland JS, Wheatley DA, et al. Hypofractionated breast radiotherapy for 1 week versus 3 weeks (FAST-Forward): 5-year efficacy and late normal tissue effects results from a multicentre, non-inferiority, randomised, phase 3 trial. Lancet. 2020;395(10237):1613–1626.',
    'National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Breast Cancer, and NCCN Harmonized Guidelines for Sub-Saharan Africa: Breast Cancer. Current versions. Available at nccn.org.',
    'Moran MS, Schnitt SJ, Giuliano AE, et al. Society of Surgical Oncology–American Society for Radiation Oncology consensus guideline on margins for breast-conserving surgery with whole-breast irradiation in stages I and II invasive breast cancer. J Clin Oncol. 2014;32(14):1507–1515.',
    'Morrow M, Van Zee KJ, Solin LJ, et al. Society of Surgical Oncology–American Society for Radiation Oncology–American Society of Clinical Oncology consensus guideline on margins for breast-conserving surgery with whole-breast irradiation in ductal carcinoma in situ. J Clin Oncol. 2016;34(33):4040–4046.',
    'Early Breast Cancer Trialists\' Collaborative Group (EBCTCG). Effects of radiotherapy and of differences in the extent of surgery for early breast cancer on local recurrence and 15-year survival: an overview of the randomised trials. Lancet. 2005;366(9503):2087–2106.',
    'Early Breast Cancer Trialists\' Collaborative Group (EBCTCG). Adjuvant bisphosphonate treatment in early breast cancer: meta-analyses of individual patient data from randomised trials. Lancet. 2015;386(10001):1353–1361.',
    'Schmid P, Cortes J, Pusztai L, et al. Pembrolizumab for early triple-negative breast cancer (KEYNOTE-522). N Engl J Med. 2020;382(9):810–821.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 23-year-old undergraduate presents with a painless lump in the left breast noticed 3 months ago. Examination shows a 2 cm smooth, rubbery, highly mobile lump in the upper outer quadrant with no axillary nodes. Ultrasound shows a 2.1 cm oval, well-circumscribed, homogeneous hypoechoic mass, wider than tall. She would prefer not to have an operation. What is the most appropriate management?`,
      options: [
        `Mammography to look for microcalcification before any decision`,
        `Excision biopsy because all solid breast lumps should be removed`,
        `Reassurance and observation after confirming concordant benign features, with core biopsy if any doubt`,
        `Wide local excision with a 1 cm margin`,
        `A course of tamoxifen to shrink the lump`,
      ],
      correctAnswer: 2,
      explanation: `The clinical and ultrasound features are typical of a fibroadenoma in a young woman, and a small fibroadenoma with concordant benign assessment can be observed; many regress, and core biopsy is used if any feature is atypical or the patient is older. Mammography is of little value in dense young breasts. Routine excision is unnecessary, wide excision with a margin is the treatment for phyllodes tumour, and tamoxifen has no role in fibroadenoma management.`,
    },
    {
      id: 'q2',
      question: `A 44-year-old woman has a 6 cm lump in the right breast that has grown rapidly over 4 months. It is smooth, lobulated and mobile, with stretched shiny skin and dilated veins but no ulceration or axillary nodes. Core biopsy reports a fibroepithelial lesion with cellular stroma. What is the most appropriate surgical treatment?`,
      options: [
        `Wide local excision with a clear margin of normal breast tissue, without axillary surgery`,
        `Enucleation of the lump through a circumareolar incision`,
        `Modified radical mastectomy with level I–III axillary dissection`,
        `Wide local excision with sentinel lymph node biopsy`,
        `Observation with repeat ultrasound in 6 months`,
      ],
      correctAnswer: 0,
      explanation: `A large, rapidly growing fibroepithelial lesion with cellular stroma in a woman in her forties is a phyllodes tumour until proven otherwise. It needs wide excision with a clear margin (or mastectomy if too large) because enucleation, which suits a fibroadenoma, leaves tumour and causes recurrence. Phyllodes tumours, even malignant ones, rarely spread to the axillary nodes, so sentinel node biopsy and axillary dissection are not indicated. Observation of a rapidly growing lesion is unsafe.`,
    },
    {
      id: 'q3',
      question: `A 26-year-old woman, three weeks after delivery and breastfeeding, has a painful, red, swollen right breast with fever. Ultrasound shows a 3 cm unilocular fluid collection; the overlying skin is healthy. She asks whether she must stop breastfeeding. What is the best management?`,
      options: [
        `Stop breastfeeding from both breasts and give cabergoline to suppress lactation`,
        `Formal incision and drainage under general anaesthesia with packing`,
        `Oral antibiotics alone and review in two weeks`,
        `Core biopsy of the collection wall to exclude inflammatory carcinoma`,
        `Ultrasound-guided needle aspiration, anti-staphylococcal antibiotics and continued breastfeeding or expressing`,
      ],
      correctAnswer: 4,
      explanation: `A lactational abscess with healthy overlying skin is best treated with ultrasound-guided aspiration (repeated as needed), an anti-staphylococcal antibiotic such as flucloxacillin, and continued breastfeeding or expression to prevent stasis. Stopping feeding worsens stasis. Incision and drainage is reserved for large, multiloculated abscesses or thinned, necrotic skin. Antibiotics alone rarely resolve an established abscess. Inflammatory carcinoma is a concern in non-lactating women or non-resolving infection, not in this typical postpartum picture.`,
    },
    {
      id: 'q4',
      question: `A 52-year-old non-lactating woman has had a red, warm, swollen left breast for 6 weeks despite two courses of antibiotics. Two thirds of the breast skin is erythematous with peau d'orange. No discrete mass is felt, and there is a 2 cm mobile left axillary node. What is the most important next step?`,
      options: [
        `A third course of broad-spectrum intravenous antibiotics`,
        `Mammography and ultrasound with core biopsy of the breast and a skin punch biopsy`,
        `Incision and drainage of the breast under general anaesthesia`,
        `Immediate modified radical mastectomy`,
        `Sentinel lymph node biopsy to stage the axilla`,
      ],
      correctAnswer: 1,
      explanation: `Persistent erythema and peau d'orange over more than a third of the breast in a non-lactating woman unresponsive to antibiotics strongly suggests inflammatory breast cancer (T4d). Imaging with core and skin punch biopsy confirms the diagnosis and provides receptor status. More antibiotics delay diagnosis, and incision risks seeding without diagnosis. Upfront mastectomy is inappropriate because inflammatory cancer is treated first with neoadjuvant chemotherapy, and sentinel node biopsy is contraindicated in inflammatory disease.`,
    },
    {
      id: 'q5',
      question: `A 41-year-old woman has a spontaneous, bloodstained discharge from a single duct of the right nipple for 2 months. There is no palpable mass. Mammography is normal; ultrasound shows a dilated retroareolar duct with a 6 mm intraluminal lesion. Which is the most likely diagnosis?`,
      options: [
        `Duct ectasia`,
        `Periductal mastitis`,
        `Galactorrhoea from a prolactinoma`,
        `Intraductal papilloma`,
        `Paget's disease of the nipple`,
      ],
      correctAnswer: 3,
      explanation: `A single-duct, spontaneous, bloodstained discharge with an intraluminal lesion in a dilated duct is most often due to an intraductal papilloma, although DCIS and cancer must be excluded by core biopsy, vacuum excision or microdochectomy. Duct ectasia gives thick, multicoloured discharge from several ducts in older women. Periductal mastitis causes purulent discharge and periareolar sepsis. Galactorrhoea is milky and bilateral. Paget's disease presents with nipple eczema and erosion rather than ductal discharge.`,
    },
    {
      id: 'q6',
      question: `A 58-year-old woman has a red, scaly, crusted lesion confined to the left nipple for 4 months. It began on the nipple and has now spread to the edge of the areola. She has used a steroid cream with no improvement. The right nipple is normal and no lump is palpable. What is the most appropriate next step?`,
      options: [
        `Punch or wedge biopsy of the nipple with bilateral mammography`,
        `A stronger topical steroid for a further 6 weeks`,
        `Topical antifungal treatment for presumed candidiasis`,
        `Reassurance, because there is no palpable lump`,
        `Nipple swab for bacterial culture`,
      ],
      correctAnswer: 0,
      explanation: `A unilateral eczematous lesion that starts on the nipple and does not respond to steroids is Paget's disease of the nipple until proven otherwise; it is almost always associated with underlying DCIS or invasive cancer. Biopsy of the nipple and mammography are required. Eczema usually begins on the areola, is often bilateral and spares the nipple. Further steroids, antifungals or swabs delay the diagnosis, and the absence of a lump does not exclude an underlying cancer.`,
    },
    {
      id: 'q7',
      question: `A 47-year-old woman has a core biopsy of a 1 cm mammographic density. Histology shows atypical ductal hyperplasia. Imaging and clinical examination were otherwise unremarkable. What is the most appropriate management?`,
      options: [
        `Discharge with reassurance, because the lesion is benign`,
        `Repeat mammography in three years as part of routine screening`,
        `Excision (surgical or vacuum-assisted) of the lesion, then increased surveillance and discussion of risk reduction`,
        `Bilateral risk-reducing mastectomy`,
        `Axillary sentinel lymph node biopsy`,
      ],
      correctAnswer: 2,
      explanation: `Atypical ductal hyperplasia on core biopsy is upgraded to DCIS or invasive cancer in a proportion of cases when the whole lesion is examined, so it is excised. It also increases later cancer risk about four to five times in both breasts, so the patient needs surveillance and a discussion of risk-reducing endocrine therapy. Discharge or routine screening underestimates the risk. Bilateral mastectomy is excessive for atypia alone, and sentinel node biopsy has no role in a non-invasive lesion.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old woman has a screen-detected 2.5 cm area of pleomorphic, linear branching microcalcification in the left breast. Vacuum-assisted biopsy shows high-grade DCIS with comedo necrosis and no invasion. The breast is of moderate size. She wants to keep her breast. Which is the most appropriate treatment?`,
      options: [
        `Wide local excision alone with no further treatment`,
        `Modified radical mastectomy`,
        `Wide local excision with axillary lymph node dissection`,
        `Tamoxifen alone without surgery`,
        `Wire-guided wide local excision to clear margins, followed by whole-breast radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `High-grade DCIS of moderate extent in a woman wishing to keep her breast is treated with localised breast-conserving surgery to clear margins followed by whole-breast radiotherapy, which roughly halves local recurrence. Excision alone is reserved for selected small low-grade lesions. Modified radical mastectomy and axillary dissection are inappropriate because DCIS does not metastasise to nodes while in situ; sentinel biopsy is needed only with mastectomy or suspected invasion. Tamoxifen alone does not treat the lesion.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old woman attends the breast clinic. Her mother had breast cancer at 38 years and her maternal aunt had ovarian cancer at 49 years. She has no breast symptoms and a normal examination. What is the most appropriate step?`,
      options: [
        `Reassure her that hereditary cancer passes only through the father's line`,
        `Refer for genetic counselling and consideration of BRCA testing`,
        `Arrange immediate bilateral prophylactic mastectomy`,
        `Begin annual mammography at age 50 years only`,
        `Start tamoxifen 20 mg daily for 5 years without further assessment`,
      ],
      correctAnswer: 1,
      explanation: `Breast cancer under 40 in a first-degree relative and ovarian cancer in another relative on the same side strongly suggest a BRCA1 or BRCA2 variant, so she should be referred for genetic counselling and testing. Results determine surveillance (annual MRI and mammography from a young age) and risk-reducing options. Hereditary variants pass through either parent. Prophylactic surgery is not offered before counselling and testing, screening from 50 is too late, and chemoprevention is decided only after risk assessment.`,
    },
    {
      id: 'q10',
      question: `A 46-year-old woman has a hard, irregular 3 cm lump in the right upper outer quadrant, tethered to the skin but not fixed to the chest wall. A 1.5 cm mobile ipsilateral axillary node is palpable. Staging investigations show no distant metastasis. What is her clinical TNM stage?`,
      options: [
        `T1 N1 M0, stage IIA`,
        `T2 N0 M0, stage IIA`,
        `T3 N1 M0, stage IIIA`,
        `T2 N1 M0, stage IIB`,
        `T4b N1 M0, stage IIIB`,
      ],
      correctAnswer: 3,
      explanation: `A 3 cm tumour is T2 (more than 2 cm, not more than 5 cm). Skin tethering or dimpling alone does not make a tumour T4; T4b requires ulceration, satellite nodules or oedema such as peau d'orange. A mobile ipsilateral level I/II node is cN1. With no metastasis this is T2 N1 M0, anatomical stage IIB. T1 and T3 misread the size, N0 ignores the palpable node, and T4b misclassifies simple tethering.`,
    },
    {
      id: 'q11',
      question: `A 49-year-old woman presents with a 7 cm left breast tumour with ulcerated skin and fixed, matted axillary nodes. Core biopsy shows grade 3 invasive carcinoma of no special type. Before treatment begins, which set of investigations is most appropriate?`,
      options: [
        `No further tests; proceed directly to modified radical mastectomy`,
        `ER, PR and HER2 testing, full blood count, liver and renal function, CT of chest, abdomen and pelvis (or chest radiograph and abdominal ultrasound) and a bone scan`,
        `Serum CA 15-3 alone to decide whether metastases are present`,
        `Repeat FNAC of the breast and axillary nodes to confirm the diagnosis`,
        `MRI of both breasts as the only staging test`,
      ],
      correctAnswer: 1,
      explanation: `This is locally advanced breast cancer (T4b N2), so receptor status and full staging for distant metastasis are needed before neoadjuvant therapy, using CT and bone scan or a pragmatic minimum where unavailable. Proceeding straight to mastectomy risks futile surgery in metastatic disease and loses the benefit of neoadjuvant therapy. CA 15-3 is not a staging test. Repeat FNAC adds nothing to an existing core diagnosis. Breast MRI assesses local extent, not distant spread.`,
    },
    {
      id: 'q12',
      question: `A 42-year-old woman has a 2 cm grade 2 invasive carcinoma in a moderate-sized breast, clinically and on ultrasound node-negative. She wishes to keep her breast, and radiotherapy is available. What is the most appropriate surgical plan?`,
      options: [
        `Modified radical mastectomy`,
        `Wide local excision with level I–II axillary dissection`,
        `Simple mastectomy with no axillary surgery`,
        `Wide local excision alone, with radiotherapy only if margins are involved`,
        `Wide local excision to clear margins with sentinel lymph node biopsy, followed by whole-breast radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `A small unifocal tumour in a reasonably sized breast is suitable for breast-conserving surgery with sentinel node biopsy to stage the clinically negative axilla, followed by whole-breast radiotherapy, which gives survival equal to mastectomy. Mastectomy is not needed and is against her wishes. Routine axillary dissection in a node-negative axilla causes unnecessary morbidity. Omitting axillary staging loses prognostic information, and radiotherapy after conservation is standard, not reserved for involved margins.`,
    },
    {
      id: 'q13',
      question: `A 56-year-old woman underwent wide local excision and sentinel node biopsy for a 2.2 cm ER-positive, HER2-negative cancer. Two of three sentinel nodes contain macrometastases without extranodal extension. She will receive whole-breast radiotherapy and systemic therapy. Which axillary management is best supported by evidence?`,
      options: [
        `No further axillary surgery, in line with the ACOSOG Z0011 trial`,
        `Completion level I–III axillary dissection in all cases`,
        `Completion mastectomy with axillary dissection`,
        `Axillary dissection only if the tumour is HER2-positive`,
        `Repeat sentinel node biopsy after six months`,
      ],
      correctAnswer: 0,
      explanation: `She meets the ACOSOG Z0011 criteria: T1–2, clinically node-negative, one or two positive sentinel nodes, breast-conserving surgery and whole-breast radiotherapy with systemic therapy. Z0011 showed no difference in 10-year survival or regional recurrence without completion dissection, so further axillary surgery can be omitted (AMAROS supports axillary radiotherapy as an alternative). Routine dissection adds lymphoedema without benefit, and mastectomy is unnecessary. HER2 status does not decide this, and repeat sentinel biopsy is not a recognised approach.`,
    },
    {
      id: 'q14',
      question: `A 39-year-old premenopausal woman has completed surgery and chemotherapy for node-positive ER-positive, HER2-negative breast cancer. Her periods have returned. Which adjuvant endocrine therapy is most appropriate?`,
      options: [
        `Anastrozole 1 mg daily alone`,
        `No endocrine therapy because she has had chemotherapy`,
        `Letrozole 2.5 mg daily for one year`,
        `Tamoxifen 20 mg daily, with ovarian function suppression considered for her higher risk`,
        `Trastuzumab every three weeks for one year`,
      ],
      correctAnswer: 3,
      explanation: `In a premenopausal woman with ER-positive cancer, tamoxifen 20 mg daily for at least 5 years is standard, and ovarian function suppression (with tamoxifen or an aromatase inhibitor) is considered for higher-risk disease such as node-positive cancer in a young woman. Aromatase inhibitors alone are ineffective with functioning ovaries because reduced oestrogen feedback stimulates the ovaries. Chemotherapy does not remove the need for endocrine therapy, one year is too short, and trastuzumab is only for HER2-positive disease.`,
    },
    {
      id: 'q15',
      question: `A 45-year-old woman with HER2-positive (IHC 3+) breast cancer is planned for chemotherapy with trastuzumab. Which baseline and ongoing assessment is most important specifically because of trastuzumab?`,
      options: [
        `Serial pulmonary function tests`,
        `Audiometry before each cycle`,
        `Echocardiography to measure left ventricular ejection fraction at baseline and about every 3 months`,
        `Monthly ophthalmological examination for cataracts`,
        `Bone densitometry every six months`,
      ],
      correctAnswer: 2,
      explanation: `The main toxicity of trastuzumab is cardiac dysfunction, usually reversible, with a falling left ventricular ejection fraction; the risk is greater with or after anthracyclines. LVEF is measured at baseline and about every 3 months during treatment. Pulmonary toxicity is associated with other agents, ototoxicity with platinum drugs, cataracts with tamoxifen, and bone loss with aromatase inhibitors; none is the specific concern with trastuzumab.`,
    },
    {
      id: 'q16',
      question: `A 37-year-old woman has a grade 3, ER-negative, PR-negative, HER2-negative (IHC 0) invasive carcinoma of 3.5 cm with a positive axillary node on core biopsy. What is the most appropriate systemic treatment strategy?`,
      options: [
        `Tamoxifen for 5 years`,
        `Trastuzumab with chemotherapy`,
        `Aromatase inhibitor with ovarian suppression`,
        `No systemic therapy; surgery and radiotherapy are sufficient`,
        `Neoadjuvant anthracycline and taxane-based chemotherapy, with genetic counselling offered`,
      ],
      correctAnswer: 4,
      explanation: `This is node-positive triple-negative breast cancer, which has no endocrine or HER2 target and is treated with chemotherapy, often given neoadjuvantly (with pembrolizumab where available) because pathological complete response predicts outcome and residual disease can guide further therapy. Young women with triple-negative cancer should be offered genetic counselling for BRCA1. Tamoxifen and aromatase inhibitors do not work in ER-negative disease, trastuzumab needs HER2 positivity, and omitting systemic therapy ignores the high risk of distant recurrence.`,
    },
    {
      id: 'q17',
      question: `A 33-year-old woman at 20 weeks' gestation has a 3 cm hard lump in the left breast present for 6 weeks. Ultrasound shows an irregular solid mass and core biopsy confirms invasive carcinoma. She wishes to continue the pregnancy. Which statement about her management is correct?`,
      options: [
        `Surgery can be performed during pregnancy, and anthracycline-based chemotherapy can be given in the second and third trimesters`,
        `Termination of pregnancy is required to improve her survival`,
        `Trastuzumab can be given safely throughout pregnancy`,
        `Radiotherapy to the breast should start immediately during pregnancy`,
        `Treatment must be deferred until after delivery`,
      ],
      correctAnswer: 0,
      explanation: `Breast surgery is safe in all trimesters, and anthracycline-based chemotherapy can be given in the second and third trimesters, allowing treatment without ending the pregnancy. Termination does not improve survival. Trastuzumab causes oligohydramnios and is deferred until after delivery, as are radiotherapy and endocrine therapy. Delaying all treatment until delivery risks progression and is not necessary at 20 weeks.`,
    },
    {
      id: 'q18',
      question: `A 64-year-old man has a hard, painless 2 cm lump just eccentric to the left nipple, with nipple retraction. He takes no regular drugs and his testes are normal. Which is the most appropriate next step?`,
      options: [
        `Reassure him that this is gynaecomastia and review in 6 months`,
        `Prescribe tamoxifen 10 mg daily for presumed gynaecomastia`,
        `Triple assessment with mammography, ultrasound and core biopsy`,
        `Liposuction of the breast`,
        `Measure serum testosterone and stop if normal`,
      ],
      correctAnswer: 2,
      explanation: `A hard, eccentric, painless subareolar lump with nipple retraction in an older man is suspicious for male breast cancer, whereas gynaecomastia is a rubbery, concentric, often tender disc. Triple assessment is required. Reassurance, tamoxifen for presumed gynaecomastia and liposuction all risk missing cancer. Hormone tests are part of the work-up of gynaecomastia, but a normal testosterone cannot exclude cancer. If cancer is confirmed, genetic testing for BRCA2 should be offered.`,
    },
    {
      id: 'q19',
      question: `A 48-year-old woman with ER-positive breast cancer treated 3 years ago presents with back pain for 3 weeks, and now has difficulty walking and urinary hesitancy. There is a sensory level at T10. What is the most appropriate immediate management?`,
      options: [
        `Oral analgesia and outpatient physiotherapy`,
        `High-dose dexamethasone and urgent whole-spine MRI, with referral for radiotherapy or decompressive surgery`,
        `Bone scan as an outpatient within 4 weeks`,
        `Start an aromatase inhibitor and review in a month`,
        `Plain lumbar spine radiograph and bed rest`,
      ],
      correctAnswer: 1,
      explanation: `Back pain, leg weakness, a sensory level and urinary symptoms in a woman with previous breast cancer indicate malignant spinal cord compression, an emergency. Give high-dose dexamethasone, image the whole spine urgently with MRI, and arrange radiotherapy or surgical decompression; outcome depends on neurological function at the start of treatment. Analgesia, delayed bone scan, endocrine therapy alone or plain films with bed rest waste time and risk permanent paraplegia.`,
    },
    {
      id: 'q20',
      question: `A 50-year-old woman underwent modified radical mastectomy and level I–II axillary dissection 4 days ago. She can shrug her shoulder normally, but on review her right scapula wings when she pushes against a wall. Which nerve has most likely been injured?`,
      options: [
        `Thoracodorsal nerve`,
        `Intercostobrachial nerve`,
        `Medial pectoral nerve`,
        `Long thoracic nerve`,
        `Spinal accessory nerve`,
      ],
      correctAnswer: 3,
      explanation: `Winging of the scapula on pushing against a wall indicates paralysis of serratus anterior from injury to the long thoracic nerve, which runs on the medial wall of the axilla and must be preserved during dissection. Thoracodorsal injury weakens latissimus dorsi (adduction and internal rotation) without winging. Intercostobrachial division causes numbness of the inner arm. Medial pectoral injury causes pectoral atrophy. The spinal accessory nerve is in the posterior triangle of the neck, not the axilla.`,
    },
    {
      id: 'q21',
      question: `A 79-year-old woman with heart failure and moderate dementia has a 3 cm strongly ER-positive, HER2-negative breast cancer with a clinically negative axilla. Her anaesthetic risk is very high. What is the most appropriate treatment?`,
      options: [
        `Primary endocrine therapy with an aromatase inhibitor, with regular clinical review of the tumour`,
        `Modified radical mastectomy under general anaesthesia`,
        `Anthracycline-based chemotherapy`,
        `Radiotherapy to the breast alone without endocrine therapy`,
        `No treatment, because cancer in the elderly does not progress`,
      ],
      correctAnswer: 0,
      explanation: `For a frail elderly woman with a strongly ER-positive tumour and very high anaesthetic risk, primary endocrine therapy with an aromatase inhibitor gives good disease control for years and avoids surgical risk; treatment is chosen by fitness, not age alone. Mastectomy under general anaesthesia is hazardous here. Anthracyclines are contraindicated in heart failure. Radiotherapy alone without endocrine therapy is a poorer choice, and leaving cancer untreated risks fungation and distressing local disease.`,
    },
    {
      id: 'q22',
      question: `At a referral hospital without radioisotope or reliable radiotherapy (the nearest machine has a 4-month waiting list), a 45-year-old woman has a 3 cm ER-positive cancer in a small breast with a clinically and sonographically negative axilla. She is counselled about surgery. Which option is most appropriate?`,
      options: [
        `Wide local excision without radiotherapy, because survival is the same`,
        `Lumpectomy alone and tamoxifen only if the tumour recurs`,
        `Wide local excision with immediate axillary radiotherapy`,
        `Neoadjuvant trastuzumab to downstage the tumour`,
        `Mastectomy with axillary staging by dye-guided sentinel node biopsy (or dissection if not identified), then tamoxifen`,
      ],
      correctAnswer: 4,
      explanation: `Breast conservation requires reliable access to radiotherapy; without it local recurrence is several times higher, and a 3 cm tumour in a small breast would give a poor cosmetic result anyway. Mastectomy with axillary staging (dye-only sentinel biopsy where isotope is lacking, or dissection) and tamoxifen for ER-positive disease is appropriate. Excision without radiotherapy is not equivalent to mastectomy, deferring endocrine therapy loses benefit, radiotherapy is unavailable, and trastuzumab requires HER2-positive disease.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old woman with a 6 cm HER2-positive breast cancer receives neoadjuvant chemotherapy with trastuzumab. After four cycles the tumour is no longer palpable and is barely visible on ultrasound. Which step taken before chemotherapy was most important for her surgery now?`,
      options: [
        `A baseline serum CA 15-3`,
        `A preoperative bone scan`,
        `Insertion of a radiopaque marker clip into the tumour`,
        `An FNAC of the axilla`,
        `A tattoo on the overlying skin`,
      ],
      correctAnswer: 2,
      explanation: `When neoadjuvant therapy may produce a complete clinical or radiological response, a marker clip placed in the tumour before treatment allows the tumour bed to be localised and excised, confirming pathological response and permitting breast conservation. CA 15-3 and a bone scan do not help localise the tumour bed. Axillary sampling stages the nodes, not the breast. A skin tattoo is imprecise because skin moves relative to the underlying tumour bed.`,
    },
    {
      id: 'q24',
      question: `On the second postoperative week after mastectomy and axillary dissection, a woman has a soft, fluctuant, non-tender swelling under the flap. She is afebrile and the wound is healthy. Which is the most likely diagnosis?`,
      options: [
        `Wound abscess`,
        `Seroma`,
        `Lymphoedema of the chest wall`,
        `Local recurrence`,
        `Expanding haematoma`,
      ],
      correctAnswer: 1,
      explanation: `Seroma, a collection of serous fluid beneath the flaps or in the axilla, is the commonest complication after mastectomy and axillary dissection, typically presenting as a soft, fluctuant, non-tender swelling after drain removal. Symptomatic seromas are aspirated aseptically. An abscess would be tender with fever and erythema. Lymphoedema is diffuse, non-fluctuant swelling, usually of the arm. Local recurrence presents months to years later as firm nodules. A haematoma is early, tense and bruised.`,
    },
    {
      id: 'q25',
      question: `A 36-year-old woman presents with a 2 cm hard lump. FNAC in a peripheral hospital reported "malignant cells" and she was referred. The core biopsy at your hospital is reported as ER-negative, but the specimen was left at room temperature for many hours before being placed in a small volume of formalin. What is the most appropriate response to the receptor result?`,
      options: [
        `Accept the result and treat as triple-negative without further testing`,
        `Start tamoxifen regardless of the result`,
        `Ignore receptor status, because it does not change treatment`,
        `Recognise that delayed or inadequate fixation can give a false-negative ER result, and repeat testing on a properly fixed sample or the surgical specimen`,
        `Request serum oestrogen levels to determine receptor status`,
      ],
      correctAnswer: 3,
      explanation: `Prolonged cold ischaemia and inadequate formalin fixation degrade antigens and can produce false-negative ER results, which would wrongly deny a woman cheap, effective endocrine therapy. Repeat testing on a properly fixed core or the surgical specimen is appropriate. Accepting the result risks undertreatment, tamoxifen without evidence of ER positivity exposes her to side effects without benefit, receptor status is central to treatment, and serum oestrogen does not indicate the tumour's receptor status.`,
    },
  ],
};

export default article;
