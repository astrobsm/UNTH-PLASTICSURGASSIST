import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Melanoma: Diagnosis, Staging and Surgical Management`,

  overview: `Cutaneous melanoma is a malignant tumour of melanocytes, the pigment-producing cells of neural crest origin that live in the basal layer of the epidermis. It accounts for a small minority of skin cancers worldwide but causes most skin cancer deaths, because it metastasises early, by both lymphatic and blood routes, and often at a thickness of only a few millimetres. For the surgeon the subject is unusual in one respect: the operation on the primary tumour is technically simple, yet almost every decision around it, from how the first biopsy is taken to whether the nodal basin is explored, has a direct and measurable effect on staging accuracy, local control and survival.

The Nigerian picture differs sharply from the textbook picture written in Australia, Europe and North America. In fair-skinned populations most melanomas are superficial spreading lesions on sun-exposed skin of the trunk and limbs, detected early by screening. In black Africans melanoma is uncommon, it is not driven mainly by ultraviolet light, and it arises predominantly on the sole of the foot, the palm and the nail bed as acral lentiginous melanoma. Patients in our clinics often present late, with a thick, ulcerated, fungating or bleeding mass on the sole that has been treated for months as a chronic ulcer, a wart, a "jigger" lesion or a pyogenic granuloma, sometimes after traditional treatment with caustics or incisions. Many already have palpable groin nodes or in-transit nodules at first visit. Lymphoscintigraphy, immunohistochemistry, BRAF testing and modern immunotherapy are available in only a few Nigerian centres and are often unaffordable.

This lecture covers the definition, epidemiology, biology and classification of melanoma; its clinical recognition, including acral and subungual disease; biopsy and the pathology report; the eighth edition American Joint Committee on Cancer (AJCC) staging system; staging investigations; wide local excision and reconstruction; sentinel lymph node biopsy and the evidence from the Multicenter Selective Lymphadenectomy Trials; therapeutic lymph node dissection of the axilla, groin and neck; management of in-transit, recurrent and metastatic disease; adjuvant and neoadjuvant systemic therapy and radiotherapy; follow-up and prognosis; and special groups. Throughout, the aim is to show what international best practice is, and how a surgeon in a resource-limited West African setting can deliver the most important parts of it.`,

  learningObjectives: [
    `Define cutaneous melanoma, describe its histological subtypes and their relative frequency in fair-skinned and black African populations, and explain why acral lentiginous melanoma dominates Nigerian practice.`,
    `Recognise suspicious pigmented lesions using the ABCDE criteria, the "ugly duckling" sign and the Glasgow seven-point checklist, and recognise acral and subungual melanoma using the ABCDEF nail rule and Hutchinson sign.`,
    `Choose and perform the correct diagnostic biopsy for a suspected melanoma and list the essential items of a melanoma pathology report.`,
    `Stage melanoma using the AJCC eighth edition TNM system, explain the significance of Breslow thickness, ulceration and nodal tumour burden, and plan staging investigations appropriate to stage.`,
    `State the recommended excision margins for in situ and invasive melanoma, and describe the surgical principles for the face, the sole of the foot and the nail unit, including reconstruction.`,
    `Explain the indications, technique and evidence base (MSLT-I, MSLT-II, DeCOG-SLT) for sentinel lymph node biopsy, and manage a positive sentinel node.`,
    `Describe the indications, extent and complications of therapeutic axillary, inguinal, ilioinguinal and neck dissection for melanoma.`,
    `Outline the management of satellite, in-transit and distant metastatic disease, and the roles of adjuvant and neoadjuvant immunotherapy, BRAF/MEK targeted therapy and radiotherapy.`,
    `Adapt melanoma care to a resource-limited setting, including late presentation, absent lymphoscintigraphy and limited access to systemic therapy.`,
  ],

  sections: [
    {
      title: `Definition, Scope and Why It Matters`,
      content: `Melanoma is a malignant neoplasm of melanocytes. Melanocytes migrate from the neural crest during embryonic life to the skin, the uveal tract of the eye, the meninges and the mucous membranes of the head and neck, anorectum and genital tract. Melanoma can therefore arise in any of these sites, but this lecture concentrates on cutaneous melanoma, which is the form general and plastic surgeons manage most, with brief notes on mucosal disease.

The behaviour of melanoma is governed less by the size of the lesion seen on the skin than by how deeply it has invaded. A 3 cm flat, in situ lentigo maligna on the cheek of an elderly patient may be cured by excision, while a 6 mm nodular melanoma on the back of a young adult may already have spread to the lungs. This is why the depth of invasion, measured as Breslow thickness, is the cornerstone of staging and of surgical decision-making.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `- **Melanoma in situ**: malignant melanocytes confined to the epidermis, above the basement membrane; it cannot metastasise and is cured by adequate excision.
- **Invasive melanoma**: malignant melanocytes have crossed the basement membrane into the dermis.
- **Breslow thickness**: the vertical distance in millimetres from the top of the granular layer of the epidermis (or the base of an ulcer) to the deepest invasive tumour cell, measured with an ocular micrometer.
- **Ulceration**: full-thickness loss of epidermis over the tumour with host reaction, judged microscopically; it is an independent adverse prognostic factor.
- **Microsatellite**: a microscopic nest of tumour in the dermis or subcutis adjacent to but separate from the primary, seen only on histology.
- **Satellite metastasis**: a clinically visible cutaneous or subcutaneous deposit within 2 cm of the primary.
- **In-transit metastasis**: a cutaneous or subcutaneous deposit more than 2 cm from the primary but not beyond the regional nodal basin.
- **Sentinel lymph node**: the first lymph node or nodes in a regional basin to receive lymph directly from the primary tumour site.`,
        },
        {
          title: `The surgeon's responsibilities`,
          content: `The surgeon is often the first specialist to see the patient and therefore controls the quality of the whole pathway. The key responsibilities are:

1. Recognising the lesion and not dismissing it as an ulcer, wart or haematoma.
2. Taking a biopsy that allows accurate measurement of Breslow thickness, without compromising later lymphatic mapping.
3. Staging the patient clinically and with appropriate investigations.
4. Performing wide local excision with the correct margin and safe reconstruction.
5. Managing the regional nodes correctly: sentinel node biopsy, nodal surveillance or therapeutic dissection.
6. Referring promptly for multidisciplinary discussion, systemic therapy and radiotherapy where indicated.
7. Arranging structured follow-up and teaching the patient self-examination.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Melanoma incidence varies more than almost any other common cancer between populations, and the variation is explained largely by skin type and ultraviolet (UV) exposure. Understanding this helps the clinician judge pre-test probability and explains why the African disease looks different.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Global cancer estimates for the year 2020 recorded about 325,000 new cases of cutaneous melanoma and about 57,000 deaths worldwide. The highest incidence rates in the world are in Australia and New Zealand, followed by northern and western Europe and North America, all populations of fair-skinned people with high recreational or occupational sun exposure. Incidence in these populations rose steeply over several decades, partly from true increases and partly from more intensive screening and biopsy of thin lesions. In many high-income countries mortality has begun to stabilise or fall, helped by earlier diagnosis and, since about 2011, by effective immunotherapy and targeted therapy.

Melanoma affects younger adults more than most solid cancers, and it is among the commonest cancers of young adults in high-incidence countries, which gives it a large burden in years of life lost.`,
        },
        {
          title: `Melanoma in Nigeria and West Africa`,
          content: `In black African populations melanoma is uncommon, and population-based incidence rates are a small fraction of those in white populations. Hospital series from Nigerian teaching hospitals over several decades have consistently described the same pattern:

- The commonest site by far is the foot, especially the sole, followed by the palm and the nail units of the fingers and toes.
- Acral lentiginous melanoma is the predominant histological type; superficial spreading and lentigo maligna melanoma are rare.
- Most patients present with advanced local disease: thick, ulcerated tumours, frequently with clinically involved inguinal nodes, satellite or in-transit lesions, or distant metastases.
- Delay is common and has many causes: the painless onset of a lesion on the sole, its misinterpretation as trauma, infection or a wart, traditional treatment, cost, distance and fear of amputation.
- Outcomes are correspondingly poorer than in high-income series, mainly because of stage at presentation.

Persons with oculocutaneous albinism, who are numerous in Nigeria, have a very high risk of cutaneous squamous and basal cell carcinoma on sun-exposed skin; melanoma also occurs in this group, often as an amelanotic (pink) lesion that is easily missed.

Precise national incidence figures are not reliably known because population-based cancer registration in Nigeria covers only parts of the country, so the clinician should be wary of quoted local rates that are not from a registry.`,
        },
        {
          title: `Risk factors`,
          content: `| Risk factor | Comment |
|---|---|
| Intermittent intense UV exposure and sunburn | Strongest environmental factor in fair-skinned people, especially childhood sunburn |
| Fair skin (Fitzpatrick types I–II), red or fair hair, freckling | Reduced protective eumelanin |
| Large number of common naevi | Risk rises with naevus count; marker of susceptibility |
| Atypical (dysplastic) naevi, atypical mole syndrome | Both a marker and a possible precursor |
| Personal history of melanoma | Lifetime risk of a second primary is substantially raised |
| Family history (first-degree relative) | About one in ten melanomas is familial; CDKN2A mutation in some kindreds |
| Large or giant congenital melanocytic naevus | Risk greatest with projected adult size over 20 cm; may arise deep or in the CNS |
| Immunosuppression | Organ transplant recipients, HIV infection |
| Xeroderma pigmentosum | Defective DNA repair; skin cancers in childhood |
| Indoor tanning (sunbeds) | Recognised carcinogen; relevant in high-income settings |
| Trauma to the sole | Repeatedly suggested in African series for acral melanoma, but causation is unproven |

Acral melanoma in dark-skinned people is not explained by UV light; the plantar skin is shielded from the sun. Its causes are not fully understood, and the molecular profile of acral tumours (fewer UV-signature mutations, more copy-number changes and KIT alterations) supports a different pathogenesis.`,
        },
      ],
    },
    {
      title: `Biology, Pathology and Histological Subtypes`,
      content: `Melanoma develops either de novo (the majority) or within a pre-existing naevus. Its growth is classically described in two phases. In the **radial growth phase** the tumour spreads horizontally within the epidermis and the superficial papillary dermis, and has very little capacity to metastasise. In the **vertical growth phase** a clone acquires the ability to invade deeply into the reticular dermis and subcutis as an expanding nodule, gains access to lymphatics and blood vessels, and becomes capable of metastasis. Nodular melanoma is essentially a tumour that enters the vertical growth phase at once, which is why it is so dangerous despite its small surface diameter.`,
      subsections: [
        {
          title: `Molecular drivers`,
          content: `The mitogen-activated protein kinase (MAPK) pathway is activated in most melanomas, and the commonest driver mutations have direct treatment consequences:

- **BRAF** mutations, mostly V600E or V600K, are found in roughly 40–50% of cutaneous melanomas in fair-skinned populations, typically on intermittently sun-exposed skin of younger patients. They predict response to BRAF and MEK inhibitors.
- **NRAS** mutations occur in a further minority; no effective targeted therapy is yet established.
- **KIT** mutations or amplifications are enriched in acral and mucosal melanoma and in chronically sun-damaged skin; some respond to KIT inhibitors such as imatinib.
- **NF1** loss defines another subgroup with a high mutational burden.

Acral and mucosal melanomas, which predominate in African patients, have a lower frequency of BRAF mutation and a lower tumour mutational burden than sun-related cutaneous melanoma. This matters in Nigeria: a BRAF test should be requested where available, but a negative result is more likely, and the tumours may respond less well to immunotherapy than sun-related melanoma, although immunotherapy remains the systemic standard.`,
        },
        {
          title: `Histological subtypes`,
          content: `| Subtype | Typical patient and site | Features | Approximate share in fair-skinned series |
|---|---|---|---|
| Superficial spreading | Young and middle-aged adults; trunk in men, legs in women | Long radial growth phase; irregular pigmented plaque | About 70% |
| Nodular | Middle-aged adults; any site | Rapid vertical growth; raised, often blue-black or amelanotic nodule; may bleed | About 15–30% |
| Lentigo maligna melanoma | Elderly; chronically sun-damaged face and neck | Arises in a slowly enlarging lentigo maligna (in situ) | About 10–15% |
| Acral lentiginous | Any race, but the dominant type in black Africans and East Asians; palms, soles, nail units | Irregular brown-black macule that later becomes nodular and ulcerates | About 2–8% (but the majority in Nigerian series) |
| Desmoplastic | Older adults; head and neck | Spindle cells in fibrous stroma; often amelanotic; neurotropic; high local recurrence | Rare |
| Mucosal | Oral cavity, nasal sinuses, anorectum, vulva, vagina | Late diagnosis; poor prognosis | Rare |

Amelanotic melanoma, in which pigment is scanty or absent, can occur in any subtype and is particularly easy to mistake for a pyogenic granuloma, ulcer or basal cell carcinoma.`,
        },
        {
          title: `Clark levels and microscopic prognostic features`,
          content: `Clark levels describe the anatomical layer reached by the tumour. They are historically important and still appear in examinations and older reports, but the AJCC eighth edition no longer uses them for staging because Breslow thickness is more reproducible and more predictive.

| Clark level | Depth of invasion |
|---|---|
| I | Confined to the epidermis (in situ) |
| II | Into the papillary dermis |
| III | Fills the papillary dermis to the papillary–reticular junction |
| IV | Into the reticular dermis |
| V | Into the subcutaneous fat |

Other microscopic features that carry prognostic weight are ulceration, mitotic rate (mitoses per square millimetre), microsatellites, lymphovascular invasion, perineural invasion (especially in desmoplastic melanoma), regression and the density of tumour-infiltrating lymphocytes. Breslow thickness, ulceration and the status of the regional nodes remain the three most powerful predictors of outcome in localised disease.`,
        },
      ],
    },
    {
      title: `Clinical Features and Recognition`,
      content: `Most melanomas present as a new or changing pigmented lesion. Symptoms such as itching, bleeding, crusting or ulceration usually indicate a more advanced, thicker tumour. Every patient with a suspicious lesion needs a full skin examination, including the soles, palms, nails, scalp, perineum and mucosae, and examination of all regional lymph node basins, the liver and the chest.`,
      subsections: [
        {
          title: `ABCDE, ugly duckling and the seven-point list`,
          content: `The **ABCDE** criteria are designed for superficial spreading melanoma:

- **A**, Asymmetry: one half does not mirror the other.
- **B**, Border irregularity: notched, ragged or blurred edge.
- **C**, Colour variation: several shades of brown, black, blue-grey, red or white.
- **D**, Diameter of more than 6 mm (but small melanomas exist).
- **E**, Evolution: any change in size, shape, colour, elevation or symptoms. Evolution is the most important single criterion.

The **"ugly duckling" sign** describes a naevus that looks different from the patient's other naevi; it is valuable in patients with many moles.

The **Glasgow seven-point checklist** gives 2 points each for the major features (change in size, change in shape, change in colour) and 1 point each for the minor features (diameter of 7 mm or more, inflammation, oozing or crusting, change in sensation). A score of 3 or more prompts urgent referral in the United Kingdom.

Nodular melanoma often fails the ABCDE test because it is symmetrical, small and uniformly coloured. The **EFG** rule, Elevated, Firm and Growing progressively for more than a month, reminds the clinician to biopsy such lesions promptly.`,
        },
        {
          title: `Acral and subungual melanoma`,
          content: `Acral lentiginous melanoma begins as an irregular, variably pigmented brown-black macule on the sole or palm, often on the weight-bearing heel or forefoot. It later becomes raised, nodular and ulcerated, and may be partly amelanotic. On dermoscopy, a parallel ridge pattern (pigment along the ridges of the dermatoglyphics) strongly suggests melanoma, whereas benign acral naevi show a parallel furrow pattern.

Subungual melanoma arises in the nail matrix. It most commonly affects the thumb and the great toe and presents as a longitudinal pigmented band in the nail (melanonychia), nail dystrophy or a destructive mass. The **ABCDEF rule** for nail melanoma is a useful aid:

- **A**, Age (peak in the fifth to seventh decades) and African, Asian or Native American ancestry.
- **B**, Band: brown to black, with breadth of 3 mm or more and blurred, irregular borders.
- **C**, Change in the band, or lack of improvement of the nail despite treatment.
- **D**, Digit: thumb more than great toe more than index finger; a single digit rather than several.
- **E**, Extension of pigment onto the proximal or lateral nail fold (**Hutchinson sign**).
- **F**, Family or personal history of melanoma or dysplastic naevi.

Pigmented longitudinal bands in several nails are common and benign in people with dark skin; a single, broad, widening or irregular band in one digit is what should raise concern.

Beware **pseudo-Hutchinson sign**: periungual pigment that is not melanoma. It occurs with racial (ethnic) pigmentation of the nail folds in dark-skinned people, with a benign band seen through a thin transparent cuticle, in Laugier–Hunziker and Peutz–Jeghers syndromes, after some drugs such as zidovudine and antimalarials, and with subungual haematoma. In Nigerian patients, periungual pigment alone is therefore less specific than in fair-skinned patients, and the decision to biopsy rests on the whole picture: a single digit, a broad or widening band, irregular colour, nail dystrophy and change over time.

Dermoscopy of the nail plate helps: irregular longitudinal lines of varying colour, thickness and spacing, with loss of parallelism, favour melanoma, whereas regular thin grey lines favour benign melanocytic activation.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Distinguishing points |
|---|---|
| Benign melanocytic naevus | Symmetrical, uniform colour, stable; regular dermoscopic pattern |
| Seborrhoeic keratosis | "Stuck-on", waxy, keratotic surface with horn cysts; older patients |
| Pigmented basal cell carcinoma | Pearly rolled edge, telangiectasia; slow growth; sun-exposed sites |
| Subungual haematoma | History of trauma; purple-red; grows out distally with the nail and does not extend into the fold |
| Plantar wart | Interrupted dermatoglyphics, black dots of thrombosed capillaries; paring reveals pinpoint bleeding |
| Talon noir (calcaneal petechiae) | Athletes; pigment pares away; resolves |
| Pyogenic granuloma | Rapid, friable, red vascular lesion; an amelanotic melanoma can look identical, so always send tissue for histology |
| Kaposi sarcoma | Violaceous plaques and nodules, often multiple and on both feet; HIV association |
| Chronic ulcer and Marjolin ulcer | Long history of a scar or ulcer; squamous cell carcinoma with rolled everted edge |
| Diabetic or neuropathic foot ulcer | Pressure site, callus, neuropathy; but biopsy any ulcer that does not heal or looks heaped up |
| Fungal melanonychia and onychomycosis | Several nails; fungal elements on microscopy and culture |

The golden rule in a Nigerian surgical outpatient clinic is that any non-healing, heaped-up or pigmented lesion on the sole, palm or nail bed is a melanoma until histology proves otherwise.`,
        },
      ],
    },
    {
      title: `Biopsy and the Pathology Report`,
      content: `The diagnostic biopsy has two aims: to confirm the diagnosis and to provide an accurate Breslow thickness, from which every later decision follows. A poor biopsy, such as a superficial shave that transects the base or a fragmented curettage, can make the thickness unmeasurable and leave the patient understaged.`,
      subsections: [
        {
          title: `Choosing the biopsy`,
          content: `1. **Excision biopsy** is preferred for any lesion that can be removed with primary closure. The whole lesion is excised with a 1–3 mm margin of normal skin and a cuff of subcutaneous fat.
2. The ellipse is oriented so that it can later be incorporated into a wide local excision: along the long axis of a limb (parallel to the direction of lymphatic drainage), and along relaxed skin tension lines elsewhere.
3. Wide margins are not taken at biopsy, because a wide excision with a flap or graft before the diagnosis is known can distort lymphatic drainage and make later sentinel node mapping unreliable.
4. **Incisional or punch biopsy** of the thickest, most raised or darkest part is acceptable when the lesion is very large or in a cosmetically or functionally sensitive site, such as the face, the palm, the sole or the nail unit. The pathologist must be told that it is a partial sample.
5. **Nail matrix biopsy** is needed for suspected subungual melanoma: the nail plate is avulsed and the pigmented area of the matrix sampled; this is best done by someone experienced with the nail unit.
6. A **superficial shave biopsy** should not be used for a lesion suspected to be melanoma. Some guidelines accept a deep shave (saucerisation) for lesions of low suspicion; this is a point on which guidelines differ, and the safest teaching for trainees is excision biopsy.
7. Fine-needle aspiration cytology has no place for the primary lesion but is useful for suspected nodal or subcutaneous metastases.

In practice in Nigeria, many patients present with a large fungating plantar tumour. An incisional or punch biopsy from the edge of the lesion, avoiding necrotic centre, confirms the diagnosis quickly. Thickness in such a tumour is clearly far beyond 4 mm, so treatment planning does not depend on precise measurement.`,
        },
        {
          title: `What the pathology report must contain`,
          content: `A complete melanoma report, as recommended by bodies such as the Royal College of Pathologists and the College of American Pathologists, includes:

- Diagnosis and histological subtype.
- Breslow thickness to the nearest 0.1 mm.
- Presence or absence of ulceration.
- Mitotic rate per square millimetre.
- Microsatellites, lymphovascular invasion and perineural invasion.
- Regression and tumour-infiltrating lymphocytes.
- Clark level (optional).
- Peripheral and deep margin status, with distance to each margin for invasive and in situ components.
- Any associated naevus.
- Pathological stage (pT).

Where the diagnosis is uncertain, immunohistochemistry (S100, SOX10, Melan-A, HMB-45) helps confirm melanocytic origin, and a second opinion from a dermatopathologist is reasonable. Request BRAF mutation testing on the primary or on a metastasis for patients with stage III or IV disease, and consider it for high-risk stage II, because it guides systemic therapy.`,
        },
      ],
    },
    {
      title: `Staging: the AJCC Eighth Edition`,
      content: `Melanoma is staged by the AJCC TNM system, eighth edition, implemented in 2018. Pathological staging requires the Breslow thickness and ulceration of the primary, the result of any sentinel node biopsy or node dissection, and the presence of satellites, microsatellites or in-transit metastases. The eighth edition made three changes that are frequently examined: T1 is divided at 0.8 mm rather than 1.0 mm, mitotic rate is no longer used to sub-classify T1, and serum lactate dehydrogenase (LDH) is recorded as a suffix to every M category rather than defining M1c alone.`,
      subsections: [
        {
          title: `T category`,
          content: `| T category | Breslow thickness | Ulceration |
|---|---|---|
| Tis | Melanoma in situ | Not applicable |
| T1a | Less than 0.8 mm | Without ulceration |
| T1b | Less than 0.8 mm with ulceration, or 0.8–1.0 mm with or without ulceration | Either |
| T2a / T2b | More than 1.0 mm up to 2.0 mm | a = without, b = with |
| T3a / T3b | More than 2.0 mm up to 4.0 mm | a = without, b = with |
| T4a / T4b | More than 4.0 mm | a = without, b = with |
| TX | Thickness cannot be assessed, for example after curettage | Not applicable |
| T0 | No evidence of primary, for example unknown primary or regressed | Not applicable |`,
        },
        {
          title: `N category`,
          content: `The N category counts tumour-involved regional nodes and records whether they were clinically occult (found by sentinel node biopsy) or clinically detected, and whether there are in-transit, satellite or microsatellite metastases (MSI).

| N category | Number of involved nodes | MSI present? |
|---|---|---|
| N1a | One clinically occult node (sentinel node positive) | No |
| N1b | One clinically detected node | No |
| N1c | No regional node disease | Yes |
| N2a | Two or three clinically occult nodes | No |
| N2b | Two or three nodes, at least one clinically detected | No |
| N2c | One node, occult or clinically detected | Yes |
| N3a | Four or more clinically occult nodes | No |
| N3b | Four or more nodes with at least one clinically detected, or any matted nodes | No |
| N3c | Two or more nodes, or any matted nodes | Yes |`,
        },
        {
          title: `M category`,
          content: `| M category | Site of distant metastasis |
|---|---|
| M0 | No distant metastasis |
| M1a | Distant skin, soft tissue including muscle, or non-regional lymph nodes |
| M1b | Lung, with or without M1a sites |
| M1c | Non-central nervous system visceral sites, with or without M1a or M1b sites |
| M1d | Central nervous system, with or without other sites |

Each M category carries a suffix for LDH: (0) when LDH is not raised and (1) when it is raised, for example M1c(1). A raised LDH is one of the strongest adverse prognostic factors in stage IV disease.`,
        },
        {
          title: `Stage groups and survival`,
          content: `| Stage | Usual TNM | Approximate 10-year melanoma-specific survival |
|---|---|---|
| 0 | Tis N0 M0 | Close to 100% |
| IA | T1a or T1b, N0 | About 98% |
| IB | T2a N0 | About 94% |
| IIA | T2b or T3a, N0 | About 88% |
| IIB | T3b or T4a, N0 | About 82% |
| IIC | T4b N0 | About 75% |
| IIIA | Thin or intermediate primary with N1a or N2a | About 88% |
| IIIB | Various T with limited nodal disease | About 77% |
| IIIC | Thicker primaries or greater nodal burden | About 60% |
| IIID | T4b with N3a, N3b or N3c | About 24% |
| IV | Any T, any N, M1 | Highly variable; transformed by modern immunotherapy |

These survival figures come from the international database that underpins the eighth edition and describe patients staged with sentinel node biopsy in specialist centres. Two lessons follow. First, a patient with stage IIC disease (a thick ulcerated primary with negative nodes) has a worse outlook than a patient with stage IIIA disease (a thin primary with a microscopic sentinel node deposit), which is why adjuvant therapy is now offered in high-risk stage II. Second, stage III is heterogeneous, so the substage matters for prognosis and for decisions on adjuvant treatment. The full stage III grid combines T and N categories and should be looked up in the AJCC manual rather than memorised in detail.`,
        },
      ],
    },
    {
      title: `Staging Investigations`,
      content: `Investigations should be proportionate to the risk of occult metastasis. Routine imaging in early melanoma produces many false positives and almost no true positives, and in resource-limited settings it consumes money that patients need for surgery.`,
      subsections: [
        {
          title: `Investigations by stage`,
          content: `| Clinical stage | Recommended investigations |
|---|---|
| 0 and IA | Full skin and node examination; no routine blood tests or imaging |
| IB and II | Examination; imaging only to investigate specific symptoms or signs; consider cross-sectional imaging for stage IIB and IIC in line with local guidelines |
| III (clinically positive nodes or in-transit disease) | Confirm nodal disease by ultrasound-guided fine-needle aspiration or core biopsy; CT of chest, abdomen and pelvis or whole-body PET-CT; MRI brain; LDH; BRAF mutation testing |
| III found on sentinel node biopsy | Cross-sectional imaging of chest, abdomen and pelvis (guidelines vary for low-volume IIIA disease); BRAF testing |
| IV | CT or PET-CT, MRI brain, LDH, BRAF testing; biopsy of a metastasis where the diagnosis is in doubt |

Regional nodal ultrasound by an experienced operator detects some nodal metastases before they are palpable. It does not replace sentinel node biopsy, which detects microscopic deposits far below the resolution of ultrasound, but it is the basis of nodal surveillance after a positive sentinel node, and it is a useful tool where sentinel node biopsy is not available.`,
        },
        {
          title: `Practical staging in a Nigerian centre`,
          content: `A practical minimum for a patient with a thick acral melanoma and palpable groin nodes is:

1. Full clinical examination, including in-transit nodules along the leg, both groins, the abdomen and the liver.
2. Fine-needle aspiration cytology of the enlarged node, which is cheap, quick and confirms nodal disease.
3. Chest radiograph at minimum, and CT of chest, abdomen and pelvis where it can be afforded, because pelvic (iliac and obturator) nodal disease changes the extent of groin surgery.
4. Abdominal ultrasound for liver metastases when CT is not available.
5. Full blood count, renal and liver function tests and LDH.
6. MRI or CT of the brain for neurological symptoms, and before systemic therapy where possible.

Finding distant metastases spares a patient a morbid groin dissection that will not change survival, and redirects resources to palliation and systemic therapy.`,
        },
      ],
    },
    {
      title: `Wide Local Excision of the Primary`,
      content: `Wide local excision (WLE) aims to remove the primary site, residual tumour and microsatellites, and so reduce local recurrence. Recommended margins are measured clinically from the edge of the lesion or the biopsy scar at the time of surgery, not from the pathological margin. The excision is carried down to, but not usually through, the deep fascia; removing the fascia does not improve outcome, except where the tumour is very thick and close to it.`,
      subsections: [
        {
          title: `Recommended clinical margins`,
          content: `| Breslow thickness | Recommended clinical margin |
|---|---|
| In situ | 0.5–1.0 cm (lentigo maligna often needs more, or staged excision) |
| Up to 1.0 mm | 1 cm |
| More than 1.0 mm up to 2.0 mm | 1–2 cm |
| More than 2.0 mm up to 4.0 mm | 2 cm |
| More than 4.0 mm | 2 cm |

These are the margins of the United States National Comprehensive Cancer Network (NCCN) guidelines; the British Association of Dermatologists and Australian guidelines are similar, with minor differences in wording for the 1–2 mm group. Several randomised trials established that margins larger than 2 cm do not improve survival and that narrower margins are safe for thin melanoma: the World Health Organization trial (1 cm against 3 cm for melanomas up to 2 mm), the Intergroup Melanoma Surgical Trial comparing 2 cm and 4 cm for melanomas of 1–4 mm, and Swedish and French trials comparing 2 cm with 5 cm. The British trial of 1 cm versus 3 cm in melanomas thicker than 2 mm (Thomas and colleagues) showed more locoregional recurrence with 1 cm, and its long-term follow-up (Hayes and colleagues, 2016) also showed slightly worse melanoma-specific survival with the 1 cm margin. This underpins the advice that thick melanomas should not be excised with a margin of only 1 cm. No trial has shown any survival benefit from margins wider than 2 cm, and whether 1 cm is as safe as 2 cm for melanomas thicker than 1 mm is the question of the ongoing MelMarT-II trial.

Where anatomy prevents the ideal margin, for example close to the eyelid, nose or ear, a smaller margin can be accepted after discussion, with clear histological margins as the minimum standard.`,
        },
        {
          title: `Operative technique and timing`,
          content: `1. Mark the margin around the lesion or scar with a ruler before infiltrating local anaesthetic, because infiltration distorts the skin.
2. Design an ellipse with a length of about three times its width, oriented along the limb axis or along skin tension lines, to allow primary closure.
3. Excise vertically down to the deep fascia, keeping the full thickness of subcutaneous fat.
4. Orient the specimen with a suture for the pathologist.
5. Close primarily if possible; otherwise use a split-thickness or full-thickness skin graft or a local flap.
6. When sentinel node biopsy is planned, perform it before or at the same operation as the WLE, so that the lymphatic channels from the primary site are intact when the tracer is injected.
7. Defer complex local flap reconstruction until histological margins are confirmed clear, or use a skin graft first, because rotating tissue over an incompletely excised tumour can bury residual disease and make re-excision difficult.`,
        },
        {
          title: `Face, scalp and lentigo maligna`,
          content: `Lentigo maligna and lentigo maligna melanoma on chronically sun-damaged facial skin have ill-defined margins with subclinical spread of atypical melanocytes along adnexal structures. Standard 5 mm margins fail in a significant proportion. Options include:

- Staged excision with complete margin assessment (the "square" or "spaghetti" technique, or slow Mohs surgery with permanent sections), with reconstruction delayed until clear margins are confirmed.
- Wider margins where anatomy allows.
- Topical imiquimod or radiotherapy for elderly patients with in situ disease who cannot undergo surgery, accepting a higher recurrence rate.

On the face and scalp, local flaps (advancement, rotation, transposition) and full-thickness grafts give the best cosmetic results once margins are known. Desmoplastic melanoma has a strong tendency to perineural spread and local recurrence, and adjuvant radiotherapy to the primary site may be considered when margins are narrow or there is extensive neurotropism.`,
        },
        {
          title: `The sole of the foot`,
          content: `Plantar melanoma is the commonest presentation in Nigeria. The principles are:

- Excise with the recommended margin down to the plantar fascia; include the fascia if the tumour is deep or the margin is close.
- Reconstruct the weight-bearing heel and forefoot with durable tissue. A split-skin graft on a well-vascularised bed is acceptable on non-weight-bearing areas and often on the midfoot arch, and it allows early detection of local recurrence. For the weight-bearing heel, the **medial plantar artery flap** (instep flap) provides glabrous, sensate skin of similar quality. Larger defects may need free tissue transfer where expertise exists.
- Plan for offloading, footwear modification and follow-up of the graft or flap for ulceration.
- Amputation (ray, transmetatarsal or below-knee) is not required for most plantar melanomas and does not improve survival compared with adequate WLE; it is reserved for tumours involving the toes or deep structures, for extensive fungating disease where limb salvage is impossible, or for palliation of a foul, bleeding, infected tumour.`,
        },
        {
          title: `Subungual melanoma and the digit`,
          content: `Traditional teaching was amputation of the digit proximal to the lesion. Current practice is more conservative:

- **Subungual melanoma in situ** may be treated by complete excision of the nail apparatus (nail plate, matrix, bed and folds) down to the periosteum, with a full-thickness skin graft. This preserves digit length and function.
- Some specialist centres now extend this functional nail-unit excision to selected thin invasive subungual melanomas; the evidence comes from retrospective series only, so this should be a specialist, multidisciplinary decision rather than routine practice.
- **Invasive subungual melanoma** is usually treated by amputation at the level that gives a clear margin while keeping as much function as possible: for a finger, typically through the distal interphalangeal joint or the middle phalanx; for the thumb, through the interphalangeal joint or proximal phalanx, preserving length for pinch; for the great toe, through the interphalangeal or metatarsophalangeal joint. Ray amputation or more proximal amputation does not improve survival.
- Sentinel node biopsy follows the same indications as for other sites.

Patients from cultures in which loss of a digit carries stigma need careful explanation; the cost of delay is the loss of the limb or the life.`,
        },
      ],
    },
    {
      title: `Sentinel Lymph Node Biopsy`,
      content: `The regional lymph nodes are the commonest first site of metastasis. Sentinel lymph node biopsy (SLNB) is a minimally invasive staging procedure that identifies microscopic nodal metastasis in clinically node-negative patients. The status of the sentinel node is the single most powerful prognostic factor in clinically localised melanoma, and it determines eligibility for adjuvant systemic therapy. Elective lymph node dissection of clinically normal basins, practised in the past, is no longer performed, because trials showed no overall survival benefit and it subjected most patients, whose nodes were negative, to needless morbidity.`,
      subsections: [
        {
          title: `Indications`,
          content: `| Primary tumour | Recommendation (NCCN and ASCO–SSO guidance, summarised) |
|---|---|
| T1a (less than 0.8 mm, not ulcerated) | Not generally recommended; risk of a positive node is low (under about 5%) |
| T1b (0.8–1.0 mm, or less than 0.8 mm with ulceration) | Discuss and consider; risk of positive node about 5–10% |
| T2 and T3 (more than 1.0 mm up to 4.0 mm) | Recommended |
| T4 (more than 4.0 mm) | Recommended for staging and prognosis, and for eligibility for adjuvant therapy |
| Clinically or radiologically involved nodes | Not indicated; confirm by FNA and proceed to therapeutic management |
| Distant metastases | Not indicated |

The decision always involves the patient: SLNB is a staging operation whose main benefits are accurate prognosis, selection for adjuvant therapy and regional control, rather than a direct gain in overall survival. Adverse features in a thin melanoma, such as a high mitotic rate, lymphovascular invasion or young age, may tip the balance towards offering it.`,
        },
        {
          title: `Technique`,
          content: `1. **Preoperative lymphoscintigraphy**: technetium-99m labelled colloid is injected intradermally at two to four points around the primary or biopsy scar, usually on the day before or the morning of surgery. Dynamic and static images show the lymphatic channels and the sentinel node or nodes, which are marked on the skin. Lymphoscintigraphy is essential for trunk, head and neck primaries, which may drain to several basins or to unexpected sites such as interval (in-transit) nodes or the contralateral side.
2. **Blue dye**: patent blue V or isosulfan blue, about 0.5–1 mL, is injected intradermally around the primary site in theatre about 5–15 minutes before the incision. It stains the afferent lymphatics and the sentinel node blue.
3. A **hand-held gamma probe** is used to localise the node through the skin and guide a small incision placed so that it can be excised in any later dissection.
4. All nodes that are blue, radioactive above a set threshold (commonly any node with counts of 10% or more of the hottest node, "the 10% rule") or clinically suspicious are removed.
5. The basin is rechecked with the probe for residual activity.
6. The WLE of the primary is then performed, usually at the same sitting.
7. The node is examined by serial sectioning with haematoxylin and eosin staining and immunohistochemistry, because deposits are often tiny.

Identification rates with combined radiocolloid and blue dye exceed 95% in experienced hands. Blue dye alone gives lower identification rates and is more operator-dependent. Complications include seroma, wound infection, lymphoedema (much less than after full dissection), blue discolouration of the skin for weeks, blue urine, interference with pulse oximetry and, rarely, anaphylaxis to the dye.`,
        },
        {
          title: `The evidence: MSLT-I`,
          content: `The first Multicenter Selective Lymphadenectomy Trial (MSLT-I) randomised patients with clinically localised primary melanoma to WLE with nodal observation, with lymphadenectomy only if nodes later became palpable, or to WLE with SLNB and immediate completion dissection if the sentinel node was positive. The final report, published by Morton and colleagues in 2014, showed:

- SLNB gave accurate prognostic information; sentinel node status was the strongest predictor of survival.
- In intermediate-thickness melanoma (1.2–3.5 mm), SLNB-based management improved 10-year disease-free survival.
- There was no significant difference in overall melanoma-specific survival in the whole population.
- In the subgroup of intermediate-thickness patients with nodal metastases, early treatment of the microscopic disease found at SLNB was associated with better distant disease-free and melanoma-specific survival than delayed treatment of clinically palpable nodes. This was a subgroup analysis and should be quoted with that caveat.

The trial also showed that patients who are observed and later develop palpable nodes carry a greater tumour burden and need a more extensive operation, with more morbidity.`,
        },
        {
          title: `Positive sentinel node: MSLT-II and DeCOG-SLT`,
          content: `For many years a positive sentinel node was followed routinely by completion lymph node dissection (CLND). Two randomised trials changed this.

- **DeCOG-SLT** (Leiter and colleagues, published in 2016) randomised sentinel node positive patients to CLND or observation and found no difference in distant metastasis-free or overall survival.
- **MSLT-II** (Faries and colleagues, published in 2017) randomised nearly 2,000 sentinel node positive patients to immediate CLND or to nodal observation with regular ultrasound. Melanoma-specific survival was the same in both arms. CLND gave better regional disease control and more accurate staging, because additional non-sentinel nodes were positive in a minority, but at the cost of substantially more lymphoedema.

The current standard for most sentinel node positive patients is therefore **active nodal surveillance**, with clinical examination and nodal ultrasound every 4–6 months for the first two years and then less often, together with consideration of adjuvant systemic therapy. CLND remains an option for selected patients, for instance when reliable ultrasound surveillance is not possible, when there is extensive nodal tumour burden or extranodal extension in the sentinel node, or for some head and neck primaries; this is a judgement shared with the multidisciplinary team and the patient.

This change has a direct implication for Nigerian practice: surveillance after a positive sentinel node depends on a skilled sonographer and a patient who returns reliably. Where neither can be assured, the surgeon may reasonably choose CLND.`,
        },
      ],
    },
    {
      title: `Therapeutic Lymph Node Dissection`,
      content: `Therapeutic lymph node dissection (TLND) is performed for clinically evident nodal metastases, confirmed by FNA or core biopsy, in a patient without distant disease, and for nodal recurrence during surveillance. In many African centres this is the commonest nodal operation for melanoma, because most patients present with palpable groin nodes. The aim is regional control and, for some patients, cure; a properly performed dissection removes all nodal tissue in the basin en bloc, not simply the palpable nodes.`,
      subsections: [
        {
          title: `Axillary dissection`,
          content: `For melanoma of the upper limb and upper trunk, axillary dissection should clear levels I, II and III, that is, the nodes lateral to, behind and medial to pectoralis minor, up to the apex of the axilla. Pectoralis minor may be divided or retracted to reach level III.

Structures to preserve:

- The axillary vein, which forms the upper limit of the dissection.
- The long thoracic nerve on the chest wall (injury gives winging of the scapula).
- The thoracodorsal neurovascular bundle supplying latissimus dorsi.
- The medial pectoral nerve.
- The intercostobrachial nerve where it is not involved; its division causes numbness of the inner upper arm.

Suction drains are left until output falls. Seroma, wound infection, shoulder stiffness and lymphoedema of the arm are the main complications.`,
        },
        {
          title: `Inguinal and ilioinguinal dissection`,
          content: `For lower limb and lower trunk melanoma, the options are:

- **Superficial (inguinofemoral) dissection**: removal of the nodes in the femoral triangle, bounded by the inguinal ligament above, sartorius laterally and adductor longus medially, including the node of Cloquet at the femoral canal.
- **Ilioinguinal (deep, or combined) dissection**: superficial dissection plus removal of the external iliac, and usually the obturator and common iliac, nodes through an extraperitoneal approach.

Deep dissection is indicated when there is imaging evidence of pelvic node disease, when the Cloquet node is positive on frozen section (in centres that use it), or, in the view of many surgeons, when there is bulky or multiple superficial nodal disease. Guidelines differ on routine deep dissection; it adds morbidity, so the decision should be based on imaging and tumour burden.

Key operative steps include a skin incision or ellipse that excises any skin tethered to the nodes, raising thin skin flaps while preserving their blood supply, ligating lymphatics carefully, skeletonising the femoral vessels, and transposing the sartorius muscle over the femoral vessels to protect them if the skin flaps break down. Closed suction drainage is used.

Complications are common and the patient should be warned: wound infection, skin flap necrosis and dehiscence, seroma and lymphocele, chronic lymphoedema of the leg, femoral nerve or lateral cutaneous nerve of thigh injury, and deep vein thrombosis. In Nigerian practice, wound breakdown after groin dissection is frequent, especially after fungating nodes, and good flap design, nutrition, antibiotic prophylaxis and careful drain management are vital.`,
        },
        {
          title: `Neck and parotid dissection`,
          content: `Head and neck melanoma drains unpredictably, and lymphoscintigraphy frequently shows drainage to several levels, to both sides, or to the parotid. For clinically involved neck nodes, a comprehensive neck dissection (modified radical, preserving the spinal accessory nerve, internal jugular vein and sternocleidomastoid where uninvolved) is standard, with the levels tailored to the site of the primary:

- Anterior scalp, forehead, face and ear: superficial parotidectomy with dissection of levels I–III and often more.
- Posterior scalp and neck: levels II–V, including the suboccipital and postauricular nodes.

Superficial parotidectomy requires identification and preservation of the facial nerve trunk and branches. The spinal accessory nerve and the marginal mandibular branch of the facial nerve are at particular risk in neck dissection.`,
        },
        {
          title: `Adjuvant radiotherapy to the nodal basin`,
          content: `The randomised TROG 02.01/ANZMTG 01.02 trial showed that adjuvant radiotherapy to the nodal basin after TLND in patients at high risk of regional relapse (for example extranodal extension, multiple involved nodes or large nodes) reduced regional recurrence but did not improve relapse-free or overall survival, and it increased lymphoedema, particularly in the groin. With effective adjuvant systemic therapy now available, nodal radiotherapy is used selectively, most often for the head and neck or where systemic therapy is not possible, and its role should be decided by the multidisciplinary team.`,
        },
      ],
    },
    {
      title: `Recurrent, In-transit and Metastatic Disease`,
      content: `Local recurrence, satellite and in-transit metastases represent lymphatic spread between the primary and the regional nodes. They carry a prognosis similar to nodal disease and are staged as N1c to N3c. Every patient with such recurrence needs restaging, because a significant proportion have occult distant disease.`,
      subsections: [
        {
          title: `Local recurrence and in-transit disease`,
          content: `| Situation | Options |
|---|---|
| Isolated local recurrence or a few in-transit nodules | Surgical excision to clear margins (wide margins are not required); consider SLNB if nodes not previously assessed |
| Multiple small cutaneous nodules | Intralesional therapy such as talimogene laherparepvec (T-VEC), an oncolytic herpes virus; electrochemotherapy with bleomycin; laser ablation; topical imiquimod for very superficial deposits |
| Extensive limb disease | Isolated limb perfusion (ILP) with melphalan, often with hyperthermia, via cannulation of the main limb artery and vein with a tourniquet and a heart–lung pump; or isolated limb infusion (ILI), a simpler percutaneous low-flow technique |
| Any of the above with available access | Systemic immunotherapy, which is increasingly used first, because in-transit disease often signals systemic spread |
| Unresectable, symptomatic disease where other options are unavailable | Palliative radiotherapy; palliative amputation for a fungating, bleeding or infected limb that cannot be controlled |

ILP and ILI deliver high drug concentrations to the limb with little systemic toxicity, and produce high response rates, including complete responses, but they need specialist teams and are not available in most of West Africa.`,
        },
        {
          title: `Distant metastases and the place of surgery`,
          content: `Stage IV melanoma was once almost uniformly fatal within a year. Immunotherapy has changed this, and a proportion of patients with metastatic disease now achieve durable, possibly curative, responses. Surgery still has defined roles:

- **Metastasectomy** for a solitary or limited number of metastases, particularly in skin, soft tissue, distant nodes, lung, adrenal or small bowel, in carefully selected patients with a long disease-free interval and stable disease on systemic therapy. Resection of residual disease after a good response to immunotherapy is increasingly common.
- **Palliative surgery**: small bowel metastases are a classic cause of intussusception, obstruction or occult bleeding and anaemia, and resection gives good palliation; excision of painful, bleeding or fungating deposits.
- **Brain metastases**: stereotactic radiosurgery or surgical resection for a limited number of lesions, combined with systemic therapy; combination immunotherapy has meaningful activity in asymptomatic brain metastases.

Decisions about stage IV surgery should always be made by a multidisciplinary team, because the alternatives and sequences are now numerous.`,
        },
        {
          title: `Unknown primary and mucosal melanoma`,
          content: `About 2–5% of patients present with nodal or distant melanoma with no detectable primary, presumed to have regressed. They should have a full skin, eye, mucosal and nail examination. Their prognosis stage for stage is similar to, or slightly better than, that of patients with a known primary, and they are treated in the same way, for example TLND for isolated nodal disease.

Mucosal melanomas (sinonasal, oral, anorectal, vulvovaginal) present late and have a poor prognosis. For anorectal melanoma, wide local excision with clear margins is generally preferred to abdominoperineal resection when technically feasible, because the more radical operation does not improve survival; abdominoperineal resection is reserved for tumours that cannot otherwise be excised or for palliation. Mucosal melanoma needs specialist multidisciplinary care.`,
        },
      ],
    },
    {
      title: `Systemic Therapy and Radiotherapy`,
      content: `The surgeon needs to know enough about modern systemic therapy to refer correctly and to understand how it changes surgical decisions. Before 2011, chemotherapy with dacarbazine was the standard for metastatic melanoma, with response rates of roughly 10–20% and no proven survival benefit. Immune checkpoint inhibitors and BRAF/MEK targeted therapy have since transformed outcomes in both the metastatic and adjuvant settings.`,
      subsections: [
        {
          title: `Classes of systemic therapy`,
          content: `| Class | Agents | Mechanism and notes |
|---|---|---|
| Anti-PD-1 antibodies | Pembrolizumab, nivolumab | Release the PD-1 brake on T cells; backbone of adjuvant and metastatic treatment |
| Anti-CTLA-4 antibody | Ipilimumab | Combined with nivolumab in metastatic disease gives higher response rates but substantially more severe toxicity |
| Anti-LAG-3 antibody | Relatlimab (with nivolumab) | Fixed-dose combination for advanced disease |
| BRAF and MEK inhibitors | Dabrafenib with trametinib; encorafenib with binimetinib; vemurafenib with cobimetinib | Only for BRAF V600 mutant tumours; rapid responses, but resistance develops in many patients |
| Oncolytic virus | Talimogene laherparepvec | Intralesional injection for unresectable cutaneous and nodal disease |
| Chemotherapy | Dacarbazine, temozolomide | Now used mainly where newer agents are unavailable |

Immune-related adverse events, such as colitis, hepatitis, pneumonitis, thyroiditis, hypophysitis and adrenal insufficiency, can be life-threatening and may present to surgeons as abdominal pain or diarrhoea. A patient on immunotherapy with severe diarrhoea should be assumed to have immune colitis, needing corticosteroids, rather than an infective or surgical cause until proven otherwise.`,
        },
        {
          title: `Adjuvant therapy`,
          content: `Adjuvant therapy is offered after complete resection to patients at high risk of recurrence.

| Setting | Evidence (trial) | Regimen commonly used |
|---|---|---|
| Resected stage III | KEYNOTE-054 (pembrolizumab against placebo) | Pembrolizumab 200 mg IV every 3 weeks, or 400 mg IV every 6 weeks, for 1 year |
| Resected stage IIIB–IV | CheckMate 238 (nivolumab against ipilimumab) | Nivolumab 240 mg IV every 2 weeks, or 480 mg IV every 4 weeks, for 1 year |
| Resected stage III, BRAF V600 mutant | COMBI-AD (dabrafenib plus trametinib against placebo) | Dabrafenib 150 mg orally twice daily with trametinib 2 mg orally once daily for 12 months |
| Resected stage IIB and IIC | KEYNOTE-716 and CheckMate 76K | Pembrolizumab or nivolumab for 1 year |

These trials showed improved relapse-free survival. Overall survival benefit from adjuvant anti-PD-1 therapy has been harder to demonstrate, partly because patients who relapse receive effective therapy then. Patients should know this when weighing a year of treatment and its toxicity.`,
        },
        {
          title: `Neoadjuvant therapy`,
          content: `For patients with clinically detectable, resectable stage III disease, the sequence is changing. The SWOG S1801 trial (Patel and colleagues, 2023) randomised patients to three doses of pembrolizumab before surgery followed by adjuvant pembrolizumab, or to surgery followed by adjuvant pembrolizumab, and showed significantly better event-free survival with the neoadjuvant approach. The NADINA trial (2024) showed better event-free survival with neoadjuvant ipilimumab plus nivolumab followed by response-adapted surgery than with surgery and adjuvant nivolumab. Neoadjuvant immunotherapy is now a recommended option in leading guidelines for clinically node-positive disease.

The practical lesson for the surgeon: a patient with palpable, biopsy-proven nodal melanoma should be discussed by a multidisciplinary team before node dissection, where access to immunotherapy exists, because the best outcome may come from treatment before the operation. Where immunotherapy is not accessible, upfront TLND remains the standard.`,
        },
        {
          title: `Radiotherapy`,
          content: `Melanoma was once regarded as radioresistant, but radiotherapy is useful in several settings:

- Primary treatment of lentigo maligna in elderly patients unfit for surgery.
- Adjuvant treatment of the primary site in desmoplastic melanoma with close margins or neurotropism.
- Adjuvant nodal basin treatment in selected high-risk cases, accepting more lymphoedema without survival benefit.
- Stereotactic radiosurgery for brain metastases.
- Palliation of painful bone metastases, bleeding or fungating lesions, and spinal cord compression.`,
        },
      ],
    },
    {
      title: `Follow-up, Prognosis and Prevention`,
      content: `Follow-up aims to detect recurrence and new primary melanomas early, to manage the late effects of treatment, and to support the patient. Most recurrences occur in the first 2–3 years, but late recurrence after 10 years is well recognised in melanoma.`,
      subsections: [
        {
          title: `Follow-up schedule`,
          content: `Schedules vary between guidelines, and none has been shown by randomised trial to improve survival; the MELFO trial found that a less frequent schedule of visits for stage IB–IIC disease was safe. A reasonable pattern is:

| Stage | Clinical review | Imaging |
|---|---|---|
| 0 (in situ) | Single review and teaching of self-examination; annual skin check | None |
| IA–IIA | Every 6–12 months for 5 years, then annually as indicated | None routinely |
| IIB–IIC | Every 3–6 months for 2–3 years, then every 6–12 months to 5 years | Consider periodic cross-sectional imaging |
| III | Every 3–6 months for 2–3 years, then every 6–12 months to 5 years; nodal ultrasound for those under surveillance after a positive sentinel node | Periodic CT or PET-CT, and brain MRI for higher-risk substages |
| IV (no evidence of disease) | As for stage III, guided by the oncologist | Regular imaging |

Each visit includes history, total skin examination, palpation of the scar and the in-transit route, and examination of all node basins. Patients are taught monthly self-examination of skin and nodes, sun protection (relevant mainly to fair-skinned and albino patients), and to report new lumps or changing lesions without waiting for their appointment.`,
        },
        {
          title: `Prognostic factors`,
          content: `The main determinants of survival are:

1. Breslow thickness.
2. Ulceration.
3. Regional node status, including the number of involved nodes and whether they were occult or clinically detected.
4. Presence of satellite, microsatellite or in-transit metastases.
5. Site of distant metastases and serum LDH in stage IV.
6. Mitotic rate.
7. Age (older patients fare worse), sex (men fare worse) and anatomical site: acral, head and neck and mucosal sites carry a worse prognosis than limb sites.

The poorer outcome of melanoma in African patients is explained mostly by late stage and thick, ulcerated tumours at presentation, together with limited access to systemic therapy, rather than by intrinsically different biology alone.`,
        },
        {
          title: `Prevention and early detection`,
          content: `Primary prevention by sun protection has proven value in fair-skinned populations and is essential for persons with albinism, who should use protective clothing, broad-brimmed hats and sunscreen from childhood. For the majority acral melanoma in Nigeria, prevention is not possible, so the realistic target is secondary prevention: earlier diagnosis. Practical measures include teaching health workers and the public that a pigmented or non-healing lesion of the sole, palm or nail must be biopsied; examining the feet of every patient at clinic; ensuring that any excised "ulcer" or "pyogenic granuloma" is sent for histology; and establishing fast referral pathways between general practitioners, dermatology and surgery.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-limited Practice`,
      content: `Several groups need adaptation of the standard approach, and the realities of a Nigerian teaching hospital require a pragmatic version of the international pathway that keeps its most important elements.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Melanoma is rare before puberty. It may arise in a large or giant congenital melanocytic naevus, sometimes deep within the dermis or subcutis, and patients with large naevi with many satellite naevi are at risk of neurocutaneous melanosis. Childhood melanoma often looks amelanotic and nodular and is easily mistaken for a pyogenic granuloma or a Spitz naevus. Distinguishing atypical Spitz tumours from spitzoid melanoma is one of the hardest problems in dermatopathology, and expert review is essential. Children with melanoma tend to have a high rate of sentinel node positivity but a comparatively good survival. Management follows adult principles, with paediatric oncology involvement.`,
        },
        {
          title: `Pregnancy`,
          content: `Melanoma is among the cancers most often diagnosed in pregnancy, and it is the malignancy that most commonly metastasises to the placenta and fetus, although this is rare. Current evidence suggests that pregnancy does not worsen prognosis stage for stage. Management principles:

- Do not delay biopsy of a suspicious lesion; naevi can darken in pregnancy, but a changing lesion still needs histology.
- WLE can be performed under local anaesthesia at any trimester.
- SLNB can be performed with technetium-99m colloid alone, which delivers a very small fetal radiation dose; blue dye is generally avoided because of the risk of maternal anaphylaxis. Some surgeons defer SLNB until after delivery when the primary is excised and the timing is close.
- CT is minimised; MRI without gadolinium and ultrasound are preferred for staging.
- Immunotherapy and targeted therapy are generally avoided in pregnancy; decisions about advanced disease need joint oncology and obstetric care.
- The placenta should be sent for histological examination in women with metastatic disease.`,
        },
        {
          title: `The elderly and the frail`,
          content: `Elderly patients more often have lentigo maligna melanoma on the face and thick nodular tumours. Comorbidity and life expectancy influence decisions about SLNB, node dissection and adjuvant therapy. WLE under local anaesthesia is almost always possible, and radiotherapy or imiquimod are alternatives for in situ disease in those unfit for surgery. Immunotherapy is effective in older patients, and age alone is not a contraindication.`,
        },
        {
          title: `A pragmatic Nigerian pathway`,
          content: `The following pathway keeps the essentials of best practice within what is available in most Nigerian tertiary centres:

1. Biopsy every suspicious acral, nail or pigmented lesion early, using excision biopsy for small lesions and incisional biopsy for large ones.
2. Insist on a complete histology report with Breslow thickness and ulceration; send tissue to a centre with immunohistochemistry where the diagnosis is uncertain.
3. Stage clinically, confirm palpable nodes by FNA, and obtain at least a chest radiograph and abdominal ultrasound; obtain CT before major nodal surgery where affordable.
4. Perform WLE with the correct margin, and reconstruct plantar defects with a split-skin graft or a medial plantar flap rather than amputating.
5. For clinically node-negative T2–T4 disease, offer SLNB where lymphoscintigraphy exists. Where it does not, the options are blue-dye-only SLNB by an experienced surgeon (accepting a lower identification rate), close nodal surveillance by clinical examination and ultrasound, or referral to a centre with nuclear medicine. Elective dissection of a normal basin is not recommended.
6. For clinically involved nodes without distant disease, perform a complete TLND with careful flap design and wound care; deep groin dissection when imaging shows pelvic nodes.
7. Discuss every stage III and IV patient in a multidisciplinary tumour board; request BRAF testing where possible; seek access to immunotherapy through institutional, insurance or manufacturer programmes; use dacarbazine or palliative radiotherapy where nothing else is available, with honest discussion of its limited benefit.
8. Provide palliative care early for incurable disease, including management of fungating wounds, pain and bleeding, and the option of palliative amputation for an uncontrollable limb.
9. Keep a departmental melanoma register; good local data are the basis for improving outcomes and for planning services.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Melanoma causes most skin cancer deaths; its behaviour is governed by depth of invasion (Breslow thickness) far more than by surface size.`,
    `In Nigeria and West Africa melanoma is uncommon, not UV-driven, mostly acral lentiginous on the sole, palm and nail, and usually presents late with thick, ulcerated tumours and nodal disease.`,
    `Any non-healing, heaped-up or pigmented lesion on the sole, palm or nail bed is a melanoma until histology proves otherwise; always send excised "pyogenic granulomas" and ulcers for histology.`,
    `Excision biopsy with a 1–3 mm margin, oriented along the limb axis, is preferred; incisional or punch biopsy is acceptable for large or sensitive-site lesions; superficial shave biopsy is avoided.`,
    `AJCC eighth edition: T1a is less than 0.8 mm without ulceration; T1b is less than 0.8 mm with ulceration or 0.8–1.0 mm; mitotic rate no longer defines T1; LDH is a suffix to every M category.`,
    `Clinical excision margins: in situ 0.5–1 cm; up to 1 mm, 1 cm; more than 1 mm up to 2 mm, 1–2 cm; more than 2 mm, 2 cm; wider margins do not improve survival.`,
    `SLNB is recommended for T2 and thicker melanomas and considered for T1b; it gives the most powerful prognostic information and determines eligibility for adjuvant therapy.`,
    `MSLT-II and DeCOG-SLT showed that completion node dissection after a positive sentinel node does not improve melanoma-specific survival; ultrasound surveillance is now standard for most.`,
    `Clinically involved nodes without distant disease need a complete therapeutic dissection of the basin (levels I–III in the axilla; superficial with or without deep dissection in the groin) or, where available, neoadjuvant immunotherapy first.`,
    `Adjuvant anti-PD-1 therapy (and dabrafenib plus trametinib for BRAF V600 mutant disease) improves relapse-free survival in resected stage III and high-risk stage II melanoma.`,
    `Plantar melanoma is treated by wide excision and reconstruction, not routine amputation; subungual in situ disease can be treated by nail apparatus excision, invasive disease by functional digital amputation.`,
    `Stage IIC melanoma has a worse prognosis than stage IIIA, showing that thick ulcerated primaries are high risk even with negative nodes.`,
  ],

  examTips: [
    `Know the AJCC eighth edition T thresholds (0.8, 1.0, 2.0 and 4.0 mm) and the meaning of a and b, and be ready to stage a case from a pathology report.`,
    `When asked for the most important prognostic factor in clinically localised melanoma, Breslow thickness is the classic answer for the primary; for the patient overall, sentinel node status is the strongest predictor.`,
    `Examiners in West Africa expect you to describe acral lentiginous melanoma on the sole as the typical local presentation, and to discuss late presentation and its causes.`,
    `Quote the trials accurately: MSLT-I (SLNB staging value, no overall survival gain), MSLT-II (no survival gain from completion dissection), KEYNOTE-054 and COMBI-AD (adjuvant relapse-free survival), SWOG S1801 (neoadjuvant benefit).`,
    `In a clinical case, always examine the in-transit route, all node basins, the liver and the chest, and mention FNA of palpable nodes before planning dissection.`,
    `Describe Hutchinson sign and the ABCDEF rule for subungual melanoma, and distinguish subungual haematoma by its history and distal migration with nail growth.`,
    `For the groin, know the boundaries of the femoral triangle, the node of Cloquet, the indications for ilioinguinal dissection and the role of sartorius transposition.`,
  ],

  clinicalPearls: [
    `Measure and mark the WLE margin before infiltrating local anaesthetic, because infiltration distorts the skin and shrinks the apparent margin.`,
    `Perform sentinel node mapping before or at the same time as WLE; a wide excision closed with a large flap first can redirect lymphatic drainage and make mapping unreliable.`,
    `Do not rotate a local flap over a melanoma excision until margins are proven clear; use a graft or delay reconstruction.`,
    `A single broad, darkening or blurred pigmented band in one nail, especially of the thumb or great toe, needs a matrix biopsy; multiple narrow bands in dark-skinned people are usually benign.`,
    `Small bowel metastasis from melanoma is a classic cause of unexplained anaemia, intussusception or obstruction in a patient with a past history of melanoma.`,
    `Severe diarrhoea in a patient receiving immunotherapy is immune colitis until proven otherwise; delay in starting corticosteroids can lead to perforation and death.`,
    `In pregnancy, use radiocolloid alone for sentinel node mapping and avoid blue dye.`,
    `After groin dissection, wound breakdown is common; place incisions so that skin overlying fixed nodes is excised and sartorius covers the femoral vessels.`,
  ],

  commonMistakes: [
    `Treating a plantar melanoma for months as a chronic ulcer, wart, fungal infection or pyogenic granuloma, or excising a "granuloma" and discarding the specimen without histology.`,
    `Taking a superficial shave biopsy that transects the tumour base, so that Breslow thickness cannot be measured and the patient is understaged.`,
    `Excising the primary with a 2–3 cm margin and a large flap before the diagnosis is known, which disrupts lymphatic drainage before sentinel node mapping.`,
    `Performing SLNB in a patient with clinically palpable nodes instead of confirming them by FNA and proceeding to therapeutic management.`,
    `Removing only the palpable nodes ("node picking") instead of performing a complete dissection of the basin.`,
    `Amputating the foot or leg for a plantar melanoma that could be treated by wide excision and grafting, or amputating a digit more proximally than oncological principles require.`,
    `Embarking on a morbid groin dissection without staging the chest, abdomen and pelvis, and missing distant metastases.`,
    `Assuming that thin melanoma or negative nodes mean no follow-up is needed; new primaries and late recurrences occur.`,
  ],

  references: [
    `Gershenwald JE, Scolyer RA, Hess KR, et al. Melanoma staging: evidence-based changes in the American Joint Committee on Cancer eighth edition cancer staging manual. CA Cancer J Clin. 2017;67(6):472–492.`,
    `Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Melanoma: Cutaneous. Plymouth Meeting, PA: NCCN; current version.`,
    `Morton DL, Thompson JF, Cochran AJ, et al. Final trial report of sentinel-node biopsy versus nodal observation in melanoma. N Engl J Med. 2014;370(7):599–609.`,
    `Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med. 2017;376(23):2211–2222.`,
    `Leiter U, Stadler R, Mauch C, et al. Complete lymph node dissection versus no dissection in patients with sentinel lymph node biopsy positive melanoma (DeCOG-SLT): a multicentre, randomised, phase 3 trial. Lancet Oncol. 2016;17(6):757–767.`,
    `Wong SL, Faries MB, Kennedy EB, et al. Sentinel lymph node biopsy and management of regional lymph nodes in melanoma: American Society of Clinical Oncology and Society of Surgical Oncology clinical practice guideline update. J Clin Oncol. 2018;36(4):399–413.`,
    `Eggermont AMM, Blank CU, Mandala M, et al. Adjuvant pembrolizumab versus placebo in resected stage III melanoma. N Engl J Med. 2018;378(19):1789–1801.`,
    `Long GV, Hauschild A, Santinami M, et al. Adjuvant dabrafenib plus trametinib in stage III BRAF-mutated melanoma. N Engl J Med. 2017;377(19):1813–1823.`,
    `Patel SP, Othus M, Chen Y, et al. Neoadjuvant–adjuvant or adjuvant-only pembrolizumab in advanced melanoma. N Engl J Med. 2023;388(9):813–823.`,
    `Hayes AJ, Maynard L, Coombes G, et al. Wide versus narrow excision margins for high-risk, primary cutaneous melanomas: long-term follow-up of survival in a randomised trial. Lancet Oncol. 2016;17(2):184–192.`,
    `Blank CU, Lucas MW, Scolyer RA, et al. Neoadjuvant nivolumab and ipilimumab in resectable stage III melanoma. N Engl J Med. 2024;391(18):1696–1708.`,
    `National Institute for Health and Care Excellence. Melanoma: assessment and management (NG14). London: NICE; 2015, updated 2022.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old farmer from Nsukka has had a painless "sore" on the sole of his right heel for 14 months. It has been treated with antibiotics and traditional dressings. It is now a 4 cm friable, partly black, heaped-up ulcerated mass that bleeds on contact. There are no palpable groin nodes. What is the most appropriate next step?`,
      options: [
        `Continue dressings and review in 6 weeks after a course of antibiotics`,
        `Incisional or punch biopsy from the edge of the lesion for histology`,
        `Below-knee amputation to achieve local control`,
        `Superficial shave of the exophytic part and send for culture`,
        `Wide local excision with 2 cm margins and a medial plantar flap without histology`,
      ],
      correctAnswer: 1,
      explanation: `A long-standing, heaped-up, pigmented, bleeding plantar lesion in a Nigerian adult is acral melanoma until proven otherwise; tissue diagnosis is needed first, and for a large lesion an incisional or punch biopsy of the edge is appropriate. Further dressings waste time. Amputation is neither indicated nor justified without diagnosis and staging. A superficial shave cannot measure depth and culture alone is wrong. Definitive wide excision and flap before histology risks the wrong operation and buries any residual tumour.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old woman has a 7 mm changing pigmented lesion on the posterior calf. Which biopsy is most appropriate?`,
      options: [
        `Superficial shave biopsy`,
        `Wide local excision with a 2 cm margin and split-skin graft`,
        `Fine-needle aspiration cytology`,
        `Punch biopsy of the darkest area with no further plan`,
        `Excision biopsy with a 1–3 mm margin oriented along the long axis of the leg`,
      ],
      correctAnswer: 4,
      explanation: `A small suspicious lesion should be excised completely with a narrow 1–3 mm margin and a cuff of fat, oriented longitudinally on the limb so that later wide excision is simple and lymphatic drainage is preserved for sentinel node mapping. A superficial shave may transect the base and prevent accurate Breslow measurement. Wide excision before diagnosis can disrupt lymphatic mapping and is unnecessary if the lesion is benign. FNA has no role for the primary. Punch biopsy is reserved for large or sensitive-site lesions.`,
    },
    {
      id: 'q3',
      question: `Histology of an excised back lesion reports melanoma, Breslow thickness 0.7 mm, ulceration present, mitotic rate 2 per square millimetre, margins clear. What is the AJCC eighth edition T category?`,
      options: [
        `T1a`,
        `T2a`,
        `Tis`,
        `T1b`,
        `T2b`,
      ],
      correctAnswer: 3,
      explanation: `In the AJCC eighth edition, T1b is a melanoma less than 0.8 mm thick with ulceration, or 0.8–1.0 mm with or without ulceration. This tumour is 0.7 mm and ulcerated, so it is T1b. T1a requires less than 0.8 mm without ulceration; mitotic rate no longer sub-classifies T1, so the mitotic count does not alter the category. T2 requires thickness above 1.0 mm. Tis describes melanoma confined to the epidermis.`,
    },
    {
      id: 'q4',
      question: `A 44-year-old man has an invasive melanoma of the forearm with a Breslow thickness of 1.6 mm, no ulceration. The biopsy scar is healed and there are no palpable nodes. What clinical excision margin is recommended?`,
      options: [
        `1–2 cm`,
        `0.5 cm`,
        `3 cm`,
        `4 cm`,
        `5 mm with Mohs surgery`,
      ],
      correctAnswer: 0,
      explanation: `For melanoma thicker than 1.0 mm and up to 2.0 mm, guidelines recommend a clinical margin of 1–2 cm, with the choice influenced by anatomy and closure. A 0.5 cm margin is for melanoma in situ. Margins of 3–4 cm were tested in randomised trials and gave no survival benefit over narrower margins, while increasing the need for grafts and morbidity. Mohs surgery is not a standard approach for invasive melanoma of the limb and a 5 mm margin is inadequate here.`,
    },
    {
      id: 'q5',
      question: `The same patient (forearm melanoma 1.6 mm, clinically node negative) asks whether he should have a sentinel lymph node biopsy. Which statement best describes the advice?`,
      options: [
        `It is not indicated because the tumour is less than 2 mm thick`,
        `It is indicated only if axillary ultrasound shows a suspicious node`,
        `It is recommended, mainly for accurate staging, prognosis and selection for adjuvant therapy`,
        `It should be replaced by elective axillary dissection, which improves survival`,
        `It is indicated only if the tumour is ulcerated`,
      ],
      correctAnswer: 2,
      explanation: `SLNB is recommended for T2 and thicker melanomas (above 1.0 mm). Its principal value is staging and prognosis, and it determines eligibility for adjuvant therapy; MSLT-I found no overall melanoma-specific survival gain in the whole population. There is no 2 mm threshold. A suspicious node on ultrasound should be sampled by FNA, not mapped. Elective node dissection is no longer performed. Ulceration is not required for T2 lesions.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old woman with a 2.4 mm calf melanoma has a positive sentinel node in the groin (0.4 mm deposit, no extranodal extension). CT of chest, abdomen and pelvis is normal. She lives in a city with reliable ultrasound follow-up. What is the most appropriate management of the groin?`,
      options: [
        `Nodal ultrasound surveillance with consideration of adjuvant systemic therapy`,
        `Immediate ilioinguinal lymph node dissection`,
        `Adjuvant radiotherapy to the groin`,
        `Isolated limb perfusion with melphalan`,
        `No follow-up of the groin is needed after a sentinel node biopsy`,
      ],
      correctAnswer: 0,
      explanation: `MSLT-II and DeCOG-SLT showed that immediate completion dissection after a positive sentinel node does not improve melanoma-specific survival; it improves regional control but causes more lymphoedema. For a low-volume deposit with reliable follow-up, ultrasound surveillance plus consideration of adjuvant therapy is standard. Deep dissection is not indicated. Nodal radiotherapy reduces regional relapse but adds morbidity without survival gain. Limb perfusion is for in-transit disease. Ignoring the groin after a positive node is wrong.`,
    },
    {
      id: 'q7',
      question: `A 62-year-old woman has a 4 cm ulcerated plantar melanoma and a hard 3 cm right inguinal node. FNA confirms metastatic melanoma. Which investigation should be done before planning groin surgery?`,
      options: [
        `Sentinel node lymphoscintigraphy of the right groin`,
        `Serum carcinoembryonic antigen`,
        `CT (or PET-CT) of chest, abdomen and pelvis`,
        `Bone marrow biopsy`,
        `Repeat FNA of the primary lesion`,
      ],
      correctAnswer: 2,
      explanation: `Clinically detected nodal disease is stage III and carries a high risk of distant and pelvic nodal metastasis. Cross-sectional imaging of chest, abdomen and pelvis (with brain imaging where possible) is required to exclude distant disease, which would change the plan, and to show iliac or obturator nodes, which would indicate ilioinguinal dissection. SLNB has no role when nodes are clinically involved. CEA is not a melanoma marker; LDH is. Marrow biopsy is not routine. The primary is already diagnosed.`,
    },
    {
      id: 'q8',
      question: `A 39-year-old man has a 3 mm wide, dark brown longitudinal band in the nail of his left thumb that has widened over a year. The pigment extends onto the proximal nail fold. There is no history of trauma. What is the most appropriate step?`,
      options: [
        `Reassure that nail pigmentation is normal in dark-skinned people`,
        `Treat for onychomycosis with oral terbinafine and review`,
        `Trephine to drain a subungual haematoma`,
        `Amputation of the thumb at the metacarpophalangeal joint`,
        `Nail avulsion and biopsy of the nail matrix`,
      ],
      correctAnswer: 4,
      explanation: `A single, broad, widening band on the thumb with Hutchinson sign (periungual pigment extension) fulfils several ABCDEF criteria for subungual melanoma, so the matrix must be biopsied. Multiple narrow bands in dark skin are often benign, but a single changing band is not. Antifungal therapy delays diagnosis. A haematoma follows trauma and grows out distally. Amputation before histology is unjustified, and even for invasive disease amputation is usually at the interphalangeal or proximal phalanx level.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old man has an invasive subungual melanoma of the great toe, Breslow thickness 2.5 mm, with no nodal or distant disease. What is the most appropriate surgical treatment of the primary?`,
      options: [
        `Excision of the nail apparatus only with a full-thickness skin graft`,
        `Amputation of the toe at the interphalangeal or metatarsophalangeal joint, with SLNB`,
        `Below-knee amputation`,
        `Ray amputation including the first metatarsal`,
        `Topical imiquimod`,
      ],
      correctAnswer: 1,
      explanation: `Invasive subungual melanoma is treated by a functional digital amputation that gives a clear margin while preserving as much as possible, at the interphalangeal or metatarsophalangeal joint for the great toe, and a 2.5 mm tumour warrants SLNB. Nail apparatus excision is appropriate for in situ disease. Below-knee and ray amputations are more proximal than oncology requires and do not improve survival. Imiquimod has no role in invasive melanoma.`,
    },
    {
      id: 'q10',
      question: `A 47-year-old woman has a 1.5 mm melanoma on the mid-back. Clinical examination of all node basins is normal. Which step is most important for accurate sentinel node identification?`,
      options: [
        `Injecting blue dye only, 30 minutes after the skin incision`,
        `Performing wide local excision with a rotation flap two weeks before mapping`,
        `Ultrasound of the nearest axilla alone`,
        `Preoperative lymphoscintigraphy to show all draining basins`,
        `Elective dissection of both axillae`,
      ],
      correctAnswer: 3,
      explanation: `Truncal melanomas may drain to several basins (both axillae, groins, or interval nodes), so preoperative lymphoscintigraphy with technetium-99m colloid is essential to identify every sentinel node. Blue dye is injected 5–15 minutes before incision and alone gives a lower identification rate. A flap closure before mapping disrupts lymphatics. Ultrasound of one basin cannot detect micrometastases or show drainage pattern. Elective dissection is no longer performed.`,
    },
    {
      id: 'q11',
      question: `A 72-year-old woman has a 3 by 2.5 cm irregular brown macule on the cheek that has enlarged slowly over years. Biopsy shows lentigo maligna (melanoma in situ). What is the most appropriate management?`,
      options: [
        `Excision with a 2 cm margin and immediate rotation flap`,
        `Observation, because in situ disease cannot progress`,
        `Staged excision with complete margin assessment and delayed reconstruction`,
        `Sentinel node biopsy followed by wide excision`,
        `Systemic pembrolizumab`,
      ],
      correctAnswer: 2,
      explanation: `Lentigo maligna has ill-defined subclinical spread along adnexa, so standard margins often fail; staged excision with complete margin assessment and reconstruction after clear margins is preferred. A 2 cm margin is excessive for in situ disease on the face, and an immediate flap risks burying residual tumour. Lentigo maligna can progress to invasive lentigo maligna melanoma, so observation is wrong. SLNB is not indicated for in situ disease. Systemic therapy has no role.`,
    },
    {
      id: 'q12',
      question: `A 60-year-old man has clinically involved right inguinal nodes from a plantar melanoma. CT shows two enlarged right external iliac nodes and no distant metastases. Immunotherapy is unavailable. What operation is indicated?`,
      options: [
        `Ilioinguinal (superficial and deep) lymph node dissection`,
        `Superficial inguinal dissection only`,
        `Excision of the palpable inguinal nodes only`,
        `Sentinel node biopsy of the right groin`,
        `Hip disarticulation`,
      ],
      correctAnswer: 0,
      explanation: `Imaging evidence of pelvic (external iliac) nodal disease is an indication for combined superficial and deep (ilioinguinal) dissection, removing external iliac and obturator nodes through an extraperitoneal approach. A superficial dissection would leave known disease. "Node picking" is inadequate. SLNB is not used when nodes are clinically involved. Hip disarticulation does not address the pelvic nodes and is far more morbid than necessary.`,
    },
    {
      id: 'q13',
      question: `Two weeks after a right superficial inguinal dissection for melanoma, a patient's skin flaps necrose and the wound breaks down. Which intraoperative step most protects against the gravest consequence of this complication?`,
      options: [
        `Ligation of the long saphenous vein`,
        `Division of the inguinal ligament`,
        `Excision of the node of Cloquet`,
        `Transposition of the sartorius muscle over the femoral vessels`,
        `Leaving the wound open to heal by secondary intention`,
      ],
      correctAnswer: 3,
      explanation: `When groin skin flaps break down, the exposed femoral vessels can become infected and rupture. Transposing sartorius from its origin at the anterior superior iliac spine to cover the vessels protects them. Ligating the saphenous vein does not protect the femoral artery. Dividing the inguinal ligament is part of some deep dissections but not protective. Removing the Cloquet node is staging, not protection. Leaving the wound open exposes the vessels further.`,
    },
    {
      id: 'q14',
      question: `A 45-year-old man has an excised 5.2 mm ulcerated melanoma of the thigh. Sentinel node biopsy and CT staging are negative. Which statement about his prognosis and management is most accurate?`,
      options: [
        `He has stage IIA disease with an excellent prognosis and needs no adjuvant therapy discussion`,
        `He has stage IIC disease, with a prognosis worse than many stage IIIA patients, and adjuvant anti-PD-1 therapy can be considered`,
        `He has stage IIIA disease because the primary is thick`,
        `He has stage IV disease because the tumour exceeds 4 mm`,
        `Completion inguinal dissection is required despite the negative sentinel node`,
      ],
      correctAnswer: 1,
      explanation: `A tumour thicker than 4.0 mm with ulceration is T4b, and with negative nodes this is stage IIC, whose 10-year melanoma-specific survival (about 75%) is worse than that of stage IIIA (about 88%). Adjuvant pembrolizumab or nivolumab is now an option for resected stage IIB and IIC. Stage IIA is T2b or T3a. Stage III requires regional disease; stage IV requires distant metastases. Dissection is not indicated when the sentinel node is negative.`,
    },
    {
      id: 'q15',
      question: `A 52-year-old woman with resected stage IIIB melanoma has a BRAF V600E mutation. She asks about adjuvant therapy. Which regimen is supported by randomised evidence for her?`,
      options: [
        `Dacarbazine 1000 mg/m² IV every 3 weeks for six cycles`,
        `Imatinib 400 mg orally daily for 1 year`,
        `Interferon alfa for 5 years as first choice`,
        `Vemurafenib alone for 3 months`,
        `Dabrafenib 150 mg orally twice daily with trametinib 2 mg orally once daily for 12 months`,
      ],
      correctAnswer: 4,
      explanation: `COMBI-AD showed improved relapse-free survival with 12 months of dabrafenib plus trametinib in resected stage III BRAF V600 mutant melanoma; anti-PD-1 therapy for 1 year is an equally valid alternative. Dacarbazine has no proven adjuvant benefit. Imatinib is for selected KIT-mutant advanced disease. Interferon has been superseded because of toxicity and marginal benefit. Single-agent BRAF inhibitor for 3 months is not an evidence-based adjuvant regimen.`,
    },
    {
      id: 'q16',
      question: `A 40-year-old man with biopsy-proven, clinically palpable axillary nodal melanoma and no distant disease attends a centre where immunotherapy is available. What is the most appropriate first step after staging?`,
      options: [
        `Sentinel node biopsy of the axilla`,
        `Immediate level I axillary node sampling`,
        `Axillary radiotherapy alone`,
        `Multidisciplinary discussion, including neoadjuvant immunotherapy before dissection`,
        `Observation with ultrasound every 3 months`,
      ],
      correctAnswer: 3,
      explanation: `For clinically detected, resectable stage III melanoma, SWOG S1801 and NADINA showed better event-free survival when immunotherapy is given before surgery, so a multidisciplinary discussion of neoadjuvant therapy should precede dissection where it is accessible. SLNB has no role in clinically involved nodes. Level I sampling is inadequate; a full levels I–III dissection is needed when surgery is done. Radiotherapy alone is not curative treatment. Observation of proven disease is inappropriate.`,
    },
    {
      id: 'q17',
      question: `A 66-year-old man had a calf melanoma excised 2 years ago. He now has eight small cutaneous nodules between the scar and the knee, and the groin is clinically normal. Restaging shows no distant disease. Immunotherapy is unavailable but a specialist centre offers regional therapy. Which treatment is most appropriate?`,
      options: [
        `Above-knee amputation`,
        `Isolated limb perfusion or infusion with melphalan`,
        `Excision of the nodules with 2 cm margins and grafting`,
        `Elective superficial and deep groin dissection`,
        `Systemic dacarbazine as the only option`,
      ],
      correctAnswer: 1,
      explanation: `These are multiple in-transit metastases (more than 2 cm from the primary, before the nodal basin). With no distant disease and no access to immunotherapy, isolated limb perfusion or infusion with melphalan gives high response rates with limited systemic toxicity. Amputation is reserved for uncontrollable disease. Multiple nodules cannot sensibly be excised with wide margins, and wide margins are not needed for in-transit disease. Elective dissection of a normal basin is not indicated. Dacarbazine is less effective than regional therapy here.`,
    },
    {
      id: 'q18',
      question: `A 59-year-old woman, 3 years after treatment for a stage IIIB melanoma, presents with fatigue, iron-deficiency anaemia and intermittent colicky abdominal pain. Upper endoscopy and colonoscopy are normal. What is the most likely cause?`,
      options: [
        `Small bowel metastasis from melanoma`,
        `Peptic ulcer disease`,
        `Colorectal carcinoma`,
        `Immune-related hepatitis`,
        `Iron-deficient diet`,
      ],
      correctAnswer: 0,
      explanation: `Melanoma metastasises to the small bowel more often than most cancers, causing occult bleeding, anaemia, intussusception or obstruction; colicky pain and anaemia with normal endoscopy and colonoscopy point to it. CT or capsule endoscopy and resection give good palliation. Peptic ulcer and colorectal cancer would usually be seen at endoscopy and colonoscopy. Immune hepatitis causes deranged liver tests, not colic or bleeding, and she is not on therapy. Dietary deficiency does not explain the colic.`,
    },
    {
      id: 'q19',
      question: `A patient receiving nivolumab for metastatic melanoma presents with eight watery stools a day and abdominal cramps for 4 days. He is not peritonitic and abdominal radiograph shows no free gas. What is the most appropriate initial management?`,
      options: [
        `Urgent laparotomy`,
        `Loperamide and continuation of nivolumab`,
        `Oral metronidazole alone`,
        `Total colectomy`,
        `Withhold nivolumab, exclude infection and start high-dose corticosteroids`,
      ],
      correctAnswer: 4,
      explanation: `Severe diarrhoea on checkpoint inhibitor therapy is presumed immune-related colitis. The drug is withheld, stool infection is excluded, and high-dose corticosteroids are started, with infliximab or vedolizumab if steroids fail. Surgery is reserved for perforation or failed medical therapy, so laparotomy and colectomy are not first steps. Loperamide while continuing the drug risks progression to perforation. Metronidazole alone treats an assumed infection and delays steroid therapy.`,
    },
    {
      id: 'q20',
      question: `A 29-year-old woman, 18 weeks pregnant, has a 1.4 mm melanoma excised from the shoulder. She wants staging. Which approach is most appropriate?`,
      options: [
        `Termination of pregnancy before any further treatment`,
        `Sentinel node biopsy using isosulfan blue dye alone`,
        `Wide local excision under local anaesthesia, with sentinel node biopsy using technetium-99m colloid without blue dye`,
        `PET-CT and adjuvant pembrolizumab during pregnancy`,
        `Delay all treatment until after delivery`,
      ],
      correctAnswer: 2,
      explanation: `Pregnancy does not change the standard surgical approach. WLE can be done safely under local anaesthesia, and SLNB is performed with technetium-99m colloid alone, which gives a very small fetal dose; blue dye is avoided because of the risk of maternal anaphylaxis. Termination does not improve outcome. PET-CT radiation and immunotherapy are avoided in pregnancy. Delaying definitive excision for months is not justified for an invasive melanoma.`,
    },
    {
      id: 'q21',
      question: `In a Nigerian centre without nuclear medicine, a 48-year-old man has a 2.2 mm non-ulcerated plantar melanoma with clinically and sonographically normal groin nodes. He cannot travel for lymphoscintigraphy. What is the most appropriate management of the groin?`,
      options: [
        `Elective superficial and deep groin dissection`,
        `Prophylactic groin radiotherapy`,
        `Below-knee amputation to remove lymphatics`,
        `No groin assessment or follow-up`,
        `Wide local excision with either experienced blue-dye-only SLNB or close clinical and ultrasound nodal surveillance`,
      ],
      correctAnswer: 4,
      explanation: `Without radiocolloid, reasonable options are blue-dye-only SLNB by an experienced surgeon, accepting a lower identification rate, or careful surveillance by examination and ultrasound with therapeutic dissection if nodes appear. Elective dissection of clinically normal nodes was abandoned because it gave no overall survival gain and caused morbidity in mostly node-negative patients. Prophylactic radiotherapy is not standard. Amputation does not treat nodal risk. Ignoring the groin abandons a high-risk patient.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old man has a 6 mm, firm, symmetrical, uniformly pink-red dome-shaped nodule on the upper arm that has grown steadily over 2 months. It does not meet the ABCDE criteria. What is the best course?`,
      options: [
        `Reassure; lesions that fail the ABCDE criteria are benign`,
        `Cryotherapy as for a viral wart`,
        `Excision biopsy and histology, because it is elevated, firm and growing`,
        `Silver nitrate cautery for a pyogenic granuloma, discarding the tissue`,
        `Review in 1 year`,
      ],
      correctAnswer: 2,
      explanation: `Nodular and amelanotic melanomas are often symmetrical, small and uniformly coloured, so they fail the ABCDE criteria. The EFG rule (Elevated, Firm, Growing for over a month) is the warning sign here, and excision biopsy with histology is required. Reassurance or 1-year review risks missing a rapidly progressive tumour. Cryotherapy and cautery destroy tissue without diagnosis; a lesion resembling pyogenic granuloma must always be sent for histology.`,
    },
    {
      id: 'q23',
      question: `A 54-year-old woman has a 2.8 mm melanoma on the anterior scalp in front of the ear. Lymphoscintigraphy shows drainage to the parotid. Which nerve is at greatest risk during sentinel node retrieval or dissection in this region?`,
      options: [
        `Facial nerve and its branches`,
        `Spinal accessory nerve`,
        `Hypoglossal nerve`,
        `Long thoracic nerve`,
        `Phrenic nerve`,
      ],
      correctAnswer: 0,
      explanation: `Melanomas of the anterior scalp, face and ear often drain to intraparotid and periparotid nodes; their retrieval or a superficial parotidectomy places the facial nerve and its branches at risk, so nerve identification and monitoring are important. The spinal accessory nerve is at risk in posterior triangle (level V) dissection, not the parotid. The hypoglossal nerve lies deeper in level II. The long thoracic nerve is an axillary structure. The phrenic nerve lies on scalenus anterior, well away from the parotid.`,
    },
    {
      id: 'q24',
      question: `A 64-year-old man has metastatic melanoma with lung and liver metastases and a raised serum LDH. Brain MRI is normal. How is this classified in the AJCC eighth edition?`,
      options: [
        `M1a(1)`,
        `M1b(0)`,
        `M1d(1)`,
        `M1c(1)`,
        `M1c(0)`,
      ],
      correctAnswer: 3,
      explanation: `M1c denotes distant metastasis to non-central nervous system visceral sites, such as the liver, with or without lung or skin metastases. In the eighth edition, LDH is a suffix to every M category: (1) when raised and (0) when normal. Liver involvement with raised LDH is therefore M1c(1). M1a is skin, soft tissue or distant nodes; M1b is lung, with or without M1a sites. M1d requires central nervous system metastases. M1c(0) would mean a normal LDH.`,
    },
    {
      id: 'q25',
      question: `A 37-year-old woman had a stage IB (1.3 mm) melanoma of the leg excised with negative sentinel node biopsy 4 years ago. She asks whether she still needs follow-up. Which advice is most appropriate?`,
      options: [
        `Follow-up can stop, because recurrence after 3 years never occurs`,
        `Continue periodic skin and node examinations and monthly self-examination, because late recurrence and new primaries occur`,
        `She needs CT of chest, abdomen and pelvis every 3 months for life`,
        `She should start adjuvant pembrolizumab now`,
        `She needs prophylactic groin dissection`,
      ],
      correctAnswer: 1,
      explanation: `Although most recurrences occur within 3 years, late recurrence and new primary melanomas are well recognised. Patients with stage IB disease should continue regular clinical review (commonly every 6–12 months to 5 years, then as indicated) and monthly self-examination. Routine frequent imaging is not recommended for stage I disease. Adjuvant immunotherapy is not indicated for stage IB, and certainly not years after surgery. Prophylactic dissection of a node-negative basin has no role.`,
    },
  ],
};

export default article;
