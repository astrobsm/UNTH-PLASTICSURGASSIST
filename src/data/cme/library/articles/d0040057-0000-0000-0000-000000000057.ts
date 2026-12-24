import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Retroperitoneal Tumours: Diagnosis and Surgical Management`,

  overview: `A primary retroperitoneal tumour is a mass that arises within the retroperitoneal space but not from one of the organs that normally live there, such as the kidney, adrenal gland, pancreas, duodenum or the ascending and descending colon. These tumours are rare, they are usually large when first seen, and most of them are malignant. Of the malignant group, soft tissue sarcomas are the most important, and among the sarcomas liposarcoma and leiomyosarcoma account for the great majority. The rest of the spectrum includes lymphoma, metastatic germ cell tumour, neurogenic tumours (schwannoma, neurofibroma, malignant peripheral nerve sheath tumour, ganglioneuroma, paraganglioma), solitary fibrous tumour, desmoid fibromatosis, teratoma and, in children, neuroblastoma and rhabdomyosarcoma.

The retroperitoneum is a large, compliant space bounded behind by the posterior abdominal wall and in front by the parietal peritoneum. A tumour can grow there for months or years, displacing bowel and kidney, before it causes pain, early satiety, leg swelling or a visible abdominal swelling. By the time the patient reaches the surgeon the mass is commonly more than 10 cm across and is in contact with several organs and major vessels. These features make the retroperitoneal tumour one of the most demanding problems in general surgical oncology: the diagnosis depends on careful cross-sectional imaging and, often, an image-guided core biopsy; the treatment of the commonest malignant types depends on a single, well-planned, complete en bloc resection at the first operation; and the outcome is decided to a large extent by what happens in that first operation.

Two errors cause most of the harm. The first is to operate on a retroperitoneal mass without a diagnosis or a plan, enucleating or "shelling out" a liposarcoma through its pseudocapsule, which almost guarantees local recurrence. The second is to operate at all on a tumour that should not be resected first: lymphoma, metastatic testicular germ cell tumour and, at the other extreme, an unsuspected phaeochromocytoma or paraganglioma, whose handling under anaesthesia without alpha-blockade can be fatal. Both errors are avoided by a simple discipline: treat every retroperitoneal mass as a possible sarcoma until proved otherwise, image it properly, think through the differential diagnosis, measure the right tumour markers and hormones, obtain a percutaneous core biopsy where it will change management, and discuss the patient in a multidisciplinary team before the first incision.

In Nigeria and much of West Africa the problem is compounded by late presentation, limited access to CT and MRI, few soft tissue pathologists with immunohistochemistry and molecular testing, and limited radiotherapy capacity. Published Nigerian experience consists of small single-centre case series and case reports, which describe large tumours, frequent incomplete resection and high recurrence; reliable population incidence figures for the region are not available. This lecture covers the anatomy of the retroperitoneum, the classification and pathology of retroperitoneal tumours, the clinical presentation, a structured approach to imaging and biopsy, staging and prognostic tools, the principles and conduct of surgery, the role of radiotherapy and systemic therapy, the management of recurrence, special groups, and practical adaptation in resource-limited hospitals. Neighbouring library articles cover adrenal, renal, pancreatic and testicular tumours in their own right; here they are discussed only as differential diagnoses of a retroperitoneal mass.`,

  learningObjectives: [
    `Describe the boundaries, compartments and contents of the retroperitoneum and explain why tumours there reach a large size before presentation.`,
    `Classify primary retroperitoneal tumours by tissue of origin and behaviour, and list the commonest histological types of retroperitoneal sarcoma with their molecular and biological features.`,
    `Construct a differential diagnosis of a retroperitoneal mass and select the tumour markers, hormone tests and imaging that distinguish sarcoma from lymphoma, germ cell tumour, neurogenic tumour, adrenal and renal masses.`,
    `Explain the indications for and technique of percutaneous image-guided core needle biopsy, and why open or laparoscopic biopsy and enucleation are harmful.`,
    `Stage retroperitoneal sarcoma using the FNCLCC grade and the AJCC 8th edition system, and use prognostic nomograms to counsel patients.`,
    `Plan and describe the principles of complete en bloc (extended or compartmental) resection, including preoperative work-up, adjacent organ and vascular resection, and the meaning of R0, R1 and R2 margins.`,
    `Summarise the evidence for preoperative radiotherapy (including the STRASS trial) and for systemic therapy in retroperitoneal sarcoma by histological subtype.`,
    `Outline follow-up, the management of local recurrence and metastatic disease, and adaptations for children, pregnant women, the elderly and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `The term **retroperitoneal tumour** is used in two ways. In its broad sense it includes any mass in the retroperitoneal space, including tumours of the kidney, adrenal, pancreas and ureter, and enlarged lymph nodes. In the surgical oncology sense used in this lecture, a **primary retroperitoneal tumour** is one that arises from the connective tissue, fat, muscle, vessels, nerves, lymphatics or embryonic remnants of the space, and not from a retroperitoneal organ. The distinction matters, because organ-based tumours are managed according to the organ of origin, while primary retroperitoneal tumours, most of which are sarcomas, follow sarcoma principles.

Key definitions used throughout:

- **Soft tissue sarcoma:** a malignant tumour of mesenchymal origin. More than 50 histological subtypes are recognised by the WHO classification.
- **Retroperitoneal sarcoma (RPS):** a soft tissue sarcoma arising in the retroperitoneum. Pelvic and extraperitoneal pelvic sarcomas are often grouped with it.
- **En bloc resection:** removal of the tumour together with adjacent organs or tissues in one piece, without cutting into the tumour.
- **Extended or compartmental resection:** en bloc resection that deliberately includes uninvolved contiguous organs (for example kidney, colon, psoas fascia) to obtain a margin of normal tissue around a tumour with no true capsule.
- **R0, R1 and R2 resection:** microscopically clear margins, microscopically involved margins, and macroscopic residual tumour respectively.`,
      subsections: [
        {
          title: `How common are retroperitoneal tumours?`,
          content: `Soft tissue sarcomas make up about 1% of adult cancers. Roughly 10–15% of soft tissue sarcomas arise in the retroperitoneum, which gives an incidence of retroperitoneal sarcoma in the order of 0.3–0.5 per 100,000 people per year in Western registries. A general surgeon outside a specialist centre may therefore see only a handful in a career, which is the main argument for referral to a centre with experience.

Several general patterns are well established:

- About 70–80% of primary retroperitoneal tumours in adults are malignant, and sarcomas are the largest malignant group. Lymphoma, which commonly presents as a retroperitoneal nodal mass, is in fact more common than sarcoma overall, but it is usually not classified as a primary retroperitoneal tumour because it arises in lymph nodes.
- Retroperitoneal sarcoma peaks in the fifth and sixth decades, with a roughly equal sex ratio. Leiomyosarcoma of the inferior vena cava is more common in women.
- In children, retroperitoneal masses are dominated by neuroblastoma, Wilms tumour (a renal tumour, but a retroperitoneal mass clinically), teratoma, rhabdomyosarcoma and, in Africa, abdominal Burkitt lymphoma.
- Benign primary tumours (schwannoma, neurofibroma, lipoma, ganglioneuroma, paraganglioma, lymphangioma, mature teratoma) make up the remaining 20–30% in adults. A truly benign retroperitoneal lipoma is rare, and a fatty retroperitoneal mass in an adult should be treated as a well-differentiated liposarcoma until proved otherwise.`,
        },
        {
          title: `The West African picture`,
          content: `Data from Nigeria and West Africa are limited to small hospital-based case series and case reports. These consistently describe late presentation with very large tumours, a high proportion of patients presenting with weight loss and abdominal distension, frequent incomplete resection, limited access to immunohistochemistry so that many tumours are reported only as "spindle cell sarcoma" or "round cell tumour", and high rates of recurrence and loss to follow-up. No reliable regional incidence figures exist, and it would be wrong to quote one.

Several local factors shape practice:

- **Competing diagnoses are common.** Tuberculous lymphadenitis and psoas abscess, HIV-related lymphoma, Burkitt lymphoma in children and retroperitoneal lymph node metastases from testicular or gynaecological cancers can all mimic a primary tumour.
- **Imaging access is uneven.** Ultrasound is widely available, CT is available in most teaching hospitals but is paid for out of pocket, and MRI is scarce.
- **Pathology capacity is the rate-limiting step.** Molecular confirmation of MDM2 amplification, which defines well-differentiated and dedifferentiated liposarcoma, is not routinely available in most Nigerian centres, and specimens may need to be sent abroad.
- **Radiotherapy and chemotherapy access is limited,** so surgery carries even more of the burden of cure than it does in high-income settings.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Retroperitoneum`,
      content: `The retroperitoneum is the space between the parietal peritoneum in front and the transversalis fascia, posterior abdominal wall muscles and spine behind. It extends from the diaphragm above to the pelvic brim (and, as the extraperitoneal pelvic space, into the pelvis) below. Laterally it is continuous with the extraperitoneal fat of the flank.

It contains:

- **Organs:** kidneys, ureters, adrenal glands, pancreas (except part of the tail), second to fourth parts of the duodenum, ascending and descending colon (secondarily retroperitoneal).
- **Great vessels:** abdominal aorta and its branches, inferior vena cava (IVC) and its tributaries, including the renal and gonadal veins.
- **Lymphatics:** para-aortic, paracaval and iliac lymph nodes, the cisterna chyli and the start of the thoracic duct.
- **Nerves:** the lumbar plexus within the psoas, giving the femoral, obturator, genitofemoral, ilioinguinal, iliohypogastric and lateral femoral cutaneous nerves; the sympathetic chains; and the coeliac, superior mesenteric and hypogastric autonomic plexuses.
- **Muscles:** psoas major, quadratus lumborum, iliacus and the posterior part of the diaphragm.
- **Fat and connective tissue,** together with embryonic remnants of the urogenital ridge and neural crest.

Each of these tissues can give rise to a tumour, which explains the wide differential diagnosis.`,
      subsections: [
        {
          title: `Compartments and fascial planes`,
          content: `The renal (Gerota) fascia divides the retroperitoneum into three compartments, which help to localise a mass on imaging:

| Compartment | Boundaries | Main contents |
| --- | --- | --- |
| Anterior pararenal space | Between the posterior parietal peritoneum and the anterior renal fascia | Pancreas, duodenum, ascending and descending colon |
| Perirenal space | Within the anterior and posterior renal fascia | Kidney, adrenal, renal vessels, perirenal fat |
| Posterior pararenal space | Between the posterior renal fascia and the transversalis fascia | Fat only; continuous with the flank |
| Great vessel space | Around the aorta and IVC, between the perirenal spaces | Aorta, IVC, para-aortic nodes, sympathetic chain, cisterna chyli |
| Psoas and iliac compartment | Within the fascia of psoas and iliacus | Lumbar plexus, femoral nerve |

Primary sarcomas, particularly liposarcomas, often fill several compartments and grow along fat planes, wrapping around the kidney and colon. Neurogenic tumours characteristically sit in the paravertebral region along nerve roots or the sympathetic chain, and may extend through an intervertebral foramen as a "dumb-bell" tumour.`,
        },
        {
          title: `Why the tumours present late and large`,
          content: `Three anatomical facts explain late presentation. First, the space is distensible and filled with mobile fat and bowel that move out of the way. Second, there is no sensitive organ capsule to stretch and cause early pain, unlike the liver or kidney. Third, the posterior abdominal wall is deep to the bowel, so a mass is not palpable until it is large, especially in an obese patient.

When symptoms appear, they follow the structures being compressed:

| Structure compressed or invaded | Clinical effect |
| --- | --- |
| Stomach and bowel | Early satiety, nausea, vomiting, constipation, rarely obstruction |
| IVC and iliac veins | Bilateral leg oedema, varicocele (especially a right-sided or non-collapsing varicocele), DVT |
| Ureter | Hydronephrosis, flank pain, renal impairment if bilateral |
| Lumbar plexus and femoral nerve | Thigh pain, quadriceps weakness, paraesthesia, reduced knee jerk |
| Psoas | Fixed flexion of the hip, pain on extension |
| Spinal canal (dumb-bell tumour) | Back pain, radiculopathy, cord or cauda equina compression |
| Diaphragm | Breathlessness |`,
        },
      ],
    },
    {
      title: `Classification and Pathology`,
      content: `Retroperitoneal tumours are classified by tissue of origin and by biological behaviour. A practical surgical classification is shown below.

| Origin | Benign | Malignant |
| --- | --- | --- |
| Adipose | Lipoma (rare), myelolipoma (usually adrenal), hibernoma | Well-differentiated liposarcoma, dedifferentiated liposarcoma, myxoid and pleomorphic liposarcoma (rare here) |
| Smooth muscle | Leiomyoma | Leiomyosarcoma, including IVC leiomyosarcoma |
| Fibroblastic | Desmoid fibromatosis (locally aggressive, does not metastasise), solitary fibrous tumour (mostly benign) | Malignant solitary fibrous tumour, fibrosarcoma, undifferentiated pleomorphic sarcoma |
| Nerve sheath | Schwannoma, neurofibroma | Malignant peripheral nerve sheath tumour (MPNST) |
| Sympathetic nervous system | Ganglioneuroma, paraganglioma (most) | Neuroblastoma, ganglioneuroblastoma, malignant paraganglioma |
| Vascular and lymphatic | Haemangioma, lymphangioma (cystic) | Angiosarcoma |
| Germ cell and embryonic | Mature teratoma | Immature teratoma, extragonadal germ cell tumour |
| Lymphoid | Castleman disease | Lymphoma (Hodgkin and non-Hodgkin) |
| Other | Retroperitoneal fibrosis (not a tumour, but a mimic) | Rhabdomyosarcoma (children), Ewing sarcoma, synovial sarcoma |

Metastatic disease to retroperitoneal nodes, especially from testicular germ cell tumours, cervical, endometrial and ovarian cancer, melanoma and renal cancer, must always be considered.`,
      subsections: [
        {
          title: `Retroperitoneal sarcoma subtypes`,
          content: `The histological subtype drives the biology, the pattern of failure and the choice of treatment. In large specialist series the distribution is approximately as follows:

| Subtype | Approximate share of RPS | Key biology | Main pattern of failure |
| --- | --- | --- | --- |
| Well-differentiated liposarcoma (WDLPS) | About a quarter to a third | MDM2 and CDK4 amplification (12q13–15); low grade; does not metastasise | Local recurrence, sometimes with dedifferentiation |
| Dedifferentiated liposarcoma (DDLPS) | About a quarter to a third | MDM2 amplification with a non-lipogenic high-grade component | Local recurrence first; distant spread in a minority |
| Leiomyosarcoma (LMS) | About a fifth | Smooth muscle markers (desmin, SMA, caldesmon); often arises from veins | Distant metastasis to lung and liver |
| Solitary fibrous tumour | Small minority | NAB2–STAT6 fusion; STAT6 nuclear staining | Usually indolent; late recurrence possible; rarely hypoglycaemia |
| MPNST | Small minority | Arises from nerve or neurofibroma; associated with NF1 | Local and distant; poor prognosis |
| Undifferentiated pleomorphic sarcoma and others | Remainder | Diagnosis of exclusion | Local and distant |

Together liposarcoma (well and dedifferentiated) makes up about half to two thirds of all RPS, and leiomyosarcoma is the second commonest type. This split is the single most useful fact in the subject, because liposarcoma kills mainly by local recurrence (so the operation matters most), whereas leiomyosarcoma kills mainly by distant metastasis (so systemic therapy has a larger role).`,
        },
        {
          title: `Grading: the FNCLCC system`,
          content: `Grade is the most powerful single prognostic factor in sarcoma. The French Federation of Cancer Centres (FNCLCC) system is used worldwide and scores three features:

| Feature | Score 1 | Score 2 | Score 3 |
| --- | --- | --- | --- |
| Tumour differentiation | Closely resembles normal adult mesenchymal tissue | Histological typing is certain | Embryonal, undifferentiated or uncertain type |
| Mitotic count (per 10 high-power fields) | 0–9 | 10–19 | 20 or more |
| Tumour necrosis | None (scored 0) | Less than 50% (scored 1) | 50% or more (scored 2) |

The total gives the grade: a score of 2–3 is grade 1, 4–5 is grade 2, and 6–8 is grade 3 (high grade). Note that necrosis is scored from zero to two, not from one to three, and that well-differentiated liposarcoma is by definition low grade. Grading requires adequate tissue and may be underestimated on a core biopsy, particularly in heterogeneous liposarcomas where the dedifferentiated component may be missed by the needle.`,
        },
        {
          title: `Molecular pathology in practice`,
          content: `Modern sarcoma diagnosis relies on immunohistochemistry and molecular tests to confirm the subtype:

- **MDM2 amplification** (by fluorescence in situ hybridisation) distinguishes WDLPS and DDLPS from benign lipoma and from other high-grade sarcomas. A "lipoma" in the retroperitoneum that shows MDM2 amplification is a WDLPS.
- **STAT6** nuclear staining identifies solitary fibrous tumour.
- **Desmin, h-caldesmon and smooth muscle actin** support leiomyosarcoma.
- **S100 and SOX10** support a nerve sheath tumour; loss of H3K27me3 supports MPNST.
- **Nuclear beta-catenin** supports desmoid fibromatosis.
- **CD117 (KIT) and DOG1** identify gastrointestinal stromal tumour (GIST), which may present as a retroperitoneal mass when it arises from the duodenum or is exophytic.
- **CD45, CD20, CD3 and others** identify lymphoma, and **SALL4, OCT3/4, AFP and hCG** staining support germ cell tumour.

Where these tests are not available locally, the surgeon should still obtain good-quality core tissue, fixed promptly in formalin, and arrange for it to be reviewed by a sarcoma pathologist, including by sending blocks abroad if needed. The diagnosis changes treatment so profoundly that this effort is worthwhile.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `Most patients present with a painless or vaguely uncomfortable abdominal mass or progressive abdominal distension. Many tumours, especially in centres with ready access to imaging, are discovered incidentally on an ultrasound or CT performed for another reason.

Common presenting features include:

- **Abdominal swelling or a palpable mass,** often noticed by the patient or relatives as an increase in girth, sometimes mistaken for weight gain, pregnancy or ascites.
- **Vague abdominal or back pain,** a dragging sensation, or flank pain from ureteric obstruction.
- **Early satiety, nausea and weight loss** from gastric and bowel displacement.
- **Leg swelling, varicocele or DVT** from IVC or iliac vein compression.
- **Neurological symptoms** in the thigh or leg from lumbar plexus involvement.
- **Constitutional symptoms** (fever, night sweats, weight loss) should raise suspicion of lymphoma or tuberculosis rather than sarcoma.
- **Paroxysmal symptoms** (headache, palpitations, sweating, hypertension) suggest a functioning paraganglioma.
- **Hypoglycaemia** is a rare paraneoplastic feature of large solitary fibrous tumours, which secrete insulin-like growth factor 2 (Doege–Potter syndrome).`,
      subsections: [
        {
          title: `History: questions that change management`,
          content: `A focused history aims to identify the mimics that should not be treated with primary surgery and the comorbidities that will limit a large operation.

1. Duration and rate of growth: a mass that has grown slowly over years suggests a low-grade liposarcoma or benign tumour; rapid growth over weeks suggests lymphoma, high-grade sarcoma or a germ cell tumour.
2. B symptoms (fever, drenching night sweats, loss of more than 10% of body weight): lymphoma, tuberculosis.
3. Testicular symptoms, a previous orchidopexy or undescended testis: metastatic germ cell tumour.
4. Paroxysmal headache, palpitations, sweating or hypertension: paraganglioma or phaeochromocytoma.
5. A previous excision of a "lipoma", sarcoma, melanoma or gynaecological cancer.
6. Family history and features of neurofibromatosis type 1 (café-au-lait macules, neurofibromas): MPNST.
7. Exposure to tuberculosis, HIV status, cough and contact history.
8. Functional status, cardiac and respiratory disease, renal function and anticoagulant use, which determine fitness for a multivisceral resection.`,
        },
        {
          title: `Examination`,
          content: `Examine the whole patient, not only the abdomen:

- **General:** pallor, wasting, fever, jaundice, lymphadenopathy (supraclavicular, axillary, inguinal), café-au-lait macules and neurofibromas, blood pressure.
- **Abdomen:** a large, smooth or lobulated, non-tender mass that does not move with respiration, cannot be felt above (the examining hand cannot get above it on the side of the flank), may be ballotable if it displaces the kidney, and is dull to percussion with a band of colonic resonance in front of it, a classical sign of a retroperitoneal position.
- **Testes:** every male with a retroperitoneal mass must have both testes examined; a small testicular primary can present with bulky para-aortic nodes.
- **Lower limbs:** oedema, DVT, quadriceps power, knee jerk and sensation in the femoral distribution, hip flexion deformity (psoas involvement).
- **Pelvic and rectal examination** in women and when the mass extends into the pelvis.
- **Chest:** pleural effusion or signs of lung metastasis.`,
        },
      ],
    },
    {
      title: `Differential Diagnosis of a Retroperitoneal Mass`,
      content: `Constructing the differential diagnosis is a favourite examination exercise and a vital clinical skill. The table compares the commonest entities with the features that suggest each one.

| Diagnosis | Clinical clues | Imaging clues | Key test |
| --- | --- | --- | --- |
| Well-differentiated liposarcoma | Slow growth, older adult, huge painless mass | Predominantly fatty mass with thick septa, displaces organs | Core biopsy with MDM2 FISH |
| Dedifferentiated liposarcoma | As above with a recently enlarging area | Fatty mass with a solid non-fatty nodule, or a solid mass with adjacent fat | Core biopsy of the solid component |
| Leiomyosarcoma | Leg oedema, Budd–Chiari picture if suprahepatic IVC | Solid heterogeneous mass arising from or within the IVC or renal vein | Core biopsy; CT chest for metastases |
| Lymphoma | B symptoms, lymphadenopathy, HIV, younger patient | Homogeneous soft tissue that encases but does not narrow vessels ("floating aorta") | Excision node biopsy or core biopsy with flow cytometry |
| Metastatic germ cell tumour | Young man, testicular mass | Bulky para-aortic and interaortocaval nodes at the renal hilum | AFP, beta-hCG, LDH; testicular ultrasound |
| Paraganglioma | Paroxysmal hypertension, sweating | Hypervascular mass along the aorta or sympathetic chain, often near the organ of Zuckerkandl | Plasma or urine metanephrines before any biopsy |
| Schwannoma or neurofibroma | Slow growth, paravertebral, NF1 | Well-defined, may have cystic change, may widen a foramen | MRI; biopsy if uncertain |
| Desmoid fibromatosis | Young adult, previous surgery, familial adenomatous polyposis | Infiltrative solid mass, often mesenteric | Core biopsy (beta-catenin) |
| GIST | Upper GI bleeding, anaemia | Exophytic mass attached to stomach, duodenum or small bowel | Core biopsy (CD117, DOG1) |
| Adrenal tumour | Cushingoid features, hypertension, hypokalaemia | Suprarenal mass separate from the kidney | Hormone screen |
| Renal tumour | Haematuria, flank pain | Mass arising from the kidney with a "claw sign" | CT urography; usually no biopsy |
| Tuberculous abscess or lymphadenitis | Fever, weight loss, spinal tenderness | Psoas collection, rim-enhancing necrotic nodes, vertebral destruction | Aspiration for GeneXpert, culture and histology |
| Retroperitoneal fibrosis | Back pain, renal failure, raised ESR | Plaque around the aorta below the renal arteries, medial deviation of ureters | Biopsy if atypical; IgG4 |

A useful habit is to ask four questions of every retroperitoneal mass before considering surgery: could this be lymphoma, could it be a germ cell tumour, could it be a paraganglioma, and could it be an organ-based tumour? If the answer to all four is no, the working diagnosis is sarcoma.`,
      subsections: [
        {
          title: `The "claw sign" and organ of origin`,
          content: `Deciding whether a mass arises from an organ or merely displaces it is central to the differential diagnosis and to surgical planning. On CT, the **claw sign** is present when the organ's parenchyma wraps around the edge of the mass in a beak or claw shape, indicating that the mass arises from that organ. A mass that compresses the kidney into a crescent without a claw is more likely to be extrinsic.

Other helpful signs include the **embedded organ sign** (a deformed organ embedded within the mass suggests origin from that organ), the **phantom organ sign** (the organ of origin becomes invisible because it has been replaced by the tumour) and the **prominent feeding artery sign** (a large artery feeding the mass identifies its origin, for example a gonadal artery feeding an ovarian or testicular remnant mass). None is infallible, and many large sarcomas abut several organs without a clear plane.`,
        },
      ],
    },
    {
      title: `Investigations: Laboratory and Imaging`,
      content: `Investigation has three aims: to characterise the mass and establish a diagnosis, to stage the disease, and to assess the patient's fitness for a major operation and the function of organs that may need to be removed.

Laboratory tests:

- **Full blood count, urea, electrolytes and creatinine, liver function tests, clotting screen, blood group and crossmatch.**
- **Lactate dehydrogenase (LDH),** raised in lymphoma and germ cell tumours.
- **Alpha-fetoprotein (AFP) and beta human chorionic gonadotrophin (beta-hCG)** in every young man and in any patient in whom a germ cell tumour is possible.
- **Plasma free metanephrines or 24-hour urinary fractionated metanephrines** for any mass near the adrenal, along the aorta or sympathetic chain, or in a patient with hypertension or paroxysmal symptoms. This must be done before biopsy or surgery. If the result is positive, the tumour is not biopsied: the patient is prepared with alpha-blockade (phenoxybenzamine or doxazosin) for about 1–2 weeks, with a liberal salt and fluid intake, a beta-blocker is added only after adequate alpha-blockade if tachycardia persists, and the excision is planned with an anaesthetist experienced in these tumours.
- **Hormone screen** for any adrenal mass (overnight dexamethasone suppression test, aldosterone to renin ratio in hypertensive patients).
- **HIV test,** with consent, and tuberculosis work-up when clinically indicated.
- **Urinary catecholamine metabolites** (vanillylmandelic acid and homovanillic acid) in children with a suspected neuroblastoma.`,
      subsections: [
        {
          title: `Contrast-enhanced CT: the core investigation`,
          content: `Contrast-enhanced CT of the chest, abdomen and pelvis is the standard investigation for a suspected retroperitoneal sarcoma. It shows the size, site and composition of the tumour, its relationship to organs and vessels, the state of the contralateral kidney, and the presence of lung or liver metastases.

When reading the CT, the surgeon should report systematically:

1. Size in three dimensions and the compartments occupied.
2. Composition: fat (density similar to subcutaneous fat, negative Hounsfield units), soft tissue, calcification, necrosis, cystic change and enhancement pattern.
3. In a fatty mass, any **solid non-lipomatous nodule** or area of higher density, which is the likely site of dedifferentiation and the best target for biopsy.
4. Relationship to each kidney, ureter, colon, duodenum, pancreas, spleen, liver, adrenal, psoas and diaphragm.
5. Relationship to the aorta, IVC, renal, iliac and mesenteric vessels: displacement, encasement, or intraluminal tumour.
6. Function and size of the contralateral kidney.
7. Liver, peritoneal and lung metastases.

Distinguishing a WDLPS from normal retroperitoneal fat can be difficult. Clues are asymmetry compared with the opposite side, displacement of the kidney and colon, and thick or nodular septa within the fat.`,
        },
        {
          title: `MRI, PET and other imaging`,
          content: `**MRI** is complementary rather than routine. It is useful for pelvic tumours, for tumours near the spine and neural foramina (to show a dumb-bell extension), for assessing invasion of the psoas and posterior abdominal wall muscles, for characterising the fat and myxoid components of liposarcoma, and in patients who cannot have iodinated contrast. MR venography can define IVC involvement.

**FDG PET-CT** is not required routinely. It can help to identify the most metabolically active area for biopsy in a heterogeneous tumour, to stage high-grade sarcoma, and is central in lymphoma staging.

**Functional imaging** (for example MIBG or Ga-68 DOTATATE scanning) is used when a paraganglioma or neuroblastoma is suspected.

**Renal assessment.** If nephrectomy is likely, as it often is for a liposarcoma that envelops the kidney, the function of the contralateral kidney must be documented. A DMSA or MAG3 renogram gives split function; in many Nigerian centres, a contrast CT showing a normal-sized, normally enhancing and excreting contralateral kidney, together with a normal serum creatinine and estimated GFR, is the pragmatic substitute.

**Ultrasound** is often the first test in our setting. It confirms a solid or cystic mass and hydronephrosis, but it cannot stage the tumour or plan a resection, and it should not be the only imaging before a laparotomy for a retroperitoneal mass.`,
        },
      ],
    },
    {
      title: `Tissue Diagnosis: The Role of Biopsy`,
      content: `Older teaching held that a resectable retroperitoneal mass should be removed without biopsy. Current consensus, from the Trans-Atlantic Australasian Retroperitoneal Sarcoma Working Group (TARPSWG) and the ESMO–EURACAN–GENTURIS guideline, is that **percutaneous image-guided core needle biopsy is recommended in most cases before treatment**, and is mandatory when preoperative treatment is being considered or when the imaging is not typical of liposarcoma.

The reasons are practical:

- The differential diagnosis includes lymphoma, germ cell tumour, desmoid fibromatosis, GIST and metastases, none of which should be treated by primary extended resection.
- Knowing the subtype and grade allows the team to plan the extent of resection (for example, compartmental resection for liposarcoma, vascular resection for LMS) and to consider preoperative radiotherapy or chemotherapy.
- The risk of needle tract seeding with coaxial core biopsy through the retroperitoneum is very low in published series, and biopsy does not appear to worsen survival.

A biopsy may be omitted when the imaging is unequivocally that of a WDLPS in a patient who will proceed to resection in any case, provided the multidisciplinary team agrees. This decision should be made by people experienced in sarcoma imaging.`,
      subsections: [
        {
          title: `How to biopsy a retroperitoneal mass`,
          content: `The technique matters as much as the decision.

1. Exclude a paraganglioma or phaeochromocytoma by biochemistry first. Biopsy of a functioning tumour can provoke a hypertensive crisis.
2. Use CT or ultrasound guidance, with a coaxial technique so that several cores can be taken through a single tract.
3. Use a 14–16 gauge cutting needle and take multiple cores (commonly four or more) from different regions.
4. Target the solid, enhancing or non-fatty component, avoiding necrotic and cystic areas, because this is where the highest grade is found.
5. Approach through the retroperitoneum from behind or the flank wherever possible, avoiding the peritoneal cavity and bowel, so that the tract lies in tissue that will be excised or is unlikely to matter.
6. Send cores in formalin for histology, immunohistochemistry and molecular tests; send fresh tissue in saline for flow cytometry if lymphoma is possible.
7. Record the site of the biopsy and the approach for the operating surgeon.

**Fine needle aspiration cytology** is inadequate for sarcoma diagnosis and grading, although it has a place in confirming metastatic carcinoma, tuberculosis or lymphoma in some centres.`,
        },
        {
          title: `What not to do`,
          content: `Three practices should be avoided:

- **Open or laparoscopic incisional biopsy.** This contaminates the peritoneal cavity, risks tumour spillage and sarcomatosis, and offers no diagnostic advantage over a well-performed core biopsy.
- **Exploratory laparotomy "to see".** A laparotomy without a diagnosis or plan rarely ends well: the surgeon either closes without a diagnosis or attempts an unplanned resection.
- **Enucleation or "shelling out".** Sarcomas have a pseudocapsule of compressed tumour and reactive tissue; the apparent plane runs through tumour. Enucleation leaves microscopic, and often macroscopic, disease and is a major cause of early local recurrence.

If a retroperitoneal mass is encountered unexpectedly at laparotomy (for example during an emergency operation), the correct action is usually to document the findings carefully, take a well-placed core or small biopsy only if it is safe and clearly needed, close, and refer to a team experienced in sarcoma surgery.`,
        },
      ],
    },
    {
      title: `Staging and Prognostic Assessment`,
      content: `Retroperitoneal sarcoma is staged with the AJCC 8th edition system, which for the first time gave the retroperitoneum its own chapter. Grade remains central, and size is divided into four T categories.

| Category | Definition |
| --- | --- |
| T1 | Tumour 5 cm or less in greatest dimension |
| T2 | Tumour more than 5 cm and up to 10 cm |
| T3 | Tumour more than 10 cm and up to 15 cm |
| T4 | Tumour more than 15 cm |
| N0 or N1 | No regional nodal metastasis, or regional nodal metastasis |
| M0 or M1 | No distant metastasis, or distant metastasis |

| Stage | Grouping |
| --- | --- |
| IA | T1, N0, M0, grade 1 or grade not assessable |
| IB | T2, T3 or T4, N0, M0, grade 1 or grade not assessable |
| II | T1, N0, M0, grade 2 or 3 |
| IIIA | T2, N0, M0, grade 2 or 3 |
| IIIB | T3 or T4, N0, M0, grade 2 or 3; or any T with N1, M0, any grade |
| IV | Any T, any N, M1, any grade |

Because most retroperitoneal sarcomas are more than 10 cm at presentation, the T category alone discriminates poorly between patients, and the AJCC system is widely regarded as a weak prognostic tool for RPS. Nodal metastasis is uncommon in most subtypes.`,
      subsections: [
        {
          title: `Prognostic factors and nomograms`,
          content: `The factors that consistently predict outcome after resection of primary RPS are:

| Factor | Effect |
| --- | --- |
| Histological subtype | WDLPS has the best survival but a lifelong risk of local recurrence; DDLPS and LMS have worse survival |
| FNCLCC grade | Higher grade predicts local recurrence, distant metastasis and death |
| Completeness of resection | Macroscopic residual tumour (R2) is associated with survival similar to unresected disease |
| Multifocality | Multifocal tumours, especially liposarcoma, recur more often |
| Tumour rupture or piecemeal removal | Greatly increases peritoneal sarcomatosis and local recurrence |
| Centre experience | Treatment in a high-volume sarcoma centre is associated with better local control |
| Age and performance status | Affect tolerance of treatment and overall survival |

Because the AJCC stage is crude, **nomograms** are recommended for counselling. The best known is the RPS nomogram developed by Gronchi and colleagues, which uses age, tumour size, grade, histological subtype, multifocality and completeness of resection to predict overall and disease-free survival after surgery; it is available as part of the free Sarculator application. Nomograms are tools for discussion, not decisions, and their predictions come from patients treated in Western specialist centres.`,
        },
        {
          title: `Staging investigations`,
          content: `Staging for a newly diagnosed RPS includes:

- **CT of the chest** for pulmonary metastases, which are the commonest distant site for high-grade sarcoma, particularly LMS. A chest radiograph is not adequate.
- **CT of the abdomen and pelvis** (already done for the primary) for liver metastasis and peritoneal disease.
- **Additional imaging** guided by histology: MRI of the spine for paravertebral tumours, PET-CT for selected high-grade tumours.

Regional lymph node dissection is not routinely performed for RPS because nodal involvement is rare, except in certain subtypes (for example, some rhabdomyosarcoma and epithelioid tumours).`,
        },
      ],
    },
    {
      title: `Principles of Surgical Management`,
      content: `Complete resection at the first operation is the only potentially curative treatment for primary retroperitoneal sarcoma. The first operation is the best opportunity: local recurrence is harder to remove, often multifocal, and increasingly high-grade.

The principles, as set out in the TARPSWG consensus, are:

- **Operate with a plan,** after multidisciplinary review of the imaging and histology, ideally in a centre that treats sarcoma regularly.
- **Aim for a macroscopically complete en bloc resection with a single specimen,** avoiding tumour rupture and piecemeal removal.
- **Resect adjacent organs en bloc when needed to achieve clear margins,** even when they are not obviously invaded. The organs most commonly removed are the kidney, colon, adrenal, psoas fascia or muscle, and less often the distal pancreas and spleen, part of the diaphragm or the liver.
- **Preserve critical structures when it is safe** (for example the femoral nerve, major vessels, duodenum, pancreatic head, liver hilum and spine), accepting a planned close margin there, unless they are directly invaded.
- **Tailor the extent to the histology.** Liposarcoma has ill-defined margins and merges with normal fat, so a compartmental approach that removes all retroperitoneal fat on the affected side reduces local recurrence. Leiomyosarcoma is usually well circumscribed and its risk is distant, so resection of uninvolved organs offers less benefit, while vascular resection of the vein of origin is often needed.

Retrospective series from Milan and France (Gronchi 2009; Bonvalot 2009) reported lower local recurrence after this extended approach than after simple complete resection, at the cost of moderately increased morbidity, without an increase in operative mortality. These were not randomised comparisons, and debate continues about the extent of resection for each subtype.`,
      subsections: [
        {
          title: `Margins and what "complete" means`,
          content: `Margins in retroperitoneal surgery are different from those in limb sarcoma. The tumours are large, the specimen surface is extensive, and some surfaces abut structures that cannot be removed. A wide margin of normal tissue in every direction is rarely possible.

| Resection | Definition | Practical meaning |
| --- | --- | --- |
| R0 | No tumour at any inked margin | Rarely achievable over the whole surface of a large RPS |
| R1 | Microscopic tumour at a margin | Common, often at a deliberately preserved structure; acceptable in many cases |
| R2 | Macroscopic residual tumour | Equivalent prognosis to non-operative management; should be avoided except for palliation |

The aim is therefore an **R0 or R1 resection**, and many specialist groups report them together as "macroscopically complete" resection. The surgeon should mark the critical margins on the specimen and orient it for the pathologist.

Debulking (deliberate R2) surgery is generally not recommended for primary RPS. Exceptions are carefully selected palliative operations for symptoms such as bowel obstruction, and some low-grade WDLPS recurrences in which slow growth means palliation lasts a long time.`,
        },
        {
          title: `Resectability and contraindications`,
          content: `A tumour is usually considered unresectable, or resection is not advisable, when there is:

- Extensive involvement of the superior mesenteric artery or vein root, the coeliac axis or the portal vein.
- Involvement of the spinal cord or extensive vertebral body invasion.
- Peritoneal sarcomatosis, or widespread distant metastases (unless resection is for symptom control, or in selected low-volume lung metastases).
- Encasement of both kidneys or a solitary kidney that cannot be preserved, unless dialysis is acceptable to the patient.
- Comorbidity that makes a multivisceral operation unsafe.

Involvement of the aorta or IVC, the kidney, colon, psoas or diaphragm is not in itself a contraindication; these structures can be resected and, where needed, reconstructed. Assessment of resectability is one of the main reasons to have the CT reviewed in a multidisciplinary meeting.`,
        },
      ],
    },
    {
      title: `Conduct of the Operation`,
      content: `An extended retroperitoneal resection is a major operation. Preparation is as important as technique.

Preoperative preparation:

- **Multidisciplinary discussion** with radiology, pathology, oncology and, when needed, urology, vascular and hepatobiliary surgery.
- **Informed consent** that explains the probable organ resections (often nephrectomy and colectomy), the possibility of a stoma, vascular resection, nerve damage and leg weakness, the risk of bleeding and blood transfusion, prolonged hospital stay, and the realistic risk of recurrence.
- **Optimisation:** correction of anaemia, nutrition support for the cachectic patient, control of diabetes and hypertension, physiotherapy.
- **Renal function** of the contralateral kidney documented.
- **Bowel preparation** when colonic resection is likely, according to local protocol.
- **Blood products:** crossmatch generously (at least four to six units for a large tumour, more if vascular resection is planned) and ensure plasma and platelets are available. Blood availability is a genuine constraint in Nigerian hospitals and must be confirmed before starting.
- **Thromboprophylaxis** with mechanical methods and low molecular weight heparin, continued after surgery according to risk.
- **Ureteric stents** may be placed preoperatively to help identify ureters displaced by the tumour.
- **Critical care bed** booked for the immediate postoperative period.`,
      subsections: [
        {
          title: `Incision and exposure`,
          content: `A long midline laparotomy, extended from xiphisternum to pubis, gives access to most retroperitoneal tumours. Other incisions are useful in particular situations:

- **Thoracoabdominal incision** through the eighth to tenth intercostal space for upper retroperitoneal tumours involving the diaphragm, liver, adrenal or suprarenal IVC.
- **Bilateral subcostal (rooftop) incision** with a midline extension for upper abdominal tumours crossing the midline.
- **Additional groin incision** for tumours extending under the inguinal ligament along the psoas or femoral sheath.

A fixed self-retaining retractor and good lighting are essential. Exposure is obtained by mobilising the colon medially (the right colon and duodenum by the Cattell–Braasch manoeuvre, the left colon and spleen by a left medial visceral rotation, or Mattox manoeuvre), which brings the retroperitoneum and great vessels into view.`,
        },
        {
          title: `Sequence of dissection`,
          content: `There is no single correct sequence, but these steps are commonly followed:

1. Perform a full laparotomy to exclude peritoneal and liver metastases that would change the plan.
2. Identify and control the major vessels early: the aorta and IVC above and below the tumour, the renal vessels and the iliac vessels. Proximal and distal control is the key to safety in bleeding.
3. Divide the tissue planes outside the tumour, including the colon and its mesentery, kidney and adrenal within Gerota fascia, and psoas fascia or muscle as planned, so that the tumour remains covered by normal tissue.
4. Protect, dissect and preserve the critical structures, such as the femoral nerve, the duodenum and the superior mesenteric vessels, accepting a close margin there.
5. Ligate the renal artery before the vein when nephrectomy is part of the resection.
6. Remove the tumour as one specimen, handling it gently to avoid rupture; if rupture occurs, record it, wash the cavity and inform the multidisciplinary team, because it changes prognosis.
7. Mark the margins with sutures or clips, and place clips in the tumour bed to guide any later radiotherapy.
8. Restore bowel continuity or create a stoma as appropriate, and consider an omental flap to fill the cavity and separate bowel from the tumour bed.`,
        },
        {
          title: `Vascular resection and reconstruction`,
          content: `Vascular involvement is particularly common in leiomyosarcoma, which frequently arises from the IVC, renal vein or iliac veins.

| Situation | Options |
| --- | --- |
| Infrarenal IVC occluded by tumour with established collaterals | Resection and ligation without reconstruction is often tolerated |
| Infrarenal IVC patent, tumour involving a segment | Partial resection with primary repair or patch, or segmental replacement with a ringed PTFE graft |
| Suprarenal IVC or renal vein confluence | Reconstruction usually required, with reimplantation of the remaining renal vein if one kidney is removed |
| Retrohepatic or suprahepatic IVC | Requires total vascular exclusion or cardiopulmonary bypass; specialist centres only |
| Aortic or iliac artery encasement | Resection with prosthetic graft replacement |

The left renal vein can be ligated close to the IVC if the gonadal, adrenal and lumbar collaterals are preserved, because they drain the left kidney; the right renal vein has no such collaterals. Vascular resections are associated with more bleeding and graft complications and should be planned, not improvised.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `Patients should be cared for in a high-dependency or intensive care setting for the first night or longer. Priorities are haemodynamic stability, correction of coagulopathy and hypothermia, fluid balance, renal function (especially after nephrectomy), analgesia (epidural or wound catheters where available), early mobilisation and early enteral feeding.

Major complications after extended retroperitoneal resection occur in a substantial minority of patients in specialist series, and the operative mortality is low but not negligible.

| Complication | Notes and management |
| --- | --- |
| Haemorrhage | Usually from lumbar veins, the IVC or the tumour bed; return to theatre if ongoing |
| Anastomotic leak | Colonic or small bowel anastomosis; source control, drainage, stoma |
| Pancreatic fistula | After distal pancreatectomy; drain and manage conservatively in most cases |
| Acute kidney injury | Common after nephrectomy with large blood loss; avoid nephrotoxins, monitor creatinine and urine output |
| Ureteric injury or leak | Prevented by identification and stenting; managed by stenting or repair |
| Chylous ascites | From disruption of the cisterna chyli or para-aortic lymphatics; low-fat diet with medium-chain triglycerides, drainage, rarely surgery |
| Lymphocele | May need drainage |
| Femoral nerve deficit | From resection or traction; quadriceps weakness, needs physiotherapy and sometimes a knee brace |
| Venous thromboembolism | Prophylaxis is mandatory; consider extended prophylaxis |
| Leg oedema | After IVC or iliac vein ligation; compression and elevation |
| Surgical site infection and dehiscence | Common in malnourished patients with long incisions |
| Intra-abdominal collection | Image-guided drainage |`,
      subsections: [
        {
          title: `Specific organ loss consequences`,
          content: `The consequences of the organs removed should be explained before surgery and managed after it:

- **Nephrectomy:** a modest permanent reduction in GFR; avoid nephrotoxic drugs including non-steroidal anti-inflammatory drugs and dose-adjust others; monitor blood pressure and renal function long term.
- **Splenectomy:** vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus (ideally at least two weeks before an elective splenectomy, or after recovery), and education about overwhelming post-splenectomy infection and malaria risk in endemic areas.
- **Adrenalectomy:** unilateral adrenalectomy is usually well tolerated, but be alert to adrenal insufficiency if the opposite gland is suppressed or removed.
- **Psoas and femoral nerve resection:** weakness of hip flexion and knee extension, with risk of falls; physiotherapy and walking aids.
- **Colectomy with stoma:** stoma care and plans for reversal.`,
        },
      ],
    },
    {
      title: `Radiotherapy and Systemic Therapy`,
      content: `Surgery is the cornerstone, but radiotherapy and systemic treatment have defined, and growing, roles that depend on histological subtype.

**Radiotherapy.** Postoperative radiotherapy to the retroperitoneum is limited by the tolerance of the small bowel, kidney, liver and spinal cord, which fill the tumour bed once the tumour is removed, and it is generally discouraged. Preoperative radiotherapy has theoretical advantages: the tumour displaces bowel out of the field, the target is well defined, and lower doses are needed.

The **EORTC STRASS trial** (Bonvalot and colleagues, 2020) randomised 266 patients with primary resectable RPS to preoperative radiotherapy (50.4 Gy in 28 fractions) followed by surgery, or surgery alone. Preoperative radiotherapy did not improve abdominal recurrence-free survival overall. In an exploratory analysis, there was a signal of benefit for liposarcoma, particularly well-differentiated and low-grade dedifferentiated liposarcoma, but not for leiomyosarcoma or high-grade tumours. Current practice therefore is:

- Preoperative radiotherapy is **not standard for all RPS**.
- It may be considered, after multidisciplinary discussion, for selected liposarcomas at high risk of local recurrence where margins are expected to be close.
- Intraoperative radiotherapy and postoperative brachytherapy are used in a few centres but are not standard.`,
      subsections: [
        {
          title: `Chemotherapy and targeted therapy`,
          content: `Soft tissue sarcomas are only moderately chemosensitive, and the benefit of adjuvant chemotherapy after resection of RPS is unproven. Chemosensitivity differs by subtype:

| Subtype | Chemosensitivity and agents commonly used |
| --- | --- |
| WDLPS | Chemoresistant; surgery is the treatment |
| DDLPS | Modest response to doxorubicin-based regimens; trabectedin and eribulin are options in advanced disease |
| LMS | Moderately sensitive; doxorubicin with or without dacarbazine or trabectedin, gemcitabine with docetaxel |
| Solitary fibrous tumour | Antiangiogenic agents (for example pazopanib) in advanced disease |
| Desmoid fibromatosis | Active surveillance first; for progressive or symptomatic disease, sorafenib, the gamma-secretase inhibitor nirogacestat or low-dose methotrexate with vinblastine; NSAIDs and hormonal agents have weak evidence |
| Lymphoma and germ cell tumour | Highly chemosensitive; chemotherapy is the primary treatment and surgery is reserved for residual masses after treatment |

The standard first-line regimen for advanced soft tissue sarcoma is doxorubicin 75 mg/m² intravenously every 3 weeks, with attention to the cumulative cardiotoxic dose (a lifetime total commonly capped at 450–550 mg/m², lower with other cardiac risk factors) and baseline echocardiography. Combination with ifosfamide increases response rates at the cost of toxicity. Regimens and doses differ between guidelines and should be set by the oncologist.

**Neoadjuvant chemotherapy** may be considered for high-grade DDLPS and LMS at high risk of distant failure, or to downsize a borderline resectable tumour; the STRASS 2 trial was designed to address this question, and outside trials this remains individualised.`,
        },
      ],
    },
    {
      title: `Follow-up, Recurrence and Metastatic Disease`,
      content: `Recurrence after resection of RPS is common and may occur late, particularly for liposarcoma, which can recur more than 10 years after the first operation. Follow-up must be prolonged and imaging based, because recurrence is usually asymptomatic until it is large.

A commonly used schedule (adapted from ESMO and TARPSWG guidance) is:

| Tumour | Years 1–2 or 1–3 | Years 3–5 | After 5 years |
| --- | --- | --- | --- |
| High-grade (grade 2–3) | CT chest, abdomen and pelvis every 3–6 months | Every 6 months | Annually, lifelong for liposarcoma |
| Low-grade (grade 1, including WDLPS) | Every 6 months | Every 6 months | Annually, lifelong |

Clinical examination alone will miss most recurrences. In resource-limited settings, ultrasound of the abdomen may be used between CT scans, but it is less sensitive for small recurrences.`,
      subsections: [
        {
          title: `Patterns of failure`,
          content: `Patterns of failure differ sharply by histology, and this guides both follow-up and treatment:

| Subtype | Local recurrence | Distant metastasis |
| --- | --- | --- |
| WDLPS | High, often late | Very rare |
| DDLPS | High, often early | Minority, increases with grade |
| LMS | Lower | High, mainly lung and liver |
| Solitary fibrous tumour | Low to moderate, can be very late | Low to moderate |

For liposarcoma, death usually follows uncontrolled local disease, with bowel obstruction, cachexia and malnutrition. For LMS, death usually follows metastatic disease.`,
        },
        {
          title: `Managing local recurrence`,
          content: `The management of recurrent RPS is individualised and guided by the TARPSWG recommendations on recurrence:

- **Re-resection** is the main treatment for a localised, resectable recurrence, especially of WDLPS and low-grade DDLPS, and can achieve long survival.
- **Growth rate matters.** A rapidly growing recurrence of liposarcoma predicts poor outcome after surgery; Park and colleagues found that a local recurrence growth rate of less than 0.9 cm per month identified patients who benefited from re-resection. A short period of observation with repeat imaging can help to select patients.
- **Multifocal recurrence or peritoneal sarcomatosis** is rarely curable by surgery; systemic therapy and supportive care are more appropriate.
- **Palliative resection** may help a patient with bowel obstruction or pain from a slow-growing tumour.
- Each successive recurrence tends to come sooner, to be more extensive and to contain more high-grade tissue, so the chance of complete resection falls.`,
        },
        {
          title: `Metastatic disease`,
          content: `Metastatic RPS is generally incurable, and treatment is palliative systemic therapy chosen by subtype, together with supportive care. Selected patients with a small number of lung metastases after a long disease-free interval, particularly with LMS, may benefit from metastasectomy or stereotactic radiotherapy. Patients should be offered early referral to palliative care, with attention to pain, nutrition, bowel obstruction and psychological support.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Retroperitoneal tumours occur at all ages, and the differential diagnosis and management change considerably in children, during pregnancy and in the elderly.`,
      subsections: [
        {
          title: `Children`,
          content: `A retroperitoneal mass in a child is managed by a paediatric surgical oncology team, and the commonest diagnoses differ completely from those in adults:

| Diagnosis | Typical age | Distinguishing features |
| --- | --- | --- |
| Neuroblastoma | Usually under 5 years | Crosses the midline, encases vessels, calcification in most; raised urinary VMA and HVA; may present with periorbital bruising or opsoclonus–myoclonus |
| Wilms tumour | 1–5 years | Arises from the kidney (claw sign), displaces vessels, rarely calcifies, may extend into the renal vein and IVC |
| Teratoma | Infancy and early childhood | Fat, calcification and teeth or bone; AFP may be raised |
| Rhabdomyosarcoma | Any age in childhood | Solid, may arise from the genitourinary tract |
| Burkitt lymphoma | Peak about 4–7 years in endemic Africa | Rapid growth, abdominal or jaw mass, very high LDH |

Most malignant tumours in children are treated with chemotherapy before or after surgery according to paediatric protocols, and an upfront extended resection of the adult sarcoma type is rarely appropriate. The approach to tissue diagnosis differs by tumour:

- **Neuroblastoma, rhabdomyosarcoma, lymphoma and germ cell tumours:** tissue is obtained first (core or open biopsy, bone marrow sampling, or the markers and catecholamine metabolites), because treatment depends on histology and biology.
- **Typical Wilms tumour:** biopsy is usually avoided. In the SIOP approach, used widely in Europe and Africa, preoperative chemotherapy is started on the clinical and imaging diagnosis and nephrectomy follows; in the COG approach, upfront nephrectomy is performed without biopsy where safe. A percutaneous biopsy is kept for atypical features, such as age over 6 years or unusual imaging, and an open biopsy upstages the tumour because it spills cells.`,
        },
        {
          title: `Pregnancy`,
          content: `Retroperitoneal tumours are occasionally discovered during pregnancy, often on an obstetric ultrasound. Management is individualised by a multidisciplinary team including obstetricians. MRI without gadolinium is the preferred imaging. Percutaneous core biopsy can be performed safely with ultrasound guidance. A paraganglioma must be excluded biochemically, because an undiagnosed functioning tumour carries a high risk of maternal and fetal death during labour or anaesthesia. Surgery for a low-grade tumour can often be deferred until after delivery; a high-grade or rapidly growing tumour may need surgery in the second trimester, or delivery followed by surgery, depending on gestation.`,
        },
        {
          title: `The elderly and frail`,
          content: `Many patients with RPS are in their seventh or eighth decade. Age alone is not a contraindication to resection, but frailty, cardiorespiratory disease and renal impairment increase the risk of extended multivisceral surgery. Formal frailty and functional assessment, nutritional optimisation, and candid discussion of goals are essential. For a slow-growing WDLPS in a frail elderly patient, observation with periodic imaging, or a limited operation aimed at symptom relief, may serve the patient better than a large curative operation.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on RPS comes from high-volume Western centres with full radiology, pathology, intensive care and oncology services. Surgeons in Nigeria must apply the principles with the resources available, without abandoning them.

Practical recommendations:

- **Do not rush to theatre.** The mass has usually been there for months; a further two or three weeks spent on a proper CT, tumour markers, metanephrines where indicated and a core biopsy is time well spent.
- **Make the CT count.** Request a contrast-enhanced CT of chest, abdomen and pelvis in one sitting, with the reporting checklist given earlier. If cost is a barrier, prioritise the abdomen and pelvis with contrast and a chest CT over repeated ultrasounds.
- **Get tissue that can be tested.** Take adequate cores, fix them properly, and build links with a regional or international pathology service that can perform immunohistochemistry and MDM2 testing.
- **Exclude treatable mimics.** Lymphoma, tuberculosis and testicular germ cell tumours are common in our population and are curable without extended surgery.
- **Plan blood and critical care.** Confirm blood availability, ideally with relatives' donation arranged in advance, and secure an ICU or high-dependency bed before starting.
- **Operate as a team.** Involve urology, vascular or hepatobiliary colleagues when needed, and consider referral to a centre with experience in retroperitoneal surgery.
- **Avoid enucleation,** even when the apparent plane is tempting and blood is short. An incomplete first operation in a liposarcoma converts a curable disease into an incurable one.
- **Document everything** in the operation note: organs removed, margins at risk, rupture, residual disease and clip placement, because subsequent decisions depend on it.
- **Plan follow-up** realistically with the patient and family, including costs of imaging, and record contact details to reduce loss to follow-up.`,
      subsections: [
        {
          title: `A practical algorithm for a retroperitoneal mass`,
          content: `The following sequence summarises the approach in a district or teaching hospital:

1. History and examination, including the testes, lymph nodes, blood pressure and neurological examination of the legs.
2. Basic blood tests, LDH, AFP and beta-hCG in younger patients, HIV test, and metanephrines when the mass is adrenal, paraaortic or associated with hypertension.
3. Contrast-enhanced CT of chest, abdomen and pelvis.
4. Decide whether the mass arises from an organ (kidney, adrenal, pancreas, bowel): if so, manage as an organ tumour.
5. If lymphoma, tuberculosis or a germ cell tumour is likely, obtain tissue by core biopsy or node excision and refer for medical treatment.
6. If sarcoma is likely, perform a percutaneous core biopsy through the retroperitoneum, unless the multidisciplinary team agrees that a typical WDLPS will be resected without it.
7. Discuss in a multidisciplinary team; stage and assess fitness.
8. Plan a complete en bloc resection, with preoperative radiotherapy or chemotherapy only in selected cases.
9. Arrange long-term imaging follow-up tailored to histology and grade.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Primary retroperitoneal tumours arise from the soft tissues of the retroperitoneum, not from its organs; about 70–80% in adults are malignant and sarcomas are the main malignant group.`,
    `Liposarcoma (well-differentiated and dedifferentiated, both defined by MDM2 amplification) is the commonest retroperitoneal sarcoma, followed by leiomyosarcoma.`,
    `Tumours present late and large because the retroperitoneum is distensible and lacks pain-sensitive capsules; most exceed 10 cm at diagnosis.`,
    `Before surgery, always ask whether the mass could be lymphoma, a germ cell tumour, a paraganglioma or an organ-based tumour, because each is managed differently.`,
    `Examine the testes and measure AFP, beta-hCG and LDH in young men, and measure metanephrines before biopsy or surgery of any mass that could be a paraganglioma.`,
    `Contrast-enhanced CT of chest, abdomen and pelvis is the core investigation; a solid nodule within a fatty mass suggests dedifferentiation and is the target for biopsy.`,
    `Percutaneous image-guided coaxial core needle biopsy through the retroperitoneum is safe and usually recommended; open or laparoscopic biopsy and enucleation should be avoided.`,
    `Grade (FNCLCC), subtype, completeness of resection, multifocality and tumour rupture are the main prognostic factors; nomograms such as Sarculator are better for counselling than the AJCC stage.`,
    `Macroscopically complete en bloc resection at the first operation, with adjacent organs as needed, is the only curative treatment; R2 resection gives no survival benefit.`,
    `The STRASS trial showed no overall benefit of preoperative radiotherapy for RPS; any benefit appears confined to selected liposarcomas.`,
    `Liposarcoma fails mainly locally and LMS mainly distantly, so follow-up must be lifelong imaging for liposarcoma and include the chest for LMS.`,
    `In children, neuroblastoma, Wilms tumour, teratoma and Burkitt lymphoma dominate, and treatment follows paediatric oncology protocols with chemotherapy rather than primary extended resection.`,
  ],

  examTips: [
    `When asked to discuss a retroperitoneal mass, structure the answer as: definition, anatomy, classification by tissue of origin, clinical features, investigations (laboratory, imaging, biopsy), staging, treatment by histology, follow-up and prognosis.`,
    `Always state that you would examine the testes and measure AFP, beta-hCG and LDH, and measure metanephrines before biopsy; examiners look for these safety steps.`,
    `Know the difference between liposarcoma and leiomyosarcoma in pattern of failure (local versus distant) and how this changes the extent of surgery and follow-up.`,
    `Be able to define R0, R1 and R2 resection, and to explain why "macroscopically complete" (R0 or R1) is the realistic target in RPS.`,
    `Quote the STRASS trial accurately: preoperative radiotherapy did not improve abdominal recurrence-free survival overall; an exploratory signal favoured liposarcoma.`,
    `Describe the claw sign and the "floating aorta" sign of lymphoma, and the classical CT feature of a nodular non-fatty component in a liposarcoma.`,
    `In a viva on a fatty retroperitoneal mass, never call it a "lipoma" without qualification; say it is a well-differentiated liposarcoma until proved otherwise.`,
  ],

  clinicalPearls: [
    `A fatty retroperitoneal mass that displaces the kidney and colon in an adult is a well-differentiated liposarcoma until MDM2 testing proves otherwise.`,
    `The plane that seems to separate a sarcoma from surrounding tissue is a pseudocapsule containing tumour; dissecting in it is enucleation.`,
    `A right-sided or non-collapsing varicocele in an adult man should prompt imaging of the retroperitoneum for a mass compressing the gonadal vein or IVC.`,
    `When lymphoma is likely, ask the pathologist for fresh tissue for flow cytometry at the time of biopsy; formalin-fixed cores alone can delay diagnosis.`,
    `Before planning a nephrectomy as part of an en bloc resection, document the function of the other kidney, ideally with a split-function renogram.`,
    `Leave clips in the tumour bed and mark close margins on the specimen; both guide the pathologist and any later radiotherapy.`,
    `Recurrent WDLPS can be removed repeatedly with long survival, but a rapidly growing recurrence of DDLPS rarely benefits from aggressive re-resection.`,
    `Hypoglycaemia in a patient with a huge retroperitoneal mass suggests a solitary fibrous tumour secreting IGF-2.`,
  ],

  commonMistakes: [
    `Operating on a retroperitoneal mass without contrast CT, tumour markers, metanephrines or a plan, and discovering lymphoma, a germ cell tumour or a paraganglioma on the table.`,
    `Shelling out a liposarcoma through its pseudocapsule, leaving residual disease and converting a curable tumour into recurrent disease.`,
    `Performing an open or laparoscopic incisional biopsy, which contaminates the peritoneal cavity, instead of a percutaneous retroperitoneal core biopsy.`,
    `Relying on fine needle aspiration cytology to diagnose and grade a sarcoma.`,
    `Forgetting to examine the testes of a young man with para-aortic masses.`,
    `Removing a kidney en bloc without confirming the function of the contralateral kidney.`,
    `Stopping imaging follow-up after five years in a patient with liposarcoma, whose recurrence can occur a decade or more later.`,
    `Giving routine postoperative radiotherapy to the retroperitoneal tumour bed, with high bowel toxicity and no proven benefit.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `WHO Classification of Tumours Editorial Board. Soft Tissue and Bone Tumours. WHO Classification of Tumours, 5th ed. Lyon: International Agency for Research on Cancer; 2020.`,
    `Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Trans-Atlantic RPS Working Group. Management of primary retroperitoneal sarcoma (RPS) in the adult: a consensus approach from the Trans-Atlantic RPS Working Group. Ann Surg Oncol. 2015;22(1):256–263.`,
    `Trans-Atlantic RPS Working Group. Management of recurrent retroperitoneal sarcoma (RPS) in the adult: a consensus approach from the Trans-Atlantic RPS Working Group. Ann Surg Oncol. 2016;23(11):3531–3540.`,
    `Swallow CJ, Strauss DC, Bonvalot S, et al. Management of primary retroperitoneal sarcoma (RPS) in the adult: an updated consensus approach from the Transatlantic Australasian RPS Working Group. Ann Surg Oncol. 2021;28(12):7873–7888.`,
    `Gronchi A, Miah AB, Dei Tos AP, et al. Soft tissue and visceral sarcomas: ESMO–EURACAN–GENTURIS Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(11):1348–1365.`,
    `Bonvalot S, Gronchi A, Le Péchoux C, et al. Preoperative radiotherapy plus surgery versus surgery alone for patients with primary retroperitoneal sarcoma (EORTC-62092: STRASS): a multicentre, open-label, randomised, phase 3 trial. Lancet Oncol. 2020;21(10):1366–1377.`,
    `Gronchi A, Lo Vullo S, Fiore M, et al. Aggressive surgical policies in a retrospectively reviewed single-institution case series of retroperitoneal soft tissue sarcoma patients. J Clin Oncol. 2009;27(1):24–30.`,
    `Bonvalot S, Rivoire M, Castaing M, et al. Primary retroperitoneal sarcomas: a multivariate analysis of surgical factors associated with local control. J Clin Oncol. 2009;27(1):31–37.`,
    `Gronchi A, Miceli R, Shurell E, et al. Outcome prediction in primary resected retroperitoneal soft tissue sarcoma: histology-specific overall survival and disease-free survival nomograms built on major sarcoma center data sets. J Clin Oncol. 2013;31(13):1649–1655.`,
    `Park JO, Qin LX, Prete FP, Antonescu C, Brennan MF, Singer S. Predicting outcome by growth rate of locally recurrent retroperitoneal liposarcoma: the one centimeter per month rule. Ann Surg. 2009;250(6):977–982.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Soft Tissue Sarcoma. Plymouth Meeting, PA: NCCN; current version.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old woman presents with progressive abdominal distension over 18 months. CT shows a 25 cm predominantly fatty mass in the left retroperitoneum displacing the left kidney anteriorly and the descending colon medially, with thick septa and no solid nodules. Which molecular finding on core biopsy would most strongly support the likely diagnosis?`,
      options: [
        `NAB2–STAT6 gene fusion`,
        `KIT (CD117) mutation`,
        `MDM2 gene amplification`,
        `Nuclear beta-catenin accumulation`,
        `Loss of H3K27me3 expression`,
      ],
      correctAnswer: 2,
      explanation: `A large fatty retroperitoneal mass displacing organs, with thick septa, is a well-differentiated liposarcoma until proved otherwise. WDLPS and DDLPS are defined by amplification of MDM2 (and CDK4) on chromosome 12q13–15, which distinguishes them from lipoma. NAB2–STAT6 fusion defines solitary fibrous tumour, KIT mutation characterises GIST, nuclear beta-catenin supports desmoid fibromatosis, and loss of H3K27me3 supports malignant peripheral nerve sheath tumour. None of these fits a predominantly fatty mass.`,
    },
    {
      id: 'q2',
      question: `A 24-year-old man presents with back pain and a 10 cm mass in the para-aortic region at the level of the left renal hilum on CT. He has no B symptoms. Which step should come first before any biopsy or surgical planning?`,
      options: [
        `Examination of both testes and measurement of AFP, beta-hCG and LDH`,
        `Percutaneous CT-guided core biopsy of the mass`,
        `Exploratory laparotomy with frozen section`,
        `FDG PET-CT to assess metabolic activity`,
        `MRI of the lumbar spine to exclude a dumb-bell tumour`,
      ],
      correctAnswer: 0,
      explanation: `Bulky para-aortic nodes at the renal hilum in a young man are a classical presentation of metastatic testicular germ cell tumour, which is curable with chemotherapy and should not be primarily resected. Examination of the testes, testicular ultrasound and AFP, beta-hCG and LDH come first and may make biopsy unnecessary. Core biopsy may still be needed later if markers are normal. Laparotomy is inappropriate. PET-CT and spinal MRI do not address the most important and treatable differential diagnosis.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old woman with paroxysmal headaches and labile blood pressure has a 6 cm hypervascular mass lying alongside the abdominal aorta just below the inferior mesenteric artery origin. The radiologist offers a CT-guided core biopsy tomorrow. What is the most appropriate next step?`,
      options: [
        `Proceed with the core biopsy under ultrasound guidance instead of CT`,
        `Perform fine needle aspiration cytology rather than core biopsy`,
        `Start doxorubicin chemotherapy and reassess the mass in 3 months`,
        `Measure plasma free or 24-hour urinary fractionated metanephrines first`,
        `Proceed directly to laparotomy and excision without biopsy`,
      ],
      correctAnswer: 3,
      explanation: `The symptoms and the location near the organ of Zuckerkandl suggest a functioning paraganglioma. Biopsy, including fine needle aspiration, can precipitate a catecholamine crisis, and surgery without alpha-blockade is dangerous. Biochemical testing with metanephrines must come first; if positive, the patient needs alpha-blockade, functional imaging and planned excision without biopsy. Changing the guidance modality does not reduce the risk. Chemotherapy is not indicated without a diagnosis, and immediate laparotomy without preparation could be fatal.`,
    },
    {
      id: 'q4',
      question: `A 62-year-old man has a 22 cm retroperitoneal liposarcoma enveloping the right kidney and abutting the ascending colon, with no distant disease. The contralateral kidney is normal. Which operative strategy best reflects current consensus for this primary tumour?`,
      options: [
        `Enucleation of the tumour along its pseudocapsule, preserving the kidney and colon`,
        `En bloc resection of the tumour with the right kidney, right colon and adjacent retroperitoneal fat`,
        `Incisional biopsy followed by radiotherapy alone`,
        `Debulking of the bulk of the tumour, leaving residual disease on the kidney for postoperative radiotherapy`,
        `Observation with CT every 3 months until symptoms develop`,
      ],
      correctAnswer: 1,
      explanation: `For primary retroperitoneal liposarcoma, consensus favours a macroscopically complete en bloc resection that includes contiguous organs such as the kidney and colon, even if not overtly invaded, because liposarcoma merges with surrounding fat and fails locally. Enucleation through the pseudocapsule leaves tumour behind. Debulking (R2) offers no survival benefit, and postoperative radiotherapy to the retroperitoneum is toxic. Incisional biopsy and radiotherapy alone are not curative. Observation is inappropriate for a resectable tumour in a fit patient.`,
    },
    {
      id: 'q5',
      question: `A 50-year-old woman has bilateral leg oedema. CT shows a 9 cm heterogeneous enhancing mass arising from the wall of the infrarenal inferior vena cava, with no fatty component. Core biopsy shows a spindle cell tumour positive for desmin and h-caldesmon. What is the commonest site of distant failure after resection of this tumour?`,
      options: [
        `Regional lymph nodes`,
        `Peritoneal surfaces`,
        `Bone`,
        `Brain`,
        `Lung`,
      ],
      correctAnswer: 4,
      explanation: `This is a leiomyosarcoma of the IVC, confirmed by smooth muscle markers. Leiomyosarcoma spreads haematogenously, and the lung (followed by the liver) is the commonest site of distant metastasis, which is why chest CT is part of staging and follow-up. Lymph node metastasis is uncommon in most sarcomas. Peritoneal spread is more typical of liposarcoma recurrence or tumour rupture. Bone and brain metastases occur but are much less frequent than lung metastases.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man has a 14 cm retroperitoneal mass. CT shows a homogeneous soft tissue mass that surrounds the aorta and IVC without narrowing them, lifting the aorta off the spine, together with enlarged mesenteric nodes. He has night sweats and weight loss. What is the most appropriate way to establish the diagnosis?`,
      options: [
        `Exploratory laparotomy and excision of the mass`,
        `Core biopsy with fresh tissue sent for flow cytometry, or excision of an accessible lymph node`,
        `Fine needle aspiration of the mass for cytology alone`,
        `Serum CA-125 and CEA`,
        `Diagnostic trial of antituberculous therapy`,
      ],
      correctAnswer: 1,
      explanation: `Encasement of vessels without narrowing ("floating aorta"), mesenteric nodes and B symptoms strongly suggest lymphoma. Diagnosis needs adequate tissue for histology, immunohistochemistry and flow cytometry, obtained by core biopsy or by excision of an accessible node. Laparotomy and excision are unnecessary because lymphoma is treated with chemotherapy. Fine needle aspiration alone is usually insufficient to subtype lymphoma. CA-125 and CEA do not diagnose lymphoma. A blind trial of antituberculous treatment delays diagnosis and treatment.`,
    },
    {
      id: 'q7',
      question: `A surgeon is planning a percutaneous biopsy of a large heterogeneous retroperitoneal mass thought to be a sarcoma. Which technique is most appropriate?`,
      options: [
        `A single 22 gauge fine needle aspirate through the anterior abdominal wall`,
        `Laparoscopic incisional biopsy with frozen section`,
        `A single core taken through the peritoneal cavity from the most necrotic area`,
        `Multiple 14–16 gauge coaxial cores through a retroperitoneal approach, targeting enhancing solid tissue`,
        `Open incisional biopsy through a small flank incision`,
      ],
      correctAnswer: 3,
      explanation: `The recommended technique is image-guided coaxial core needle biopsy, taking several 14–16 gauge cores from enhancing solid areas through the retroperitoneum so the tract avoids the peritoneal cavity and bowel. Fine needle aspiration rarely allows sarcoma subtyping and grading. Laparoscopic and open biopsies contaminate tissue planes or the peritoneum without diagnostic advantage. Sampling necrotic tissue yields non-diagnostic material, and a transperitoneal route risks peritoneal contamination.`,
    },
    {
      id: 'q8',
      question: `A 66-year-old man with a 20 cm retroperitoneal mass has CT showing a predominantly fatty tumour with a 5 cm solid enhancing nodule in its lower pole. Where should the core biopsy be directed?`,
      options: [
        `At the solid enhancing nodule`,
        `At the fattiest part of the tumour`,
        `At the centre of the mass regardless of composition`,
        `At the tumour margin adjacent to the kidney`,
        `At any part, since the tumour is uniform`,
      ],
      correctAnswer: 0,
      explanation: `A solid non-lipomatous nodule within a fatty liposarcoma is the likely site of dedifferentiation. Sampling it establishes the highest grade and confirms dedifferentiated liposarcoma, which changes prognosis and may influence decisions on preoperative therapy. Biopsy of the fatty part would show only well-differentiated tumour and undergrade the lesion. The centre may be necrotic. The margin near the kidney is no more informative and risks injury. Liposarcomas are heterogeneous, so sampling at random is inappropriate.`,
    },
    {
      id: 'q9',
      question: `Using the FNCLCC system, a retroperitoneal sarcoma shows histological typing that is certain (differentiation score 2), 14 mitoses per 10 high-power fields and 30% tumour necrosis. What is its grade?`,
      options: [
        `Grade 1, total score 3`,
        `Grade 1, total score 4`,
        `Grade 3, total score 6`,
        `Grade 3, total score 7`,
        `Grade 2, total score 5`,
      ],
      correctAnswer: 4,
      explanation: `Differentiation scores 2. A mitotic count of 10–19 per 10 high-power fields scores 2. Necrosis less than 50% scores 1 (necrosis is scored 0–2). The total is 5, and scores of 4–5 are grade 2. Scores of 2–3 would be grade 1 and 6–8 grade 3. Distractors arise from scoring necrosis on a 1–3 scale or from adding the components incorrectly.`,
    },
    {
      id: 'q10',
      question: `A 55-year-old woman had a retroperitoneal dedifferentiated liposarcoma resected. The pathology report describes microscopic tumour at the margin adjacent to the preserved femoral nerve, with no macroscopic residual disease. How is this resection classified?`,
      options: [
        `R0`,
        `R2`,
        `R1`,
        `Incomplete debulking`,
        `Intralesional enucleation`,
      ],
      correctAnswer: 2,
      explanation: `An R1 resection means microscopic tumour at a margin with no macroscopic residual disease. In retroperitoneal surgery, a deliberately close margin at a preserved critical structure such as the femoral nerve often produces an R1 result, and R0 and R1 together are called macroscopically complete. R0 requires clear margins everywhere. R2 and debulking imply gross residual tumour. Intralesional enucleation describes a dissection within the pseudocapsule, not what the report describes.`,
    },
    {
      id: 'q11',
      question: `A 60-year-old man asks whether he should have radiotherapy before surgery for a resectable primary high-grade retroperitoneal leiomyosarcoma. What does the evidence from the EORTC STRASS trial show?`,
      options: [
        `Preoperative radiotherapy significantly improved overall survival for all subtypes`,
        `Preoperative radiotherapy significantly reduced distant metastasis in leiomyosarcoma`,
        `Postoperative radiotherapy was superior to preoperative radiotherapy`,
        `Preoperative radiotherapy did not improve abdominal recurrence-free survival overall, and no benefit was seen for leiomyosarcoma`,
        `The trial was stopped early because of excessive radiation deaths`,
      ],
      correctAnswer: 3,
      explanation: `STRASS randomised patients with primary resectable RPS to preoperative radiotherapy plus surgery or surgery alone and found no improvement in abdominal recurrence-free survival overall. An exploratory analysis suggested benefit only for liposarcoma, especially low-grade, not for leiomyosarcoma or high-grade tumours. It did not show an overall survival benefit or reduced distant metastasis. Postoperative radiotherapy was not compared. The trial was not stopped for radiation deaths.`,
    },
    {
      id: 'q12',
      question: `During an emergency laparotomy for presumed appendicitis in a 47-year-old man, a 12 cm firm retroperitoneal mass is found behind the caecum. There is no perforation or bleeding from it. What is the best course of action?`,
      options: [
        `Document the findings, deal with the emergency, close, and refer for imaging and multidisciplinary planning`,
        `Enucleate the mass through its apparent capsule`,
        `Take a large wedge incisional biopsy from the anterior surface`,
        `Perform a right hemicolectomy and remove as much of the mass as possible`,
        `Inject the mass with sclerosant to induce fibrosis`,
      ],
      correctAnswer: 0,
      explanation: `An unexpected retroperitoneal mass should not be removed or opened without imaging, a diagnosis and a plan. The correct approach is to document the findings carefully, complete the emergency operation, close, and refer for CT, biopsy and multidisciplinary review. Enucleation and incisional biopsy risk tumour spillage and incomplete resection of a possible sarcoma. An unplanned partial resection would likely be R2 and compromise later curative surgery. Sclerotherapy has no role.`,
    },
    {
      id: 'q13',
      question: `A 3-year-old child in Enugu has a large abdominal mass. CT shows a calcified suprarenal mass that crosses the midline and encases the aorta and its branches. The child has periorbital bruising. Which laboratory test best supports the likely diagnosis before tissue is obtained?`,
      options: [
        `Serum AFP`,
        `Serum CA 19-9`,
        `Urinary vanillylmandelic acid and homovanillic acid`,
        `Serum LDH alone`,
        `Tuberculin skin test`,
      ],
      correctAnswer: 2,
      explanation: `A calcified suprarenal mass crossing the midline and encasing vessels in a young child, with periorbital ecchymoses from orbital metastases, is typical of neuroblastoma. Raised urinary catecholamine metabolites (VMA and HVA) support the diagnosis, along with biopsy and MIBG imaging. AFP is raised in hepatoblastoma and some germ cell tumours. CA 19-9 is used in pancreaticobiliary cancer. LDH is non-specific. A tuberculin test does not address a calcified encasing tumour with these features.`,
    },
    {
      id: 'q14',
      question: `A patient is to undergo en bloc resection of a left retroperitoneal liposarcoma that will probably require left nephrectomy. Which preoperative assessment is most important specifically because of the planned nephrectomy?`,
      options: [
        `Cystoscopy`,
        `Intravenous urography of the left kidney`,
        `Serum PSA`,
        `Renal biopsy of the left kidney`,
        `Assessment of right kidney function, ideally with a split-function renogram`,
      ],
      correctAnswer: 4,
      explanation: `Before removing a kidney, the surgeon must be confident that the remaining kidney will sustain adequate function. A split-function renogram (DMSA or MAG3), together with creatinine and estimated GFR, is ideal; a contrast CT showing a normal enhancing and excreting right kidney is a pragmatic alternative. Cystoscopy and PSA are irrelevant here. Imaging the kidney to be removed adds little. Renal biopsy is unnecessary and risky.`,
    },
    {
      id: 'q15',
      question: `A 70-year-old woman had a well-differentiated retroperitoneal liposarcoma completely resected 6 years ago. Her follow-up CTs have been clear. She asks if she can stop follow-up. What is the best advice?`,
      options: [
        `Stop follow-up now, because recurrence after 5 years is very rare`,
        `Continue imaging, at least annually, because local recurrence can occur many years later`,
        `Change to chest radiographs only, because the main risk is lung metastasis`,
        `Change to serum tumour markers, which detect recurrence earlier than imaging`,
        `Have a prophylactic course of radiotherapy instead of follow-up`,
      ],
      correctAnswer: 1,
      explanation: `Well-differentiated liposarcoma has a long-term risk of local recurrence, sometimes more than 10 years after surgery, while distant metastasis is very rare. Guidelines therefore advise continued, usually annual, cross-sectional imaging of the abdomen beyond 5 years. Stopping at 5 years risks missing a resectable recurrence. Chest radiographs focus on the wrong site. No useful serum marker exists for liposarcoma. Prophylactic radiotherapy at this stage has no role.`,
    },
    {
      id: 'q16',
      question: `A 52-year-old man has a second local recurrence of dedifferentiated retroperitoneal liposarcoma. Serial CT scans 8 weeks apart show the recurrence has grown by 3 cm per month, and there are now three separate nodules. What is the most appropriate approach?`,
      options: [
        `Multidisciplinary discussion with a focus on systemic therapy and symptom control rather than aggressive re-resection`,
        `Immediate extended re-resection of all three nodules`,
        `Postoperative radiotherapy without surgery`,
        `Observation alone with CT in 12 months`,
        `Enucleation of the largest nodule`,
      ],
      correctAnswer: 0,
      explanation: `Rapid growth (well above the roughly 1 cm per month threshold described by Park and colleagues) and multifocality predict poor outcome after re-resection of recurrent liposarcoma. Such patients are better served by multidisciplinary discussion, systemic therapy where appropriate, and palliation. Aggressive re-resection rarely achieves durable control here. Radiotherapy alone to multiple abdominal nodules is not standard. Observation for 12 months ignores rapid growth. Enucleation of one nodule leaves disease and adds morbidity.`,
    },
    {
      id: 'q17',
      question: `A 65-year-old man has a huge retroperitoneal mass and repeated episodes of fasting hypoglycaemia with low insulin levels. CT shows a well-circumscribed, hypervascular solid mass. Which tumour is most likely?`,
      options: [
        `Well-differentiated liposarcoma`,
        `Schwannoma`,
        `Desmoid fibromatosis`,
        `Insulinoma of the pancreatic head`,
        `Solitary fibrous tumour`,
      ],
      correctAnswer: 4,
      explanation: `Non-islet cell tumour hypoglycaemia with suppressed insulin in a patient with a large hypervascular mass suggests a solitary fibrous tumour secreting insulin-like growth factor 2 (Doege–Potter syndrome). Liposarcoma, schwannoma and desmoid fibromatosis do not typically cause hypoglycaemia. An insulinoma causes hypoglycaemia with inappropriately high insulin levels and is usually small, not a huge retroperitoneal mass.`,
    },
    {
      id: 'q18',
      question: `A 35-year-old woman has a slow-growing 8 cm paravertebral retroperitoneal mass that widens the L2 intervertebral foramen on MRI, with cystic change. She has mild back pain and no neurological deficit. What is the most likely diagnosis?`,
      options: [
        `Dedifferentiated liposarcoma`,
        `Schwannoma`,
        `Leiomyosarcoma`,
        `Retroperitoneal fibrosis`,
        `Lymphoma`,
      ],
      correctAnswer: 1,
      explanation: `A well-defined paravertebral mass with cystic degeneration that extends through and widens an intervertebral foramen ("dumb-bell" tumour) is characteristic of a nerve sheath tumour, most commonly a benign schwannoma. Liposarcoma usually contains fat and does not track through foramina. Leiomyosarcoma typically arises from veins. Retroperitoneal fibrosis forms a periaortic plaque. Lymphoma presents as homogeneous nodal masses encasing vessels.`,
    },
    {
      id: 'q19',
      question: `During resection of a right retroperitoneal leiomyosarcoma, the infrarenal IVC is found to be completely occluded by tumour, and large lumbar and ascending lumbar collateral veins are present. What is the most appropriate management of the IVC?`,
      options: [
        `Abandon the resection because IVC involvement makes the tumour unresectable`,
        `Shave the tumour off the IVC wall and leave the vein intact`,
        `Always reconstruct the IVC with a ringed PTFE graft`,
        `Resect the involved IVC segment en bloc, with ligation acceptable because collaterals are established`,
        `Insert an IVC filter and leave the tumour in place`,
      ],
      correctAnswer: 3,
      explanation: `IVC involvement is not a contraindication to resection. When the infrarenal IVC is chronically occluded and collaterals have developed, en bloc resection with ligation without reconstruction is usually well tolerated. Shaving the tumour off the vein leaves tumour behind in a cancer that arises from the vein. Graft reconstruction is needed for a patent IVC or suprarenal involvement but is not mandatory here. Abandoning resection or inserting a filter denies a potentially curative operation.`,
    },
    {
      id: 'q20',
      question: `Which statement best explains why the AJCC 8th edition stage is considered a weak prognostic tool for retroperitoneal sarcoma?`,
      options: [
        `It does not include tumour grade`,
        `It applies only to extremity sarcomas`,
        `Most tumours exceed 10 cm at presentation, so the T categories discriminate poorly, and subtype and completeness of resection are not included`,
        `It is based on lymph node status, which is usually positive`,
        `It was designed for children only`,
      ],
      correctAnswer: 2,
      explanation: `The AJCC 8th edition does include grade and has a dedicated retroperitoneal chapter, but because most RPS are larger than 10 cm, the T categories separate patients poorly, and powerful factors such as histological subtype, multifocality and completeness of resection are not captured. Nomograms incorporating these factors are therefore preferred for counselling. Lymph nodes are usually negative in RPS, and the system applies to adults with retroperitoneal tumours, not only to extremity or paediatric sarcomas.`,
    },
    {
      id: 'q21',
      question: `Two days after en bloc resection of a left retroperitoneal sarcoma with para-aortic dissection, a patient started on enteral feeding develops increasing milky drain output rich in triglycerides. What is the most appropriate initial management?`,
      options: [
        `Immediate re-laparotomy to ligate the thoracic duct`,
        `Removal of the drain and observation`,
        `High-dose loop diuretics`,
        `Broad-spectrum antibiotics for presumed infected collection`,
        `Low-fat diet with medium-chain triglycerides, continued drainage and nutritional monitoring`,
      ],
      correctAnswer: 4,
      explanation: `Milky, triglyceride-rich drain fluid after para-aortic dissection indicates a chyle leak from disrupted lymphatics or the cisterna chyli. Most settle with conservative management: a low-fat diet with medium-chain triglycerides, which are absorbed directly into the portal circulation, continued drainage, and nutritional support, with parenteral nutrition or somatostatin analogues in refractory cases. Early re-laparotomy is reserved for persistent high-output leaks. Removing the drain leads to chylous ascites. Diuretics and antibiotics do not treat the leak.`,
    },
    {
      id: 'q22',
      question: `A 46-year-old woman with a resectable retroperitoneal mass asks why the surgeon will not simply remove it through its smooth capsule, as was done for her friend's ovarian cyst. What is the best explanation?`,
      options: [
        `The capsule of a sarcoma is a true fibrous capsule that is too thick to dissect`,
        `Removing the capsule causes immediate distant metastasis`,
        `The apparent capsule is a pseudocapsule containing tumour cells, so dissecting along it leaves tumour behind`,
        `The capsule is the source of the tumour's blood supply and must be preserved`,
        `Capsular dissection is the standard approach but takes longer`,
      ],
      correctAnswer: 2,
      explanation: `Sarcomas are surrounded by a pseudocapsule of compressed tumour and reactive tissue, which contains microscopic tumour extensions. Dissecting in this apparently easy plane (enucleation) leaves residual disease and is a major cause of local recurrence. It is not a true fibrous capsule. Enucleation does not immediately cause metastasis; its harm is local. The pseudocapsule is not a structure to preserve, and capsular dissection is not the standard approach.`,
    },
    {
      id: 'q23',
      question: `A 30-year-old woman at 20 weeks' gestation is found on obstetric ultrasound to have a 9 cm retroperitoneal mass near the left adrenal. She has occasional palpitations. Which test must be performed before biopsy, anaesthesia or delivery planning?`,
      options: [
        `Plasma free metanephrines`,
        `CT with iodinated contrast of the abdomen`,
        `Serum CA-125`,
        `FDG PET-CT`,
        `Serum calcium and parathyroid hormone`,
      ],
      correctAnswer: 0,
      explanation: `An undiagnosed phaeochromocytoma or paraganglioma in pregnancy carries a high risk of maternal and fetal death during labour, anaesthesia or biopsy. Plasma free metanephrines (or urinary fractionated metanephrines) must be measured first; a positive result requires alpha-blockade and specialist planning. CT exposes the fetus to radiation, and MRI without gadolinium is the preferred imaging in pregnancy. PET-CT is not appropriate. CA-125 is non-specific and raised in pregnancy, and calcium and PTH do not address the key risk.`,
    },
    {
      id: 'q24',
      question: `A 59-year-old man has had complete resection of a high-grade retroperitoneal leiomyosarcoma. Which follow-up plan is most appropriate for the first 2–3 years?`,
      options: [
        `Clinical examination only, every 6 months`,
        `Abdominal ultrasound once a year`,
        `Chest radiograph annually and abdominal CT only if symptoms develop`,
        `CT of the chest, abdomen and pelvis every 3–6 months`,
        `Serum LDH every 3 months`,
      ],
      correctAnswer: 3,
      explanation: `High-grade RPS, and LMS in particular, has a high early risk of both local and distant recurrence, mainly to the lung and liver. Guidelines recommend CT of the chest, abdomen and pelvis every 3–6 months for the first 2–3 years, then less often. Clinical examination misses most recurrences. Annual ultrasound is too infrequent and cannot image the lungs. A chest radiograph is insensitive for small metastases. LDH is not a reliable marker for sarcoma recurrence.`,
    },
    {
      id: 'q25',
      question: `A surgeon in a Nigerian teaching hospital is planning resection of a 20 cm retroperitoneal liposarcoma that will need nephrectomy and right hemicolectomy. Blood bank stocks are low and the ICU is full this week. The patient is stable and eating. What is the most appropriate decision?`,
      options: [
        `Proceed today and enucleate the tumour to reduce blood loss`,
        `Defer for a short period to secure adequate crossmatched blood and a critical care bed, then perform the planned en bloc resection`,
        `Perform an incisional biopsy today and complete the resection later`,
        `Proceed with resection of the tumour alone, leaving the kidney and colon to reduce operating time`,
        `Abandon surgery and treat with chemotherapy`,
      ],
      correctAnswer: 1,
      explanation: `Retroperitoneal liposarcoma is slow growing, so a short, planned delay to secure blood products and a critical care bed is safe and makes a complete en bloc resection possible. Enucleation or leaving involved organs to save time compromises the margin and leads to recurrence, converting a curable tumour into an incurable one. Incisional biopsy contaminates the field and is unnecessary. Liposarcoma, especially well-differentiated, is chemoresistant, so abandoning surgery for chemotherapy is inappropriate in a fit patient.`,
    },
  ],
};

export default article;
