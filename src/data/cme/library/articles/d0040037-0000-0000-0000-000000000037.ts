import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Soft Tissue Sarcomas: Diagnosis, Staging and Multidisciplinary Management`,

  overview: `Soft tissue sarcomas are malignant tumours that arise from the mesenchymal tissues of the body: fat, muscle, fibrous tissue, blood and lymphatic vessels, peripheral nerve sheaths and tissues of uncertain lineage. They are rare, accounting for about 1% of adult cancers, but they are biologically diverse, with more than 70 histological subtypes in the current World Health Organization classification. Their rarity is the central problem. A general surgeon may see only a handful in a career, while benign lumps such as lipomas are seen every week; the result, worldwide, is the "whoops" operation, in which a sarcoma is shelled out as if it were a lipoma without imaging, without a diagnosis and without a plan, contaminating the tissues and compromising the chance of cure.

Good outcomes depend less on operative brilliance than on discipline in the first few weeks: recognising which lumps are suspicious, imaging them properly before anyone cuts, taking a biopsy that does not spoil the definitive operation, obtaining an expert pathological diagnosis and grade, staging the chest, and making the treatment plan in a multidisciplinary team (MDT) that includes a sarcoma surgeon, radiologist, pathologist, radiation oncologist and medical oncologist. With this approach, limb-sparing surgery combined with radiotherapy achieves local control in the large majority of patients with extremity sarcoma, and amputation is now needed in only a small minority.

In Nigeria and much of sub-Saharan Africa the picture is shaped by late presentation, prior interventions by traditional healers or non-specialist practitioners, limited access to magnetic resonance imaging, immunohistochemistry and molecular pathology, long waiting lists for radiotherapy, and the cost of chemotherapy. Kaposi sarcoma, driven by human herpesvirus 8 and HIV, remains a major sarcoma in our region and behaves quite differently from the conventional sarcomas of the limbs and trunk.

This lecture covers the definition, epidemiology and aetiology of soft tissue sarcoma, its pathology and molecular classification, grading and staging, clinical features by site, imaging and biopsy, the principles of surgical margins and limb salvage, radiotherapy and systemic therapy with the evidence behind them, retroperitoneal sarcoma, important individual subtypes, recurrence and metastatic disease, special groups, and practice in a resource-limited setting. Gastrointestinal stromal tumour, bone sarcomas and benign soft tissue tumours are covered in neighbouring library articles and appear here only where they matter for diagnosis and principle. Final-year students should leave able to recognise the suspicious lump and avoid the unplanned excision; senior residents should be able to stage, plan and defend multimodal treatment before a WACS or NPMCN examiner.`,

  learningObjectives: [
    `Define soft tissue sarcoma, describe its epidemiology, predisposing conditions and the main histological and molecular subtypes.`,
    `Identify the clinical features that make a soft tissue mass suspicious for sarcoma and construct a differential diagnosis by site.`,
    `Plan the investigation of a suspected sarcoma, including the choice of imaging, the technique of image-guided core needle biopsy and staging of the chest.`,
    `Apply the FNCLCC grading system and the AJCC eighth edition staging system to plan treatment and estimate prognosis.`,
    `Explain the principles of oncological margins, limb-sparing surgery, the management of the unplanned excision and the indications for amputation.`,
    `Compare preoperative and postoperative radiotherapy, and summarise the evidence for adjuvant, neoadjuvant and palliative systemic therapy.`,
    `Outline the distinctive management of retroperitoneal sarcoma, rhabdomyosarcoma, dermatofibrosarcoma protuberans, Kaposi sarcoma and desmoid fibromatosis.`,
    `Adapt sarcoma care to a resource-limited setting without abandoning the principles that determine local control and survival.`,
  ],

  sections: [
    {
      title: `Definition, Epidemiology and Aetiology`,
      content: `A **soft tissue sarcoma** (STS) is a malignant neoplasm of the extraskeletal connective tissues, including the peripheral nervous system but excluding the glia, the reticuloendothelial system and the supporting tissue of specific organs. Most arise from primitive mesenchymal cells that differentiate along a particular line, rather than from the mature tissue they resemble; a liposarcoma does not usually arise from a pre-existing lipoma.

The defining features that a student should remember are these:

- **Rarity:** about 1% of adult malignancies and roughly 7% of childhood cancers.
- **Diversity:** more than 70 subtypes, each with its own behaviour, sensitivity to treatment and pattern of spread.
- **Haematogenous spread:** metastasis is predominantly to the lungs; lymph node involvement is uncommon except in a few named subtypes.
- **Local aggressiveness:** sarcomas grow centrifugally, compress surrounding tissue into a **pseudocapsule** and send microscopic extensions (satellite nodules) beyond it, which explains why shelling out leads to recurrence.`,
      subsections: [
        {
          title: `Incidence and distribution`,
          content: `In European and North American registries the incidence of soft tissue sarcoma is about 4–5 per 100,000 people per year. The incidence rises with age, and the median age at diagnosis in adults is in the sixth decade, although several subtypes (synovial sarcoma, alveolar soft part sarcoma, rhabdomyosarcoma) occur mainly in children, adolescents and young adults. There is a slight male predominance overall.

| Site | Approximate share of STS |
| --- | --- |
| Lower limb and limb girdle | 40–45% |
| Upper limb and shoulder girdle | 10–15% |
| Trunk wall | 10–15% |
| Retroperitoneum | 10–15% |
| Head and neck | 5–10% |
| Visceral (including uterus and gut) | Remainder |

The thigh is the single commonest site. In adults the commonest histological types in Western series are undifferentiated pleomorphic sarcoma, liposarcoma, leiomyosarcoma, myxofibrosarcoma, synovial sarcoma and malignant peripheral nerve sheath tumour (MPNST).`
        },
        {
          title: `The pattern in Nigeria and West Africa`,
          content: `Reliable population-based incidence data for sarcoma in Nigeria are lacking; most information comes from hospital and pathology series and from cancer registries such as those in Ibadan and Abuja. These series consistently show three things. First, **Kaposi sarcoma** is among the commonest sarcomas diagnosed, reflecting the endemic (African) form and the HIV epidemic. Second, **dermatofibrosarcoma protuberans** features prominently among cutaneous and trunk sarcomas in several Nigerian reports. Third, patients present late, often with tumours larger than 10 cm, frequently fungating, ulcerated or infected, and frequently after one or more prior excisions, incisions or herbal applications.

Late presentation is driven by the painless nature of most sarcomas, the cost of care, belief in spiritual or traditional causes, and misdiagnosis as lipoma, abscess, haematoma or "boil" in primary care. The practical consequence is that Nigerian surgeons more often face locally advanced disease, recurrent disease after unplanned excision, and patients in whom amputation is the only way to achieve local control. Avoid quoting precise national figures in examinations; it is sufficient, and correct, to describe these trends and the reasons for them.`
        },
        {
          title: `Aetiology and predisposing conditions`,
          content: `Most sarcomas arise without an identifiable cause, but the following associations are established and examinable:

| Factor | Association |
| --- | --- |
| Prior radiotherapy | Radiation-associated sarcoma (often UPS or angiosarcoma) in the field, typically years after treatment, e.g. after breast cancer radiotherapy |
| Chronic lymphoedema | Lymphangiosarcoma (**Stewart–Treves syndrome**) after axillary clearance or in filarial or congenital lymphoedema |
| Chemical exposure | Vinyl chloride, arsenic and thorium dioxide with hepatic angiosarcoma; phenoxy herbicides possibly |
| Viral infection | Human herpesvirus 8 (HHV-8) with Kaposi sarcoma; Epstein–Barr virus with smooth muscle tumours in immunosuppressed patients |
| Neurofibromatosis type 1 (NF1) | MPNST, lifetime risk of roughly 8–13% |
| Li–Fraumeni syndrome (TP53) | Sarcomas of soft tissue and bone, breast cancer, brain tumours, adrenocortical carcinoma |
| Hereditary retinoblastoma (RB1) | Sarcomas, especially after radiotherapy for the eye tumour |
| Familial adenomatous polyposis (APC) | Desmoid fibromatosis (Gardner syndrome) |
| Werner syndrome, Gorlin syndrome | Increased sarcoma risk |

Trauma is often reported by patients, but it usually draws attention to a pre-existing mass rather than causing it. A history of injury must never reassure the clinician when a mass continues to grow; a "haematoma" that fails to resolve over several weeks is a sarcoma until proved otherwise.`
        },
      ],
    },
    {
      title: `Pathology and Molecular Classification`,
      content: `The WHO classification (fifth edition, 2020) groups soft tissue tumours by line of differentiation and by biological potential: **benign**, **intermediate (locally aggressive)**, **intermediate (rarely metastasising)** and **malignant**. This matters clinically. Desmoid fibromatosis is locally aggressive but never metastasises; dermatofibrosarcoma protuberans rarely metastasises unless it undergoes fibrosarcomatous change; a high-grade pleomorphic sarcoma metastasises in a substantial proportion of patients.

| Line of differentiation | Benign example | Malignant examples |
| --- | --- | --- |
| Adipocytic | Lipoma | Atypical lipomatous tumour/well-differentiated liposarcoma, dedifferentiated, myxoid and pleomorphic liposarcoma |
| Fibroblastic/myofibroblastic | Nodular fasciitis | Myxofibrosarcoma, adult fibrosarcoma, low-grade fibromyxoid sarcoma |
| Smooth muscle | Leiomyoma | Leiomyosarcoma |
| Skeletal muscle | Rhabdomyoma | Embryonal, alveolar, pleomorphic and spindle cell rhabdomyosarcoma |
| Vascular | Haemangioma | Angiosarcoma, epithelioid haemangioendothelioma, Kaposi sarcoma |
| Peripheral nerve sheath | Schwannoma, neurofibroma | MPNST |
| Uncertain differentiation | Intramuscular myxoma | Synovial sarcoma, epithelioid sarcoma, clear cell sarcoma, alveolar soft part sarcoma |
| Undifferentiated | Not applicable | Undifferentiated pleomorphic sarcoma (UPS), undifferentiated round cell sarcoma |

Note that **synovial sarcoma** does not arise from synovium; it is named for its microscopic resemblance and usually arises near, not within, large joints.`,
      subsections: [
        {
          title: `Molecular groups`,
          content: `Modern sarcoma pathology divides tumours into two broad genetic groups, and the distinction guides both diagnosis and treatment.

1. **Simple karyotype sarcomas** carry a single driving event, usually a balanced translocation producing a fusion gene, or a specific amplification or mutation. They tend to occur in younger patients and are often more chemosensitive.
2. **Complex karyotype sarcomas** have chaotic genomes with many gains and losses (UPS, leiomyosarcoma, myxofibrosarcoma, pleomorphic liposarcoma). They occur in older adults.

| Tumour | Genetic hallmark |
| --- | --- |
| Synovial sarcoma | t(X;18), SS18–SSX fusion |
| Myxoid liposarcoma | t(12;16), FUS–DDIT3 fusion |
| Alveolar rhabdomyosarcoma | t(2;13) or t(1;13), PAX3–FOXO1 or PAX7–FOXO1 |
| Ewing sarcoma (extraskeletal) | t(11;22), EWSR1–FLI1 |
| Clear cell sarcoma | EWSR1–ATF1 |
| Dermatofibrosarcoma protuberans | t(17;22), COL1A1–PDGFB |
| Alveolar soft part sarcoma | ASPSCR1–TFE3 |
| Well-differentiated/dedifferentiated liposarcoma | MDM2 and CDK4 amplification (12q13–15) |
| Desmoid fibromatosis | CTNNB1 (beta-catenin) or APC mutation |
| Gastrointestinal stromal tumour | KIT or PDGFRA mutation |

MDM2 amplification, shown by fluorescence in situ hybridisation (FISH), is the test that distinguishes a well-differentiated liposarcoma from a large benign lipoma, which is why a "deep, large lipoma" in the retroperitoneum or thigh needs expert pathology.`
        },
        {
          title: `Immunohistochemistry in practice`,
          content: `Haematoxylin and eosin morphology defines the broad pattern (spindle cell, round cell, pleomorphic, epithelioid or myxoid), and a targeted panel of immunohistochemical stains then narrows the diagnosis. Useful stains include desmin, smooth muscle actin and h-caldesmon for smooth muscle; desmin, myogenin and MyoD1 for skeletal muscle; S100 and SOX10 for nerve sheath and melanocytic tumours (and to exclude melanoma); CD31, ERG and CD34 for vascular tumours; HHV-8 latent nuclear antigen for Kaposi sarcoma; CD34 for DFSP; CD117 (KIT) and DOG1 for GIST; cytokeratins and EMA for synovial and epithelioid sarcoma; and nuclear beta-catenin for desmoid. Loss of INI1 (SMARCB1) supports epithelioid sarcoma.

**Spindle cell lesions** are the classic diagnostic trap. The differential includes sarcoma, spindle cell carcinoma, spindle cell melanoma, nodular fasciitis and reactive granulation tissue. A pathologist without access to immunohistochemistry cannot reliably distinguish these, and treatment must not be committed on an H&E report of "malignant spindle cell neoplasm" alone if a better diagnosis can be obtained by referral of the block.`
        },
      ],
    },
    {
      title: `Grading and Staging`,
      content: `For most soft tissue sarcomas **histological grade is the single most important predictor of distant metastasis and death**. Grade reflects the biology of the tumour, whereas size and depth reflect how long it has been growing and where it is. Grade should be assigned on adequate material, ideally the resection specimen, because a small core biopsy may underestimate necrosis and therefore under-grade the tumour. Grade is not meaningful for some subtypes whose behaviour is defined by histotype (for example alveolar soft part sarcoma, clear cell sarcoma, epithelioid sarcoma and angiosarcoma, which all behave as high grade).`,
      subsections: [
        {
          title: `FNCLCC grading system`,
          content: `The French Fédération Nationale des Centres de Lutte Contre le Cancer (FNCLCC) system is the most widely used and is recommended by the WHO and the AJCC. It scores three parameters.

| Parameter | Score 1 | Score 2 | Score 3 |
| --- | --- | --- | --- |
| Tumour differentiation | Closely resembles normal adult tissue | Histological type certain | Embryonal, undifferentiated or type uncertain |
| Mitotic count per 10 high-power fields | 0–9 | 10–19 | 20 or more |
| Tumour necrosis | None scores 0 | Less than 50% scores 1 | 50% or more scores 2 |

The total score converts to grade: **2–3 is grade 1**, **4–5 is grade 2** and **6–8 is grade 3**. Grade 1 tumours rarely metastasise; grade 3 tumours metastasise in a large proportion of patients despite good local treatment. In a viva, be ready to grade a described tumour, remembering that necrosis scores zero to two, not one to three.`
        },
        {
          title: `AJCC eighth edition: trunk and extremity`,
          content: `The American Joint Committee on Cancer (AJCC) eighth edition (2017) introduced separate staging for sarcomas of the trunk and extremities, retroperitoneum, head and neck, and visceral sites. For trunk and extremity sarcomas, depth was removed from the T category and size is divided into four bands.

| Category | Definition |
| --- | --- |
| T1 | 5 cm or less |
| T2 | More than 5 cm and up to 10 cm |
| T3 | More than 10 cm and up to 15 cm |
| T4 | More than 15 cm |
| N1 | Regional lymph node metastasis |
| M1 | Distant metastasis |

| Stage | T | N | M | Grade |
| --- | --- | --- | --- | --- |
| IA | T1 | N0 | M0 | G1 or GX |
| IB | T2, T3 or T4 | N0 | M0 | G1 or GX |
| II | T1 | N0 | M0 | G2 or G3 |
| IIIA | T2 | N0 | M0 | G2 or G3 |
| IIIB | T3 or T4 | N0 | M0 | G2 or G3 |
| IV | Any T | N1 | M0 | Any G |
| IV | Any T | Any N | M1 | Any G |

For trunk and extremity sarcoma, nodal metastasis is stage IV, reflecting its poor prognosis. In retroperitoneal sarcoma, by contrast, N1 is classed as stage IIIB. Head and neck sarcomas use different T size bands (2 cm and 4 cm) and no stage groups. Note also that size bands are measured on imaging or the specimen, and a tumour that has been partly excised elsewhere should be staged on the pre-excision imaging if available.`
        },
        {
          title: `Prognostic nomograms`,
          content: `Stage groups compress many variables into a few categories. Validated nomograms, such as Sarculator for extremity and retroperitoneal sarcoma, combine age, size, grade, histological subtype and margin to estimate individual overall survival and distant metastasis risk. Several international guidelines now encourage their use to select patients for perioperative chemotherapy, because retrospective analyses of trial cohorts suggest that patients with a low predicted 10-year overall survival (thresholds of about 51–60% have been used in different analyses) are the group in whom chemotherapy is more likely to help. These thresholds come from secondary analyses, not from prospective trials designed to test them. They are tools for MDT discussion, not substitutes for it.`
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `The typical patient with an extremity or trunk sarcoma presents with a **painless, enlarging mass**. Pain occurs in a minority and suggests rapid growth, haemorrhage into the tumour, or involvement of nerve or bone. Systemic symptoms are unusual until disease is advanced, except in some round cell sarcomas of the young. Because the mass displaces rather than invades for much of its course, limb function is often preserved until late, which delays presentation.

The **red flags** below should prompt referral for imaging and specialist assessment before any operation. They derive from the British Sarcoma Group and national referral guidance and are examinable:

- Size greater than 5 cm (a lump bigger than a golf ball).
- Deep to the deep fascia, or fixed to deep structures.
- Increasing in size.
- Painful.
- Recurrence after previous excision.

A superficial lump smaller than 5 cm that has been present unchanged for years is very likely benign. Each additional red flag raises the probability of sarcoma, and a deep mass larger than 5 cm carries a substantial risk of malignancy. Remember that most soft tissue masses are benign: benign tumours outnumber sarcomas roughly a hundredfold. The aim of the red flag list is not to label every lump as malignant, but to ensure that the few sarcomas are imaged and biopsied correctly.`,
      subsections: [
        {
          title: `Examination of a soft tissue mass`,
          content: `Examine the mass as you would any lump, with particular attention to the features that change management:

1. Site, size measured in two dimensions, shape and surface.
2. Depth: whether it lies superficial or deep to the deep fascia. Tense the underlying muscle; a mass deep to fascia becomes less mobile and less prominent when the muscle contracts.
3. Consistency, temperature and overlying skin changes, including dilated veins, ulceration, satellite nodules and scars of previous procedures.
4. Relation to neurovascular structures: distal pulses, sensation and motor function, and Tinel's sign over the mass (positive in nerve sheath tumours).
5. Regional lymph nodes, particularly in rhabdomyosarcoma, synovial, clear cell, epithelioid and angiosarcoma.
6. General examination for lymphoedema, café-au-lait macules and neurofibromas (NF1), oral and cutaneous Kaposi lesions, and features of HIV infection.
7. Chest examination for signs of pleural effusion or collapse from metastases.

Document the examination carefully and photograph the limb if possible, because subsequent decisions about resection and reconstruction rely on an accurate baseline.`
        },
        {
          title: `Presentation by site`,
          content: `- **Extremity and trunk:** enlarging mass, sometimes with venous engorgement or oedema distal to a large thigh or popliteal tumour.
- **Retroperitoneum:** usually very large at diagnosis (often more than 15–20 cm), because the retroperitoneum accommodates growth silently. Patients present with abdominal distension, early satiety, a palpable mass, leg oedema, varicocele, or neurological symptoms from compression of the lumbar plexus.
- **Head and neck:** commonly rhabdomyosarcoma in children (orbit, parameningeal sites, nasopharynx) and angiosarcoma of the scalp in elderly people; presentations include proptosis, nasal obstruction, epistaxis and cranial nerve palsy.
- **Skin and subcutis:** DFSP as an indurated plaque with protuberant nodules on the trunk; Kaposi sarcoma as purple macules, plaques and nodules, often on the lower limbs, palate or genitalia, with lymphoedema.
- **Visceral:** uterine leiomyosarcoma presenting as a rapidly enlarging "fibroid"; GIST presenting with bleeding, anaemia or an abdominal mass.`
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Features that help distinguish it from sarcoma |
| --- | --- |
| Lipoma | Superficial, soft, lobulated, slow growing; homogeneous fat on imaging without thick septa or nodules |
| Haematoma | History of trauma or anticoagulation, resolves over weeks; a non-resolving "haematoma" must be imaged and biopsied |
| Abscess or pyomyositis | Fever, tenderness, raised inflammatory markers; pyomyositis is common in the tropics; a sarcoma may present as a "non-resolving abscess" |
| Myositis ossificans | Recent trauma, zonal peripheral calcification on imaging |
| Schwannoma or neurofibroma | Along a nerve, mobile side-to-side but not along the nerve axis, positive Tinel's sign |
| Ganglion or Baker's cyst | Near joints, transilluminates, cystic on ultrasound |
| Desmoid fibromatosis | Firm, infiltrative, often abdominal wall in young women after pregnancy, or extremity |
| Lymphoma or metastatic carcinoma | Systemic symptoms, other primaries, lymphadenopathy |
| Tuberculous cold abscess | Chronic, sometimes with spinal or nodal disease |
| Bone tumour with soft tissue extension | Bone involvement on plain radiograph |

In our setting, **pyomyositis** and **tuberculosis** are genuine mimics. Equally, the opposite error is common: a sarcoma that has bled or become infected is incised as an abscess, which contaminates the tissues and opens the tumour to the skin. If pus is not obtained, or the "abscess" fails to resolve, take a biopsy of the wall.`
        },
      ],
    },
    {
      title: `Imaging and Staging Investigations`,
      content: `Every suspicious mass is imaged **before** biopsy or surgery. Imaging defines the nature of the lesion, its extent and relations, the best site for biopsy, and the plan for resection. Biopsy causes oedema and haemorrhage that distort subsequent images, so imaging should precede it.`,
      subsections: [
        {
          title: `Local imaging`,
          content: `- **Ultrasound** is the appropriate first test for a lump in primary care or a peripheral hospital. It distinguishes cystic from solid lesions, estimates size and depth, and shows vascularity on Doppler. A superficial lump with typical lipoma features may need no further imaging, but any solid lesion with red flags, internal vascularity or uncertain features should proceed to cross-sectional imaging. Ultrasound also guides core biopsy.
- **Magnetic resonance imaging (MRI)** with contrast is the imaging of choice for extremity, trunk, and head and neck sarcomas. It shows the relation to fascia, compartments, neurovascular bundles, bone and joint; heterogeneous signal, necrosis, haemorrhage and peritumoural oedema; and the infiltrative "tail sign" of myxofibrosarcoma. The whole compartment should be imaged to detect skip lesions.
- **Computed tomography (CT)** with contrast is the imaging of choice for retroperitoneal and intra-abdominal sarcomas, and it is an acceptable alternative for extremity tumours when MRI is unavailable or contraindicated. CT also shows bone cortical involvement well.
- **Plain radiographs** show calcification (synovial sarcoma, myositis ossificans), bone involvement or periosteal reaction.

On imaging, features favouring sarcoma include size above 5 cm, deep location, heterogeneity, necrosis, irregular margins, and invasion of adjacent structures. In a fatty tumour, thick septa (more than 2 mm), nodular or non-fatty components and enhancement suggest atypical lipomatous tumour or liposarcoma rather than lipoma.`
        },
        {
          title: `Staging the chest and beyond`,
          content: `Because sarcoma spreads to the lungs, **CT of the chest** is the standard staging investigation for intermediate and high-grade tumours. A chest radiograph is less sensitive but may be acceptable for low-grade, small tumours or where CT is unavailable, accepting that small nodules will be missed.

Additional staging is subtype-directed:

- **Myxoid liposarcoma** spreads to unusual extrapulmonary sites, including the spine, retroperitoneum and other soft tissues; whole-spine MRI (or whole-body MRI) is recommended.
- **Alveolar soft part sarcoma, clear cell sarcoma and angiosarcoma** can spread to the brain; consider brain imaging.
- **Rhabdomyosarcoma, synovial, clear cell, epithelioid and angiosarcoma** have a higher risk of nodal spread; examine and image the regional nodes.
- **Retroperitoneal leiomyosarcoma** may metastasise to the liver; CT of the abdomen and pelvis is part of local staging.
- **FDG PET-CT** can help in rhabdomyosarcoma, in assessing response, and in excluding occult metastases before major surgery, but it is not routine for all sarcomas.

Blood tests have no diagnostic role but establish fitness: full blood count, renal and liver function, HIV status, hepatitis B and C serology before chemotherapy, and baseline cardiac function (echocardiography) if an anthracycline is planned.`
        },
      ],
    },
    {
      title: `Biopsy: Principles and Technique`,
      content: `A histological diagnosis, including subtype and grade, is required **before** definitive treatment of any suspected sarcoma. The biopsy is the first step of the operation. A poorly placed biopsy may contaminate tissue planes and compartments, convert a limb-sparing operation into an amputation, or force the excision of a wide ellipse of skin that cannot be closed primarily. Ideally the biopsy is done at, or planned with, the centre that will perform the definitive surgery.`,
      subsections: [
        {
          title: `Choosing the biopsy method`,
          content: `| Method | Role |
| --- | --- |
| Image-guided core needle biopsy | **Method of choice.** Multiple cores (typically 4 or more) with a 14 or 16 gauge needle, directed at solid, enhancing, non-necrotic areas |
| Fine needle aspiration cytology | Not adequate for primary diagnosis or grading; useful to confirm recurrence or metastasis in experienced hands |
| Open incisional biopsy | When core biopsy is non-diagnostic or impossible; provides more tissue but carries greater contamination risk |
| Excisional biopsy | Only for small (generally under 3 cm), superficial lesions where excision with a margin would not compromise later re-excision |

Core needle biopsy has high diagnostic accuracy for malignancy, and its complication and contamination rates are lower than open biopsy. It may under-grade a heterogeneous tumour; correlation with imaging is essential, and the final grade is assigned on the resection specimen.`
        },
        {
          title: `Rules for a safe biopsy`,
          content: `1. Image first, and use the imaging to choose the target and the route.
2. Place the needle track or incision **within the line of the future excision**, so that the track can be removed en bloc with the tumour.
3. On a limb, use a **longitudinal** incision, never a transverse one.
4. Pass through a single compartment, and never through a neurovascular bundle, joint or uninvolved compartment.
5. Avoid raising flaps or dissecting planes during an open biopsy.
6. Achieve meticulous haemostasis, because haematoma spreads tumour cells along tissue planes; if a drain is used, bring it out in line with the wound, close to it.
7. Mark or tattoo the biopsy site, and record it in the notes.
8. Send fresh tissue as well as formalin-fixed tissue where molecular studies are possible, and always send a full clinical and imaging summary to the pathologist.

In a viva, the examiner often asks what to do if a biopsy shows only necrosis or inflammation in a mass with suspicious imaging. The answer is that a non-diagnostic biopsy does not exclude sarcoma; repeat the biopsy targeting the enhancing solid component.`
        },
        {
          title: `The unplanned excision`,
          content: `An **unplanned excision** (the "whoops" procedure) is excision of a sarcoma without preoperative imaging, biopsy or plan for margins, typically because it was thought to be a lipoma or cyst. It is common worldwide, and very common in Nigeria. Its consequences are:

- Residual tumour in the bed in a large proportion of cases, even when the operation note says "completely excised".
- Contamination of a wider field, including drain tracks and the dissected planes, so that the definitive re-excision must be larger.
- A higher risk of local recurrence and, in some series, worse survival if not promptly corrected.

Management: obtain the pathology slides and blocks for expert review; perform MRI (or CT) of the area and staging CT of the chest; then plan **re-excision of the tumour bed** with wide margins, including the previous scar and drain sites, usually combined with radiotherapy. Do not simply observe, and do not give radiotherapy alone instead of re-excision when re-excision is feasible.`
        },
      ],
    },
    {
      title: `Surgical Principles and Limb Salvage`,
      content: `Surgery with an adequate margin is the cornerstone of curative treatment for localised soft tissue sarcoma. The aim is a **complete (R0) en bloc resection**, removing the tumour within an envelope of normal tissue without ever entering or seeing the tumour.

The historical move from amputation to limb salvage was founded on a randomised trial at the US National Cancer Institute (Rosenberg and colleagues, 1982) which showed that limb-sparing surgery combined with radiotherapy gave survival equivalent to amputation for extremity sarcoma, with a modest increase in local recurrence. Today the large majority of extremity sarcomas are treated with limb-sparing surgery, usually with radiotherapy.`,
      subsections: [
        {
          title: `Classifying surgical margins`,
          content: `The Enneking system, introduced for musculoskeletal tumours, describes the plane of dissection in relation to the tumour and its reactive zone.

| Margin | Plane of dissection | Expected result |
| --- | --- | --- |
| Intralesional | Through the tumour | Gross residual tumour; recurrence almost certain |
| Marginal | Through the pseudocapsule or reactive zone | Satellite nodules left behind; high recurrence without radiotherapy |
| Wide | Through normal tissue beyond the reactive zone, the tumour removed in a cuff of normal tissue | Low recurrence, especially with radiotherapy |
| Radical | Removal of the entire anatomical compartment | Lowest recurrence, but greater morbidity; rarely needed today |

The pathological R classification is complementary: **R0** no tumour at the inked margin, **R1** microscopic tumour at the margin, **R2** macroscopic residual tumour. Intact anatomical barriers such as fascia, periosteum, epineurium and the adventitia of major vessels resist tumour spread, so a thin margin that includes an intact fascial layer is worth more than a thicker margin of fat or muscle. There is no single agreed minimum distance; many centres aim for about 1 cm of normal soft tissue or an intact fascial barrier, accepting closer margins against critical structures when radiotherapy is given.`
        },
        {
          title: `Planning and conduct of the resection`,
          content: `1. Plan in the MDT with up-to-date imaging, histology and grade, and staging results.
2. Design the incision to include the biopsy track, previous scars and drain sites, oriented longitudinally on limbs.
3. Approach the tumour through normal tissue. Identify and protect the main neurovascular structures early; dissect them away from the tumour in the subadventitial or epineurial plane if they are abutting but not encased.
4. Remove involved muscles, fascia or periosteum en bloc. Where a major vessel is encased, resect and reconstruct it with a vein graft or synthetic graft; this is preferable to amputation.
5. Sacrifice of a major motor nerve (sciatic, femoral) is acceptable if it allows limb salvage with a functional limb; function can be supported with orthoses and tendon transfers.
6. Mark the tumour bed with clips to guide postoperative radiotherapy.
7. Orient and ink the specimen, or mark it with sutures, and do not cut into it in theatre.
8. Reconstruct the defect with local, pedicled or free flaps where necessary, particularly after preoperative radiotherapy, to bring well-vascularised tissue into the field and reduce wound complications.

Avoid haematoma, which spreads tumour and delays radiotherapy. Use drains placed in line with the incision.`
        },
        {
          title: `Indications for amputation`,
          content: `Amputation is still the right operation for a minority of patients. It is considered when:

- The tumour cannot be removed with an adequate margin without sacrificing so much of the limb (major vessels, nerves, bone and muscle together) that the remaining limb would be less useful than a prosthesis.
- There is extensive involvement of the joint, foot or hand where reconstruction is not possible.
- There is massive fungation, infection or haemorrhage, particularly in late presenting disease.
- There is local recurrence after previous limb-sparing surgery and radiotherapy with no other option for control.
- For palliation of an intractable fungating, bleeding or painful limb in a patient with metastases.

In Nigeria, late presentation makes amputation more frequent than in high-income series, but it is also more often refused, for cultural and economic reasons and because prostheses are expensive. Counsel the patient and family honestly, involve the rehabilitation team and, where possible, prosthetic services before surgery, and record the discussion.`
        },
      ],
    },
    {
      title: `Radiotherapy`,
      content: `Radiotherapy reduces the risk of local recurrence after limb-sparing surgery for intermediate and high-grade sarcoma, particularly for deep tumours larger than 5 cm and when margins are close or positive. A randomised trial from the US National Cancer Institute (Yang and colleagues, 1998) showed that adjuvant external beam radiotherapy after limb-sparing surgery significantly reduced local recurrence for high-grade extremity sarcoma, without improving overall survival. The principle is therefore **local control**, which in turn preserves the limb and spares the patient further surgery.

Radiotherapy may be omitted after wide (R0) resection of small (5 cm or less) superficial tumours and for many low-grade tumours with clear margins, because the risk of recurrence is low and further surgery remains possible if recurrence occurs. These decisions belong to the MDT.`,
      subsections: [
        {
          title: `Preoperative versus postoperative radiotherapy`,
          content: `The Canadian NCIC SR2 trial (O'Sullivan and colleagues, 2002) randomised patients with extremity sarcoma to preoperative radiotherapy (50 Gy in 25 fractions) or postoperative radiotherapy (66 Gy).

| Feature | Preoperative (typically 50 Gy in 25 fractions) | Postoperative (typically 60–66 Gy) |
| --- | --- | --- |
| Dose and field | Lower dose, smaller field | Higher dose, larger field covering the whole operative bed |
| Major wound complications | Higher (about twice as frequent in SR2) | Lower |
| Late fibrosis, oedema and joint stiffness | Less | More, with worse long-term function |
| Local control and survival | Similar | Similar |
| Other advantages | Tumour often becomes better defined and less vascular, facilitating resection | Full pathology available before deciding |

Because late toxicity is permanent while wound complications usually heal (often with flap reconstruction), many sarcoma centres now favour **preoperative radiotherapy** for extremity sarcomas, with surgery about 4–6 weeks after completing it. Postoperative radiotherapy remains appropriate after an unplanned excision or an unexpected positive margin, and for tumours where wound healing is a particular concern.`
        },
        {
          title: `Other techniques and radiosensitive subtypes`,
          content: `- **Brachytherapy**, delivered through catheters placed in the tumour bed at operation, can be used for high-grade tumours and allows treatment to start soon after surgery.
- **Intensity-modulated radiotherapy (IMRT)** shapes the dose to spare bone, joints and a strip of limb circumference, lowering the risk of fracture and lymphoedema.
- **Myxoid liposarcoma** is unusually radiosensitive, and a reduced preoperative dose has been studied in this subtype; it shrinks markedly with radiotherapy.
- **Retroperitoneal sarcoma**: routine preoperative radiotherapy is not recommended after the STRASS trial (see below).
- **Palliative radiotherapy** relieves pain, bleeding and fungation from unresectable or metastatic tumours, and is particularly useful in our setting for late presenting disease.

Radiotherapy itself can cause a second malignancy, including radiation-associated sarcoma many years later, and it can impair growth in children; this is one reason children are treated in specialised paediatric oncology protocols.`
        },
      ],
    },
    {
      title: `Systemic Therapy`,
      content: `Most adult soft tissue sarcomas are only moderately chemosensitive, and the role of chemotherapy for localised disease remains debated. The most active agents are the anthracyclines (doxorubicin and epirubicin) and the alkylating agent ifosfamide. Subtype matters greatly: synovial sarcoma and myxoid liposarcoma are relatively chemosensitive; alveolar soft part sarcoma, clear cell sarcoma and well-differentiated liposarcoma are largely resistant; rhabdomyosarcoma and Ewing sarcoma are treated on dedicated chemotherapy-based protocols in which chemotherapy is essential.`,
      subsections: [
        {
          title: `Adjuvant and neoadjuvant chemotherapy`,
          content: `The Sarcoma Meta-analysis Collaboration (1997), an individual patient data meta-analysis of doxorubicin-based adjuvant chemotherapy, showed improved local and distant recurrence-free survival, with a trend towards improved overall survival that did not reach significance. An updated meta-analysis (2008) including ifosfamide combinations suggested a small overall survival benefit. The large EORTC 62931 trial (2012), however, found no survival benefit from adjuvant doxorubicin and ifosfamide in an unselected population.

The current consensus, reflected in the ESMO–EURACAN–GENTURIS guideline, is that perioperative chemotherapy is **not standard for all patients**, but may be offered, after discussion, to patients with **high-risk** extremity or trunk sarcoma (high grade, deep, larger than 5 cm, or a high-risk nomogram score) in chemosensitive subtypes. The Italian and Spanish ISG-STS 1001 trial (Gronchi and colleagues, 2017) showed that three cycles of neoadjuvant epirubicin and ifosfamide were not improved upon by histotype-tailored regimens, supporting full-dose anthracycline and ifosfamide as the reference regimen for high-risk patients when chemotherapy is used. Neoadjuvant chemotherapy may also be used to shrink a borderline resectable tumour.`
        },
        {
          title: `Advanced and metastatic disease`,
          content: `For unresectable or metastatic disease, the aim is usually palliation and prolongation of life.

- **Doxorubicin** 75 mg/m² intravenously every 3 weeks is the standard first-line treatment. The EORTC 62012 trial (Judson and colleagues, 2014) showed that adding ifosfamide improved response rate and progression-free survival but not overall survival, at the cost of more toxicity; the combination is used when tumour shrinkage is needed, for example to relieve symptoms or permit surgery.
- Cumulative anthracycline cardiotoxicity limits lifetime dose (doxorubicin is usually capped at about 450 mg/m², lower with cardiac risk factors); monitor left ventricular function.
- **Ifosfamide** requires mesna to prevent haemorrhagic cystitis, hydration, and monitoring for encephalopathy and renal tubular toxicity.
- For **leiomyosarcoma**, first-line combinations are also used: doxorubicin with dacarbazine, and doxorubicin with trabectedin, which improved progression-free survival over doxorubicin alone in the French LMS-04 trial (2022). Single-agent doxorubicin remains an accepted standard, and guidelines differ on which to prefer.
- Later-line options include gemcitabine with docetaxel (notably for leiomyosarcoma), trabectedin, **pazopanib** for non-adipocytic sarcomas (PALETTE trial, 2012), and **eribulin**, which improved overall survival over dacarbazine in a 2016 phase 3 trial of liposarcoma and leiomyosarcoma, with the benefit concentrated in liposarcoma.
- Targeted therapy is effective where a single driver exists: **imatinib** for GIST and for advanced DFSP (PDGFB-driven), and TRK inhibitors (larotrectinib, entrectinib) for the rare NTRK fusion-positive sarcomas.
- Immune checkpoint inhibitors have activity in a few subtypes, notably alveolar soft part sarcoma (atezolizumab) and some undifferentiated pleomorphic sarcomas; outside these, responses are uncommon and access is limited.

Selected patients with limited metastatic disease, particularly isolated lung metastases after a long disease-free interval, may benefit from **metastasectomy** (see below). In practice in Nigeria, cost is often the limiting factor, and single-agent doxorubicin, careful symptom control and palliative radiotherapy are the realistic standard.`
        },
      ],
    },
    {
      title: `Retroperitoneal Sarcoma`,
      content: `Retroperitoneal sarcomas account for roughly 10–15% of soft tissue sarcomas. The commonest types are **well-differentiated and dedifferentiated liposarcoma** and **leiomyosarcoma**, followed by solitary fibrous tumour and MPNST. They present late and large, they are frequently adjacent to or involving kidney, colon, psoas, major vessels and nerves, and, unlike extremity sarcoma, many patients die of **local recurrence** rather than distant metastasis, especially with liposarcoma.

The differential diagnosis of a retroperitoneal mass includes lymphoma, germ cell tumour (testicular metastases in young men), adrenal and renal tumours, and benign lesions such as schwannoma. CT of the chest, abdomen and pelvis is the key investigation. A percutaneous image-guided core biopsy through a retroperitoneal (posterior) approach, avoiding the peritoneal cavity, is generally recommended to confirm the diagnosis and exclude lymphoma or germ cell tumour, although the MDT may decide it is unnecessary when imaging is diagnostic of liposarcoma and the plan would not change.`,
      subsections: [
        {
          title: `Surgery for retroperitoneal sarcoma`,
          content: `The best chance of cure is the **first operation** at an experienced centre. Principles include:

- **Complete macroscopic en bloc resection** of the tumour with adjacent organs that are involved or abutting, accepting a "compartmental" or extended resection approach for liposarcoma (for example en bloc removal of the ipsilateral kidney, colon and psoas sheath) because margins in fat are otherwise impossible to judge. Series from European centres support this extended approach for primary liposarcoma.
- Preserve organs that are not directly involved and are critical, such as the superior mesenteric artery, aorta, coeliac axis and duodenum where possible; resect and reconstruct the inferior vena cava or iliac vessels if they are involved.
- Assess renal function of the contralateral kidney preoperatively (isotope renogram or split function) when nephrectomy is anticipated.
- Never "debulk" or enucleate at a primary operation with curative intent; incomplete resection carries a prognosis similar to no resection.

The EORTC STRASS trial (Bonvalot and colleagues, 2020) randomised patients to preoperative radiotherapy plus surgery versus surgery alone and found **no improvement in abdominal recurrence-free survival** overall; an exploratory analysis suggested possible benefit in liposarcoma. Preoperative radiotherapy is therefore not standard for all retroperitoneal sarcomas, although some centres still offer it selectively for well-differentiated or low-grade dedifferentiated liposarcoma. The role of neoadjuvant chemotherapy for high-risk retroperitoneal leiomyosarcoma and dedifferentiated liposarcoma is being tested in the EORTC STRASS 2 trial and is not yet established. Postoperative radiotherapy is discouraged because bowel falls into the tumour bed and toxicity is high.`
        },
        {
          title: `Recurrence and follow-up of retroperitoneal disease`,
          content: `Local recurrence is common, may occur many years later, and is usually treated with repeated resection when feasible, especially for well-differentiated liposarcoma, which grows slowly. The interval to recurrence, the histology and the growth rate guide whether to re-operate. Follow-up with CT continues for at least 10 years. Dedifferentiated liposarcoma and leiomyosarcoma carry a greater risk of distant metastasis (lungs, and liver for leiomyosarcoma).`
        },
      ],
    },
    {
      title: `Important Individual Subtypes`,
      content: `Treating "sarcoma" as one disease is a mistake. The following subtypes have features that change management and are frequently examined. Gastrointestinal stromal tumour is the commonest visceral sarcoma; its principles (KIT/PDGFRA mutation, resection without lymphadenectomy, avoidance of tumour rupture, and imatinib 400 mg orally once daily for high-risk or advanced disease, with 3 years of adjuvant therapy for high-risk resected tumours based on the Scandinavian SSG XVIII trial) are discussed fully in its own library article.`,
      subsections: [
        {
          title: `Rhabdomyosarcoma`,
          content: `Rhabdomyosarcoma is the commonest soft tissue sarcoma of childhood. There are two main paediatric types:

| Feature | Embryonal | Alveolar |
| --- | --- | --- |
| Age | Younger children | Adolescents and young adults |
| Typical sites | Head and neck (orbit, parameningeal), genitourinary (bladder, prostate, vagina, paratesticular); botryoid variant in hollow organs | Extremities, trunk, perineum |
| Genetics | No fusion; loss of 11p15 | PAX3–FOXO1 or PAX7–FOXO1 fusion |
| Prognosis | Generally better | Worse, more nodal and distant spread |

Rhabdomyosarcoma is **chemosensitive and radiosensitive**, and treatment is multimodal on cooperative group protocols: chemotherapy (in North America VAC, i.e. vincristine, actinomycin D and cyclophosphamide; in Europe IVA with ifosfamide in place of cyclophosphamide), with local control by surgery, radiotherapy or both. Surgery should not be mutilating at diagnosis; for example, bladder and prostate tumours are treated first with chemotherapy. Orbital and paratesticular primaries have a favourable prognosis; parameningeal and extremity primaries and alveolar histology are less favourable. Children should be managed by a paediatric oncology team.`
        },
        {
          title: `Dermatofibrosarcoma protuberans`,
          content: `DFSP is a low-grade, locally aggressive dermal sarcoma, most often on the trunk and proximal limbs of young and middle-aged adults. It begins as a firm, indurated plaque and later develops protuberant nodules. It infiltrates widely beneath apparently normal skin with tentacle-like extensions, so recurrence after simple excision is very common. Metastasis is rare unless there is fibrosarcomatous transformation.

Histology shows a storiform spindle cell pattern infiltrating fat in a honeycomb pattern; tumour cells are **CD34 positive**. The COL1A1–PDGFB fusion explains the response to imatinib.

Treatment is **wide excision with a margin of about 2–3 cm including the deep fascia**, or Mohs micrographic surgery (or staged excision with complete margin assessment) where available, which allows smaller margins with lower recurrence. Delay reconstruction with a flap until clear margins are confirmed, because a flap moved before margins are known can bury residual tumour. Imatinib is used for unresectable, recurrent or metastatic disease. Radiotherapy has a role for positive margins when re-excision is not feasible.`
        },
        {
          title: `Kaposi sarcoma`,
          content: `Kaposi sarcoma (KS) is a vascular tumour of intermediate malignancy driven by **HHV-8**. Four epidemiological forms are recognised: classic (elderly men of Mediterranean origin), **endemic African** (including an aggressive lymphadenopathic form in children), iatrogenic (after organ transplantation) and **epidemic (HIV-associated)**. It presents with purple macules, plaques and nodules on the skin (especially lower limbs), oral mucosa (palate and gums) and genitalia, with lymphoedema, and may involve the lymph nodes, gut and lungs.

Diagnosis is by biopsy showing slit-like vascular spaces with spindle cells, confirmed by HHV-8 immunostaining; test every patient for HIV. Treatment differs from conventional sarcoma:

- **Antiretroviral therapy** is the foundation in HIV-associated KS and alone may cause regression of limited disease.
- **Systemic chemotherapy** for advanced or symptomatic disease (extensive skin disease, lymphoedema, visceral involvement): paclitaxel or pegylated liposomal doxorubicin are preferred where available; in many African settings bleomycin with vincristine, with or without doxorubicin, is used because of cost and availability.
- **Local therapy** (radiotherapy, intralesional vinblastine, excision of a small lesion) for symptomatic or cosmetically troubling lesions.

Wide surgical excision is not the treatment of KS. Kaposi sarcoma is staged with the AIDS Clinical Trials Group (ACTG) system based on tumour extent, immune status and systemic illness, not the AJCC system.`
        },
        {
          title: `Desmoid fibromatosis`,
          content: `Desmoid tumour (aggressive fibromatosis) is a clonal fibroblastic proliferation that is **locally aggressive but does not metastasise**. It occurs in the abdominal wall (often in young women during or after pregnancy), the mesentery (particularly in familial adenomatous polyposis, after colectomy) and the extremities and limb girdles. Most are sporadic with CTNNB1 mutations.

Management has changed fundamentally. Because many desmoids stabilise or regress spontaneously, the 2020 global consensus guideline recommends **active surveillance** with MRI as first-line management for most asymptomatic or minimally symptomatic tumours. Treatment is reserved for progressive or symptomatic disease or tumours threatening vital structures, using systemic therapy (for example sorafenib, nirogacestat, low-dose methotrexate with vinblastine), surgery when morbidity is acceptable (abdominal wall desmoids), or radiotherapy. Radical, mutilating surgery for desmoid is no longer appropriate. FAP-associated mesenteric desmoids are a leading cause of death in FAP after prophylactic colectomy.`
        },
        {
          title: `Other subtypes with special behaviour`,
          content: `- **Myxofibrosarcoma** occurs in elderly limbs, is highly infiltrative along fascial planes (MRI "tail sign"), and recurs locally often; plan wider margins.
- **Myxoid liposarcoma** occurs in younger adults in the thigh, is radiosensitive and chemosensitive (including to trabectedin), and spreads to extrapulmonary sites, so stage with spine MRI.
- **Synovial sarcoma** affects adolescents and young adults near large joints of the lower limb, may be calcified, may be slow growing for years, and is relatively chemosensitive.
- **Angiosarcoma** occurs on the scalp and face of elderly people, after radiotherapy to the breast, or in chronic lymphoedema; it is multifocal with ill-defined margins and a poor prognosis; taxanes are active.
- **Epithelioid sarcoma** affects the hands and forearms of young adults, mimics a non-healing ulcer or granuloma, spreads along tendon sheaths and to lymph nodes.
- **MPNST** arises in NF1 or sporadically from a major nerve; a rapidly enlarging, painful neurofibroma in NF1 should be investigated urgently.

A useful mnemonic for sarcomas that spread to **lymph nodes** is **SCARE**: synovial sarcoma, clear cell sarcoma, angiosarcoma, rhabdomyosarcoma and epithelioid sarcoma.`
        },
      ],
    },
    {
      title: `Recurrence, Metastases and Follow-up`,
      content: `After treatment of a localised extremity or trunk sarcoma, the risks are **local recurrence** and **distant metastasis**, most often to the lungs. Local recurrence is related mainly to margin status, histology (myxofibrosarcoma, DFSP and recurrent tumours recur more), and whether radiotherapy was given. Distant metastasis is related mainly to grade, size and depth. Most recurrences of high-grade sarcoma occur within the first 2–3 years, but late recurrences occur, particularly with low-grade tumours, liposarcoma and synovial sarcoma.`,
      subsections: [
        {
          title: `Follow-up schedule`,
          content: `Follow-up schedules vary, and no randomised trial defines the best one, but the ESMO guideline suggests a reasonable approach:

| Risk | First 2–3 years | Years 3–5 | After 5 years |
| --- | --- | --- | --- |
| Intermediate or high grade | Clinical review and chest imaging every 3–4 months | Every 6 months | Annually |
| Low grade | Every 4–6 months | Every 6–12 months | Annually |

Each visit includes history, examination of the operative site and regional nodes, and chest imaging (CT or plain radiograph, depending on risk and availability). MRI of the operative site is used when clinical examination is difficult (deep or irradiated tissue) or for high-risk histology. Teach the patient to examine the scar region and to return early if a lump reappears.`
        },
        {
          title: `Management of local recurrence`,
          content: `A local recurrence is restaged with MRI and chest CT, because it is often a marker of systemic disease. Isolated local recurrence is treated with further wide resection when feasible, with radiotherapy if not given before (or with caution, re-irradiation or brachytherapy if it was). Amputation may be required for recurrence in a previously irradiated limb. Isolated limb perfusion with melphalan and tumour necrosis factor, available in specialist centres, can achieve limb salvage in otherwise unresectable extremity disease.`
        },
        {
          title: `Pulmonary metastasectomy`,
          content: `Patients with **isolated, resectable lung metastases** may achieve long-term survival after complete resection. Factors favouring metastasectomy include:

- Control of the primary tumour.
- A long disease-free interval (classically more than 12 months).
- A limited number of nodules, all completely resectable with adequate residual lung function.
- No extrathoracic disease.
- Good performance status and fitness.

Results are better for slowly progressive tumours, and a period of observation or chemotherapy before surgery can help identify patients whose disease is biologically indolent. Stereotactic body radiotherapy and radiofrequency ablation are alternatives for patients unfit for surgery. When disease is widespread, treatment is palliative.`
        },
        {
          title: `Prognosis`,
          content: `For extremity sarcoma treated in specialist centres, overall 5-year survival is in the region of 60–70%, but it varies widely by stage: small low-grade tumours have an excellent prognosis, whereas large, deep, high-grade tumours carry a high risk of metastasis. Adverse prognostic factors include high grade, size above 5 cm (and particularly above 10 cm), deep location, positive margins, older age, certain histotypes (for example dedifferentiated liposarcoma, MPNST, angiosarcoma) and local recurrence. Retroperitoneal sarcoma has a worse prognosis, largely because complete resection is harder to achieve. Survival in Nigerian series is generally worse than in high-income settings, reflecting stage at presentation and access to multimodal treatment.`
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Sarcoma in children, elderly people and pregnant women needs adapted pathways. In all three groups, the principles of imaging before biopsy, histological diagnosis before treatment and MDT planning still apply.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Soft tissue sarcomas of childhood are dominated by rhabdomyosarcoma, with a group of "non-rhabdomyosarcoma soft tissue sarcomas" (NRSTS) including synovial sarcoma, infantile fibrosarcoma and MPNST. Infantile fibrosarcoma in the first two years of life has an ETV6–NTRK3 fusion, is often very large but has a good prognosis, and responds to TRK inhibitors (larotrectinib). Treatment of all childhood sarcomas should follow paediatric oncology protocols, which balance cure against late effects such as growth disturbance, infertility, cardiotoxicity and second malignancy. Children with a sarcoma, particularly with a family history of early cancer, should be considered for genetic testing for Li–Fraumeni syndrome. Adolescents and young adults often fall between paediatric and adult services; their care should be coordinated and their fertility discussed before chemotherapy.`
        },
        {
          title: `Elderly patients`,
          content: `Elderly patients more often have myxofibrosarcoma, UPS, angiosarcoma and dedifferentiated liposarcoma. Age alone should not exclude curative treatment: surgery with preoperative radiotherapy is usually well tolerated, and functional status, comorbidity and the patient's goals matter more than chronological age. Anthracycline chemotherapy carries greater cardiac and haematological toxicity, so it is used more selectively; a comprehensive geriatric assessment helps decisions. Wound complications after preoperative radiotherapy are more common, so plan flap reconstruction when needed.`
        },
        {
          title: `Pregnancy`,
          content: `Sarcoma in pregnancy is rare and requires joint management with obstetricians. Points to remember:

- Use ultrasound and MRI without gadolinium for local imaging; chest radiography with abdominal shielding or low-dose CT is acceptable for staging when needed.
- Core needle biopsy is safe and should not be delayed.
- Surgery can be performed during pregnancy, ideally in the second trimester, with fetal monitoring according to gestation.
- Radiotherapy is generally avoided during pregnancy and deferred until after delivery.
- Some chemotherapy (for example doxorubicin) has been given in the second and third trimesters, but drugs are avoided in the first trimester; the decision is individual, and expert guidance differs.
- Desmoid tumours of the abdominal wall often arise in or after pregnancy and are usually managed by surveillance.`
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `The principles of sarcoma care are not luxuries; most of them cost nothing and prevent harm. The problems in our setting are late presentation, prior unplanned excision, limited imaging and pathology, scarce radiotherapy and the cost of chemotherapy. The following adaptations maintain safety.`,
      subsections: [
        {
          title: `Before the knife: triage and imaging`,
          content: `- Teach and display the red flags in primary care, surgical outpatients and peripheral hospitals: **any lump bigger than 5 cm, deep, growing, painful or recurrent should not be excised locally**; refer it.
- Use ultrasound as the first, inexpensive test. A typical superficial lipoma can be removed locally; a deep, large or indeterminate lesion must have cross-sectional imaging.
- When MRI is unaffordable or unavailable, contrast-enhanced CT of the region provides adequate information for planning most resections, and a plain chest radiograph may substitute for chest CT, accepting reduced sensitivity.
- Never incise and drain a "non-fluctuant abscess" that has not responded to antibiotics without first imaging it; send the wall for histology if no pus is found.`
        },
        {
          title: `Pathology and the multidisciplinary team`,
          content: `- Use ultrasound-guided core biopsy with a reusable Tru-Cut type needle, placed in the line of future excision. Core biopsy is cheaper and safer than open biopsy.
- Where immunohistochemistry is limited, send blocks to a reference laboratory, within Nigeria or abroad through established collaborations or telepathology; a definitive subtype matters because it changes treatment (for example lymphoma or rhabdomyosarcoma rather than adult sarcoma).
- Hold a regular tumour board with surgery, radiology, pathology, radiotherapy and oncology, even if some members join by video. Discuss every sarcoma before definitive treatment.
- Record every case, including the unplanned excisions referred in, to build local data and audit outcomes.`
        },
        {
          title: `Treatment decisions under constraint`,
          content: `- When radiotherapy will be delayed by many weeks or is not available, the surgical margin becomes more important; plan a wider resection or, if a limb-sparing operation with a narrow margin cannot be backed by radiotherapy, discuss amputation as a curative alternative frankly with the patient.
- Avoid the temptation to "debulk" large tumours; incomplete resection rarely helps and makes later curative treatment harder.
- Single-agent doxorubicin is the most cost-effective systemic option for advanced disease; check cumulative dose and cardiac function.
- For HIV-associated Kaposi sarcoma, antiretroviral therapy is widely available and is the most important treatment; add bleomycin with vincristine or paclitaxel when indicated.
- Use palliative radiotherapy, wound care with metronidazole for malodorous fungating tumours, analgesia following the WHO ladder, and early palliative care involvement for advanced disease.
- Counsel the family honestly about prognosis, the risks of traditional treatments that delay care, and the importance of completing treatment and follow-up.`
        },
      ],
    },
  ],

  keyPoints: [
    `Soft tissue sarcomas are rare (about 1% of adult cancers) and diverse, with more than 70 subtypes; benign soft tissue tumours vastly outnumber them.`,
    `A soft tissue mass that is larger than 5 cm, deep to fascia, increasing in size, painful or recurrent should be imaged and biopsied before any excision.`,
    `MRI is the imaging of choice for extremity and trunk sarcoma, CT for retroperitoneal sarcoma, and CT of the chest for staging of intermediate and high-grade tumours.`,
    `Image-guided core needle biopsy, with the track placed in the line of future excision, is the preferred method of diagnosis; FNA is inadequate for primary diagnosis.`,
    `Histological grade (FNCLCC) is the most important predictor of metastasis; AJCC eighth edition stage for trunk and extremity tumours depends on size, grade, nodes and metastases.`,
    `The aim of surgery is an R0 en bloc resection with a wide margin; intact fascia is a valuable barrier, and the biopsy track and previous scars are excised with the tumour.`,
    `Limb-sparing surgery with radiotherapy gives survival equivalent to amputation; amputation is reserved for tumours that cannot otherwise be removed with a functional limb.`,
    `Preoperative radiotherapy (about 50 Gy) causes more wound complications but less permanent fibrosis than postoperative radiotherapy (60–66 Gy); local control is similar.`,
    `Chemotherapy is not routine for all localised adult sarcomas but is considered for high-risk chemosensitive tumours; doxorubicin is first-line for advanced disease.`,
    `Retroperitoneal sarcoma needs complete en bloc resection at the first operation in an experienced centre; preoperative radiotherapy is not standard after STRASS.`,
    `Rhabdomyosarcoma, Kaposi sarcoma, DFSP and desmoid fibromatosis each have distinctive treatment that differs from conventional adult sarcoma.`,
    `An unplanned excision requires slide review, imaging and re-excision of the tumour bed, usually with radiotherapy.`,
  ],

  examTips: [
    `When asked about a lump, state the red flags (over 5 cm, deep, growing, painful, recurrent) and say clearly that you would image before biopsy and biopsy before excision.`,
    `Be able to draw the FNCLCC score table and convert a score to grade; remember necrosis scores 0–2 while the other two parameters score 1–3.`,
    `Quote the landmark trials by name and finding: Rosenberg 1982 (limb salvage equals amputation), Yang 1998 (adjuvant radiotherapy improves local control), O'Sullivan 2002 (preoperative versus postoperative radiotherapy), STRASS 2020 (retroperitoneum).`,
    `Know the SCARE mnemonic for nodal spread and that myxoid liposarcoma needs spinal imaging.`,
    `In a viva on biopsy technique, list the rules in order: longitudinal, in line of excision, single compartment, no flaps, haemostasis, drain in line, tattoo.`,
    `For the retroperitoneal mass, always include lymphoma and germ cell tumour in the differential and explain why biopsy is usually done before resection.`,
  ],

  clinicalPearls: [
    `A "haematoma" that has not resolved after several weeks, or an "abscess" that yields no pus, is a sarcoma until a biopsy says otherwise.`,
    `The pseudocapsule is not a capsule: it contains tumour satellites, so a tumour that shells out easily is exactly the one that will recur.`,
    `Intact fascia is worth more than a centimetre of fat; plan the resection around anatomical barriers, not only around distance.`,
    `A large, deep "lipoma" in the thigh or retroperitoneum needs MDM2 testing, because atypical lipomatous tumour looks benign on H&E.`,
    `Clip the tumour bed and orient the specimen: the radiation oncologist and pathologist cannot reconstruct what was not marked in theatre.`,
    `In DFSP, wait for clear margins before moving a flap; a flap moved too early hides residual tumour under healthy skin.`,
    `In every patient with Kaposi sarcoma, test for HIV; antiretroviral therapy is the first treatment, not the knife.`,
    `A rapidly enlarging, painful neurofibroma in a patient with NF1 is an MPNST until proved otherwise.`,
  ],

  commonMistakes: [
    `Excising a deep or large lump as a "lipoma" without imaging or biopsy, creating an unplanned excision with contaminated margins.`,
    `Placing a transverse biopsy incision on a limb, or passing a biopsy through an uninvolved compartment or neurovascular bundle.`,
    `Relying on fine needle aspiration cytology to diagnose and grade a primary sarcoma.`,
    `Accepting a report of "malignant spindle cell tumour" without immunohistochemistry, missing melanoma, carcinoma or a benign mimic.`,
    `Debulking a retroperitoneal sarcoma at the first operation instead of planning a complete en bloc resection.`,
    `Omitting CT of the chest before definitive surgery for a high-grade sarcoma, so that lung metastases are found only after a major resection.`,
    `Treating desmoid fibromatosis with mutilating radical surgery instead of initial active surveillance.`,
  ],

  references: [
    `WHO Classification of Tumours Editorial Board. Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed., vol. 3. Lyon: International Agency for Research on Cancer; 2020.`,
    `Gronchi A, Miah AB, Dei Tos AP, et al. Soft tissue and visceral sarcomas: ESMO–EURACAN–GENTURIS Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(11):1348–1365.`,
    `Amin MB, Edge SB, Greene FL, et al, eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Trojani M, Contesso G, Coindre JM, et al. Soft-tissue sarcomas of adults; study of pathological prognostic variables and definition of a histopathological grading system. Int J Cancer. 1984;33(1):37–42.`,
    `Enneking WF, Spanier SS, Goodman MA. A system for the surgical staging of musculoskeletal sarcoma. Clin Orthop Relat Res. 1980;(153):106–120.`,
    `Rosenberg SA, Tepper J, Glatstein E, et al. The treatment of soft-tissue sarcomas of the extremities: prospective randomized evaluations of (1) limb-sparing surgery plus radiation therapy compared with amputation and (2) the role of adjuvant chemotherapy. Ann Surg. 1982;196(3):305–315.`,
    `Yang JC, Chang AE, Baker AR, et al. Randomized prospective study of the benefit of adjuvant radiation therapy in the treatment of soft tissue sarcomas of the extremity. J Clin Oncol. 1998;16(1):197–203.`,
    `O'Sullivan B, Davis AM, Turcotte R, et al. Preoperative versus postoperative radiotherapy in soft-tissue sarcoma of the limbs: a randomised trial. Lancet. 2002;359(9325):2235–2241.`,
    `Sarcoma Meta-analysis Collaboration. Adjuvant chemotherapy for localised resectable soft-tissue sarcoma of adults: meta-analysis of individual data. Lancet. 1997;350(9092):1647–1654.`,
    `Judson I, Verweij J, Gelderblom H, et al. Doxorubicin alone versus intensified doxorubicin plus ifosfamide for first-line treatment of advanced or metastatic soft-tissue sarcoma: a randomised controlled phase 3 trial. Lancet Oncol. 2014;15(4):415–423.`,
    `Gronchi A, Ferrari S, Quagliuolo V, et al. Histotype-tailored neoadjuvant chemotherapy versus standard chemotherapy in patients with high-risk soft-tissue sarcomas (ISG-STS 1001): an international, open-label, randomised, controlled, phase 3, multicentre trial. Lancet Oncol. 2017;18(6):812–822.`,
    `Bonvalot S, Gronchi A, Le Péchoux C, et al. Preoperative radiotherapy plus surgery versus surgery alone for patients with primary retroperitoneal sarcoma (EORTC-62092: STRASS): a multicentre, open-label, randomised, phase 3 trial. Lancet Oncol. 2020;21(10):1366–1377.`,
    `van der Graaf WT, Blay JY, Chawla SP, et al. Pazopanib for metastatic soft-tissue sarcoma (PALETTE): a randomised, double-blind, placebo-controlled phase 3 trial. Lancet. 2012;379(9829):1879–1886.`,
    `Schöffski P, Chawla S, Maki RG, et al. Eribulin versus dacarbazine in previously treated patients with advanced liposarcoma or leiomyosarcoma: a randomised, open-label, multicentre, phase 3 trial. Lancet. 2016;387(10028):1629–1637.`,
    `Joensuu H, Eriksson M, Sundby Hall K, et al. One vs three years of adjuvant imatinib for operable gastrointestinal stromal tumor: a randomized trial. JAMA. 2012;307(12):1265–1272.`,
    `Pautier P, Italiano A, Piperno-Neumann S, et al. Doxorubicin alone versus doxorubicin with trabectedin followed by trabectedin alone as first-line therapy for metastatic or unresectable leiomyosarcoma (LMS-04): a randomised, multicentre, open-label phase 3 trial. Lancet Oncol. 2022;23(8):1044–1054.`,
    `Desmoid Tumor Working Group. The management of desmoid tumours: a joint global consensus-based guideline approach for adult and paediatric patients. Eur J Cancer. 2020;127:96–107.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old trader presents with a painless swelling on the posterior thigh, noticed 8 months ago and slowly enlarging. It measures 9 by 7 cm, is firm and becomes less mobile when the hamstrings contract. Distal pulses and sensation are normal. A general surgeon at a private clinic has offered to "remove the lipoma" next week. What is the most appropriate next step?`,
      options: [
        `Proceed with marginal excision and send the specimen for histology`,
        `Perform fine needle aspiration cytology in the clinic`,
        `Arrange MRI of the thigh before any biopsy or surgery`,
        `Perform an open incisional biopsy through a transverse incision`,
        `Reassure and review in 6 months with ultrasound`,
      ],
      correctAnswer: 2,
      explanation: `The mass has red flags for sarcoma: larger than 5 cm, deep to fascia and enlarging. The correct sequence is imaging, then biopsy, then definitive treatment, so MRI of the thigh comes first, followed by image-guided core biopsy. Excising it as a lipoma would create an unplanned excision with contaminated margins. FNA cannot reliably diagnose or grade a primary sarcoma. A transverse limb incision contaminates tissue that cannot be easily excised. Observation is inappropriate for a growing deep mass.`,
    },
    {
      id: 'q2',
      question: `MRI of a 10 cm deep anterior thigh mass in a 52-year-old woman shows a heterogeneous enhancing tumour within the vastus intermedius, separate from the femoral vessels. Which biopsy approach is most appropriate?`,
      options: [
        `Ultrasound-guided core needle biopsy through the anterior thigh along the line of the planned resection`,
        `Excisional biopsy with a 1 cm margin of muscle`,
        `Core biopsy through the medial thigh to avoid the quadriceps`,
        `Open incisional biopsy with elevation of skin flaps for exposure`,
        `Fine needle aspiration under ultrasound guidance`,
      ],
      correctAnswer: 0,
      explanation: `Image-guided core needle biopsy is the method of choice, with the track placed within the line of the future excision so that it can be removed en bloc with the tumour. A medial approach would pass through the adductor compartment and near the femoral neurovascular bundle, contaminating tissues that would otherwise be spared. Excisional biopsy is suitable only for small superficial lesions. Raising flaps spreads tumour along tissue planes. FNA does not provide architecture or reliable grade.`,
    },
    {
      id: 'q3',
      question: `A resected thigh sarcoma is reported as follows: histological type certain (leiomyosarcoma), 14 mitoses per 10 high-power fields, and tumour necrosis involving about 30% of the specimen. What is the FNCLCC grade?`,
      options: [
        `Grade 1, because leiomyosarcoma is well differentiated`,
        `Grade 3, because the mitotic count exceeds 10`,
        `Grade 1, because the total score is 3`,
        `Grade 2, because the total score is 5`,
        `Grade 3, because the total score is 6`,
      ],
      correctAnswer: 3,
      explanation: `Differentiation scores 2 when the histological type is certain, a mitotic count of 10–19 per 10 high-power fields scores 2, and necrosis below 50% scores 1. The total of 5 corresponds to grade 2 (scores 4–5). Grade 3 requires a total of 6–8, which would need, for example, 20 or more mitoses or necrosis of 50% or more. The histological type alone does not determine grade, and a total score of 3 would require minimal mitoses and no necrosis.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old man has a 12 cm, deep, FNCLCC grade 3 undifferentiated pleomorphic sarcoma of the thigh. Regional nodes are not involved and CT of the chest is clear. What is his AJCC eighth edition stage?`,
      options: [
        `Stage II`,
        `Stage IIIB`,
        `Stage IIIA`,
        `Stage IB`,
        `Stage IV`,
      ],
      correctAnswer: 1,
      explanation: `In the AJCC eighth edition for trunk and extremity sarcoma, a tumour larger than 10 cm and up to 15 cm is T3. A T3 or T4, node-negative, non-metastatic, grade 2 or 3 tumour is stage IIIB. Stage IIIA is T2 (more than 5 cm and up to 10 cm) with grade 2 or 3. Stage II is T1 high grade. Stage IB is a low-grade tumour larger than 5 cm. Stage IV requires nodal or distant metastasis.`,
    },
    {
      id: 'q5',
      question: `A 38-year-old woman had a 6 cm "lipoma" shelled out of her forearm at a district hospital two weeks ago. Histology shows a grade 3 synovial sarcoma, with tumour at the margins. No imaging was done before the operation. The wound has healed. What is the most appropriate management?`,
      options: [
        `Observe with clinical examination every three months`,
        `Give postoperative radiotherapy alone to the scar`,
        `Start adjuvant doxorubicin and ifosfamide without further surgery`,
        `Perform a below-elbow amputation`,
        `Review the slides, image the forearm and chest, then plan re-excision of the tumour bed, usually with radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `This is an unplanned excision with positive margins. Residual tumour is likely, so the bed, scar and any drain sites should be re-excised with wide margins after expert slide review, MRI of the forearm and chest CT; radiotherapy is usually added. Observation risks local recurrence. Radiotherapy alone is inferior when re-excision is feasible. Chemotherapy does not replace local control. Amputation is not indicated when limb-sparing re-excision is possible.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old man is to undergo limb-sparing surgery for a deep, high-grade 9 cm sarcoma of the medial thigh. The team chooses preoperative rather than postoperative radiotherapy. Which statement best describes the trade-off according to the NCIC SR2 trial?`,
      options: [
        `Preoperative radiotherapy improves overall survival but increases fibrosis`,
        `Preoperative radiotherapy increases early wound complications but uses a lower dose and causes less late fibrosis`,
        `Postoperative radiotherapy causes more wound complications and less fibrosis`,
        `Preoperative radiotherapy reduces local recurrence by half compared with postoperative treatment`,
        `Both approaches have identical toxicity, so the choice is purely logistic`,
      ],
      correctAnswer: 1,
      explanation: `In SR2, preoperative radiotherapy (50 Gy) roughly doubled major wound complications compared with postoperative radiotherapy (66 Gy), but the lower dose and smaller field produced less late fibrosis, oedema and joint stiffness, with better long-term function. Local control and survival were similar between arms, so claims of better survival or halved recurrence are incorrect. Postoperative radiotherapy had fewer wound complications, not more. The toxicity profiles clearly differ, so the choice is not merely logistic.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man has a 10 cm myxoid liposarcoma of the thigh. CT of the chest is clear. Which additional staging investigation is most specifically indicated for this subtype?`,
      options: [
        `MRI of the brain`,
        `Bone marrow aspirate and trephine`,
        `Sentinel lymph node biopsy`,
        `MRI of the whole spine`,
        `Upper gastrointestinal endoscopy`,
      ],
      correctAnswer: 3,
      explanation: `Myxoid liposarcoma characteristically metastasises to extrapulmonary sites, including the spine, retroperitoneum and other soft tissues, and these deposits may be missed by CT and bone scan; whole-spine or whole-body MRI is recommended. Brain imaging is considered in alveolar soft part sarcoma, clear cell sarcoma and angiosarcoma. Bone marrow assessment is part of rhabdomyosarcoma staging. Sentinel node biopsy is considered for nodal-spreading subtypes such as clear cell and epithelioid sarcoma, not myxoid liposarcoma. Endoscopy has no staging role here.`,
    },
    {
      id: 'q8',
      question: `A 23-year-old woman has a firm 5 cm mass near the right knee that has been slowly enlarging for two years. Plain radiograph shows small calcifications within the soft tissue mass. Core biopsy shows a monophasic spindle cell tumour. Which finding would best confirm the most likely diagnosis?`,
      options: [
        `SS18–SSX fusion from t(X;18)`,
        `MDM2 amplification on FISH`,
        `Nuclear beta-catenin staining`,
        `CD117 and DOG1 positivity`,
        `HHV-8 latent nuclear antigen positivity`,
      ],
      correctAnswer: 0,
      explanation: `A young adult with a slowly growing, calcified mass near a large joint and a monophasic spindle cell tumour suggests synovial sarcoma, which is defined by the t(X;18) SS18–SSX fusion. MDM2 amplification characterises well-differentiated and dedifferentiated liposarcoma. Nuclear beta-catenin supports desmoid fibromatosis, which does not calcify in this way. CD117 and DOG1 identify GIST, a visceral tumour. HHV-8 positivity identifies Kaposi sarcoma, which presents with purple skin lesions rather than a deep juxta-articular mass.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old man has an 18 cm retroperitoneal mass that is predominantly fatty with a nodular enhancing component, displacing the left kidney and descending colon. Percutaneous biopsy confirms dedifferentiated liposarcoma. CT chest is clear. What is the most appropriate primary treatment?`,
      options: [
        `Enucleation of the mass to preserve the kidney and colon`,
        `Postoperative whole-abdomen radiotherapy after debulking`,
        `Primary chemotherapy with doxorubicin until progression`,
        `Debulking of the non-fatty component only`,
        `Complete en bloc resection including the adherent left kidney and colon at an experienced centre`,
      ],
      correctAnswer: 4,
      explanation: `Complete macroscopic en bloc resection at the first operation, removing adjacent involved or abutting organs, offers the best local control in retroperitoneal liposarcoma, in which local recurrence is the main cause of death. Enucleation and debulking leave tumour and give outcomes close to no resection. Postoperative abdominal radiotherapy is poorly tolerated because bowel fills the tumour bed. Chemotherapy has limited activity in liposarcoma and is not the primary treatment for resectable disease.`,
    },
    {
      id: 'q10',
      question: `A surgical registrar asks whether a 58-year-old woman with a resectable 16 cm primary retroperitoneal leiomyosarcoma should have routine preoperative radiotherapy. Which statement best reflects the evidence from the EORTC STRASS trial?`,
      options: [
        `Preoperative radiotherapy significantly improved overall survival in all histologies`,
        `Preoperative radiotherapy significantly reduced distant metastasis`,
        `Preoperative radiotherapy did not improve abdominal recurrence-free survival overall, so it is not standard`,
        `Postoperative radiotherapy was superior to preoperative radiotherapy`,
        `Preoperative radiotherapy made complete resection impossible in most patients`,
      ],
      correctAnswer: 2,
      explanation: `STRASS randomised patients with primary retroperitoneal sarcoma to preoperative radiotherapy plus surgery or surgery alone and found no improvement in abdominal recurrence-free survival overall; an exploratory analysis hinted at possible benefit in liposarcoma only, not leiomyosarcoma. It did not show an overall survival or distant metastasis benefit. The trial did not compare postoperative radiotherapy, which is discouraged in the retroperitoneum. Radiotherapy did not prevent complete resection in most patients.`,
    },
    {
      id: 'q11',
      question: `A 4-year-old boy presents with proptosis of the left eye developing over three weeks. MRI shows an orbital soft tissue mass without bone destruction. Biopsy shows small round blue cells positive for desmin and myogenin, without a FOXO1 fusion. What is the most appropriate initial treatment plan?`,
      options: [
        `Multi-agent chemotherapy on a paediatric rhabdomyosarcoma protocol with local control by radiotherapy`,
        `Orbital exenteration followed by observation`,
        `Wide excision with a 2 cm margin of orbital tissue`,
        `Radiotherapy alone without chemotherapy`,
        `Imatinib until disease progression`,
      ],
      correctAnswer: 0,
      explanation: `This is fusion-negative (embryonal) orbital rhabdomyosarcoma, which has a favourable prognosis. It is chemosensitive and radiosensitive and is treated on a paediatric protocol with multi-agent chemotherapy (for example vincristine, actinomycin D and cyclophosphamide) and radiotherapy for local control, avoiding mutilating surgery. Exenteration is not first-line and observation alone would be unsafe. Wide excision in the orbit is not feasible without serious morbidity. Radiotherapy without chemotherapy fails to treat micrometastatic disease. Imatinib has no role.`,
    },
    {
      id: 'q12',
      question: `A 35-year-old man has a slowly enlarging indurated plaque with protuberant nodules on his upper back, previously excised twice locally with recurrence each time. Biopsy shows a storiform spindle cell tumour infiltrating fat in a honeycomb pattern, strongly CD34 positive. Which treatment is most appropriate for this recurrence?`,
      options: [
        `Further local excision with a 2 mm margin and primary closure`,
        `Radiotherapy alone as first-line treatment`,
        `Doxorubicin-based chemotherapy`,
        `Excision with a 2 cm margin and immediate rotation flap before margin assessment`,
        `Wide excision with deep fascia and complete margin assessment, delaying reconstruction until margins are clear`,
      ],
      correctAnswer: 4,
      explanation: `This is dermatofibrosarcoma protuberans, which spreads with tentacle-like extensions beneath normal skin and recurs after narrow excision. Treatment is wide excision including fascia, or Mohs or staged excision with complete margin assessment, with reconstruction delayed until margins are confirmed clear. A flap moved before clear margins can bury residual tumour. Narrow excision has already failed twice. Radiotherapy is reserved for positive margins when re-excision is not feasible. DFSP is not treated with doxorubicin; imatinib is used for unresectable disease.`,
    },
    {
      id: 'q13',
      question: `A 32-year-old woman presents with multiple purple plaques on both legs, lymphoedema of the left leg and a purple nodule on the hard palate. Biopsy shows slit-like vascular spaces with spindle cells, positive for HHV-8. Her HIV test is positive and she is not on treatment. What is the most important first step in treatment?`,
      options: [
        `Wide excision of the largest leg lesions`,
        `Start antiretroviral therapy, adding systemic chemotherapy because of lymphoedema and oral disease`,
        `Radiotherapy to both legs`,
        `Doxorubicin and ifosfamide as for adult soft tissue sarcoma`,
        `Observe until the CD4 count is known`,
      ],
      correctAnswer: 1,
      explanation: `In HIV-associated Kaposi sarcoma, antiretroviral therapy is the foundation of treatment. Extensive disease with lymphoedema and oral involvement indicates advanced disease, for which systemic chemotherapy (paclitaxel, liposomal doxorubicin, or bleomycin with vincristine in many African settings) is added. Surgical excision is not the treatment of KS. Radiotherapy alone treats only local lesions. The doxorubicin and ifosfamide regimen for adult soft tissue sarcoma is inappropriate and highly toxic. Delaying treatment is not justified.`,
    },
    {
      id: 'q14',
      question: `A 29-year-old woman, eight months after delivery, has a firm 5 cm mass in the right rectus abdominis muscle. MRI and core biopsy confirm desmoid fibromatosis with nuclear beta-catenin positivity. She has mild discomfort only. What is the most appropriate initial management?`,
      options: [
        `Wide excision of the abdominal wall with mesh reconstruction`,
        `Adjuvant radiotherapy to the abdominal wall`,
        `Active surveillance with repeat MRI, treating only if it progresses or becomes symptomatic`,
        `Doxorubicin and ifosfamide chemotherapy`,
        `Colectomy because of probable familial adenomatous polyposis`,
      ],
      correctAnswer: 2,
      explanation: `Desmoid fibromatosis is locally aggressive but does not metastasise, and many tumours, especially pregnancy-associated abdominal wall desmoids, stabilise or regress. The 2020 global consensus recommends active surveillance with MRI as first-line management for asymptomatic or minimally symptomatic tumours. Surgery, radiotherapy or systemic therapy are reserved for progression or symptoms. Doxorubicin-based therapy is not first-line here. Colectomy is not indicated without evidence of FAP, and most abdominal wall desmoids are sporadic.`,
    },
    {
      id: 'q15',
      question: `A 47-year-old man had complete resection of a grade 3 thigh sarcoma two years ago. Chest CT now shows two peripheral nodules in the right lower lobe, which biopsy confirms as metastatic sarcoma. There is no other disease and his lung function is good. What is the most appropriate management?`,
      options: [
        `Best supportive care only`,
        `Whole-lung radiotherapy`,
        `Amputation of the affected limb`,
        `Discussion in the MDT with a view to complete pulmonary metastasectomy`,
        `Pazopanib as first-line therapy`,
      ],
      correctAnswer: 3,
      explanation: `This patient has a controlled primary, a disease-free interval longer than 12 months, a limited number of resectable nodules, no extrathoracic disease and good lung function, the classic criteria for pulmonary metastasectomy, which offers a chance of long-term survival. Supportive care alone abandons a potentially curable situation. Whole-lung radiotherapy is not standard for adult soft tissue sarcoma. Amputation does not treat lung disease. Pazopanib is a later-line option for advanced non-adipocytic sarcoma, not first-line for resectable oligometastases.`,
    },
    {
      id: 'q16',
      question: `A 34-year-old man with neurofibromatosis type 1 reports that a long-standing neurofibroma on the sciatic nerve in his thigh has become painful and doubled in size over three months. What is the most likely diagnosis requiring urgent investigation?`,
      options: [
        `Schwannoma`,
        `Plexiform neurofibroma growth spurt`,
        `Lipoma`,
        `Malignant peripheral nerve sheath tumour`,
        `Desmoid fibromatosis`,
      ],
      correctAnswer: 3,
      explanation: `Patients with NF1 have a lifetime risk of MPNST of roughly 8–13%, and a rapidly enlarging, painful neurofibroma is the classic presentation. Urgent MRI (with FDG PET-CT if available) and image-guided core biopsy are needed. Benign neurofibromas grow slowly and are usually painless, so attributing rapid painful growth to a benign growth spurt is unsafe. Schwannoma is not the typical NF1 lesion and is usually slow growing. Lipoma and desmoid do not arise from a known neurofibroma.`,
    },
    {
      id: 'q17',
      question: `A 26-year-old man has a 4 cm mass on the plantar aspect of the foot. Biopsy shows clear cell sarcoma. Which feature of this tumour most influences staging?`,
      options: [
        `It never metastasises, so local imaging alone is sufficient`,
        `It typically spreads to the liver, so abdominal ultrasound is enough`,
        `It has a high rate of regional lymph node spread, so the nodes must be assessed`,
        `It is graded as low grade, so chest imaging is unnecessary`,
        `It metastasises mainly to bone, so a bone scan is the key test`,
      ],
      correctAnswer: 2,
      explanation: `Clear cell sarcoma is one of the SCARE subtypes (synovial, clear cell, angiosarcoma, rhabdomyosarcoma, epithelioid) with a higher risk of lymph node metastasis, so regional nodes must be examined and imaged, and sentinel node biopsy may be considered. It behaves as a high-grade tumour and does metastasise, including to lungs, so chest CT is needed. Its main metastatic sites are nodes and lungs rather than liver or bone.`,
    },
    {
      id: 'q18',
      question: `A 64-year-old woman has metastatic, unresectable leiomyosarcoma with multiple lung metastases. She is fit, with normal cardiac function. What is the standard first-line systemic treatment?`,
      options: [
        `Imatinib 400 mg daily`,
        `Ifosfamide alone`,
        `Eribulin`,
        `Pazopanib`,
        `Doxorubicin 75 mg/m² intravenously every 3 weeks`,
      ],
      correctAnswer: 4,
      explanation: `Doxorubicin is the backbone of first-line treatment for advanced soft tissue sarcoma; in leiomyosarcoma it may be combined with dacarbazine or trabectedin, but single-agent doxorubicin remains a standard and is the only first-line regimen among the options. Imatinib is effective in GIST and DFSP, not leiomyosarcoma. Ifosfamide alone is not standard first-line therapy. Eribulin is a later-line option with benefit mainly in liposarcoma. Pazopanib is a later-line option after anthracycline failure in non-adipocytic sarcoma.`,
    },
    {
      id: 'q19',
      question: `A 40-year-old man presents to a district hospital with a 6-week history of a painful, warm swelling in the calf after minor trauma, treated as an abscess with two courses of antibiotics. Needle aspiration yields only blood-stained fluid without pus. What should the surgeon do next?`,
      options: [
        `Image the calf and arrange core biopsy of the solid component`,
        `Perform incision and drainage under general anaesthesia`,
        `Continue antibiotics for a further four weeks`,
        `Apply a compression bandage and review in two weeks`,
        `Excise the whole mass through a transverse incision`,
      ],
      correctAnswer: 0,
      explanation: `An "abscess" that fails to resolve with antibiotics and yields no pus may be a sarcoma that has bled or become necrotic. It must be imaged and biopsied before any operation. Incision and drainage would open the tumour and contaminate the tissues. Further antibiotics or compression only delay diagnosis. Excision through a transverse incision without a diagnosis creates an unplanned excision and contaminates tissue that a later resection cannot easily include.`,
    },
    {
      id: 'q20',
      question: `During limb-sparing resection of a high-grade thigh sarcoma, the tumour abuts the femoral artery but MRI shows the vessel is not encased. Which surgical approach best combines oncological safety with function?`,
      options: [
        `Amputation because the tumour touches a major artery`,
        `Dissection of the artery in the subadventitial plane, removing the adventitia with the tumour, and postoperative or preoperative radiotherapy`,
        `Intralesional debulking leaving tumour on the artery`,
        `Routine resection of the femoral artery and vein in every case`,
        `Leaving the tumour in place and giving radiotherapy alone`,
      ],
      correctAnswer: 1,
      explanation: `When a major vessel is abutted but not encased, it can be preserved by dissecting in the subadventitial plane so that the adventitia, an anatomical barrier, forms the margin; radiotherapy then controls microscopic disease. Amputation is unnecessary because limb salvage is achievable. Intralesional debulking leaves tumour and guarantees recurrence. Routine vascular resection is reserved for encasement, with graft reconstruction. Radiotherapy alone is inadequate for a resectable sarcoma.`,
    },
    {
      id: 'q21',
      question: `A 70-year-old man has a 7 cm myxofibrosarcoma of the upper arm. MRI shows a curvilinear enhancing extension along the fascia beyond the main mass. Which consideration most influences the surgical plan?`,
      options: [
        `Myxofibrosarcoma is radioresistant, so radiotherapy should be avoided`,
        `The tumour is benign, so marginal excision is sufficient`,
        `Myxofibrosarcoma rarely recurs, so narrow margins are acceptable`,
        `Lymphadenectomy should always be performed`,
        `The infiltrative fascial "tail" requires a wider margin that includes the tail`,
      ],
      correctAnswer: 4,
      explanation: `Myxofibrosarcoma, common in elderly limbs, is highly infiltrative along fascial planes, producing the MRI "tail sign", and has a high local recurrence rate after resections that ignore the tail. The resection should be planned to include the tail, usually with radiotherapy. It is malignant, not benign, and it recurs frequently, so narrow or marginal excision is inappropriate. It is not radioresistant. Nodal spread is uncommon, so routine lymphadenectomy is not indicated.`,
    },
    {
      id: 'q22',
      question: `A pathologist reports a 14 cm deep thigh mass excised as a "lipoma" as showing mature adipocytes with scattered atypical hyperchromatic stromal cells in fibrous septa. What test best establishes the diagnosis?`,
      options: [
        `FISH for MDM2 amplification`,
        `Immunohistochemistry for CD117`,
        `Testing for SS18–SSX fusion`,
        `Ziehl–Neelsen staining`,
        `Immunohistochemistry for HHV-8`,
      ],
      correctAnswer: 0,
      explanation: `A large, deep fatty tumour with atypical stromal cells in fibrous septa suggests atypical lipomatous tumour or well-differentiated liposarcoma, which is defined by MDM2 (and CDK4) amplification on FISH, distinguishing it from a benign lipoma. CD117 is used for GIST. SS18–SSX defines synovial sarcoma, which is not a fatty tumour. Ziehl–Neelsen staining identifies mycobacteria. HHV-8 staining identifies Kaposi sarcoma, a vascular tumour.`,
    },
    {
      id: 'q23',
      question: `A 31-year-old woman, 18 weeks pregnant, has a 7 cm deep mass in the calf that has grown during pregnancy. What is the most appropriate approach to investigation?`,
      options: [
        `Defer all investigation until after delivery`,
        `Contrast-enhanced CT of the calf and PET-CT`,
        `Ultrasound and MRI without gadolinium, followed by core needle biopsy`,
        `Excisional biopsy under local anaesthesia without imaging`,
        `Fine needle aspiration and repeat ultrasound after delivery`,
      ],
      correctAnswer: 2,
      explanation: `A growing deep mass larger than 5 cm must be investigated during pregnancy. Ultrasound and MRI without gadolinium avoid ionising radiation and contrast, and core needle biopsy is safe and should not be delayed. Deferring investigation risks progression. CT of the calf and PET-CT deliver unnecessary radiation. Excision without imaging creates an unplanned excision. FNA is inadequate for primary diagnosis and grading of a suspected sarcoma.`,
    },
    {
      id: 'q24',
      question: `At a teaching hospital without MRI, a 44-year-old man has a 10 cm deep, high-grade sarcoma of the forearm. The radiotherapy waiting list is at least four months. Which approach best maintains oncological principles?`,
      options: [
        `Limb-sparing marginal excision and wait for radiotherapy whenever it becomes available`,
        `Contrast-enhanced CT for planning and staging, MDT discussion, then a wide resection, discussing amputation if a functional limb cannot be preserved with an adequate margin`,
        `Debulking now, followed by chemotherapy`,
        `Defer all treatment until radiotherapy is available`,
        `Shell out the tumour and rely on postoperative chemotherapy`,
      ],
      correctAnswer: 1,
      explanation: `When MRI is unavailable, contrast-enhanced CT is an acceptable alternative for planning, with chest staging. When radiotherapy is delayed, the surgical margin carries more weight, so a wide resection is planned and, if this is impossible while preserving a functional limb, amputation should be discussed as a curative option. A marginal excision relying on delayed radiotherapy risks recurrence. Debulking and shelling out leave tumour. Deferring treatment for months allows progression.`,
    },
    {
      id: 'q25',
      question: `A 54-year-old man has had wide resection with preoperative radiotherapy for a deep, grade 3, 9 cm extremity undifferentiated pleomorphic sarcoma with clear margins. Which follow-up schedule is most appropriate for the first two to three years?`,
      options: [
        `Annual clinical review only`,
        `MRI of the whole body every month`,
        `Review only if new symptoms develop`,
        `Clinical review and chest imaging every 3–4 months`,
        `PET-CT every six weeks`,
      ],
      correctAnswer: 3,
      explanation: `High-grade sarcomas recur mostly within the first 2–3 years, often in the lungs, so guidelines suggest clinical review of the operative site and chest imaging every 3–4 months during this period, then six-monthly to five years and annually thereafter. Annual review or symptom-led review would miss asymptomatic, potentially resectable lung metastases. Monthly whole-body MRI and six-weekly PET-CT are excessive, costly and not supported by evidence.`,
    },
  ],
};

export default article;
