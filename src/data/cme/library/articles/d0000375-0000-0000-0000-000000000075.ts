import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Soft Tissue Tumours: From Lipoma to Sarcoma',

  overview: `Soft tissue tumours are neoplasms of the non-epithelial, extraskeletal tissues of the body: fat, fibrous tissue, smooth and skeletal muscle, blood and lymphatic vessels, and the supporting tissue of peripheral nerves. By convention the definition excludes the reticuloendothelial system, glia and the supporting tissue of solid organs, although tumours of identical type do arise in viscera. They range from the commonest lump a surgeon ever removes, the subcutaneous lipoma, to some of the most aggressive cancers in medicine, the high-grade sarcomas, which may kill a young adult within two years of a first visit to a clinic.

The central clinical problem is one of proportion. Benign soft tissue tumours outnumber malignant ones by roughly a hundred to one, so almost every lump seen in a surgical outpatient clinic is benign. Yet the rare sarcoma looks, at first, exactly like the common lipoma: a painless swelling that the patient has noticed for some months. The surgeon who treats every lump as a lipoma will sooner or later "shell out" a sarcoma through its pseudocapsule, contaminate the wound and the surrounding compartment, and turn a curable tumour that could have been removed with a limb-sparing operation into one that needs an amputation or cannot be cured at all. The unplanned excision of an unsuspected sarcoma remains one of the commonest and most damaging errors in general surgical practice, in high-income and low-income countries alike.

The surgeon therefore needs three skills. First, the clinical discipline to recognise the features that make a lump suspicious, and to investigate before cutting. Second, an understanding of the biology of these tumours: how they grow, how they spread, how they are classified and graded, and why the biopsy is the most important operation the patient will have. Third, a command of the principles of treatment: wide excision with clear margins, the role of radiotherapy and chemotherapy, limb salvage and reconstruction, and the special problems of the retroperitoneum, the child and the patient who presents late.

In Nigeria and across West Africa these problems are sharpened. Patients often present late, with large, ulcerated or fungating tumours, frequently after an inadequate excision elsewhere or a period of treatment by traditional healers. Magnetic resonance imaging is expensive and not always available, immunohistochemistry and molecular pathology are limited, and access to radiotherapy is restricted. Kaposi sarcoma, driven by human herpesvirus 8 and the HIV epidemic, is a major soft tissue malignancy in our region, and dermatofibrosarcoma protuberans is seen regularly in our clinics. This lecture covers the full spectrum from the benign lump to the sarcoma, with particular attention to the decisions a surgeon in a teaching hospital in our setting has to make.`,

  learningObjectives: [
    `Define soft tissue tumours and classify them by line of differentiation and biological behaviour using the WHO (2020) categories of benign, intermediate and malignant.`,
    `Describe the common benign soft tissue tumours (lipoma, dermatofibroma, neurofibroma, schwannoma, nodular fasciitis, vascular tumours) and their management.`,
    `List the clinical red flags that should raise suspicion of soft tissue sarcoma and outline an investigation pathway for a soft tissue mass.`,
    `Explain the principles of sarcoma biopsy, including the planning of the biopsy tract and the hazards of unplanned excision.`,
    `Grade and stage soft tissue sarcomas using the FNCLCC grading system and the AJCC eighth edition staging system, and interpret the Enneking classification of surgical margins.`,
    `Outline the multidisciplinary management of extremity, truncal and retroperitoneal sarcoma, including surgery, radiotherapy, chemotherapy and targeted therapy.`,
    `Describe the management of intermediate tumours of particular importance in our setting: dermatofibrosarcoma protuberans, desmoid fibromatosis and Kaposi sarcoma.`,
    `Discuss the special features of soft tissue tumours in children (rhabdomyosarcoma), the elderly and pregnancy, and adapt sarcoma care to resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and Scope',
      content: `A **soft tissue tumour** is a neoplasm arising in the extraskeletal connective tissues, which develop largely from mesoderm, together with the tumours of the peripheral nervous system, which develop from neuroectoderm but are conventionally grouped with them. A **sarcoma** is a malignant tumour of these connective tissues; the term comes from the Greek for "fleshy growth". Sarcomas are divided into **soft tissue sarcomas** and **bone sarcomas** (osteosarcoma, chondrosarcoma, Ewing sarcoma of bone), which are managed on similar principles but are covered in other library articles.

Several terms used throughout this lecture need precise definitions.`,
      subsections: [
        {
          title: 'Key terms',
          content: `- **Benign tumour**: does not recur if adequately excised and does not metastasise (for example lipoma, schwannoma).
- **Intermediate, locally aggressive tumour**: infiltrates locally and recurs often after incomplete excision, but does not metastasise (for example desmoid fibromatosis, atypical lipomatous tumour of the limbs).
- **Intermediate, rarely metastasising tumour**: locally aggressive, with a small but real metastatic risk, usually below 2% (for example dermatofibrosarcoma protuberans, Kaposi sarcoma in the WHO scheme, plexiform fibrohistiocytic tumour).
- **Malignant tumour (sarcoma)**: has a significant risk of distant metastasis; in low-grade sarcomas this risk is small, in high-grade sarcomas it may exceed half of patients.
- **Pseudocapsule**: the compressed layer of tumour and reactive tissue around a sarcoma. It looks like a true capsule but contains tumour cells, so enucleation through it leaves disease behind.
- **Reactive zone**: the oedematous, inflamed tissue around the pseudocapsule, which may contain satellite nodules of tumour.
- **Skip lesion**: a separate focus of tumour in the same compartment, discontinuous with the main mass.
- **Unplanned excision**: removal of a sarcoma without prior imaging or diagnosis, usually as a "lump excision", leaving involved or uncertain margins.`,
        },
        {
          title: 'Why soft tissue tumours matter',
          content: `Benign soft tissue tumours are among the commonest lesions in surgical practice; lipomas alone account for a large share of all minor procedures. Sarcomas are rare, but they are a disproportionately important cause of cancer death in adolescents and young adults, and they are mismanaged more often than almost any other solid tumour because the surgeon who sees them first rarely sees them often. The best predictor of local control is the quality of the first operation, which is frequently done before the diagnosis is known.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Aetiology',
      content: `Soft tissue sarcomas account for roughly 1% of adult malignant tumours and a larger fraction of childhood cancers, in which rhabdomyosarcoma is the commonest soft tissue sarcoma. The reported incidence in high-income registries is in the order of 4–5 per 100,000 population per year. They occur at any age; the median age at diagnosis in adults is in the sixth decade, but certain types cluster in the young: rhabdomyosarcoma in children, synovial sarcoma in adolescents and young adults, and undifferentiated pleomorphic sarcoma and liposarcoma in older adults.

The **anatomical distribution** is broadly consistent across series: about half arise in the extremities, with the thigh the single commonest site; the rest are found in the trunk wall, retroperitoneum, viscera and the head and neck. Most extremity sarcomas lie deep to the investing fascia.

Robust population-based incidence figures for sarcoma in Nigeria are lacking, and the surgeon should be cautious about quoting numbers. Hospital-based series from Nigerian teaching hospitals consistently describe a pattern of late presentation with large tumours, a high proportion of high-grade lesions, frequent prior inadequate excision, and limited access to immunohistochemistry for subtyping. **Kaposi sarcoma** has been a prominent malignancy in sub-Saharan Africa, in an endemic form that predates HIV and an epidemic form that rose sharply with the HIV pandemic. **Dermatofibrosarcoma protuberans** is regularly reported in Nigerian series and appears to be relatively common in people of African descent.`,
      subsections: [
        {
          title: 'Risk factors and predisposing conditions',
          content: `Most sarcomas arise sporadically, without an identifiable cause. Recognised predisposing factors are listed below.

| Factor | Associated tumour | Notes |
| --- | --- | --- |
| Previous radiotherapy | Undifferentiated pleomorphic sarcoma, angiosarcoma, MPNST | Arises in the field, usually many years later |
| Chronic lymphoedema | Lymphangiosarcoma (Stewart–Treves syndrome) | Classically after mastectomy and axillary clearance |
| Human herpesvirus 8 | Kaposi sarcoma | Endemic, epidemic (HIV), iatrogenic and classic forms |
| Epstein–Barr virus | Smooth muscle tumours | In immunosuppressed patients |
| Neurofibromatosis type 1 (NF1) | Malignant peripheral nerve sheath tumour | Lifetime risk substantially raised |
| Li–Fraumeni syndrome (TP53) | Rhabdomyosarcoma and other sarcomas | Also breast, brain and adrenal cancer |
| Hereditary retinoblastoma (RB1) | Leiomyosarcoma and other sarcomas | Risk increased further by radiotherapy |
| Familial adenomatous polyposis (APC) | Desmoid fibromatosis | Intra-abdominal desmoids in Gardner syndrome |
| Vinyl chloride, thorium dioxide | Hepatic angiosarcoma | Industrial exposure |

Trauma is often recalled by patients, but it draws attention to a pre-existing lump rather than causing the tumour. Lipomas do not undergo malignant transformation to liposarcoma in any meaningful proportion; the two are separate entities from the outset.`,
        },
        {
          title: 'Molecular basis',
          content: `Sarcomas fall into two broad genetic groups, and the distinction has diagnostic value.

- **Sarcomas with simple, specific genetic changes**: a characteristic translocation producing a fusion gene, or a single amplification or mutation. They tend to occur in younger patients and have uniform histology. Detecting the fusion confirms the diagnosis.
- **Sarcomas with complex karyotypes**: many chromosomal gains and losses, no single defining change, pleomorphic histology, older patients. Examples are undifferentiated pleomorphic sarcoma, leiomyosarcoma, myxofibrosarcoma and MPNST.

| Tumour | Genetic change | Product |
| --- | --- | --- |
| Synovial sarcoma | t(X;18) | SS18–SSX fusion |
| Myxoid liposarcoma | t(12;16) | FUS–DDIT3 fusion |
| Alveolar rhabdomyosarcoma | t(2;13) or t(1;13) | PAX3–FOXO1 or PAX7–FOXO1 |
| Ewing sarcoma | t(11;22) | EWSR1–FLI1 fusion |
| Clear cell sarcoma | t(12;22) | EWSR1–ATF1 fusion |
| Dermatofibrosarcoma protuberans | t(17;22) | COL1A1–PDGFB fusion |
| Alveolar soft part sarcoma | der(17)t(X;17) | ASPSCR1–TFE3 fusion |
| Well-differentiated and dedifferentiated liposarcoma | 12q13–15 amplification | MDM2 and CDK4 amplification |
| Desmoid fibromatosis | CTNNB1 mutation or APC loss | Nuclear beta-catenin |
| Solitary fibrous tumour | inv(12) | NAB2–STAT6 fusion |

The COL1A1–PDGFB fusion of DFSP explains why imatinib, a PDGF receptor inhibitor, works in that tumour. MDM2 amplification is the most useful test for distinguishing a well-differentiated liposarcoma from a large lipoma.`,
        },
      ],
    },
    {
      title: 'Classification of Soft Tissue Tumours',
      content: `The **WHO Classification of Soft Tissue and Bone Tumours (fifth edition, 2020)** groups tumours by their **line of differentiation** (the normal tissue they most resemble, which is not necessarily the tissue they arose from) and then by **biological behaviour** (benign, intermediate locally aggressive, intermediate rarely metastasising, malignant). Synovial sarcoma, for example, does not arise from synovium and is classified among tumours of uncertain differentiation.`,
      subsections: [
        {
          title: 'WHO classification by differentiation',
          content: `| Line of differentiation | Benign | Intermediate | Malignant |
| --- | --- | --- | --- |
| Adipocytic | Lipoma, angiolipoma, spindle cell lipoma, hibernoma, lipoblastoma | Atypical lipomatous tumour | Well-differentiated, dedifferentiated, myxoid and pleomorphic liposarcoma |
| Fibroblastic and myofibroblastic | Nodular fasciitis, fibroma of tendon sheath, elastofibroma | Desmoid fibromatosis, DFSP, solitary fibrous tumour | Fibrosarcoma, myxofibrosarcoma, low-grade fibromyxoid sarcoma |
| So-called fibrohistiocytic | Tenosynovial giant cell tumour, dermatofibroma (benign fibrous histiocytoma) | Plexiform fibrohistiocytic tumour | Malignant tenosynovial giant cell tumour |
| Vascular | Haemangioma, pyogenic granuloma, lymphangioma | Kaposi sarcoma, kaposiform haemangioendothelioma | Angiosarcoma, epithelioid haemangioendothelioma |
| Pericytic | Glomus tumour, myopericytoma | | Malignant glomus tumour |
| Smooth muscle | Leiomyoma | | Leiomyosarcoma |
| Skeletal muscle | Rhabdomyoma | | Embryonal, alveolar, pleomorphic and spindle cell rhabdomyosarcoma |
| Peripheral nerve sheath | Schwannoma, neurofibroma, perineurioma, granular cell tumour | | Malignant peripheral nerve sheath tumour |
| Uncertain differentiation | Intramuscular myxoma | | Synovial sarcoma, epithelioid sarcoma, alveolar soft part sarcoma, clear cell sarcoma |
| Undifferentiated small round cell | | | Ewing sarcoma and related round cell sarcomas |
| Undifferentiated | | | Undifferentiated pleomorphic sarcoma |

The older diagnosis of "malignant fibrous histiocytoma" has been abandoned; most such tumours are now called undifferentiated pleomorphic sarcoma, a diagnosis of exclusion made after other lines of differentiation have been sought.`,
        },
        {
          title: 'Common sarcoma subtypes in adults',
          content: `- **Undifferentiated pleomorphic sarcoma (UPS)**: older adults, deep thigh, high grade, aggressive.
- **Liposarcoma**: the commonest adult sarcoma in many series. Well-differentiated tumours dominate the retroperitoneum; myxoid liposarcoma favours the thigh of younger adults, is unusually radiosensitive and tends to metastasise to unusual sites such as the spine, the retroperitoneum and other soft tissues.
- **Leiomyosarcoma**: retroperitoneum, inferior vena cava, uterus and extremities; spreads to lung and liver.
- **Myxofibrosarcoma**: elderly, subcutaneous limb; infiltrative with a notorious tendency to local recurrence.
- **Synovial sarcoma**: adolescents and young adults, near (but not in) large joints, especially the knee; may be calcified on plain film; can metastasise to nodes.
- **MPNST**: arises from a major nerve or a pre-existing neurofibroma, especially in NF1.
- **Angiosarcoma**: scalp and face of the elderly, irradiated breast, lymphoedematous limb.
- **Epithelioid sarcoma**: young adults, distal upper limb, mimics a non-healing ulcer or granuloma.`,
        },
      ],
    },
    {
      title: 'Common Benign Soft Tissue Tumours',
      content: `The benign tumours are far more common than sarcomas, and most are diagnosed clinically and confirmed by simple imaging or excision. The surgeon must know their typical features so that the atypical lump stands out.`,
      subsections: [
        {
          title: 'Lipoma and its variants',
          content: `**Lipoma** is the commonest soft tissue tumour. It is composed of mature adipocytes in a thin fibrous capsule and usually presents in adults between the ages of 40 and 60, on the back, shoulder, neck, trunk and proximal limbs.

- **Clinical features**: soft, painless, slowly growing, lobulated; the edge slips under the examining finger (the "slip sign"); not attached to skin; fluctuation and transillumination may be misleading.
- **Variants**: angiolipoma (small, often multiple, tender, in young adults on the forearm); spindle cell and pleomorphic lipoma (posterior neck and shoulder of older men); intramuscular lipoma (deep, may be infiltrative and recur); hibernoma (brown fat, vascular, thigh).
- **Multiple lipomas**: familial multiple lipomatosis; Dercum disease (painful lipomas, adiposis dolorosa); Madelung disease (benign symmetrical lipomatosis of the neck and shoulders, associated with alcohol excess).
- **Ultrasound**: well-defined, compressible, isoechoic or hyperechoic mass with thin echogenic striations parallel to the skin, without internal vascularity.
- **MRI**: follows fat on every sequence (bright on T1, suppressed on fat-saturated sequences), with at most thin septa.

**Distinguishing lipoma from atypical lipomatous tumour or well-differentiated liposarcoma** matters. Features favouring malignancy are size above 10 cm, deep or intramuscular location, thick (over 2 mm) or nodular septa, non-fatty nodules, and enhancement after contrast. Where doubt exists, the specimen should be tested for **MDM2 amplification** by fluorescence in situ hybridisation.

**Management**: reassurance and observation are acceptable for small, typical, subcutaneous lipomas. Excision is indicated for symptoms, cosmesis or patient preference; a "lipoma" that is growing, deep, firm or larger than 5 cm should be imaged first (and biopsied if imaging is not typical) rather than simply excised. Removal is by a skin incision over the lump with gentle blunt dissection and delivery of the intact lipoma; liposuction suits selected large lipomas, but provides a poorer specimen. Recurrence is uncommon after complete excision, except for intramuscular lipomas.`,
        },
        {
          title: 'Fibrous and fibrohistiocytic lesions',
          content: `- **Dermatofibroma (benign fibrous histiocytoma)**: a firm, small (under 1 cm), pigmented or pink dermal papule, usually on the lower leg of women, sometimes after an insect bite. The **dimple sign** (central depression on lateral compression) is characteristic. It needs excision only for diagnostic doubt or symptoms; a dermatofibroma that is large, growing or protuberant must be distinguished from DFSP.
- **Nodular fasciitis**: a rapidly growing, sometimes tender nodule of the forearm, trunk or head and neck in young adults, usually under 3 cm. Its fast growth and brisk mitoses make it the classic benign mimic of sarcoma ("pseudosarcomatous"). It carries a USP6 rearrangement and often regresses; simple excision is curative.
- **Tenosynovial giant cell tumour**: the localised form is the commonest tumour of the hand after ganglion, a firm lobulated swelling on the volar aspect of a finger; the diffuse form (formerly pigmented villonodular synovitis) affects large joints, especially the knee.
- **Elastofibroma dorsi**: a poorly defined mass beneath the lower pole of the scapula in elderly people, often bilateral, best left alone if typical on imaging.`,
        },
        {
          title: 'Nerve sheath tumours',
          content: `- **Schwannoma (neurilemmoma)**: an encapsulated tumour lying eccentric to the nerve, along the course of a major nerve such as the ulnar, median or tibial. It moves from side to side but not along the axis of the nerve, and tapping it may produce paraesthesia in the nerve's distribution (Tinel sign). MRI may show a target sign and the "split fat" sign. It can usually be **enucleated** by an incision along the nerve, preserving the fascicles under magnification.
- **Neurofibroma**: arises within the nerve, with fascicles passing through it, so it cannot be enucleated without sacrificing the nerve. Solitary cutaneous neurofibromas are common; multiple and plexiform neurofibromas indicate NF1.
- **Warning signs of malignant change in NF1**: new or increasing pain, rapid growth, a change in consistency to hard, and new neurological deficit. These demand MRI and often PET-CT, which helps target biopsy at the most metabolically active part of a plexiform lesion.`,
        },
        {
          title: 'Vascular and smooth muscle tumours',
          content: `- **Infantile haemangioma**: the commonest tumour of infancy, appearing in the first weeks of life, proliferating through the first year and involuting slowly. Propranolol is first-line treatment for problematic lesions. It must be distinguished from vascular malformations, which are present at birth, grow with the child and never involute.
- **Pyogenic granuloma (lobular capillary haemangioma)**: a friable, bleeding, polypoid lesion of the fingers, lips or gingiva, often in pregnancy; it may mimic amelanotic melanoma, so the removed tissue should be sent for histology.
- **Glomus tumour**: a small, exquisitely tender, bluish lesion, typically subungual, with pain on cold exposure and pinpoint tenderness (Love's pin test); excision through the nail bed is curative.
- **Leiomyoma**: cutaneous (pilar) leiomyomas are small painful papules; angioleiomyoma is a painful subcutaneous nodule of the lower limb.`,
        },
      ],
    },
    {
      title: 'Intermediate Tumours of Special Importance',
      content: `Three intermediate tumours deserve separate attention because they are common in our practice, behave differently from both lipomas and sarcomas, and are easily mismanaged.`,
      subsections: [
        {
          title: 'Dermatofibrosarcoma protuberans',
          content: `**DFSP** is a low-grade dermal sarcoma that typically affects young and middle-aged adults on the trunk and proximal limbs. It begins as an indurated, violaceous or skin-coloured plaque that slowly develops protuberant nodules over years, and it is frequently misdiagnosed as a keloid. A "keloid" that arose without injury, keeps growing, or becomes nodular should be biopsied.

- **Biology**: the tumour spreads through the dermis and subcutis in tentacle-like projections far beyond the clinically visible edge, which explains the high recurrence after simple excision. Metastasis is rare, but fibrosarcomatous transformation (FS-DFSP) increases the metastatic risk.
- **Pathology**: storiform spindle cells infiltrating fat in a honeycomb pattern; CD34 positive; COL1A1–PDGFB fusion.
- **Surgery**: the aim is complete microscopic clearance. Options are wide excision with margins of 2–3 cm including the underlying fascia, or **Mohs micrographic surgery** or other forms of complete peripheral margin assessment, which give the lowest recurrence rates where available. Reconstruction should be **delayed** (or done with a skin graft or dressing) until margins are confirmed clear, because a local flap moves potentially involved tissue and makes re-excision difficult.
- **Pigmented DFSP (Bednar tumour)**: a variant containing melanin-laden dendritic cells, reported relatively more often in people of African descent; it can be mistaken for a pigmented naevus or melanoma, and is treated in the same way as ordinary DFSP.
- **Imatinib**: effective for unresectable, recurrent or metastatic DFSP and as neoadjuvant treatment to shrink a large tumour before surgery; the usual dose is 400 mg orally once daily (some centres use up to 800 mg daily). Tumours that have undergone fibrosarcomatous change respond less reliably.
- **Radiotherapy**: considered for positive margins where further surgery is not feasible.`,
        },
        {
          title: 'Desmoid fibromatosis',
          content: `**Desmoid tumour (aggressive fibromatosis)** is a clonal proliferation of myofibroblasts that infiltrates locally and recurs, but never metastasises. It affects young adults, often women, and arises in the abdominal wall (classically after pregnancy), the shoulder girdle, the thigh, and the mesentery, where it is associated with familial adenomatous polyposis (Gardner syndrome) and previous surgery.

Management has changed fundamentally. Because many desmoids stabilise or regress spontaneously and surgery often fails, current consensus recommends **active surveillance** as the initial approach for most asymptomatic or minimally symptomatic tumours, with MRI at intervals. Treatment is reserved for confirmed progression on serial imaging, worsening symptoms or threat to vital structures. Options include systemic therapy, radiotherapy for extra-abdominal tumours, and surgery where it can be done without major functional loss; for abdominal wall desmoids that progress, surgery remains a reasonable option because reconstruction with mesh is straightforward.

Systemic options in the 2020 global consensus guideline include low-dose chemotherapy (methotrexate with vinblastine or vinorelbine), tyrosine kinase inhibitors (sorafenib, which prolonged progression-free survival in a placebo-controlled trial, and pazopanib), and liposomal or conventional doxorubicin for rapidly progressive tumours. The gamma-secretase inhibitor **nirogacestat** improved progression-free survival in the DeFi trial and is now licensed in some countries. Non-steroidal anti-inflammatory drugs and hormonal agents such as tamoxifen were widely used in the past, but the evidence for them is weak and the consensus no longer recommends them as standard. Every patient with an intra-abdominal desmoid should be assessed for FAP by colonoscopy.`,
        },
        {
          title: 'Kaposi sarcoma',
          content: `**Kaposi sarcoma** is a vascular tumour caused by human herpesvirus 8, classified as intermediate (rarely metastasising) by WHO, although it behaves as a systemic disease in immunosuppressed patients. Four clinical forms are recognised.

| Form | Population | Typical features |
| --- | --- | --- |
| Classic | Elderly men of Mediterranean or Jewish origin | Indolent purple plaques of the lower legs |
| Endemic (African) | Adults and children in equatorial Africa, independent of HIV | Nodular limb disease in adults; aggressive lymphadenopathic form in children |
| Epidemic (AIDS-related) | People with HIV, especially with low CD4 counts | Widespread skin, oral, lymph node, gut and lung disease |
| Iatrogenic | Organ transplant recipients and others on immunosuppression | Often regresses when immunosuppression is reduced |

Lesions are purple to brown patches, plaques and nodules, often with lymphoedema of the limb. Oral lesions on the hard palate should prompt a search for gut and lung involvement. Diagnosis is by biopsy, with HHV-8 (LANA-1) immunostaining where available, and every patient needs an HIV test.

For AIDS-related KS, the **ACTG (TIS) staging** system is still used to judge prognosis and the need for chemotherapy.

| Parameter | Good risk (0) | Poor risk (1) |
| --- | --- | --- |
| Tumour (T) | Confined to skin and/or nodes, minimal flat palatal disease | Tumour-associated oedema or ulceration, extensive oral disease, gastrointestinal or other visceral KS |
| Immune status (I) | CD4 count 150 cells/mm³ or more (200 in the original scheme) | CD4 count below that level |
| Systemic illness (S) | No opportunistic infection, thrush or B symptoms; good performance status | Opportunistic infection, thrush, B symptoms or poor performance status |

In the era of antiretroviral therapy, poor tumour stage combined with systemic illness carries the worst prognosis, and the CD4 count has become less discriminating.

Treatment of epidemic KS rests on **antiretroviral therapy**, which alone controls limited disease. Lesions may flare in the first weeks after starting ART as part of the immune reconstitution inflammatory syndrome (KS-IRIS); ART is continued and chemotherapy added if needed. Systemic corticosteroids can provoke rapid KS progression and should be avoided where possible. Advanced or symptomatic disease needs systemic chemotherapy: paclitaxel or liposomal doxorubicin are preferred in guidelines from high-income settings, while bleomycin with vincristine, with or without doxorubicin, has been widely used in Africa because of cost and availability. Local options for isolated lesions include radiotherapy, intralesional vinblastine and excision. The surgeon's role is mainly diagnostic biopsy and management of complications such as bleeding, ulceration and lymphoedema.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment of a Soft Tissue Mass',
      content: `Every soft tissue lump deserves a history and examination aimed at one question: could this be a sarcoma? The answer determines whether the next step is reassurance, simple excision, or imaging and biopsy before any operation.`,
      subsections: [
        {
          title: 'History',
          content: `- **Duration and growth**: a lump that has been static for years is reassuring; a lump that is getting bigger is not. Ask specifically whether it has grown in recent months.
- **Pain**: most sarcomas are painless at presentation, so the absence of pain gives no reassurance. Pain suggests nerve involvement, rapid growth, haemorrhage, or a painful benign lesion (glomus tumour, angiolipoma, schwannoma).
- **Previous excision**: a lump returning at the site of a previous "lipoma" excision is a sarcoma until proven otherwise; obtain the original histology report and slides.
- **Systemic features**: weight loss, cough and haemoptysis (lung metastases); HIV risk factors (Kaposi sarcoma).
- **Background**: prior radiotherapy to the area, lymphoedema, NF1, family history of early cancer (Li–Fraumeni), FAP.`,
        },
        {
          title: 'Examination',
          content: `Examine the lump systematically: site, size (measure it), shape, surface, edge, consistency, relation to skin and to deep structures, temperature, pulsation, transillumination, and the state of the regional nodes and the distal neurovascular function.

The single most important clinical discriminator is **depth**. A lump that moves with the skin or slides freely over the deep fascia is superficial. A lump that becomes less mobile and less prominent when the underlying muscle is contracted lies deep to the fascia or within muscle. Examine the regional lymph nodes, although nodal spread is unusual except in a few subtypes, and look for café-au-lait macules and neurofibromas.`,
        },
        {
          title: 'Red flags for sarcoma',
          content: `The following features should prompt urgent imaging and referral to a surgeon experienced in sarcoma management.

| Red flag | Comment |
| --- | --- |
| Size greater than 5 cm | The most widely used threshold; most sarcomas exceed it at diagnosis |
| Increasing in size | Documented growth is more important than absolute size |
| Deep to the fascia | Most extremity sarcomas are deep; most lipomas are superficial |
| Recurrence after previous excision | Strongly suggests an unrecognised sarcoma |
| New pain in a lump | Not specific, but adds to suspicion |
| Firm, fixed or hard consistency | Lipomas are soft |

Any one red flag is an indication for imaging; two or more make a sarcoma a real possibility. The commonest error is to reassure a patient with a large, deep thigh mass because it is painless.`,
        },
        {
          title: 'Differential diagnosis of a soft tissue mass',
          content: `| Category | Examples | Clue |
| --- | --- | --- |
| Benign tumour | Lipoma, schwannoma, neurofibroma | Soft or mobile, slow growth |
| Cystic lesions | Epidermoid cyst, ganglion, Baker cyst, bursa | Punctum, joint relation, fluid on ultrasound |
| Infective | Abscess, pyomyositis, tuberculosis, mycetoma | Fever, inflammation, sinuses; pyomyositis is common in the tropics |
| Traumatic | Organising haematoma, myositis ossificans | History of injury; but haemorrhagic sarcoma can mimic haematoma |
| Vascular | Aneurysm, vascular malformation | Pulsation, bruit, compressibility |
| Metastatic and haematological | Carcinoma deposit, lymphoma, myeloma | Known primary, nodes, systemic features |
| Sarcoma | Liposarcoma, UPS, synovial sarcoma | Red flags |

A "haematoma" that does not resolve within a few weeks, or that appears after trivial trauma, must be imaged and if necessary biopsied, because haemorrhage into a sarcoma is a classic trap. In our setting tuberculosis of soft tissue and **mycetoma** of the foot can mimic tumours, and sarcomas can mimic chronic infection; biopsy settles the question.`,
        },
      ],
    },
    {
      title: 'Imaging and Staging Investigations',
      content: `Imaging answers four questions: is this lesion likely benign or malignant; what is its extent and relationship to compartments, neurovascular bundles and bone; where should the biopsy needle go; and has the tumour spread?`,
      subsections: [
        {
          title: 'Local imaging',
          content: `| Modality | Role | Interpretation points |
| --- | --- | --- |
| Ultrasound | First test for superficial lumps; guides biopsy | Simple cysts and typical lipomas can be confidently diagnosed; size, depth and internal vascularity on Doppler raise suspicion |
| MRI with contrast | Modality of choice for any suspicious mass | Defines extent, compartment, neurovascular relation, oedema and necrosis; characterises fat, blood and myxoid tissue |
| Plain radiograph | Simple, cheap, widely available | Calcification (synovial sarcoma, myositis ossificans, phleboliths in haemangioma), bone involvement |
| CT | Retroperitoneal and abdominal tumours; when MRI unavailable or contraindicated | Shows fat density in liposarcoma, calcification, bone erosion |

MRI should be performed **before biopsy**, because haemorrhage and oedema after a biopsy distort the images. The MRI report should state the maximum diameter, depth relative to the fascia, compartment, relation to the main vessels and nerves, any bone involvement, and the extent of peritumoural oedema, which may contain tumour cells and influences the radiotherapy field.

A myositis ossificans lesion shows peripheral (zonal) maturation of bone with a less mineralised centre, which distinguishes it from extraskeletal osteosarcoma, in which mineralisation is densest centrally.`,
        },
        {
          title: 'Staging investigations',
          content: `Once sarcoma is confirmed or strongly suspected:

- **CT of the chest** for every patient with a sarcoma, because the lung is the commonest site of metastasis. A plain chest radiograph is an acceptable minimum where CT is not available, but it misses small nodules.
- **CT of the abdomen and pelvis** for retroperitoneal and abdominal sarcomas, and for subtypes that spread to the abdomen (myxoid liposarcoma, leiomyosarcoma).
- **Whole-spine MRI** for myxoid liposarcoma, which has a predilection for spinal metastases.
- **Regional nodal assessment** (clinical examination and ultrasound) for subtypes with nodal spread: rhabdomyosarcoma, synovial sarcoma, epithelioid sarcoma, clear cell sarcoma and angiosarcoma.
- **Brain imaging** should be considered for alveolar soft part sarcoma, and by some guidelines for clear cell sarcoma and angiosarcoma, which can metastasise to the brain.
- **PET-CT**: useful for high-grade sarcoma staging in some centres, for rhabdomyosarcoma in children, and for detecting malignant change in plexiform neurofibromas.

Baseline full blood count, renal and liver function, and HIV testing where indicated complete the work-up. Fertility counselling and sperm or oocyte preservation should be discussed before chemotherapy in young patients.`,
        },
      ],
    },
    {
      title: 'Biopsy: The Most Important Operation',
      content: `The biopsy establishes the diagnosis, the subtype and the grade, which together determine the entire treatment plan. A poorly placed or poorly performed biopsy contaminates tissue planes, may cost the patient a limb, and can make cure impossible. Mankin and colleagues showed, in their classic studies of biopsy hazards, that biopsies performed outside specialist centres were associated with more diagnostic errors and complications, and more often altered the treatment plan unfavourably. The guiding rule is that **the biopsy should be planned by, or with, the surgeon who will perform the definitive resection**, after MRI.`,
      subsections: [
        {
          title: 'Choice of biopsy technique',
          content: `| Technique | Advantages | Disadvantages | Indication |
| --- | --- | --- | --- |
| Core needle biopsy (image guided) | Minimal contamination, outpatient, enough tissue for immunohistochemistry and molecular tests | Sampling error in heterogeneous tumours; grade may be underestimated | Standard first choice |
| Incisional (open) biopsy | Large sample | Greater contamination, haematoma, wound problems | When cores are non-diagnostic |
| Excisional biopsy | Diagnosis and treatment in one step | Contaminates the whole field if malignant | Small (under 3 cm) superficial lesions only |
| Fine needle aspiration | Cheap, quick | Cannot reliably grade or subtype primary sarcoma | Confirming recurrence or metastasis |

Several cores (commonly four or more, with a 14–16 gauge needle) should be taken from the solid, enhancing parts of the tumour, avoiding necrotic centres. Ultrasound or CT guidance improves the yield. Tissue should go to a pathologist with soft tissue expertise, fresh or in formalin as the laboratory directs, with a clear clinical summary and the imaging findings.`,
        },
        {
          title: 'Rules for placing a biopsy',
          content: `1. Image first, biopsy second.
2. Place the needle track or incision in line with the planned definitive incision, so that it can be excised en bloc with the tumour.
3. On a limb, use a longitudinal incision, never a transverse one.
4. Go through a single muscle compartment; do not cross compartments, open intermuscular planes, or pass near the neurovascular bundle.
5. Achieve meticulous haemostasis; a haematoma spreads tumour along tissue planes.
6. If a drain is used, bring it out through or immediately in line with the wound, never through a separate distant stab.
7. Mark or tattoo the needle entry point and document it, so the resecting surgeon can include it.

When these rules are followed, the track is resected with the tumour and the risk of track seeding is very low.`,
        },
        {
          title: 'Pathology and immunohistochemistry',
          content: `The pathology report should give the histological type, grade, size, depth and, for resections, the margins in millimetres to the closest point. Immunohistochemistry is often essential.

| Marker | Suggests |
| --- | --- |
| Desmin, myogenin, MyoD1 | Rhabdomyosarcoma (myogenin and MyoD1 are specific for skeletal muscle) |
| Smooth muscle actin, desmin, h-caldesmon | Leiomyosarcoma |
| S100, SOX10 | Nerve sheath tumours (often patchy or lost in MPNST), melanoma, clear cell sarcoma |
| CD34 | DFSP, solitary fibrous tumour, vascular tumours |
| CD31, ERG | Vascular tumours including angiosarcoma and Kaposi sarcoma |
| MDM2, CDK4 (with FISH) | Well-differentiated and dedifferentiated liposarcoma |
| Cytokeratin, EMA, TLE1 | Synovial sarcoma, epithelioid sarcoma |
| Loss of INI1 (SMARCB1) expression | Epithelioid sarcoma |
| H3K27me3 loss | Supports MPNST |
| CD99, NKX2.2 | Ewing sarcoma |
| Nuclear beta-catenin | Desmoid fibromatosis |
| STAT6 | Solitary fibrous tumour |
| Cytokeratin and S100 (to exclude) | Carcinoma and melanoma, which can mimic sarcoma |

Where immunohistochemistry is limited, as in many Nigerian laboratories, sending blocks to a reference centre is worthwhile for a patient facing major surgery, because the treatment of rhabdomyosarcoma, Ewing sarcoma, lymphoma and metastatic carcinoma differs radically from that of adult-type sarcoma.`,
        },
      ],
    },
    {
      title: 'Grading and Staging',
      content: `Histological grade is the most important predictor of distant metastasis and survival in most soft tissue sarcomas. Grade, size, depth and the presence of nodal or distant metastasis combine to give the stage.`,
      subsections: [
        {
          title: 'FNCLCC grading system',
          content: `The French Federation of Cancer Centres (FNCLCC) system is the most widely used. It scores three parameters and sums them.

| Parameter | Score 1 | Score 2 | Score 3 |
| --- | --- | --- | --- |
| Tumour differentiation | Closely resembles normal adult tissue | Histological type certain | Undifferentiated, embryonal, or type uncertain |
| Mitotic count (per 10 high-power fields) | 0–9 | 10–19 | 20 or more |
| Tumour necrosis | None (score 0) | Less than 50% (score 1) | 50% or more (score 2) |

A total score of 2–3 is **grade 1**, a score of 4–5 is **grade 2**, and a score of 6–8 is **grade 3**. Some histological types are inherently high grade (for example rhabdomyosarcoma in adults, Ewing sarcoma, angiosarcoma) and grading adds little. Grading on a core biopsy may underestimate the grade if the most aggressive area is not sampled, and grading is not appropriate after neoadjuvant treatment has altered the tumour.`,
        },
        {
          title: 'AJCC eighth edition staging (trunk and limbs)',
          content: `The AJCC eighth edition (2017) introduced separate staging systems for sarcomas of the trunk and extremities, the retroperitoneum, the head and neck, and the viscera. For the trunk and extremities, T is based on size alone; depth is recorded but no longer changes T.

| T category | Definition |
| --- | --- |
| T1 | 5 cm or less |
| T2 | More than 5 cm and up to 10 cm |
| T3 | More than 10 cm and up to 15 cm |
| T4 | More than 15 cm |

| Stage | T | N | M | Grade |
| --- | --- | --- | --- | --- |
| IA | T1 | N0 | M0 | G1 or GX |
| IB | T2, T3 or T4 | N0 | M0 | G1 or GX |
| II | T1 | N0 | M0 | G2 or G3 |
| IIIA | T2 | N0 | M0 | G2 or G3 |
| IIIB | T3 or T4 | N0 | M0 | G2 or G3 |
| IV | Any T | N1 | M0 | Any G |
| IV | Any T | Any N | M1 | Any G |

For trunk and extremity sarcomas, nodal disease is classed as stage IV, reflecting a prognosis similar to distant metastasis. In the retroperitoneal system, N1 is classed as stage IIIB instead.`,
        },
        {
          title: 'Enneking surgical margins',
          content: `Enneking's classification describes the plane of dissection in relation to the tumour, and remains the language surgeons use to plan and describe resections.

| Margin | Plane of dissection | Expected local result |
| --- | --- | --- |
| Intralesional | Through the tumour | Gross residual disease; recurrence almost certain |
| Marginal | Through the pseudocapsule or reactive zone | Satellites and microscopic disease left; high recurrence without radiotherapy |
| Wide | Through normal tissue outside the reactive zone, within the compartment | Low recurrence, especially with radiotherapy for high-grade tumours |
| Radical | Removal of the entire compartment (or amputation proximal to it) | Lowest local recurrence; greatest functional cost |

Modern practice uses the **R classification** for the final specimen: R0 means microscopically clear margins, R1 microscopically involved, and R2 macroscopic residual tumour. What constitutes an adequate R0 margin is debated; a cuff of about 1–2 cm of normal tissue, or an intact fascial barrier such as periosteum, epineurium or vascular adventitia, is the usual aim, but a planned close margin against a preserved critical structure is acceptable when combined with radiotherapy.`,
        },
      ],
    },
    {
      title: 'Surgical Management of Extremity and Trunk Sarcoma',
      content: `Surgery is the cornerstone of curative treatment for localised soft tissue sarcoma. All suspected sarcomas should be discussed by a **multidisciplinary team** (surgeon, radiologist, pathologist, clinical and radiation oncologist, plastic surgeon, physiotherapist and nurse specialist) before definitive treatment, and sarcoma care should be concentrated in centres that see enough cases to maintain expertise. The aim is to remove the tumour with a clear margin while preserving as much function as possible.`,
      subsections: [
        {
          title: 'Limb salvage versus amputation',
          content: `The landmark randomised trial by **Rosenberg and colleagues at the US National Cancer Institute (1982)** compared amputation with limb-sparing surgery plus radiotherapy for extremity sarcoma and found no difference in overall survival, although local recurrence was somewhat higher in the limb-sparing group. This trial established limb salvage with radiotherapy as the standard, and in specialist centres the large majority of extremity sarcomas are now treated without amputation.

Amputation is still indicated when:
- the tumour encases the main neurovascular bundle so that resection would leave a non-functional limb;
- there is extensive bone or joint involvement, or the tumour involves multiple compartments with no reconstructive option;
- there is fungation, infection or uncontrollable haemorrhage, including as palliation;
- recurrence follows maximal limb-sparing treatment including radiotherapy;
- the patient prefers it after informed discussion, or a functioning prosthesis would serve better than a salvaged but useless limb.

Vascular involvement alone is not an absolute indication; the artery can be resected en bloc and reconstructed with a vein or prosthetic graft. Sacrifice of a major nerve (for example the sciatic) is compatible with a useful limb in selected patients, with orthotic support.`,
        },
        {
          title: 'Principles of wide excision',
          content: `1. Plan from the MRI, with the scans displayed in theatre, and mark the planned incision to include the biopsy track.
2. Use a longitudinal incision along the axis of the limb.
3. Excise the biopsy track, any previous scar and drain sites en bloc with the tumour, with an ellipse of skin.
4. Dissect through normal tissue around the tumour; never see the tumour or its pseudocapsule. If tumour is exposed, the margin is marginal or intralesional at that point.
5. Include an uninvolved fascial layer as a barrier where the tumour abuts it (for example deep fascia, periosteum, vascular adventitia, epineurium).
6. Ligate the vascular pedicle of the tumour early.
7. Orientate the specimen with sutures and send it intact, with a diagram, so the pathologist can report each margin.
8. Mark the tumour bed with surgical clips to guide postoperative radiotherapy, and achieve haemostasis.
9. Reconstruct the defect, often with a pedicled or free flap, especially after preoperative radiotherapy.

**Compartmental surgery** (removal of an entire muscle compartment) is now rarely needed; wide excision plus radiotherapy gives equivalent local control with better function in most cases.`,
        },
        {
          title: 'Managing the unplanned excision',
          content: `An unplanned excision ("whoops procedure") is the commonest way sarcomas reach specialist teams in many countries, including ours. The usual story is a lump removed as a "lipoma" in a theatre without imaging, with histology showing sarcoma at or near the margins.

1. Do not reassure the patient that "it has all been removed".
2. Obtain and review the original histology and, ideally, the slides.
3. Perform MRI of the operative bed (to look for residual tumour) and stage with chest CT.
4. Discuss at a multidisciplinary meeting.
5. In most cases, **re-excise the entire operative bed** widely, including the scar, all drain sites and every tissue plane opened at the first operation, usually followed by radiotherapy. Residual tumour is found in a substantial proportion of re-excision specimens.

Because the contaminated field is larger than the original tumour, the re-excision often needs a flap, and occasionally amputation becomes necessary for what was initially a small, resectable sarcoma. Prevention through the red-flag rules is the real solution.`,
        },
        {
          title: 'Reconstruction and rehabilitation',
          content: `The plastic surgeon is an essential member of the sarcoma team. Defects after wide excision may expose bone, vessels, nerves or prosthetic grafts, and irradiated tissue heals poorly. Options range from direct closure and split-thickness skin grafts to local and pedicled flaps (for example the gastrocnemius flap around the knee, the pedicled latissimus dorsi flap for the shoulder and chest wall, the rectus abdominis or anterolateral thigh flap for the groin) and free tissue transfer. Functional reconstruction includes tendon transfers after loss of a muscle group and nerve grafting where appropriate.

Early physiotherapy, lymphoedema care, and prosthetic or orthotic fitting are part of treatment, not an afterthought.`,
        },
      ],
    },
    {
      title: 'Radiotherapy, Chemotherapy and Targeted Therapy',
      content: `Adjuvant treatments are chosen by grade, size, depth, margin status, histological subtype and the patient's fitness. Their main contribution in adult-type sarcoma is to local control (radiotherapy) and, in selected high-risk patients and particular subtypes, to systemic control (chemotherapy).`,
      subsections: [
        {
          title: 'Radiotherapy',
          content: `Radiotherapy combined with wide excision reduces local recurrence in high-grade and large sarcomas, as shown in the randomised trial by **Yang and colleagues (1998)**, and allows function-preserving surgery with closer margins. It is generally recommended for grade 2–3 deep tumours larger than 5 cm, and for close or positive margins that cannot be widened.

| Feature | Preoperative radiotherapy | Postoperative radiotherapy |
| --- | --- | --- |
| Typical dose | 50 Gy in 25 fractions | 60–66 Gy, depending on margin status |
| Field size | Smaller, defined on the intact tumour | Larger, covering the whole operative bed |
| Wound complications | Higher (about twice as frequent in the NCIC SR2 trial) | Lower |
| Late fibrosis, oedema and joint stiffness | Less | More |
| Other | May shrink and "sterilise" the pseudocapsule; delays surgery | Full pathology available before treatment |

The **NCIC SR2 trial (O'Sullivan and colleagues, 2002)** compared these approaches and found similar local control, more early wound complications with preoperative treatment, but less late fibrosis. Many specialist centres now prefer preoperative radiotherapy because late effects are permanent while wound problems can be managed, often by flap reconstruction. Myxoid liposarcoma is particularly radiosensitive. Brachytherapy, in which catheters are placed in the tumour bed at operation, is an alternative in some centres.

In Nigeria, access to radiotherapy is limited and waiting times can be long; when radiotherapy cannot be guaranteed, the surgeon should aim for a wider margin at the primary operation, and this may tip the balance toward a more radical resection.`,
        },
        {
          title: 'Chemotherapy in adult-type sarcoma',
          content: `Adult-type soft tissue sarcomas are only moderately chemosensitive. **Doxorubicin** remains the backbone of first-line treatment, commonly given at 75 mg/m² intravenously every three weeks, with a cumulative dose limit (usually quoted as about 450–550 mg/m²) because of cardiotoxicity, and baseline echocardiography. **Ifosfamide**, given with mesna to protect the bladder and with generous hydration, is the other main active agent; dose schedules vary between protocols.

- **Advanced or metastatic disease**: the EORTC 62012 trial (**Judson and colleagues, 2014**) showed that doxorubicin plus ifosfamide improved response rate and progression-free survival over doxorubicin alone, but not overall survival, at the cost of more toxicity. Combination treatment is therefore chosen when tumour shrinkage is the goal (for example to relieve symptoms or make surgery possible) in fit patients; single-agent doxorubicin suits palliation.
- **Adjuvant and neoadjuvant treatment**: the **Sarcoma Meta-analysis Collaboration (1997)** found improved local and distant recurrence-free survival with doxorubicin-based adjuvant chemotherapy, with a trend toward better survival that did not reach significance. The largest later adjuvant trial, **EORTC 62931 (Woll and colleagues, 2012)**, found no improvement in relapse-free or overall survival with adjuvant doxorubicin and ifosfamide. Practice varies, and guidelines differ: many centres offer perioperative anthracycline plus ifosfamide to fit patients with high-risk (large, deep, high-grade) extremity sarcoma of chemosensitive subtypes, after discussion of uncertain benefit.
- **Subtype-directed treatment**: gemcitabine with docetaxel (leiomyosarcoma, UPS); trabectedin (liposarcoma, leiomyosarcoma); eribulin (liposarcoma); paclitaxel (angiosarcoma).`,
        },
        {
          title: 'Targeted and other systemic therapy',
          content: `- **Imatinib**: DFSP (PDGFB-driven) and gastrointestinal stromal tumour (KIT or PDGFRA mutation). GIST is managed differently from other sarcomas and is covered elsewhere.
- **Pazopanib**: a multi-targeted tyrosine kinase inhibitor that prolonged progression-free survival in pretreated non-adipocytic sarcomas in the PALETTE trial.
- **Tyrosine kinase inhibitors** (sorafenib, pazopanib) and the gamma-secretase inhibitor nirogacestat: progressive desmoid fibromatosis.
- **MEK inhibitors** (selumetinib): symptomatic, inoperable plexiform neurofibromas in children with NF1.
- **NTRK inhibitors** (larotrectinib, entrectinib): the rare sarcomas carrying NTRK fusions, including infantile fibrosarcoma.
- **Isolated limb perfusion** with melphalan and tumour necrosis factor alpha: a regional treatment in specialist centres for unresectable limb sarcomas, used to avoid amputation.

Access to these agents is limited in most West African centres, and cost is often borne by the family. The surgeon should be aware of them, so that patients who can access them are referred.`,
        },
      ],
    },
    {
      title: 'Retroperitoneal Sarcoma',
      content: `Retroperitoneal sarcomas are a distinct problem. They grow silently in a large space and often reach 15–20 cm or more before causing symptoms, which are vague: abdominal fullness, early satiety, a palpable mass, leg swelling from venous compression, or lower limb neurological symptoms. The commonest types are **well-differentiated and dedifferentiated liposarcoma** and **leiomyosarcoma**.

The differential diagnosis includes lymphoma, germ cell tumours (testicular examination and markers in young men), adrenal and renal tumours, and metastatic disease. **Contrast-enhanced CT** of the chest, abdomen and pelvis is the key investigation. A large fatty mass displacing the bowel and kidney is a liposarcoma until proved otherwise; a dense nodule within it suggests dedifferentiation. Image-guided core biopsy, through a retroperitoneal rather than transperitoneal route, is recommended when the diagnosis is uncertain or preoperative treatment is being considered.`,
      subsections: [
        {
          title: 'Surgical principles in the retroperitoneum',
          content: `- The first operation offers the best chance of cure; recurrent retroperitoneal sarcoma is rarely curable.
- The standard in specialist centres is **complete en bloc resection** of the tumour with adherent organs, even if not overtly invaded (for example the kidney, colon, psoas, adrenal), because the tumour cannot be reliably separated from them; this "compartmental" approach aims to reduce local recurrence, which is the main cause of death.
- Enucleation or piecemeal removal leads to early recurrence.
- Preoperative assessment includes split renal function before planned nephrectomy, and careful planning with vascular and urological colleagues.
- **Radiotherapy**: the **STRASS trial (Bonvalot and colleagues, 2020)** found no overall improvement in abdominal recurrence-free survival with preoperative radiotherapy; an exploratory analysis suggested possible benefit in liposarcoma. Postoperative radiotherapy to the abdomen is generally avoided because of bowel toxicity.

Local recurrence, rather than distant metastasis, is the dominant pattern of failure in retroperitoneal liposarcoma, which is why the extent of the first resection matters so much. Retroperitoneal leiomyosarcoma behaves differently: it fails mainly by distant metastasis to the lungs and liver, so systemic treatment is more relevant and extended organ resection adds less. Well-differentiated liposarcoma may recur many years later, so follow-up with CT continues long term.`,
        },
      ],
    },
    {
      title: 'Soft Tissue Tumours in Special Groups',
      content: `The spectrum of soft tissue tumours, their behaviour and their treatment differ in children, the elderly and pregnant women.`,
      subsections: [
        {
          title: 'Children: rhabdomyosarcoma and others',
          content: `Most soft tissue masses in children are benign: haemangiomas, vascular malformations, lymphatic malformations (cystic hygroma), lipoblastoma, fibromatoses and infection. The commonest childhood soft tissue sarcoma is **rhabdomyosarcoma (RMS)**.

| Feature | Embryonal RMS | Alveolar RMS |
| --- | --- | --- |
| Age | Young children | Adolescents |
| Typical sites | Head and neck (orbit, parameningeal), genitourinary tract (bladder, prostate, vagina); botryoid variant in hollow organs | Extremities, trunk, perineum |
| Genetics | No fusion; loss of heterozygosity at 11p15 | PAX3–FOXO1 or PAX7–FOXO1 fusion |
| Prognosis | More favourable | Less favourable |

Presentation depends on site: proptosis, nasal obstruction or aural discharge with a mass; a grape-like vaginal mass (sarcoma botryoides); haematuria or urinary retention; or a limb mass. Nodal spread is common, especially in extremity and paratesticular tumours. Staging includes MRI of the primary, chest CT, bone marrow aspirate and trephine, regional nodal assessment and, for parameningeal tumours, cerebrospinal fluid cytology; PET-CT is increasingly used. Treatment intensity is assigned by risk group, which combines histology (fusion status), site, size, nodal status, resectability and metastasis.

RMS is chemosensitive, and treatment is **multimodal** under a paediatric oncology protocol: multiagent chemotherapy (for example vincristine, actinomycin D and cyclophosphamide, or ifosfamide-based regimens in European protocols), with surgery and radiotherapy for local control. Primary surgery is undertaken only if complete resection is possible without mutilation; for orbital, bladder and prostate tumours, chemotherapy and radiotherapy preserve organs. A mutilating primary operation in a child with RMS is an error.

Other paediatric soft tissue sarcomas include infantile fibrosarcoma (NTRK fusion, responds to NTRK inhibitors and chemotherapy), synovial sarcoma in adolescents, and the Ewing family of tumours.`,
        },
        {
          title: 'The elderly',
          content: `Older adults develop UPS, myxofibrosarcoma, leiomyosarcoma and angiosarcoma of the scalp. Comorbidity and frailty influence decisions, but age alone should not deny curative surgery: wide excision with flap reconstruction is often well tolerated. Myxofibrosarcoma has an infiltrative edge that extends along fascial planes beyond what MRI suggests, and wider margins than expected are often needed. Doxorubicin's cardiotoxicity and ifosfamide's renal and neurological toxicity limit chemotherapy in older patients, and a geriatric assessment helps.`,
        },
        {
          title: 'Pregnancy',
          content: `Soft tissue tumours in pregnancy are uncommon but cause particular difficulty. Desmoid tumours of the abdominal wall classically appear during or after pregnancy and may grow under hormonal influence; observation is usually appropriate. Pyogenic granulomas are common and benign. A suspected sarcoma should be investigated with ultrasound and non-contrast MRI (gadolinium is generally avoided), and a core biopsy can be performed safely. Surgery can be undertaken in the second trimester when necessary; radiotherapy is usually deferred until after delivery, and anthracycline chemotherapy can be given after the first trimester in specialist centres. Decisions require joint obstetric and oncological care and full discussion with the patient.`,
        },
      ],
    },
    {
      title: 'Complications, Recurrence and Metastatic Disease',
      content: `Complications arise from the disease, the surgery and the adjuvant treatment, and their prevention is part of planning.`,
      subsections: [
        {
          title: 'Complications of treatment',
          content: `| Complication | Main cause | Prevention and management |
| --- | --- | --- |
| Wound dehiscence and infection | Preoperative radiotherapy, dead space, large defects, thigh adductor compartment | Flap reconstruction, drains, careful closure; debridement and flap cover if it occurs |
| Seroma and haematoma | Large dissection | Drains, compression, aspiration |
| Nerve injury | Resection near or of a major nerve | Planned; orthoses, tendon transfers |
| Lymphoedema | Groin or axillary dissection, radiotherapy | Compression, physiotherapy, elevation |
| Post-radiation fracture | Periosteal stripping plus radiotherapy, especially femur | Avoid stripping when possible; prophylactic fixation in high-risk cases |
| Joint stiffness and fibrosis | Postoperative radiotherapy | Physiotherapy; preoperative radiotherapy reduces risk |
| Cardiotoxicity | Doxorubicin | Cumulative dose limit, echocardiography |
| Haemorrhagic cystitis and encephalopathy | Ifosfamide | Mesna, hydration, monitoring |
| Second malignancy | Radiotherapy, alkylating agents | Long-term follow-up |`,
        },
        {
          title: 'Local recurrence',
          content: `Risk factors for local recurrence include positive margins, high grade, previous recurrence, certain subtypes (myxofibrosarcoma, DFSP, desmoid) and the absence of radiotherapy for high-risk tumours. Recurrence usually appears within the first few years and is detected by examination and MRI. Isolated local recurrence is treated with further wide excision, with radiotherapy if not previously given; amputation may be required. Local recurrence is a marker of aggressive biology, and the patient should be restaged.`,
        },
        {
          title: 'Metastatic disease',
          content: `Soft tissue sarcomas spread predominantly by the **bloodstream, to the lungs**. Lymphatic spread is uncommon, so routine regional lymph node dissection is not indicated. The exceptions, remembered by the acronym **SCARE**, are **S**ynovial sarcoma, **C**lear cell sarcoma, **A**ngiosarcoma, **R**habdomyosarcoma and **E**pithelioid sarcoma. In these, regional nodes should be examined and imaged, and nodal disease is treated by therapeutic lymphadenectomy as part of a multimodal plan.

Selected patients with a limited number of lung metastases, a long disease-free interval, controlled primary disease and good fitness benefit from **pulmonary metastasectomy**, which offers long-term survival to a minority. Other patients receive palliative systemic therapy, radiotherapy for symptomatic deposits, and supportive care. Early involvement of palliative care improves the quality of life of patients with incurable disease.`,
        },
        {
          title: 'Prognosis and follow-up',
          content: `The main prognostic factors are **grade**, **size**, **depth**, **histological subtype**, **margin status**, **site** (retroperitoneal and visceral sarcomas fare worse than extremity tumours) and **age**. Low-grade, small, superficial sarcomas excised with clear margins are usually cured; large, deep, high-grade sarcomas carry a substantial risk of metastasis despite optimal local treatment. Validated nomograms, such as Sarculator, estimate individual overall survival and help decisions about adjuvant chemotherapy.

Follow-up concentrates on the first few years, when most recurrences occur: clinical review with chest imaging (CT or radiograph) at intervals of 3–4 months for high-grade tumours in the first 2–3 years, then less frequently, with local MRI for sites that are difficult to examine. Low-grade tumours are followed less intensively but for longer, because late local recurrence occurs.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `The principles of sarcoma care are universal, but their application in a Nigerian teaching hospital requires adaptation without compromising the essentials.`,
      subsections: [
        {
          title: 'Common realities',
          content: `- **Late presentation**: large, ulcerated or fungating tumours, often after months of herbal treatment, scarification or incision by unqualified practitioners. Fungation brings infection, bleeding, anaemia and malnutrition that need correction before surgery.
- **Unplanned excisions**: lumps excised in peripheral hospitals and private clinics without imaging, and specimens discarded or never sent for histology.
- **Imaging limits**: MRI may be unavailable or unaffordable; CT and ultrasound are more widely accessible.
- **Pathology limits**: restricted immunohistochemistry and almost no molecular testing; diagnostic labels such as "spindle cell sarcoma, not otherwise specified" are common.
- **Radiotherapy access**: limited capacity, machine downtime and long waiting lists.
- **Cost**: most patients pay out of pocket for imaging, chemotherapy and prostheses, and treatment is often abandoned.`,
        },
        {
          title: 'Adapted practical algorithm',
          content: `1. Apply the red-flag rules in every clinic; train peripheral colleagues to refer before excising.
2. Use ultrasound for every lump that is not clearly a small, superficial lipoma or cyst; it is cheap and identifies lesions needing further work-up.
3. Obtain MRI when affordable; when not, contrast-enhanced CT is a reasonable substitute for planning.
4. Perform a planned core needle biopsy (or a carefully placed longitudinal incisional biopsy) in line with the future incision; never "excise and see".
5. Stage the chest with CT if possible, otherwise a chest radiograph.
6. Discuss every case at a combined surgical, pathology, radiology and oncology meeting.
7. Where radiotherapy cannot be assured, aim for a wider margin, including compartmental resection, and accept that amputation may be the safest curative option for some large high-grade limb tumours.
8. Send paraffin blocks to a reference laboratory for immunohistochemistry when the diagnosis changes treatment (round cell tumours, suspected lymphoma or carcinoma).
9. Plan reconstruction with local and pedicled flaps that are reliable in your unit.
10. Arrange follow-up that the patient can afford and attend, with clear advice to return early if the lump recurs.`,
        },
        {
          title: 'Palliation of advanced disease',
          content: `For fungating, bleeding or infected tumours where cure is not possible, palliative (toilet) excision or amputation can transform the patient's quality of life by removing a foul, bleeding mass. Wound care with metronidazole (topical or systemic) to control odour, haemostatic dressings, analgesia following the WHO ladder, nutritional support and psychosocial support are important. Single-fraction or short-course palliative radiotherapy controls bleeding and pain when available.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Benign soft tissue tumours outnumber sarcomas by about a hundred to one, but a sarcoma can look exactly like a lipoma at first presentation.`,
    `Red flags for sarcoma are size above 5 cm, increasing size, deep location, recurrence after excision and new pain; any red flag demands imaging before surgery.`,
    `Ultrasound is a good first test for superficial lumps; contrast-enhanced MRI is the imaging of choice for suspicious masses and must be done before biopsy.`,
    `Core needle biopsy, planned with the definitive surgeon and placed in line with the future incision, is the standard diagnostic procedure; excisional biopsy suits only small superficial lesions.`,
    `The WHO 2020 classification groups tumours by line of differentiation and by behaviour: benign, intermediate (locally aggressive or rarely metastasising) and malignant.`,
    `Histological grade (FNCLCC) is the strongest predictor of metastasis; the AJCC eighth edition stages trunk and limb sarcomas by size, grade, nodes and metastasis.`,
    `Wide excision with an R0 margin plus radiotherapy for high-risk tumours achieves limb salvage in most extremity sarcomas, with survival equal to amputation.`,
    `Preoperative radiotherapy causes more wound complications but less late fibrosis than postoperative radiotherapy, with similar local control.`,
    `Sarcomas spread mainly by blood to the lungs; nodal spread occurs in synovial, clear cell, angio, rhabdomyo and epithelioid sarcoma (SCARE).`,
    `An unplanned excision of a sarcoma should be followed by MRI, staging and wide re-excision of the whole operative bed, usually with radiotherapy.`,
    `DFSP needs complete margin clearance before flap reconstruction; desmoids are usually observed first; Kaposi sarcoma is treated with antiretroviral therapy and chemotherapy.`,
    `Rhabdomyosarcoma in children is chemosensitive and treated with multimodal protocols; mutilating primary surgery should be avoided.`,
  ],

  examTips: [
    `When asked how to manage a lump, always state the red flags first and say that imaging precedes biopsy and biopsy precedes excision for any suspicious mass.`,
    `Know the FNCLCC grading parameters (differentiation, mitotic count, necrosis) and the score bands for grades 1–3; examiners ask for them.`,
    `Be able to define Enneking's intralesional, marginal, wide and radical margins and explain why enucleation through the pseudocapsule fails.`,
    `For the viva, rehearse the "whoops procedure" scenario: lipoma excised in a peripheral hospital, histology shows sarcoma. Examiners want MRI, staging, MDT and wide re-excision.`,
    `Quote the landmark evidence by name: Rosenberg (limb salvage equals amputation for survival), O'Sullivan NCIC SR2 (pre versus postoperative radiotherapy) and EORTC 62012 (doxorubicin with or without ifosfamide).`,
    `Remember the sarcomas that spread to lymph nodes (SCARE) and the translocations of synovial sarcoma, myxoid liposarcoma, alveolar RMS, Ewing sarcoma and DFSP.`,
    `In paediatric questions, the embryonal versus alveolar RMS comparison (age, site, fusion gene, prognosis) is a favourite table.`,
  ],

  clinicalPearls: [
    `A painless lump is not a reassuring lump; most sarcomas are painless when they first present.`,
    `Ask the patient to tense the underlying muscle: a lump that disappears or becomes fixed lies deep to the fascia and needs imaging.`,
    `A "keloid" that appeared without injury and is becoming nodular is DFSP until biopsy says otherwise.`,
    `A "haematoma" after trivial trauma that has not resolved in a few weeks may be bleeding into a sarcoma; image it.`,
    `Never close a DFSP or sarcoma defect with a local flap until the margins are known to be clear; a flap spreads the tumour bed.`,
    `Put the biopsy where the surgeon's knife will go; the track is part of the tumour.`,
    `A schwannoma moves side to side but not along the nerve, and can be enucleated; a neurofibroma cannot be removed without sacrificing fascicles.`,
    `Every patient with Kaposi sarcoma needs an HIV test, and every patient with an intra-abdominal desmoid needs a colonoscopy.`,
  ],

  commonMistakes: [
    `Excising a large or deep "lipoma" without imaging, through a transverse incision, and discarding the specimen without histology.`,
    `Performing an open incisional biopsy through a transverse incision or across compartments, which contaminates tissue that must later be resected.`,
    `Doing the MRI after the biopsy, when haemorrhage and oedema obscure the tumour margins.`,
    `Performing routine lymph node dissection for sarcomas that rarely spread to nodes, or failing to examine the nodes in synovial sarcoma, rhabdomyosarcoma and epithelioid sarcoma.`,
    `Reconstructing a DFSP or sarcoma defect with a local flap before histological margin clearance is confirmed.`,
    `Operating on a desmoid tumour at first presentation instead of starting with active surveillance.`,
    `Undertaking mutilating primary surgery for paediatric rhabdomyosarcoma that is chemosensitive and best treated by a multimodal protocol.`,
    `Assuming that a clear "shell-out" of a sarcoma means it has all been removed, and not arranging re-excision.`,
  ],

  references: [
    `WHO Classification of Tumours Editorial Board. Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed, Volume 3; Lyon: International Agency for Research on Cancer; 2020.`,
    `Goldblum JR, Folpe AL, Weiss SW. Enzinger and Weiss's Soft Tissue Tumors. 7th ed. Philadelphia: Elsevier; 2020.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.`,
    `Gronchi A, Miah AB, Dei Tos AP, et al. Soft tissue and visceral sarcomas: ESMO–EURACAN–GENTURIS Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(11):1348–1365.`,
    `Dangoor A, Seddon B, Gerrand C, et al. UK guidelines for the management of soft tissue sarcomas. Clin Sarcoma Res. 2016;6:20.`,
    `Amin MB, Edge SB, Greene FL, et al., editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Enneking WF, Spanier SS, Goodman MA. A system for the surgical staging of musculoskeletal sarcoma. Clin Orthop Relat Res. 1980;(153):106–120.`,
    `Mankin HJ, Mankin CJ, Simon MA. The hazards of the biopsy, revisited. J Bone Joint Surg Am. 1996;78(5):656–663.`,
    `Rosenberg SA, Tepper J, Glatstein E, et al. The treatment of soft-tissue sarcomas of the extremities: prospective randomized evaluations of (1) limb-sparing surgery plus radiation therapy compared with amputation and (2) the role of adjuvant chemotherapy. Ann Surg. 1982;196(3):305–315.`,
    `Yang JC, Chang AE, Baker AR, et al. Randomized prospective study of the benefit of adjuvant radiation therapy in the treatment of soft tissue sarcomas of the extremity. J Clin Oncol. 1998;16(1):197–203.`,
    `O'Sullivan B, Davis AM, Turcotte R, et al. Preoperative versus postoperative radiotherapy in soft-tissue sarcoma of the limbs: a randomised trial. Lancet. 2002;359(9325):2235–2241.`,
    `Sarcoma Meta-analysis Collaboration. Adjuvant chemotherapy for localised resectable soft-tissue sarcoma of adults: meta-analysis of individual data. Lancet. 1997;350(9092):1647–1654.`,
    `Judson I, Verweij J, Gelderblom H, et al. Doxorubicin alone versus intensified doxorubicin plus ifosfamide for first-line treatment of advanced or metastatic soft-tissue sarcoma: a randomised controlled phase 3 trial. Lancet Oncol. 2014;15(4):415–423.`,
    `van der Graaf WTA, Blay JY, Chawla SP, et al. Pazopanib for metastatic soft-tissue sarcoma (PALETTE): a randomised, double-blind, placebo-controlled phase 3 trial. Lancet. 2012;379(9829):1879–1886.`,
    `Woll PJ, Reichardt P, Le Cesne A, et al. Adjuvant chemotherapy with doxorubicin, ifosfamide, and lenograstim for resected soft-tissue sarcoma (EORTC 62931): a multicentre randomised controlled trial. Lancet Oncol. 2012;13(10):1045–1054.`,
    `Desmoid Tumor Working Group. The management of desmoid tumours: a joint global consensus-based guideline approach for adult and paediatric patients. Eur J Cancer. 2020;127:96–107.`,
    `Bonvalot S, Gronchi A, Le Péchoux C, et al. Preoperative radiotherapy plus surgery versus surgery alone for patients with primary retroperitoneal sarcoma (EORTC-62092: STRASS): a multicentre, open-label, randomised, phase 3 trial. Lancet Oncol. 2020;21(10):1366–1377.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 48-year-old trader presents with a painless swelling in the posterior thigh that he first noticed eight months ago and which has doubled in size. It measures 9 cm, is firm, and becomes fixed when he contracts his hamstrings. Distal pulses and sensation are normal. What is the most appropriate next step?`,
      options: [
        `Excision biopsy under spinal anaesthesia`,
        `Fine needle aspiration cytology in the clinic`,
        `MRI of the thigh with contrast`,
        `Reassurance and review in six months`,
        `Plain radiograph of the femur only`,
      ],
      correctAnswer: 2,
      explanation: `The mass has three red flags: size above 5 cm, documented growth and deep location. It must be imaged before any biopsy, and contrast-enhanced MRI is the modality of choice because it defines extent, compartment and neurovascular relations and guides the biopsy. Excision biopsy risks an unplanned sarcoma excision that contaminates the compartment. FNA cannot reliably grade or subtype a primary sarcoma. A plain film alone gives too little information, and reassurance ignores clear warning signs.`,
    },
    {
      id: 'q2',
      question: `MRI of a 12 cm deep thigh mass in a 55-year-old woman suggests sarcoma. Where should the core needle biopsy be placed?`,
      options: [
        `Along the line of the planned definitive incision, through a single compartment`,
        `Through the shortest route, even if it crosses two compartments`,
        `Through the medial thigh close to the femoral vessels, for the best view`,
        `Through a transverse incision to minimise scarring`,
        `At the site most convenient for the radiologist, without consulting the surgeon`,
      ],
      correctAnswer: 0,
      explanation: `The biopsy track is regarded as contaminated and must be excised en bloc at the definitive operation, so it should lie in line with the planned longitudinal incision and pass through a single compartment. Crossing compartments or passing near the neurovascular bundle spreads tumour into tissue that would otherwise be preserved. A transverse incision on a limb cannot be excised with a longitudinal resection. The biopsy should be planned with the operating surgeon, not chosen for radiological convenience alone.`,
    },
    {
      id: 'q3',
      question: `A 40-year-old man had a "lipoma" removed from his forearm in a private clinic without prior imaging. Histology shows a grade 2 myxofibrosarcoma, 4 cm, with tumour at the deep margin. Chest radiograph is clear. What is the best management?`,
      options: [
        `Reassure him, as the lump has been removed completely`,
        `Postoperative radiotherapy alone without further imaging`,
        `Above-elbow amputation`,
        `Observation with clinical review every three months`,
        `MRI of the operative bed, chest CT, then wide re-excision of the scar and field`,
      ],
      correctAnswer: 4,
      explanation: `This is an unplanned excision with a positive margin. The correct response is local MRI to look for residual tumour, chest CT for staging, multidisciplinary discussion and wide re-excision of the whole operative bed, including the scar and all opened planes, usually with radiotherapy. Residual disease is commonly found. Reassurance and observation ignore a positive margin in an infiltrative tumour. Radiotherapy alone without re-excision is inferior where re-excision is possible, and amputation is not justified for a resectable forearm field.`,
    },
    {
      id: 'q4',
      question: `A soft tissue sarcoma shows histology closely resembling normal adult tissue (score 1), 14 mitoses per 10 high-power fields, and necrosis involving about 30% of the tumour. What is its FNCLCC grade?`,
      options: [
        `Grade 1`,
        `Grade 2`,
        `Grade 3`,
        `Grade cannot be assigned without molecular testing`,
        `Grade 1 if the tumour is smaller than 5 cm`,
      ],
      correctAnswer: 1,
      explanation: `FNCLCC scores differentiation (1), mitoses (10–19 per 10 HPF scores 2) and necrosis (under 50% scores 1), giving a total of four. Totals of 2–3 are grade 1, 4–5 grade 2 and 6–8 grade 3, so this is a grade 2 tumour. Grade 1 would require a total of three or less, and grade 3 a total of at least six. Molecular testing is not part of the grading system, and size is a staging, not a grading, parameter.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old man has a 13 cm, deep, grade 3 undifferentiated pleomorphic sarcoma of the thigh. Staging CT of the chest, abdomen and pelvis shows no nodal or distant disease. What is his AJCC eighth edition stage?`,
      options: [
        `Stage IB`,
        `Stage II`,
        `Stage IIIA`,
        `Stage IIIB`,
        `Stage IV`,
      ],
      correctAnswer: 3,
      explanation: `For trunk and extremity sarcoma the AJCC eighth edition uses size for T: more than 10 cm and up to 15 cm is T3, and a T3 or T4, N0, M0, grade 2–3 tumour is stage IIIB, whereas stage IIIA requires T2 (over 5 cm up to 10 cm). Stage II applies to T1 high-grade tumours, stage IB to large low-grade tumours, and stage IV requires nodal or distant metastasis, which are absent here.`,
    },
    {
      id: 'q6',
      question: `A 28-year-old woman has a 6 cm soft tissue mass near, but separate from, the knee joint. Plain radiograph shows speckled calcification within it. Core biopsy shows a monophasic spindle cell tumour positive for TLE1 and focally for cytokeratin. Which genetic change would confirm the diagnosis?`,
      options: [
        `t(X;18) producing SS18–SSX fusion`,
        `t(12;16) producing FUS–DDIT3 fusion`,
        `t(11;22) producing EWSR1–FLI1 fusion`,
        `MDM2 amplification`,
        `t(17;22) producing COL1A1–PDGFB fusion`,
      ],
      correctAnswer: 0,
      explanation: `A young adult with a calcified periarticular spindle cell tumour expressing TLE1 and cytokeratin has synovial sarcoma, defined by the t(X;18) SS18–SSX fusion. FUS–DDIT3 defines myxoid liposarcoma, which is fatty and myxoid rather than calcified. EWSR1–FLI1 defines Ewing sarcoma, a CD99-positive small round cell tumour. MDM2 amplification marks well-differentiated and dedifferentiated liposarcoma, and COL1A1–PDGFB marks DFSP, a dermal CD34-positive tumour.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old man has a slowly growing, firm, violaceous plaque on the anterior chest wall with several protuberant nodules. It began 6 years ago without injury and was treated twice as a keloid with steroid injections. Biopsy shows CD34-positive spindle cells in a storiform pattern infiltrating fat. What is the best definitive management?`,
      options: [
        `Further intralesional triamcinolone injections`,
        `Simple excision with primary closure`,
        `Excision with complete margin assessment, delaying reconstruction until margins are clear`,
        `Excision and immediate local rotation flap closure`,
        `Radiotherapy alone`,
      ],
      correctAnswer: 2,
      explanation: `The features are those of dermatofibrosarcoma protuberans, which spreads in tentacle-like projections beyond the visible edge. Treatment is excision with complete margin control (Mohs surgery or wide excision with fascia and full margin assessment), with reconstruction deferred until clearance is confirmed. Immediate flap closure moves potentially involved tissue and makes re-excision difficult. Simple excision leads to frequent recurrence. Steroid injection treats keloid, not DFSP, and radiotherapy is reserved for unresectable or margin-positive cases.`,
    },
    {
      id: 'q8',
      question: `A 30-year-old woman develops a firm, 5 cm mass in the rectus abdominis eight months after a caesarean section. Biopsy shows bland myofibroblasts with nuclear beta-catenin staining. She has mild discomfort only. What is the most appropriate initial management?`,
      options: [
        `Wide excision with mesh repair of the abdominal wall`,
        `Doxorubicin and ifosfamide chemotherapy`,
        `Radical radiotherapy`,
        `Imatinib therapy`,
        `Active surveillance with periodic MRI`,
      ],
      correctAnswer: 4,
      explanation: `This is a desmoid fibromatosis of the abdominal wall, typical after pregnancy. Desmoids do not metastasise, and many stabilise or regress spontaneously, so current consensus recommends active surveillance with MRI as the first approach for asymptomatic or mildly symptomatic tumours. Excision is reserved for tumours that progress, where it can be done without major morbidity. Doxorubicin plus ifosfamide is an adult sarcoma regimen, and radiotherapy is not first-line here. Imatinib has only modest activity in desmoids and is not used at presentation.`,
    },
    {
      id: 'q9',
      question: `A 32-year-old woman on antiretroviral therapy for one month (CD4 count 90 cells/mm³) presents with multiple purple nodules on both legs, leg oedema and lesions on the hard palate. Biopsy shows a spindle cell vascular tumour positive for HHV-8 on immunostaining. What is the most appropriate treatment?`,
      options: [
        `Wide surgical excision of each nodule`,
        `Continue antiretroviral therapy and add systemic chemotherapy`,
        `Stop antiretroviral therapy until the lesions resolve`,
        `Radiotherapy to the legs alone`,
        `Imatinib`,
      ],
      correctAnswer: 1,
      explanation: `This is epidemic, HIV-associated Kaposi sarcoma with widespread disease, oedema and oral involvement suggesting visceral spread. Antiretroviral therapy must continue, and advanced disease needs systemic chemotherapy, such as paclitaxel, liposomal doxorubicin or, where these are unavailable, bleomycin with vincristine. Stopping ART worsens immunosuppression and the KS. Excision of multiple nodules is futile and morbid. Local radiotherapy treats only part of a systemic disease, and imatinib is not standard treatment.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old man has a 3 cm firm, mobile swelling on the medial arm. Percussion over it produces tingling into the little and ring fingers. The mass moves side to side but not along the length of the arm. MRI shows a well-encapsulated lesion eccentric to the ulnar nerve. What is the best treatment?`,
      options: [
        `Resection of the nerve segment with the tumour and sural nerve grafting`,
        `Wide excision with a 2 cm margin of normal tissue`,
        `Radiotherapy`,
        `Microsurgical enucleation preserving the nerve fascicles`,
        `Above-elbow amputation`,
      ],
      correctAnswer: 3,
      explanation: `The findings describe a schwannoma: an encapsulated tumour eccentric to the nerve, mobile only transversely, with a positive Tinel sign. Schwannomas can be enucleated from the nerve under magnification with preservation of fascicles and function. Resection and grafting suit neurofibromas or MPNST that incorporate the fascicles. Wide excision would sacrifice the ulnar nerve for a benign tumour. Radiotherapy and amputation have no role in a benign schwannoma.`,
    },
    {
      id: 'q11',
      question: `A 25-year-old man with neurofibromatosis type 1 reports that a long-standing plexiform neurofibroma of the thigh has become painful and has grown rapidly over three months, with new foot drop. Which investigation best guides the biopsy?`,
      options: [
        `Plain radiograph of the thigh`,
        `PET-CT to identify the most metabolically active area`,
        `Serum lactate dehydrogenase`,
        `Nerve conduction studies alone`,
        `Ultrasound-guided fine needle aspiration from any part of the mass`,
      ],
      correctAnswer: 1,
      explanation: `New pain, rapid growth and neurological deficit in a plexiform neurofibroma in NF1 strongly suggest malignant peripheral nerve sheath tumour. Malignant change may be focal within a large benign lesion, so PET-CT (with MRI) identifies the most metabolically active region for targeted core biopsy. Random FNA may sample benign tissue and cannot grade the tumour. Plain films, LDH and nerve conduction studies do not localise the malignant focus.`,
    },
    {
      id: 'q12',
      question: `A 4-year-old girl presents with a grape-like mass protruding from the vagina and intermittent bleeding. Biopsy confirms embryonal rhabdomyosarcoma (botryoid type) with no metastases. What is the most appropriate management?`,
      options: [
        `Immediate pelvic exenteration`,
        `Radiotherapy alone`,
        `Wide local excision and observation`,
        `Doxorubicin monotherapy`,
        `Multiagent chemotherapy under a paediatric protocol, with conservative local therapy`,
      ],
      correctAnswer: 4,
      explanation: `Embryonal rhabdomyosarcoma is chemosensitive, and the botryoid variant of the vagina has a good prognosis. Treatment follows paediatric protocols with multiagent chemotherapy (for example vincristine, actinomycin D and cyclophosphamide), followed by conservative surgery or radiotherapy for residual disease. Pelvic exenteration is mutilating and unnecessary. Wide excision alone or radiotherapy alone ignores the systemic nature of RMS. Doxorubicin monotherapy is an adult sarcoma regimen and inadequate here.`,
    },
    {
      id: 'q13',
      question: `A 22-year-old man has a 7 cm high-grade synovial sarcoma of the foot. Which additional staging step is most important because of this subtype?`,
      options: [
        `Clinical and ultrasound assessment of the regional lymph nodes`,
        `Bone marrow aspirate`,
        `Whole-spine MRI`,
        `Brain MRI`,
        `Upper gastrointestinal endoscopy`,
      ],
      correctAnswer: 0,
      explanation: `Most sarcomas spread haematogenously to the lungs, but synovial sarcoma is one of the subtypes (with clear cell, angio, rhabdomyo and epithelioid sarcoma) that can spread to lymph nodes, so the popliteal and inguinal nodes should be examined and imaged. Whole-spine MRI is specific to myxoid liposarcoma, and brain imaging to alveolar soft part and clear cell sarcoma. Bone marrow aspirate is used in rhabdomyosarcoma and Ewing sarcoma staging, and endoscopy has no routine role.`,
    },
    {
      id: 'q14',
      question: `A 50-year-old woman is planned for preoperative radiotherapy followed by wide excision of a 10 cm high-grade sarcoma of the anterior thigh. Compared with postoperative radiotherapy, which outcome is she more likely to experience?`,
      options: [
        `Higher local recurrence`,
        `More late fibrosis and joint stiffness`,
        `Larger radiotherapy field`,
        `More early wound complications`,
        `Higher radiation dose`,
      ],
      correctAnswer: 3,
      explanation: `The NCIC SR2 trial found that preoperative radiotherapy roughly doubled early wound complications compared with postoperative treatment, especially in the lower limb, while local control was similar. Preoperative treatment uses a lower dose (about 50 Gy) and a smaller field than postoperative treatment (60–66 Gy over the whole operative bed), and it causes less late fibrosis, oedema and stiffness. Wound problems are reduced by flap reconstruction.`,
    },
    {
      id: 'q15',
      question: `A 58-year-old man presents with abdominal fullness and early satiety. CT shows a 24 cm, predominantly fatty retroperitoneal mass displacing the left kidney and colon, with a 4 cm enhancing solid nodule within it. What is the most likely diagnosis?`,
      options: [
        `Retroperitoneal lipoma`,
        `Angiomyolipoma of the kidney`,
        `Dedifferentiated liposarcoma`,
        `Non-Hodgkin lymphoma`,
        `Adrenal myelolipoma`,
      ],
      correctAnswer: 2,
      explanation: `A very large fatty retroperitoneal mass in an adult is a well-differentiated liposarcoma until proved otherwise, and an enhancing non-fatty solid nodule indicates dedifferentiation. True retroperitoneal lipomas are rare and this size and nodularity make one unlikely. Angiomyolipoma arises from the kidney with a parenchymal defect, and myelolipoma from the adrenal. Lymphoma produces soft tissue density masses around vessels, not fat-containing masses.`,
    },
    {
      id: 'q16',
      question: `In the patient with the retroperitoneal liposarcoma above, which principle best describes the recommended operation in a specialist centre?`,
      options: [
        `Enucleation along the tumour pseudocapsule to preserve all organs`,
        `Debulking of the fatty component, leaving the solid nodule`,
        `Complete en bloc resection with adherent organs such as kidney and colon`,
        `Biopsy only, followed by observation`,
        `Postoperative whole-abdomen radiotherapy as the main treatment`,
      ],
      correctAnswer: 2,
      explanation: `Local recurrence is the main cause of death in retroperitoneal liposarcoma, and the first operation offers the best chance of cure. Specialist centres recommend complete en bloc resection including adherent organs, even without overt invasion, to achieve the best margin. Enucleation and debulking leave tumour and lead to early recurrence. Postoperative abdominal radiotherapy carries heavy bowel toxicity and is generally avoided. Observation is inappropriate for a symptomatic resectable tumour in a fit patient.`,
    },
    {
      id: 'q17',
      question: `A 47-year-old woman has a 4 cm soft, mobile subcutaneous lump on the shoulder present for six years without change. Ultrasound shows a compressible, well-defined lesion with thin echogenic striations and no internal vascularity. What is the most appropriate management?`,
      options: [
        `Reassurance, with excision only if she wishes or it changes`,
        `MRI with contrast before any decision`,
        `Core needle biopsy`,
        `Wide excision with a 2 cm margin`,
        `CT of the chest`,
      ],
      correctAnswer: 0,
      explanation: `This lesion has no red flags: it is under 5 cm, superficial, soft and unchanged for years, and the ultrasound appearances are typical of a lipoma. Reassurance is appropriate, with simple excision for symptoms, cosmesis, growth or patient preference. MRI and core biopsy are reserved for lumps with red flags or uncertain ultrasound findings. Wide excision is oncological surgery for sarcoma, and chest CT is a staging test for confirmed malignancy.`,
    },
    {
      id: 'q18',
      question: `A 38-year-old man has a 15 cm high-grade sarcoma of the thigh with a single 1.5 cm lung nodule. Which statement about the spread of adult soft tissue sarcoma is correct?`,
      options: [
        `Lymphatic spread to regional nodes is the commonest pattern`,
        `Routine inguinal lymph node dissection should accompany resection`,
        `Liver metastases usually precede lung metastases`,
        `Haematogenous spread to the lungs is the commonest pattern`,
        `Lung metastases are never suitable for resection`,
      ],
      correctAnswer: 3,
      explanation: `Soft tissue sarcomas spread mainly through the bloodstream, and the lung is the commonest site of distant metastasis, which is why chest CT is the key staging test. Lymphatic spread is uncommon outside the SCARE subtypes, so routine node dissection is not indicated. Liver metastases are typical of visceral leiomyosarcoma and GIST, not extremity sarcoma. Selected patients with limited pulmonary metastases and controlled primary disease can achieve long-term survival after metastasectomy.`,
    },
    {
      id: 'q19',
      question: `During resection of a thigh sarcoma, the surgeon dissects through the pseudocapsule along the reactive zone and delivers the tumour intact. How would Enneking classify this margin?`,
      options: [
        `Intralesional`,
        `Marginal`,
        `Wide`,
        `Radical`,
        `R0 by definition`,
      ],
      correctAnswer: 1,
      explanation: `A marginal margin passes through the pseudocapsule or reactive zone, which may contain satellite tumour nodules, so microscopic disease is often left behind and local recurrence is high without further treatment. An intralesional margin passes through the tumour itself. A wide margin passes through normal tissue outside the reactive zone, and a radical margin removes the whole compartment. Delivering the tumour intact does not make the margin R0; that depends on microscopic findings.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old man presents with a 2.5 cm firm, rapidly growing, slightly tender nodule in the forearm that appeared over three weeks. Core biopsy shows plump myofibroblasts in a loose, "tissue culture" stroma with frequent normal mitoses and no atypia. What is the most likely diagnosis?`,
      options: [
        `Fibrosarcoma`,
        `Leiomyosarcoma`,
        `Desmoid fibromatosis`,
        `Dermatofibroma`,
        `Nodular fasciitis`,
      ],
      correctAnswer: 4,
      explanation: `Nodular fasciitis is a benign, self-limiting myofibroblastic proliferation of young adults that grows rapidly over weeks, typically in the forearm, with a loose "tissue culture" appearance and brisk but normal mitoses. It is the classic pseudosarcomatous mimic. Fibrosarcoma and leiomyosarcoma show atypia and abnormal mitoses. Desmoids grow slowly, infiltrate and show nuclear beta-catenin. Dermatofibroma is a small dermal papule with the dimple sign.`,
    },
    {
      id: 'q21',
      question: `A fit 45-year-old woman has inoperable metastatic leiomyosarcoma with symptomatic lung deposits. The team wants the best chance of tumour shrinkage and accepts greater toxicity. Based on EORTC 62012, what is the expected effect of doxorubicin plus ifosfamide compared with doxorubicin alone?`,
      options: [
        `Better overall survival with less toxicity`,
        `No difference in response rate or progression-free survival`,
        `Cure in most patients`,
        `Higher response rate and progression-free survival, without overall survival benefit`,
        `Lower response rate but better quality of life`,
      ],
      correctAnswer: 3,
      explanation: `EORTC 62012 found that doxorubicin plus ifosfamide increased the response rate and progression-free survival compared with doxorubicin alone, but did not significantly improve overall survival and caused more toxicity. Combination therapy is therefore chosen when shrinkage matters and the patient is fit. It does not cure metastatic sarcoma, and it does not reduce toxicity. The trial showed a difference in response and progression, so the option of no difference is wrong.`,
    },
    {
      id: 'q22',
      question: `A 70-year-old woman had a mastectomy, axillary clearance and radiotherapy for breast cancer 12 years ago and has had chronic arm lymphoedema since. She now has multiple bruise-like purple nodules on the upper arm that bleed easily. What is the most likely diagnosis?`,
      options: [
        `Recurrent breast carcinoma in the skin`,
        `Lymphangiosarcoma (Stewart–Treves syndrome)`,
        `Classic Kaposi sarcoma`,
        `Pyogenic granuloma`,
        `Infected lymphoedema with cellulitis`,
      ],
      correctAnswer: 1,
      explanation: `Purple, bleeding, bruise-like nodules developing years later in a chronically lymphoedematous arm after mastectomy and axillary clearance are the classic presentation of Stewart–Treves lymphangiosarcoma, an aggressive angiosarcoma with a poor prognosis. Cutaneous breast cancer recurrence produces firm skin nodules, usually near the scar. Classic Kaposi sarcoma affects the lower legs of elderly men. Pyogenic granuloma is single, and cellulitis causes diffuse erythema without nodules.`,
    },
    {
      id: 'q23',
      question: `In a Nigerian teaching hospital where radiotherapy is not reliably available, a fit 35-year-old man has a 9 cm grade 3 sarcoma of the vastus lateralis, clear of the femoral vessels and the femur on CT. What is the most appropriate surgical plan?`,
      options: [
        `Marginal excision with a plan for radiotherapy if a machine becomes available`,
        `Hip disarticulation`,
        `Neoadjuvant chemotherapy alone, without surgery`,
        `Enucleation followed by observation`,
        `Wider resection, such as compartmental excision of the involved muscle, to compensate for lack of radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `When radiotherapy cannot be guaranteed, the surgeon should aim for a wider margin at the primary operation, which may mean compartmental resection of the quadriceps component involved, to reduce local recurrence. Marginal excision without reliable radiotherapy gives high local recurrence, and enucleation is worse. Hip disarticulation is unnecessary for a tumour clear of the vessels and bone. Chemotherapy alone does not provide local control of adult soft tissue sarcoma.`,
    },
    {
      id: 'q24',
      question: `A 52-year-old man has a 14 cm intramuscular fatty mass in the thigh. MRI shows mostly fat with thick nodular septa that enhance with contrast. Which test best distinguishes an atypical lipomatous tumour from a benign lipoma?`,
      options: [
        `MDM2 amplification by FISH on the biopsy`,
        `Serum alkaline phosphatase`,
        `Plain radiograph of the thigh`,
        `CD34 immunostaining`,
        `Desmin immunostaining`,
      ],
      correctAnswer: 0,
      explanation: `Atypical lipomatous tumour (well-differentiated liposarcoma) is characterised by amplification of the 12q13–15 region containing MDM2 and CDK4, and FISH for MDM2 amplification is the most reliable test to separate it from lipoma, which lacks it. CD34 is expressed by DFSP, solitary fibrous tumour and vascular tumours. Desmin marks muscle differentiation. Plain films and alkaline phosphatase do not characterise adipocytic tumours.`,
    },
    {
      id: 'q25',
      question: `A 16-year-old boy presents with a 6 cm firm mass in the forearm and palpable axillary nodes. Biopsy shows a small round blue cell tumour positive for desmin and myogenin, with a PAX3–FOXO1 fusion. What is the diagnosis?`,
      options: [
        `Ewing sarcoma`,
        `Embryonal rhabdomyosarcoma`,
        `Alveolar rhabdomyosarcoma`,
        `Lymphoblastic lymphoma`,
        `Synovial sarcoma`,
      ],
      correctAnswer: 2,
      explanation: `Desmin and myogenin positivity confirm skeletal muscle differentiation, and the PAX3–FOXO1 fusion defines alveolar rhabdomyosarcoma, which typically affects adolescents in the extremities, spreads to nodes and has a less favourable prognosis. Embryonal RMS lacks the FOXO1 fusion and favours younger children in the head, neck and genitourinary tract. Ewing sarcoma is CD99 positive with EWSR1 rearrangement, lymphoma expresses lymphoid markers, and synovial sarcoma carries SS18–SSX.`,
    },
  ],
};

export default article;
