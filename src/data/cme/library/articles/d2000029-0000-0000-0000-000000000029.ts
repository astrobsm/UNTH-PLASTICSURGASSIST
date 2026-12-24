import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Bone Tumours: Classification, Diagnosis and Management',

  overview: `A bone tumour is any new growth arising in, or spreading to, the skeleton. The term covers a very wide spectrum: harmless developmental lesions that need nothing more than a confident radiological diagnosis, locally aggressive benign tumours that destroy joints if they are curetted carelessly, primary malignant tumours (sarcomas) that kill young people through lung metastases, haematological malignancies such as myeloma that present to the surgeon with a fracture, and, most common of all in adults, metastatic carcinoma.

Primary malignant bone tumours are rare. Most surgeons and general practitioners will see only a handful in their careers, and that rarity is exactly why they are mismanaged. The adolescent with knee pain is treated for a "sports injury" or for osteomyelitis; the swelling is incised in a peripheral clinic; a traditional bone setter wraps the limb for weeks; a well-meaning surgeon performs an excision biopsy through a transverse incision that contaminates every compartment of the thigh. Each of these errors can turn a curable limb-sparing operation into an amputation, or a curable disease into a fatal one.

For the student on Surgery 2 the essential lessons are few and practical:

- Persistent bone pain, especially **night pain or rest pain** in a child or adolescent, needs a plain radiograph in two planes.
- Most bone lesions can be placed in a short differential diagnosis from **three facts**: the age of the patient, the bone and part of the bone involved, and the radiological behaviour of the lesion (margin, periosteal reaction and matrix).
- A lesion that looks aggressive must be **staged before it is biopsied**, and the biopsy must be planned by, or with, the surgeon who will perform the definitive resection.
- In anyone over 40 years, a destructive bone lesion is **metastasis or myeloma until proved otherwise**.
- Primary bone sarcomas are treated by multidisciplinary teams; the outlook of osteosarcoma and Ewing sarcoma was transformed by combination chemotherapy, and most patients in well-resourced centres now keep their limb.

This lecture follows the order in which a clinician meets the problem. It begins with definitions, classification and epidemiology, the applied biology of bone and the patterns by which tumours behave, then sets out the clinical assessment, the interpretation of imaging, the principles of biopsy and the surgical staging systems. It then covers the important benign and tumour-like lesions, the main primary sarcomas (osteosarcoma, Ewing sarcoma and chondrosarcoma), myeloma and other round cell tumours, and metastatic bone disease with impending and established pathological fracture. It closes with the principles of surgical treatment, complications, prognosis, special groups and practice in a resource-limited hospital. Soft tissue sarcomas, osteomyelitis and spinal tuberculosis have their own articles in this library and are discussed here only as differential diagnoses.`,

  learningObjectives: [
    'Classify bone tumours using the WHO 2020 categories (benign, intermediate locally aggressive or rarely metastasising, and malignant) and by tissue of origin, and give the common examples in each group.',
    'Use the age of the patient, the site in the skeleton and the radiological pattern of a lesion to construct a focused differential diagnosis.',
    'Interpret the plain radiograph of a bone lesion, describing the zone of transition, periosteal reaction, cortical change and matrix, and distinguish aggressive from non-aggressive patterns.',
    'State the principles of local and systemic staging and of biopsy of a suspected primary bone sarcoma, and explain why a poorly planned biopsy can cost the patient a limb.',
    'Describe the clinical features, investigation and multimodal treatment of osteosarcoma, Ewing sarcoma and chondrosarcoma, and the factors that determine prognosis.',
    'Recognise and manage the common benign lesions, including osteochondroma, enchondroma, osteoid osteoma, simple and aneurysmal bone cysts, fibrous dysplasia and giant cell tumour of bone.',
    'Assess a patient with skeletal metastases or myeloma, calculate the Mirels score for an impending pathological fracture, and recognise the oncological emergencies of hypercalcaemia and spinal cord compression.',
    'Adapt the diagnosis and treatment of bone tumours to a resource-limited setting while preserving the principles of correct staging, biopsy and referral.',
  ],

  sections: [
    {
      title: 'Definitions, classification and epidemiology',
      content: `A **primary bone tumour** arises from the cells of the skeleton itself: bone-forming cells, cartilage-forming cells, fibrous and fibrohistiocytic cells, vascular cells, notochordal remnants, marrow cells or cells of uncertain origin. A **secondary (metastatic) bone tumour** is a deposit of a cancer that began elsewhere, usually a carcinoma. A **tumour-like lesion** behaves like a tumour clinically and radiologically but is not a true neoplasm, or its neoplastic nature is debated; examples are the simple bone cyst, fibrous dysplasia and the non-ossifying fibroma.

A **sarcoma** is a malignant tumour of mesenchymal (connective tissue) origin. Bone sarcomas are named by the tissue that the malignant cells make: osteosarcoma makes osteoid, chondrosarcoma makes cartilage, and so on. Ewing sarcoma is defined by its genetic translocation rather than by a matrix.

The classification used worldwide is that of the **World Health Organization (WHO), fifth edition, 2020**. It groups tumours by line of differentiation and then by biological behaviour into three tiers:

- **Benign**: does not recur after adequate local treatment and does not metastasise (for example osteochondroma, osteoid osteoma).
- **Intermediate, locally aggressive**: infiltrates and destroys locally and recurs after incomplete removal, but does not metastasise (for example osteoblastoma, atypical cartilaginous tumour, aneurysmal bone cyst, epithelioid haemangioma). Chondroblastoma and chondromyxoid fibroma are listed as benign in the 2020 edition, although chondroblastoma can recur after curettage.
- **Intermediate, rarely metastasising**: locally aggressive and occasionally metastasises, usually to the lung; the WHO describes this risk as low (generally under about 2%) and not reliably predictable from the histology. The classic example is giant cell tumour of bone.
- **Malignant**: capable of local destruction and distant metastasis with a substantial risk of death (for example osteosarcoma, Ewing sarcoma, chondrosarcoma).`,
      subsections: [
        {
          title: 'Classification by tissue of origin',
          content: `| Line of differentiation | Benign or intermediate | Malignant |
|---|---|---|
| Bone forming | Osteoma, osteoid osteoma, osteoblastoma | Osteosarcoma (conventional, telangiectatic, small cell, parosteal, periosteal, low-grade central) |
| Cartilage forming | Osteochondroma, enchondroma, periosteal chondroma, chondroblastoma, chondromyxoid fibroma | Chondrosarcoma (conventional, dedifferentiated, mesenchymal, clear cell) |
| Osteoclastic giant cell rich | Giant cell tumour of bone, aneurysmal bone cyst, non-ossifying fibroma | Malignant giant cell tumour of bone |
| Fibrogenic and fibro-osseous | Desmoplastic fibroma, fibrous dysplasia, osteofibrous dysplasia | Fibrosarcoma of bone |
| Vascular | Haemangioma, epithelioid haemangioma | Epithelioid haemangioendothelioma, angiosarcoma |
| Notochordal | Benign notochordal cell tumour | Chordoma |
| Haematopoietic | Langerhans cell histiocytosis (behaviour variable) | Plasma cell myeloma, solitary plasmacytoma, primary lymphoma of bone |
| Undifferentiated small round cell | | Ewing sarcoma and related round cell sarcomas |
| Other | Simple (unicameral) bone cyst, lipoma of bone | Adamantinoma, undifferentiated pleomorphic sarcoma |

The examiner does not expect every subtype. You should know the common members of each row and be able to say whether they are benign, locally aggressive or malignant.`,
        },
        {
          title: 'The relative frequency of lesions',
          content: `In practice the order of frequency is worth remembering because it shapes the differential diagnosis:

1. Metastatic carcinoma is by far the commonest malignant lesion in bone, outnumbering primary bone sarcomas many times over in adults.
2. Myeloma is the commonest primary malignancy of bone in adults over about 50 years of age.
3. Among the primary bone sarcomas, osteosarcoma is the commonest, followed by chondrosarcoma and Ewing sarcoma; in children and adolescents osteosarcoma and Ewing sarcoma dominate.
4. Among benign lesions, osteochondroma is the commonest true tumour, and non-ossifying fibroma (fibrous cortical defect) the commonest incidental lesion seen on radiographs of children.

A lesion in an adult over 40 that looks like a primary sarcoma is still more likely to be a metastasis or myeloma, and must be investigated as such before any biopsy.`,
        },
        {
          title: 'Epidemiology: global and Nigerian',
          content: `Primary malignant bone tumours make up well under 1% of all adult cancers, but a larger proportion of childhood cancers, because osteosarcoma and Ewing sarcoma peak in the second decade of life. Osteosarcoma has a bimodal age distribution: the main peak is in adolescence, during the growth spurt, and a smaller peak in older adults, many of whom have Paget disease of bone or previous radiotherapy. Ewing sarcoma is seen mainly between 5 and 25 years. It is much less common in people of black African descent than in white populations, a difference that has been reported repeatedly in registry data and may be partly explained by inherited variation in DNA sequences (GGAA microsatellites) to which the Ewing fusion protein binds. Chondrosarcoma is a disease of adults, rarely seen before 20 years.

Published series from Nigerian teaching hospitals, including Enugu, Ibadan, Lagos, Ile-Ife and Zaria, are mainly retrospective histopathology reviews. They consistently report that osteosarcoma is the commonest primary malignant bone tumour, that Ewing sarcoma is relatively uncommon, that osteochondroma and giant cell tumour are frequent benign lesions, and above all that patients present late, often with large fungating or pathologically fractured tumours and established lung metastases. Delay is driven by visits to traditional bone setters and patent medicine stores, by cost, by fear of amputation and by limited access to imaging and pathology. In the same hospitals, Burkitt lymphoma of the jaw is an important tumour of children, and metastatic prostate and breast cancer are the commonest causes of destructive bone lesions in adults. These local series vary in size and method, so specific percentages should be quoted from the individual paper rather than generalised.`,
        },
        {
          title: 'Age is the most useful single clue',
          content: `| Age group | Commonest lesions to consider |
|---|---|
| Under 5 years | Metastatic neuroblastoma, Langerhans cell histiocytosis, leukaemic deposits, osteomyelitis |
| 5–20 years | Osteosarcoma, Ewing sarcoma, osteochondroma, simple bone cyst, aneurysmal bone cyst, non-ossifying fibroma, osteoid osteoma, chondroblastoma, fibrous dysplasia |
| 20–40 years | Giant cell tumour of bone, enchondroma, parosteal osteosarcoma, lymphoma, early chondrosarcoma |
| Over 40 years | Metastatic carcinoma, myeloma, chondrosarcoma, lymphoma, secondary osteosarcoma (Paget disease or after radiation), chordoma |

A destructive lesion in a man over 50 years should prompt immediate thought of the five carcinomas that most often go to bone: prostate, breast (in women), lung, kidney and thyroid. Myeloma completes the list.`,
        },
        {
          title: 'Predisposing conditions',
          content: `Most bone tumours arise without an identifiable cause, but several conditions raise the risk:

- **Hereditary retinoblastoma** (germline RB1 mutation): greatly increased risk of osteosarcoma, both inside and outside the radiation field.
- **Li–Fraumeni syndrome** (germline TP53 mutation): osteosarcoma, soft tissue sarcoma, breast cancer, brain tumours and adrenocortical carcinoma at young ages.
- **Paget disease of bone**: a small proportion of patients with long-standing polyostotic disease develop osteosarcoma, which carries a poor prognosis.
- **Previous radiotherapy**: radiation-associated sarcoma typically appears many years after treatment, within the irradiated field.
- **Multiple hereditary exostoses** (EXT1 or EXT2 mutations) and **enchondromatosis** (Ollier disease, Maffucci syndrome): increased risk of secondary chondrosarcoma.
- **Fibrous dysplasia**, bone infarcts and chronic osteomyelitis: rare malignant transformation, including squamous carcinoma in a chronic sinus (Marjolin ulcer).`,
        },
      ],
    },
    {
      title: 'Applied biology and pathophysiology',
      content: `Bone tumours follow the growth of the skeleton. The fastest growing parts of the skeleton are the **metaphyses** of the long bones around the knee (distal femur and proximal tibia) and the proximal humerus, where the physis produces most of the longitudinal growth. These are also the commonest sites of osteosarcoma, which peaks during the adolescent growth spurt and tends to occur earlier in girls, whose growth spurt is earlier. The link between rapid cell division and malignant change is the simplest way to remember why osteosarcoma "lives near the knee".

Each region of a long bone has its characteristic tumours:

- **Epiphysis**: chondroblastoma in the skeletally immature, giant cell tumour (which starts in the metaphysis and extends to the subchondral bone once the physis has closed) and clear cell chondrosarcoma in adults.
- **Metaphysis**: osteosarcoma, osteochondroma, simple bone cyst, aneurysmal bone cyst, non-ossifying fibroma, chondromyxoid fibroma.
- **Diaphysis**: Ewing sarcoma, lymphoma, myeloma, fibrous dysplasia, adamantinoma and osteofibrous dysplasia (anterior tibia), osteoid osteoma (cortex).`,
      subsections: [
        {
          title: 'How tumours grow and spread',
          content: `A malignant bone tumour grows centrifugally. As it expands it compresses the surrounding normal tissue into a **pseudocapsule** of reactive tissue. Microscopic tumour nodules (**satellite lesions**) lie within this pseudocapsule, and **skip metastases** may lie elsewhere in the same bone or across the joint. This is why "shelling out" a sarcoma along its pseudocapsule always leaves tumour behind.

Tumours are partly contained by natural barriers: cortical bone, periosteum, articular cartilage, joint capsule and fascia. The physis is a relative barrier but is often crossed by osteosarcoma. A tumour confined within one such space is called **intracompartmental**; one that has broken out of the bone into the soft tissues, or that lies in a space without natural boundaries (the popliteal fossa, the groin, the axilla, the pelvis), is **extracompartmental**. A biopsy track or a haematoma from a careless operation spreads tumour cells along every tissue plane it touches.

Bone sarcomas spread almost entirely by the **blood**, mainly to the lungs and then to other bones. Lymph node metastasis is uncommon in bone sarcoma and, when it occurs, signals a poor prognosis. Carcinomas, in contrast, reach bone through the bloodstream, and the **vertebral venous plexus (Batson plexus)**, which is valveless and connects the pelvic, breast and thoracic veins with the vertebral bodies, explains the predilection of prostate and breast cancer for the spine and pelvis.`,
        },
        {
          title: 'Bone destruction and new bone formation',
          content: `Tumour cells do not dissolve bone directly. They secrete factors, chiefly parathyroid hormone-related peptide (PTHrP) and cytokines, which increase the expression of **RANK ligand (RANKL)** by osteoblasts and stromal cells. RANKL binds RANK on osteoclast precursors and drives osteoclast formation. Bone resorption releases growth factors such as TGF-beta from the matrix, which stimulate the tumour further: the so-called **vicious cycle** of bone metastasis. This biology explains why bisphosphonates (which poison osteoclasts) and denosumab (an antibody against RANKL) reduce skeletal complications, and why denosumab also shrinks giant cell tumour of bone, whose giant cells are driven by RANKL from the neoplastic stromal cells.

Some tumours provoke new bone. Prostate cancer and some breast cancers cause **osteoblastic (sclerotic) metastases**; most others, including kidney, thyroid, lung and myeloma, are predominantly **osteolytic**. Myeloma suppresses osteoblasts so completely that the isotope bone scan is often normal, which is why skeletal survey or whole-body imaging is used instead.`,
        },
      ],
    },
    {
      title: 'Clinical assessment of a suspected bone tumour',
      content: `Bone tumours present in four main ways: **pain**, a **swelling or mass**, a **pathological fracture**, or an **incidental finding** on a radiograph taken for another reason.

Pain from a malignant tumour is usually deep, aching, progressive and present at rest and at night. It is often first noticed after minor trauma, which is why so many sarcomas are initially attributed to injury. Night pain relieved dramatically by aspirin or other NSAIDs is classical of osteoid osteoma. Benign latent lesions such as osteochondroma and non-ossifying fibroma are usually painless unless they fracture or press on a nerve, tendon or bursa.`,
      subsections: [
        {
          title: 'History',
          content: `The history should establish:

- Age, sex and the duration and character of symptoms: pain at rest, at night, and its response to analgesia.
- The rate of growth of any lump: weeks suggests a high-grade sarcoma or infection; years suggests a benign lesion.
- Constitutional symptoms: fever, sweats and weight loss (Ewing sarcoma, lymphoma, infection, myeloma, metastatic disease).
- Symptoms of a possible primary carcinoma: breast lump, haematuria and loin pain (kidney), lower urinary tract symptoms (prostate), cough and haemoptysis (lung), neck swelling (thyroid).
- Symptoms of complications: neurological symptoms in the limbs, bladder or bowel dysfunction (spinal cord compression), thirst, polyuria, constipation and confusion (hypercalcaemia).
- Past history of cancer, radiotherapy, Paget disease or a known syndrome, and a family history of cancer or of multiple exostoses.
- Previous treatment, including traditional bone setting, scarification, incision of the swelling or a prior operation elsewhere.`,
        },
        {
          title: 'Examination',
          content: `Examine the whole patient, then the lesion, then the regional lymph nodes and the rest of the skeleton:

- **General**: pallor, wasting, jaundice, fever, breast and thyroid examination, chest signs and, in men, a digital rectal examination of the prostate.
- **The mass**: site, size, shape, surface, consistency, tenderness, warmth, dilated veins over the skin, attachment to bone (immobile) or soft tissue, pulsation or bruit (vascular metastases from kidney or thyroid, telangiectatic osteosarcoma) and the state of the overlying skin (stretched, shiny, ulcerated, scarred from previous incisions or scarification).
- **Joint above and below**: an effusion or limited movement suggests intra-articular extension.
- **Distal neurovascular status**: involvement of the major neurovascular bundle may make limb salvage impossible.
- **Regional lymph nodes**: uncommonly involved in sarcoma, commonly enlarged in infection and lymphoma.
- **Spine and other bones**: tenderness, kyphosis and a full neurological examination.

A warm, tender, rapidly growing swelling with dilated veins near the knee of an adolescent is osteosarcoma until proved otherwise. A febrile child with a tender diaphyseal swelling, a raised ESR and white cell count may have Ewing sarcoma just as easily as osteomyelitis; the two are the classic mimics of each other.`,
        },
        {
          title: 'Red flags that need urgent referral',
          content: `- Bone pain at rest or at night that persists beyond two weeks, particularly in a child or adolescent.
- A palpable bony mass, or a soft tissue mass deep to fascia or larger than 5 cm.
- A pathological fracture through an abnormal-looking bone, especially after minimal trauma.
- An aggressive lesion on radiograph: a wide zone of transition, cortical destruction, interrupted periosteal reaction or a soft tissue mass.
- An adult with known cancer and new bone pain, or any new neurological deficit with back pain.

In each case the patient should be imaged and referred **before any biopsy or operation** is performed.`,
        },
      ],
    },
    {
      title: 'Imaging and its interpretation',
      content: `The **plain radiograph** in two orthogonal planes, including the whole bone and the joints above and below, remains the most important investigation. It gives the diagnosis in most benign lesions and a strong probability in most malignant ones. MRI, CT and nuclear medicine add information on extent and spread, but they rarely change the differential diagnosis made from a good radiograph read systematically.

Read the radiograph in a fixed sequence:

1. Which bone, and where in it: epiphysis, metaphysis or diaphysis; central (medullary), eccentric, cortical or on the surface.
2. Size and number of lesions: solitary or multiple.
3. Effect of the lesion on the bone: the pattern of destruction and the zone of transition.
4. Response of the bone to the lesion: endosteal scalloping, cortical expansion, cortical breach and periosteal reaction.
5. Matrix: the material within the lesion, whether osteoid, chondroid or ground glass.
6. Soft tissue extension and any pathological fracture.`,
      subsections: [
        {
          title: 'Zone of transition and pattern of destruction',
          content: `The **zone of transition** is the border between the lesion and normal bone. It is the best single indicator of how fast a lesion grows.

| Pattern (Lodwick) | Appearance | Meaning |
|---|---|---|
| Geographic, sclerotic margin (IA) | Well-defined hole with a white rim | Slow growing, usually benign (non-ossifying fibroma, simple bone cyst) |
| Geographic, sharp margin without sclerosis (IB) | Well-defined, no rim | Slow to intermediate (giant cell tumour, enchondroma) |
| Geographic, ill-defined margin (IC) | Edge partly blurred | More active; consider aggressive benign or low-grade malignant |
| Moth-eaten (II) | Multiple small holes coalescing | Aggressive: malignancy (Ewing sarcoma, lymphoma, myeloma, metastasis) or infection |
| Permeative (III) | Innumerable tiny holes, no edge visible | Highly aggressive: round cell tumours, high-grade sarcoma, osteomyelitis |

A narrow zone of transition with a sclerotic rim tells you that the bone has had time to wall the lesion off. A wide, permeative zone tells you it has not.`,
        },
        {
          title: 'Periosteal reaction and cortex',
          content: `When a tumour or infection lifts the periosteum, the periosteum lays down new bone. The pattern of that new bone reflects the speed of the process.

| Periosteal reaction | Appearance | Typical causes |
|---|---|---|
| Solid, thick, uninterrupted | Smooth layer fused to cortex | Slow process: osteoid osteoma, healing fracture, benign lesion |
| Lamellated ("onion skin") | Several concentric layers | Intermittent rapid growth: Ewing sarcoma, osteomyelitis |
| Spiculated, perpendicular ("hair on end") | Fine spicules at right angles to cortex | Aggressive: Ewing sarcoma, some osteosarcomas |
| Sunburst | Spicules radiating from one point | Osteosarcoma |
| Codman triangle | Elevated periosteum forming a cuff at the edge of the tumour, open in the middle | Aggressive lesion breaking through periosteum: osteosarcoma, Ewing sarcoma, also infection |

Look also at the cortex. Endosteal scalloping and expansion with an intact thin shell suggest a slower lesion (enchondroma, aneurysmal bone cyst, giant cell tumour). Frank cortical destruction with a soft tissue mass suggests malignancy. Codman triangle is not specific for sarcoma, but it always demands further investigation.`,
        },
        {
          title: 'Matrix and characteristic appearances',
          content: `- **Osteoid matrix**: cloudy, fluffy, ill-defined density, typical of osteosarcoma.
- **Chondroid matrix**: rings and arcs, popcorn or stippled calcification, typical of enchondroma and chondrosarcoma.
- **Ground glass**: uniform hazy density, typical of fibrous dysplasia.
- **Fallen fragment sign**: a fragment of cortex lying in the dependent part of a fluid-filled cavity after fracture, diagnostic of a simple bone cyst.
- **Soap bubble, eccentric, expansile lytic lesion reaching subchondral bone** in a young adult: giant cell tumour.
- **Nidus under about 1.5–2 cm with dense surrounding sclerosis** in a cortex: osteoid osteoma.
- **Cortex and medulla of the lesion continuous with the host bone**, pointing away from the joint: osteochondroma.
- **Sclerotic metastases**: prostate and some breast cancers. **Expansile, blown-out lytic metastases**: kidney and thyroid.`,
        },
        {
          title: 'Cross-sectional and nuclear imaging',
          content: `| Investigation | Main uses | Points of interpretation |
|---|---|---|
| MRI of the whole involved bone | Local staging: intramedullary extent, skip lesions, soft tissue mass, joint and neurovascular involvement; planning the biopsy track and resection | Do it **before biopsy**; post-biopsy haemorrhage and oedema exaggerate the tumour extent |
| CT of the lesion | Cortical detail, matrix, nidus of osteoid osteoma, pelvic and spinal lesions, guiding needle biopsy | Better than MRI for fine bone detail |
| CT of the chest | Systemic staging of every suspected sarcoma | Lung is the commonest site of metastasis; a normal chest radiograph does not exclude nodules |
| Technetium-99m bone scan | Detects other skeletal lesions and skip metastases; screen for metastatic carcinoma | May be falsely normal in myeloma and very lytic metastases |
| PET-CT (FDG) | Systemic staging of Ewing sarcoma and high-grade sarcoma, response assessment, lymphoma | Where available; does not replace CT chest |
| Whole-body MRI or low-dose whole-body CT | Myeloma staging, marrow disease | Has replaced the radiographic skeletal survey where available |
| Ultrasound | Soft tissue masses, guiding biopsy of an extraosseous component | Cannot assess bone marrow |

Where MRI is not available, a good quality CT with contrast and a chest CT give most of the information needed to plan a biopsy, and the patient should still be referred before any incision is made.`,
        },
        {
          title: 'Laboratory investigations',
          content: `Blood tests do not diagnose a primary bone tumour, but they help with differential diagnosis, prognosis and fitness for treatment:

- Full blood count and ESR or CRP: raised in infection, Ewing sarcoma and metastatic disease; anaemia in myeloma and metastatic marrow disease.
- Serum alkaline phosphatase: raised in osteosarcoma (a high level carries a worse prognosis), Paget disease, osteoblastic metastases and healing fractures; normal in pure myeloma.
- Lactate dehydrogenase: raised levels are associated with a worse prognosis in osteosarcoma and Ewing sarcoma.
- Calcium, albumin, urea and creatinine: hypercalcaemia and renal impairment in myeloma and metastatic disease.
- Serum protein electrophoresis with immunofixation, serum free light chains and urine Bence Jones protein: for myeloma.
- Prostate-specific antigen in men, and tumour markers guided by the clinical picture.
- Blood cultures when infection is possible.`,
        },
      ],
    },
    {
      title: 'Biopsy: the most important operation',
      content: `A biopsy confirms the diagnosis and the grade of the tumour. It is the first operation in the treatment of a sarcoma, and it can be the most damaging. Mankin and colleagues showed in a classic 1982 study, repeated in 1996, that biopsies performed at referring hospitals were far more often associated with diagnostic errors, wound complications and changes in the treatment plan, including avoidable amputations, than biopsies performed at the treating centre.

The rules are simple and absolute:

1. Complete local and systemic staging **before** the biopsy, because the biopsy changes the MRI appearance and because a metastasis may provide an easier target.
2. The biopsy is planned with, and ideally performed by, the surgeon or radiologist of the team who will perform the definitive resection.
3. The track must lie in the line of the future incision so that it can be excised en bloc with the tumour.
4. The track passes through a single muscle compartment and avoids the main neurovascular bundle, joints and intermuscular planes.
5. Send tissue fresh for microbiology as well as histology: infection and tumour mimic each other, and "culture every biopsy, biopsy every culture" is a sound rule.`,
      subsections: [
        {
          title: 'Needle versus open biopsy',
          content: `**Image-guided core needle biopsy** (with CT, ultrasound or fluoroscopy) is now the standard in most centres. It gives an accurate diagnosis in the large majority of cases, contaminates far less tissue and can be repeated. Several cores should be taken from the viable, soft tissue part of the tumour or its periphery, avoiding necrotic centres and reactive sclerotic bone.

**Open (incisional) biopsy** is used when core biopsy is non-diagnostic or unavailable. The principles are:

- A short **longitudinal** incision in the line of the definitive resection; never transverse in a limb.
- Go through muscle, not between muscles, to avoid opening intermuscular planes.
- If there is a soft tissue component, biopsy that and do not open the bone at all; if a cortical window is unavoidable, make it small and round or oval, never rectangular, so that the bone is weakened as little as possible.
- Meticulous haemostasis; a tourniquet may be used after elevation of the limb, but never after exsanguination with an Esmarch bandage, which squeezes tumour cells into the veins; release it and control bleeding before closure, and plug any cortical window with bone wax or cement.
- A drain, if used, should exit in line with and close to the end of the incision.
- Send a frozen section to confirm that representative tissue has been obtained.

**Excision biopsy** is acceptable only for small lesions that are clearly benign on imaging, such as a typical osteochondroma, or where excision can be done with a wide margin without functional cost. Fine needle aspiration cytology is useful in confirming metastatic carcinoma or recurrence, but is generally not enough for primary diagnosis and grading of a sarcoma.`,
        },
        {
          title: 'Common biopsy errors',
          content: `| Error | Consequence |
|---|---|
| Transverse incision in a limb | The track cannot be excised without a huge resection; may force amputation |
| Biopsy before MRI | Haematoma and oedema obscure the true extent of the tumour |
| Dissection between muscles or near the neurovascular bundle | Contamination of several compartments or the vessels |
| Large cortical window in a weight-bearing bone | Pathological fracture and spread of tumour into the haematoma |
| Poor haemostasis | Tumour-laden haematoma tracks along tissue planes |
| Tissue only from the reactive rim or necrotic centre | Non-diagnostic or wrong diagnosis |
| No tissue sent for culture | Missed osteomyelitis or tuberculosis |
| Biopsy performed in a centre that will not do the resection | Higher rates of error and of avoidable amputation |`,
        },
        {
          title: 'Pathology and molecular diagnosis',
          content: `The pathologist uses the morphology, immunohistochemistry and, increasingly, molecular tests. Important examples are:

- **Ewing sarcoma**: small round blue cells, CD99 membrane positivity, and a fusion of EWSR1 with an ETS family gene, most often FLI1, from the translocation t(11;22)(q24;q12); demonstrated by FISH or RT-PCR.
- **Osteosarcoma**: malignant cells producing osteoid directly; the diagnosis is morphological; it is genetically complex without a single defining translocation.
- **Chondrosarcoma**: mutations of IDH1 or IDH2 are frequent in conventional central chondrosarcoma and enchondromas.
- **Giant cell tumour of bone**: H3F3A (H3.3 G34W) mutation in the stromal cells, detectable by immunohistochemistry.
- **Myeloma**: monoclonal plasma cells, CD138 positive, light chain restricted.

Bone tumour pathology is difficult, and the radiology and clinical picture must always be reviewed together with the slides at a multidisciplinary meeting. A pathology report that does not fit the radiology should be challenged, not accepted.`,
        },
      ],
    },
    {
      title: 'Surgical staging systems',
      content: `Staging describes the extent of a tumour, predicts prognosis and dictates treatment. Two systems are used for bone sarcomas: the **Enneking (Musculoskeletal Tumor Society, MSTS)** surgical staging system, which remains the language of orthopaedic oncology and of examinations, and the **AJCC TNM** system, which is used for registries and oncology.

The Enneking system, published in 1980, rests on three variables: the histological **grade** (G), the **site** in relation to anatomical compartments (T), and the presence of **metastasis** (M).`,
      subsections: [
        {
          title: 'Enneking staging of malignant tumours',
          content: `| Stage | Grade | Site | Metastasis |
|---|---|---|---|
| IA | Low (G1) | Intracompartmental (T1) | None (M0) |
| IB | Low (G1) | Extracompartmental (T2) | None (M0) |
| IIA | High (G2) | Intracompartmental (T1) | None (M0) |
| IIB | High (G2) | Extracompartmental (T2) | None (M0) |
| III | Any | Any | Regional or distant (M1) |

Most conventional osteosarcomas present as stage IIB because they have already broken through the cortex into the soft tissues. Low-grade lesions such as parosteal osteosarcoma and grade 1 chondrosarcoma are stage I and are treated by surgery alone.`,
        },
        {
          title: 'Enneking staging of benign tumours',
          content: `Benign lesions are given Arabic numerals:

| Stage | Behaviour | Example | Usual treatment |
|---|---|---|---|
| 1, latent | Inactive, well-defined sclerotic margin, often heals spontaneously | Non-ossifying fibroma, latent enchondroma | Observation |
| 2, active | Growing, well-defined margin without full sclerosis, may expand the cortex | Simple bone cyst, aneurysmal bone cyst, most osteoid osteomas | Curettage or intralesional treatment |
| 3, aggressive | Destroys cortex, may form a soft tissue mass, high recurrence | Giant cell tumour, aggressive aneurysmal bone cyst, osteoblastoma | Extended curettage with adjuvant, or resection |

The AJCC TNM classification (eighth edition) for appendicular bone tumours stages T1 as 8 cm or less in greatest dimension, T2 as more than 8 cm, and T3 as discontinuous tumours in the same bone, with separate schemes for the spine and pelvis. M1a denotes lung metastasis and M1b other distant sites, and the distinction matters because isolated lung metastases have a better prognosis.`,
        },
        {
          title: 'Surgical margins',
          content: `Enneking also defined the four types of surgical margin, which link the operation to the stage:

| Margin | Plane of dissection | Residual disease | Use |
|---|---|---|---|
| Intralesional | Through the tumour (curettage, debulking) | Macroscopic tumour left | Benign latent and active lesions; palliation |
| Marginal | Through the reactive zone (pseudocapsule) | Satellite lesions may remain | Some benign aggressive and low-grade lesions |
| Wide | Through normal tissue, with a cuff of normal tissue around the tumour and the biopsy track | Skip lesions may remain | Standard for high-grade sarcoma with chemotherapy |
| Radical | Removal of the entire compartment(s) containing the tumour | None in the compartment | Rarely needed now; historically by amputation |

An amputation is not automatically radical: a transfemoral amputation for a distal femoral tumour leaves the proximal part of the involved compartment (the femur) behind, so at best it gives a wide margin, and an amputation level that passes through the reactive zone or the tumour gives only a marginal or intralesional one. The margin depends on the plane through which the tumour is removed, not on whether the limb is kept.`,
        },
      ],
    },
    {
      title: 'Benign bone tumours and tumour-like lesions',
      content: `Benign lesions far outnumber malignant ones. Most are diagnosed confidently from a radiograph and the clinical picture, and many need no treatment beyond reassurance and, occasionally, review. The surgeon's tasks are to recognise the "do not touch" lesions, to treat painful or fracture-prone lesions appropriately, and to avoid under-treating locally aggressive tumours such as giant cell tumour.

| Lesion | Age | Typical site | Key radiological feature | Treatment |
|---|---|---|---|---|
| Osteochondroma | 10–30 years | Metaphysis near knee, proximal humerus | Stalk or sessile outgrowth continuous with host cortex and medulla, pointing away from joint | Observe; excise if symptomatic |
| Enchondroma | 20–50 years | Phalanges of hand, long bones | Central lytic lesion with rings and arcs calcification | Observe; curettage and graft if fracture or symptoms |
| Osteoid osteoma | 5–25 years | Cortex of femur and tibia, posterior spine | Small lucent nidus under 1.5 cm with dense sclerosis | NSAIDs; radiofrequency ablation |
| Simple bone cyst | 5–15 years | Proximal humerus and femur | Central lytic metaphyseal lesion, fallen fragment sign | Observe; injection or curettage if fracture risk |
| Aneurysmal bone cyst | 10–20 years | Metaphysis, posterior vertebral elements | Eccentric expansile lesion; fluid–fluid levels on MRI | Curettage with adjuvant and graft |
| Non-ossifying fibroma | 5–20 years | Distal femur, tibia | Eccentric cortical lytic lesion with scalloped sclerotic margin | Leave alone |
| Fibrous dysplasia | 5–30 years | Femoral neck, ribs, skull | Ground glass, shepherd crook deformity | Observe; fix fractures and deformity |
| Giant cell tumour | 20–40 years | Distal femur, proximal tibia, distal radius, sacrum | Eccentric lytic epiphyseal lesion reaching subchondral bone, no sclerotic rim | Extended curettage with adjuvant; denosumab in selected cases |
| Chondroblastoma | 10–20 years | Epiphysis of femur, tibia, humerus | Small round epiphyseal lytic lesion with fine sclerotic rim | Curettage and graft |`,
      subsections: [
        {
          title: 'Osteochondroma',
          content: `Osteochondroma is the commonest benign bone tumour. It is a cartilage-capped bony outgrowth from the surface of the metaphysis that grows by enchondral ossification during skeletal growth and stops when the physis closes. It is thought to arise from a fragment of physeal cartilage that has escaped to the side of the bone. The radiological hallmark is **continuity of the cortex and medullary cavity of the lesion with those of the host bone**. Pedunculated lesions point away from the nearest joint.

Most are painless lumps. Symptoms arise from fracture of the stalk, pressure on tendons, nerves (for example the common peroneal nerve at the fibular neck) or vessels (popliteal pseudoaneurysm), an overlying bursa, or deformity of the forearm or ankle in the hereditary form.

**Multiple hereditary exostoses** is autosomal dominant (EXT1 or EXT2). It causes short stature, limb deformity and a lifetime risk of secondary chondrosarcoma that is clearly higher than with a solitary lesion.

Warning signs of malignant change are pain or growth **after skeletal maturity**, an irregular or destroyed bony surface, and a **cartilage cap thicker than about 2 cm** in an adult on MRI. Symptomatic lesions are excised at the base, with the cartilage cap and perichondrium intact, ideally after skeletal maturity to reduce recurrence.`,
        },
        {
          title: 'Enchondroma and chondral lesions',
          content: `Enchondroma is a benign hyaline cartilage tumour within the medulla. It is the commonest tumour of the bones of the hand, where it often presents as a pathological fracture of a phalanx after trivial injury. In the long bones it is usually an incidental finding with rings and arcs calcification.

The main clinical problem is distinguishing an enchondroma of a long bone from a **low-grade chondrosarcoma**. Features that favour chondrosarcoma are pain not explained by fracture or a nearby joint, a lesion larger than about 5 cm, deep endosteal scalloping of more than two-thirds of the cortical thickness, cortical thickening, cortical breach, soft tissue mass and location in the axial skeleton or proximal long bones. Biopsy is often unhelpful because the histology of low-grade lesions overlaps, so these decisions are made on the combination of clinical, radiological and pathological findings.

**Ollier disease** (multiple enchondromas, usually unilateral) and **Maffucci syndrome** (enchondromas with soft tissue haemangiomas) carry a substantial risk of chondrosarcoma, and Maffucci syndrome also of other malignancies, so these patients need lifelong surveillance.`,
        },
        {
          title: 'Osteoid osteoma and osteoblastoma',
          content: `Osteoid osteoma is a small (under 1.5–2 cm), painful bone-forming lesion of children and young adults, commonest in the cortex of the femur and tibia and in the posterior elements of the spine. The classical history is of **night pain relieved by aspirin or NSAIDs**, because the nidus produces prostaglandins. In the spine it causes **painful scoliosis** in a teenager, with the lesion on the concave side; any painful scoliosis in an adolescent deserves investigation.

The radiograph shows dense cortical sclerosis surrounding a small lucent nidus, which may itself contain a central dot of mineral. **Thin-slice CT** is the best investigation to locate the nidus; MRI may show marrow oedema that is misread as an aggressive lesion. The bone scan shows intense focal uptake (the "double density" sign).

Treatment options are prolonged NSAIDs (some lesions burn out over years), **CT-guided radiofrequency ablation**, which is now the treatment of choice in most sites, or surgical excision of the nidus. Osteoblastoma is histologically similar but larger than 2 cm, less responsive to NSAIDs, more often in the spine, and can behave aggressively; it is treated by curettage or excision.`,
        },
        {
          title: 'Bone cysts and fibrous lesions',
          content: `The **simple (unicameral) bone cyst** is a fluid-filled cavity in the metaphysis of a long bone, most often the proximal humerus, in a child. It presents with a pathological fracture after minor trauma. The radiograph shows a central, well-defined, slightly expansile lytic lesion; a fragment of cortex lying in the dependent part of the cyst (fallen fragment sign) confirms that it is fluid-filled. The fracture is usually treated conservatively and may stimulate healing of the cyst. Persistent cysts at risk of fracture, especially in the femoral neck, are treated by aspiration and injection of steroid or bone marrow, curettage and grafting, or flexible intramedullary nailing.

The **aneurysmal bone cyst** is an expansile, blood-filled multilocular lesion, eccentric in the metaphysis or in the posterior elements of the spine, characteristically showing **fluid–fluid levels on MRI**. Most are primary neoplasms (USP6 rearrangement); some arise secondarily within another lesion, including giant cell tumour, chondroblastoma and, crucially, **telangiectatic osteosarcoma**, which also shows fluid levels. Biopsy of solid areas is therefore important. Treatment is curettage with a high-speed burr and an adjuvant, followed by grafting; sclerotherapy and embolisation are used in difficult sites.

The **non-ossifying fibroma** (fibrous cortical defect when small) is an eccentric, well-defined lytic lesion with a scalloped sclerotic margin in the metaphyseal cortex of a child. It is so typical that it should be recognised and left alone. Large lesions occupying more than half the width of the bone may fracture and occasionally need grafting.

**Fibrous dysplasia** is a developmental replacement of bone by fibro-osseous tissue (GNAS mutation). It may be monostotic or polyostotic; with café-au-lait spots and precocious puberty it forms McCune–Albright syndrome. The radiograph shows a ground glass lesion; in the proximal femur repeated microfractures produce the **shepherd crook deformity**. Fractures and deformity are treated with internal fixation, preferably with intramedullary devices, because cancellous autograft is resorbed and replaced by dysplastic bone (cortical allograft lasts longer). Painful polyostotic disease may respond to bisphosphonates under specialist care.`,
        },
        {
          title: 'Giant cell tumour of bone',
          content: `Giant cell tumour (GCT) is a locally aggressive, rarely metastasising tumour of young adults, typically **20–40 years**, after closure of the physis. It is relatively common in African and Asian series. The commonest sites are the **distal femur, proximal tibia and distal radius**, followed by the sacrum and proximal humerus. The neoplastic cells are mononuclear stromal cells carrying the H3F3A mutation, which secrete RANKL and recruit the numerous osteoclast-like giant cells that destroy the bone.

Patients present with pain, swelling, an effusion of the adjacent joint or a pathological fracture. The radiograph shows an **eccentric, lytic, expansile lesion of the epiphysis and metaphysis extending up to the subchondral bone**, with a narrow but non-sclerotic zone of transition and no matrix. The Campanacci grading describes the radiological aggressiveness:

| Campanacci grade | Description |
|---|---|
| I, latent | Well-defined margin with a thin sclerotic rim, cortex intact or barely thinned |
| II, active | Well-defined margin without sclerosis, cortex thinned and expanded but not breached |
| III, aggressive | Indistinct margin, cortical breach and soft tissue mass |

Treatment is **extended intralesional curettage**: a large cortical window, removal of all tumour with curettes, then a high-speed burr, followed by a local adjuvant (phenol, hydrogen peroxide, argon beam or liquid nitrogen) and filling of the cavity with **polymethylmethacrylate bone cement**, which supports the subchondral bone and makes recurrence easier to see on radiographs. Recurrence after simple curettage alone is high; with extended curettage and adjuvant it is much lower. Grade III lesions, lesions with fracture that has destroyed the joint, and recurrent lesions may need en bloc resection and reconstruction. **Denosumab** can shrink unresectable tumours, such as those of the sacrum and spine, or downstage a tumour before surgery, but tumours tend to regrow when it is stopped and its use before curettage has been associated with higher local recurrence in some series. Lung metastases occur in a small minority (a few per cent in most series, more after local recurrence); they usually behave indolently. Chest CT is part of follow-up.`,
        },
        {
          title: 'Other lesions to know',
          content: `- **Chondroblastoma**: a rare cartilage tumour of the epiphysis in adolescents, causing joint pain and effusion; treated by careful curettage, avoiding the physis and articular cartilage.
- **Langerhans cell histiocytosis**: a clonal histiocytic disorder of children; the solitary eosinophilic granuloma produces a punched-out lytic lesion of the skull, vertebra (vertebra plana) or long bone, may mimic Ewing sarcoma or infection, and often heals after biopsy alone.
- **Haemangioma**: common in vertebral bodies, with vertical striations ("corduroy" or "polka dot" appearance on CT); almost always incidental.
- **Brown tumour of hyperparathyroidism**: a lytic lesion with osteoclastic giant cells that mimics giant cell tumour; always check serum calcium and parathyroid hormone in a giant cell lesion, particularly in an unusual site or with multiple lesions.
- **Bone island (enostosis)**: a small dense sclerotic focus with spiculated margins; a "do not touch" lesion.`,
        },
      ],
    },
    {
      title: 'Osteosarcoma',
      content: `Osteosarcoma is a malignant tumour in which the tumour cells produce osteoid or immature bone directly. It is the commonest primary malignant bone tumour after myeloma and the commonest in children and adolescents. It is slightly more common in males, peaks between 10 and 20 years during the adolescent growth spurt, and has a second peak in older adults, where it is often secondary to Paget disease or radiotherapy.

About half of all osteosarcomas arise **around the knee**: the distal femoral metaphysis is the commonest single site, followed by the proximal tibia and the proximal humerus. The pelvis and axial skeleton are more often involved in older patients.

Before chemotherapy, treatment by amputation alone cured only a small minority (historically around 10–20%), because most patients already had micrometastases in the lungs. With modern multi-agent chemotherapy and surgery, long-term survival for localised high-grade extremity osteosarcoma is in the region of 60–70% in specialist centres, and most patients have limb-salvage surgery. Survival for patients with metastases at diagnosis remains much poorer.`,
      subsections: [
        {
          title: 'Variants of osteosarcoma',
          content: `| Variant | Features | Grade and treatment |
|---|---|---|
| Conventional (osteoblastic, chondroblastic, fibroblastic) | The large majority, about three-quarters or more of cases; intramedullary, metaphyseal, adolescents | High grade; chemotherapy and surgery |
| Telangiectatic | Lytic, blood-filled spaces, fluid–fluid levels; mimics aneurysmal bone cyst | High grade; treated as conventional |
| Small cell | Round cells, may mimic Ewing sarcoma | High grade |
| Parosteal | Surface of posterior distal femur in young adults, densely ossified mass wrapping around bone, string sign | Low grade; wide excision alone |
| Periosteal | Surface of tibia or femur diaphysis, chondroblastic, spiculated | Intermediate grade; surgery, chemotherapy considered |
| Low-grade central | Intramedullary, resembles fibrous dysplasia | Low grade; wide excision |
| Secondary (Paget, post-radiation) | Older adults, axial skeleton | High grade; poor prognosis |`,
        },
        {
          title: 'Clinical and radiological features',
          content: `The typical patient is an adolescent with several weeks or months of increasing pain around the knee, worse at night, followed by a swelling. There may be a story of a recent minor injury. Examination shows a firm or hard, tender, warm, fixed mass in the metaphysis, often with dilated overlying veins, reduced knee movement and sometimes an effusion. Systemic symptoms are uncommon unless the disease is advanced. In late presentations seen in our practice, the tumour may be massive, fungating, bleeding or fractured, and the patient cachectic with lung metastases.

The radiograph classically shows a **metaphyseal lesion with mixed lysis and sclerosis**, an ill-defined permeative margin, **cloudy osteoid matrix**, cortical destruction, a soft tissue mass containing tumour bone, a **sunburst** periosteal reaction and **Codman triangles**. A pathological fracture is present in a minority. Serum alkaline phosphatase and LDH are often raised.

Staging comprises **MRI of the whole involved bone** (for extent, skip lesions and neurovascular involvement), **CT of the chest** (lung metastases are present at diagnosis in roughly 15–20% of patients on CT, and micrometastases are assumed in the rest), and a **bone scan or PET-CT** for other bone lesions, followed by biopsy at the treating centre.`,
        },
        {
          title: 'Treatment of osteosarcoma',
          content: `High-grade osteosarcoma is treated by a multidisciplinary team with the following sequence:

1. Neoadjuvant (preoperative) chemotherapy for about 10 weeks.
2. Definitive surgery with wide margins, by limb salvage or amputation.
3. Assessment of the histological response of the resected tumour.
4. Adjuvant (postoperative) chemotherapy to complete about 30 weeks of treatment in total.
5. Resection of resectable lung metastases (metastasectomy), which can cure a proportion of patients.

The standard regimen in Europe and North America is **MAP**: high-dose methotrexate with leucovorin rescue, doxorubicin (Adriamycin) and cisplatin. The large EURAMOS-1 trial showed that adding ifosfamide and etoposide for patients with a poor histological response did not improve event-free survival and increased toxicity, so MAP remains the backbone. Doses and schedules are protocol-specific and are given only within a specialist oncology unit; high-dose methotrexate in particular requires monitoring of methotrexate levels, urinary alkalinisation and hydration, which many centres in our setting cannot yet provide, so modified regimens based on doxorubicin and cisplatin are commonly used where resources are limited.

The **histological response** to neoadjuvant chemotherapy is the most important prognostic factor in localised disease. A good response is conventionally defined as **90% or more tumour necrosis** in the resected specimen (Huvos grades III and IV). Poor responders have a markedly worse prognosis.

Osteosarcoma is relatively **radioresistant**. Radiotherapy is reserved for unresectable sites, such as some pelvic, spinal and skull tumours, for positive margins where further surgery is impossible, and for palliation of painful metastases.`,
        },
        {
          title: 'Prognostic factors in osteosarcoma',
          content: `| Factor | Better prognosis | Worse prognosis |
|---|---|---|
| Metastasis at diagnosis | None | Present, especially bone metastases |
| Histological response | 90% necrosis or more | Under 90% necrosis |
| Site | Distal extremity | Axial skeleton, pelvis, proximal limb |
| Size | Small | Large tumour volume |
| Surgical margin | Wide, clear | Marginal or intralesional, local recurrence |
| Laboratory | Normal ALP and LDH | Raised ALP and LDH |
| Type | Parosteal, low-grade central | Secondary osteosarcoma (Paget, radiation) |

Local recurrence after limb salvage occurs in a small proportion of patients, is usually associated with an inadequate margin or poor chemotherapy response, and carries a poor prognosis.`,
        },
      ],
    },
    {
      title: 'Ewing sarcoma',
      content: `Ewing sarcoma is a highly malignant small round blue cell tumour of bone and, less often, soft tissue. It is the second commonest primary bone sarcoma of childhood and adolescence, with most patients between 5 and 25 years. As noted above, it is distinctly uncommon in people of black African descent. It is defined by a fusion of the **EWSR1** gene on chromosome 22 with a member of the ETS family of transcription factors, most often **FLI1** on chromosome 11, from the translocation **t(11;22)(q24;q12)**; a minority have EWSR1–ERG or other fusions. The tumour cells express **CD99** strongly on their membranes. Tumours with similar morphology but different fusions (for example CIC-rearranged and BCOR-altered sarcomas) are now classified separately.

The commonest sites are the **pelvis**, the **diaphysis or metadiaphysis of the femur**, the tibia, humerus, ribs and scapula. Flat bones and the axial skeleton account for a large share, which makes resection more difficult.`,
      subsections: [
        {
          title: 'Presentation and the osteomyelitis mimic',
          content: `Patients present with pain and a swelling, which is often large because of an extensive soft tissue component. Unlike osteosarcoma, Ewing sarcoma often causes **systemic features**: fever, malaise, weight loss, anaemia, raised white cell count, ESR, CRP and LDH. It is therefore the classical mimic of **acute or subacute osteomyelitis**, and vice versa. Any "osteomyelitis" that does not behave as expected, does not yield pus or organisms, or fails to respond to drainage and antibiotics should be biopsied, and every bone biopsy should be sent for both histology and culture.

The radiograph shows a **permeative or moth-eaten lytic lesion in the diaphysis**, a wide zone of transition, a **lamellated (onion skin) or spiculated (hair on end) periosteal reaction**, Codman triangles and a large soft tissue mass that may be out of proportion to the bone destruction. Rib lesions may present with a pleural effusion. Pelvic and sacral lesions present late with pain, sciatica or bladder symptoms.

| Feature | Ewing sarcoma | Osteomyelitis | Osteosarcoma |
|---|---|---|---|
| Age | 5–25 years | Any; children commonly | 10–20 years, older peak |
| Site in bone | Diaphysis, flat bones | Metaphysis in children | Metaphysis |
| Fever and raised ESR | Common | Common | Uncommon |
| Periosteal reaction | Onion skin, hair on end | Lamellated, involucrum | Sunburst, Codman triangle |
| Matrix | None (lytic) | Sequestrum may be present | Cloudy osteoid |
| Soft tissue mass | Large | Abscess, oedema | Ossifying mass |
| Biopsy | Small round cells, CD99, EWSR1 fusion | Pus, organisms, inflammatory cells | Malignant osteoid |`,
        },
        {
          title: 'Staging and treatment of Ewing sarcoma',
          content: `Staging includes MRI of the primary and the whole bone, CT of the chest, bone scan or preferably **PET-CT**, and **bone marrow aspirate and trephine** biopsy in protocols that still require it, because Ewing sarcoma metastasises to lung, bone and marrow. About a quarter of patients have detectable metastases at diagnosis.

Treatment is multimodal:

- **Induction chemotherapy** with combinations of vincristine, doxorubicin, cyclophosphamide, ifosfamide and etoposide (for example VDC alternating with IE in North American protocols, or VIDE in European ones), followed by consolidation.
- **Local control** after induction by surgery, radiotherapy or both. Ewing sarcoma is **radiosensitive**, unlike osteosarcoma, so radiotherapy can be used as the sole local treatment for unresectable tumours, such as many pelvic and spinal lesions. Surgery is preferred where a wide resection is feasible without unacceptable loss of function, because it gives better local control and avoids the late effects of radiation, including second malignancy and growth disturbance in children. Postoperative radiotherapy is added for inadequate margins or poor histological response.
- **Lung irradiation** for patients with lung metastases.

Long-term survival for localised Ewing sarcoma treated in modern protocols is in the region of 65–75%; for those with metastases at diagnosis, particularly bone or marrow metastases, it is much lower. Poor prognostic factors are metastasis, a large or axial (especially pelvic) primary, older age, raised LDH and poor histological response.`,
        },
      ],
    },
    {
      title: 'Chondrosarcoma and other primary malignancies',
      content: `**Chondrosarcoma** is a malignant cartilage-forming tumour of adults, usually over 40 years. It is the commonest primary bone sarcoma in adults (after myeloma, which is a haematological tumour). It may arise de novo (**primary central chondrosarcoma**) or within a pre-existing enchondroma or osteochondroma (**secondary chondrosarcoma**), the latter particularly in multiple hereditary exostoses, Ollier disease and Maffucci syndrome. The commonest sites are the **pelvis, proximal femur, proximal humerus, scapula and ribs**; chondrosarcoma is very rare in the small bones of the hands and feet.

The presenting complaint is usually a dull, deep, slowly increasing pain, sometimes with a mass. The radiograph shows a lytic lesion with **chondroid (rings and arcs) calcification**, deep endosteal scalloping, cortical thickening and expansion, and, in higher-grade tumours, cortical destruction and a soft tissue mass. MRI shows a lobulated lesion with high signal on T2-weighted images.`,
      subsections: [
        {
          title: 'Grading and treatment of chondrosarcoma',
          content: `The histological grade is the most important prognostic factor:

| Type | Behaviour | Treatment |
|---|---|---|
| Atypical cartilaginous tumour (grade 1 in the long bones) | Locally aggressive, metastasis extremely rare | Extended intralesional curettage with adjuvant, or observation in selected cases |
| Grade 1 chondrosarcoma of the axial skeleton | Low-grade malignant | Wide excision |
| Grade 2 | Intermediate; metastasises in a minority | Wide excision |
| Grade 3 | High grade; frequent metastasis | Wide excision |
| Dedifferentiated | Low-grade cartilage tumour juxtaposed to a high-grade non-cartilaginous sarcoma | Wide excision; chemotherapy considered; very poor prognosis |
| Mesenchymal | Small round cells with islands of cartilage; younger patients | Surgery with chemotherapy, as for Ewing-type tumours |
| Clear cell | Low grade, epiphysis of proximal femur or humerus | Wide excision |

Conventional chondrosarcoma is **resistant to chemotherapy and relatively resistant to radiotherapy**. Surgery with wide margins is the only curative treatment, and the adequacy of the margin determines local recurrence. In the pelvis this may mean internal hemipelvectomy (a pelvic resection that preserves the limb) or, for very large tumours, hindquarter amputation. Radiotherapy, including proton or carbon ion therapy where available, is used for unresectable skull base and spinal tumours and for incomplete resection.`,
        },
        {
          title: 'Myeloma and solitary plasmacytoma',
          content: `Plasma cell myeloma is a malignant clonal proliferation of plasma cells in the bone marrow and is the commonest primary malignant tumour of bone in adults. It is more common in people of African descent than in white populations, and it presents commonly to surgeons with back pain, a vertebral collapse or a pathological fracture of a long bone.

The clinical features are summarised by the CRAB criteria of end-organ damage: **hyperCalcaemia, Renal impairment, Anaemia and Bone lesions** (punched-out lytic lesions of the skull, spine, pelvis, ribs and proximal long bones, or diffuse osteopenia). Since the IMWG revision of 2014, myeloma can also be diagnosed before end-organ damage when one of three biomarkers is present (the **SLiM** criteria): 60% or more clonal plasma cells in the marrow, an involved to uninvolved serum free light chain ratio of 100 or more, or more than one focal lesion of 5 mm or more on MRI. Recurrent infection is common. Investigations are serum protein electrophoresis and immunofixation, serum free light chains, urine Bence Jones protein, bone marrow aspirate and trephine, full blood count, calcium and renal function, and skeletal imaging by whole-body low-dose CT or MRI, or skeletal survey where these are not available. The bone scan is often falsely negative because osteoblastic activity is suppressed.

Treatment is by haematologists: combination chemotherapy with agents such as proteasome inhibitors, immunomodulatory drugs, monoclonal antibodies and corticosteroids, autologous stem cell transplantation in fit patients, bisphosphonates or denosumab, and radiotherapy for painful lesions or cord compression. The surgeon stabilises impending or established fractures and decompresses the cord where indicated. A **solitary plasmacytoma** of bone without marrow involvement is treated by radiotherapy, but many progress to myeloma and these patients need long-term follow-up.`,
        },
        {
          title: 'Lymphoma, chordoma and rarer sarcomas',
          content: `- **Primary lymphoma of bone**, usually diffuse large B-cell lymphoma, affects adults and presents with pain, a permeative diaphyseal or metaphyseal lesion and often a large soft tissue mass with relatively little cortical destruction. It is treated with chemoimmunotherapy (such as R-CHOP), with or without radiotherapy; surgery is limited to biopsy and fracture fixation. In Nigerian children, **Burkitt lymphoma** of the jaw remains an important cause of a rapidly enlarging facial bone tumour and is highly chemosensitive.
- **Chordoma** arises from notochordal remnants in the **sacrococcygeal region**, the clivus and the vertebral bodies of older adults. It grows slowly, destroys bone, and presents with pain, a presacral mass felt on rectal examination, and bladder or bowel dysfunction. Biopsy should be posterior, never transrectal. Treatment is en bloc resection with wide margins, often with high-dose radiotherapy; it is resistant to conventional chemotherapy and recurs locally.
- **Adamantinoma** is a rare low-grade malignant tumour of the **anterior tibial diaphysis** in young adults, with multiple lucencies (soap bubble appearance). It is related to osteofibrous dysplasia and is treated by wide resection.
- **Undifferentiated pleomorphic sarcoma** and **fibrosarcoma of bone** occur in adults, sometimes in bone infarcts or Paget disease, and are treated like high-grade osteosarcoma.
- **Angiosarcoma** of bone is rare, often multifocal and aggressive.`,
        },
      ],
    },
    {
      title: 'Metastatic bone disease and pathological fractures',
      content: `The skeleton is the third commonest site of metastasis after the lung and the liver. Bone metastases are the commonest malignant bone lesion, the commonest cause of pathological fracture in adults, and a major cause of pain and disability in cancer patients. About 80% of bone metastases come from carcinoma of the **breast, prostate, lung, kidney and thyroid**. In children the commonest sources are neuroblastoma, leukaemia and, less often, rhabdomyosarcoma and Wilms tumour.

The axial skeleton (spine, pelvis, ribs, skull) and the proximal femur and humerus are the commonest sites, reflecting the distribution of red marrow and the Batson plexus. Metastases distal to the elbow or knee (**acral metastases**) are rare and most often come from lung cancer.

Prognosis depends heavily on the primary. Patients with breast, prostate, thyroid and myeloma bone disease may live for years, whereas those with lung cancer or melanoma often survive months. This difference drives the choice between a durable reconstruction and a simple palliative fixation.`,
      subsections: [
        {
          title: 'The patient with an unknown primary',
          content: `When a destructive lesion is found in an adult and no primary cancer is known, a standard work-up identifies the source in most patients and must be completed **before** any biopsy or fixation:

1. History and full examination, including breasts, thyroid, prostate (rectal examination), skin and lymph nodes.
2. Blood tests: full blood count, ESR, calcium, renal and liver function, alkaline phosphatase, PSA in men, and serum protein electrophoresis with light chains.
3. Chest radiograph followed by CT of the chest, abdomen and pelvis.
4. Bone scan or whole-body imaging to show the extent of skeletal disease.
5. Biopsy of the most accessible lesion, which may be a lymph node or another site rather than the fracture.

The key safety rule is this: **a solitary destructive bone lesion in an adult must not be assumed to be a metastasis and nailed** without a tissue diagnosis. A primary bone sarcoma treated by intramedullary nailing contaminates the whole medullary canal, and the patient may lose a limb or a life as a result. Renal and thyroid metastases are highly vascular, and preoperative **embolisation** reduces blood loss during surgery.`,
        },
        {
          title: 'Impending fracture and the Mirels score',
          content: `Prophylactic fixation of an impending fracture is easier, safer and gives a better functional result than fixation of an established one. Mirels in 1989 described a scoring system for long bone metastases, still widely taught:

| Variable | 1 point | 2 points | 3 points |
|---|---|---|---|
| Site | Upper limb | Lower limb | Peritrochanteric |
| Pain | Mild | Moderate | Functional (pain on weight bearing) |
| Lesion type | Blastic | Mixed | Lytic |
| Size (fraction of bone diameter) | Under one-third | One-third to two-thirds | Over two-thirds |

A total of **9 or more** indicates a high risk of fracture, and prophylactic fixation is recommended; **8** is borderline and needs clinical judgement; **7 or less** can usually be managed with radiotherapy and observation. Other widely used indications are axial cortical involvement over 30 mm on CT, an avulsion of the lesser trochanter, and persisting pain on weight bearing after radiotherapy. Functional pain is the strongest single predictor.`,
        },
        {
          title: 'Principles of surgery for metastases',
          content: `- The fixation should allow **immediate full weight bearing** and should outlast the patient; the fracture may never unite, particularly after radiotherapy.
- **Protect the whole bone**: long cephalomedullary nails are preferred for the femur so that further metastases along the shaft are protected.
- Lesions of the **femoral head and neck** are usually treated by cemented hemiarthroplasty or total hip replacement rather than fixation, because fixation in this region fails.
- Extensive periarticular destruction may need resection and endoprosthetic replacement, particularly in patients with a long expected survival or a solitary renal metastasis.
- Curettage of the lesion and **bone cement** augmentation improve the stability of the fixation.
- **Postoperative radiotherapy** to the whole operated bone reduces progression and the need for further surgery.
- Cement implantation syndrome is a recognised risk when the medullary canal is pressurised in frail patients with metastatic disease; anaesthetic preparation and canal venting reduce the risk.`,
        },
        {
          title: 'Medical treatment and emergencies',
          content: `**Analgesia** follows the WHO analgesic ladder, with NSAIDs particularly useful for bone pain and opioids titrated to effect. **External beam radiotherapy**, often as a single fraction of 8 Gy, relieves pain in most patients. **Bone-targeted agents**, either zoledronic acid (4 mg intravenously over at least 15 minutes, every 3–4 weeks, with the dose adjusted for creatinine clearance; randomised trials have shown 12-weekly dosing to be as effective for many patients, and practice varies) or denosumab (120 mg subcutaneously every 4 weeks), reduce skeletal-related events in patients with bone metastases from solid tumours and myeloma; check dental health before starting because of the risk of osteonecrosis of the jaw, and give calcium and vitamin D supplements with denosumab to prevent hypocalcaemia. Hormone therapy for breast and prostate cancer can control bone disease for long periods.

**Hypercalcaemia of malignancy** causes thirst, polyuria, dehydration, constipation, abdominal pain, confusion and eventually coma. Treatment is rehydration with intravenous 0.9% sodium chloride (commonly 3–4 litres over the first 24 hours, adjusted to cardiac and renal function), followed by intravenous bisphosphonate (zoledronic acid 4 mg or pamidronate); calcitonin acts faster but briefly, and denosumab is an option in refractory or renal cases. Treat the underlying cancer.

**Metastatic spinal cord compression** is an oncological emergency. New back pain in a cancer patient, particularly thoracic, progressive, nocturnal or band-like, should prompt urgent whole-spine MRI before neurological signs appear: NICE NG234 advises MRI within 24 hours when there are neurological symptoms or signs, and within one week for pain suggestive of spinal metastases without neurological features, sooner if the pain is escalating. In a patient with neurological symptoms or signs, give dexamethasone (commonly 16 mg daily orally or intravenously, with a proton pump inhibitor; regimens vary between guidelines, and steroids are not routinely given for pain alone without a deficit) and arrange urgent decompression and stabilisation, which gives better results than radiotherapy alone in selected ambulant or recently non-ambulant patients with a single level of compression, or definitive radiotherapy for others. Neurological outcome depends mainly on the function at the time treatment starts.

The stability of a spine bearing metastases is assessed with the **Spinal Instability Neoplastic Score (SINS)**, which adds points for the level, pain, type of lesion, alignment, vertebral body collapse and involvement of the posterior elements. A total of 0–6 is stable, 7–12 indeterminate and 13–18 unstable; a score of 7 or more should prompt a surgical opinion, whatever the neurological state.`,
        },
      ],
    },
    {
      title: 'Principles of surgical treatment of bone sarcoma',
      content: `The aims of surgery for a primary malignant bone tumour are, in order: to **remove the tumour with an adequate margin** so as to cure the patient, to **preserve a functional limb**, and to achieve a **durable reconstruction** with as few complications as possible. Oncological clearance is never compromised to save function.

Before the chemotherapy era, amputation was the standard operation. Since the 1980s, studies comparing limb salvage with amputation for extremity osteosarcoma have shown that when a wide margin is achievable, limb salvage gives **equivalent survival and local control** with better function and acceptance, and it is now used in most patients in specialist centres.`,
      subsections: [
        {
          title: 'Limb salvage or amputation',
          content: `Limb salvage is appropriate when:

- A wide margin can be achieved, including excision of the biopsy track.
- The major neurovascular bundle is free or can be reconstructed (vascular grafting is possible, but sacrifice of the main motor nerve, such as the sciatic nerve, may leave a limb worse than a prosthesis).
- The reconstructed limb will function better than a prosthesis.
- Soft tissue cover is adequate, using muscle flaps where needed.
- The patient can attend for long-term follow-up and manage the complications of reconstruction.

Amputation is preferred, or required, when:

- A wide margin would leave a useless limb (major nerve involvement, extensive soft tissue involvement).
- There is a displaced pathological fracture with extensive contamination of the haematoma, although many fractures can still be treated by limb salvage after chemotherapy.
- There is gross infection, fungation or a previous inappropriate biopsy or operation that has contaminated the limb.
- The patient is very young with great remaining growth (although expandable prostheses and rotationplasty are alternatives).
- Resources for reconstruction and follow-up are unavailable, and amputation offers a more reliable result.

**Rotationplasty (Van Nes)** is an option for distal femoral tumours in young children: the tumour is resected, and the lower leg is rotated 180 degrees and attached to the femur so that the ankle acts as a knee in a below-knee prosthesis. It gives excellent function but is cosmetically difficult for many families to accept.`,
        },
        {
          title: 'Reconstruction after resection',
          content: `| Method | Advantages | Disadvantages |
|---|---|---|
| Endoprosthesis (modular tumour prosthesis) | Immediate stability and weight bearing; widely used around the knee and hip | Infection, aseptic loosening, mechanical failure, cost; expandable versions for children |
| Allograft (massive bone graft) | Biological reconstruction, tendon reattachment | Fracture, non-union, infection; needs a bone bank |
| Allograft–prosthesis composite | Combines prosthesis with soft tissue attachment of allograft | Complex, combined complications |
| Autograft (free or vascularised fibula) | Living bone, hypertrophies with time; good for intercalary defects and children | Donor morbidity, slow to become strong |
| Extracorporeally irradiated or pasteurised autograft | Uses the patient's own resected bone after sterilisation; low cost | Fracture, non-union, infection |
| Arthrodesis | Durable, stable limb for heavy manual work | Loss of joint movement |
| Distraction osteogenesis (bone transport) | Biological regeneration | Long treatment time, pin site problems |

Recycled autograft, which re-implants the patient's own resected bone after extracorporeal irradiation, autoclaving or freezing in liquid nitrogen, is of particular interest in settings where prostheses and bone banks are not affordable.`,
        },
        {
          title: 'Complications of treatment',
          content: `Patients treated for a bone sarcoma face complications from each modality:

- **Surgery**: wound breakdown and infection (the commonest serious complication of endoprostheses, often requiring staged revision or amputation), aseptic loosening, implant fracture, dislocation, nerve injury, limb length discrepancy in children, and local recurrence.
- **Amputation**: phantom limb pain, stump problems, the cost and availability of prostheses.
- **Chemotherapy**: myelosuppression and neutropenic sepsis, mucositis, cardiotoxicity from doxorubicin (cumulative dose-dependent cardiomyopathy, needing echocardiography), nephrotoxicity and ototoxicity from cisplatin, nephrotoxicity and encephalopathy from ifosfamide, haemorrhagic cystitis (prevented by mesna), infertility, and second malignancies including leukaemia.
- **Radiotherapy**: growth arrest and limb length discrepancy in children, fibrosis and joint stiffness, pathological fracture, and radiation-associated sarcoma years later.
- **Psychological and social**: altered body image, interrupted schooling and work, financial hardship and family stress.

Follow-up typically involves clinical review with chest imaging and imaging of the primary site every few months for the first years, then less often, for at least ten years, with long-term surveillance for late effects of chemotherapy.`,
        },
      ],
    },
    {
      title: 'Special groups and prognosis',
      content: `Bone tumours are managed differently at the extremes of age and in pregnancy, and the overall prognosis depends on the type of tumour, its stage and the quality of the first treatment.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `- The differential diagnosis is dominated by benign lesions, osteomyelitis, osteosarcoma, Ewing sarcoma and, in the very young, metastatic neuroblastoma, leukaemia and Langerhans cell histiocytosis.
- Growth matters: resections around the physis cause limb length discrepancy, which is addressed with expandable prostheses, contralateral epiphysiodesis, lengthening or rotationplasty.
- Children tolerate intensive chemotherapy better than adults but are at greater risk of late effects, including infertility, cardiotoxicity and second cancers; fertility preservation should be discussed with older children and parents before chemotherapy.
- Schooling, psychological support and the involvement of the family are part of treatment.
- Leukaemia can present with bone pain and limp; check a full blood count and film in any child with unexplained bone pain.`,
        },
        {
          title: 'The elderly',
          content: `- In patients over 40, and even more over 60, metastasis and myeloma are much more likely than primary sarcoma.
- Chondrosarcoma, secondary osteosarcoma in Paget disease and post-radiation sarcoma are the main primary tumours.
- Comorbidity, frailty and a shorter life expectancy influence the choice between reconstruction and simpler fixation, and between surgery and radiotherapy.
- Osteoporotic insufficiency fractures can mimic pathological fractures; the history, the radiograph and, where needed, MRI and biopsy distinguish them.`,
        },
        {
          title: 'Pregnancy',
          content: `Bone tumours in pregnancy are rare but difficult. Giant cell tumour may enlarge in pregnancy. MRI without gadolinium is the preferred imaging; CT and isotope scans are used only when essential and with abdominal shielding where practical. Biopsy and surgery can be performed during pregnancy, ideally in the second trimester. Many chemotherapy agents can be given after the first trimester under specialist care, but methotrexate is contraindicated, and the timing of delivery, chemotherapy and surgery must be planned jointly by the oncologist, obstetrician and surgeon. Breast cancer metastases and hypercalcaemia may also present in pregnancy.`,
        },
        {
          title: 'Prognosis at a glance',
          content: `| Tumour | Main prognostic factors | Typical outcome with modern treatment |
|---|---|---|
| Benign latent lesions | None | Excellent; many heal spontaneously |
| Giant cell tumour of bone | Adequacy of curettage, site, grade | Excellent survival; local recurrence is the main problem |
| Osteosarcoma, localised | Histological response, margin, site, size | Long-term survival about 60–70% in specialist centres |
| Osteosarcoma, metastatic | Number and resectability of lung metastases | Much poorer; some cured by metastasectomy |
| Ewing sarcoma, localised | Site, size, response, LDH | Long-term survival about 65–75% |
| Chondrosarcoma | Grade and margin | Excellent for grade 1, poor for grade 3 and dedifferentiated |
| Bone metastases | Primary cancer, visceral disease, performance status | Months to years depending on the primary |

In resource-limited settings, published outcomes for osteosarcoma are considerably worse than these figures, largely because of late presentation, metastatic disease at diagnosis, incomplete chemotherapy and loss to follow-up, rather than because the biology of the disease is different.`,
        },
      ],
    },
    {
      title: 'Practice in a resource-limited setting',
      content: `The principles of bone tumour care do not change when resources are limited, but the way they are delivered must adapt. In Nigeria, as in much of sub-Saharan Africa, the main obstacles are **late presentation**, cost borne largely out of pocket, limited access to MRI, CT, bone scans and specialist histopathology including immunohistochemistry and molecular tests, inconsistent supply of chemotherapy agents, scarcity of tumour prostheses and bone banks, limited radiotherapy capacity, and cultural resistance to amputation.

Traditional bone setters deserve particular mention. Many patients with bone tumours, especially those with a swelling after minor trauma, first see a bone setter, who may apply tight splints and incisions. The tumour continues to grow, the skin breaks down, and the patient arrives months later with a fungating, infected or fractured tumour and lung metastases. Community education, engagement with traditional practitioners and early referral pathways are as important as any operation.`,
      subsections: [
        {
          title: 'A practical pathway for the district hospital',
          content: `1. Take good quality plain radiographs of the whole bone in two planes and a chest radiograph whenever bone pain persists or a bony swelling is found.
2. Recognise an aggressive pattern: a wide zone of transition, cortical destruction, interrupted periosteal reaction or a soft tissue mass.
3. Do not incise, drain, curette, nail or biopsy an aggressive lesion locally. Splint the limb to prevent fracture, give analgesia and refer.
4. Send the radiographs (images taken on a phone are acceptable for an initial opinion) and a referral letter to the regional orthopaedic oncology or teaching hospital team.
5. In adults, begin the work-up for metastasis or myeloma, which can largely be done locally: examination, blood tests, PSA, protein electrophoresis, chest radiograph and abdominal ultrasound.
6. Treat hypercalcaemia and suspected spinal cord compression as emergencies, starting rehydration and dexamethasone before transfer.
7. Counsel the patient and family honestly about the likely diagnosis, the need for a tissue diagnosis, and the fact that modern treatment may save the limb and the life if started early.`,
        },
        {
          title: 'In the teaching hospital',
          content: `- Hold a regular multidisciplinary meeting with surgeons, radiologists, pathologists, oncologists, radiotherapists, nurses and physiotherapists; even a monthly meeting improves decisions.
- Use CT where MRI is unavailable, and CT chest for staging wherever possible.
- Use core needle biopsy under image guidance or carefully planned open biopsy, and send tissue for culture as well as histology.
- Where immunohistochemistry or molecular tests are not available locally, arrange referral of blocks to a reference laboratory, including through established international partnerships.
- Use chemotherapy regimens adapted to the drugs and monitoring available, delivered within a protocol with careful toxicity monitoring.
- Choose reconstructions that are affordable and durable: recycled autograft, vascularised fibula, arthrodesis, or amputation with a well-fitted prosthesis where salvage is unrealistic.
- Build tumour registries and follow patients up, so that local outcomes are known and can be improved.`,
        },
        {
          title: 'Counselling about amputation',
          content: `Refusal of amputation is common and is often driven by fear, stigma, belief that the disease is spiritual, concern about inability to work or marry, and lack of access to prostheses. Effective counselling explains that the operation is offered to save life, that the alternative is a painful, fungating and fatal tumour, and that function with a good prosthesis can be excellent. Introducing the patient to a successful amputee, involving family and religious leaders, arranging a prosthesis early and offering psychological support all help. Palliative amputation is sometimes justified even in metastatic disease to relieve a painful, bleeding, infected or fungating limb.

For patients whose disease cannot be cured, good palliative care, including adequate opioid analgesia, palliative radiotherapy, wound care for fungating tumours and support for the family, is a central part of the surgeon's responsibility.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Metastatic carcinoma and myeloma are by far the commonest malignant lesions in bone; a destructive lesion in an adult over 40 is metastasis or myeloma until proved otherwise.',
    'Osteosarcoma is the commonest primary bone sarcoma; it peaks in adolescence and arises most often in the metaphyses around the knee and the proximal humerus.',
    'Age, site in the skeleton and the radiological pattern (zone of transition, periosteal reaction, cortex and matrix) give a focused differential diagnosis in most bone lesions.',
    'A wide or permeative zone of transition, interrupted periosteal reaction (sunburst, hair on end, Codman triangle), cortical destruction and a soft tissue mass indicate an aggressive lesion.',
    'Stage before biopsy: MRI of the whole bone, CT of the chest and a bone scan or PET-CT, then biopsy at the centre that will perform the definitive surgery.',
    'A biopsy track must lie in the line of the definitive incision, be longitudinal, pass through a single compartment and be excised en bloc with the tumour; send tissue for culture as well as histology.',
    'Ewing sarcoma is a small round cell tumour with the EWSR1–FLI1 fusion, typically diaphyseal or pelvic, often with fever and raised inflammatory markers, and is the classical mimic of osteomyelitis.',
    'High-grade osteosarcoma is treated with neoadjuvant chemotherapy, wide resection (usually limb salvage) and adjuvant chemotherapy; 90% or more necrosis after chemotherapy predicts a better outcome.',
    'Ewing sarcoma is radiosensitive, osteosarcoma is relatively radioresistant, and conventional chondrosarcoma is resistant to both chemotherapy and radiotherapy, so surgery is its only cure.',
    'Giant cell tumour of bone is an eccentric, lytic, epiphyseal lesion of young adults reaching subchondral bone; extended curettage with adjuvant and cement is the standard treatment.',
    'The Mirels score (site, pain, lesion type and size) guides prophylactic fixation of long bone metastases; a score of 9 or more favours fixation.',
    'Never nail a solitary destructive bone lesion without a tissue diagnosis; if it is a primary sarcoma, the nail contaminates the whole medullary canal.',
  ],

  examTips: [
    'In a clinical or viva case of a bone lesion, always open with the three facts: age of the patient, which bone and which part of it, and whether the radiograph looks aggressive or non-aggressive.',
    'Describe a radiograph systematically (site, zone of transition, cortex, periosteal reaction, matrix, soft tissue) before offering a diagnosis; examiners reward the method more than a quick guess.',
    'Know the Enneking staging system (IA to III) and the four surgical margins (intralesional, marginal, wide, radical), and be able to explain why an amputation is not automatically a radical margin.',
    'When asked about the management of a suspected sarcoma, say "staging before biopsy, biopsy by the treating team" early; it is the single point most often missing from weak answers.',
    'Be able to list the five carcinomas that commonly metastasise to bone (breast, prostate, lung, kidney, thyroid) and say which are lytic and which sclerotic.',
    'Be ready to contrast osteosarcoma, Ewing sarcoma and osteomyelitis in a table: age, site in bone, systemic features, periosteal reaction, matrix and histology.',
    'Know the Mirels scoring table and the management of hypercalcaemia and spinal cord compression; they are common short-answer and OSCE questions.',
  ],

  clinicalPearls: [
    'Night pain in a teenager that disappears with aspirin or ibuprofen is osteoid osteoma until proved otherwise; a thin-slice CT will find the nidus that the radiograph may miss.',
    'Painful scoliosis in an adolescent is never "idiopathic" until a spinal osteoid osteoma, osteoblastoma or other lesion has been excluded.',
    '"Culture every biopsy and biopsy every culture": Ewing sarcoma, lymphoma and Langerhans cell histiocytosis can all look like osteomyelitis, and infection can look like a tumour.',
    'An osteochondroma that grows or becomes painful after skeletal maturity, or has a cartilage cap thicker than about 2 cm, should be investigated for chondrosarcoma.',
    'Fluid–fluid levels on MRI are not diagnostic of aneurysmal bone cyst: telangiectatic osteosarcoma can look the same, so biopsy any solid component.',
    'In a giant cell lesion of an unusual site or with multiple lesions, check serum calcium and parathyroid hormone to exclude a brown tumour of hyperparathyroidism.',
    'A vascular, pulsatile bone metastasis suggests kidney or thyroid cancer; arrange embolisation before operating or expect torrential bleeding.',
    'New thoracic back pain in a patient with known cancer is metastatic spinal cord compression until whole-spine MRI says otherwise; do not wait for weakness.',
  ],

  commonMistakes: [
    'Attributing persistent knee pain in an adolescent to a sports injury or "growing pains" without taking a radiograph.',
    'Performing an incision, drainage or excision biopsy of a bony swelling in a peripheral hospital, through a transverse incision, before staging and without discussion with the treating team.',
    'Treating a febrile child with a diaphyseal lytic lesion as osteomyelitis for weeks without biopsy, so that a Ewing sarcoma progresses.',
    'Intramedullary nailing of a solitary destructive femoral lesion in an adult on the assumption that it is a metastasis, without a work-up or tissue diagnosis.',
    'Under-treating giant cell tumour with simple curettage alone, leading to repeated recurrence and joint destruction.',
    'Performing the MRI after the biopsy, so that haematoma and oedema make the tumour appear larger than it is and the resection is planned wrongly.',
    'Fixing a pathological fracture of the femoral neck with screws or a sliding hip screw rather than replacing the femoral head, and protecting only the fracture site rather than the whole bone.',
    'Ignoring the systemic picture: failing to check calcium, renal function and protein electrophoresis in an adult with a lytic lesion, and missing myeloma or hypercalcaemia.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey & Love\'s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.',
    'Blom A, Warwick D, Whitehouse MR, editors. Apley and Solomon\'s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.',
    'WHO Classification of Tumours Editorial Board. Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed, vol 3. Lyon: International Agency for Research on Cancer; 2020.',
    'Enneking WF, Spanier SS, Goodman MA. A system for the surgical staging of musculoskeletal sarcoma. Clin Orthop Relat Res. 1980;(153):106–120.',
    'Mankin HJ, Lange TA, Spanier SS. The hazards of biopsy in patients with malignant primary bone and soft-tissue tumors. J Bone Joint Surg Am. 1982;64(8):1121–1127.',
    'Mankin HJ, Mankin CJ, Simon MA. The hazards of the biopsy, revisited. J Bone Joint Surg Am. 1996;78(5):656–663.',
    'Mirels H. Metastatic disease in long bones: a proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res. 1989;(249):256–264.',
    'Campanacci M, Baldini N, Boriani S, Sudanese A. Giant-cell tumor of bone. J Bone Joint Surg Am. 1987;69(1):106–114.',
    'Strauss SJ, Frezza AM, Abecassis N, et al. Bone sarcomas: ESMO–EURACAN–GENTURIS–ERN PaedCan Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(12):1520–1536.',
    'Marina NM, Smeland S, Bielack SS, et al. Comparison of MAPIE versus MAP in patients with a poor response to preoperative chemotherapy for newly diagnosed high-grade osteosarcoma (EURAMOS-1): an open-label, international, randomised controlled trial. Lancet Oncol. 2016;17(10):1396–1408.',
    'Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.',
    'National Institute for Health and Care Excellence. Spinal metastases and metastatic spinal cord compression (NICE guideline NG234). London: NICE; 2023.',
    'Fisher CG, DiPaola CP, Ryken TC, et al. A novel classification system for spinal instability in neoplastic disease: an evidence-based approach and expert consensus from the Spine Oncology Study Group. Spine (Phila Pa 1976). 2010;35(22):E1221–E1229.',
    'Rajkumar SV, Dimopoulos MA, Palumbo A, et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol. 2014;15(12):e538–e548.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 15-year-old boy has had pain above the right knee for 3 months, now waking him at night, and a firm, warm, tender swelling of the distal thigh. A radiograph shows a mixed lytic and sclerotic metaphyseal lesion of the distal femur with a sunburst periosteal reaction. What is the most appropriate next step?',
      options: [
        'Open excision biopsy through a transverse incision over the swelling',
        'Incision and drainage for presumed subacute osteomyelitis',
        'MRI of the whole femur and CT of the chest before a biopsy planned by the treating tumour team',
        'Intramedullary nailing to prevent a pathological fracture, with biopsy at the same time',
        'A trial of a long leg cast and analgesia with review in six weeks',
      ],
      correctAnswer: 2,
      explanation: 'The picture is osteosarcoma until proved otherwise. Local and systemic staging (MRI of the whole bone, CT chest, bone scan) must precede biopsy, and the biopsy must be planned by the team who will resect the tumour so the track can be excised. A transverse excision biopsy contaminates compartments and may force amputation. Drainage for osteomyelitis without imaging and tissue is dangerous. Nailing spreads tumour through the canal. Casting simply delays treatment while the tumour grows.',
    },
    {
      id: 'q2',
      question: 'A 9-year-old girl has had a painful swelling of the left mid-thigh for 6 weeks, with fever of 38.3 °C, weight loss, a raised ESR and white cell count. The radiograph shows a permeative lytic lesion of the femoral diaphysis with an onion skin periosteal reaction and a large soft tissue mass. Antibiotics for 3 weeks have not helped. What is the most likely diagnosis?',
      options: [
        'Ewing sarcoma',
        'Conventional osteosarcoma',
        'Simple bone cyst',
        'Osteoid osteoma',
        'Non-ossifying fibroma',
      ],
      correctAnswer: 0,
      explanation: 'A diaphyseal permeative lesion with lamellated (onion skin) periosteal reaction, a large soft tissue mass and systemic features in a child is typical of Ewing sarcoma, the classical mimic of osteomyelitis, especially when antibiotics fail. Osteosarcoma is usually metaphyseal, produces cloudy osteoid and rarely causes fever. A simple bone cyst is a well-defined metaphyseal lucency. Osteoid osteoma is a small sclerotic cortical lesion. Non-ossifying fibroma is an eccentric, sclerotic-rimmed, painless lesion.',
    },
    {
      id: 'q3',
      question: 'A 68-year-old man presents with low back pain and a lytic lesion in the proximal right femur found on radiograph. He has lost weight and has nocturia. There is no history of cancer. Which is the most appropriate initial approach?',
      options: [
        'Immediate prophylactic intramedullary nailing of the femur',
        'Open biopsy of the femoral lesion as the first investigation',
        'Wide resection and endoprosthetic replacement of the proximal femur',
        'Palliative radiotherapy to the femur without further investigation',
        'Systematic work-up for metastasis or myeloma, including rectal examination, PSA, protein electrophoresis and CT of chest, abdomen and pelvis',
      ],
      correctAnswer: 4,
      explanation: 'In an adult over 40, a destructive bone lesion is metastasis or myeloma until proved otherwise, and a structured work-up identifies the primary in most patients and often yields an easier biopsy site. Nailing before diagnosis risks contaminating the canal if the lesion is a primary sarcoma. Biopsy should follow, not precede, staging. Wide resection is premature without diagnosis. Radiotherapy without a diagnosis may be inappropriate and omits treatment of the primary.',
    },
    {
      id: 'q4',
      question: 'A 16-year-old boy complains of a dull ache in the left tibia for 8 months, worse at night and relieved completely by ibuprofen. The radiograph shows dense cortical thickening of the tibial shaft. What is the best investigation to confirm the diagnosis?',
      options: [
        'Technetium bone scan alone',
        'Thin-slice CT of the tibia',
        'Ultrasound of the leg',
        'Serum alkaline phosphatase',
        'Open biopsy of the thickened cortex',
      ],
      correctAnswer: 1,
      explanation: 'Night pain relieved by NSAIDs with cortical sclerosis suggests osteoid osteoma. Thin-slice CT is the best test to locate the small lucent nidus and plan radiofrequency ablation. A bone scan shows intense uptake but is not specific and does not localise the nidus precisely. Ultrasound cannot assess cortical detail. Alkaline phosphatase is non-specific. Open biopsy is unnecessary and may miss the nidus; image-guided ablation is preferred.',
    },
    {
      id: 'q5',
      question: 'A 28-year-old woman has pain and swelling of the right knee. A radiograph shows an eccentric, expansile, lytic lesion of the lateral femoral condyle extending to the subchondral bone, with a narrow non-sclerotic margin and no matrix. The cortex is thinned but intact. What is the standard treatment?',
      options: [
        'Observation with repeat radiograph in one year',
        'Above-knee amputation',
        'Radiotherapy alone',
        'Extended curettage with a high-speed burr, local adjuvant and bone cement',
        'Neoadjuvant chemotherapy with doxorubicin and cisplatin',
      ],
      correctAnswer: 3,
      explanation: 'An eccentric lytic epiphyseal lesion reaching subchondral bone in a young adult is giant cell tumour of bone, here Campanacci grade II. Standard treatment is extended intralesional curettage with a burr, an adjuvant such as phenol, and cement packing, which lowers recurrence and supports the joint. Observation allows joint destruction. Amputation is excessive. Radiotherapy is reserved for unresectable sites because of sarcomatous transformation risk. Chemotherapy is not used for this intermediate tumour.',
    },
    {
      id: 'q6',
      question: 'A 62-year-old woman with known breast cancer has a lytic metastasis in the peritrochanteric region of the right femur, occupying more than two-thirds of the bone width, with pain on weight bearing. What is her Mirels score and the recommended management?',
      options: [
        '12; prophylactic fixation followed by radiotherapy to the whole bone',
        '9; radiotherapy alone and observation',
        '7; observation with analgesia',
        '8; strict bed rest without other treatment',
        '10; amputation through the hip',
      ],
      correctAnswer: 0,
      explanation: 'Peritrochanteric site scores 3, functional pain 3, lytic lesion 3 and size over two-thirds 3, giving 12. A score of 9 or more indicates high fracture risk, so prophylactic fixation (usually a long cephalomedullary device or arthroplasty) followed by radiotherapy to the whole bone is recommended. Radiotherapy alone is inadequate for this score. Observation or bed rest invites fracture and complications. Amputation has no role for a metastasis that can be stabilised.',
    },
    {
      id: 'q7',
      question: 'A 22-year-old man underwent incisional biopsy of a distal femoral lesion at a district hospital through a transverse incision across the front of the thigh. Histology confirms high-grade osteosarcoma. What is the main consequence of the biopsy technique?',
      options: [
        'It increases the chance of a good histological response to chemotherapy',
        'It has no effect on surgical planning because the tumour will be resected anyway',
        'The track has contaminated several compartments and may make limb salvage impossible',
        'It removes the need for chest CT staging',
        'It converts the tumour from Enneking stage IIB to stage IA',
      ],
      correctAnswer: 2,
      explanation: 'A biopsy track is contaminated with tumour and must be excised en bloc with the tumour. A transverse incision crosses several compartments and structures that would then have to be removed, often forcing amputation; this is why biopsies should be longitudinal and planned by the treating team. Biopsy does not improve chemotherapy response, does not replace staging, and cannot downstage a tumour; it may worsen local control.',
    },
    {
      id: 'q8',
      question: 'A 7-year-old boy fell on his outstretched arm and has pain in the upper arm. The radiograph shows a fracture through a well-defined, central, slightly expansile lytic lesion of the proximal humeral metaphysis, with a fragment of cortex lying at the bottom of the lesion. What is the most likely diagnosis?',
      options: [
        'Aneurysmal bone cyst',
        'Ewing sarcoma',
        'Chondroblastoma',
        'Giant cell tumour of bone',
        'Simple (unicameral) bone cyst',
      ],
      correctAnswer: 4,
      explanation: 'A central metaphyseal lucency of the proximal humerus in a child presenting with fracture is typical of a simple bone cyst, and the fallen fragment sign confirms a fluid-filled cavity. Aneurysmal bone cysts are eccentric and multiloculated with fluid–fluid levels. Ewing sarcoma is permeative and diaphyseal with periosteal reaction. Chondroblastoma is epiphyseal. Giant cell tumour occurs after physeal closure in young adults and reaches subchondral bone.',
    },
    {
      id: 'q9',
      question: 'A 45-year-old man has a 2-year history of deep aching pain in the left hip. The radiograph shows a large lytic lesion of the ilium with rings and arcs calcification, cortical thickening and a small soft tissue mass. Biopsy shows grade 2 chondrosarcoma. What is the most appropriate treatment?',
      options: [
        'Neoadjuvant chemotherapy followed by surgery',
        'Radiotherapy alone as definitive treatment',
        'Intralesional curettage and cementation',
        'Wide en bloc resection of the involved pelvis',
        'Observation with serial imaging',
      ],
      correctAnswer: 3,
      explanation: 'Conventional chondrosarcoma is resistant to chemotherapy and relatively resistant to radiotherapy, so wide surgical resection is the only curative treatment; for a pelvic grade 2 tumour this means internal hemipelvectomy or, if very large, hindquarter amputation. Chemotherapy has no proven role in conventional chondrosarcoma. Radiotherapy is reserved for unresectable or incompletely resected tumours. Curettage is acceptable only for atypical cartilaginous tumours of long bones. Observation is inappropriate for grade 2.',
    },
    {
      id: 'q10',
      question: 'A 17-year-old girl has undergone 10 weeks of preoperative chemotherapy and limb-salvage resection of a distal femoral osteosarcoma with clear margins. Which finding in the resected specimen is the strongest predictor of her prognosis?',
      options: [
        'The size of the original biopsy track',
        'The percentage of tumour necrosis after chemotherapy',
        'The presence of reactive bone at the margin',
        'The number of osteoclast-like giant cells',
        'The thickness of the overlying articular cartilage',
      ],
      correctAnswer: 1,
      explanation: 'In localised osteosarcoma, the histological response to neoadjuvant chemotherapy is the most important prognostic factor; 90% or more necrosis (a good response, Huvos III–IV) predicts better survival. The biopsy track matters for local control but is excised. Reactive bone at the margin and giant cell numbers do not predict outcome reliably. Cartilage thickness is irrelevant. Metastatic status at diagnosis is also crucial, but among specimen findings necrosis is key.',
    },
    {
      id: 'q11',
      question: 'A 58-year-old man has back pain, anaemia, a serum calcium of 3.1 mmol/L, a raised creatinine and multiple punched-out lytic lesions of the skull and spine. A technetium bone scan is reported as normal. What is the most likely diagnosis?',
      options: [
        'Metastatic prostate cancer',
        'Multiple myeloma',
        'Paget disease of bone',
        'Osteoporosis with insufficiency fractures',
        'Multiple osteochondromas',
      ],
      correctAnswer: 1,
      explanation: 'Hypercalcaemia, renal impairment, anaemia and lytic bone lesions form the CRAB features of myeloma. Myeloma suppresses osteoblasts, so the bone scan is often normal despite widespread lytic disease. Prostate metastases are usually sclerotic and very hot on bone scan. Paget disease shows thickened, enlarged bone and intense uptake. Osteoporosis does not cause punched-out lesions or hypercalcaemia. Osteochondromas are surface outgrowths in young people.',
    },
    {
      id: 'q12',
      question: 'A 55-year-old woman with known metastatic breast cancer develops increasing thoracic back pain, worse lying down, over 2 weeks. Neurological examination is normal. What is the most appropriate next step?',
      options: [
        'Reassure her and prescribe simple analgesia with review in a month',
        'Plain radiographs of the thoracic spine only',
        'Physiotherapy for mechanical back pain',
        'Lumbar puncture to look for meningeal spread',
        'Urgent MRI of the whole spine',
      ],
      correctAnswer: 4,
      explanation: 'New thoracic or nocturnal back pain in a patient with cancer suggests spinal metastasis and impending metastatic spinal cord compression. Urgent whole-spine MRI (NICE: within a week for pain alone, within 24 hours once neurological features appear) should be performed before signs develop, because outcome depends on function at the start of treatment. Reassurance and physiotherapy risk missing compression. Plain radiographs are insensitive and miss epidural disease. Lumbar puncture is not the investigation and may be dangerous if there is compression.',
    },
    {
      id: 'q13',
      question: 'A 35-year-old man with multiple hereditary exostoses notices that a long-standing lump over his left scapula has become larger and painful over 6 months. MRI shows a cartilage cap 4 cm thick. What is the most likely explanation?',
      options: [
        'Secondary chondrosarcoma arising in an osteochondroma',
        'Normal growth of an osteochondroma',
        'Fracture of the stalk of the osteochondroma',
        'Development of an overlying bursa only',
        'Transformation into giant cell tumour',
      ],
      correctAnswer: 0,
      explanation: 'Growth or pain of an osteochondroma after skeletal maturity and a cartilage cap thicker than about 2 cm in an adult are warning signs of secondary chondrosarcoma, a recognised risk in multiple hereditary exostoses, particularly in the pelvis and shoulder girdle. Osteochondromas stop growing at skeletal maturity. A stalk fracture causes sudden pain but not a thick cap. A bursa may cause swelling but does not thicken the cap. Giant cell tumour does not arise from osteochondroma.',
    },
    {
      id: 'q14',
      question: 'A 14-year-old girl is diagnosed with localised Ewing sarcoma of the iliac wing. After induction chemotherapy, the team discusses local control. Which statement best guides the choice?',
      options: [
        'Ewing sarcoma is radioresistant, so surgery is the only option',
        'Local treatment is unnecessary after a good response to chemotherapy',
        'Amputation is the standard local treatment for all pelvic tumours',
        'Ewing sarcoma is radiosensitive, so radiotherapy can be used where wide resection is not feasible, while surgery is preferred when a wide margin is achievable',
        'Curettage and bone grafting give equivalent results to wide resection',
      ],
      correctAnswer: 3,
      explanation: 'Ewing sarcoma is radiosensitive, unlike osteosarcoma, so radiotherapy can provide local control for unresectable sites such as much of the pelvis and spine. Surgery with wide margins is preferred where feasible, because it improves local control and avoids late effects of radiation, with postoperative radiotherapy for inadequate margins. Local treatment is always required after chemotherapy. Amputation is not standard for all pelvic tumours. Curettage is an intralesional margin and inadequate for sarcoma.',
    },
    {
      id: 'q15',
      question: 'A 20-year-old man presents with a painless, hard lump on the posterior aspect of the distal femur that has grown slowly for 3 years. The radiograph shows a densely ossified mass on the surface of the bone, wrapping around it, separated from the cortex by a thin lucent line. What is the most likely diagnosis?',
      options: [
        'Conventional osteosarcoma',
        'Myositis ossificans',
        'Parosteal osteosarcoma',
        'Osteochondroma',
        'Ewing sarcoma',
      ],
      correctAnswer: 2,
      explanation: 'A slowly growing densely ossified surface mass on the posterior distal femur of a young adult, wrapping around the bone with a thin lucent cleavage line (string sign), is parosteal osteosarcoma, a low-grade tumour treated by wide excision alone. Conventional osteosarcoma is intramedullary, aggressive and painful. Myositis ossificans follows trauma and matures from the periphery inward. Osteochondroma shows corticomedullary continuity with the host bone. Ewing sarcoma is lytic and permeative.',
    },
    {
      id: 'q16',
      question: 'A 13-year-old boy has a radiograph after a football injury that shows an incidental, eccentric, well-defined lytic lesion in the distal femoral metaphyseal cortex with a scalloped sclerotic margin, occupying a quarter of the bone width. He has no pain at the site. What is the most appropriate management?',
      options: [
        'Urgent MRI and CT of the chest',
        'Core needle biopsy',
        'Curettage and bone grafting',
        'Wide excision',
        'Reassurance without treatment, as this is a non-ossifying fibroma',
      ],
      correctAnswer: 4,
      explanation: 'An eccentric metaphyseal cortical lucency with a scalloped sclerotic margin in a child is the typical appearance of a non-ossifying fibroma, a latent "do not touch" lesion that heals spontaneously. Small asymptomatic lesions need no investigation or treatment. Staging and biopsy are unnecessary and may cause harm. Curettage and grafting are reserved for large lesions at risk of fracture. Wide excision is never indicated for this benign lesion.',
    },
    {
      id: 'q17',
      question: 'A 70-year-old man with known prostate cancer sustains a pathological fracture of the right femoral neck through a metastasis. He is ambulant and his oncologist expects him to live more than a year. What is the most appropriate operation?',
      options: [
        'Cemented hemiarthroplasty or total hip replacement',
        'Cannulated screw fixation of the femoral neck',
        'Sliding hip screw and plate',
        'Skeletal traction for 8 weeks',
        'Hip disarticulation',
      ],
      correctAnswer: 0,
      explanation: 'Pathological fractures of the femoral head and neck are best treated by replacing the femoral head with a cemented prosthesis, because fracture healing is unreliable and fixation devices fail when tumour continues to destroy bone. Screws and sliding hip screws have high failure rates in this setting. Traction causes the complications of prolonged recumbency and will not heal the fracture. Disarticulation is unnecessary for a metastasis that can be reconstructed.',
    },
    {
      id: 'q18',
      question: 'A 25-year-old woman has a biopsy of a lytic lesion of the distal radius. Histology shows numerous osteoclast-like giant cells. Her serum calcium is 2.95 mmol/L and she has a further lytic lesion in a rib. Which investigation is most important before treating the lesion as giant cell tumour?',
      options: [
        'Bone marrow aspirate',
        'Serum tumour markers CEA and CA 15-3',
        'Serum parathyroid hormone',
        'HIV serology',
        'Repeat radiograph in 3 months',
      ],
      correctAnswer: 2,
      explanation: 'Brown tumours of hyperparathyroidism contain osteoclast-like giant cells and mimic giant cell tumour histologically. Hypercalcaemia and multiple lesions strongly suggest hyperparathyroidism, so parathyroid hormone must be measured; brown tumours regress after parathyroidectomy and need no curettage. Marrow aspirate is used for myeloma, which does not produce giant cell lesions. Carcinoma markers are not appropriate in this picture. HIV serology does not address the differential. Waiting delays the diagnosis.',
    },
    {
      id: 'q19',
      question: 'A 12-year-old girl presents with painful scoliosis that developed over 4 months. The curve is stiff and she reports night pain relieved by ibuprofen. What is the most likely cause?',
      options: [
        'Adolescent idiopathic scoliosis',
        'Osteoid osteoma of the posterior elements of the spine',
        'Spinal tuberculosis',
        'Congenital hemivertebra',
        'Neuromuscular scoliosis from cerebral palsy',
      ],
      correctAnswer: 1,
      explanation: 'Idiopathic scoliosis is usually painless and flexible. A painful, stiff scoliosis in an adolescent with night pain relieved by NSAIDs strongly suggests osteoid osteoma (or osteoblastoma) of the posterior elements, typically on the concavity of the curve. Spinal tuberculosis usually causes kyphosis, constitutional symptoms and vertebral body destruction. A congenital hemivertebra is present from early childhood and painless. Neuromuscular scoliosis requires an underlying neurological disorder.',
    },
    {
      id: 'q20',
      question: 'A 16-year-old boy with distal femoral osteosarcoma has completed neoadjuvant chemotherapy. MRI shows the tumour has not involved the femoral vessels or sciatic nerve, a wide margin with excision of the biopsy track is achievable, and he can attend follow-up. What is the most appropriate surgery?',
      options: [
        'Above-knee amputation because it gives better survival',
        'Hip disarticulation for a radical margin',
        'Intralesional curettage and cementation',
        'Wide resection with endoprosthetic or biological reconstruction (limb salvage)',
        'Marginal excision through the pseudocapsule',
      ],
      correctAnswer: 3,
      explanation: 'When a wide margin can be achieved with a functional limb, limb salvage gives survival and local control equivalent to amputation with better function, so it is the treatment of choice. Amputation does not improve survival when a wide margin is possible. Hip disarticulation is unnecessary. Intralesional curettage and marginal excision through the pseudocapsule leave tumour (satellite lesions) behind and are inadequate for high-grade sarcoma.',
    },
    {
      id: 'q21',
      question: 'A 64-year-old man is admitted with confusion, vomiting and constipation. He has known lung cancer with bone metastases. Serum adjusted calcium is 3.6 mmol/L and creatinine is mildly raised. What is the most appropriate first treatment?',
      options: [
        'Oral calcium restriction alone',
        'Intravenous furosemide before any fluid',
        'Oral bisphosphonate tablets',
        'Intravenous 0.9% sodium chloride rehydration, followed by an intravenous bisphosphonate',
        'Intravenous calcium gluconate',
      ],
      correctAnswer: 3,
      explanation: 'Severe symptomatic hypercalcaemia of malignancy causes dehydration through polyuria, so the first step is vigorous intravenous normal saline rehydration, followed by an intravenous bisphosphonate such as zoledronic acid (dose adjusted for renal function). Dietary restriction is ineffective. Loop diuretics before rehydration worsen volume depletion and are no longer routine. Oral bisphosphonates are poorly absorbed and too slow. Calcium gluconate treats hypocalcaemia or hyperkalaemia and would worsen the condition.',
    },
    {
      id: 'q22',
      question: 'A small round blue cell tumour is found on biopsy of a pelvic mass in a 17-year-old boy. Immunohistochemistry shows strong membranous CD99 positivity. Which further test best confirms the diagnosis of Ewing sarcoma?',
      options: [
        'FISH or RT-PCR for EWSR1 gene rearrangement',
        'Serum alkaline phosphatase',
        'Immunohistochemistry for H3.3 G34W',
        'Testing for IDH1 mutation',
        'Serum protein electrophoresis',
      ],
      correctAnswer: 0,
      explanation: 'CD99 is sensitive but not specific; it is expressed by lymphoblastic lymphoma and other round cell tumours. Demonstrating an EWSR1 rearrangement (usually EWSR1–FLI1 from t(11;22)) by FISH or RT-PCR confirms Ewing sarcoma. Alkaline phosphatase is non-specific and relates to osteosarcoma. H3.3 G34W is the marker of giant cell tumour of bone. IDH1 mutations occur in cartilage tumours. Protein electrophoresis screens for myeloma, which occurs in older adults.',
    },
    {
      id: 'q23',
      question: 'A 60-year-old woman with long-standing polyostotic Paget disease develops increasing pain and a swelling of the left humerus over 2 months. The radiograph shows a destructive lesion with cortical breach and a soft tissue mass in pagetic bone. What is the most likely diagnosis?',
      options: [
        'Simple progression of Paget disease',
        'Brown tumour',
        'Enchondroma',
        'Osteoid osteoma',
        'Secondary osteosarcoma arising in Paget disease',
      ],
      correctAnswer: 4,
      explanation: 'New, increasing pain and a soft tissue mass with cortical destruction in pagetic bone suggest sarcomatous change, most often osteosarcoma, which accounts for the second age peak of osteosarcoma and has a poor prognosis. Paget disease itself thickens and expands bone but does not breach the cortex with a soft tissue mass. Brown tumours occur in hyperparathyroidism. Enchondromas are indolent and contain chondroid calcification. Osteoid osteoma is a small lesion of young people.',
    },
    {
      id: 'q24',
      question: 'A 40-year-old man presents with sacral pain, constipation and a hard presacral mass felt on rectal examination. CT shows a destructive midline lesion of the sacrum with a large soft tissue component. How should the biopsy be obtained?',
      options: [
        'Transrectal needle biopsy through the mass',
        'Transvaginal or transperineal open biopsy through the pelvic floor',
        'Posterior image-guided core needle biopsy along the line of the planned resection',
        'Laparotomy and incisional biopsy through the peritoneum',
        'No biopsy is required; proceed directly to radiotherapy',
      ],
      correctAnswer: 2,
      explanation: 'A destructive midline sacral mass with a presacral component in an adult is typical of chordoma. Biopsy must be posterior, image-guided and in the line of the planned en bloc resection so the track can be excised. A transrectal or transperineal biopsy contaminates the rectum or pelvic floor and makes curative resection impossible without removing them. Laparotomy contaminates the peritoneal cavity. Treatment without tissue diagnosis is inappropriate because the differential includes myeloma, lymphoma and metastases.',
    },
    {
      id: 'q25',
      question: 'A 15-year-old boy at a district hospital in Nigeria presents with a large, warm, tender swelling of the proximal tibia. His parents took him to a traditional bone setter for 3 months. The radiograph shows an aggressive metaphyseal lesion with Codman triangles. MRI is not available locally. What should the district surgeon do?',
      options: [
        'Incise the swelling to drain presumed pus and start antibiotics',
        'Take a chest radiograph, splint the limb, give analgesia and refer urgently with images to the regional tumour team without performing a biopsy',
        'Perform an open biopsy immediately to avoid further delay',
        'Perform a below-knee amputation at the district hospital',
        'Apply a plaster cast and review in three months',
      ],
      correctAnswer: 1,
      explanation: 'The lesion is probably osteosarcoma. The district surgeon should obtain a chest radiograph, protect the limb against fracture, relieve pain and refer urgently, sending images, without incising or biopsying, because a poorly planned biopsy can cost the limb. Incision and drainage contaminates tissues. A local open biopsy should be planned by the treating team. Amputation without diagnosis, staging or chemotherapy is inappropriate and below-knee level would not clear a proximal tibial tumour. Casting delays treatment.',
    },
  ],
};

export default article;
