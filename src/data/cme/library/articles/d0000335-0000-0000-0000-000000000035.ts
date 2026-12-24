import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Skin and Soft Tissue Tumours: Surgical Management',

  overview: `Tumours of the skin and soft tissues are among the commonest problems a surgeon meets and among the most frequently mismanaged. Most lumps and skin lesions are benign: lipomas, epidermoid cysts, naevi, seborrhoeic keratoses, neurofibromas and keloids fill every surgical outpatient clinic. Hidden among them are malignancies whose outcome is decided largely by the first surgeon to touch them: a pigmented lesion on the sole that is shaved off as a "corn", a chronic leg ulcer dressed for years before anyone takes a biopsy, a deep thigh mass "shelled out" through a transverse incision without imaging. Each of these errors converts a curable tumour into a difficult or incurable one.

This lecture covers the surgical management of the principal malignant tumours of the skin and soft tissues: basal cell carcinoma (BCC), cutaneous squamous cell carcinoma (cSCC) including Marjolin's ulcer, cutaneous melanoma, the less common but important cutaneous malignancies (dermatofibrosarcoma protuberans, Kaposi sarcoma and Merkel cell carcinoma), and soft tissue sarcomas of the trunk, limbs and retroperitoneum. The emphasis is on the decisions that determine outcome: recognising which lesion needs a biopsy and which biopsy to take, staging accurately, choosing the correct margin, deciding when to examine or remove regional lymph nodes, planning reconstruction that does not hide residual tumour, and knowing when surgery alone is not enough.

The pattern of disease in Nigeria and much of sub-Saharan Africa differs sharply from that described in Western textbooks. In white populations BCC is by far the commonest skin cancer and melanoma is usually a superficial spreading lesion on sun-exposed skin. In Black Africans, by contrast, cSCC is the commonest skin cancer and characteristically arises in chronic ulcers, burn scars and the sun-damaged skin of people living with albinism; melanoma is uncommon but is mostly acral lentiginous, on the sole of the foot, and presents late with nodal disease; Kaposi sarcoma remains prominent because of HIV; and dermatofibrosarcoma protuberans is seen relatively often. Patients frequently present after months or years of traditional or self treatment, with large, ulcerated, infected tumours. The principles in this lecture apply everywhere, but they must be adapted to late presentation, limited radiotherapy and pathology services, and the cost of modern systemic therapy.

By the end, the final-year student should be able to assess a skin or soft tissue lump safely and know which patients must be referred urgently, and the resident should be able to plan and justify excision margins, sentinel node biopsy, lymph node dissection, limb-sparing sarcoma surgery and the multidisciplinary care that surrounds them, to the standard expected in the WACS and NPMCN Part I and Part II examinations.`,

  learningObjectives: [
    "Classify skin and soft tissue tumours and describe their epidemiology globally and in Nigeria, including the distinctive African pattern of squamous cell carcinoma, acral melanoma and Kaposi sarcoma",
    "Take a focused history and examination of a skin lesion or soft tissue mass, recognise red-flag features, and choose the correct biopsy technique for a suspected melanoma, carcinoma or sarcoma",
    "Stratify basal cell and squamous cell carcinomas into low and high risk, and state the evidence-based peripheral excision margins and the indications for Mohs or complete margin control surgery",
    "Stage cutaneous melanoma using the AJCC 8th edition, select wide local excision margins by Breslow thickness, and explain the indications for, and evidence behind, sentinel lymph node biopsy and completion lymph node dissection",
    "Describe the investigation, FNCLCC grading and AJCC staging of soft tissue sarcoma, and outline the principles of limb-sparing surgery with radiotherapy, including management of the unplanned excision",
    "Plan reconstruction after tumour excision so that margins are confirmed before definitive flap closure, and anticipate the complications of excision and lymphadenectomy",
    "Recognise the special considerations in children, the elderly, pregnancy, people living with albinism and people living with HIV",
    "Adapt the surgical management of skin and soft tissue malignancy to resource-limited settings without abandoning oncological principles"
  ],

  sections: [
    {
      title: 'Definitions and Classification',
      content: `A **skin tumour** arises from the epidermis, its appendages (hair follicles, sebaceous and sweat glands) or the dermis. A **soft tissue tumour** arises from the extraskeletal connective tissues of mesenchymal origin: fat, fibrous tissue, smooth and skeletal muscle, blood and lymphatic vessels, and peripheral nerve sheaths. By convention the soft tissues exclude bone, cartilage, viscera and the reticuloendothelial system, although peripheral nerve tumours are included.

Tumours are benign, intermediate (locally aggressive or rarely metastasising) or malignant. Malignant epithelial tumours of the skin are carcinomas; malignant mesenchymal tumours are sarcomas; melanoma arises from melanocytes, which are of neural crest origin.

The term **non-melanoma skin cancer** (NMSC), or keratinocyte carcinoma, refers mainly to BCC and cSCC. It is used in registries because these tumours behave very differently from melanoma, but it hides important differences between BCC (locally destructive, almost never metastasises) and cSCC (metastasises to regional nodes in a significant minority of high-risk cases).`,
      subsections: [
        {
          title: 'A working classification',
          content: `| Group | Benign examples | Intermediate | Malignant |
|---|---|---|---|
| Keratinocyte | Seborrhoeic keratosis, viral wart | Actinic keratosis, Bowen's disease, keratoacanthoma | Basal cell carcinoma, squamous cell carcinoma |
| Melanocytic | Common and congenital naevi, blue naevus | Dysplastic naevus, lentigo maligna (melanoma in situ) | Cutaneous melanoma |
| Adnexal | Pilomatrixoma, syringoma, trichoepithelioma | | Sebaceous, eccrine and microcystic adnexal carcinoma |
| Neuroendocrine | | | Merkel cell carcinoma |
| Adipose | Lipoma, angiolipoma | Atypical lipomatous tumour (well-differentiated liposarcoma of the limb) | Dedifferentiated, myxoid and pleomorphic liposarcoma |
| Fibrous and fibrohistiocytic | Dermatofibroma, nodular fasciitis, keloid | Desmoid fibromatosis, dermatofibrosarcoma protuberans | Myxofibrosarcoma, fibrosarcoma, undifferentiated pleomorphic sarcoma |
| Vascular | Infantile haemangioma, pyogenic granuloma, vascular malformations | Kaposiform haemangioendothelioma | Kaposi sarcoma, angiosarcoma |
| Smooth and skeletal muscle | Leiomyoma | | Leiomyosarcoma, rhabdomyosarcoma |
| Nerve sheath | Neurofibroma, schwannoma | | Malignant peripheral nerve sheath tumour |
| Uncertain differentiation | Myxoma | | Synovial sarcoma, epithelioid sarcoma, clear cell sarcoma, alveolar soft part sarcoma |

Two points deserve emphasis. First, Kaposi sarcoma is classed by the WHO as an intermediate (rarely metastasising) vascular tumour, yet in clinical practice it behaves as a systemic, virus-driven disease. Second, the atypical lipomatous tumour of the limbs is the same lesion as well-differentiated liposarcoma of the retroperitoneum; the different name reflects the fact that in a limb it can be cured by excision and does not metastasise, whereas in the retroperitoneum it recurs relentlessly and may dedifferentiate.`
        },
        {
          title: 'Premalignant and in situ lesions',
          content: `- **Actinic (solar) keratosis**: rough, scaly patch on chronically sun-exposed skin; a small proportion progress to invasive cSCC. Very common in people living with albinism.
- **Bowen's disease** (cSCC in situ): well-demarcated scaly red plaque; full-thickness epidermal atypia with an intact basement membrane.
- **Keratoacanthoma**: rapidly growing dome-shaped nodule with a central keratin plug that may involute spontaneously. Because it cannot be reliably distinguished from well-differentiated cSCC, it should be excised and treated as cSCC.
- **Lentigo maligna**: melanoma in situ on chronically sun-damaged skin of the elderly face; progresses to lentigo maligna melanoma when it invades the dermis.
- **Congenital melanocytic naevi**: the risk of melanoma is concentrated in large and giant naevi (projected adult size above 20 cm), which may also be associated with neurocutaneous melanosis.
- **Chronic wounds and scars**: any non-healing ulcer, sinus or unstable scar is a premalignant field for Marjolin's ulcer.`
        }
      ]
    },
    {
      title: 'Epidemiology: Global and African Patterns',
      content: `Skin cancer is the commonest cancer in white populations worldwide. BCC accounts for the majority of keratinocyte carcinomas in fair-skinned people, with cSCC second. Melanoma is far less common than the keratinocyte cancers but causes most skin cancer deaths; the GLOBOCAN 2020 estimates were roughly 325,000 new melanoma cases and 57,000 deaths worldwide, with the highest incidence in Australia and New Zealand, where fair-skinned populations live under intense ultraviolet (UV) radiation.

Soft tissue sarcomas are rare: they account for roughly 1% of adult malignancies and a larger share of childhood cancers, where rhabdomyosarcoma predominates. More than 50 histological subtypes are recognised in the WHO classification. About half arise in the limbs (the thigh is the single commonest site), with the remainder in the trunk wall, retroperitoneum, and head and neck.`,
      subsections: [
        {
          title: 'The pattern in Nigeria and West Africa',
          content: `Skin cancer is less common in Black Africans because epidermal melanin is a powerful filter of UV radiation, but when it occurs its pattern is distinctive and consistently reported in hospital series from Nigeria and across the region:

- **cSCC is the commonest skin cancer.** It arises predominantly on the lower limbs in chronic ulcers, burn scars, osteomyelitis sinuses and other scars (Marjolin's ulcer), rather than on sun-exposed skin.
- **People living with albinism** lack protective melanin and develop actinic damage, cSCC and BCC on the head, neck and upper trunk from childhood. Skin cancer is a major cause of death in this group, frequently in early adult life. Sun protection and regular skin surveillance are life-saving.
- **Melanoma is uncommon but mostly acral lentiginous**, arising on the sole of the foot, the palm or the nail unit. Because the sole is not inspected and lesions are mistaken for corns, warts, fungal infection or trauma, presentation is typically late with ulceration, satellites or palpable groin nodes.
- **Kaposi sarcoma** was endemic in parts of East and Central Africa before HIV and became one of the commonest malignancies in HIV-affected populations. It remains an important AIDS-defining cancer in Nigerian practice.
- **Dermatofibrosarcoma protuberans** is reported relatively frequently in people of African descent, including its pigmented variant (Bednar tumour).
- **Late presentation** is the rule rather than the exception for all of these tumours, driven by cost, distance, fear of surgery, and prior use of traditional remedies and caustic applications.

Precise population-based incidence figures are limited because cancer registration in Nigeria relies on a small number of hospital-based and population-based registries. The student should therefore describe the pattern qualitatively and avoid quoting unreliable local rates.`
        },
        {
          title: 'Risk factors',
          content: `| Risk factor | Tumours promoted | Comment |
|---|---|---|
| UV radiation (cumulative) | BCC, cSCC, lentigo maligna melanoma | Sun-exposed head and neck; outdoor workers |
| UV radiation (intermittent, sunburn) | Superficial spreading melanoma, BCC | Childhood sunburn in fair skin |
| Albinism (oculocutaneous) | cSCC, BCC; melanoma much less often | Absence of melanin; early onset |
| Chronic wounds and scars | cSCC (Marjolin's ulcer) | Burns, ulcers, sinuses; long latency |
| Immunosuppression | cSCC, Kaposi sarcoma, Merkel cell carcinoma | Transplant recipients, HIV |
| Viruses | Kaposi sarcoma (HHV-8), Merkel cell (polyomavirus), cSCC (HPV) | Oncogenic viral pathways |
| Ionising radiation | BCC, cSCC, angiosarcoma, radiation-associated sarcoma | Latency of years to decades |
| Genetic syndromes | Xeroderma pigmentosum, Gorlin syndrome, NF1, Li–Fraumeni | Multiple and early tumours |
| Chronic lymphoedema | Angiosarcoma (Stewart–Treves syndrome) | After mastectomy or in filarial lymphoedema |
| Arsenic and coal tar | cSCC, BCC | Occupational and environmental |
| Naevi | Melanoma | Large number of naevi, atypical naevi, giant congenital naevi |`
        }
      ]
    },
    {
      title: 'Relevant Anatomy and Pathophysiology',
      content: `The skin has three layers. The **epidermis** is a stratified squamous epithelium whose basal layer contains dividing keratinocytes and melanocytes. The **dermis** contains the papillary and reticular layers with vessels, nerves, lymphatics and appendages. The **subcutis** is fat. Deep to it lies the **deep fascia**, which is an important barrier to tumour spread and a key anatomical landmark for both melanoma and sarcoma excisions.

Skin pigmentation depends not on the number of melanocytes, which is similar across races, but on the size, number and distribution of melanosomes transferred to keratinocytes. The heavier melanosome load of Black skin absorbs and scatters UV radiation, which explains the rarity of UV-driven cancers in dark skin and their frequency in people with albinism, who have normal melanocyte numbers but cannot make melanin.`,
      subsections: [
        {
          title: 'How skin cancers arise',
          content: `- **UV-induced mutation**: UVB produces pyrimidine dimers; unrepaired damage in tumour suppressor genes, especially TP53, drives cSCC. Xeroderma pigmentosum, a defect of nucleotide excision repair, shows how failure to repair this damage produces multiple skin cancers in childhood.
- **Hedgehog pathway**: almost all BCCs have activating mutations in this pathway, commonly loss of PTCH1. Germline PTCH1 mutation causes Gorlin (naevoid BCC) syndrome. The pathway is the target of vismodegib and sonidegib.
- **MAPK pathway in melanoma**: BRAF mutations (most commonly V600E) occur in about half of cutaneous melanomas on intermittently sun-exposed skin, but less frequently in acral melanomas, which more often carry KIT mutations or copy-number changes. This matters in Africa: fewer acral melanoma patients are eligible for BRAF-targeted therapy.
- **Chronic inflammation and scarring** (Marjolin's ulcer): repeated breakdown and healing, poor vascularity, reduced lymphatic drainage and local immune privilege of scar tissue are thought to allow malignant change and early spread.
- **Viral oncogenesis**: HHV-8 drives Kaposi sarcoma; Merkel cell polyomavirus is integrated in most Merkel cell carcinomas.`
        },
        {
          title: 'How these tumours spread',
          content: `Understanding the route of spread is the basis of surgical planning:

- **BCC** spreads by direct local invasion, often more widely beneath the skin than is visible, along embryonic fusion planes of the face (nasolabial fold, inner canthus, around the ear) and occasionally along nerves. Metastasis is exceptionally rare.
- **cSCC** spreads locally, along nerves (perineural invasion) and to regional lymph nodes; distant spread is late.
- **Melanoma** spreads radially in the epidermis, then vertically into the dermis; it disseminates by lymphatics to satellite and in-transit deposits and regional nodes, and by blood to lungs, liver, brain and bone. It may spread by either route first.
- **Soft tissue sarcoma** grows centrifugally, compressing surrounding tissue into a **pseudocapsule** that contains microscopic tumour, with satellite nodules in the reactive zone beyond it. It respects fascial and bony barriers (anatomical compartments) for a time. Sarcomas spread mainly by blood, overwhelmingly to the lungs. Lymph node metastasis is uncommon except in a few subtypes.`
        }
      ]
    },
    {
      title: 'Clinical Assessment and Biopsy Principles',
      content: `Every skin lesion and every lump deserves a structured history and examination. The history establishes duration, rate of growth, change in colour or shape, bleeding, ulceration, itching, pain, previous treatment (including traditional applications and previous excisions), sun exposure and occupation, history of burns or chronic wounds, albinism, HIV status, immunosuppression and family history.

Examination describes site, size (measured), shape, surface, colour, edge, consistency, fixity to skin and deep structures, temperature, tenderness, pulsatility, transillumination and the regional lymph nodes. A full skin examination, including the soles, palms, nails, scalp, genitalia and the perianal region, is mandatory in every patient with a suspected melanoma. The ulcer edge is particularly informative.

| Ulcer edge | Typical lesion |
|---|---|
| Rolled, pearly, with telangiectasia | Basal cell carcinoma (rodent ulcer) |
| Everted, raised, indurated | Squamous cell carcinoma |
| Undermined | Tuberculous ulcer, pressure injury |
| Punched out | Syphilitic gumma, neuropathic ulcer |
| Sloping | Healing traumatic or venous ulcer |`,
      subsections: [
        {
          title: 'Red flags in a soft tissue mass',
          content: `Most soft tissue lumps are lipomas or cysts. A sarcoma should be suspected, and the patient referred to a team that treats sarcoma before any biopsy or excision, if the mass has any of the following:

- Size greater than 5 cm
- Increasing in size
- Deep to the deep fascia
- Painful
- Recurrence after a previous excision

These features, used in UK referral guidance, are the single most useful message for a final-year student. A lump with one or more of them should have imaging, ideally MRI, before any biopsy. The rarity of sarcoma means that most surgeons will see few in a career, which is exactly why the unplanned excision of a presumed lipoma remains common.`
        },
        {
          title: 'Choosing the right biopsy',
          content: `| Clinical scenario | Preferred biopsy | Key points |
|---|---|---|
| Suspected melanoma, small lesion | Excision biopsy with a 1–3 mm clinical margin and a cuff of fat | Orientate along the long axis of the limb or lymphatic drainage to allow later wide excision and accurate sentinel node mapping |
| Suspected melanoma, large or on face, palm, sole or nail | Full-thickness incisional or punch biopsy of the thickest or darkest part | Shave biopsy is avoided because it may transect the base and prevent Breslow measurement |
| Suspected BCC or cSCC | Punch or incisional biopsy, or excision biopsy if small | Confirms histological subtype, which determines risk and margin |
| Chronic ulcer or scar suspected of malignancy | Multiple incisional biopsies from the edge and the base | A single negative biopsy does not exclude Marjolin's ulcer |
| Suspected soft tissue sarcoma | Image-guided core needle biopsy, multiple cores | Planned with the operating surgeon; the track must be excisable with the specimen |
| Superficial mass under 5 cm, clinically benign | Excision biopsy acceptable | Still orientate the incision longitudinally on a limb |
| Enlarged lymph node | Fine needle aspiration cytology or core biopsy | Avoid open node biopsy that contaminates the groin or axilla before dissection |

**Rules for biopsy of a possible sarcoma**: the biopsy should be performed by, or in consultation with, the surgeon who will do the definitive resection; use a longitudinal track on a limb; do not cross or contaminate uninvolved compartments, joints or neurovascular bundles; achieve meticulous haemostasis because haematoma spreads tumour cells; and, if a drain is needed, bring it out in line with and close to the incision so that its track can be excised. Fine needle aspiration alone is insufficient for primary diagnosis and grading of sarcoma in most centres.`
        },
        {
          title: 'Common benign lumps and their management',
          content: `Benign lesions make up most of the workload and are favourite short cases in the final examination. The surgeon must recognise them, treat them simply, and still send every excised specimen for histology.

| Lesion | Key clinical features | Management |
|---|---|---|
| Lipoma | Soft, lobulated, mobile, slipping edge; subcutaneous | Reassure, or excise if symptomatic; image first if any red flag |
| Epidermoid (sebaceous) cyst | Punctum, attached to skin, may discharge cheesy keratin | Excise with an ellipse of skin including the punctum when not inflamed; incise and drain if abscess, excise later |
| Dermoid cyst | Along embryonic fusion lines (external angular, midline) | Image midline and nasal lesions for intracranial extension before excision |
| Ganglion | Near joints and tendon sheaths, transilluminates | Observe or aspirate; excise the stalk with its joint origin if troublesome |
| Neurofibroma, schwannoma | Mobile across but not along the nerve; tingling on pressure | Schwannoma can be enucleated preserving the nerve; rapid growth or pain in NF1 suggests MPNST |
| Keloid | Extends beyond the original wound, recurs after excision | Intralesional triamcinolone, pressure, silicone; excision only with adjuvant steroid or radiotherapy |
| Pyogenic granuloma | Rapid, friable, bleeding red nodule | Curettage or shave with cautery and histology; amelanotic melanoma is the mimic |
| Infantile haemangioma | Appears after birth, proliferates, then involutes | Observe; oral propranolol for problematic lesions; surgery for residua |

**Desmoid fibromatosis** deserves a special mention. It is a locally aggressive, non-metastasising fibroblastic tumour of the abdominal wall, limb girdles or mesentery, associated with pregnancy, previous surgery and familial adenomatous polyposis. Because many desmoids stabilise or regress spontaneously, current consensus (the Desmoid Tumor Working Group) recommends **active surveillance** with MRI as the first approach for most patients, reserving surgery, systemic therapy (for example sorafenib or low-dose chemotherapy) or radiotherapy for progressive or symptomatic disease. Aggressive mutilating surgery for a desmoid is no longer standard.`
        }
      ]
    },
    {
      title: 'Basal Cell Carcinoma',
      content: `BCC is a slow-growing malignant tumour of the basal layer of the epidermis and hair follicle. It is the commonest cancer in white populations but is much less common than cSCC in Black Africans, where it is seen mainly in people living with albinism, after radiotherapy and in Gorlin syndrome. About 80% arise on the head and neck, characteristically above a line from the angle of the mouth to the ear lobe. It is locally invasive and can destroy cartilage, bone, the orbit and the dura if neglected, hence the old name **rodent ulcer**, but metastasis is rare.

Clinical and histological types include:

- **Nodular**: the commonest; a pearly, translucent papule or nodule with telangiectasia and a rolled edge, which may ulcerate centrally. Pigmented forms occur and can mimic melanoma, particularly in darker skin.
- **Superficial**: a scaly pink plaque, usually on the trunk, with a thread-like pearly edge; often multiple.
- **Morphoeic (sclerosing, infiltrative)**: a pale, scar-like, poorly defined plaque; subclinical extension is wide, so margins are frequently involved after standard excision.
- **Basosquamous (metatypical)**: features of both BCC and cSCC; more aggressive with metastatic potential, and managed like a high-risk cSCC.`,
      subsections: [
        {
          title: 'Risk stratification of BCC',
          content: `Guidelines such as those of the National Comprehensive Cancer Network (NCCN) and the British Association of Dermatologists (BAD) classify BCC as low or high risk for recurrence. The details differ between guidelines, but the factors are consistent.

| Factor | Low risk | High risk |
|---|---|---|
| Site and size | Trunk and limbs under 2 cm | Central face (eyelids, nose, lips, ears, periorbital, nasolabial), hands, feet and genitalia; larger tumours elsewhere |
| Borders | Well defined | Poorly defined |
| Primary or recurrent | Primary | Recurrent |
| Histological subtype | Nodular, superficial | Morphoeic, infiltrative, micronodular, basosquamous |
| Perineural invasion | Absent | Present |
| Immune status | Competent | Immunosuppressed |
| Previous radiotherapy at site | No | Yes |`
        },
        {
          title: 'Treatment of BCC',
          content: `**Surgical excision** is the standard treatment and provides histological confirmation of clearance.

- For a well-defined primary BCC under 2 cm, a **4 mm peripheral clinical margin** clears about 95% of tumours (Wolf and Zitelli, 1987). The deep margin should include subcutaneous fat.
- High-risk BCCs need either wider margins (guidelines suggest 5–10 mm or more, depending on site and subtype) or, preferably, **complete circumferential peripheral and deep margin assessment** such as Mohs micrographic surgery.
- **Mohs micrographic surgery** removes the tumour in layers, with horizontal frozen sections examining 100% of the peripheral and deep margin and mapping residual tumour for re-excision. It gives the highest cure rates for primary and recurrent BCC while sparing tissue, and is the treatment of choice for high-risk facial BCC where available.
- **Incomplete excision**: a positive margin, especially a deep one or on the central face, should usually be re-excised, because recurrent BCC is more aggressive and harder to cure than the primary.

**Non-surgical options** suit selected low-risk lesions or patients unfit for surgery: curettage and cautery (low-risk nodular or superficial lesions on non-critical sites), cryotherapy, topical imiquimod or 5-fluorouracil and photodynamic therapy (superficial BCC), and radiotherapy (elderly patients, or those who cannot have or decline surgery; avoided in young patients and in Gorlin syndrome). **Hedgehog pathway inhibitors** (vismodegib, sonidegib) are used for locally advanced BCC not amenable to surgery or radiotherapy, and for the rare metastatic case.`
        }
      ]
    },
    {
      title: 'Cutaneous Squamous Cell Carcinoma',
      content: `cSCC is a malignant tumour of epidermal keratinocytes. In white populations it arises on sun-damaged skin of the elderly; in Black Africans it arises mostly in chronic ulcers and scars of the lower limb and in people living with albinism. Clinically it is an indurated nodule, plaque or ulcer with an everted, raised edge, a granular or necrotic floor, and often a foul, bleeding surface. It may be fixed to deep structures and there may be enlarged regional nodes, which can be reactive (from infection) or metastatic.

cSCC is more dangerous than BCC because it metastasises to regional lymph nodes. Most cSCCs are cured by excision, but high-risk tumours have meaningful rates of local recurrence and nodal metastasis, and in Nigerian practice large Marjolin's ulcers with inguinal nodes are common.`,
      subsections: [
        {
          title: 'High-risk features of cSCC',
          content: `| Domain | High-risk features |
|---|---|
| Clinical | Diameter 2 cm or more; site on the lip, ear, central face, hands, feet or genitalia; poorly defined borders; recurrent tumour; rapid growth; arising in a scar, chronic ulcer or radiation field; immunosuppression |
| Histological | Thickness over 2 mm or invasion beyond subcutaneous fat; poor differentiation; desmoplastic, acantholytic or adenosquamous subtype; perineural invasion; lymphovascular invasion; bone invasion |

The exact thresholds differ between guidelines. NCCN uses a thickness above 2 mm, whereas the BAD 2020 guideline grades tumours as low, high or very high risk using diameter (over 20 mm high, over 40 mm very high), thickness (over 4 mm high, over 6 mm very high) and depth of invasion, together with differentiation, perineural invasion and immune status. The principle is the same: risk group determines margin, imaging and adjuvant treatment.

Staging uses the AJCC 8th edition for head and neck cSCC (T1 under 2 cm; T2 2–4 cm; T3 over 4 cm or with minor bone erosion, perineural invasion or deep invasion; T4 with gross bone, skull base or foramen invasion), while the Brigham and Women's Hospital alternative staging is widely used to stratify risk. The UICC TNM system covers non-head and neck sites.`
        },
        {
          title: 'Treatment of cSCC',
          content: `- **Excision** is the standard. Peripheral margins of **4 mm** for low-risk tumours and **6 mm** for high-risk tumours were derived by Brodland and Zitelli (1992); the BAD 2020 guideline recommends 4 mm for low-risk, 6 mm for high-risk and 10 mm for very high-risk tumours. The deep margin includes subcutaneous fat and, where the tumour approaches it, the underlying fascia or periosteum.
- **Mohs surgery** or other complete margin control is preferred for high-risk tumours on the face where tissue conservation matters.
- **Regional nodes**: clinically or radiologically involved nodes are confirmed by FNAC or core biopsy and treated by therapeutic lymph node dissection (neck dissection, axillary or inguinal dissection), usually followed by adjuvant radiotherapy if there is extranodal extension or multiple nodes. Prophylactic (elective) lymph node dissection in the clinically negative patient is not routinely recommended; sentinel node biopsy for high-risk cSCC remains investigational in most guidelines.
- **Adjuvant radiotherapy** is advised for close or involved margins that cannot be re-excised, extensive perineural invasion of a named nerve, and after dissection of involved nodes with adverse features.
- **Advanced disease**: the PD-1 inhibitor cemiplimab is approved for locally advanced or metastatic cSCC not curable by surgery or radiotherapy. Platinum-based chemotherapy and cetuximab are alternatives.
- **Bowen's disease** and small superficial lesions can be treated with excision, curettage, cryotherapy, topical 5-fluorouracil, imiquimod or photodynamic therapy.`
        },
        {
          title: "Marjolin's ulcer",
          content: `Marjolin's ulcer is malignant change, almost always cSCC (occasionally BCC, melanoma or sarcoma), in a chronic wound or scar. The classic setting is a post-burn scar that has repeatedly broken down, but chronic osteomyelitis sinuses, tropical ulcers, venous ulcers, pressure injuries, lupus vulgaris and hidradenitis also give rise to it. The latency between the original injury and malignant change is typically decades for burn scars (acute Marjolin's ulcer, within a year of injury, is rare).

**Clinical clues**: a scar that ulcerates and does not heal, an ulcer that changes character, heaped-up or everted edges, exophytic granulation, contact bleeding, foul smell, new pain and regional lymphadenopathy. The rule is simple: **biopsy any chronic wound that does not heal or that changes**, taking several pieces from the edge.

**Behaviour**: Marjolin's ulcers are more aggressive than cSCC arising in sun-damaged skin, with higher rates of nodal metastasis and recurrence, partly because they present late and partly because of their biology.

**Management**:

1. Confirm the diagnosis by multiple biopsies and assess the regional nodes clinically and with ultrasound, with FNAC of any suspicious node.
2. Assess the underlying bone with plain radiography or CT, particularly on the leg and scalp.
3. Excise with a wide margin of at least 2 cm, including the deep fascia, and periosteum or bone if involved.
4. Cover the defect with a skin graft or flap once margins are clear.
5. Perform therapeutic lymph node dissection for proven nodal disease.
6. Consider amputation when the tumour invades bone or a joint extensively, involves major neurovascular structures, or when the limb is functionless after resection; it remains a common and appropriate operation for advanced lower limb Marjolin's ulcer.
7. Give radiotherapy for involved margins or adverse nodal features where available.

**Prevention** is the best treatment: early excision and grafting of deep burns, release and resurfacing of unstable scars, and definitive treatment of chronic osteomyelitis and chronic ulcers.`
        }
      ]
    },
    {
      title: 'Cutaneous Melanoma: Diagnosis and Pathology',
      content: `Melanoma is a malignant tumour of melanocytes. It is the most lethal skin cancer because it metastasises early and widely, but thin melanomas are cured by excision in the great majority of patients, so early recognition is the most powerful intervention available.

**Clinical recognition** uses the ABCDE checklist: **A**symmetry, **B**order irregularity, **C**olour variation, **D**iameter greater than 6 mm, and **E**volution (change in size, shape, colour, elevation or new symptoms such as itching or bleeding). Evolution is the most sensitive single feature. The "ugly duckling" sign describes a naevus that looks different from the patient's other naevi. The UK Glasgow seven-point checklist weights change in size, shape and colour as major features. Dermoscopy, in trained hands, improves diagnostic accuracy.

Nodular melanoma often violates the ABCD rules: it may be symmetrical, uniformly coloured, small or amelanotic. The "EFG" rule (Elevated, Firm, Growing) captures it better. Amelanotic melanoma, particularly on the sole, is easily mistaken for pyogenic granuloma, a wart or a chronic ulcer.`,
      subsections: [
        {
          title: 'Clinicopathological subtypes',
          content: `| Subtype | Typical patient and site | Features |
|---|---|---|
| Superficial spreading | Commonest in white populations; trunk in men, legs in women | Long radial growth phase before vertical invasion |
| Nodular | Any site; middle age | Vertical growth from the outset; often thick at diagnosis |
| Lentigo maligna melanoma | Elderly; chronically sun-damaged face | Arises in lentigo maligna; slow radial phase |
| Acral lentiginous | Commonest subtype in Black Africans and Asians; sole, palm, nail unit | Not UV related; frequently diagnosed late |
| Others | Mucosal (oral, nasal, anorectal, vulval), desmoplastic, ocular | Mucosal and ocular melanomas are staged and treated differently |

**Subungual melanoma** presents as a longitudinal pigmented band in the nail (melanonychia) that is broad, irregular or widening, or with destruction of the nail plate. **Hutchinson's sign**, spread of pigment onto the proximal or lateral nail fold, is strongly suggestive. The hallux and thumb are the commonest sites. It is frequently misdiagnosed as subungual haematoma, fungal infection or paronychia.`
        },
        {
          title: 'The pathology report',
          content: `The report of an excised melanoma must provide the features on which staging and treatment depend:

- **Breslow thickness**: measured in millimetres from the top of the granular layer (or the base of an ulcer) to the deepest invasive tumour cell. It is the single most important prognostic factor in localised melanoma and determines the excision margin and the need for sentinel node biopsy.
- **Ulceration**: full-thickness loss of epidermis over the tumour, judged histologically; it upstages the tumour.
- **Mitotic rate** per square millimetre: no longer part of T category in the AJCC 8th edition, but remains prognostic and informs decisions about sentinel node biopsy in thin melanomas.
- **Microsatellites**, lymphovascular invasion, neurotropism, regression and tumour-infiltrating lymphocytes.
- **Clark level** (anatomical level of invasion, I–V): of historical importance and largely replaced by Breslow thickness.
- **Peripheral and deep margins** of the biopsy.
- **Mutation status** (BRAF, and in acral and mucosal tumours possibly KIT) is requested for stage III and IV disease, when systemic therapy may be needed.`
        },
        {
          title: 'AJCC 8th edition staging',
          content: `The AJCC 8th edition (Gershenwald and colleagues, 2017) is the standard staging system.

| T category | Breslow thickness | Ulceration |
|---|---|---|
| Tis | Melanoma in situ | Not applicable |
| T1a | Under 0.8 mm | Without ulceration |
| T1b | Under 0.8 mm with ulceration, or 0.8–1.0 mm with or without ulceration | Either |
| T2 | More than 1.0 to 2.0 mm | a without, b with |
| T3 | More than 2.0 to 4.0 mm | a without, b with |
| T4 | More than 4.0 mm | a without, b with |

Regional disease (N) is defined by the number of involved nodes, whether they are clinically occult (found by sentinel node biopsy) or clinically detected, and the presence of in-transit, satellite or microsatellite metastases. Distant disease (M) is subdivided by site: M1a skin, soft tissue and distant nodes; M1b lung; M1c other visceral sites; M1d central nervous system; each is suffixed (0) or (1) for normal or raised serum lactate dehydrogenase (LDH).

Stage I and II are localised disease, stage III is regional disease (subdivided IIIA–IIID) and stage IV is distant metastasis. The AJCC 8th edition analysis reported 10-year melanoma-specific survival falling from about 98% in stage IA to about 75% in stage IIC, and from about 88% in stage IIIA to about 24% in stage IIID, which illustrates how thick, ulcerated primary tumours can carry a worse prognosis than minimal nodal disease.`
        }
      ]
    },
    {
      title: 'Cutaneous Melanoma: Surgical Management',
      content: `Treatment of primary melanoma has three surgical components: wide local excision of the primary site, staging of the regional nodes in appropriate patients, and treatment of clinically involved nodes. These are followed by consideration of adjuvant systemic therapy for high-risk disease.

Before definitive surgery, the patient is staged clinically. Patients with stage I and low-risk stage II disease need no routine imaging. Patients with stage IIB and above, or with any suspicion of nodal or distant disease, should have cross-sectional imaging (CT of chest, abdomen and pelvis, or PET-CT where available) and, for stage III–IV disease, brain imaging. Ultrasound of the regional nodal basin, with FNAC of suspicious nodes, is valuable and inexpensive.`,
      subsections: [
        {
          title: 'Wide local excision margins',
          content: `Margins are measured clinically from the edge of the lesion or biopsy scar, and the excision extends down to, but generally not including, the deep fascia. Removing the fascia does not improve outcome unless it is involved.

| Breslow thickness | Recommended clinical margin |
|---|---|
| In situ | 0.5–1 cm (lentigo maligna may need wider margins or staged excision) |
| 1.0 mm or less | 1 cm |
| More than 1.0 to 2.0 mm | 1–2 cm |
| More than 2.0 mm | 2 cm |

These recommendations come from randomised trials showing that margins wider than 2 cm (for example 3 cm or 5 cm) do not improve survival, and that 1 cm margins for thicker melanomas may increase locoregional recurrence. Guidelines differ slightly at the 1–2 mm level, where some recommend 2 cm when anatomy allows. On the face, digits and genitalia, margins may be modified to preserve function, accepting the trade-off and documenting the discussion.

**Special sites**:

- **Subungual melanoma**: in situ disease may be treated by functional excision of the entire nail unit with grafting; invasive melanoma is usually treated by amputation of the digit at a level giving an adequate margin, commonly through or proximal to the distal interphalangeal joint of a finger or the interphalangeal joint of the thumb or hallux.
- **Plantar melanoma**: wide excision down to plantar fascia, with reconstruction to restore a durable weight-bearing surface (skin graft on a well-vascularised bed or, for the heel, a medial plantar artery flap or similar).`
        },
        {
          title: 'Sentinel lymph node biopsy',
          content: `The **sentinel lymph node** is the first node to receive lymph from the primary site. If it is free of tumour, the rest of the basin is very unlikely to be involved. Sentinel lymph node biopsy (SLNB) provides the most accurate staging of the regional nodes and the strongest prognostic information in clinically node-negative patients.

**Indications** (consistent across NCCN, ASCO–SSO and most national guidelines):

- Not recommended for T1a melanoma (under 0.8 mm without ulceration) unless other adverse features are present.
- Discuss and consider for T1b melanoma (0.8–1.0 mm, or under 0.8 mm with ulceration).
- Recommend and offer for T2, T3 and T4 melanoma in clinically node-negative patients.

**Technique**: preoperative lymphoscintigraphy with technetium-99m-labelled colloid injected intradermally around the primary site or biopsy scar maps the draining basin, which may be unexpected for trunk and head and neck primaries. Intraoperatively, a hand-held gamma probe locates radioactive nodes, and intradermal blue dye (patent blue or isosulfan blue) stains them visually; the combination gives the highest identification rate. All "hot" or blue nodes are removed and examined by serial sectioning and immunohistochemistry. The SLNB should ideally be done at the same operation as wide local excision, because wide excision first may disrupt the lymphatic pathways.

**Evidence**:

- **MSLT-I** (Morton and colleagues, NEJM 2014) compared wide excision plus SLNB (with immediate completion dissection if positive) against wide excision plus nodal observation in intermediate-thickness melanoma. SLNB did not improve melanoma-specific survival in the whole population, but it provided accurate staging, improved disease-free survival and reduced nodal recurrence. In an exploratory (latent subgroup) analysis of node-positive patients with intermediate-thickness melanoma, early dissection was associated with better distant disease-free and melanoma-specific survival than delayed dissection on clinical recurrence; this finding is hypothesis generating rather than definitive.
- **Blue dye risks**: anaphylaxis occurs in a small number of patients, and the dye can tattoo the skin and discolour urine. Blue dye is generally avoided in pregnancy.`
        },
        {
          title: 'Management of the regional nodes',
          content: `**Positive sentinel node.** Until 2017 completion lymph node dissection (CLND) was standard. Two randomised trials changed practice:

- **DeCOG-SLT** (Leiter and colleagues, Lancet Oncology 2016) found no survival benefit from CLND.
- **MSLT-II** (Faries and colleagues, NEJM 2017) randomised sentinel-node-positive patients to immediate CLND or nodal observation with ultrasound. CLND did not improve melanoma-specific survival, although it improved regional disease control and gave prognostic information.

Most patients with a positive sentinel node are now offered **active nodal surveillance** with regular clinical examination and ultrasound of the basin (in MSLT-II, every four months for the first two years, then less often), together with consideration of adjuvant systemic therapy. CLND remains an option where ultrasound surveillance cannot be delivered reliably, an important consideration in many African centres.

**Clinically detected nodes** (palpable or found on imaging and proven by FNAC or core biopsy) are treated by **therapeutic lymph node dissection** after staging. Increasingly, where available, patients with resectable clinical stage III disease receive **neoadjuvant immunotherapy** before surgery: the SWOG S1801 trial (Patel and colleagues, NEJM 2023) showed improved event-free survival with neoadjuvant plus adjuvant pembrolizumab compared with surgery followed by adjuvant pembrolizumab.

**Operative extent**:

- **Axillary dissection** for melanoma clears levels I–III.
- **Inguinal (superficial groin) dissection** removes the nodes of the femoral triangle; **ilio-inguinal dissection** adds external iliac and obturator nodes when the deep nodes are involved on imaging, Cloquet's node is positive, or there are multiple superficial nodes. The exposed femoral vessels are covered by transposing the sartorius muscle.
- **Neck dissection** and **parotidectomy** for head and neck primaries draining to the parotid.`
        },
        {
          title: 'Adjuvant and systemic therapy',
          content: `Systemic therapy has transformed melanoma care in high-income settings:

- **Adjuvant immunotherapy** with the PD-1 inhibitors nivolumab (CheckMate 238) or pembrolizumab (KEYNOTE-054) reduces recurrence after resection of stage III disease, and pembrolizumab and nivolumab are also approved for resected high-risk stage IIB and IIC disease.
- **Adjuvant targeted therapy** with dabrafenib plus trametinib (COMBI-AD) reduces recurrence in resected stage III melanoma with BRAF V600 mutation.
- **Metastatic disease** is treated with combination immunotherapy (ipilimumab plus nivolumab), single-agent PD-1 inhibitors, or BRAF plus MEK inhibitors for BRAF-mutated tumours. Surgery has a role in selected oligometastatic disease and for palliation of bleeding or obstructing deposits, and stereotactic radiotherapy for brain metastases.
- **In-transit metastases** may be managed by excision when few, intralesional therapy (talimogene laherparepvec), isolated limb perfusion or infusion with melphalan in specialist centres, or systemic therapy.
- **Adjuvant radiotherapy** to the nodal basin after dissection reduces regional recurrence in high-risk nodal disease but does not improve survival, and increases lymphoedema.

Older adjuvant agents such as interferon alfa have been superseded. In Nigeria the cost and availability of checkpoint inhibitors and BRAF-targeted drugs severely limit access, so surgical control and early diagnosis remain paramount. Dacarbazine chemotherapy, which has low response rates, is still used where nothing else is available, and patients should be referred to oncology for any access programmes or trials.`
        }
      ]
    },
    {
      title: 'Other Important Cutaneous Malignancies',
      content: `Three further tumours deserve detailed knowledge: dermatofibrosarcoma protuberans, because it is often treated inadequately; Kaposi sarcoma, because of its frequency in HIV; and Merkel cell carcinoma, because of its aggressiveness. Cutaneous angiosarcoma, a bruise-like spreading lesion of the elderly scalp or of lymphoedematous limbs, is also highly aggressive and recurs locally despite wide excision.`,
      subsections: [
        {
          title: 'Dermatofibrosarcoma protuberans',
          content: `DFSP is a low-grade fibroblastic sarcoma of the dermis and subcutis. It typically presents in young and middle-aged adults on the trunk or proximal limbs as a slowly growing, firm, indurated plaque that later develops multiple protuberant nodules. It is reported relatively often in people of African descent, and the pigmented variant (Bednar tumour) is more frequent in dark skin.

- **Pathology**: storiform pattern of spindle cells that infiltrate the subcutaneous fat in a characteristic honeycomb pattern; strongly **CD34 positive**. More than 90% carry the translocation t(17;22) producing the **COL1A1–PDGFB** fusion gene, which drives autocrine PDGF receptor stimulation.
- **Behaviour**: tentacle-like microscopic extensions far beyond the clinical edge explain the high recurrence rate after simple excision. Metastasis is rare, but **fibrosarcomatous transformation** increases the risk.
- **Surgery**: wide local excision with **2–3 cm margins including the underlying fascia**, or Mohs or other complete margin control surgery, which achieves lower recurrence with smaller defects. Reconstruction with flaps should be **delayed until margins are confirmed clear**, using temporary cover or a skin graft, because a flap rearranges tissue and makes re-excision of a positive margin inaccurate.
- **Imatinib**, which inhibits the PDGF receptor, is used for unresectable, recurrent or metastatic disease, or to shrink tumours before surgery.
- **Radiotherapy** is an adjunct for positive margins that cannot be re-excised.`
        },
        {
          title: 'Kaposi sarcoma',
          content: `Kaposi sarcoma (KS) is an angioproliferative tumour caused by **human herpesvirus 8** (KSHV). It presents as purple, brown or dark red macules, plaques and nodules on the skin (often the feet and legs), oral mucosa (especially the palate), lymph nodes and viscera (gastrointestinal tract and lungs). Lymphoedema of the legs is common. On dark skin the lesions may appear dark brown or black rather than violaceous.

| Type | Population | Course |
|---|---|---|
| Classic | Elderly men of Mediterranean or Eastern European origin | Indolent, lower limbs |
| Endemic (African) | Children and adults in sub-Saharan Africa, HIV negative | Indolent nodular to aggressive lymphadenopathic forms in children |
| Iatrogenic | Organ transplant recipients | May regress when immunosuppression is reduced |
| Epidemic (AIDS-associated) | People living with HIV | Most aggressive; widespread mucocutaneous and visceral disease |

**Management** is mainly medical:

- Confirm the diagnosis histologically (punch or excision biopsy), because bacillary angiomatosis, pyogenic granuloma, haemangioma and melanoma can look similar.
- Test for HIV and start or optimise **antiretroviral therapy**, which alone causes regression in many patients with limited AIDS-associated KS.
- **Systemic chemotherapy** for advanced or rapidly progressive disease: pegylated liposomal doxorubicin or paclitaxel are standard; in resource-limited settings, bleomycin and vincristine (with or without doxorubicin) or paclitaxel are commonly used, guided by WHO and local protocols.
- **Local treatment** for symptomatic or cosmetically troublesome lesions: radiotherapy (KS is radiosensitive), intralesional vinblastine, cryotherapy.
- **Surgery** has a limited role: diagnostic biopsy, excision of small isolated lesions, debulking of bleeding or obstructing lesions, and amputation only rarely for a destroyed, painful, functionless limb.`
        },
        {
          title: 'Merkel cell carcinoma',
          content: `Merkel cell carcinoma is a rare, aggressive neuroendocrine carcinoma of the skin, occurring mainly in elderly white patients on sun-exposed skin, and in the immunosuppressed. Most tumours contain integrated Merkel cell polyomavirus; the remainder are UV driven. It presents as a rapidly growing, painless, red or violaceous dome-shaped nodule (the AEIOU mnemonic: Asymptomatic, Expanding rapidly, Immunosuppressed, Older than 50, UV-exposed site).

Histology shows small round blue cells; **paranuclear dot-like CK20 positivity** distinguishes it from metastatic small cell lung carcinoma, which is TTF-1 positive and CK20 negative.

Treatment is wide local excision with **1–2 cm margins** where feasible, **sentinel lymph node biopsy** in clinically node-negative patients (occult nodal disease is common), and adjuvant radiotherapy to the primary site and often the nodal basin. Advanced disease responds well to PD-1 and PD-L1 inhibitors (avelumab, pembrolizumab), which have largely replaced chemotherapy.`
        }
      ]
    },
    {
      title: 'Soft Tissue Sarcoma: Diagnosis and Staging',
      content: `Soft tissue sarcomas (STS) are a heterogeneous group of malignant mesenchymal tumours. In adults, the commonest histological types are undifferentiated pleomorphic sarcoma, liposarcoma, leiomyosarcoma, myxofibrosarcoma, synovial sarcoma and malignant peripheral nerve sheath tumour (MPNST, about half of which arise in patients with neurofibromatosis type 1). Rhabdomyosarcoma is the commonest STS of childhood.

The typical presentation is a **painless, enlarging mass**, often noticed after minor trauma, which leads patient and doctor to attribute it to a haematoma. Pain, neurovascular symptoms and constitutional upset appear late. Retroperitoneal sarcomas are frequently enormous at diagnosis because the retroperitoneum allows silent growth; they present with abdominal distension, early satiety, a palpable mass, leg oedema or neurological symptoms.`,
      subsections: [
        {
          title: 'Investigation',
          content: `- **MRI** with contrast is the imaging of choice for limb and trunk masses. It defines size, depth relative to fascia, relation to neurovascular bundles and bone, compartmental involvement, internal heterogeneity, necrosis and oedema, and is used to plan the biopsy and the resection.
- **Ultrasound** is a useful first test to separate cystic from solid masses and identify superficial lipomas, and guides core biopsy, but it is not adequate for operative planning of a suspected sarcoma.
- **CT of the chest** is the standard staging investigation because the lungs are the commonest site of metastasis. Plain chest radiography is a fallback where CT is unavailable, but misses small nodules.
- **CT of the abdomen and pelvis** is the primary imaging for retroperitoneal sarcoma and is added for subtypes that spread to the abdomen (myxoid liposarcoma, which also spreads to unusual soft tissue and bony sites; whole-spine MRI is recommended for it).
- **Plain radiographs** show calcification (synovial sarcoma, extraskeletal osteosarcoma), bone erosion or periosteal reaction.
- **Core needle biopsy** under image guidance provides tissue for diagnosis, grading and molecular studies (for example SS18 rearrangement in synovial sarcoma, MDM2 amplification in atypical lipomatous tumour and dedifferentiated liposarcoma). Review by a pathologist experienced in sarcoma changes the diagnosis in a significant proportion of cases.`
        },
        {
          title: 'FNCLCC histological grading',
          content: `Grade is the most important prognostic factor for metastasis. The French Federation of Cancer Centres (FNCLCC) system scores three features and adds them.

| Feature | Score 1 | Score 2 | Score 3 |
|---|---|---|---|
| Tumour differentiation | Closely resembles normal adult mesenchymal tissue | Histological type is certain | Embryonal, undifferentiated, or type uncertain |
| Mitotic count (per 10 high-power fields) | 0–9 | 10–19 | 20 or more |
| Tumour necrosis | None (score 0) | Under 50% (score 1) | 50% or more (score 2) |

A total score of 2–3 is **grade 1**, 4–5 is **grade 2**, and 6–8 is **grade 3**. Note that necrosis is scored 0, 1 or 2, so the minimum total is 2.`
        },
        {
          title: 'AJCC staging of trunk and limb STS',
          content: `The AJCC 8th edition uses different T systems for different anatomical sites. For the trunk and extremities:

| Category | Definition |
|---|---|
| T1 | 5 cm or less |
| T2 | More than 5 cm and up to 10 cm |
| T3 | More than 10 cm and up to 15 cm |
| T4 | More than 15 cm |
| N1 | Regional lymph node metastasis |
| M1 | Distant metastasis |

| Stage | Grouping |
|---|---|
| IA | T1, N0, M0, grade 1 |
| IB | T2–T4, N0, M0, grade 1 |
| II | T1, N0, M0, grade 2 or 3 |
| IIIA | T2, N0, M0, grade 2 or 3 |
| IIIB | T3 or T4, N0, M0, grade 2 or 3 |
| IV | Any T with N1, or any M1 |

Note that nodal disease in limb and trunk sarcoma is classed as stage IV, reflecting its poor prognosis. Lymph node metastasis is uncommon overall but more frequent in **rhabdomyosarcoma, angiosarcoma, clear cell sarcoma, epithelioid sarcoma and synovial sarcoma**, in which the regional nodes should be examined and imaged. Retroperitoneal sarcomas have their own T system, and the prognosis there depends heavily on histological subtype and completeness of resection.`
        }
      ]
    },
    {
      title: 'Soft Tissue Sarcoma: Surgery and Multimodality Care',
      content: `Surgery is the only potentially curative treatment for localised STS. The aim is **complete (R0) resection with a margin of normal tissue**, preserving a functional limb whenever this is oncologically safe. Radiotherapy is added to improve local control for most intermediate and high-grade tumours, and chemotherapy has a role in selected subtypes and in children. Management should be planned by a multidisciplinary sarcoma team before any treatment, including the biopsy.

Rosenberg and colleagues (Annals of Surgery, 1982) showed in a randomised trial that limb-sparing surgery with radiotherapy gave survival equivalent to amputation for high-grade extremity sarcoma, and subsequent trials (for example Yang and colleagues, Journal of Clinical Oncology, 1998) confirmed that radiotherapy after limb-sparing surgery reduces local recurrence. Today amputation is needed in only a small minority of extremity sarcomas in well-resourced settings.`,
      subsections: [
        {
          title: 'Surgical margins (Enneking)',
          content: `| Margin | Plane of dissection | Expected result |
|---|---|---|
| Intralesional | Through the tumour | Gross residual disease; local recurrence almost certain |
| Marginal | Through the pseudocapsule or reactive zone | Microscopic residual disease likely (satellites); high recurrence without radiotherapy |
| Wide | Through normal tissue outside the reactive zone, within the compartment | Standard oncological goal; low recurrence, especially with radiotherapy |
| Radical | Removal of the entire anatomical compartment | Rarely needed today; often equivalent to amputation for intracompartmental disease |

The adequacy of a margin depends on its **quality** as well as its width. An intact fascial layer, periosteum or epineurium provides a better barrier than an equal thickness of fat or muscle. A wide margin of about 1–2 cm of normal tissue, or an intact fascial barrier, is commonly accepted. Where a tumour abuts a major nerve or vessel, a planned close margin can be accepted by dissecting in the epineurial or adventitial plane and adding radiotherapy, rather than sacrificing the structure.`
        },
        {
          title: 'Operative principles',
          content: `1. Plan the incision longitudinally on a limb and ellipse out the biopsy track and any drain site in continuity with the specimen.
2. Raise flaps only as far as needed; extensive flap elevation contaminates new tissue planes.
3. Do not see the tumour: dissect through normal tissue around it, taking the pseudocapsule and a cuff of normal tissue, with the overlying fascia and the involved muscle or muscles.
4. Identify and protect the neurovascular bundles proximally and distally in normal tissue before approaching the tumour.
5. Resect and reconstruct major vessels if they are encased (vascular grafting); a major nerve may be sacrificed if necessary, accepting the functional deficit and considering tendon transfers.
6. Mark the tumour bed with clips to guide postoperative radiotherapy.
7. Orientate the specimen for the pathologist with sutures and a diagram, and ink the margins.
8. Achieve haemostasis, bring drains out close to and in line with the incision, and close or reconstruct with well-vascularised tissue, particularly when the bed has been or will be irradiated.

**Indications for amputation** include tumours involving the major neurovascular bundle where reconstruction is not possible, extensive bone or joint involvement, recurrent disease in a previously irradiated limb where limb-sparing surgery would leave a useless limb, fungating infected tumours in patients who cannot otherwise be palliated, and the absence of radiotherapy when only an amputation can give an adequate margin.`
        },
        {
          title: 'Radiotherapy and chemotherapy',
          content: `**Radiotherapy** is recommended for most intermediate and high-grade (grade 2–3) STS larger than 5 cm, and for close or positive margins.

| Feature | Preoperative radiotherapy | Postoperative radiotherapy |
|---|---|---|
| Typical dose | About 50 Gy in 25 fractions | About 60–66 Gy, field larger |
| Target volume | Smaller, defined by intact tumour | Whole operative bed, scars and drain sites |
| Wound complications | Higher (about 35% versus 17% in the NCIC SR2 trial) | Lower |
| Late fibrosis, oedema, joint stiffness | Less | More |
| Local control | Similar | Similar |

The NCIC SR2 trial (O'Sullivan and colleagues, Lancet 2002) established this trade-off. Many centres now prefer preoperative radiotherapy for limb sarcomas, accepting more early wound problems in exchange for better long-term function, and plan flap reconstruction to reduce wound breakdown. For retroperitoneal sarcoma, the STRASS trial (Bonvalot and colleagues, Lancet Oncology 2020) found no overall benefit of preoperative radiotherapy, although subgroup analysis suggested benefit for liposarcoma.

**Chemotherapy** with doxorubicin, alone or combined with ifosfamide, is the standard first-line treatment for metastatic STS. Its role in the adjuvant or neoadjuvant treatment of localised adult STS is debated and is usually reserved for high-risk, large, high-grade tumours of chemosensitive types (for example synovial sarcoma and myxoid liposarcoma) in fit patients. **Rhabdomyosarcoma** in children, by contrast, is highly chemosensitive and is treated primarily with multi-agent chemotherapy (for example vincristine, actinomycin D and cyclophosphamide), with surgery and radiotherapy for local control. **Pulmonary metastasectomy** is considered for patients with a limited number of resectable lung metastases, a controlled primary and a long disease-free interval.`
        },
        {
          title: 'The unplanned excision',
          content: `An **unplanned excision** (sometimes called a "whoops" procedure) is the removal of a sarcoma without preoperative imaging or biopsy, usually as a presumed lipoma or cyst, typically through a transverse incision with the tumour shelled out of its pseudocapsule. The margins are usually positive or unknown, the operative field is contaminated, and the subsequent re-excision has to remove a much larger volume of tissue.

Management:

1. Refer to the sarcoma team with the operation note and histology; arrange expert pathological review.
2. Stage with MRI of the operative site (ideally before haematoma and oedema obscure it) and CT of the chest.
3. Perform **re-excision of the entire tumour bed**, including the scar, drain sites and all contaminated tissue planes, with a wide margin; residual tumour is found in a substantial proportion of re-excision specimens.
4. Add radiotherapy as indicated, and reconstruct the resulting defect, often with a flap.

The best management is prevention: image any mass with red-flag features before touching it, and never shell out a deep or large mass on the assumption that it is a lipoma.`
        },
        {
          title: 'Retroperitoneal sarcoma',
          content: `Retroperitoneal sarcomas are mostly liposarcomas (well-differentiated and dedifferentiated) and leiomyosarcomas. They should be managed in high-volume centres because the first operation is the best chance of cure. Diagnosis is by contrast-enhanced CT, with percutaneous core biopsy through a retroperitoneal approach that avoids contaminating the peritoneal cavity. Surgery aims at **complete en bloc resection**, which often requires removal of adherent but uninvolved organs (kidney, colon, psoas, adrenal) to achieve a clear margin, an approach termed compartmental or extended resection. Local recurrence, rather than distant metastasis, is the main cause of death in retroperitoneal liposarcoma.`
        }
      ]
    },
    {
      title: 'Reconstruction, Complications and Follow-up',
      content: `Oncological clearance comes first; reconstruction must never compromise it. The defect left after excision of a skin or soft tissue malignancy is closed using the familiar reconstructive options: direct closure, healing by secondary intention (useful in concave facial sites such as the medial canthus), skin grafts, local flaps, regional flaps and free tissue transfer.

The most important principle is **timing in relation to margin status**. A local flap rotates and advances tissue around the defect; if a margin is later reported as involved, the surgeon can no longer tell where the residual tumour lies, and re-excision becomes a guess.`,
      subsections: [
        {
          title: 'Principles of reconstruction',
          content: `- **Confirm margins before definitive flap reconstruction** whenever clearance is uncertain (morphoeic BCC, DFSP, lentigo maligna, recurrent tumours, large cSCC). Options include Mohs surgery, frozen section, or staged ("slow Mohs") excision with temporary dressing or skin grafting, followed by flap reconstruction once paraffin sections confirm clear margins.
- **Skin grafts** are excellent for monitoring recurrence because they are thin, and are acceptable on a well-vascularised bed. They fail on bare bone, tendon without paratenon, cartilage without perichondrium, or irradiated tissue.
- **Flaps** are needed to cover exposed vital structures (bone, joints, vessels, nerves, tendons), irradiated beds, and weight-bearing or functionally critical areas, and to provide bulk after sarcoma resection. Before or after radiotherapy, well-vascularised flap cover reduces wound breakdown.
- **Facial reconstruction** follows aesthetic subunits: forehead flaps for the nose, Abbe or Karapandzic flaps for lip defects, wedge excision for small lip and eyelid tumours, and full-thickness skin grafts from the post-auricular or supraclavicular region for colour match.
- **Function after sarcoma resection**: muscle resections may be compensated by tendon transfers; nerve loss by bracing or tendon transfers; vascular reconstruction by vein or prosthetic grafts.
- **The sole of the foot** needs durable, sensate, glabrous cover where possible (medial plantar flap for the heel).`
        },
        {
          title: 'Complications and their management',
          content: `| Complication | Context | Management and prevention |
|---|---|---|
| Positive margin | Any excision | Re-excise if possible; radiotherapy if not; delay flap closure when doubt exists |
| Wound dehiscence and infection | Sarcoma surgery after radiotherapy; groin dissection | Flap cover of irradiated beds; drains; antibiotic prophylaxis; early debridement |
| Graft loss | Poor bed, haematoma, shear | Prepare bed, haemostasis, tie-over or negative pressure dressing |
| Seroma | Groin, axillary dissection; large sarcoma resections | Drains until output is low; aspiration; quilting sutures |
| Lymphoedema | Groin and axillary dissection, radiotherapy | Compression, elevation, physiotherapy; avoid unnecessary dissection |
| Skin flap necrosis | Inguinal dissection | Careful flap thickness; sartorius transposition to protect femoral vessels |
| Nerve injury | Sarcoma resection, neck dissection | Preoperative counselling; identify nerves early |
| Recurrence | All tumours | Follow-up schedule; re-staging; salvage surgery |
| Late radiation effects | Sarcoma, head and neck | Fibrosis, fracture, radiation-associated sarcoma; plan reconstruction accordingly |`
        },
        {
          title: 'Prognosis and follow-up',
          content: `Prognosis differs widely between these tumours, and follow-up is designed around the timing and pattern of recurrence.

- **BCC**: cure rates after adequate excision or Mohs surgery are very high. Recurrence is mainly local. Patients have a substantial risk of developing new BCCs and should be taught self-examination and sun protection; follow-up is often limited for low-risk tumours.
- **cSCC**: most recurrences and nodal metastases appear within the first two years. High-risk patients are reviewed every few months for the first two years with examination of the scar and regional nodes, and ultrasound of the nodal basin where appropriate. Marjolin's ulcers carry a worse prognosis, especially with nodal disease.
- **Melanoma**: prognosis is determined by stage (Breslow thickness, ulceration, nodal and distant disease). Follow-up includes skin and nodal examination, patient education in self-examination, and imaging for higher-stage disease; most recurrences occur in the first few years but late recurrence is possible. Patients also have a raised risk of a second primary melanoma. Acral melanoma in Africans has a poor overall outcome largely because of late presentation.
- **DFSP**: excellent survival; the problem is local recurrence after inadequate excision, so the scar is examined periodically for several years.
- **Kaposi sarcoma**: outcome depends on immune reconstitution with antiretroviral therapy, tumour extent and systemic illness.
- **Soft tissue sarcoma**: prognosis depends on grade, size, depth, site, histological subtype and margin status. High-grade, large, deep tumours have a high risk of lung metastasis. Follow-up includes clinical examination and imaging of the primary site (MRI or ultrasound) and the chest (CT or radiograph), more frequently for high-grade tumours in the first two to three years.`
        },
        {
          title: 'Prognostic factors summarised',
          content: `| Tumour | Main adverse prognostic factors |
|---|---|
| BCC | Morphoeic or infiltrative subtype, central face site, recurrent tumour, perineural invasion |
| cSCC | Size 2 cm or more, thickness over 2 mm, poor differentiation, perineural invasion, immunosuppression, scar origin, nodal metastasis |
| Melanoma | Breslow thickness, ulceration, mitotic rate, nodal involvement, distant metastasis, raised LDH |
| STS | High grade, size over 5 cm, deep location, positive margins, retroperitoneal site, certain subtypes |`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `The same oncological principles apply to every patient, but some groups need particular care in diagnosis, counselling and treatment planning.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Rhabdomyosarcoma** is the commonest STS of childhood, arising in the head and neck (including the orbit), genitourinary tract and limbs. Embryonal and alveolar types differ in prognosis (alveolar, often carrying PAX3 or PAX7 fusions with FOXO1, is worse). Treatment is multimodal under a paediatric oncology protocol; the surgeon's role is biopsy, resection where it can be achieved without mutilation, and sampling of regional nodes in limb primaries.
- **Infantile fibrosarcoma** carries an ETV6–NTRK3 fusion and can respond to NTRK inhibitors.
- **Large and giant congenital melanocytic naevi** carry a raised lifetime risk of melanoma; management is individualised (observation, staged excision with tissue expansion), and new nodules within them must be biopsied.
- **Xeroderma pigmentosum** and **albinism** produce skin cancers in childhood and demand strict photoprotection and surveillance.
- Childhood melanoma is rare and may be misdiagnosed as a Spitz naevus; histological review by an expert is important.
- Most lumps in children are benign (haemangiomas, vascular malformations, dermoid cysts, lymph nodes), but a deep, enlarging, firm mass needs imaging before biopsy, as in adults.`
        },
        {
          title: 'The elderly',
          content: `- BCC, cSCC, lentigo maligna melanoma, Merkel cell carcinoma and angiosarcoma are diseases of the elderly.
- Comorbidity and frailty influence the choice between surgery under local anaesthesia, radiotherapy and topical or watchful approaches for low-risk tumours. Chronological age alone is not a reason to deny curative surgery.
- Simple procedures (excision with graft, wedge excisions) under local anaesthesia are often safer than complex flaps under general anaesthesia.
- Anticoagulant and antiplatelet therapy should usually be continued for minor skin surgery, with careful haemostasis, after balancing bleeding and thrombotic risk.`
        },
        {
          title: 'Pregnancy',
          content: `- A changing naevus in pregnancy should not be dismissed as hormonal; it should be biopsied.
- Excision under local anaesthesia is safe in pregnancy; lidocaine is the usual agent. Definitive wide excision should not be delayed for melanoma.
- **SLNB** can be performed with technetium-99m colloid alone, as the fetal radiation dose is very low; **blue dye is usually avoided** because of the risk of maternal anaphylaxis.
- CT imaging is minimised; ultrasound and MRI without gadolinium are preferred where staging is needed.
- Systemic therapy (immunotherapy, targeted agents) is generally avoided in pregnancy, so decisions about advanced disease require multidisciplinary and obstetric input.
- Most studies suggest that pregnancy itself has little or no effect on prognosis when melanoma is matched for stage, although some meta-analyses report a modestly worse outcome; diagnosis is often delayed.`
        },
        {
          title: 'People living with albinism or HIV',
          content: `**Albinism**: lifelong sun avoidance and protection (wide-brimmed hats, long sleeves, high-SPF broad-spectrum sunscreen), skin examination every few months, treatment of actinic keratoses (cryotherapy, topical 5-fluorouracil) and early excision of any suspicious lesion. Many skin cancers in this group arise on the head and neck and need careful reconstruction. Social stigma, poverty and outdoor occupations compound the risk, so advocacy and community programmes are part of the surgeon's role.

**HIV**: Kaposi sarcoma, aggressive cSCC (including anogenital SCC linked to HPV) and occasionally other tumours are more frequent. Antiretroviral therapy, adequate nutrition and screening for opportunistic infection are part of oncological care, and wound healing is usually satisfactory when the CD4 count is reasonable and the patient is on effective treatment.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most Nigerian and West African surgeons work without Mohs surgery, routine frozen section, lymphoscintigraphy, widely available MRI, timely histopathology or affordable immunotherapy. Radiotherapy machines are few and waiting lists long. These constraints are real, but they do not alter the biology of the tumours. The challenge is to deliver oncologically sound care with the tools available.`,
      subsections: [
        {
          title: 'Practical adaptations',
          content: `- **Biopsy before major surgery, always.** Histology is cheap compared with the cost of an inappropriate operation. Send every excised lesion for histology, however benign it looks.
- **Staged excision instead of Mohs**: excise with the recommended margin, close with a temporary dressing or skin graft, wait for paraffin histology of orientated, inked margins, then re-excise if needed and reconstruct definitively.
- **Sentinel node biopsy without nuclear medicine**: blue dye alone has a lower identification rate than the combined technique and should be used with caution and in experienced hands. Where SLNB is not possible, careful clinical and ultrasound surveillance of the nodal basin, with FNAC of suspicious nodes and therapeutic dissection, is a reasonable alternative, and completion dissection may be preferred when follow-up is unreliable.
- **Sarcoma imaging**: if MRI is unavailable or unaffordable, use ultrasound and CT, and still perform a planned core biopsy along the line of the definitive incision. Chest radiography can stage when CT cannot be obtained, recognising its limits.
- **When radiotherapy is unavailable**, wider margins, including compartmental resection, may be needed to reduce local recurrence, and in some cases amputation offers the most reliable local control. This should be a deliberate multidisciplinary decision rather than a default.
- **Late presentation**: large, fungating tumours need resuscitation, nutritional support, wound care with antiseptic and charcoal dressings, transfusion, and control of infection before definitive surgery. Palliative excision or amputation for pain, bleeding and smell is sometimes justified even when cure is not possible.
- **Patient pathways**: counsel early about the need for histology, possible amputation and follow-up; involve social workers; and link patients to oncology and palliative care services, cancer support groups and any access programmes for systemic therapy.
- **Prevention and early detection**: public education about changing moles, especially on the soles, about chronic wounds and scars, and about sun protection for people with albinism; examination of the feet of every adult in clinic is a simple, cost-free habit.
- **Multidisciplinary tumour boards**, even virtual ones linking teaching hospitals, improve decisions for rare tumours such as sarcoma.`
        },
        {
          title: 'A stepwise approach for the referring doctor',
          content: `1. Take a careful history and examination, including the soles, nails, scars and regional nodes.
2. Decide whether the lesion is clearly benign, possibly malignant or a possible sarcoma (apply the red-flag criteria).
3. For a possible skin cancer, take an appropriate biopsy and send it for histology.
4. For a possible sarcoma, do not biopsy or excise; arrange imaging and refer to the team that will perform the definitive surgery.
5. On receiving a malignant diagnosis, stage the disease and discuss it at a multidisciplinary meeting.
6. Perform excision with the correct margin for the tumour and its risk group, with node staging where indicated.
7. Confirm clear margins before definitive reconstruction when there is any doubt.
8. Arrange adjuvant treatment, follow-up and patient education.`
        }
      ]
    }
  ],

  keyPoints: [
    "In Black Africans, squamous cell carcinoma is the commonest skin cancer and arises mainly in chronic ulcers, scars and the skin of people living with albinism; melanoma is mostly acral lentiginous on the sole and presents late",
    "Any chronic ulcer or scar that fails to heal or changes character must be biopsied at several points from the edge to exclude Marjolin's ulcer",
    "BCC is locally destructive but rarely metastasises; a 4 mm margin clears most small well-defined primary tumours, while high-risk facial and morphoeic tumours need wider margins or complete margin control such as Mohs surgery",
    "cSCC margins are 4 mm for low-risk and 6 mm (or more) for high-risk tumours; regional nodes must be examined and proven nodal disease treated by therapeutic dissection",
    "Breslow thickness is the most important prognostic factor in localised melanoma and determines both the excision margin (0.5–1 cm in situ, 1 cm up to 1 mm, 1–2 cm for 1–2 mm, 2 cm beyond 2 mm) and the need for sentinel node biopsy",
    "Suspected melanoma should have an excision biopsy with a 1–3 mm margin, orientated to allow later wide excision; shave biopsy is avoided",
    "Sentinel node biopsy is offered for melanoma of T2 and above and considered for T1b; it stages accurately but MSLT-II showed that completion dissection for a positive sentinel node does not improve melanoma-specific survival",
    "A soft tissue mass larger than 5 cm, deep to fascia, growing, painful or recurrent should be imaged (MRI) and biopsied by core needle along the planned incision before any excision",
    "Sarcoma grade (FNCLCC) is the strongest predictor of metastasis; size, depth and margin status also determine outcome, and the lungs are the commonest metastatic site",
    "Limb-sparing surgery with a wide margin plus radiotherapy gives survival equivalent to amputation for most extremity sarcomas; preoperative radiotherapy causes more wound complications but less late fibrosis",
    "An unplanned excision of a sarcoma requires re-excision of the entire tumour bed, scar and contaminated planes, not observation",
    "DFSP needs 2–3 cm margins including fascia or complete margin control, and flap reconstruction should be delayed until margins are confirmed",
    "Kaposi sarcoma is HHV-8 driven; antiretroviral therapy and chemotherapy are the mainstay, and surgery is mainly for diagnosis and palliation"
  ],

  examTips: [
    "Examiners expect you to state melanoma margins by Breslow thickness and to know that margins wider than 2 cm confer no survival benefit; quote the AJCC 8th T categories correctly (T1a under 0.8 mm without ulceration)",
    "When asked about a pigmented lesion on the sole of an African patient, describe acral lentiginous melanoma, examine the groin nodes and popliteal fossa, and state that the biopsy must allow Breslow measurement",
    "In the long case of a leg ulcer arising in a burn scar, the expected answer is Marjolin's ulcer: multiple edge biopsies, X-ray of the underlying bone, groin node assessment, wide excision with graft or amputation, and node dissection if proven",
    "Know MSLT-I and MSLT-II by name and conclusion; Part II candidates should also mention DeCOG-SLT and the shift to nodal ultrasound surveillance",
    "For a soft tissue mass viva, recite the red flags (over 5 cm, deep, growing, painful, recurrent) and the biopsy rules; never propose excision biopsy of a large deep mass",
    "Be able to calculate an FNCLCC grade from differentiation, mitoses and necrosis, and to state the Enneking margin types",
    "When describing BCC, mention its subtypes, the 4 mm margin for small low-risk tumours (Wolf and Zitelli) and the indications for Mohs surgery"
  ],

  clinicalPearls: [
    "Always take the patient's shoes and socks off: acral melanoma hides on the sole and is dismissed as a corn or a healing wound",
    "A non-healing ulcer in an old burn scar is a squamous cell carcinoma until several edge biopsies prove otherwise",
    "Hutchinson's sign, pigment spreading onto the nail fold, turns a subungual pigmented band into a presumed melanoma",
    "If you cannot measure Breslow thickness, you cannot plan the margin: avoid shave biopsy of a suspected melanoma",
    "Never shell out a deep or large lump through a transverse limb incision; the scar and haematoma will define the next, much larger, operation",
    "Do not close a defect with a local flap until you are sure the margins are clear; a graft or temporary dressing keeps the map intact",
    "An enlarged groin node next to an infected ulcer may be reactive; treat the infection, then reassess with ultrasound and FNAC before dissection",
    "A purple or dark nodule on the foot of a patient with HIV is Kaposi sarcoma until biopsy says otherwise, and starting antiretroviral therapy is the first treatment"
  ],

  commonMistakes: [
    "Treating a pigmented plantar lesion or a subungual band as a fungal infection, wart or trauma for months without biopsy",
    "Dressing chronic ulcers and unstable scars for years without biopsy, so that Marjolin's ulcer presents with fixed groin nodes and bone invasion",
    "Shave or partial superficial biopsy of a suspected melanoma, preventing accurate Breslow measurement and staging",
    "Excising a suspected sarcoma without imaging, through a transverse incision, or performing an open biopsy that contaminates other compartments",
    "Using excessive melanoma margins of 3–5 cm, which add morbidity without survival benefit, or inadequate margins for DFSP and morphoeic BCC",
    "Reconstructing with a local flap before margins are known, making re-excision of a positive margin inaccurate",
    "Discarding excised lumps without sending them for histology",
    "Performing wide local excision before sentinel node biopsy, which can disturb lymphatic drainage and reduce the accuracy of mapping"
  ],

  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.",
    "Neligan PC, editor. Plastic Surgery. 4th ed. Philadelphia: Elsevier; 2018.",
    "Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.",
    "Gershenwald JE, Scolyer RA, Hess KR, et al. Melanoma staging: evidence-based changes in the American Joint Committee on Cancer eighth edition cancer staging manual. CA Cancer J Clin. 2017;67(6):472–492.",
    "Morton DL, Thompson JF, Cochran AJ, et al. Final trial report of sentinel-node biopsy versus nodal observation in melanoma. N Engl J Med. 2014;370(7):599–609.",
    "Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med. 2017;376(23):2211–2222.",
    "Leiter U, Stadler R, Mauch C, et al. Complete lymph node dissection versus no dissection in patients with sentinel lymph node biopsy positive melanoma (DeCOG-SLT): a multicentre, randomised, phase 3 trial. Lancet Oncol. 2016;17(6):757–767.",
    "Wolf DJ, Zitelli JA. Surgical margins for basal cell carcinoma. Arch Dermatol. 1987;123(3):340–344.",
    "Brodland DG, Zitelli JA. Surgical margins for excision of primary cutaneous squamous cell carcinoma. J Am Acad Dermatol. 1992;27(2):241–248.",
    "Keohane SG, Botting J, Budny PG, et al. British Association of Dermatologists guidelines for the management of people with cutaneous squamous cell carcinoma 2020. Br J Dermatol. 2021;184(3):401–414.",
    "Rosenberg SA, Tepper J, Glatstein E, et al. The treatment of soft-tissue sarcomas of the extremities: prospective randomized evaluations of (1) limb-sparing surgery plus radiation therapy compared with amputation and (2) the role of adjuvant chemotherapy. Ann Surg. 1982;196(3):305–315.",
    "O'Sullivan B, Davis AM, Turcotte R, et al. Preoperative versus postoperative radiotherapy in soft-tissue sarcoma of the limbs: a randomised trial. Lancet. 2002;359(9325):2235–2241.",
    "Bonvalot S, Gronchi A, Le Péchoux C, et al. Preoperative radiotherapy plus surgery versus surgery alone for patients with primary retroperitoneal sarcoma (EORTC-62092: STRASS): a multicentre, open-label, randomised, phase 3 trial. Lancet Oncol. 2020;21(10):1366–1377.",
    "Patel SP, Othus M, Chen Y, et al. Neoadjuvant–adjuvant or adjuvant-only pembrolizumab in advanced melanoma. N Engl J Med. 2023;388(9):813–823.",
    "WHO Classification of Tumours Editorial Board. Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed, vol 3. Lyon: International Agency for Research on Cancer; 2020.",
    "National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Cutaneous Melanoma; Basal Cell Skin Cancer; Squamous Cell Skin Cancer; Soft Tissue Sarcoma. Current versions. Plymouth Meeting, PA: NCCN."
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: "A 45-year-old woman has an excision biopsy of a pigmented lesion on her thigh. Histology shows a superficial spreading melanoma with Breslow thickness 1.6 mm, no ulceration and clear narrow margins. Clinical examination and groin ultrasound are normal. Which plan is most appropriate?",
      options: [
        "Wide local excision with a 5 mm margin and nodal observation",
        "Wide local excision with a 3 cm margin including deep fascia",
        "Wide local excision with a 1–2 cm margin and sentinel lymph node biopsy at the same operation",
        "Wide local excision with a 2 cm margin and elective superficial inguinal dissection",
        "No further surgery because the biopsy margins are clear"
      ],
      correctAnswer: 2,
      explanation: "This is a T2a melanoma (more than 1.0 to 2.0 mm, not ulcerated). Recommended margins are 1–2 cm, and sentinel node biopsy is recommended for T2 and above in clinically node-negative patients, ideally at the same operation before lymphatics are disturbed. A 5 mm margin is for in situ disease. Margins of 3 cm or more and routine fascial excision add morbidity without survival benefit. Elective node dissection is not standard, and a clear diagnostic biopsy margin is not a therapeutic excision."
    },
    {
      id: 'q2',
      question: "A 52-year-old farmer from Enugu presents with a 5 cm fungating ulcer on the leg arising in a burn scar he sustained as a child. The edge is everted and indurated, and there is a 2 cm firm, mobile node in the ipsilateral groin. What is the most appropriate next step?",
      options: [
        "Multiple incisional biopsies from the ulcer edge, radiograph of the underlying bone and FNAC of the groin node",
        "Split-thickness skin grafting after a week of saline dressings",
        "Excision of the ulcer with a 4 mm margin and primary closure",
        "Immediate above-knee amputation",
        "Superficial inguinal lymph node dissection followed by grafting of the ulcer"
      ],
      correctAnswer: 0,
      explanation: "This is a probable Marjolin's ulcer, a squamous cell carcinoma in a chronic burn scar. Treatment must follow tissue diagnosis from several edge biopsies, assessment of the underlying bone, and cytological confirmation of the node, which may be reactive from infection. Grafting without biopsy leaves cancer behind. A 4 mm margin is inadequate for this aggressive tumour. Amputation or dissection may eventually be needed but should not precede diagnosis and staging."
    },
    {
      id: 'q3',
      question: "A 38-year-old man has a painless mass in the posterior thigh that has grown over six months. It measures 9 cm, is firm and appears deep to the fascia. Which is the most appropriate initial management?",
      options: [
        "Excision biopsy through a transverse incision to obtain the whole lesion",
        "Fine needle aspiration cytology in the clinic and excision if benign",
        "Open incisional biopsy through a skin crease incision",
        "Observation with repeat clinical examination in three months",
        "MRI of the thigh followed by image-guided core needle biopsy planned with the operating surgeon"
      ],
      correctAnswer: 4,
      explanation: "A deep mass over 5 cm that is growing has two red flags for sarcoma. MRI defines anatomy and guides biopsy, and core needle biopsy along the line of the future incision gives diagnosis and grade while allowing the track to be excised. Excision biopsy, especially through a transverse incision, contaminates tissue planes and leads to a larger resection. FNAC alone is usually insufficient for diagnosis and grading. Observation delays treatment of a probable malignancy."
    },
    {
      id: 'q4',
      question: "A 60-year-old man with oculocutaneous albinism has a 1.5 cm well-defined nodular lesion on the upper back. Biopsy shows a nodular basal cell carcinoma with no perineural invasion. Which treatment is most appropriate?",
      options: [
        "Mohs micrographic surgery as the only acceptable option",
        "Excision with a 4 mm peripheral margin including subcutaneous fat",
        "Excision with a 2 cm margin and sentinel node biopsy",
        "Topical imiquimod for twelve weeks",
        "Oral vismodegib"
      ],
      correctAnswer: 1,
      explanation: "This is a low-risk BCC: primary, well defined, under 2 cm, nodular, on the trunk. Wolf and Zitelli showed that a 4 mm margin clears about 95% of such tumours. Mohs is best reserved for high-risk, recurrent or facial tumours. A 2 cm margin with node staging is a melanoma approach, unnecessary for a tumour that rarely metastasises. Imiquimod is suitable for superficial BCC, not nodular. Vismodegib is for locally advanced or metastatic disease."
    },
    {
      id: 'q5',
      question: "A 58-year-old woman presents with a black lesion on the sole of her heel that she has treated as a corn for two years. It is 3 cm across with an irregular border and a raised nodule. Which subtype of melanoma is most likely?",
      options: [
        "Superficial spreading melanoma",
        "Lentigo maligna melanoma",
        "Desmoplastic melanoma",
        "Acral lentiginous melanoma",
        "Mucosal melanoma"
      ],
      correctAnswer: 3,
      explanation: "Acral lentiginous melanoma arises on the palms, soles and nail units, is not related to sun exposure, and is the commonest subtype in Black Africans; delay in diagnosis is typical because lesions are mistaken for corns or injuries. Superficial spreading melanoma predominates in white populations on intermittently exposed skin. Lentigo maligna melanoma arises on the chronically sun-damaged face of the elderly. Desmoplastic melanoma is usually amelanotic and scar-like, and mucosal melanoma arises on mucous membranes."
    },
    {
      id: 'q6',
      question: "A patient with a T3a melanoma of the calf has a positive sentinel lymph node containing a 0.5 mm deposit. CT staging is negative. According to current evidence, which approach is most appropriate where reliable follow-up is available?",
      options: [
        "Nodal surveillance with regular ultrasound and consideration of adjuvant systemic therapy",
        "Immediate completion inguinal and iliac dissection because it improves melanoma-specific survival",
        "Above-knee amputation",
        "Radiotherapy to the groin alone without follow-up",
        "Re-excision of the primary site with a 5 cm margin"
      ],
      correctAnswer: 0,
      explanation: "MSLT-II and DeCOG-SLT showed that immediate completion dissection after a positive sentinel node did not improve melanoma-specific survival compared with ultrasound surveillance, although it improved regional control. Surveillance plus discussion of adjuvant immunotherapy or targeted therapy is now standard. Amputation has no role. Radiotherapy without surveillance is not standard and adds lymphoedema. Wider primary margins beyond 2 cm do not improve survival."
    },
    {
      id: 'q7',
      question: "A 30-year-old man has a 6 cm firm, nodular plaque on the anterior chest wall that has grown slowly over four years. Biopsy shows spindle cells in a storiform pattern infiltrating fat, strongly CD34 positive. Which surgical plan is most appropriate?",
      options: [
        "Excision with a 4 mm margin and immediate rotation flap closure",
        "Observation because the tumour is benign",
        "Wide excision with 2–3 cm margins including fascia, with delayed reconstruction once margins are confirmed",
        "Radiotherapy alone",
        "Excision with a 1 cm margin and sentinel lymph node biopsy"
      ],
      correctAnswer: 2,
      explanation: "The features indicate dermatofibrosarcoma protuberans. Its finger-like microscopic extensions explain high recurrence after narrow excision, so wide excision including fascia, or Mohs surgery, is required. Reconstruction is delayed until margins are confirmed, because an immediate flap distorts the anatomy if re-excision is needed. DFSP is a sarcoma, not benign. Radiotherapy is an adjunct, not primary treatment. Sentinel node biopsy is not indicated because nodal spread is rare."
    },
    {
      id: 'q8',
      question: "A sarcoma has the following features on core biopsy: histological type certain but not closely resembling normal tissue, 14 mitoses per 10 high-power fields, and necrosis involving 60% of the tumour. What is its FNCLCC grade?",
      options: [
        "Grade 1, score 3",
        "Grade 1, score 4",
        "Grade 2, score 5",
        "Grade 2, score 4",
        "Grade 3, score 6"
      ],
      correctAnswer: 4,
      explanation: "In the FNCLCC system, differentiation where the type is certain scores 2; 10–19 mitoses per 10 high-power fields scores 2; necrosis of 50% or more scores 2. The total is 6, which falls in the 6–8 range for grade 3. Scores of 2–3 are grade 1 and 4–5 grade 2. The common error is to score necrosis on a 1–3 scale like the other features; necrosis is scored 0, 1 or 2."
    },
    {
      id: 'q9',
      question: "A surgeon removed a presumed lipoma from the forearm of a 40-year-old woman through a transverse incision. Histology shows a high-grade myxofibrosarcoma with tumour at the inked margin. What is the most appropriate management?",
      options: [
        "Observation with clinical review every six months",
        "Re-staging with MRI and chest CT, then re-excision of the whole tumour bed, scar and contaminated planes, with radiotherapy",
        "Postoperative radiotherapy without further surgery as the definitive treatment",
        "Doxorubicin chemotherapy alone",
        "Immediate amputation through the elbow"
      ],
      correctAnswer: 1,
      explanation: "This is an unplanned excision with a positive margin. The standard is referral to a sarcoma team, MRI of the operative site and chest CT, then wide re-excision of the tumour bed including the scar and all contaminated tissue, usually with radiotherapy. Residual tumour is common. Observation risks recurrence. Radiotherapy alone after a positive margin gives inferior control. Chemotherapy is not definitive local treatment, and amputation is rarely needed when limb-sparing re-excision is feasible."
    },
    {
      id: 'q10',
      question: "A 34-year-old woman living with HIV, not on treatment, has multiple purple-brown nodules on both feet, palatal lesions and leg oedema. Biopsy confirms Kaposi sarcoma. What is the most important first step in management?",
      options: [
        "Wide excision of all foot lesions with skin grafting",
        "Below-knee amputation of the worse limb",
        "Radiotherapy to the feet before any other treatment",
        "Start antiretroviral therapy and refer for systemic chemotherapy",
        "Intralesional steroid injections"
      ],
      correctAnswer: 3,
      explanation: "AIDS-associated Kaposi sarcoma is a systemic, HHV-8 driven disease. Immune reconstitution with antiretroviral therapy is fundamental and causes regression in many patients; widespread or visceral disease also needs chemotherapy such as liposomal doxorubicin or paclitaxel, or bleomycin and vincristine where these are unavailable. Excision cannot address multifocal disease, and amputation is rarely justified. Radiotherapy suits local symptomatic lesions but is not first priority. Steroids may worsen KS."
    },
    {
      id: 'q11',
      question: "A 55-year-old man has a longitudinal brown-black band in the nail of his right thumb that has widened over a year, with pigment extending onto the proximal nail fold. Which is the most appropriate next step?",
      options: [
        "Reassurance and review in one year",
        "Biopsy of the nail matrix after nail plate removal",
        "Topical antifungal therapy for three months",
        "Amputation of the thumb at the metacarpophalangeal joint without biopsy",
        "Trephination to drain a subungual haematoma"
      ],
      correctAnswer: 1,
      explanation: "A widening longitudinal melanonychia with Hutchinson's sign (pigment on the nail fold) is highly suspicious of subungual melanoma. Diagnosis requires biopsy of the nail matrix, the origin of the pigment, after removing the nail plate. Reassurance and antifungals delay diagnosis. Amputation must not be done without histology, and when needed the level is guided by the tumour, usually through the interphalangeal joint. A haematoma grows out with the nail and does not involve the fold."
    },
    {
      id: 'q12',
      question: "A 70-year-old man has a 1.2 cm poorly defined, pale, scar-like plaque on the ala of the nose. Biopsy confirms morphoeic basal cell carcinoma. Which treatment offers the highest cure rate with the best tissue preservation?",
      options: [
        "Curettage and cautery",
        "Cryotherapy",
        "Topical 5-fluorouracil",
        "Excision with a 2 mm margin and primary closure",
        "Mohs micrographic surgery followed by reconstruction"
      ],
      correctAnswer: 4,
      explanation: "This BCC is high risk because of its morphoeic subtype, poorly defined edge and central facial site. Its subclinical extension makes standard margins unreliable. Mohs surgery examines the entire peripheral and deep margin and maps residual tumour, giving the highest cure rate while conserving nasal tissue. Curettage, cryotherapy and topical agents are for low-risk tumours. A 2 mm margin is inadequate even for low-risk BCC. Without Mohs, staged excision with margin confirmation is the alternative."
    },
    {
      id: 'q13',
      question: "A 25-year-old woman, 20 weeks pregnant, has a 1.4 mm non-ulcerated melanoma on the upper arm. She wishes to proceed with sentinel lymph node biopsy. Which mapping technique is most appropriate?",
      options: [
        "Technetium-99m colloid lymphoscintigraphy and gamma probe, without blue dye",
        "Isosulfan blue dye alone",
        "Combined technetium and blue dye, as in non-pregnant patients",
        "Postpone all surgery until after delivery",
        "Elective axillary dissection in place of sentinel node biopsy"
      ],
      correctAnswer: 0,
      explanation: "In pregnancy, sentinel node biopsy using technetium-99m colloid alone is considered safe because the fetal radiation dose is very low. Blue dyes are usually avoided because maternal anaphylaxis could endanger the fetus, so neither blue dye alone nor the combined technique is preferred. Delaying wide excision and staging of an invasive melanoma until delivery is not justified. Elective axillary dissection adds morbidity without benefit over sentinel node biopsy."
    },
    {
      id: 'q14',
      question: "Which feature of a primary cutaneous melanoma is the single most important prognostic factor in clinically localised disease?",
      options: [
        "Clark level of invasion",
        "Diameter of the lesion",
        "Presence of regression",
        "Breslow thickness",
        "Patient's age at diagnosis"
      ],
      correctAnswer: 3,
      explanation: "Breslow thickness, measured from the granular layer to the deepest invasive cell, is the strongest predictor of outcome in localised melanoma and defines the AJCC T category along with ulceration. Clark level is less reproducible and has been dropped from staging. Diameter is a diagnostic clue in the ABCDE checklist, not a prognostic measure. Regression is of uncertain prognostic value. Age influences outcome modestly but much less than thickness and ulceration."
    },
    {
      id: 'q15',
      question: "A 50-year-old man has a 12 cm grade 3 undifferentiated pleomorphic sarcoma of the anterior thigh, with the femoral vessels separated from it by a fat plane. Chest CT is clear. Which treatment plan is most appropriate?",
      options: [
        "Hip disarticulation",
        "Marginal excision through the pseudocapsule without radiotherapy",
        "Limb-sparing wide excision combined with radiotherapy, preoperative or postoperative",
        "Chemotherapy alone with surgery only on progression",
        "Intralesional debulking followed by observation"
      ],
      correctAnswer: 2,
      explanation: "A large, high-grade extremity sarcoma without vascular encasement should be treated by limb-sparing wide excision with radiotherapy, which gives survival equivalent to amputation, as shown by Rosenberg and colleagues. Hip disarticulation is unnecessary when a wide margin is achievable. Marginal excision leaves satellite nodules in the reactive zone, and without radiotherapy local recurrence is high. Chemotherapy is not definitive local treatment. Intralesional debulking leaves gross tumour."
    },
    {
      id: 'q16',
      question: "A randomised trial comparing preoperative with postoperative radiotherapy for limb soft tissue sarcoma (NCIC SR2) showed which of the following?",
      options: [
        "Preoperative radiotherapy markedly improved overall survival",
        "Postoperative radiotherapy caused more acute wound complications",
        "Preoperative radiotherapy produced worse local control",
        "There was no difference in any outcome between the two schedules",
        "Preoperative radiotherapy caused more wound complications but less late fibrosis"
      ],
      correctAnswer: 4,
      explanation: "O'Sullivan and colleagues found that preoperative radiotherapy roughly doubled major wound complications compared with postoperative treatment, but because the dose and field are smaller it causes less late fibrosis, oedema and joint stiffness. Local control was similar. There was no large survival advantage. Many centres now prefer preoperative treatment and plan flap closure to reduce wound problems, so stating that there was no difference in any outcome is incorrect."
    },
    {
      id: 'q17',
      question: "A 66-year-old man has a 2.5 cm ulcerated squamous cell carcinoma on the dorsum of the hand, moderately differentiated, with perineural invasion of small nerves. Axillary and epitrochlear nodes are not palpable and ultrasound is normal. Which is the most appropriate treatment of the primary?",
      options: [
        "Excision with at least a 6 mm margin including subcutaneous fat, with consideration of adjuvant radiotherapy",
        "Curettage and cautery",
        "Excision with a 2 mm margin",
        "Topical imiquimod",
        "Excision with a 4 mm margin and elective axillary dissection"
      ],
      correctAnswer: 0,
      explanation: "Size of 2 cm or more, site on the hand and perineural invasion make this a high-risk cSCC. Margins of at least 6 mm (10 mm for very high risk in BAD 2020 guidance), with a deep margin in fat and adjuvant radiotherapy considered for perineural disease, are appropriate. Curettage and topical agents are for small low-risk or in situ tumours. A 2 mm margin is inadequate. Elective node dissection in a clinically and radiologically negative basin is not recommended."
    },
    {
      id: 'q18',
      question: "In which of the following soft tissue sarcomas is regional lymph node metastasis relatively common, so that the nodal basin should be specifically assessed?",
      options: [
        "Atypical lipomatous tumour",
        "Leiomyosarcoma",
        "Epithelioid sarcoma",
        "Myxofibrosarcoma",
        "Dermatofibrosarcoma protuberans"
      ],
      correctAnswer: 2,
      explanation: "Most sarcomas spread by blood to the lungs, and nodal metastasis is uncommon. Exceptions include rhabdomyosarcoma, angiosarcoma, clear cell sarcoma, epithelioid sarcoma and synovial sarcoma, in which the regional nodes should be examined and imaged. Atypical lipomatous tumour of the limb does not metastasise. Leiomyosarcoma and myxofibrosarcoma usually spread haematogenously. Dermatofibrosarcoma protuberans rarely metastasises unless it undergoes fibrosarcomatous transformation."
    },
    {
      id: 'q19',
      question: "After excision of a 1.8 cm infiltrative basal cell carcinoma from the cheek, the surgeon plans closure. Frozen section and Mohs surgery are unavailable. Which approach is most appropriate?",
      options: [
        "Immediate cervicofacial rotation flap to close the defect in one stage",
        "Temporary dressing or skin graft, then definitive flap reconstruction once paraffin sections confirm clear margins",
        "Leave the defect to heal by secondary intention regardless of margins",
        "Radiotherapy to the defect before any closure",
        "Primary closure under tension followed by observation"
      ],
      correctAnswer: 1,
      explanation: "Infiltrative BCC has wide subclinical spread and positive margins are common. Without intraoperative margin control, staged excision with temporary cover and definitive reconstruction after paraffin histology avoids burying residual tumour under a flap, which would make targeted re-excision impossible. An immediate flap risks this exact problem. Secondary healing on the cheek may distort the eyelid or lip. Radiotherapy is not the first step, and closure under tension risks dehiscence and ectropion."
    },
    {
      id: 'q20',
      question: "A 72-year-old woman has a rapidly enlarging, painless, red dome-shaped 2 cm nodule on the forearm. Histology shows small round blue cells with paranuclear dot-like CK20 positivity and negative TTF-1. What is the most likely diagnosis?",
      options: [
        "Metastatic small cell lung carcinoma",
        "Amelanotic melanoma",
        "Cutaneous lymphoma",
        "Merkel cell carcinoma",
        "Pyogenic granuloma"
      ],
      correctAnswer: 3,
      explanation: "Merkel cell carcinoma is a neuroendocrine skin cancer of the elderly and immunosuppressed, presenting as a rapidly growing, painless, red nodule. Paranuclear dot-like CK20 positivity with negative TTF-1 is characteristic and distinguishes it from metastatic small cell lung carcinoma, which is TTF-1 positive and usually CK20 negative. Amelanotic melanoma expresses S100 and SOX10. Lymphoma expresses CD45. Pyogenic granuloma is a benign lobular capillary proliferation, not a small round cell tumour."
    },
    {
      id: 'q21',
      question: "A 47-year-old man has a 4 mm thick ulcerated plantar melanoma and a 3 cm hard, fixed node in the groin. FNAC confirms metastatic melanoma. Before definitive surgery, which investigation is most important?",
      options: [
        "Serum alkaline phosphatase alone",
        "Lymphoscintigraphy for sentinel node mapping",
        "Repeat biopsy of the primary site",
        "CT of chest, abdomen and pelvis (or PET-CT) with brain imaging",
        "Plain radiograph of the foot"
      ],
      correctAnswer: 3,
      explanation: "This patient has clinical stage III disease with a high risk of distant metastasis. Cross-sectional imaging of the chest, abdomen and pelvis, ideally with brain imaging, is needed before therapeutic lymph node dissection, because metastatic disease would change the treatment plan. Sentinel node mapping is pointless when nodes are already clinically involved. The diagnosis is established, so repeat biopsy adds nothing. Alkaline phosphatase and foot radiographs are not adequate staging investigations."
    },
    {
      id: 'q22',
      question: "A 32-year-old man has a 3 cm, soft, mobile, painless subcutaneous lump on the back that has been unchanged for five years. Ultrasound shows a well-circumscribed lesion within the subcutaneous fat consistent with a lipoma. What is the most appropriate management?",
      options: [
        "MRI, core biopsy and referral to a sarcoma centre",
        "Reassurance, or simple excision if symptomatic, with histology of the specimen",
        "Wide excision with 2 cm margins",
        "CT chest for staging",
        "Radiotherapy to prevent malignant change"
      ],
      correctAnswer: 1,
      explanation: "This lump has none of the red flags: it is under 5 cm, superficial, painless, unchanged and has benign ultrasound appearances. Reassurance or simple excision for symptoms or cosmesis is appropriate, and any excised tissue should be sent for histology. MRI and referral are for masses with red flags. Wide excision and chest staging are sarcoma treatments not justified here. Lipomas do not need radiotherapy and do not transform into liposarcoma."
    },
    {
      id: 'q23',
      question: "A 65-year-old man has a 22 cm retroperitoneal mass displacing the left kidney, with fat density and a solid enhancing nodule on CT. Core biopsy confirms dedifferentiated liposarcoma. Which surgical approach offers the best chance of cure?",
      options: [
        "Enucleation of the mass along its capsule to preserve adjacent organs",
        "Piecemeal debulking to reduce symptoms",
        "Observation because liposarcoma is a low-grade tumour",
        "Chemotherapy alone",
        "Complete en bloc resection with adherent organs such as the kidney and colon in a specialist centre"
      ],
      correctAnswer: 4,
      explanation: "In retroperitoneal sarcoma, the first operation is the best chance of cure and local recurrence is the main cause of death. Complete en bloc resection, often including adherent uninvolved organs to achieve clear margins, should be performed in a high-volume centre. Enucleation and piecemeal debulking leave tumour and spill cells. Dedifferentiated liposarcoma is aggressive, so observation is inappropriate. Chemotherapy has limited activity and is not curative for localised disease."
    },
    {
      id: 'q24',
      question: "A 6-year-old boy has a rapidly enlarging, firm mass in the orbit causing proptosis. Biopsy shows small round blue cells with desmin and myogenin positivity. Which statement about management is most accurate?",
      options: [
        "Orbital exenteration is the first-line treatment",
        "Wide excision alone without further therapy is curative",
        "Multi-agent chemotherapy is the mainstay, combined with local control by radiotherapy or surgery",
        "Observation is appropriate because spontaneous regression is common",
        "Imatinib is the standard first-line treatment"
      ],
      correctAnswer: 2,
      explanation: "This is rhabdomyosarcoma, the commonest soft tissue sarcoma of childhood; orbital primaries carry a favourable prognosis. It is highly chemosensitive, so treatment is multi-agent chemotherapy (for example vincristine, actinomycin D and cyclophosphamide) with radiotherapy or limited surgery for local control under a paediatric protocol. Exenteration is mutilating and reserved for refractory disease. Surgery alone is inadequate. Regression is not expected. Imatinib is used in DFSP and gastrointestinal stromal tumour, not rhabdomyosarcoma."
    },
    {
      id: 'q25',
      question: "A surgical resident proposes 5 cm margins for a 3.5 mm melanoma of the back, arguing that wider is safer. Which response best reflects the evidence?",
      options: [
        "Randomised trials show margins wider than 2 cm do not improve survival, so a 2 cm margin to the deep fascia is recommended",
        "A 5 cm margin is required for all melanomas over 2 mm",
        "Margins of 1 cm are adequate for all melanomas regardless of thickness",
        "Margin width is irrelevant because sentinel node biopsy determines outcome",
        "The fascia must always be excised with a 5 cm margin to prevent recurrence"
      ],
      correctAnswer: 0,
      explanation: "Randomised trials comparing narrower with wider margins showed no survival benefit beyond 2 cm, so guidelines recommend 2 cm for melanoma over 2 mm thick, down to but not routinely including the deep fascia. A 5 cm margin adds morbidity and often requires grafting without benefit. A 1 cm margin for thick melanoma increases locoregional recurrence. Margins still matter for local control even though nodal status is prognostic, and routine fascial excision does not improve outcome."
    }
  ]
};

export default article;
