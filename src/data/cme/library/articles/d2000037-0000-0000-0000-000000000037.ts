import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Benign Diseases of the Breast: Assessment, Diagnosis and Management`,

  overview: `Most women who come to a breast clinic do not have cancer. They come with a lump, pain, a discharge from the nipple, a red and swollen breast, or a change in the shape of the nipple, and the large majority of them have a benign condition. Benign breast disease is therefore the daily work of the surgical outpatient clinic, the emergency room (breast abscess) and the postnatal ward (lactational mastitis). Yet every one of these patients carries the same unspoken question: "Is it cancer?" The surgeon's first duty is to answer that question accurately, and the second is to treat the benign condition well, without unnecessary operations, scars or anxiety.

This lecture covers the whole field. We start with the development, anatomy and physiology of the breast, because most benign disorders are best understood as exaggerations of normal processes: the formation of lobules in adolescence, the cyclical response of the breast to ovarian hormones during reproductive life, and involution as the menopause approaches. This idea is captured in the ANDI classification (Aberrations of Normal Development and Involution), which is the organising framework of the lecture. We then describe the method of assessing any breast symptom, the triple assessment, with the imaging and pathology grading systems used to report it.

The body of the lecture deals with each condition in turn: fibroadenoma and the phyllodes tumour, breast cysts and fibrocystic change, breast pain, nipple discharge and intraductal papilloma, duct ectasia and periductal mastitis, lactational and non-lactational infection including granulomatous and tuberculous mastitis, fat necrosis and other lesions that mimic cancer, and the proliferative and atypical lesions that carry a real increase in cancer risk. We then cover disorders of development, including accessory breast tissue, juvenile hypertrophy and gynaecomastia in the male. We close with special groups (children and adolescents, pregnant and lactating women, the elderly and men) and with practice in resource-limited settings such as many hospitals in Nigeria and West Africa, where ultrasound may be available but mammography and core biopsy are not always, where patients often present late, and where fear of cancer and traditional treatments shape the clinical picture.

For the medical student, the aim is to be able to take a focused breast history, examine the breast competently, recognise the common benign conditions, and know when a patient must be referred for full assessment. For the house officer and junior resident, the aim is to run the clinic and the emergency cases safely: to order and interpret the right investigations, to aspirate a cyst and drain an abscess properly, to select patients for excision, and to recognise the benign looking presentation that is in fact a carcinoma.`,

  learningObjectives: [
    `Describe the development, anatomy and hormonal physiology of the breast and explain benign breast disease using the ANDI framework.`,
    `Perform and interpret triple assessment of a breast symptom, including the BI-RADS, U, M, C and B grading systems, and recognise discordance.`,
    `Diagnose and manage fibroadenoma, distinguish it from the phyllodes tumour, and select patients for observation, excision or vacuum excision.`,
    `Manage breast cysts, fibrocystic change and mastalgia using evidence-based measures, and avoid unnecessary drugs and surgery.`,
    `Investigate nipple discharge systematically, separating physiological discharge and galactorrhoea from pathological single-duct discharge, and choose between microdochectomy and total duct excision.`,
    `Manage lactational mastitis and breast abscess, periductal mastitis, mammary duct fistula, granulomatous mastitis and tuberculous mastitis, and know when to suspect inflammatory carcinoma.`,
    `Explain the cancer risk associated with non-proliferative, proliferative and atypical lesions (including ADH, ALH, LCIS and radial scar), and plan their management and follow-up.`,
    `Assess and manage disorders of development including accessory breast tissue, juvenile hypertrophy and gynaecomastia, and adapt benign breast practice to pregnancy, childhood, old age and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `**Benign breast disease** is a broad term for all non-malignant conditions of the breast. It includes developmental anomalies, benign tumours, cysts, inflammatory and infective conditions, traumatic lesions, the symptoms of normal hormonal change (pain and nodularity), and proliferative epithelial lesions that are not cancer but may increase future cancer risk.

The term "fibrocystic disease" was used for many years for almost any lumpy or painful breast. It is now discouraged, because most of the changes it described are found in the breasts of the majority of women at post-mortem and are not a disease. The preferred terms are **fibrocystic change** or **benign breast change**, and the ANDI framework (described later) explains why.

**Epidemiology.** Benign conditions account for the great majority of women referred to breast clinics in every country. Benign changes are found in a large proportion of women at autopsy, and most women will have at least one benign breast symptom in their lifetime. The common conditions follow age closely:

- Fibroadenoma is the commonest lump in adolescents and women in their twenties.
- Cyclical mastalgia and nodularity dominate in the thirties and early forties.
- Breast cysts peak in the decade before the menopause, between about 35 and 50 years.
- Duct ectasia, papilloma and involutional change predominate around and after the menopause.
- Carcinoma becomes steadily more common with every decade, so the same lump means different things at different ages.

**Nigerian and West African picture.** Hospital-based histopathology series from Nigeria and elsewhere in West Africa consistently report that benign lesions outnumber malignant ones among breast biopsies, and that **fibroadenoma is the commonest benign lesion**, typically presenting in the second and third decades. Fibroadenomas in African women are frequently described as larger at presentation and are often multiple, and juvenile and giant fibroadenomas are encountered more often than in European practice. Two local features matter for safe practice. First, breast cancer in Nigerian women presents at a younger mean age than in Western populations, so the assumption that "she is young, so it is a fibroadenoma" is more dangerous here. Second, many patients present late, often after traditional or self-medication, so benign conditions such as abscesses and giant fibroadenomas may be unusually advanced, and cancers may be masquerading as infection.

**Why benign disease matters:**

- It is common and causes real distress, pain and time off work.
- It must be distinguished reliably from cancer, which is the central skill of the breast clinic.
- Some lesions (atypical hyperplasia, LCIS) are markers of increased cancer risk and change a woman's future care.
- Poorly managed infection causes chronic sinuses, fistulae and deformity.
- Unnecessary surgery for benign disease causes scars, deformity, and in the adolescent can destroy the developing breast.`,
    },
    {
      title: `Development, Anatomy and Physiology`,
      content: `Most benign breast disorders are best understood as variations of normal development, cyclical change and involution. A short review of the relevant biology makes the rest of the lecture logical.`,
      subsections: [
        {
          title: `Embryology and development`,
          content: `The breast develops from the **mammary ridge (milk line)**, a band of ectodermal thickening running from the axilla to the groin on each side in the embryo. Normally only the pectoral segment persists; failure of regression elsewhere gives **accessory nipples (polythelia)** or **accessory breast tissue (polymastia)** anywhere along the line, most often in the axilla.

At birth the breast consists of a few rudimentary ducts opening at the nipple. Maternal hormones may cause neonatal breast enlargement and a little secretion ("witch's milk") in either sex; it settles within weeks and must not be squeezed, which can introduce infection.

At puberty (thelarche, usually between about 8 and 13 years) oestrogen drives ductal elongation and branching, and progesterone drives formation of **lobules** at the ends of the terminal ducts. The **breast bud** is a small disc of tissue under the areola. It may be asymmetrical or tender for months, and it is frequently brought to the clinic as a "lump". It must never be biopsied or excised: removing the bud removes the whole future breast on that side.`,
        },
        {
          title: `Surgical anatomy`,
          content: `The adult breast lies on pectoralis major, serratus anterior and the external oblique aponeurosis, extending from the second to the sixth rib and from the sternal edge to the mid-axillary line, with an **axillary tail (of Spence)** passing through the deep fascia into the axilla.

- **Structure:** about 15–20 lobes, each drained by a lactiferous duct that widens into a lactiferous sinus beneath the areola before opening on the nipple. Each lobe contains many lobules.
- **Terminal duct lobular unit (TDLU):** the terminal duct and its lobule. It is the site of origin of fibroadenomas, cysts, most hyperplasias and most carcinomas.
- **Suspensory ligaments of Cooper:** fibrous bands from the deep fascia to the dermis. Their involvement by a lesion causes skin dimpling, which is usually a sign of carcinoma but also occurs with fat necrosis.
- **Blood supply:** internal thoracic (perforating branches), lateral thoracic and thoracoacromial arteries and intercostal arteries. This rich supply explains why the breast tolerates periareolar incisions well.
- **Lymphatic drainage:** about three quarters to the axillary nodes, the rest to the internal mammary chain. Reactive axillary nodes are common in mastitis and abscess.
- **Nerves:** the fourth intercostal nerve supplies the nipple; it can be injured in periareolar surgery, causing altered nipple sensation.
- **Montgomery's tubercles:** sebaceous glands on the areola. They enlarge in pregnancy and may form small retention cysts or abscesses.`,
        },
        {
          title: `Cyclical change, pregnancy and involution`,
          content: `During each menstrual cycle the breast epithelium proliferates in the luteal phase under oestrogen and progesterone, with stromal oedema and increased blood flow. Many women notice premenstrual fullness, tenderness and nodularity that settle with menstruation. Exaggeration of this normal response produces **cyclical mastalgia** and **cyclical nodularity**.

In pregnancy the lobules expand greatly and the breast becomes firmer and more nodular, which makes examination and imaging harder. In lactation prolactin drives milk production and oxytocin drives ejection; milk stasis is the starting point of mastitis.

**Involution** begins in the mid-thirties and accelerates at the menopause. Lobules regress, stroma is replaced by fat, and ducts may dilate. Involution is not always orderly: when the stroma disappears before the epithelium, the lobule distends into a **microcyst** that may enlarge into a **macrocyst**; when the ducts dilate and fill with secretion, the result is **duct ectasia**; when the process is accompanied by fibrosis and epithelial proliferation, it gives **sclerosing adenosis** and **radial scar**. Exogenous hormones (hormone replacement therapy) delay involution and can bring back cysts and pain in the postmenopausal woman.`,
        },
      ],
    },
    {
      title: `Classification of Benign Breast Disease`,
      content: `Two classifications are used together. The **ANDI classification** (Hughes, Mansel and Webster) is a clinical framework based on the age and physiology of the breast. The **histological risk classification** (Dupont and Page) groups lesions by the cancer risk they carry, and is used once tissue has been examined.`,
      subsections: [
        {
          title: `The ANDI classification`,
          content: `ANDI places each benign disorder on a spectrum from normal, through aberration (a common, mild deviation), to disease (a severe form that deserves treatment).

| Phase (approximate age) | Normal process | Aberration | Disease state |
|---|---|---|---|
| Early reproductive (15–25 years) | Lobule formation | Fibroadenoma | Giant fibroadenoma, multiple fibroadenomas |
| Early reproductive (15–25 years) | Stromal growth | Juvenile hypertrophy | Gigantomastia |
| Mature reproductive (25–40 years) | Cyclical hormonal effects | Cyclical mastalgia and nodularity | Incapacitating mastalgia |
| Mature reproductive (25–40 years) | Epithelial hyperplasia of pregnancy | Bloody nipple discharge of pregnancy | Rarely a clinical problem |
| Involution (35–55 years) | Lobular involution | Macrocysts, sclerosing adenosis | Rarely a clinical problem |
| Involution (35–55 years) | Ductal involution | Duct ectasia, nipple retraction | Periductal mastitis, abscess, fistula |
| Involution (35–55 years) | Epithelial turnover | Epithelial hyperplasia | Atypical hyperplasia |

The value of ANDI is practical. It tells the patient that her lump or pain is a variation of normal rather than a disease, it explains the age pattern of each condition, and it guards against overtreatment. Its weakness is that some conditions (periductal mastitis in young smokers, granulomatous mastitis, infection) do not fit neatly, and the framework says nothing about cancer risk.`,
        },
        {
          title: `Histological risk classification`,
          content: `After biopsy or excision, benign lesions are grouped by the relative risk of later breast cancer compared with women of the same age without such lesions. The categories derive from the work of Dupont and Page and have been confirmed in later cohorts such as the Mayo Clinic benign breast disease cohort.

| Category | Examples | Approximate relative risk |
|---|---|---|
| Non-proliferative | Cysts, mild hyperplasia, duct ectasia, simple fibroadenoma, fat necrosis, mastitis, lipoma, apocrine metaplasia | No meaningful increase (about 1) |
| Proliferative without atypia | Usual ductal hyperplasia (moderate or florid), sclerosing adenosis, radial scar, intraductal papilloma, complex fibroadenoma | Slight increase (about 1.5–2) |
| Atypical hyperplasia | Atypical ductal hyperplasia, atypical lobular hyperplasia | Moderate increase (about 4–5) |
| Lobular neoplasia in situ | Lobular carcinoma in situ (classic) | Increase of roughly 8–10 |

Points to remember:

- The risk applies to **both breasts**, not only the side biopsied, especially for lobular lesions. These are risk markers rather than direct precursors in most cases.
- A strong family history adds to the risk of atypical hyperplasia.
- Most benign biopsies (the non-proliferative group) carry no extra risk, and women should be told so clearly.`,
        },
      ],
    },
    {
      title: `Clinical Assessment and Triple Assessment`,
      content: `Every new breast symptom is assessed by **triple assessment**: clinical assessment, imaging, and tissue sampling where a lesion is found. Each component is scored, and the three results must agree (be **concordant**). If any one component raises suspicion, the lesion is treated as suspicious until proven otherwise, whatever the other two say.`,
      subsections: [
        {
          title: `History`,
          content: `A focused breast history covers:

- **The symptom:** lump (duration, change in size, relation to the cycle), pain (cyclical or non-cyclical, site, severity, effect on life), nipple discharge (colour, spontaneous or expressed, single or multiple ducts, one or both sides), nipple change (inversion, crusting), skin change, axillary lump.
- **Menstrual and reproductive history:** age at menarche, last menstrual period and cycle day, parity, age at first birth, breast-feeding, contraception, hormone replacement therapy, menopausal status, current pregnancy or lactation.
- **Past breast history:** previous lumps, biopsies (and their histology), surgery, trauma, radiotherapy (especially mantle radiotherapy for lymphoma in youth).
- **Family history:** breast or ovarian cancer in first and second degree relatives, age at diagnosis, male breast cancer.
- **Drugs:** hormonal agents, antipsychotics, metoclopramide, methyldopa, spironolactone, digoxin, antiretroviral drugs, anabolic steroids.
- **Smoking:** strongly linked with periductal mastitis.
- **General:** weight loss, bone pain, cough, tuberculosis contact, diabetes, HIV status, traditional or herbal treatments already applied.`,
        },
        {
          title: `Examination`,
          content: `Examine with a chaperone, with full exposure of both breasts and axillae, ideally after menstruation in premenopausal women if the problem is not urgent.

1. Inspect with the patient sitting, arms by the sides, then arms raised above the head, then hands pressed on the hips to contract pectoralis major. Look for asymmetry, skin dimpling, peau d'orange, erythema, nipple inversion or deviation, eczema of the nipple, and visible lumps.
2. Palpate with the patient lying at 45 degrees, hand behind the head on the side examined. Use the flat of the fingers systematically over all quadrants, the retroareolar area and the axillary tail; examine the normal side first.
3. For any lump record site (clock face and distance from the nipple), size in centimetres, shape, surface, edge, consistency, tenderness, mobility, and fixity to skin or to pectoralis major (test with the muscle contracted).
4. Examine the nipple. Ask the patient to express any discharge herself; note the colour and the number of ducts involved, and press around the areola to find the "trigger point" of a single duct.
5. Examine the axillae, supraclavicular and cervical nodes, and complete with examination of the chest, liver and spine if malignancy is suspected.

Clinical findings are recorded on a five-point scale (P1 normal, P2 benign, P3 uncertain or probably benign, P4 suspicious, P5 malignant) in UK practice. A smooth, mobile, rubbery lump in a 20-year-old is P2; a hard, irregular lump tethered to the skin is P5.`,
        },
        {
          title: `Breast imaging`,
          content: `**Ultrasound** is the first imaging test in women under about 35–40 years, in pregnancy and lactation, and for any palpable lump at any age as a complement to mammography. It distinguishes solid from cystic lesions, shows the margins and shape of solid lesions, guides biopsy and aspiration, and assesses the axilla. A benign solid lesion is typically oval, wider than tall, well circumscribed, homogeneous and parallel to the skin.

**Mammography** is the main test in women over about 35–40 years, usually combined with ultrasound for a symptomatic lump. It is less sensitive in dense young breasts. It shows masses, architectural distortion and calcifications. Typical benign patterns include coarse "popcorn" calcification in an involuting fibroadenoma, rim (eggshell) calcification in an oil cyst, and rod-like secretory calcification in duct ectasia.

**MRI** is reserved for specific problems: implant assessment, screening of very high-risk women, problem solving when other tests disagree, and occult primary carcinoma. It is not a routine test for benign disease.

The **ACR BI-RADS** categories are used worldwide; the UK uses equivalent scores of U1–U5 for ultrasound and M1–M5 for mammography.

| BI-RADS category | Meaning | Usual action |
|---|---|---|
| 0 | Incomplete assessment | Further imaging needed |
| 1 | Negative | Routine care |
| 2 | Benign finding | Routine care |
| 3 | Probably benign (malignancy risk under 2 percent) | Short-interval follow-up imaging or biopsy |
| 4 (4A, 4B, 4C) | Suspicious (low, moderate, high suspicion) | Tissue diagnosis |
| 5 | Highly suggestive of malignancy (at least 95 percent) | Tissue diagnosis and treatment planning |
| 6 | Biopsy-proven malignancy | Definitive treatment |

In the symptomatic clinic, a palpable lump in an adult woman should generally be sampled even when it looks probably benign, unless it is clearly a simple cyst or a typical fibroadenoma in a young woman.`,
        },
        {
          title: `Tissue diagnosis and reporting codes`,
          content: `**Fine needle aspiration cytology (FNAC)** uses a 21–23 G needle to obtain cells. It is cheap, quick, needs little equipment and is widely used in Nigeria. It cannot distinguish in situ from invasive carcinoma, cannot reliably separate fibroadenoma from phyllodes tumour, and depends heavily on the skill of the cytologist.

**Core needle biopsy** (usually 14 G, under ultrasound or stereotactic guidance) gives a histological sample with architecture. It is the preferred test for solid lesions, distinguishes in situ from invasive disease, and allows receptor testing if malignant.

**Vacuum-assisted biopsy and excision (VAB, VAE)** uses a larger probe (7–11 G) with suction to remove more tissue. It is used for calcifications, for B3 lesions, and to remove small benign lesions such as fibroadenomas and papillomas without open surgery.

| Code | FNAC (C) | Core biopsy (B) |
|---|---|---|
| 1 | C1 inadequate | B1 normal tissue or unsatisfactory |
| 2 | C2 benign | B2 benign |
| 3 | C3 atypia, probably benign | B3 lesion of uncertain malignant potential |
| 4 | C4 suspicious of malignancy | B4 suspicious of malignancy |
| 5 | C5 malignant | B5 malignant (B5a in situ, B5b invasive) |

**Concordance** means that the clinical, imaging and pathology findings fit together. A B2 result from a lesion that looks malignant on imaging is discordant and must be repeated or excised. A B1 result from a clear mass means the needle missed it. Decisions should be made in a multidisciplinary meeting wherever possible.`,
        },
      ],
    },
    {
      title: `Fibroadenoma and Other Benign Tumours`,
      content: `**Fibroadenoma** is a benign biphasic tumour arising from the TDLU, composed of proliferating stroma and epithelium. In the ANDI framework it is an aberration of lobular development, and it is hormone dependent: it may enlarge in pregnancy and on oestrogen therapy and involutes after the menopause.`,
      subsections: [
        {
          title: `Clinical features of fibroadenoma`,
          content: `- Peak age 15–30 years, but seen at any age before the menopause.
- A painless, smooth, firm or rubbery, well-defined, oval or lobulated lump, usually 1–3 cm.
- Characteristically very mobile within the breast (the "breast mouse"), not attached to skin or muscle.
- Usually solitary; multiple or bilateral in a minority, and more often multiple in African women.
- Growth is slow; most stop at 2–3 cm, about a third shrink or disappear over several years, and some grow.
- In older women it may involute and calcify, appearing as coarse popcorn calcification on mammography.

**Variants:**

- **Complex fibroadenoma:** contains cysts over 3 mm, sclerosing adenosis, epithelial calcification or papillary apocrine change. Carries a small increase in later cancer risk.
- **Giant fibroadenoma:** larger than 5 cm (some definitions use a weight over 500 g). It may distort the whole breast.
- **Juvenile fibroadenoma:** occurs in adolescents, grows rapidly, may become very large, stretches the overlying skin with dilated veins, and is more common in girls of African descent. It is benign but must be distinguished from phyllodes tumour.

**Ultrasound** shows an oval, well-circumscribed, hypoechoic, homogeneous mass, wider than it is tall, sometimes with a thin echogenic capsule and gentle lobulation.`,
        },
        {
          title: `Management of fibroadenoma`,
          content: `Management depends on age, size, growth, imaging features and the patient's wishes.

1. Confirm the diagnosis by triple assessment. In a woman under about 25 years with a clinically and sonographically typical small fibroadenoma, some guidelines accept diagnosis without biopsy; from about 25 years onward, or where any feature is atypical, a core biopsy is taken.
2. If the triple assessment is concordant and benign and the lesion is small (under about 3 cm), offer **reassurance and observation**. Routine re-imaging is not mandatory, but the patient is told to return if it grows.
3. Offer **excision** when the lesion is larger than about 3–4 cm, is growing (particularly rapid growth in an adult), has atypical imaging features, the core shows cellular stroma suspicious of phyllodes, the woman is over about 35–40 years with a new solid lump, or she simply wants it out after informed discussion.
4. **Vacuum-assisted excision** is an option for lesions up to about 2–3 cm where available.

**Operative principles of excision:**

- Use a cosmetically placed incision: circumareolar (at the areolar margin) for central or nearby lesions, or a curvilinear incision along Langer's lines over peripheral lesions. Inframammary or axillary approaches suit some lesions.
- Fibroadenomas shell out of a plane once the capsule is found; remove the lump without a margin of normal breast.
- Achieve careful haemostasis, avoid drains in most cases, and close in layers with an absorbable subcuticular suture.
- In the adolescent, preserve the breast bud and as much breast tissue as possible; for giant juvenile lesions the stretched skin usually retracts well and the breast reshapes over months, so skin excision is rarely needed at the first operation.
- Always send the specimen for histology. A phyllodes tumour can only be confirmed histologically.`,
        },
        {
          title: `Phyllodes tumour`,
          content: `**Phyllodes tumour** is a fibroepithelial tumour with a leaf-like architecture and a more cellular, overgrowing stroma than a fibroadenoma. It is uncommon (well under 1 percent of breast tumours) and occurs at an older average age than fibroadenoma, typically 35–55 years, although it can occur in adolescents.

**Clues:** a lump that looks like a fibroadenoma but is larger, grows rapidly, occurs in an older woman, or recurs after excision. The skin may be stretched and shiny with dilated veins; ulceration can occur with large lesions but does not prove malignancy.

The WHO grades phyllodes tumours as **benign, borderline or malignant** on stromal cellularity, atypia, mitoses, stromal overgrowth and margin type.

| Feature | Fibroadenoma | Phyllodes tumour |
|---|---|---|
| Peak age | 15–30 years | 35–55 years |
| Growth | Slow, often static | Often rapid |
| Usual size at presentation | 1–3 cm | Often over 4–5 cm |
| Stroma | Low cellularity | Hypercellular, leaf-like fronds |
| Local recurrence after enucleation | Rare | Common |
| Metastasis | Never | Possible in malignant type, blood-borne to lung and bone |
| Treatment | Observation or enucleation | Excision with a clear margin |

**Management:** excision with a clear margin of normal tissue (traditionally about 1 cm for borderline and malignant tumours; for benign phyllodes, a clear margin without re-excision is increasingly accepted). Very large tumours may require mastectomy. Axillary surgery is not needed because nodal spread is rare. Malignant phyllodes tumours are managed in the multidisciplinary meeting and may receive radiotherapy; they behave like sarcomas, not carcinomas.`,
        },
        {
          title: `Other benign tumours and lumps`,
          content: `- **Lipoma:** soft, lobulated, mobile; ultrasound is diagnostic. Beware the "pseudolipoma", a soft area of fat around a carcinoma that is tethering the skin.
- **Hamartoma (fibroadenolipoma):** a well-defined mixture of fat, glandular tissue and fibrous tissue, described as a "breast within a breast" on mammography.
- **Lactating adenoma:** a benign, rapidly enlarging lump in pregnancy or lactation that regresses after weaning.
- **Tubular adenoma:** a well-circumscribed benign epithelial tumour of young women, clinically like a fibroadenoma.
- **Pseudoangiomatous stromal hyperplasia (PASH):** a benign stromal proliferation that may form a firm mass; it is excised if growing.
- **Sebaceous (epidermoid) cyst:** lies in the skin with a punctum and moves with the skin, not within the breast tissue.`,
        },
      ],
    },
    {
      title: `Breast Cysts and Fibrocystic Change`,
      content: `**Breast cysts** are fluid-filled, epithelium-lined spaces arising from the TDLU during involution. They are commonest between 35 and 50 years and rare after the menopause unless the woman takes hormone replacement therapy.`,
      subsections: [
        {
          title: `Clinical features of cysts`,
          content: `- A smooth, well-defined lump that may appear suddenly over days, often with pain or tenderness.
- Firm or tense rather than fluctuant, because the fluid is under pressure within the breast; a cyst can feel as hard as a carcinoma.
- Often multiple and recurrent; many women develop further cysts over the following years.
- Ultrasound shows an anechoic, well-circumscribed lesion with a thin wall and posterior acoustic enhancement (a **simple cyst**).

**Ultrasound types of cyst:**

| Type | Ultrasound appearance | Management |
|---|---|---|
| Simple cyst | Anechoic, thin wall, posterior enhancement | Aspirate only if symptomatic; otherwise reassure |
| Complicated cyst | Internal echoes (debris) but no solid component | Usually aspirate or short-interval follow-up |
| Clustered microcysts | Small cysts with thin septa | Usually benign; follow-up |
| Complex cystic and solid mass | Thick wall, thick septa or an intracystic solid nodule | Core biopsy of the solid part, or excision |`,
        },
        {
          title: `Cyst aspiration and follow-up`,
          content: `Aspiration is both diagnostic and therapeutic.

1. Explain the procedure and obtain consent. Ultrasound guidance is preferred; a palpable cyst can be aspirated freehand where ultrasound is not available.
2. Clean the skin, fix the cyst between two fingers, and insert a 21 G needle attached to a 10–20 mL syringe.
3. Aspirate until the lump disappears completely.
4. Inspect the fluid. Fluid of any colour from straw to green, grey or dark brown (from old debris) is typical of a benign cyst and is discarded.
5. Re-examine the breast and, ideally, re-scan.

**Benign criteria (no further action):** the fluid is not blood-stained, the lump disappears completely, and there is no residual mass on examination or ultrasound.

**Further investigation is needed if:**

- the aspirate is blood-stained (send for cytology, and image for an intracystic papilloma or carcinoma),
- a residual mass remains after aspiration (full triple assessment of the residual lump),
- the cyst refills rapidly or repeatedly at the same site (re-image; excision is considered if it recurs several times),
- ultrasound showed a solid component.

The woman is told that new cysts are common and that she should return for any new lump rather than assume it is another cyst.`,
        },
        {
          title: `Fibrocystic change`,
          content: `**Fibrocystic change** describes the combination of fibrosis, microcysts, adenosis, apocrine metaplasia and mild epithelial hyperplasia found in many women during reproductive life and involution. It presents with:

- diffuse or regional lumpiness, often bilateral and most marked in the upper outer quadrants,
- cyclical pain and tenderness, worse in the week before menstruation,
- a dominant area of nodularity that may be hard to distinguish from a discrete lump.

**Management:**

- Distinguish **nodularity** (which merges into the surrounding tissue and varies with the cycle) from a **discrete lump** (which has three dimensions and persists). If in doubt, re-examine after the next menstrual period, in the first half of the cycle.
- A persistent localised area of nodularity in a woman over 35 years needs imaging and, if any abnormality is found, biopsy.
- Once a discrete lesion has been excluded, explain that this is a variation of normal breast tissue, not a disease, and does not increase cancer risk in the absence of atypia on biopsy. Pain is managed as for cyclical mastalgia.
- Avoid repeated "excision biopsies" of nodular breast tissue: they produce scars and further lumpiness without benefit.`,
        },
      ],
    },
    {
      title: `Breast Pain (Mastalgia)`,
      content: `Breast pain is the commonest breast symptom. Women fear it means cancer, yet **pain alone is rarely the presenting symptom of breast cancer**. The task is to classify the pain, exclude an underlying lesion and causes outside the breast, and treat proportionately.`,
      subsections: [
        {
          title: `Classification of breast pain`,
          content: `| Type | Features | Typical causes |
|---|---|---|
| Cyclical mastalgia | Bilateral, diffuse, upper outer quadrants, worse before menses, relieved by menstruation; women aged about 20–45 years | Exaggerated hormonal response (ANDI) |
| Non-cyclical breast pain | Unrelated to the cycle, often unilateral and localised; older women | Duct ectasia, periductal mastitis, cysts, fat necrosis, previous surgery; sometimes no cause found |
| Extramammary (chest wall) pain | Localised to the costal cartilages or ribs, reproduced by pressure or movement | Costochondritis (called Tietze's syndrome when the cartilage is visibly swollen), muscle strain, cervical radiculopathy, angina, gallbladder disease, herpes zoster |

A **pain chart** (such as the Cardiff breast pain chart), kept for two to three cycles, documents the pattern and severity and often reassures the woman by itself.

To test for chest wall pain, roll the patient on to her side so that the breast falls away and press directly on the ribs and costal cartilages.`,
        },
        {
          title: `Management of mastalgia`,
          content: `1. Take a history and examine to exclude a lump or other abnormality; image if there is a localised lesion or the woman is over 35–40 years with focal non-cyclical pain.
2. **Reassurance** that there is no cancer is the single most effective treatment; most women need nothing more.
3. Advise a **well-fitted, supportive bra**, including a soft bra at night and a sports bra for exercise.
4. Review drugs: hormone replacement therapy, combined oral contraceptives and some antidepressants can cause pain.
5. **Topical NSAID** (for example diclofenac gel applied to the painful area) is a simple first-line drug with good evidence and few side effects. Simple analgesics (paracetamol, oral NSAIDs) can be used for short periods.
6. Reducing caffeine and dietary fat is often suggested; the evidence is weak, but it is harmless.
7. **Evening primrose oil (gamolenic acid)** was widely used, but controlled trials have not shown benefit over placebo, and it is no longer recommended in UK practice.
8. For severe, persistent cyclical mastalgia that affects quality of life after at least 3–6 months of simple measures, specialist drugs may be considered, with full discussion of side effects:

- **Tamoxifen** 10 mg orally once daily for 3–6 months (off-label use); side effects include hot flushes and a small risk of venous thromboembolism; effective contraception is required.
- **Danazol** 100–200 mg orally daily, reduced after symptom control or given in the luteal phase only; androgenic side effects (weight gain, acne, hirsutism, voice change, which may be irreversible) limit use. Danazol can virilise a female fetus, so reliable non-hormonal contraception is essential.
- **Bromocriptine** has largely been abandoned because of side effects.

Surgery has no role in mastalgia without a lesion. Non-cyclical pain localised to one trigger point may respond to local anaesthetic and steroid injection, and chest wall pain responds to NSAIDs and local injection.`,
        },
      ],
    },
    {
      title: `Nipple Discharge and Intraductal Papilloma`,
      content: `Nipple discharge is the third commonest breast symptom after lump and pain. Most discharge is benign; the main concern is a single-duct, spontaneous discharge, which may come from a papilloma or, less often, a carcinoma (usually ductal carcinoma in situ).`,
      subsections: [
        {
          title: `Physiological and pathological discharge`,
          content: `| Feature | Physiological | Pathological (needs investigation) |
|---|---|---|
| Onset | Only on squeezing | Spontaneous, staining the clothes |
| Ducts | Multiple ducts | Single duct |
| Side | Often bilateral | Unilateral |
| Colour | Clear, white, yellow, green | Blood-stained or clear watery (serous) |
| Associated lump | No | Sometimes |
| Age | Any | Concern rises with age, especially over 50 years |

**Causes by type of discharge:**

| Discharge | Usual causes |
|---|---|
| Milky, bilateral (galactorrhoea) | Pregnancy and lactation (persisting up to two years), hyperprolactinaemia (prolactinoma, drugs such as metoclopramide, antipsychotics, methyldopa), hypothyroidism, chronic renal failure, chest wall stimulation |
| Green, brown or multicoloured, thick, multiple ducts | Duct ectasia, fibrocystic change |
| Purulent | Periductal mastitis, subareolar abscess |
| Blood-stained or serous, single duct | Intraductal papilloma (commonest), duct ectasia, ductal carcinoma in situ or invasive carcinoma |
| Bloody discharge in pregnancy | Epithelial proliferation of pregnancy, usually benign and self-limiting |

**Galactorrhoea** is not a breast problem. Check a pregnancy test, serum prolactin, thyroid function and renal function, and review the drug history; refer to endocrinology if prolactin is raised without a drug cause, for pituitary MRI.`,
        },
        {
          title: `Investigation of pathological discharge`,
          content: `1. Examine the breast, identify the duct (note its position on the nipple), and find the trigger point on the areola.
2. Test the discharge for blood (dipstick or haemoccult card) if it is not obviously bloody.
3. Imaging: ultrasound of the retroareolar region in all ages, and mammography from about 35–40 years. Ultrasound often shows a dilated duct containing a small solid lesion.
4. Image-guided core or vacuum biopsy of any lesion seen.
5. Discharge cytology has low sensitivity; a negative result does not exclude malignancy, so it should not guide management.
6. Ductography (contrast injection into the duct) and ductoscopy (fibre-optic endoscopy of the duct) can localise a lesion where available, but neither is essential.

A woman with single-duct, spontaneous, blood-stained or serous discharge usually needs **surgical duct excision** for diagnosis even if imaging is normal, particularly if she is over 50 years or the discharge is troublesome. Multiple-duct, non-bloody, expressed discharge with normal imaging needs only reassurance; advise the woman to stop squeezing the nipple.`,
        },
        {
          title: `Intraductal papilloma`,
          content: `An **intraductal papilloma** is a benign tumour of the duct epithelium on a fibrovascular core. It is the commonest cause of single-duct bloody discharge.

- **Central (solitary) papilloma:** arises in a large subareolar duct in women aged about 35–55 years; presents with discharge, sometimes a small retroareolar lump; slight increase in cancer risk unless atypia is present.
- **Peripheral (multiple) papillomas:** arise in the TDLUs, often present as a lump or on imaging, are more often associated with atypia and carry a higher risk.
- **Juvenile papillomatosis:** a rare lesion of young women with multiple cysts and papillary hyperplasia ("Swiss cheese disease"), associated with a family history of breast cancer.

Papillomas are classed as B3 lesions on core biopsy because a core cannot exclude atypia or carcinoma elsewhere in the lesion. A papilloma without atypia is usually removed by vacuum-assisted excision or surgery; one with atypia is surgically excised.`,
        },
        {
          title: `Microdochectomy and total duct excision`,
          content: `**Microdochectomy (single duct excision)** is chosen for a single discharging duct, especially in a younger woman who may wish to breast-feed.

1. Avoid expressing discharge before theatre so that the duct can be identified.
2. Cannulate the discharging duct with a fine lacrimal probe; some surgeons inject methylene blue.
3. Make a circumareolar incision at the areolar margin (or a radial incision across the nipple), raise the areolar skin, and dissect out the probed duct for about 3–5 cm into the breast.
4. Send the duct for histology, achieve haemostasis and close.

**Total duct excision (Hadfield's operation)** removes all the major subareolar ducts through a circumareolar incision. It is chosen for multiple-duct discharge, when the discharging duct cannot be identified, in women who have completed their families, and for duct ectasia or periductal mastitis with recurrent sepsis. The woman must be warned that she will not be able to breast-feed from that side, that nipple sensation may be reduced, and that nipple necrosis, nipple inversion and recurrence can occur.`,
        },
        {
          title: `Skin conditions of the nipple and areola`,
          content: `A scaly, crusted or weeping nipple is a common referral, and the key distinction is between benign eczema and **Paget's disease of the nipple**, which signals an underlying DCIS or invasive carcinoma in almost every case.

| Feature | Eczema of the nipple and areola | Paget's disease of the nipple |
|---|---|---|
| Site of onset | Areola first, nipple often spared | Nipple first, spreading to the areola |
| Sides | Often bilateral | Almost always unilateral |
| Symptoms | Itching prominent; history of atopy or contact irritant | Little itching; may bleed or ulcerate |
| Course | Fluctuates, responds to topical steroid | Progressive; nipple may be destroyed |
| Underlying mass | Absent | Present in some women; imaging may show calcification |

**Practical rule:** a nipple rash that is unilateral, starts on the nipple, or has not settled after about two weeks of a topical steroid needs mammography, ultrasound and a punch or wedge biopsy of the nipple skin. Never keep prescribing steroid creams for a persistent unilateral nipple lesion.

Other benign nipple conditions include cracked and fissured nipples in lactation (from poor attachment, and a portal for infection), candidal infection of the nipple in breast-feeding mothers (burning pain after feeds, treated in mother and baby together), nipple adenoma (florid papillomatosis of the nipple ducts, presenting as an eroded nipple or discharge, and excised to exclude Paget's disease), and Montgomery's tubercle cysts in adolescents.`,
        },
      ],
    },
    {
      title: `Duct Ectasia and Periductal Mastitis`,
      content: `These two conditions were once regarded as stages of one disease. They are now viewed as related but distinct: **duct ectasia** is an involutional dilatation of the subareolar ducts in older women, whereas **periductal mastitis** is an inflammatory and often infective condition of the subareolar ducts in younger women, strongly linked to smoking.

| Feature | Duct ectasia | Periductal mastitis |
|---|---|---|
| Typical age | Perimenopausal and older | Younger, often 20–40 years |
| Smoking | Weak or no association | Strong association; most patients smoke |
| Pathology | Dilated ducts filled with secretions, periductal fibrosis | Squamous metaplasia of the duct, keratin plugging, periductal inflammation |
| Presentation | Thick green, brown or cheesy discharge from several ducts, slit-like nipple retraction, retroareolar lump, rod-like calcification | Periareolar pain and inflammation, periareolar abscess, mammary duct fistula, recurrent sepsis |
| Organisms | Usually sterile | Mixed aerobes and anaerobes |
| Treatment | Reassurance; total duct excision if troublesome | Antibiotics, drainage of abscess, stop smoking, total duct excision for recurrence |`,
      subsections: [
        {
          title: `Nipple retraction`,
          content: `Nipple retraction should always be assessed carefully.

- **Congenital inversion** has been present since puberty, is often bilateral, and the nipple can usually be everted manually.
- **Slit-like (transverse) retraction** in a perimenopausal woman, developing slowly, is typical of duct ectasia.
- **Recent, circumferential retraction with the nipple pulled in or deviated**, especially with an underlying mass, is typical of carcinoma.

Any acquired retraction is investigated with mammography and ultrasound. Cosmetic correction is possible but division of the ducts prevents later breast-feeding.`,
        },
        {
          title: `Periareolar abscess and duct fistula`,
          content: `Periductal mastitis presents with periareolar pain, erythema and a tender retroareolar mass, which may progress to a **non-lactational periareolar abscess**.

**Treatment of the acute episode:**

- Antibiotics covering staphylococci and anaerobes, for example oral co-amoxiclav 625 mg 8-hourly, or, in penicillin allergy, clarithromycin 500 mg 12-hourly with metronidazole 400 mg 8-hourly, for about 7–14 days. Local antibiotic policies vary.
- An abscess is treated by repeated ultrasound-guided needle aspiration or by a small incision and drainage placed at the areolar margin.
- Advise stopping smoking; it is the most important measure to reduce recurrence.

A **mammary duct fistula** (Zuska's disease) is a track between a diseased subareolar duct and the periareolar skin, often following spontaneous discharge or surgical drainage of an abscess. It presents as a chronically discharging opening at the areolar margin with recurrent abscesses. Treatment is excision of the fistula track together with the diseased duct (or total duct excision), with the wound laid open or closed primarily under antibiotic cover. Recurrence is common in smokers.

**Always remember:** a non-lactational inflammatory mass that does not resolve with antibiotics must be biopsied to exclude **inflammatory carcinoma** or a carcinoma with secondary infection.`,
        },
      ],
    },
    {
      title: `Breast Infections: Mastitis and Breast Abscess`,
      content: `Breast infections are classified as **lactational** (puerperal) and **non-lactational**. The non-lactational group includes periductal mastitis (described above), peripheral non-lactational abscesses, skin-associated infections, granulomatous lobular mastitis and tuberculous mastitis.`,
      subsections: [
        {
          title: `Lactational mastitis`,
          content: `**Mastitis** is inflammation of the breast, which may or may not be infected. It usually occurs in the first 6–12 weeks after delivery and begins with **milk stasis**: poor attachment, infrequent or missed feeds, a blocked duct, a cracked nipple, or sudden weaning.

**Clinical features:** a tender, hot, red, swollen, wedge-shaped area of the breast, with fever, malaise and sometimes flu-like symptoms. The commonest infecting organism is **Staphylococcus aureus**, including MRSA in some settings; streptococci and coagulase-negative staphylococci are less common.

**Management:**

1. **Continue breast-feeding** from both breasts, starting on the affected side, or express milk if feeding is too painful. Effective milk removal is central to treatment, and the milk is safe for a healthy term baby.
2. Correct attachment and positioning; involve a midwife or lactation adviser. Current guidance from the Academy of Breastfeeding Medicine discourages aggressive massage and excessive pumping, which increase tissue injury.
3. Analgesia with paracetamol or ibuprofen (both compatible with breast-feeding), cold compresses, and rest with adequate fluids.
4. Antibiotics if symptoms do not improve within 12–24 hours of effective milk removal, if there is a cracked nipple with infection, or if the woman is systemically unwell: **flucloxacillin 500 mg orally 6-hourly for 10–14 days**; in penicillin allergy, erythromycin 250–500 mg 6-hourly or clarithromycin 500 mg 12-hourly. Severe cases with sepsis need intravenous therapy. Doses and durations vary slightly between guidelines.
5. Send milk for culture if the infection is severe, recurrent, hospital-acquired, or fails to respond.
6. Review within 48 hours. Failure to improve suggests an abscess; arrange ultrasound.

Stopping breast-feeding abruptly makes stasis worse and increases the risk of abscess. Where lactation must be suppressed for another reason, cabergoline is used rather than binding the breasts.`,
        },
        {
          title: `Lactational breast abscess`,
          content: `A small minority of cases of lactational mastitis progress to an abscess, usually because of delayed or inadequate treatment. The abscess lies in the breast parenchyma, often **peripherally**, and presents as a tender, fluctuant or indurated mass with persistent fever despite antibiotics. Fluctuation is a late sign, because pus is deep in fibrous breast tissue; **ultrasound** confirms the collection.

**Management:**

1. **Ultrasound-guided needle aspiration** with an 18–19 G needle under local anaesthetic, with irrigation of the cavity with saline, combined with antibiotics. Aspiration is repeated every 2–3 days until no pus is obtained; most abscesses resolve with one to three aspirations.
2. **Mini-incision and drainage** is preferred when the overlying skin is thin, red and shiny or necrotic, when the abscess is large or multiloculated, or when repeated aspiration fails. A small stab incision over the point of maximum fluctuance allows pus to drain and may be combined with a small drain.
3. **Formal incision and drainage** under general anaesthesia is reserved for large, neglected, multiloculated abscesses that cannot be managed otherwise. Place a cosmetically acceptable incision over the abscess along Langer's lines, avoid the areola where possible, break down loculi gently with a finger, irrigate, and pack lightly or leave a drain. Send pus for culture and the wall for histology if there is any doubt.
4. Continue breast-feeding on the unaffected side, and on the affected side if the incision is away from the nipple; otherwise express. A **milk fistula** may follow drainage but almost always closes after weaning.

**In neglected abscesses** (common where patients present late after traditional treatment) there may be extensive skin necrosis or a large cavity; débride dead tissue and dress the wound, which usually heals well by secondary intention.`,
        },
        {
          title: `Non-lactational infections`,
          content: `| Type | Typical patient | Key features | Management |
|---|---|---|---|
| Periareolar (periductal mastitis) | Young smoker | Periareolar abscess, fistula, mixed anaerobes | Co-amoxiclav, aspiration or drainage, stop smoking, duct excision for recurrence |
| Peripheral non-lactational abscess | Diabetes, steroids, rheumatoid disease, trauma, older women | Abscess away from the areola, often Staphylococcus aureus | Aspiration or drainage, antibiotics, check glucose; biopsy the wall |
| Skin-associated infection | Any | Infected sebaceous cyst, hidradenitis in the inframammary fold, cellulitis after surgery or radiotherapy | Treat the skin condition |
| Neonatal mastitis | First weeks of life | Unilateral red swollen breast bud, usually Staphylococcus aureus | Intravenous antibiotics; aspiration if abscess; avoid incision into the breast bud |

A peripheral non-lactational abscess in an older woman, or any abscess that recurs at the same site, raises the possibility of an underlying **carcinoma**. Biopsy the abscess wall at drainage, or perform a core biopsy once the infection settles.`,
        },
        {
          title: `Granulomatous lobular mastitis`,
          content: `**Idiopathic granulomatous lobular mastitis** is a chronic, non-caseating granulomatous inflammation centred on the lobules. It typically affects parous women of reproductive age, often within about five years of a pregnancy, and is reported more frequently in women from the Middle East, South Asia and Africa. An association with **Corynebacterium** species (especially C. kroppenstedtii) is recognised, giving the variant called cystic neutrophilic granulomatous mastitis.

**Presentation:** a firm, tender, often large peripheral mass with overlying redness, multiple small abscesses, sinuses and skin ulceration, sometimes with erythema nodosum or arthralgia. It closely mimics carcinoma and tuberculosis.

**Diagnosis:** core biopsy showing lobulocentric non-caseating granulomas, with stains and culture (including mycobacterial culture and molecular testing) to exclude tuberculosis and fungal infection.

**Management** is evolving and guidelines differ. Many cases resolve spontaneously over months. Options include observation with drainage of abscesses, oral corticosteroids (commonly prednisolone around 0.5–1 mg/kg daily tapered over weeks to months), methotrexate as a steroid-sparing agent, and antibiotics with lipophilic activity (such as doxycycline or clarithromycin) where corynebacteria are found. Wide excision is avoided in the active phase because of poor wound healing, sinus formation and recurrence.`,
        },
        {
          title: `Tuberculous mastitis`,
          content: `Tuberculosis of the breast is uncommon even in endemic regions but must be remembered in Nigeria, particularly in women with HIV infection. It may be primary or secondary to spread from axillary nodes, ribs or the lung.

**Presentation:** a painless or mildly painful lump, often in the upper outer quadrant, which may be fixed to the skin, followed by abscesses and chronic discharging sinuses; ipsilateral axillary nodes may be enlarged and matted. It can closely mimic carcinoma.

**Diagnosis:** core biopsy or excision showing caseating granulomas; acid-fast bacilli on Ziehl–Neelsen stain (often scanty); mycobacterial culture and nucleic acid amplification tests such as GeneXpert MTB/RIF on pus or tissue; chest radiograph and HIV test.

**Treatment** is standard antituberculous chemotherapy according to national guidelines (an intensive phase of rifampicin, isoniazid, pyrazinamide and ethambutol for two months followed by a continuation phase of rifampicin and isoniazid for four months), with surgery reserved for aspiration of abscesses and excision of residual sinuses or masses.`,
        },
      ],
    },
    {
      title: `Fat Necrosis, Trauma and Other Mimics of Cancer`,
      content: `Several benign conditions produce a hard, irregular or tethered lump, skin change, or a suspicious image. They are important because they look like carcinoma and must be proven benign by triple assessment.`,
      subsections: [
        {
          title: `Fat necrosis`,
          content: `**Fat necrosis** follows damage to breast fat: blunt trauma (seat-belt injury, a blow), surgery (lumpectomy, reduction, reconstruction, biopsy), radiotherapy, anticoagulation, or injections. A history of trauma is obtained in only about half of cases, and many women do not recall it. It is commoner in large, fatty breasts.

**Features:** a firm or hard, irregular, sometimes tender lump, often superficial, which may be associated with bruising, skin tethering, dimpling or nipple retraction. It can be clinically indistinguishable from carcinoma.

**Imaging:** an oil cyst (a lucent lesion with a thin capsule and rim calcification) is diagnostic on mammography; other forms produce spiculated masses or calcifications that mimic carcinoma.

**Management:** core biopsy confirms the diagnosis when imaging is not typical. Once confirmed, no treatment is needed; the lump usually shrinks over months. Excision is reserved for diagnostic doubt or persistent symptoms. After cancer surgery, never assume that a new lump in the scar is fat necrosis without biopsy.`,
        },
        {
          title: `Other benign mimics`,
          content: `- **Mondor's disease:** thrombophlebitis of a superficial vein of the breast or chest wall (often the thoracoepigastric vein), producing a tender, cord-like subcutaneous band with a groove when the arm is raised. It may follow trauma or surgery and is self-limiting over weeks; treat with NSAIDs. Imaging is performed because it is occasionally associated with an underlying carcinoma.
- **Galactocele:** a milk-filled cyst in a lactating or recently lactating woman. Ultrasound and aspiration of milky fluid are diagnostic.
- **Diabetic mastopathy (sclerosing lymphocytic lobulitis):** hard, painless, irregular lumps, often bilateral, in women with long-standing type 1 diabetes. Imaging is suspicious and core biopsy is needed; excision is not required once confirmed.
- **Haematoma:** after trauma or biopsy, particularly on anticoagulants; resolves, but may leave fat necrosis.
- **Silicone and foreign-body granulomas:** after implants or illicit injections of silicone or oil for breast enlargement.
- **Sclerosing adenosis and radial scar:** may produce a stellate lesion on mammography identical to a small carcinoma (discussed below).
- **Breast lymph nodes and accessory breast tissue in the axilla:** may present as an "axillary lump" that enlarges in pregnancy.`,
        },
      ],
    },
    {
      title: `Proliferative and Atypical Lesions`,
      content: `This group of lesions is mostly found on imaging or in biopsies rather than as a clinical lump. They matter because some carry an increased risk of later cancer, and because a needle biopsy may under-sample an adjacent carcinoma. On core biopsy most are reported as **B3 (uncertain malignant potential)**.`,
      subsections: [
        {
          title: `The lesions`,
          content: `- **Usual ductal hyperplasia:** proliferation of mixed epithelial cells within the ducts. Moderate or florid forms carry a slight risk increase.
- **Sclerosing adenosis:** lobular proliferation with fibrosis, which may form a lump or calcifications and mimic carcinoma.
- **Radial scar (complex sclerosing lesion when larger than about 1 cm):** a central fibroelastic core with radiating ducts, producing a stellate lesion on mammography; may harbour atypia or carcinoma.
- **Columnar cell lesions and flat epithelial atypia:** often present as calcifications; flat epithelial atypia may coexist with low-grade neoplasia.
- **Atypical ductal hyperplasia (ADH):** a proliferation with some but not all features of low-grade DCIS, or full features over a very small extent (under about 2 mm).
- **Lobular neoplasia:** atypical lobular hyperplasia (ALH) and classic lobular carcinoma in situ (LCIS). Classic LCIS is a risk marker for cancer in either breast; **pleomorphic and florid LCIS** behave more like DCIS and are excised with clear margins.
- **Papillary lesions:** discussed above.`,
        },
        {
          title: `Management of B3 lesions`,
          content: `1. Discuss every B3 result at the multidisciplinary meeting with the imaging and clinical findings.
2. Most B3 lesions without atypia (papilloma, radial scar, fibroepithelial lesion without cellular stroma) are now removed by **vacuum-assisted excision** where available, avoiding open surgery; open diagnostic excision is the alternative.
3. B3 lesions **with atypia** (ADH, flat epithelial atypia with ADH) are usually treated by surgical excision because of the risk of upgrade to DCIS or invasive carcinoma at excision.
4. A fibroepithelial lesion with cellular stroma, where phyllodes tumour cannot be excluded, is excised.
5. After the final histology, women with atypical hyperplasia or LCIS are offered **surveillance** (annual mammography for a period, according to local guidance) and a discussion of **chemoprevention** with tamoxifen or, after the menopause, an aromatase inhibitor, which reduces the risk of later cancer substantially in high-risk women. In UK practice (NICE CG164) the usual regimens are tamoxifen 20 mg orally once daily for five years, or anastrozole 1 mg orally once daily for five years after the menopause; eligibility thresholds and drug choice differ between national guidelines, and the decision is shared with a breast specialist.
6. Lifestyle advice includes maintaining a healthy weight, limiting alcohol and staying physically active.

Benign lesions without atypia (for example simple fibroadenoma, cyst, fibrocystic change) need no surveillance and the woman returns to routine care.`,
        },
      ],
    },
    {
      title: `Disorders of Development and Gynaecomastia`,
      content: `Developmental disorders range from minor accessory nipples to severe asymmetry. They are benign but can cause considerable distress, especially in adolescents.`,
      subsections: [
        {
          title: `Developmental anomalies`,
          content: `| Anomaly | Description | Management |
|---|---|---|
| Polythelia | Accessory nipple on the milk line, often mistaken for a mole | Reassure; excise if unsightly |
| Polymastia (accessory breast tissue) | Glandular tissue, usually in the axilla, enlarging and tender in pregnancy and lactation | Reassure; excision or liposuction for symptoms; disease of the main breast can occur here too |
| Amastia and athelia | Absence of breast or nipple; may be iatrogenic after excision of the breast bud or chest radiotherapy | Reconstruction after growth |
| Poland syndrome | Absence of the sternal head of pectoralis major with breast hypoplasia, sometimes with hand anomalies | Reconstruction after puberty |
| Tuberous breast | Constricted base with herniation of tissue into a large areola | Corrective surgery |
| Asymmetry | Common and usually minor; often settles at the end of development | Reassure; surgery after growth is complete if marked |
| Juvenile (virginal) hypertrophy | Massive, rapid enlargement of one or both breasts at puberty | Reduction mammaplasty; recurrence possible; hormonal treatment in selected cases |
| Congenital nipple inversion | Present from puberty, usually bilateral | Reassure; correction if requested |`,
        },
        {
          title: `Gynaecomastia`,
          content: `**Gynaecomastia** is benign enlargement of the glandular tissue of the male breast, resulting from an imbalance between oestrogen action and androgen action. It must be distinguished from **pseudogynaecomastia** (fat deposition in obesity) and from **male breast cancer** (eccentric, hard, fixed, older man, nipple involvement).

**Causes:**

- Physiological: neonatal, pubertal (common, often asymmetric and tender, resolves in most boys within about 1–2 years), and old age.
- Drugs: spironolactone, cimetidine, digoxin, finasteride and other antiandrogens, ketoconazole, some antiretroviral drugs (efavirenz), anabolic steroids, cannabis, alcohol.
- Liver cirrhosis, chronic kidney disease, hyperthyroidism, malnutrition with refeeding.
- Hypogonadism (including Klinefelter syndrome, which also raises male breast cancer risk).
- Tumours: testicular (Leydig cell and germ cell tumours producing hCG), adrenal, and hCG-secreting lung tumours.

**Assessment:** history including drugs; examination of the breasts (a firm disc of tissue concentric with the nipple), testes and signs of liver disease; ultrasound if there is a lump or diagnostic doubt; blood tests for persistent non-physiological gynaecomastia (liver, renal and thyroid function, testosterone, LH, FSH, oestradiol, prolactin, hCG and alpha-fetoprotein), with testicular ultrasound if hCG is raised or a testicular mass is felt.

**Simon classification:**

| Grade | Description |
|---|---|
| I | Small enlargement, no skin excess |
| IIa | Moderate enlargement, no skin excess |
| IIb | Moderate enlargement with skin excess |
| III | Marked enlargement with skin excess, resembling a female breast |

**Management:** treat the cause or stop the drug; reassure pubertal boys and review. Tamoxifen (commonly 10–20 mg orally daily for about three months, off-label) can help painful gynaecomastia of recent onset, before fibrosis develops. Surgery (liposuction, subcutaneous mastectomy through a periareolar incision, or both, with skin reduction for larger grades) is offered for persistent or distressing gynaecomastia once the cause is controlled and, in adolescents, after puberty is complete.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `The principles of triple assessment apply to everyone, but the likely diagnoses, the safest tests and the threshold for intervention differ across age groups and settings.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `- Most breast lumps in girls are the breast bud, fibroadenoma (including juvenile fibroadenoma), cysts or abscess. Carcinoma is exceptionally rare, although metastatic tumours and phyllodes tumour occur.
- Ultrasound is the only imaging needed; mammography and core biopsy are rarely required.
- **Never biopsy or excise a breast bud.** Premature thelarche in a young girl is usually benign but may need endocrine assessment if accompanied by other signs of puberty.
- For large or rapidly growing fibroadenomas, excise through a cosmetically placed incision, conserving breast tissue.`,
        },
        {
          title: `Pregnancy and lactation`,
          content: `- The breast becomes larger, firmer and more nodular, so a new lump is harder to assess, and pregnancy-associated breast cancer is easily missed. A lump in pregnancy that persists for more than about two weeks must undergo triple assessment.
- **Ultrasound** is the first test; **mammography** with abdominal shielding is safe when needed; **core biopsy** is safe and preferred over FNAC, although there is a small risk of a milk fistula.
- Common benign lumps: fibroadenoma enlarging under hormonal stimulation, lactating adenoma, galactocele, abscess.
- Bloody discharge in pregnancy is usually benign but is investigated if it persists or is single-duct.
- Breast-feeding is encouraged throughout treatment of mastitis and abscess.`,
        },
        {
          title: `Older women and men`,
          content: `- A new lump in a postmenopausal woman is carcinoma until proven otherwise. Cysts and fibroadenomas are unusual after the menopause except with hormone replacement therapy.
- Duct ectasia, papilloma, fat necrosis and involutional change dominate the benign diagnoses.
- In men, gynaecomastia is the commonest problem, but an eccentric, hard lump or a bloody discharge needs full triple assessment for male breast cancer.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many hospitals in Nigeria and West Africa have ultrasound and FNAC but limited mammography, core biopsy, vacuum devices or MRI, and many patients pay out of pocket. Safe practice adapts to this:

- **Clinical skill matters more.** A careful history and examination, with documented size and site, remain the foundation and are repeated at follow-up.
- **Ultrasound with FNAC** is the realistic triple assessment in many centres. Its weakness is that FNAC cannot exclude phyllodes tumour or in situ disease; where core biopsy is unavailable, **excision biopsy** of a solid lesion with uncertain features is a reasonable diagnostic step, and every excised specimen must be sent for histology.
- **Follow-up is often lost.** Where reliable observation of a fibroadenoma cannot be guaranteed, or where the woman is anxious, excision after counselling is acceptable, but do not excise nodular breast tissue without a discrete lump.
- **Late presentation** is common: giant fibroadenomas, neglected abscesses with skin necrosis, and cancers that have been treated as "boils". Biopsy any inflammatory mass that does not settle as expected, particularly a non-lactational one.
- **Traditional practices** such as incisions, herbal poultices and hot fomentation can cause skin burns, secondary infection and delay; ask about them sensitively and without judgement.
- **Fear of cancer and of mastectomy** delays presentation. Clear explanation that most breast problems are benign, and that early assessment allows simpler treatment, improves uptake.
- **Antibiotic stewardship:** use flucloxacillin for lactational mastitis rather than broad-spectrum agents, culture pus where possible, and remember MRSA and tuberculosis when infections do not respond.
- **Community education** through antenatal clinics on breast-feeding technique prevents milk stasis and many lactational abscesses.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most women attending a breast clinic have benign disease, but every breast symptom is assessed to exclude cancer.`,
    `The ANDI framework explains most benign disorders as aberrations of normal lobular development, cyclical change and involution, and links each to a typical age.`,
    `Triple assessment combines clinical examination, imaging (ultrasound under about 35–40 years, mammography with ultrasound above) and tissue sampling, and all three must be concordant.`,
    `Fibroadenoma is the commonest breast lump in young women, including Nigerian women; a small, typical, biopsy-confirmed lesion can be observed, while large, growing or atypical lesions are excised.`,
    `Phyllodes tumour is suggested by a large, rapidly growing fibroadenoma-like lump in an older woman, and needs excision with a clear margin.`,
    `A cyst is cured by aspiration if the fluid is not bloody and no residual mass remains; bloody fluid or a residual lump needs further assessment.`,
    `Mastalgia is managed by reassurance, a well-fitted bra and topical NSAIDs; evening primrose oil is not effective, and surgery has no role without a lesion.`,
    `Spontaneous, single-duct, blood-stained or serous nipple discharge needs investigation; intraductal papilloma is the commonest cause, and duct excision is often required for diagnosis.`,
    `Lactational mastitis is treated by continued breast-feeding, analgesia and flucloxacillin; abscesses are treated by repeated ultrasound-guided aspiration or mini-incision before formal drainage.`,
    `Periductal mastitis is a disease of young smokers that causes periareolar abscesses and mammary duct fistulae; stopping smoking is essential.`,
    `Any non-lactational inflammatory breast mass that fails to settle must be biopsied to exclude inflammatory carcinoma, tuberculosis and granulomatous mastitis.`,
    `Atypical hyperplasia and LCIS increase the risk of cancer in both breasts and warrant surveillance and discussion of chemoprevention; most other benign lesions carry no extra risk.`,
  ],

  examTips: [
    `When asked to discuss a breast lump, start with triple assessment and state that the three components must be concordant; examiners expect this framework.`,
    `Use ANDI to structure any essay on benign breast disease, and draw the table of phase, normal process, aberration and disease.`,
    `In a clinical case, always describe a lump fully (site, size, shape, surface, edge, consistency, mobility, fixity, axilla) before giving a diagnosis.`,
    `Know the differences between fibroadenoma and phyllodes tumour in a table, including the need for a margin with phyllodes and the absence of nodal spread.`,
    `State the three criteria for a benign cyst aspiration and what to do when each is not met.`,
    `For nipple discharge, classify into physiological, galactorrhoea and pathological single-duct discharge, and name microdochectomy versus total duct excision with their indications.`,
    `In the viva on lactational mastitis, say "continue breast-feeding" before naming the antibiotic; then give flucloxacillin with dose, route and duration.`,
    `Remember the relative risks: non-proliferative about 1, proliferative without atypia about 1.5–2, atypical hyperplasia about 4–5.`,
  ],

  clinicalPearls: [
    `A cyst may feel as hard as a carcinoma because it is tense; ultrasound and aspiration, not palpation, make the diagnosis.`,
    `A "fibroadenoma" that is growing fast in a woman over 35 years is a phyllodes tumour or a carcinoma until histology says otherwise.`,
    `Breast cancer in Nigerian women often presents a decade earlier than in Western women, so youth alone never excuses skipping tissue diagnosis of a solid lump.`,
    `Ask the woman to express her own nipple discharge, and do not squeeze it out before a microdochectomy, or the duct cannot be found in theatre.`,
    `Lactational abscesses are peripheral and non-lactational periductal abscesses are periareolar; the site gives the diagnosis and the likely organisms.`,
    `Fluctuation is a late sign of a breast abscess; persistent fever and a tender indurated mass after 48 hours of antibiotics call for ultrasound.`,
    `Slit-like nipple retraction suggests duct ectasia, whereas recent circumferential retraction with a mass suggests carcinoma.`,
    `The breast bud of a prepubertal girl is not a tumour; excising it causes permanent amastia.`,
    `Fat necrosis can tether the skin and look exactly like cancer; the history of trauma is absent in many women, so biopsy rather than assume.`,
  ],

  commonMistakes: [
    `Reassuring a woman with a solid lump on examination alone, without imaging and tissue diagnosis, because she is young.`,
    `Advising a mother with mastitis to stop breast-feeding, which worsens milk stasis and increases the risk of abscess.`,
    `Making a large incision over a breast abscess as the first step, instead of ultrasound-guided aspiration or a mini-incision, leaving a deformed breast and milk fistula.`,
    `Treating a non-lactational "abscess" or mastitis repeatedly with antibiotics without biopsy, missing inflammatory carcinoma or tuberculosis.`,
    `Sending cyst fluid of every colour for cytology while failing to re-examine for a residual mass, which is the finding that actually matters.`,
    `Excising nodular breast tissue repeatedly in women with fibrocystic change, producing scars without benefit.`,
    `Enucleating a lump reported as a cellular fibroepithelial lesion without a margin, leading to local recurrence of a phyllodes tumour.`,
    `Relying on negative nipple discharge cytology to exclude malignancy in a woman with single-duct bloody discharge.`,
    `Prescribing evening primrose oil or danazol as first-line treatment for mastalgia instead of reassurance, a supportive bra and topical NSAID.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the breast.`,
    `Hughes LE, Mansel RE, Webster DJT. Hughes, Mansel and Webster's Benign Disorders and Diseases of the Breast. 3rd ed. Edinburgh: Saunders Elsevier; 2009.`,
    `Hughes LE, Mansel RE, Webster DJ. Aberrations of normal development and involution (ANDI): a new perspective on pathogenesis and nomenclature of benign breast disorders. Lancet. 1987;2(8571):1316–1319.`,
    `Dupont WD, Page DL. Risk factors for breast cancer in women with proliferative breast disease. N Engl J Med. 1985;312(3):146–151.`,
    `Hartmann LC, Sellers TA, Frost MH, et al. Benign breast disease and the risk of breast cancer. N Engl J Med. 2005;353(3):229–237.`,
    `Dixon JM, ed. ABC of Breast Diseases. 4th ed. Chichester: Wiley-Blackwell (BMJ Books); 2012.`,
    `American College of Radiology. ACR BI-RADS Atlas: Breast Imaging Reporting and Data System. 5th ed. Reston, VA: American College of Radiology; 2013.`,
    `WHO Classification of Tumours Editorial Board. Breast Tumours. WHO Classification of Tumours, 5th ed, vol 2. Lyon: International Agency for Research on Cancer; 2019.`,
    `World Health Organization. Mastitis: causes and management. Geneva: WHO; 2000 (WHO/FCH/CAH/00.13).`,
    `Mitchell KB, Johnson HM, Rodriguez JM, et al. Academy of Breastfeeding Medicine Clinical Protocol #36: The Mastitis Spectrum, Revised 2022. Breastfeed Med. 2022;17(5):360–376.`,
    `National Institute for Health and Care Excellence. Familial breast cancer: classification, care and managing breast cancer and related risks in people with a family history of breast cancer (CG164). London: NICE; 2013, updated.`,
    `Pinder SE, Shaaban A, Deb R, et al. NHS Breast Screening multidisciplinary working group guidelines for the diagnosis and management of breast lesions of uncertain malignant potential on core biopsy (B3 lesions). Clin Radiol. 2018;73(8):682–692.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 22-year-old student has a painless, 2 cm, smooth, rubbery, highly mobile lump in the upper outer quadrant of her left breast, noticed three months ago. Ultrasound shows an oval, well-circumscribed, homogeneous hypoechoic lesion wider than tall. Core biopsy is benign (B2) and confirms fibroadenoma. What is the most appropriate management?`,
      options: [
        `Wide local excision with a 1 cm margin`,
        `Reassurance and observation, returning if it enlarges`,
        `Mammography to exclude microcalcification`,
        `Tamoxifen for three months to shrink the lesion`,
        `Repeat core biopsy in six weeks`,
      ],
      correctAnswer: 1,
      explanation: `A small fibroadenoma with concordant benign clinical, ultrasound and core biopsy findings can safely be observed; many shrink or stop growing, and excision is offered only for size over about 3–4 cm, growth, atypia or patient preference. A wide margin is needed for phyllodes tumour, not fibroadenoma. Mammography adds little in a dense 22-year-old breast. Tamoxifen has no role. Repeat biopsy is unnecessary when the triple assessment is concordant.`,
    },
    {
      id: 'q2',
      question: `A 42-year-old woman has a 6 cm lump in the right breast that she says has doubled in size over four months. It is smooth, lobulated and mobile, with stretched shiny skin and dilated veins over it. Core biopsy shows a fibroepithelial lesion with cellular stroma. What is the most appropriate next step?`,
      options: [
        `Enucleation through a circumareolar incision`,
        `Observation with ultrasound in three months`,
        `Modified radical mastectomy with axillary clearance`,
        `Excision with a clear margin of normal breast tissue`,
        `Neoadjuvant chemotherapy followed by surgery`,
      ],
      correctAnswer: 3,
      explanation: `A large, rapidly growing fibroepithelial lesion with cellular stroma in a woman over 35 years is a phyllodes tumour until proven otherwise, and the treatment is excision with a clear margin. Enucleation, adequate for a fibroadenoma, leads to local recurrence. Observation is unsafe given rapid growth. Axillary clearance is not indicated because nodal spread is rare. Chemotherapy has no established neoadjuvant role.`,
    },
    {
      id: 'q3',
      question: `A 44-year-old woman notices a tender lump in her left breast that appeared over a week. Ultrasound shows a 3 cm anechoic, thin-walled lesion with posterior acoustic enhancement. Aspiration yields 12 mL of dark green fluid and the lump disappears completely; repeat examination and ultrasound show no residual mass. What should be done next?`,
      options: [
        `Discard the fluid and discharge her with advice to return for any new lump`,
        `Send the fluid for cytology and review the result in two weeks`,
        `Arrange excision of the cyst wall`,
        `Arrange mammography and a core biopsy of the cyst site`,
        `Start danazol to prevent new cysts`,
      ],
      correctAnswer: 0,
      explanation: `All three benign criteria are met: the fluid is not blood-stained, the lump has gone, and no residual mass remains. No further action is needed; green or dark fluid is typical of benign cyst contents. Routine cytology of non-bloody fluid is not useful. Excision is reserved for recurrent or complex cysts. Core biopsy is for a residual mass or solid component. Danazol is not used to prevent cysts.`,
    },
    {
      id: 'q4',
      question: `A 39-year-old woman has a cyst aspirated in clinic. The aspirate is heavily blood-stained and a 1.5 cm firm mass remains palpable at the site after aspiration. What is the most appropriate management?`,
      options: [
        `Reassure her that bloody fluid is common after a traumatic tap`,
        `Repeat aspiration in two weeks`,
        `Start oral antibiotics and review in one week`,
        `Advise topical NSAID and a supportive bra`,
        `Send the fluid for cytology and perform ultrasound-guided core biopsy of the residual mass`,
      ],
      correctAnswer: 4,
      explanation: `Blood-stained aspirate and a residual mass are both indications for further assessment, as they may indicate an intracystic papilloma or carcinoma. The fluid goes for cytology and the residual mass undergoes imaging and core biopsy. Attributing the blood to trauma, re-aspirating, or giving antibiotics delays diagnosis. Topical NSAIDs treat mastalgia, not a residual mass of uncertain nature.`,
    },
    {
      id: 'q5',
      question: `A 31-year-old woman has bilateral breast pain for one year, worse for a week before each period and relieved by menstruation, mainly in the upper outer quadrants. Examination shows diffuse bilateral nodularity with no discrete lump. A pain chart confirms a cyclical pattern. What is the most appropriate first-line management?`,
      options: [
        `Evening primrose oil for six months`,
        `Danazol 200 mg daily`,
        `Reassurance, a well-fitted bra and topical NSAID gel`,
        `Bilateral mammography and ultrasound`,
        `Tamoxifen 10 mg daily for three months`,
      ],
      correctAnswer: 2,
      explanation: `Cyclical mastalgia without a lump is a variation of normal; reassurance, a supportive bra and topical NSAID are first-line and effective for most women. Evening primrose oil has not been shown to be better than placebo. Danazol and tamoxifen are reserved for severe pain persisting after simple measures, because of side effects. Imaging is not needed in a 31-year-old with diffuse cyclical pain and no focal abnormality.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old woman reports a spontaneous blood-stained discharge from the right nipple staining her bra for two months. Pressure at the 9 o'clock position of the areola produces discharge from a single duct. Mammography is normal and ultrasound shows a dilated retroareolar duct with a 6 mm intraluminal solid nodule. What is the most likely diagnosis?`,
      options: [
        `Intraductal papilloma`,
        `Duct ectasia`,
        `Periductal mastitis`,
        `Galactorrhoea from a prolactinoma`,
        `Fibrocystic change`,
      ],
      correctAnswer: 0,
      explanation: `Spontaneous, single-duct bloody discharge with a small intraductal solid nodule is typical of a central intraductal papilloma, its commonest cause, although carcinoma must be excluded histologically. Duct ectasia produces thick multicoloured discharge from several ducts. Periductal mastitis causes periareolar inflammation and pus. Galactorrhoea is milky and bilateral from multiple ducts. Fibrocystic change does not produce an intraductal nodule.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old woman who plans to have more children has spontaneous single-duct serous discharge from the left nipple. Imaging and biopsy have not identified a lesion, and the discharge persists and troubles her. Which operation is most appropriate?`,
      options: [
        `Total duct excision (Hadfield's operation)`,
        `Simple mastectomy`,
        `Wide local excision of the retroareolar tissue`,
        `Microdochectomy of the discharging duct`,
        `Nipple eversion procedure`,
      ],
      correctAnswer: 3,
      explanation: `Microdochectomy removes only the discharging duct, gives a histological diagnosis and preserves the ability to breast-feed from the other ducts, which matters in a young woman who wants more children. Total duct excision removes all major ducts and prevents breast-feeding on that side; it suits multiple-duct disease or women who have completed their families. Mastectomy and wide excision are excessive. Nipple eversion does not address the discharge.`,
    },
    {
      id: 'q8',
      question: `A 26-year-old woman has bilateral milky discharge from multiple ducts for four months and irregular periods. She is not pregnant and has never breast-fed. She takes no regular medication. Breast examination is otherwise normal. What is the most appropriate next investigation?`,
      options: [
        `Ductography of the left breast`,
        `Serum prolactin and thyroid function tests`,
        `Bilateral mammography`,
        `Cytology of the discharge`,
        `Microdochectomy`,
      ],
      correctAnswer: 1,
      explanation: `Bilateral multiple-duct milky discharge is galactorrhoea, an endocrine rather than breast problem; after excluding pregnancy and drugs, measure prolactin and thyroid function (hypothyroidism raises prolactin) and image the pituitary if prolactin is raised. Ductography and microdochectomy are for single-duct pathological discharge. Mammography is not indicated at 26 with normal examination. Discharge cytology contributes nothing here.`,
    },
    {
      id: 'q9',
      question: `A 29-year-old woman, three weeks after delivery, has a painful, red, hot wedge-shaped area in the upper outer quadrant of her right breast, with a temperature of 38.4 °C. There is no fluctuance and ultrasound shows no collection. Symptoms have not improved after 24 hours of frequent feeding. What is the most appropriate management?`,
      options: [
        `Stop breast-feeding and start cabergoline`,
        `Incision and drainage under general anaesthesia`,
        `Oral metronidazole and stop feeding from the right breast`,
        `Hot fomentation and breast binding only`,
        `Continue breast-feeding, analgesia and oral flucloxacillin 500 mg 6-hourly for 10–14 days`,
      ],
      correctAnswer: 4,
      explanation: `This is lactational mastitis without abscess that has not improved with effective milk removal, so antibiotics are added: flucloxacillin covers Staphylococcus aureus, the usual organism. Breast-feeding continues to clear stasis. Stopping feeding or suppressing lactation worsens stasis and the risk of abscess. Incision is inappropriate without a collection. Metronidazole does not cover staphylococci. Binding and hot fomentation are harmful.`,
    },
    {
      id: 'q10',
      question: `A 25-year-old breast-feeding mother has had mastitis for ten days despite oral flucloxacillin. She has a persistent fever and a 4 cm tender, indurated mass in the lower outer quadrant of the left breast. The overlying skin is red but not thinned. Ultrasound shows a 3.5 cm unilocular collection. What is the most appropriate management?`,
      options: [
        `Change to intravenous vancomycin and review in one week`,
        `Formal incision and drainage with a large cruciate incision`,
        `Ultrasound-guided needle aspiration with antibiotics, repeated as needed`,
        `Core biopsy to exclude inflammatory carcinoma before any drainage`,
        `Stop breast-feeding and apply warm compresses`,
      ],
      correctAnswer: 2,
      explanation: `A unilocular lactational abscess with healthy overlying skin is treated first by ultrasound-guided needle aspiration with antibiotics, repeated every 2–3 days until no pus returns; most resolve without incision and with better cosmesis. Changing antibiotics alone does not drain pus. Large incisions are reserved for failed aspiration or necrotic skin. In a lactating woman with a typical abscess, carcinoma is unlikely, and drainage comes first. Feeding should continue.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old woman who smokes 20 cigarettes a day has had three periareolar abscesses in the left breast over two years, each drained at another hospital. She now has a chronically discharging opening at the edge of the areola and slit-like nipple retraction. What is the most likely diagnosis?`,
      options: [
        `Tuberculous mastitis`,
        `Mammary duct fistula from periductal mastitis`,
        `Infected sebaceous cyst`,
        `Paget's disease of the nipple`,
        `Granulomatous lobular mastitis`,
      ],
      correctAnswer: 1,
      explanation: `Recurrent periareolar abscesses in a young smoker, with a chronic discharging opening at the areolar margin, are typical of periductal mastitis with mammary duct fistula; treatment is excision of the fistula and diseased duct plus stopping smoking. Tuberculosis and granulomatous mastitis usually involve the peripheral breast with multiple sinuses. A sebaceous cyst lies in the skin with a punctum. Paget's disease presents with eczematous change of the nipple.`,
    },
    {
      id: 'q12',
      question: `A 54-year-old woman, not breast-feeding, is treated by her general practitioner for "mastitis" of the right breast with two courses of antibiotics over six weeks. The whole breast is now red, warm and oedematous with peau d'orange, and there is a firm axillary node. She has no fever. What is the most important next step?`,
      options: [
        `Mammography, ultrasound and core biopsy of the breast and skin`,
        `A third course of antibiotics with metronidazole`,
        `Incision and drainage of the breast`,
        `Oral prednisolone for presumed granulomatous mastitis`,
        `Reassurance and review in three months`,
      ],
      correctAnswer: 0,
      explanation: `A non-lactational, afebrile "mastitis" with peau d'orange and an axillary node that fails to respond to antibiotics is inflammatory carcinoma until proven otherwise, so urgent imaging and core and skin biopsy are needed. Further antibiotics delay diagnosis. Drainage is inappropriate without a collection and may seed tumour. Steroids should not be started without histology. Reassurance is unsafe.`,
    },
    {
      id: 'q13',
      question: `A 34-year-old woman, two years after her last delivery, has a 6 cm tender, firm mass in the upper outer quadrant of her left breast with multiple small abscesses and two discharging sinuses. Core biopsy shows lobulocentric non-caseating granulomas with neutrophils; Ziehl–Neelsen stain and GeneXpert are negative, and fungal stains are negative. What is the most appropriate management?`,
      options: [
        `Mastectomy`,
        `Wide excision of the mass with primary closure`,
        `Standard six-month antituberculous therapy`,
        `Radiotherapy to the breast`,
        `Conservative treatment with abscess drainage and consideration of corticosteroids or methotrexate`,
      ],
      correctAnswer: 4,
      explanation: `Lobulocentric non-caseating granulomas with negative mycobacterial and fungal tests indicate idiopathic granulomatous lobular mastitis, managed conservatively with drainage of abscesses and, where needed, corticosteroids or methotrexate; many cases resolve spontaneously. Wide excision during active disease leads to poor healing and recurrence; mastectomy is excessive. Antituberculous therapy without evidence of tuberculosis is inappropriate. Radiotherapy has no role.`,
    },
    {
      id: 'q14',
      question: `A 36-year-old woman with HIV infection has a 4 cm painless, firm mass in the left breast with two chronic discharging sinuses and matted left axillary nodes. Core biopsy shows caseating granulomas and GeneXpert on the pus detects Mycobacterium tuberculosis without rifampicin resistance. What is the definitive treatment?`,
      options: [
        `Wide local excision and axillary clearance`,
        `Prolonged co-amoxiclav and drainage`,
        `Corticosteroids and methotrexate`,
        `Standard antituberculous chemotherapy, with surgery only for residual abscess or sinus`,
        `Simple mastectomy`,
      ],
      correctAnswer: 3,
      explanation: `Tuberculous mastitis confirmed by caseating granulomas and GeneXpert is treated with standard antituberculous chemotherapy according to national guidelines, with aspiration or limited surgery for residual abscesses and sinuses. Extensive excision or mastectomy is unnecessary. Antibiotics such as co-amoxiclav do not treat tuberculosis. Corticosteroids and methotrexate are for idiopathic granulomatous mastitis and would worsen tuberculosis.`,
    },
    {
      id: 'q15',
      question: `A 58-year-old woman with large breasts has a 2 cm hard, irregular lump in the right breast with slight overlying skin tethering. She recalls a seat-belt injury in a road traffic crash eight weeks ago with bruising of the breast. What is the most appropriate next step?`,
      options: [
        `Reassure her that this is fat necrosis and review in six months`,
        `Excise the lump with a wide margin`,
        `Perform mammography, ultrasound and core biopsy`,
        `Start oral antibiotics for an infected haematoma`,
        `Arrange MRI as the only investigation`,
      ],
      correctAnswer: 2,
      explanation: `Fat necrosis after a seat-belt injury is likely, but it can be indistinguishable from carcinoma clinically, and she is 58; triple assessment with imaging and core biopsy is mandatory before reassurance. Reassuring without tissue diagnosis risks missing a cancer. Wide excision is unnecessary if biopsy confirms fat necrosis. There are no signs of infection. MRI is not a substitute for tissue diagnosis.`,
    },
    {
      id: 'q16',
      question: `A 49-year-old woman has a screen-detected area of calcification. Vacuum-assisted biopsy shows atypical ductal hyperplasia (B3). There is no family history of breast cancer. What is the most appropriate management after multidisciplinary review?`,
      options: [
        `Surgical excision of the area, followed by surveillance and discussion of chemoprevention`,
        `Return to routine three-yearly screening`,
        `Bilateral risk-reducing mastectomy`,
        `Wide local excision followed by breast radiotherapy`,
        `Repeat mammography in five years`,
      ],
      correctAnswer: 0,
      explanation: `B3 lesions with atypia such as ADH are usually surgically excised because a proportion are upgraded to DCIS or invasive cancer; afterwards she has an increased risk in both breasts and is offered surveillance and discussion of chemoprevention. Routine screening or a five-year interval ignores the upgrade risk. Risk-reducing mastectomy is excessive for ADH alone. Radiotherapy is not given for atypical hyperplasia.`,
    },
    {
      id: 'q17',
      question: `A woman asks about her future cancer risk after an excision biopsy showed a simple fibroadenoma with surrounding fibrocystic change and apocrine metaplasia, without atypia or proliferative features. Which statement best describes her risk?`,
      options: [
        `Her risk is about four to five times that of other women`,
        `Her risk is not meaningfully increased and she returns to routine care`,
        `Her risk is increased in the operated breast only`,
        `She needs annual mammography from now on`,
        `She should be offered tamoxifen chemoprevention`,
      ],
      correctAnswer: 1,
      explanation: `Simple fibroadenoma, cysts and apocrine metaplasia are non-proliferative lesions with no meaningful increase in breast cancer risk, so she returns to routine care. A four to fivefold risk applies to atypical hyperplasia. Where risk is increased, it affects both breasts, not only the operated side. Annual surveillance and chemoprevention are reserved for women with atypia, LCIS or a strong family history.`,
    },
    {
      id: 'q18',
      question: `A 15-year-old girl has a rapidly growing, 9 cm painless mass that has replaced most of her right breast over six months. The overlying skin is stretched with dilated veins, and the nipple is displaced but not retracted. Ultrasound shows a large, well-circumscribed, lobulated solid lesion and core biopsy shows a fibroadenoma with mildly cellular stroma and no atypia. What is the most appropriate management?`,
      options: [
        `Simple mastectomy because of its size`,
        `Observation until she completes puberty`,
        `Tamoxifen to shrink the lesion`,
        `Radiotherapy to prevent recurrence`,
        `Excision through a cosmetically placed incision, preserving the remaining breast tissue`,
      ],
      correctAnswer: 4,
      explanation: `This is a giant juvenile fibroadenoma: benign, but large and rapidly growing, so it is excised, preserving the remaining breast tissue and breast bud; the stretched skin usually retracts and the breast reshapes over months. Histology of the whole lesion is still needed to exclude a phyllodes tumour. Mastectomy is excessive and mutilating. Observation allows further distortion. Tamoxifen and radiotherapy have no role in a benign tumour in an adolescent.`,
    },
    {
      id: 'q19',
      question: `The mother of a 9-year-old girl brings her because of a tender, 1.5 cm firm disc of tissue directly beneath the left areola, present for two months. The right side is flat. The child is well and has no other signs of puberty. What is the most appropriate management?`,
      options: [
        `Excision biopsy under general anaesthesia`,
        `Fine needle aspiration cytology`,
        `Mammography`,
        `Reassurance that this is an asymmetric breast bud, with review`,
        `Core biopsy under ultrasound guidance`,
      ],
      correctAnswer: 3,
      explanation: `A firm, tender subareolar disc in a girl of nine is an asymmetric breast bud, a normal start of breast development that often begins on one side. Reassurance and review are appropriate. Excising or biopsying the bud can destroy the developing breast and cause amastia, so excision, FNAC and core biopsy are all harmful here. Mammography is not used in children.`,
    },
    {
      id: 'q20',
      question: `A 52-year-old man has had a tender, 3 cm firm disc of tissue concentric with the left nipple for four months. He takes spironolactone for heart failure. The testes are normal and there is no eccentric or hard lump. What is the most appropriate first step?`,
      options: [
        `Subcutaneous mastectomy`,
        `Core biopsy to exclude male breast cancer`,
        `Review the spironolactone and consider an alternative with the cardiologist`,
        `Start testosterone replacement`,
        `Testicular ultrasound and serum hCG`,
      ],
      correctAnswer: 2,
      explanation: `A tender disc concentric with the nipple in a man on spironolactone is drug-induced gynaecomastia; the first step is to stop or replace the drug (for example with eplerenone) in discussion with the cardiologist. Biopsy is reserved for an eccentric, hard or fixed lump suggesting cancer. Surgery is for persistent gynaecomastia after the cause is addressed. Testosterone is not indicated without hypogonadism. Testicular tests are for unexplained gynaecomastia or abnormal testes.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old woman at 24 weeks of gestation has a 2.5 cm firm, mobile lump in the right breast noticed three weeks ago and not changing. What is the most appropriate investigation?`,
      options: [
        `Defer all investigation until after delivery`,
        `MRI with gadolinium contrast`,
        `Fine needle aspiration cytology without imaging`,
        `Excision biopsy under general anaesthesia`,
        `Breast ultrasound and ultrasound-guided core biopsy`,
      ],
      correctAnswer: 4,
      explanation: `A persistent lump in pregnancy must undergo triple assessment without delay, because pregnancy-associated cancer is easily missed. Ultrasound is the first test and core biopsy is safe in pregnancy. Deferral until after delivery risks late diagnosis. Gadolinium is avoided in pregnancy. FNAC is less reliable in the proliferative pregnant breast. Excision under general anaesthesia is unnecessary as a first step.`,
    },
    {
      id: 'q22',
      question: `A 64-year-old woman presents with a slowly developing, transverse slit-like retraction of the left nipple over two years, with intermittent thick, green-brown discharge from several ducts. Examination shows no mass. What is the most appropriate management?`,
      options: [
        `Mammography and ultrasound, and reassurance if normal`,
        `Immediate total duct excision`,
        `Oral co-amoxiclav for two weeks`,
        `Wide local excision of the nipple`,
        `Serum prolactin and pituitary MRI`,
      ],
      correctAnswer: 0,
      explanation: `Slit-like retraction with multicoloured multiple-duct discharge in an older woman is typical of duct ectasia, but acquired nipple retraction at 64 must be imaged to exclude carcinoma; if imaging is normal, reassure. Total duct excision is for troublesome discharge or sepsis. Antibiotics are not needed without infection. Excising the nipple is inappropriate. Prolactin testing is for milky galactorrhoea.`,
    },
    {
      id: 'q23',
      question: `A 37-year-old woman presents to a district hospital with a 2 cm firm, mobile, solid-appearing breast lump. Ultrasound suggests a fibroadenoma but FNAC is reported as C3 (atypia, probably benign). Core biopsy is not available locally and she cannot afford to travel. What is the most appropriate management?`,
      options: [
        `Reassure her because ultrasound suggests a fibroadenoma`,
        `Repeat FNAC every three months`,
        `Excision biopsy of the lump with histological examination`,
        `Modified radical mastectomy`,
        `Start tamoxifen and review in six months`,
      ],
      correctAnswer: 2,
      explanation: `A C3 result is not benign, so the triple assessment is not concordantly benign; where core biopsy is unavailable, excision biopsy with histology is the appropriate diagnostic step and also treats a benign lesion. Reassurance on ultrasound alone ignores the atypia. Repeated FNAC delays diagnosis. Mastectomy without a tissue diagnosis of cancer is never justified. Tamoxifen has no role in an undiagnosed lump.`,
    },
    {
      id: 'q24',
      question: `A 41-year-old woman has severe left-sided chest pain localised to the inner part of the breast, unrelated to her cycle. With the patient rolled onto her right side so the breast falls away, firm pressure over the third and fourth costal cartilages reproduces the pain exactly. Breast examination and ultrasound are normal. What is the most likely diagnosis?`,
      options: [
        `Cyclical mastalgia`,
        `Costochondritis`,
        `Mondor's disease`,
        `Periductal mastitis`,
        `Inflammatory carcinoma`,
      ],
      correctAnswer: 1,
      explanation: `Pain reproduced by pressure on the costal cartilages with the breast displaced is extramammary chest wall pain, typically costochondritis (Tietze's syndrome if the cartilage is swollen), which responds to NSAIDs and local injection. Cyclical mastalgia is bilateral and related to menses. Mondor's disease produces a palpable subcutaneous cord. Periductal mastitis causes periareolar inflammation. Inflammatory carcinoma presents with redness, oedema and peau d'orange of the breast.`,
    },
    {
      id: 'q25',
      question: `A 38-year-old woman has a 4 cm periareolar abscess with thin, shiny, necrotic overlying skin that is about to point. She is not lactating, smokes, and has diabetes with a random glucose of 16 mmol/L. What is the most appropriate management?`,
      options: [
        `Oral flucloxacillin alone and review in a week`,
        `Repeated needle aspiration only`,
        `Mastectomy`,
        `Mini-incision and drainage at the point of pointing, with co-amoxiclav, glucose control and smoking cessation advice`,
        `Total duct excision during the acute infection`,
      ],
      correctAnswer: 3,
      explanation: `When the skin over an abscess is thin and necrotic, aspiration is unlikely to succeed and a small incision and drainage is preferred, with antibiotics covering anaerobes, glucose control and advice to stop smoking. Flucloxacillin alone leaves pus undrained and does not cover anaerobes. Aspiration suits abscesses with healthy skin. Mastectomy is excessive. Definitive duct excision is done after the infection settles, not during it.`,
    },
  ],
};

export default article;
