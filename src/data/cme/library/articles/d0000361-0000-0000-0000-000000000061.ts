import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Principles of Surgical Oncology: Fundamentals of Cancer Surgery',

  overview: `Surgery remains the single most effective treatment for most solid cancers. Across the world, the majority of patients cured of a solid tumour owe that cure, at least in part, to an operation, and most cancer patients will need a surgeon at some point in their illness: to make the diagnosis, to stage the disease, to remove the tumour, to place access for chemotherapy or feeding, to relieve an obstruction, to stop bleeding, or to reconstruct what the cancer and its treatment have destroyed. Yet the surgeon who treats cancer as "a lump to be cut out" does harm. A poorly placed biopsy incision can convert a limb-sparing sarcoma resection into an amputation; an incomplete excision of a skin cancer can seed the wound and make cure impossible; a perfectly performed gastrectomy in a patient with unrecognised liver metastases is an operation without benefit.

Surgical oncology is therefore not a separate set of operations but a way of thinking. Its principles are: establish a tissue diagnosis before definitive treatment; stage the disease accurately so that the treatment fits the extent of the cancer; decide the intent of treatment (curative or palliative) before choosing the operation; plan treatment within a multidisciplinary team so that surgery, systemic therapy and radiotherapy are given in the right order; when operating for cure, remove the tumour en bloc with clear margins and appropriate regional lymph nodes, without breaching or spilling the tumour; document the operation and orientate the specimen so that the pathologist can report margins and stage accurately; and follow the patient up for recurrence, late effects and survivorship. When cure is not possible, the same discipline applies to palliative surgery, whose aim is the best possible quality of the life that remains.

At the University of Nigeria Teaching Hospital, as in most of sub-Saharan Africa, these principles are applied under special pressures. Patients commonly present late, with locally advanced or metastatic disease; histopathology turnaround can be slow; immunohistochemistry, frozen section, PET-CT and radiotherapy may be unavailable or delayed; and the cost of treatment is often borne by the family. The principles do not change in this setting; they become more important, because a wrong first decision is rarely recoverable.

This lecture covers the definitions and history of surgical oncology; the epidemiology of cancer globally and in Nigeria; the cancer biology that underpins surgical strategy; diagnosis and biopsy technique; staging, grading and performance status; the multidisciplinary team and treatment intent; the technical principles of curative resection, including margins and the residual tumour classification; management of regional lymph nodes and sentinel node biopsy; multimodal therapy, including neoadjuvant and adjuvant treatment; surgery for metastatic disease and cytoreduction; oncological emergencies and palliative surgery; prevention, screening and risk-reducing surgery; perioperative care, complications and follow-up; and special groups and practice in resource-limited settings.`,

  learningObjectives: [
    'Define surgical oncology and explain the diagnostic, staging, curative, palliative, preventive and reconstructive roles of surgery in cancer care',
    'Describe the routes of cancer spread and relate them to the rationale for margins, en bloc resection and lymphadenectomy',
    'Choose the appropriate biopsy technique for a suspected cancer and place biopsy incisions so that they can be excised with the definitive resection',
    'Apply the TNM system, its prefixes (c, p, yp, r) and the residual tumour (R) classification, and interpret histological grade and performance status',
    'Explain the indications for and evidence behind neoadjuvant and adjuvant therapy, sentinel lymph node biopsy and metastasectomy',
    'Plan palliative surgical interventions for common oncological emergencies such as obstruction, bleeding, perforation and spinal cord compression',
    'Outline preoperative assessment, perioperative care and structured follow-up of the surgical cancer patient',
    'Adapt the principles of surgical oncology to children, the elderly, pregnant women and resource-limited settings such as ours',
  ],

  sections: [
    {
      title: 'Definitions, Scope and History',
      content: `**Surgical oncology** is the branch of surgery concerned with the diagnosis, staging, treatment and palliation of cancer, practised as part of a multidisciplinary team. A **neoplasm** is an abnormal mass of tissue whose growth exceeds and is uncoordinated with that of normal tissue and persists after the stimulus that evoked it has ceased. A **malignant** neoplasm (cancer) is one that invades adjacent tissues and can metastasise. **Carcinomas** arise from epithelium, **sarcomas** from mesenchymal tissues, **lymphomas and leukaemias** from haematopoietic cells, and **germ cell tumours** from totipotent cells.

The roles of the surgeon in cancer care can be summarised in a table.

| Role | Purpose | Examples |
|---|---|---|
| Prevention | Remove premalignant tissue or organs at very high risk | Colectomy for familial adenomatous polyposis; orchidopexy for undescended testis |
| Diagnosis | Obtain tissue for histology and molecular tests | Core needle biopsy of breast lump; excision biopsy of lymph node |
| Staging | Define extent of disease | Staging laparoscopy for gastric cancer; sentinel node biopsy |
| Curative treatment | Remove all disease with clear margins | Mastectomy with axillary surgery; wide local excision of sarcoma |
| Cytoreduction | Reduce tumour burden to improve response to other therapy | Debulking of advanced ovarian cancer |
| Metastasectomy | Resect limited metastases with curative intent | Liver resection for colorectal metastases |
| Palliation | Relieve symptoms when cure is not possible | Gastrojejunostomy; defunctioning colostomy; toilet mastectomy |
| Emergencies | Treat life-threatening complications | Laparotomy for perforated gastric cancer |
| Supportive | Provide access and support | Port insertion; feeding gastrostomy; tracheostomy |
| Reconstruction | Restore form and function | Breast reconstruction; free flap after head and neck resection |`,
      subsections: [
        {
          title: 'Historical milestones',
          content: `Modern cancer surgery began with the advent of anaesthesia and antisepsis in the nineteenth century. Theodor Billroth performed the first successful distal gastrectomy for gastric cancer in 1881. William Halsted described the radical mastectomy in the 1890s, based on the belief that breast cancer spread in an orderly, centrifugal fashion from the breast to the axillary nodes and only then to distant sites; removing the breast, pectoral muscles and axillary contents en bloc should therefore cure it. Ernest Miles described abdominoperineal resection for rectal cancer in 1908, again on the principle of removing the lymphatic field.

The Halstedian model was challenged in the second half of the twentieth century by Bernard Fisher, whose NSABP trials showed that more extensive local surgery did not improve survival in breast cancer and that lumpectomy with radiotherapy gave survival equivalent to mastectomy. Fisher proposed that breast cancer is frequently a systemic disease at diagnosis, and that outcome is determined largely by micrometastatic disease already present. The current view lies between these two extremes: some cancers behave in an orderly fashion and are curable by locoregional treatment, others are systemic from the outset, and most tumours are a spectrum. This is why modern surgical oncology combines adequate (not maximal) local surgery with systemic therapy and radiotherapy chosen by stage and tumour biology.

Later milestones include total mesorectal excision for rectal cancer (Heald), sentinel lymph node biopsy for melanoma (Morton) and breast cancer, minimally invasive cancer surgery, and organ-preserving strategies after neoadjuvant therapy.`,
        },
        {
          title: 'The surgeon within the cancer team',
          content: `The cancer surgeon must understand far more than operative technique. He or she must understand the natural history of each tumour, the indications and limitations of chemotherapy, radiotherapy, endocrine and targeted therapy, the principles of palliative care, and the psychological and financial burden of cancer on the patient and family. The surgeon is often the first specialist the patient meets, and the decisions made at that first consultation, the choice of biopsy, the decision to operate immediately or refer for neoadjuvant treatment, the conversation about diagnosis, frequently determine the entire course of the illness.`,
        },
      ],
    },
    {
      title: 'Epidemiology of Cancer: Global and Nigerian',
      content: `Cancer is a leading cause of death worldwide. The GLOBOCAN estimates of the International Agency for Research on Cancer reported about 19.3 million new cancer cases and about 10 million cancer deaths in 2020, and the burden is rising as populations grow, age and adopt Western lifestyles. The proportion of cancer deaths occurring in low- and middle-income countries is disproportionately high relative to their share of new cases, because of late presentation and limited access to treatment. The Lancet Oncology Commission on Global Cancer Surgery (2015) estimated that most of the world's population lacks access to safe, affordable and timely cancer surgery, and that more than 80% of the patients newly diagnosed with cancer will need surgery at some point.

Worldwide, the commonest cancers overall are breast, lung, colorectal and prostate cancer, and lung cancer causes the most deaths. In Nigeria and West Africa the pattern differs. Breast cancer is the commonest cancer in women and cervical cancer the second; prostate cancer is the commonest in men. Primary liver cancer (hepatocellular carcinoma) is an important cause of cancer death, driven largely by chronic hepatitis B infection and aflatoxin exposure. Colorectal cancer is increasingly recognised and appears to present at a younger age than in Western series. Other tumours of special relevance to the West African surgeon include:

- **Burkitt lymphoma**, the commonest childhood malignancy in parts of the malaria belt, associated with Epstein–Barr virus
- **Kaposi sarcoma**, closely associated with HIV infection
- **Squamous cell carcinoma in chronic wounds and burn scars** (Marjolin ulcer), and in people with oculocutaneous albinism exposed to tropical sunlight
- **Acral lentiginous melanoma** of the sole of the foot, the predominant subtype in black Africans
- **Retinoblastoma, Wilms tumour and neuroblastoma** in children
- **Gastric and oesophageal cancer**, which commonly present with obstruction`,
      subsections: [
        {
          title: 'Late presentation in our setting',
          content: `The most consistent observation in Nigerian cancer series is late presentation. Most women with breast cancer seen in Nigerian teaching hospitals present with locally advanced (stage III) or metastatic (stage IV) disease, and the same is true of colorectal, gastric and head and neck cancers. The reasons are well described: low awareness, fear of mastectomy and of surgery in general, belief in spiritual or traditional causes and the attraction of alternative healers, financial barriers, distance from specialist centres, and delays within the health system itself, including delays in obtaining histology.

The surgical consequences are important. Late presentation shifts the balance from curative to palliative treatment; it increases the use of neoadjuvant therapy to make a tumour operable; it increases the number of patients presenting as emergencies with obstruction, bleeding or perforation; and it makes multidisciplinary planning essential, because the first decision is often whether surgery has any role at all.`,
        },
        {
          title: 'Aetiological factors worth knowing',
          content: `| Factor | Associated cancers |
|---|---|
| Tobacco | Lung, head and neck, oesophagus, bladder, pancreas |
| Alcohol | Oesophagus, head and neck, liver, breast |
| Hepatitis B and C | Hepatocellular carcinoma |
| Aflatoxin | Hepatocellular carcinoma |
| Human papillomavirus | Cervix, anus, oropharynx, penis, vulva |
| Epstein–Barr virus | Burkitt lymphoma, nasopharyngeal carcinoma |
| HIV (via immunosuppression and HHV-8) | Kaposi sarcoma, non-Hodgkin lymphoma, cervical cancer |
| Schistosoma haematobium | Squamous cell carcinoma of bladder |
| Helicobacter pylori | Gastric adenocarcinoma, gastric MALT lymphoma |
| Ultraviolet light (with albinism) | Basal and squamous cell carcinoma of skin |
| Chronic scars and ulcers | Squamous cell carcinoma (Marjolin ulcer) |
| Inherited mutations (BRCA1/2, APC, mismatch repair genes) | Breast, ovary, colorectal, endometrium |
| Obesity and physical inactivity | Breast, colorectal, endometrium, kidney |`,
        },
      ],
    },
    {
      title: 'Cancer Biology for the Surgeon',
      content: `Surgical strategy follows directly from the way cancers grow and spread. Cancer results from the accumulation of genetic and epigenetic changes that activate oncogenes (such as RAS and MYC) and inactivate tumour suppressor genes (such as TP53, RB1 and APC). Hanahan and Weinberg summarised the resulting behaviour as the **hallmarks of cancer**: sustained proliferative signalling, evasion of growth suppressors, resistance to cell death, replicative immortality, induction of angiogenesis, and activation of invasion and metastasis, with later additions including reprogrammed energy metabolism, evasion of immune destruction, genome instability and tumour-promoting inflammation. Many of these are now targets of systemic therapy, such as anti-HER2 antibodies, anti-angiogenic agents and immune checkpoint inhibitors.

The **metastatic cascade** consists of local invasion through the basement membrane, intravasation into lymphatics or blood vessels, survival in the circulation, arrest and extravasation at a distant site, and colonisation, often after a period of dormancy. Most circulating tumour cells die; only a few succeed. This explains why a patient can have an apparently complete resection and yet relapse years later from micrometastases that were undetectable at operation, and why adjuvant systemic therapy improves survival in many cancers.`,
      subsections: [
        {
          title: 'Routes of spread and their surgical meaning',
          content: `| Route | Typical tumours | Surgical implication |
|---|---|---|
| Direct local invasion | All malignant tumours; sarcomas along muscle compartments | Margins of normal tissue; en bloc resection of adherent organs |
| Lymphatic | Carcinomas, melanoma | Regional lymphadenectomy or sentinel node biopsy |
| Haematogenous | Sarcomas, renal cell, follicular thyroid, hepatocellular carcinoma | Imaging for lung, liver and bone metastases before resection |
| Transcoelomic | Gastric, colorectal, ovarian, pancreatic cancer | Staging laparoscopy; peritoneal cytology; cytoreduction in selected cases |
| Perineural | Head and neck, pancreatic, skin cancers | Wider resection along nerves; adjuvant radiotherapy |
| Implantation | Any tumour breached at operation | Avoid tumour spillage; protect wounds and port sites |

Sarcomas classically spread haematogenously to the lungs and rarely to lymph nodes (exceptions include rhabdomyosarcoma, synovial sarcoma, clear cell sarcoma, epithelioid sarcoma and angiosarcoma). Carcinomas classically spread first to regional nodes. Many tumours do both.`,
        },
        {
          title: 'Tumour growth kinetics',
          content: `A tumour of 1 cm diameter contains roughly 10 to the power 9 cells and has already undergone about 30 doublings; only about 10 more doublings take it to a lethal burden of about 1 kg. In other words, most of the life history of a tumour has already passed before it becomes clinically detectable, and there is ample time for micrometastasis before diagnosis. Tumour growth follows Gompertzian kinetics: rapid exponential growth slows as the tumour enlarges and outgrows its blood supply. The growth fraction is highest in small tumours, which is one rationale for giving chemotherapy when the residual disease burden is smallest, that is, immediately after resection of the bulk.`,
        },
        {
          title: 'Field change and multicentricity',
          content: `Carcinogens act on a whole epithelial field, not on a single cell. The concept of **field cancerisation** explains second primary tumours in the head and neck and oesophagus of smokers and the multifocal urothelial tumours of the bladder and upper tract. **Multicentric** disease (separate foci in different quadrants of the breast, or synchronous colorectal cancers) must be sought before planning a segmental resection; for example, the whole colon must be evaluated before operating on a colonic cancer because synchronous cancers occur in a small but important proportion of patients.`,
        },
      ],
    },
    {
      title: 'Diagnosis and Biopsy Principles',
      content: `The cardinal rule of surgical oncology is that **no major cancer operation should be performed without a tissue diagnosis**, except in rare situations where the clinical and radiological picture is unequivocal and biopsy itself is dangerous or would seed the tumour (for example, a resectable renal mass or certain pancreatic and hepatic lesions, where a multidisciplinary decision may be to proceed directly to resection). Treating cancer on clinical suspicion alone leads to mastectomies for tuberculous mastitis, amputations for osteomyelitis and gastrectomies for benign ulcers, all of which are seen in our practice.

Diagnosis begins with a careful history and examination: duration and progression of symptoms, constitutional features (weight loss, fever, night sweats), risk factors, family history, and examination of the primary, the regional lymph node basins and the likely sites of distant spread (liver, lungs, bones, brain, peritoneum). The general condition and nutritional status of the patient are recorded at the first visit.`,
      subsections: [
        {
          title: 'Biopsy techniques compared',
          content: `| Technique | What it gives | Best used for | Limitations |
|---|---|---|---|
| Fine needle aspiration cytology (FNAC) | Cells only | Thyroid nodules, lymph nodes, breast triple assessment where core is unavailable | No architecture; cannot distinguish in situ from invasive; poor for lymphoma subtyping and sarcoma |
| Core needle biopsy | Tissue cores with architecture | Breast lesions, soft tissue masses, liver and other deep lesions under imaging | Sampling error; may miss heterogeneous areas |
| Incisional biopsy | A wedge of the tumour | Large masses, sarcomas where core is non-diagnostic, ulcers | Contaminates tissue planes; must be planned |
| Excisional biopsy | The whole lesion | Small lesions under 2–3 cm, suspected melanoma, lymph nodes for lymphoma | Inappropriate for large lesions and probable sarcomas |
| Endoscopic biopsy | Mucosal tissue | Gastrointestinal, bronchial, bladder tumours | Superficial; may miss submucosal disease |
| Punch biopsy | Full-thickness skin core | Skin lesions, Kaposi sarcoma, ulcer edges | Small sample |

For lymphoma, an **excision biopsy of a whole lymph node** is preferred because architecture and immunohistochemistry are needed for classification; FNAC is not adequate. For suspected melanoma, **excision biopsy with a narrow (1–3 mm) margin** is preferred so that Breslow thickness, which determines the definitive margin and nodal management, can be measured.`,
        },
        {
          title: 'Rules for placing a biopsy',
          content: `1. Plan the biopsy with the definitive operation in mind; ideally the surgeon who will perform the resection does the biopsy or directs it.
2. On the limbs, place incisions longitudinally, along the axis of the limb, never transversely, so that the biopsy tract can be excised en bloc with the tumour.
3. Approach the tumour through a single compartment, avoiding neurovascular bundles and uninvolved compartments.
4. Achieve meticulous haemostasis; a haematoma spreads tumour cells through tissue planes and enlarges the field that must be excised.
5. Avoid drains where possible; if one is used, bring it out in line with and close to the incision.
6. Take enough representative, viable tissue from the edge of the lesion, avoiding necrotic centres, and send part fresh when lymphoma or special studies are possible.
7. Label the specimen with clinical details, and record the site of the biopsy so it can be excised later.

A poorly planned transverse biopsy of a thigh sarcoma, or one that opens several compartments, may make limb-salvage surgery impossible. Such errors are among the most avoidable causes of amputation in sarcoma practice.`,
        },
        {
          title: 'Histopathology and the pathology request',
          content: `The pathology report is the foundation of every cancer decision. It should give tumour type, histological grade, size, depth of invasion, lymphovascular and perineural invasion, margin status with distance to the closest margin, number of nodes examined and number involved, and, where relevant, receptor and molecular status (for example oestrogen and progesterone receptor and HER2 in breast cancer, KRAS and mismatch repair status in colorectal cancer). The surgeon helps by giving full clinical details, orientating the specimen with sutures or clips (for example "short suture superior, long suture lateral"), inking or marking margins where the local laboratory requests it, and sending specimens promptly in adequate volumes of 10% neutral buffered formalin (roughly ten times the specimen volume). Immunohistochemistry is essential for many diagnoses (lymphoma, sarcoma subtypes, metastatic carcinoma of unknown primary); where it is unavailable locally, blocks can be sent to a referral laboratory.`,
        },
        {
          title: 'Tumour markers and imaging',
          content: `Tumour markers are rarely diagnostic on their own; they are most useful for monitoring response and detecting recurrence once a baseline is known.

| Marker | Main use | Notes |
|---|---|---|
| Carcinoembryonic antigen (CEA) | Colorectal cancer follow-up | Raised in smokers, liver disease, other adenocarcinomas |
| Alpha-fetoprotein (AFP) | Hepatocellular carcinoma; non-seminomatous germ cell tumours | Raised in hepatitis, pregnancy |
| Beta-hCG | Germ cell tumours; gestational trophoblastic disease | Also pregnancy |
| CA 125 | Epithelial ovarian cancer | Raised in endometriosis, peritonitis, ascites |
| CA 19-9 | Pancreatic and biliary cancer | Raised in obstructive jaundice; absent in Lewis-negative individuals |
| Prostate-specific antigen (PSA) | Prostate cancer | Raised in benign hyperplasia, prostatitis, after catheterisation |
| Calcitonin | Medullary thyroid carcinoma | Also used for family screening |
| Thyroglobulin | Follow-up of differentiated thyroid cancer after total thyroidectomy | Interpreted with anti-thyroglobulin antibodies |

Imaging is chosen to answer two questions: how far the primary extends (local staging) and whether there is distant spread. Contrast-enhanced CT of chest, abdomen and pelvis is the workhorse of staging for most solid cancers. MRI is preferred for rectal cancer (relation to the mesorectal fascia), soft tissue sarcoma, liver lesions and the pelvis. Endoscopic ultrasound stages the depth of oesophageal, gastric and pancreatic tumours. PET-CT detects occult distant disease in selected cancers. Where these are not available, chest radiography, abdominal ultrasound and careful clinical examination still detect most gross metastases and must not be omitted.`,
        },
      ],
    },
    {
      title: 'Staging, Grading and Performance Status',
      content: `**Staging** describes the anatomical extent of a cancer. It allows prognosis to be estimated, treatment to be selected, results to be compared between centres and patients to be entered into trials. The universal system is the **TNM classification** of the Union for International Cancer Control (UICC) and the American Joint Committee on Cancer (AJCC). The eighth edition (2017) is the version most widely used in current textbooks and examinations; the UICC published a ninth edition in 2025 and the AJCC is updating individual sites (version 9), so check which edition your pathology department reports in.

| Component | Meaning | Typical categories |
|---|---|---|
| T | Extent of the primary tumour | TX cannot be assessed; T0 no evidence of primary; Tis carcinoma in situ; T1–T4 increasing size or local invasion |
| N | Regional lymph node involvement | NX cannot be assessed; N0 no regional node metastasis; N1–N3 increasing nodal burden |
| M | Distant metastasis | M0 no distant metastasis; M1 distant metastasis present |

The T, N and M categories are combined into **stage groups** (stage 0 to stage IV), which are specific to each tumour site. Stage IV usually indicates distant metastasis, although in some sites (for example head and neck cancer) very advanced locoregional disease without metastasis is also stage IV. The definitions of each T and N category differ between organs: T is defined by size in breast and thyroid cancer, but by depth of invasion through the bowel wall in colorectal and gastric cancer, and by Breslow thickness and ulceration in melanoma. Some sites now incorporate non-anatomical factors into the stage group; for example, the AJCC eighth edition prognostic stage for breast cancer includes grade, hormone receptor and HER2 status.`,
      subsections: [
        {
          title: 'TNM prefixes and descriptors',
          content: `| Prefix or descriptor | Meaning |
|---|---|
| c (cTNM) | Clinical stage, from examination, imaging, endoscopy and biopsy before treatment |
| p (pTNM) | Pathological stage, from the resected specimen |
| yc or yp (ypTNM) | Stage after neoadjuvant therapy; ypT0N0 means pathological complete response |
| r (rTNM) | Stage of recurrent tumour after a disease-free interval |
| a (aTNM) | Stage determined at autopsy |
| m suffix | Multiple primary tumours at one site, for example pT2(m) |
| sn | Nodal status determined by sentinel node biopsy, for example pN0(sn) |
| L, V, Pn | Lymphatic, venous and perineural invasion |

The clinical stage is never changed by later information; the pathological stage is recorded separately. This matters because treatment decisions such as neoadjuvant therapy are made on clinical stage, and outcome after neoadjuvant therapy is predicted by ypTNM.`,
        },
        {
          title: 'Histological grade and other staging systems',
          content: `**Grade** describes how closely the tumour resembles its tissue of origin and is a measure of biological aggressiveness. Most carcinomas are graded as well differentiated (G1), moderately differentiated (G2), poorly differentiated (G3) or undifferentiated (G4). Breast cancer uses the Nottingham (modified Bloom–Richardson) score of tubule formation, nuclear pleomorphism and mitotic count. Soft tissue sarcomas use the FNCLCC system of differentiation, mitotic count and necrosis, and grade is a major determinant of sarcoma stage and prognosis. Prostate cancer uses the Gleason score and ISUP grade groups.

Several tumours retain site-specific systems alongside or instead of TNM: the FIGO system for gynaecological cancers, the Ann Arbor (Lugano) system for lymphoma, the Barcelona Clinic Liver Cancer (BCLC) system for hepatocellular carcinoma, the Masaoka–Koga system for thymoma, and the Children's Oncology Group and International Neuroblastoma Risk Group systems for childhood tumours. Older systems such as Dukes for colorectal cancer are of historical interest and still appear in examinations, but TNM should be used in practice.`,
        },
        {
          title: 'Performance status and fitness for surgery',
          content: `The patient's ability to withstand treatment is as important as the stage of the tumour. Performance status is recorded at every oncology consultation.

| ECOG grade | Description | Approximate Karnofsky score |
|---|---|---|
| 0 | Fully active, able to carry on all pre-disease activity without restriction | 90–100 |
| 1 | Restricted in strenuous activity but ambulatory and able to do light work | 70–80 |
| 2 | Ambulatory and capable of self-care but unable to work; up and about more than half of waking hours | 50–60 |
| 3 | Capable of only limited self-care; confined to bed or chair more than half of waking hours | 30–40 |
| 4 | Completely disabled; totally confined to bed or chair | 10–20 |
| 5 | Dead | 0 |

Patients with ECOG 0–1 are generally candidates for major curative surgery and intensive chemotherapy; those with ECOG 3–4 rarely benefit from aggressive treatment, and the emphasis shifts to symptom control. Performance status should be distinguished from reversible deconditioning, for example a patient bedbound from dehydration and anaemia caused by an obstructing tumour may improve dramatically after resuscitation.`,
        },
      ],
    },
    {
      title: 'The Multidisciplinary Team and Treatment Intent',
      content: `Modern cancer care is delivered through the **multidisciplinary team (MDT)** or tumour board: surgeons, medical and radiation oncologists, radiologists, pathologists, specialist nurses, palliative care physicians, and as required dietitians, physiotherapists, psychologists, social workers and reconstructive surgeons. The MDT confirms the diagnosis and stage by reviewing the actual images and slides, decides the intent of treatment, agrees the sequence of modalities, identifies patients for clinical trials, and records a plan that is then discussed with the patient. MDT review improves the accuracy of staging, reduces inappropriate surgery and increases the use of guideline-concordant care.

In many Nigerian hospitals formal MDTs are still being established, and some disciplines (notably radiotherapy and nuclear medicine) are only available in a few centres. Even where a full board does not exist, the surgeon should seek the views of the pathologist, radiologist and oncologist before definitive treatment, and record the plan in the notes.`,
      subsections: [
        {
          title: 'Deciding the intent of treatment',
          content: `Every cancer treatment plan begins with a statement of intent, because the intent determines what risks are acceptable.

| Intent | Goal | Acceptable risk and morbidity | Example |
|---|---|---|---|
| Curative (radical) | Eradicate all disease; long-term survival | Higher; major resection and multimodal therapy justified | Anterior resection after chemoradiotherapy for rectal cancer |
| Life-prolonging | Control disease to extend survival when cure is unlikely | Moderate | Primary tumour control with systemic therapy |
| Palliative | Relieve symptoms and maintain quality of life | Low; short hospital stay, rapid recovery | Stent or bypass for malignant gastric outlet obstruction |
| Supportive | Enable other treatments or comfort | Minimal | Feeding gastrostomy; venous access port |

The intent should be agreed with the patient and family in honest language. A frequent error is to undertake a palliative operation with the morbidity of a curative one, or to promise cure when the true aim is palliation.`,
        },
        {
          title: 'Assessing resectability and operability',
          content: `**Resectability** is a property of the tumour: can it be removed completely with clear margins, leaving enough functioning organ? **Operability** is a property of the patient: can he or she survive the operation and recover a worthwhile quality of life? A tumour may be resectable in an inoperable patient (a small gastric cancer in a man with severe heart failure), or unresectable in an operable patient (a pancreatic head cancer encasing the superior mesenteric artery in a fit young woman).

Resectability criteria are tumour specific. For pancreatic cancer, for example, the degree of contact with the superior mesenteric artery, coeliac axis, superior mesenteric vein and portal vein divides tumours into resectable, borderline resectable and locally advanced. For colorectal liver metastases, resectability depends not on the number of lesions but on whether all can be removed with clear margins leaving an adequate, well-perfused, well-drained future liver remnant. Operability is assessed by performance status, cardiorespiratory function, nutritional status, frailty and comorbidity, with formal tools such as the ASA grade and, where available, cardiopulmonary exercise testing.`,
        },
        {
          title: 'Communication and consent',
          content: `Breaking bad news is a clinical skill. The SPIKES approach (Setting, Perception, Invitation, Knowledge, Emotions, Strategy and summary) provides a structure. In our culture the family often expects to be told first and sometimes asks that the patient not be told; the surgeon must respect cultural context while upholding the patient's right to information and autonomy. Consent for cancer surgery must include the intent of the operation, the alternatives (including non-operative care), the likely need for further treatment, the possibility of a stoma or loss of a limb or organ, the chance that the tumour may prove unresectable at operation and what will be done in that case, and the expected recovery. Fertility preservation should be discussed with young patients before treatment that may damage gonadal function.`,
        },
      ],
    },
    {
      title: 'Principles of Curative Resection',
      content: `When the intent is cure, the aim is to remove the primary tumour with an envelope of normal tissue in all directions, together with the regional lymphatic drainage where nodes are at risk, in a single specimen, without breaching the tumour. These principles apply whether the operation is open, laparoscopic or robotic.

The essential technical principles are:

1. **Adequate exposure** through an incision that allows the whole field to be assessed and the resection performed safely, incorporating previous biopsy scars and tracts.
2. **Thorough exploration** before committing to resection, to exclude unexpected metastatic or peritoneal disease that would change the intent.
3. **En bloc resection**, removing the tumour and any adherent structure together in one piece, because adhesion of a tumour to a neighbouring organ is malignant invasion in a substantial proportion of cases and cannot be distinguished reliably from inflammation at operation.
4. **Clear margins**, of a width appropriate to the tumour type.
5. **Appropriate lymphadenectomy** or sentinel node biopsy where nodal metastasis is likely.
6. **Minimal handling of the tumour** and early control of its venous drainage where practical (the no-touch principle).
7. **Prevention of tumour implantation** by avoiding rupture or spillage, protecting the wound, and changing instruments and gloves after contact with tumour where appropriate.
8. **Orientation and labelling of the specimen** for the pathologist.
9. **Reconstruction** of function and form where possible.
10. **Accurate documentation** of findings, extent of resection, residual disease and any tumour spillage.`,
      subsections: [
        {
          title: 'Surgical margins',
          content: `The margin is the distance from the edge of the tumour to the cut surface of the specimen. The required width varies with tumour biology:

| Tumour | Commonly accepted margin principle |
|---|---|
| Invasive breast cancer, breast-conserving surgery | No ink on tumour (tumour not touching the inked margin) |
| Ductal carcinoma in situ | 2 mm is generally recommended |
| Melanoma | Clinical margin by Breslow thickness: in situ 0.5–1 cm; up to 1 mm, 1 cm; 1–2 mm, 1–2 cm; over 2 mm, 2 cm |
| Basal cell carcinoma, low risk | About 4 mm clinical margin |
| Cutaneous squamous cell carcinoma, low risk | About 4–6 mm clinical margin; wider for high-risk lesions |
| Colon cancer | At least 5 cm of bowel on either side, determined largely by the vascular resection |
| Rectal cancer | Distal mural margin of 1–2 cm is acceptable for low tumours; circumferential margin over 1 mm in an intact mesorectum |
| Gastric cancer | Generous proximal margins (several centimetres, depending on type), confirmed on frozen section where possible |
| Soft tissue sarcoma | Wide excision through normal tissue, with an intact fascial barrier where possible |

Guidelines differ in detail between organisations and over time, and the student should know the principle (margins depend on tumour biology and anatomy) rather than memorise every figure. A positive margin after breast-conserving surgery is usually treated by re-excision; a positive circumferential margin after rectal cancer surgery predicts local recurrence and is an indication for consideration of adjuvant treatment.`,
        },
        {
          title: 'The residual tumour (R) classification',
          content: `| R category | Definition | Implication |
|---|---|---|
| RX | Presence of residual tumour cannot be assessed | Incomplete documentation; avoid by orientating specimens |
| R0 | No residual tumour; margins microscopically clear | Goal of curative surgery |
| R1 | Microscopic residual tumour at the margin | Higher local recurrence; consider re-excision, radiotherapy or systemic therapy |
| R2 | Macroscopic residual tumour left behind | Resection was not curative; further treatment depends on tumour and intent |

The R classification describes the outcome of treatment, while TNM describes the anatomical extent of the tumour. R0 resection is the single strongest surgeon-dependent predictor of local control in most solid cancers. An R1 resection is sometimes unavoidable, for example where a sarcoma abuts a major nerve that the patient wishes to keep; in such cases the margin should be marked with clips to guide radiotherapy.`,
        },
        {
          title: 'Embryological planes and total excision',
          content: `Many tumours spread first within the envelope of the organ's embryological development. Removing the organ within an intact envelope removes the tumour, its lymphatics and its micrometastatic deposits together. **Total mesorectal excision (TME)**, the sharp dissection of the rectum within its intact mesorectal fascia in the "holy plane", described by Heald, dramatically reduced local recurrence after rectal cancer surgery. The same principle underlies **complete mesocolic excision with central vascular ligation** for colon cancer, **D2 lymphadenectomy** for gastric cancer, and **compartmental resection** of extremity sarcoma. Breaching these planes leaves tumour-bearing tissue behind and spills tumour cells into the operative field. The pathologist's grading of the quality of the mesorectum (complete, nearly complete or incomplete) is a direct audit of surgical technique.`,
        },
        {
          title: 'Preventing tumour implantation',
          content: `Viable tumour cells shed during surgery can implant in wounds, anastomoses, port sites and the peritoneum. Measures to reduce this include avoiding biopsy or dissection through the tumour; using wound protectors and specimen retrieval bags in laparoscopic surgery; occluding the bowel lumen above and below a colonic cancer before handling; ligating the main vascular pedicle early where it does not compromise safety; washing the rectal stump before anastomosis in anterior resection; and changing gloves and instruments after dealing with an exposed tumour before closure or reconstruction. Tumour perforation or rupture at operation should be recorded, because it upstages Wilms tumour, places a gastrointestinal stromal tumour in the high-risk category, and may change adjuvant treatment in these and other tumours.`,
        },
        {
          title: 'Reconstruction after cancer surgery',
          content: `The reconstructive ladder (direct closure, skin grafts, local flaps, regional flaps, free tissue transfer) applies in oncology with two additional principles. First, reconstruction must never compromise the oncological resection; the resection is designed first and the defect is reconstructed afterwards. Second, where margin status is uncertain, complex flap reconstruction that rearranges tissues (for example, local flaps on the face) may be deferred until margins are confirmed, because re-excision after a rotation flap is difficult to orientate. Immediate breast reconstruction, free fibula flaps for mandibular resections and pedicled flaps to cover irradiated beds have transformed the functional and cosmetic outcome of cancer surgery.`,
        },
        {
          title: 'Minimally invasive and robotic cancer surgery',
          content: `Laparoscopic and robotic approaches are now used for many cancer operations, including colectomy, rectal resection, gastrectomy, nephrectomy, prostatectomy and hysterectomy. Their benefits are less pain, shorter stay and faster recovery, which may allow adjuvant therapy to start sooner. The oncological rules do not change: the same margins, the same lymphadenectomy, the same plane of dissection, no tumour breach, and retrieval of the specimen in a bag through a protected wound. Randomised trials in colon cancer showed oncological outcomes after laparoscopic resection broadly equivalent to open surgery in experienced hands.

The approach must be proven for each tumour rather than assumed. The LACC trial in early cervical cancer found lower disease-free and overall survival after minimally invasive radical hysterectomy than after open surgery, a reminder that a new technique can harm oncological outcome even when short-term recovery is better. A surgeon early in the learning curve, or in a unit without the necessary equipment, should not compromise the cancer operation to achieve a smaller incision; conversion to open surgery when the dissection is not progressing safely is good judgement, not failure.`,
        },
      ],
    },
    {
      title: 'Management of Regional Lymph Nodes',
      content: `Regional lymph node status is the most important prognostic factor in most carcinomas and in melanoma. Surgery to the nodes has three possible purposes: **staging** (to determine prognosis and the need for adjuvant therapy), **regional control** (to prevent uncontrolled nodal disease, which is painful, fungating and distressing), and, in some tumours, **survival benefit**. For many cancers the survival benefit of extensive lymphadenectomy over limited dissection is uncertain, and the main gains are accurate staging and regional control.

Lymphadenectomy can be therapeutic (removal of clinically involved nodes) or elective (prophylactic removal of clinically normal nodes at high risk of micrometastasis). Elective dissection carries the morbidity of lymphadenectomy for every patient, while only those with occult disease can benefit; this dilemma led to the development of sentinel lymph node biopsy.`,
      subsections: [
        {
          title: 'Sentinel lymph node biopsy',
          content: `The **sentinel lymph node (SLN)** is the first node (or nodes) receiving lymphatic drainage from the primary tumour. If the sentinel node is free of tumour, the remaining nodes in the basin are very likely to be free as well, and a complete dissection can be avoided.

**Technique:** a radioisotope (technetium-99m sulphur colloid or nanocolloid), a blue dye (patent blue or isosulfan blue), indocyanine green fluorescence or a combination is injected around the tumour or subareolar region. Preoperative lymphoscintigraphy maps the basin. At operation the hot and/or blue node(s) are removed through a small incision and examined in detail by serial sectioning and immunohistochemistry. The dual technique (isotope plus dye) gives the highest identification rate and lowest false-negative rate.

**Indications:** clinically and radiologically node-negative early breast cancer; cutaneous melanoma of intermediate thickness (and selected thin and thick melanomas); and increasingly in vulval, penile, cervical, endometrial and head and neck cancers in specialist centres.

**Contraindications:** clinically or cytologically proven nodal metastasis (in which case the nodes are treated directly), inflammatory breast cancer, and in some guidelines large or locally advanced tumours.

**Evidence:** in breast cancer, the ACOSOG Z0011 trial showed that in selected women with T1–T2 tumours and one or two positive sentinel nodes, treated with breast-conserving surgery, whole-breast radiotherapy and systemic therapy, omitting axillary dissection did not worsen survival or regional control. In melanoma, MSLT-I established the staging value of sentinel node biopsy, and MSLT-II showed that immediate completion lymph node dissection for a positive sentinel node did not improve melanoma-specific survival compared with nodal ultrasound surveillance.

In centres without isotope or dye, sentinel node biopsy is not available, and decisions are made by clinical and ultrasound assessment, with fine needle aspiration of suspicious nodes. Blue dye alone has a lower identification rate and a learning curve, and should be introduced with audit.`,
        },
        {
          title: 'Extent of lymphadenectomy',
          content: `| Cancer | Standard nodal surgery | Comment |
|---|---|---|
| Breast | Sentinel node biopsy if node-negative; axillary dissection (levels I–II) if node-positive and not suitable for de-escalation | Level III dissected only if grossly involved |
| Gastric | D2 lymphadenectomy in fit patients at experienced centres | Long-term follow-up of the Dutch D1/D2 trial showed lower locoregional recurrence and cancer-related death with D2 |
| Colon | Removal of the mesentery to the origin of the feeding vessel, with at least 12 nodes examined | Fewer than 12 nodes means staging may be inaccurate |
| Rectum | Total mesorectal excision | Lateral pelvic node dissection is used selectively, mainly in Japanese practice |
| Thyroid, differentiated | Therapeutic central or lateral neck dissection for involved nodes | Prophylactic central dissection is debated |
| Melanoma | Sentinel node biopsy; therapeutic dissection for clinically involved nodes | Completion dissection after positive SLN is no longer routine |
| Head and neck squamous cell carcinoma | Neck dissection, selective or modified radical | Elective neck dissection in early oral cancer improves survival over watchful waiting |

The morbidity of lymphadenectomy includes lymphoedema (particularly after axillary and inguinal dissection), seroma, wound infection and flap necrosis (especially in the groin), numbness, nerve injury (long thoracic, thoracodorsal, spinal accessory, marginal mandibular) and shoulder dysfunction.`,
        },
      ],
    },
    {
      title: 'Multimodal Therapy: Sequencing Surgery with Other Treatments',
      content: `Very few solid cancers are now treated by surgery alone beyond the earliest stages. The surgeon must understand what systemic therapy and radiotherapy can achieve so that each is used at the most effective point.

| Term | Definition | Purpose | Example |
|---|---|---|---|
| Neoadjuvant (preoperative) | Treatment given before definitive local therapy | Downstage, improve resectability, allow organ preservation, test tumour biology, treat micrometastases early | Chemotherapy for locally advanced breast cancer; chemoradiotherapy for locally advanced rectal cancer |
| Adjuvant (postoperative) | Treatment given after complete resection to patients with no detectable residual disease | Eradicate micrometastases and reduce recurrence | Chemotherapy for stage III colon cancer; endocrine therapy for hormone receptor-positive breast cancer |
| Perioperative | Treatment given both before and after surgery | Combine advantages of both | Perioperative chemotherapy for gastric adenocarcinoma |
| Definitive non-surgical | Treatment with curative intent without surgery | Organ and function preservation | Chemoradiotherapy for anal squamous cell carcinoma; for many laryngeal cancers |
| Consolidation or maintenance | Treatment after initial response | Prolong response | Selected systemic therapies |`,
      subsections: [
        {
          title: 'Neoadjuvant therapy',
          content: `The advantages of neoadjuvant treatment are that it shrinks the tumour (downstaging), sometimes converting an unresectable or borderline tumour to a resectable one; increases the chance of breast conservation or sphincter preservation; treats micrometastatic disease while the vascular supply is intact; ensures that the patient receives systemic therapy, which is frequently delayed or abandoned after complicated surgery; and gives an in vivo test of tumour sensitivity. The response, measured as **pathological complete response (pCR, ypT0N0)**, is strongly prognostic, particularly in HER2-positive and triple-negative breast cancer, and may guide further adjuvant therapy.

The disadvantages are that a tumour which does not respond may progress to unresectability during treatment, that the original extent may be lost if the tumour site is not marked (place a clip in a breast tumour before neoadjuvant chemotherapy), and that preoperative radiotherapy increases wound complications, particularly in sarcoma surgery. Patients must therefore be reviewed during neoadjuvant treatment and reimaged before surgery.

**Timing of surgery** after neoadjuvant therapy is tumour specific: typically about 3–6 weeks after the last dose of chemotherapy, once counts have recovered, and commonly 8–12 weeks after long-course chemoradiotherapy for rectal cancer, by which time the maximum response has developed. In selected patients with a clinical complete response of rectal cancer after chemoradiotherapy, a "watch and wait" approach with intensive surveillance is used in specialist centres; this requires reliable access to MRI and endoscopy and is not suitable where follow-up cannot be guaranteed.`,
        },
        {
          title: 'Adjuvant therapy',
          content: `Adjuvant therapy is given when the risk of recurrence after complete resection justifies its toxicity. The decision is based on the pathological stage and biology: for example, adjuvant chemotherapy is standard for node-positive (stage III) colon cancer and is considered in high-risk stage II disease; adjuvant endocrine therapy (tamoxifen or an aromatase inhibitor) is given for hormone receptor-positive breast cancer; anti-HER2 therapy is added for HER2-positive breast cancer; and adjuvant radiotherapy is given after breast-conserving surgery, after mastectomy for high-risk disease, after resection of high-grade sarcoma, and for close or positive margins in many sites. Adjuvant chemotherapy is ideally started within about 6–8 weeks of surgery; postoperative complications such as an anastomotic leak are a common reason for delay, which is one reason surgical quality affects survival beyond local control.`,
        },
        {
          title: 'Radiotherapy principles for surgeons',
          content: `Radiotherapy damages DNA, mainly through free radicals generated in the presence of oxygen; hypoxic tumours are relatively radioresistant. Dose is measured in grays (Gy) and divided into fractions to allow normal tissue repair between treatments. External beam radiotherapy is the commonest form; brachytherapy places a radioactive source within or next to the tumour (cervical cancer). Radiotherapy can be given preoperatively (smaller fields, better oxygenated tissue, but more wound complications), postoperatively (based on full pathology, but larger fields and a hypoxic surgical bed) or as definitive treatment. Late effects relevant to the surgeon include fibrosis, impaired wound healing, endarteritis, lymphoedema, radiation proctitis and enteritis, osteoradionecrosis, and radiation-induced second cancers such as angiosarcoma of the breast. Irradiated tissue heals poorly, so the surgeon operating in an irradiated field should plan well-vascularised flaps and avoid anastomoses in irradiated bowel where possible.`,
        },
        {
          title: 'Systemic therapy: what the surgeon must know',
          content: `| Class | Examples | Surgical relevance |
|---|---|---|
| Cytotoxic chemotherapy | Anthracyclines, taxanes, platinum agents, fluoropyrimidines | Myelosuppression and neutropenic sepsis; mucositis; impaired healing; cardiotoxicity (anthracyclines) |
| Endocrine therapy | Tamoxifen, aromatase inhibitors, androgen deprivation | Tamoxifen increases venous thromboembolism risk; consider stopping before major surgery per local policy |
| Anti-HER2 therapy | Trastuzumab, pertuzumab | Cardiotoxicity; monitor ejection fraction |
| Anti-angiogenic agents | Bevacizumab | Wound dehiscence, bleeding and bowel perforation; elective surgery is usually deferred for several weeks after the last dose |
| Tyrosine kinase inhibitors | Imatinib | Neoadjuvant and adjuvant use in gastrointestinal stromal tumour |
| Immune checkpoint inhibitors | Pembrolizumab, nivolumab | Immune-related colitis, hepatitis and endocrinopathies that may mimic surgical emergencies |

Chemotherapy drugs are prescribed by oncologists using body surface area and protocols; the surgeon is not expected to memorise regimens but must recognise their complications. A patient on chemotherapy who presents with fever must be assumed to have **neutropenic sepsis** until proved otherwise and treated with prompt broad-spectrum intravenous antibiotics according to local protocol, ideally within one hour, after blood cultures.`,
        },
      ],
    },
    {
      title: 'Surgery for Metastatic Disease and Cytoreduction',
      content: `Distant metastasis usually means that the cancer is incurable and that treatment should be systemic and palliative. There are, however, important exceptions in which surgery for metastases offers long-term survival or cure. The concept of **oligometastatic disease**, a limited number of metastases in a limited number of organs, recognises a state between localised and widespread cancer in which local treatment of all sites may be worthwhile.

**Colorectal liver metastases** are the best example. In selected patients whose liver metastases can be completely resected with an adequate future liver remnant, reported five-year survival after resection is of the order of 30–50% in surgical series, whereas long-term survival is rare without resection. Patients are selected by the MDT using imaging, response to chemotherapy and disease-free interval. Other indications for metastasectomy include pulmonary metastases from sarcoma and colorectal cancer, isolated adrenal or brain metastases in selected patients, and neuroendocrine liver metastases.

General criteria for metastasectomy are: the primary is controlled or controllable; all metastatic disease can be removed (or ablated) completely; there is no uncontrolled extrahepatic or extrathoracic disease; the patient is fit; and tumour biology is favourable, often judged by a long disease-free interval and stability or response on systemic therapy.`,
      subsections: [
        {
          title: 'Cytoreductive surgery',
          content: `**Cytoreduction (debulking)** removes as much tumour as possible when complete resection is not achievable. In most solid tumours incomplete resection confers no survival benefit and exposes the patient to morbidity without gain. Cytoreduction is justified only where reducing tumour volume makes other treatment more effective or relieves symptoms. The classic example is **advanced epithelial ovarian cancer**, in which complete cytoreduction (no macroscopic residual disease) or optimal cytoreduction (residual nodules under 1 cm) is associated with better survival when combined with platinum-based chemotherapy. **Cytoreductive surgery with hyperthermic intraperitoneal chemotherapy (HIPEC)** is used in highly selected patients with pseudomyxoma peritonei, peritoneal mesothelioma and limited peritoneal metastases from colorectal or ovarian cancer, in specialist centres, with patient selection guided by the peritoneal cancer index. Cytoreductive nephrectomy for metastatic renal cell carcinoma has a role in selected patients, but its place has been reduced in the era of effective systemic therapy.`,
        },
        {
          title: 'The primary tumour in stage IV disease',
          content: `Whether to remove an asymptomatic primary tumour in a patient with unresectable metastases is a frequent question. In general, for asymptomatic colorectal primaries with unresectable metastases, systemic therapy first is preferred, with surgery reserved for complications. For breast cancer with distant metastases, local surgery is generally reserved for symptom control (toilet mastectomy for a fungating or bleeding tumour) rather than survival. In each case the MDT weighs the risks of the operation against the risk of future complications from the primary.`,
        },
      ],
    },
    {
      title: 'Oncological Emergencies and Palliative Surgery',
      content: `Because many of our patients present late, emergencies are a large part of surgical oncology practice. The surgeon must recognise them, resuscitate the patient, establish the diagnosis and stage as far as time allows, and choose an intervention proportionate to the patient's prognosis and wishes.

| Emergency | Typical causes | Surgical or procedural options |
|---|---|---|
| Large bowel obstruction | Left-sided colorectal cancer | Resection with or without anastomosis; Hartmann's procedure; defunctioning stoma; endoscopic stent as palliation or bridge |
| Gastric outlet obstruction | Distal gastric or pancreatic head cancer | Gastrojejunostomy; duodenal stent; venting gastrostomy |
| Malignant dysphagia | Oesophageal or gastric cardia cancer | Self-expanding metal stent; feeding gastrostomy or jejunostomy; palliative radiotherapy |
| Obstructive jaundice | Pancreatic, biliary, periampullary cancer | Endoscopic or percutaneous biliary stent; surgical biliary bypass |
| Haemorrhage | Gastric cancer, fungating breast or skin tumour, bladder tumour | Endoscopic therapy; embolisation; palliative resection; haemostatic radiotherapy; toilet excision |
| Perforation | Gastric or colorectal cancer; chemotherapy-induced perforation | Laparotomy with resection or repair according to fitness and stage |
| Malignant spinal cord compression | Prostate, breast, lung, renal metastases; myeloma | Urgent high-dose corticosteroids, MRI, decompressive surgery in selected patients, radiotherapy |
| Superior vena cava obstruction | Lung cancer, lymphoma | Tissue diagnosis, stenting, radiotherapy or chemotherapy |
| Airway obstruction | Thyroid, laryngeal cancer | Tracheostomy; debulking |
| Malignant pleural effusion and ascites | Breast, ovary, gastric, lung | Drainage; pleurodesis; indwelling catheters |
| Hypercalcaemia of malignancy | Breast, lung, myeloma, squamous cancers | Intravenous fluids and bisphosphonate (medical emergency) |`,
      subsections: [
        {
          title: 'Principles of palliative surgery',
          content: `Palliative surgery aims to relieve a specific symptom with the least burden. Good palliative surgery follows several principles:

- **Define the goal** with the patient: relieve vomiting, allow eating, stop bleeding, control pain, avoid a fungating wound
- **Estimate prognosis** honestly; an operation with a two-week recovery is not justified in a patient with a life expectancy of three weeks
- **Choose the least invasive effective option**: endoscopic stents, radiological drainage and embolisation often achieve palliation with shorter hospital stays than surgery
- **Match durability to survival**: a surgical bypass is more durable than a stent and may be preferred in a patient expected to live many months
- **Plan for the whole illness**: a defunctioning stoma may be better than a resection that risks an anastomotic leak in a frail patient
- **Integrate palliative care**: pain control, nutrition, psychological and spiritual support, and care of the family

Examples include gastrojejunostomy for gastric outlet obstruction, toilet mastectomy for fungating breast cancer, amputation for a painful, infected and fungating limb tumour, and diverting colostomy for obstructing unresectable rectal cancer. Palliative surgery must not be confused with "having a go" at an unresectable tumour; an R2 resection that does not relieve a symptom only adds morbidity.`,
        },
        {
          title: 'Malignant spinal cord compression',
          content: `Back pain in a patient with known cancer, especially thoracic pain, pain worse on lying flat or coughing, or radicular pain, should be treated as possible spinal cord compression. Late signs include weakness, sensory level, and bladder or bowel dysfunction. Outcome depends on neurological function at the start of treatment; a patient who walks into hospital usually walks out, while one who is paraplegic rarely recovers. Management is urgent whole-spine MRI, high-dose corticosteroids (dexamethasone, commonly 16 mg daily orally or intravenously with gastric protection, although doses and use vary between guidelines), analgesia, and definitive treatment with radiotherapy or decompressive surgery and stabilisation in selected patients with good performance status and a reasonable prognosis.`,
        },
        {
          title: 'Fungating wounds',
          content: `Fungating malignant wounds (from breast, skin, head and neck or soft tissue tumours) are common in our practice and cause odour, exudate, bleeding, pain and social isolation. Management includes palliative radiotherapy or chemotherapy where available; toilet excision when feasible; topical metronidazole for odour; absorbent, non-adherent dressings; haemostatic measures (pressure, topical tranexamic acid, adrenaline-soaked gauze, silver nitrate cautery); and analgesia, including before dressing changes. Chronic non-healing ulcers and old burn scars should be biopsied, as Marjolin ulcers present this way and are curable if excised early.`,
        },
      ],
    },
    {
      title: 'Prevention, Screening and Risk-Reducing Surgery',
      content: `Preventing a cancer or detecting it early is far more effective than treating it late. Primary prevention removes the cause: tobacco control, hepatitis B vaccination (now part of the Nigerian childhood immunisation schedule), human papillomavirus vaccination for girls, treatment of Helicobacter pylori, control of schistosomiasis, sun protection for people with albinism, and early excision of chronic ulcers and unstable scars. Secondary prevention (screening) detects asymptomatic cancer or its precursors when cure is easier.

A screening programme is worthwhile only if the disease is an important health problem, has a recognisable early stage, can be treated more effectively at that stage, and there is an acceptable, safe and affordable test with adequate facilities for diagnosis and treatment of those who screen positive (Wilson and Jungner criteria). Programmes of proven value include cervical screening (cytology, HPV testing or visual inspection with acetic acid in low-resource settings), mammographic breast screening in older women, and colorectal cancer screening by faecal tests or colonoscopy. In settings without mammographic screening, clinical breast examination and breast awareness aim to downstage presentation.`,
      subsections: [
        {
          title: 'Risk-reducing (prophylactic) surgery',
          content: `| Condition | Cancer risk | Risk-reducing operation |
|---|---|---|
| Familial adenomatous polyposis (APC mutation) | Near-certain colorectal cancer without surgery | Proctocolectomy with ileal pouch, or colectomy with ileorectal anastomosis, usually in late adolescence or early adulthood |
| BRCA1 or BRCA2 mutation | High lifetime risk of breast and ovarian cancer | Risk-reducing bilateral mastectomy; bilateral salpingo-oophorectomy after childbearing |
| Hereditary diffuse gastric cancer (CDH1 mutation) | High risk of diffuse gastric cancer | Prophylactic total gastrectomy |
| Multiple endocrine neoplasia type 2 (RET mutation) | Medullary thyroid carcinoma | Prophylactic total thyroidectomy, timed by the specific mutation |
| Long-standing ulcerative colitis with dysplasia | Colorectal cancer | Proctocolectomy |
| Undescended testis | Increased testicular cancer risk | Orchidopexy (facilitates examination and may reduce risk) or orchidectomy in post-pubertal cases |

Genetic counselling and testing are prerequisites, and the decision is the patient's after full information. Genetic testing services remain limited in Nigeria, so a careful family history is the main tool for identifying families at risk.`,
        },
      ],
    },
    {
      title: 'Perioperative Care, Complications and Follow-up',
      content: `Cancer patients carry particular perioperative risks: malnutrition and cachexia, anaemia, venous thromboembolism, the effects of prior chemotherapy and radiotherapy, immunosuppression, and in our setting frequently HIV, hepatitis B, hypertension, diabetes and delayed presentation with dehydration and electrolyte disturbance.

**Preoperative optimisation** includes nutritional screening and support (often for 7–14 days before major surgery in severely malnourished patients, preferably by the enteral route), correction of anaemia, management of comorbidities, prehabilitation with exercise and breathing training where time allows, smoking cessation, and enhanced recovery protocols. **Venous thromboembolism** prophylaxis is essential: cancer, major surgery, immobility and chemotherapy all increase risk. Mechanical prophylaxis and low molecular weight heparin are standard (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and weight), and extended prophylaxis for about four weeks is recommended after major abdominal or pelvic cancer surgery by several guidelines.`,
      subsections: [
        {
          title: 'Complications specific to cancer surgery',
          content: `| Complication | Context | Prevention and management |
|---|---|---|
| Anastomotic leak | Gastrointestinal resections, especially low rectal and after radiotherapy | Good blood supply, no tension, defunctioning stoma for high-risk low anastomoses; early recognition by clinical signs and CT |
| Lymphoedema | Axillary, inguinal and pelvic lymphadenectomy; radiotherapy | Sentinel node biopsy where possible; early physiotherapy, compression, skin care |
| Seroma | Mastectomy, axillary and groin dissection | Drains, quilting sutures; aspiration if symptomatic |
| Flap necrosis | Groin dissection, mastectomy flaps | Careful flap thickness; avoid tension |
| Wound dehiscence and infection | Malnutrition, irradiated tissue, anti-angiogenic drugs | Nutritional optimisation; timing of surgery after treatment |
| Chyle leak | Neck dissection, retroperitoneal dissection, oesophagectomy | Low-fat or medium chain triglyceride diet; re-exploration if high output |
| Nerve injury | Neck, axillary and pelvic surgery | Identify and preserve nerves; inform the patient |
| Post-hepatectomy liver failure | Major liver resection | Adequate future liver remnant; portal vein embolisation where available |
| Tumour recurrence in the wound or port site | Spillage, breached tumour | Oncological technique; wound protection |

Psychological complications (depression, anxiety, altered body image after mastectomy, amputation or stoma) are common and frequently overlooked.`,
        },
        {
          title: 'Follow-up and survivorship',
          content: `Follow-up after cancer treatment aims to detect recurrence while it is still treatable, to detect second primary cancers, to manage the late effects of treatment, to support psychological and social recovery, and to audit results. Intensive follow-up is worthwhile only where early detection of recurrence changes outcome; for example, CEA and CT surveillance after colorectal cancer resection allow resection of liver or lung recurrences in some patients, whereas intensive imaging after breast cancer treatment has not been shown to improve survival, and annual mammography with clinical review is recommended instead. Follow-up schedules are therefore tumour specific and should follow national or international guidelines.

Late effects include lymphoedema, cardiotoxicity from anthracyclines and trastuzumab, infertility, premature menopause, neuropathy, second malignancies (particularly after radiotherapy and in childhood cancer survivors), and the functional effects of stomas and amputation. Patients should leave hospital with a written plan stating the diagnosis, stage, treatment received, planned follow-up and warning symptoms. In our setting, where patients may be lost to follow-up because of distance and cost, it is useful to record a reliable telephone number and a family contact, and to schedule follow-up with other clinic visits where possible.`,
        },
        {
          title: 'Prognosis and how it is reported',
          content: `Prognosis depends on the tumour (type, stage, grade, molecular biology), the patient (age, performance status, comorbidity) and the treatment (completeness of resection, quality of surgery, access to adjuvant therapy). Survival is reported as overall survival, disease-free survival or cancer-specific survival, commonly at five years. Five-year survival is an important benchmark but does not equal cure; some tumours (breast cancer, renal cell carcinoma, melanoma) can recur many years later. Survival curves are estimated by the Kaplan–Meier method. In Nigeria, survival is shortened mainly by advanced stage at presentation, incomplete treatment due to cost and access, and loss to follow-up, rather than by differences in surgical technique, so earlier presentation and completion of multimodal treatment are the greatest opportunities for improvement.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `The principles above apply to every patient, but their application must be adapted to the person and to the setting.`,
      subsections: [
        {
          title: 'Children',
          content: `Childhood cancers differ from adult cancers. They are mostly embryonal tumours, sarcomas, lymphomas and leukaemias rather than carcinomas, and many are highly chemosensitive, so that surgery is integrated into protocols from cooperative groups (such as the Children's Oncology Group and SIOP). Examples include Wilms tumour (nephrectomy with careful avoidance of tumour rupture, which upstages the tumour), neuroblastoma, hepatoblastoma, rhabdomyosarcoma, germ cell tumours and retinoblastoma. Burkitt lymphoma is treated primarily with chemotherapy; surgery is limited to biopsy and management of complications such as intussusception or obstruction, and extensive debulking is not indicated. Surgical decisions in children must consider growth, fertility, late effects of treatment and the family's understanding, and children should be treated in paediatric oncology units where possible.`,
        },
        {
          title: 'The elderly',
          content: `Age alone is not a contraindication to cancer surgery. Physiological age, frailty, cognition, functional reserve and the patient's own goals matter more than chronological age. A comprehensive geriatric assessment, including function, nutrition, cognition, mood, polypharmacy and social support, predicts complications better than age. Older patients are more likely to have comorbidities and to lose independence after major surgery, so less invasive or organ-preserving approaches (for example primary endocrine therapy for hormone receptor-positive breast cancer in a very frail woman) may be preferred. Under-treatment based on age alone is as much a failure as over-treatment.`,
        },
        {
          title: 'Cancer in pregnancy',
          content: `The commonest cancers in pregnancy are breast cancer, cervical cancer, melanoma, lymphoma and thyroid cancer. The diagnosis is often delayed because breast and abdominal changes are attributed to pregnancy, so a persistent breast lump in pregnancy must be investigated with ultrasound and core biopsy. Principles include multidisciplinary care with obstetricians; avoidance of ionising radiation where possible (ultrasound and MRI without gadolinium are preferred, and chest radiography with abdominal shielding is acceptable); surgery is possible in any trimester, with the second trimester the safest for elective procedures; chemotherapy with several standard agents can be given after the first trimester; and radiotherapy, endocrine therapy and anti-HER2 agents are generally deferred until after delivery. For breast cancer in pregnancy, mastectomy has traditionally been favoured in early pregnancy because radiotherapy must be postponed, but breast conservation is possible later in pregnancy when radiotherapy can be given after delivery. Sentinel node biopsy with radioisotope is considered safe by many guidelines, but blue dyes are avoided because of the risk of anaphylaxis.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In many parts of Nigeria and West Africa, surgical oncology is practised with limited access to histopathology, immunohistochemistry, frozen section, cross-sectional imaging, radiotherapy, chemotherapy drugs and intensive care, and with patients paying out of pocket. The principles remain the same; what changes is how they are achieved:

- **Get a tissue diagnosis anyway**: core biopsy needles are cheap and give more information than FNAC; send blocks to a referral laboratory for immunohistochemistry when needed
- **Stage with what is available**: careful clinical examination, chest radiography, abdominal ultrasound and liver function tests detect most gross metastases; reserve CT for patients in whom it will change management
- **Plan treatment as a team**: even an informal discussion with the pathologist, radiologist and oncologist improves decisions
- **Consider the whole pathway before starting**: if radiotherapy is unavailable after breast conservation, mastectomy may be the safer choice; if the family cannot afford chemotherapy, the role of neoadjuvant treatment changes
- **Avoid operations that cannot achieve their goal**: an incomplete resection of a sarcoma that then recurs is worse than referral to a centre where it can be removed properly
- **Use simple, durable palliation**: a well-placed stoma or gastrojejunostomy may serve better than an expensive stent that cannot be replaced
- **Document and audit**: hospital-based cancer registries feed population registries and provide the data needed to plan services
- **Advocate for earlier presentation**: community education, breast awareness and cervical screening programmes are the most cost-effective cancer interventions available

Task sharing, regional referral networks, national health insurance coverage for cancer care and the National Cancer Control Plan are important structural efforts. The surgeon's contribution is to apply the principles consistently, refer appropriately, and never let the limitations of the setting become an excuse for abandoning oncological discipline.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Surgery is the most effective single treatment for most solid cancers, but it is only one part of multidisciplinary care',
    'Never perform a definitive cancer operation without a tissue diagnosis, except in rare situations agreed by the multidisciplinary team',
    'Plan biopsies with the definitive operation in mind: longitudinal incisions on limbs, a single compartment, meticulous haemostasis',
    'TNM describes anatomical extent; prefixes c, p, yp and r show when and how stage was assigned; stage groups are site specific',
    'The R classification describes residual tumour after treatment; R0 resection is the goal of curative surgery',
    'Curative resection means en bloc removal with appropriate margins, within embryological planes, without tumour breach or spillage',
    'Lymph node status is the strongest prognostic factor in most carcinomas; sentinel node biopsy stages the node-negative basin with less morbidity',
    'Neoadjuvant therapy can downstage tumours, permit organ preservation and test tumour biology; pathological complete response is prognostic',
    'Selected oligometastatic disease, especially colorectal liver metastases, can be cured by complete resection',
    'Cytoreduction is beneficial only in specific tumours such as advanced ovarian cancer; incomplete resection of most solid tumours adds morbidity without benefit',
    'Palliative surgery must match the patient\'s prognosis and goals and should use the least invasive effective option',
    'Late presentation is the main cause of poor cancer outcomes in Nigeria; prevention, screening and early diagnosis offer the greatest gains',
  ],

  examTips: [
    'When asked about the management of any cancer, structure the answer as: confirm diagnosis (tissue), stage, assess fitness, MDT, intent, then treatment by stage, followed by follow-up',
    'Know the difference between resectability (a property of the tumour) and operability (a property of the patient), and give an example of each',
    'Be precise about neoadjuvant, adjuvant and perioperative therapy, and give one landmark example of each',
    'Quote the evidence correctly: Fisher (NSABP B-06) for breast conservation, Heald for TME, ACOSOG Z0011 for omitting axillary dissection, MSLT-I and MSLT-II for melanoma sentinel nodes',
    'In a clinical case, always examine and mention the regional lymph nodes and the common sites of distant metastasis before discussing treatment',
    'Draw and use tables for TNM, the R classification and ECOG performance status in essay answers; examiners reward clear classification',
    'For Part II candidates, be ready to discuss how you would adapt standard guidelines when radiotherapy, immunohistochemistry or sentinel node mapping is unavailable',
  ],

  clinicalPearls: [
    'A tumour that looks adherent to an adjacent organ should be resected en bloc with it; dissecting the plane at operation risks cutting through malignant invasion',
    'Place a marker clip in a breast tumour before neoadjuvant chemotherapy; after a complete clinical response there may be nothing left to find',
    'A poorly placed biopsy is the commonest avoidable cause of amputation in extremity sarcoma; refer before biopsy if you will not do the resection',
    'Back pain in a patient with cancer is spinal metastasis until proven otherwise; act before the patient loses the ability to walk',
    'Fever in a patient who has had chemotherapy in the last few weeks is neutropenic sepsis until proven otherwise; give antibiotics before waiting for the blood count',
    'Biopsy every chronic ulcer that changes character or fails to heal, especially in an old burn scar or in a person with albinism',
    'For lymphoma, send a whole excised lymph node, partly fresh if possible; a fine needle aspirate cannot classify lymphoma',
    'A severely malnourished, dehydrated cancer patient with poor performance status may become fit for surgery after one to two weeks of resuscitation and feeding',
  ],

  commonMistakes: [
    'Operating for cancer on clinical suspicion without histology, leading to radical surgery for benign disease such as tuberculosis or osteomyelitis',
    'Shelling out a soft tissue mass assumed to be a lipoma without imaging or biopsy, leaving a contaminated field and positive margins in a sarcoma',
    'Performing a major resection without staging the chest and abdomen, only to find metastatic disease that made the operation futile',
    'Sending unorientated specimens with no clinical details, so that margin status and stage cannot be reported accurately',
    'Undertaking palliative operations with curative-scale morbidity in patients with very limited life expectancy',
    'Using FNAC to diagnose lymphoma or sarcoma, or relying on a negative FNAC to exclude malignancy in a suspicious lump',
    'Delaying adjuvant therapy because of avoidable postoperative complications or failure to refer to oncology after the histology report',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on principles of surgical oncology.`,
    `Brierley JD, Gospodarowicz MK, Wittekind C, editors. TNM Classification of Malignant Tumours. 8th ed. Union for International Cancer Control. Oxford: Wiley-Blackwell; 2017.`,
    `Amin MB, Edge SB, Greene FL, et al, editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `DeVita VT Jr, Lawrence TS, Rosenberg SA, editors. DeVita, Hellman, and Rosenberg's Cancer: Principles and Practice of Oncology. 11th ed. Philadelphia: Wolters Kluwer; 2019.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.`,
    `Hanahan D, Weinberg RA. Hallmarks of cancer: the next generation. Cell. 2011;144(5):646–674.`,
    `Fisher B, Anderson S, Bryant J, et al. Twenty-year follow-up of a randomized trial comparing total mastectomy, lumpectomy, and lumpectomy plus irradiation for the treatment of invasive breast cancer. N Engl J Med. 2002;347(16):1233–1241.`,
    `Heald RJ, Ryall RD. Recurrence and survival after total mesorectal excision for rectal cancer. Lancet. 1986;1(8496):1479–1482.`,
    `Giuliano AE, Hunt KK, Ballman KV, et al. Axillary dissection vs no axillary dissection in women with invasive breast cancer and sentinel node metastasis: a randomized clinical trial. JAMA. 2011;305(6):569–575.`,
    `Morton DL, Thompson JF, Cochran AJ, et al. Final trial report of sentinel-node biopsy versus nodal observation in melanoma. N Engl J Med. 2014;370(7):599–609.`,
    `Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med. 2017;376(23):2211–2222.`,
    `Oken MM, Creech RH, Tormey DC, et al. Toxicity and response criteria of the Eastern Cooperative Oncology Group. Am J Clin Oncol. 1982;5(6):649–655.`,
    `Sullivan R, Alatise OI, Anderson BO, et al. Global cancer surgery: delivering safe, affordable, and timely cancer surgery. Lancet Oncol. 2015;16(11):1193–1224.`,
    `Federal Ministry of Health, Nigeria. National Cancer Control Plan 2018–2022. Abuja: Federal Ministry of Health; 2018.`,
    `Songun I, Putter H, Kranenbarg EM, Sasako M, van de Velde CJ. Surgical treatment of gastric cancer: 15-year follow-up results of the randomised nationwide Dutch D1D2 trial. Lancet Oncol. 2010;11(5):439–449.`,
    `D'Cruz AK, Vaish R, Kapre N, et al. Elective versus therapeutic neck dissection in node-negative oral cancer. N Engl J Med. 2015;373(6):521–529.`,
    `Ramirez PT, Frumovitz M, Pareja R, et al. Minimally invasive versus abdominal radical hysterectomy for cervical cancer. N Engl J Med. 2018;379(20):1895–1904.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man presents with a painless, firm 9 cm mass deep to the fascia in the anterior thigh, enlarging over four months. MRI shows a heterogeneous intramuscular lesion in the quadriceps compartment. What is the most appropriate next step?`,
      options: [
        `Excision biopsy through a transverse incision over the most prominent part`,
        `Fine needle aspiration cytology to confirm malignancy before any further plan`,
        `Image-guided core needle biopsy along a longitudinal tract that can be excised with the tumour`,
        `Marginal excision (shelling out) to relieve symptoms and obtain the diagnosis`,
        `Incisional biopsy through the medial compartment to avoid the femoral nerve`,
      ],
      correctAnswer: 2,
      explanation: `A deep mass over 5 cm is a sarcoma until proven otherwise. Core needle biopsy along a longitudinal tract, planned with the surgeon who will resect, gives architecture and grade while keeping the tract excisable. Transverse incisions and approaches through another compartment contaminate tissue that must then be removed, risking amputation. FNAC lacks architecture for sarcoma typing and grading. Shelling out leaves positive margins and a contaminated field that makes later wide excision more difficult.`,
    },
    {
      id: 'q2',
      question: `After a low anterior resection for rectal adenocarcinoma, the pathology report states: tumour invades the perirectal fat, 2 of 18 lymph nodes involved, tumour 0.5 mm from the circumferential resection margin, no distant metastasis known. The patient had no preoperative therapy. Which statement best describes this result?`,
      options: [
        `pT3 N1, with a circumferential margin under 1 mm that is regarded as involved and predicts local recurrence`,
        `pT3 N1 with an R0 resection, because tumour is not at the inked surface`,
        `ypT3 N1, because staging is from the resected specimen`,
        `pT4 N2, because tumour lies within 1 mm of the margin`,
        `cT3 N1 R2, because tumour was left in the pelvis`,
      ],
      correctAnswer: 0,
      explanation: `Invasion into perirectal fat is T3, and one to three nodes is N1; the p prefix applies because staging is from the specimen without prior therapy. In rectal cancer a circumferential margin of 1 mm or less is conventionally regarded as involved and strongly predicts local recurrence. The yp prefix is used only after neoadjuvant therapy. Proximity to the margin does not change T or N. R2 means macroscopic residual tumour, and the c prefix denotes clinical staging.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old woman has a 6 cm breast cancer with matted axillary nodes (cT3 N2 M0), HER2-positive. The surgeon plans neoadjuvant chemotherapy with anti-HER2 therapy before surgery. Which step taken before starting treatment is most important for the later operation?`,
      options: [
        `Excision biopsy of the primary tumour to obtain more tissue for receptor testing`,
        `Sentinel lymph node biopsy to establish the baseline nodal status`,
        `Bilateral mammography repeated monthly during chemotherapy`,
        `Immediate axillary clearance to reduce the nodal burden`,
        `Placement of a radiopaque marker clip in the tumour, and in a biopsied node where possible`,
      ],
      correctAnswer: 4,
      explanation: `HER2-positive tumours often respond completely to neoadjuvant therapy, after which the tumour bed may be impalpable and invisible on imaging. A marker clip lets the surgeon localise and excise the correct area and confirm removal of the marked node. Excision biopsy would defeat the purpose of neoadjuvant therapy and response assessment. Sentinel node biopsy is not appropriate for clinically matted nodes. Monthly mammography adds radiation without benefit, and immediate clearance negates downstaging.`,
    },
    {
      id: 'q4',
      question: `At laparotomy for a sigmoid colon cancer, the tumour is found densely adherent to the dome of the bladder. There is no evidence of liver or peritoneal metastasis. What is the best operative strategy?`,
      options: [
        `Dissect the tumour off the bladder in the plane of adhesion and complete a standard sigmoid colectomy`,
        `En bloc sigmoid colectomy with partial cystectomy and repair of the bladder`,
        `Abandon resection, form a defunctioning colostomy and refer for chemotherapy`,
        `Perform a palliative bypass between the descending colon and rectum`,
        `Biopsy the adhesion, close and return after frozen section results`,
      ],
      correctAnswer: 1,
      explanation: `Adhesion of a colorectal cancer to an adjacent organ is malignant invasion in a substantial proportion of cases and cannot be distinguished from inflammation at operation. En bloc resection of the adherent bladder segment gives the best chance of an R0 resection and cure. Separating the plane risks cutting through tumour, causing spillage and an R1 or R2 resection. Abandoning resection or bypassing denies cure to a patient with localised disease, and biopsy of the adhesion breaches the tumour.`,
    },
    {
      id: 'q5',
      question: `A 58-year-old man with a resected stage III colon cancer is found on surveillance CT to have three metastases confined to the right lobe of the liver. The rest of the staging is clear, and his performance status is ECOG 0 (fully active). What is the most appropriate approach?`,
      options: [
        `Palliative chemotherapy only, because stage IV colorectal cancer is incurable`,
        `Best supportive care with analgesia and follow-up`,
        `Whole-liver radiotherapy`,
        `Multidisciplinary review for resection, with perioperative systemic therapy, aiming for cure`,
        `Repeat CT after six months to assess tumour biology before any treatment`,
      ],
      correctAnswer: 3,
      explanation: `Colorectal liver metastases that can be completely resected with an adequate future liver remnant, without extrahepatic disease, in a fit patient, are potentially curable; long-term survival of the order of 30–50% is reported after resection. The plan is made by the MDT and usually combines resection with systemic therapy. Treating him as incurable or offering supportive care alone denies a real chance of cure. Whole-liver radiotherapy is not curative, and a six-month delay risks progression beyond resectability.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old woman with a 2 cm invasive ductal carcinoma, clinically and ultrasonographically node-negative, undergoes breast-conserving surgery with sentinel node biopsy. One of three sentinel nodes contains a 4 mm metastasis. She will receive whole-breast radiotherapy and systemic therapy. What is the best management of the axilla?`,
      options: [
        `Completion axillary dissection of levels I–III`,
        `No further axillary surgery, based on the ACOSOG Z0011 trial`,
        `Conversion to mastectomy with axillary clearance`,
        `Repeat sentinel node biopsy with a different tracer`,
        `Axillary dissection only if the oestrogen receptor is negative`,
      ],
      correctAnswer: 1,
      explanation: `ACOSOG Z0011 randomised women with T1–T2 tumours, no palpable nodes and one or two positive sentinel nodes, treated by breast conservation, whole-breast radiotherapy and systemic therapy, and found no survival or regional control benefit from completion dissection. This patient fits those criteria, so further axillary surgery adds lymphoedema risk without benefit. Mastectomy is not indicated. Repeat sentinel mapping has no role. Receptor status does not determine the need for dissection in this setting.`,
    },
    {
      id: 'q7',
      question: `A surgeon reviews his gastrectomy series and finds that many pathology reports state "margins cannot be assessed". Which change in practice will most directly address this?`,
      options: [
        `Use a longer proximal margin in every case`,
        `Request frozen section on every lymph node`,
        `Send specimens in saline so the pathologist can examine them fresh`,
        `Perform D2 lymphadenectomy routinely`,
        `Orientate specimens with marking sutures, give clinical details, and fix promptly in adequate formalin`,
      ],
      correctAnswer: 4,
      explanation: `An RX report (residual tumour cannot be assessed) most often reflects an unorientated specimen, missing clinical information or poor fixation. Marking sutures, a full request form and prompt fixation in about ten times the specimen volume of formalin allow margins to be identified and reported. Longer margins and D2 dissection do not make margins assessable. Frozen section of every node is not practical or useful. Specimens left in saline autolyse unless the laboratory has arranged immediate fresh handling.`,
    },
    {
      id: 'q8',
      question: `A 62-year-old woman with metastatic breast cancer presents with a fungating, foul-smelling, intermittently bleeding chest wall mass involving the whole breast. She has liver metastases and an ECOG performance status of 2 (ambulatory, self-caring). Her main complaints are the odour and bleeding. What is the most appropriate surgical intent?`,
      options: [
        `Palliative toilet mastectomy if the wound can be closed, to control odour and bleeding`,
        `Modified radical mastectomy with axillary clearance for cure`,
        `Liver resection followed by mastectomy`,
        `No surgery under any circumstances because she has stage IV disease`,
        `Neoadjuvant chemotherapy followed by breast-conserving surgery`,
      ],
      correctAnswer: 0,
      explanation: `With liver metastases cure is not the aim, but a fungating, bleeding tumour severely impairs quality of life. A toilet mastectomy, where the defect can be closed or covered, can control odour, bleeding and exudate, combined with systemic therapy and palliative care. A curative modified radical mastectomy with clearance adds morbidity without benefit. Liver resection is not indicated for breast metastases in this setting. Stage IV disease does not forbid palliative surgery, and breast conservation is irrelevant here.`,
    },
    {
      id: 'q9',
      question: `Which of the following best illustrates the difference between resectability and operability?`,
      options: [
        `A 2 cm thyroid nodule with benign cytology in a fit young woman`,
        `A fit patient with an early gastric cancer that can be removed by gastrectomy`,
        `A small, resectable colon cancer in an 80-year-old with severe heart failure and ECOG 4`,
        `A metastatic pancreatic cancer in a frail patient`,
        `A melanoma in situ treated by wide excision under local anaesthesia`,
      ],
      correctAnswer: 2,
      explanation: `Resectability is a property of the tumour, and operability a property of the patient. A small colon cancer can be removed technically, so it is resectable, but a patient with severe heart failure and ECOG 4 may not survive or benefit from a major operation, so is inoperable. The fit patient with early gastric cancer is both resectable and operable. Metastatic pancreatic cancer in a frail patient is neither. The benign nodule and melanoma in situ do not illustrate the distinction.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man has an irregular, variably pigmented 1.5 cm lesion with a small ulcerated area on the sole of the foot, enlarging over a year. There are no palpable inguinal nodes. What is the most appropriate initial procedure?`,
      options: [
        `Wide local excision with 2 cm margins and inguinal lymph node dissection`,
        `Shave biopsy of the raised part for histology`,
        `Cryotherapy, followed by review in three months`,
        `Excision biopsy with a narrow 1–3 mm margin, then definitive treatment according to Breslow thickness`,
        `Below-knee amputation because acral melanoma has a poor prognosis`,
      ],
      correctAnswer: 3,
      explanation: `A suspected melanoma should be excised completely with a narrow margin so that the pathologist can measure Breslow thickness, which determines the definitive excision margin and whether sentinel node biopsy is indicated. Immediate wide excision and node dissection without histology is premature. A shave biopsy can transect the lesion and prevent accurate thickness measurement. Cryotherapy destroys the lesion without diagnosis. Amputation is not the treatment of primary acral melanoma, which is managed by wide excision and reconstruction.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old woman with known metastatic breast cancer presents with four weeks of thoracic back pain worse at night and on coughing. She can walk and has no neurological deficit. What is the most appropriate immediate action?`,
      options: [
        `Urgent whole-spine MRI and start corticosteroids while arranging oncology and spinal review`,
        `Prescribe analgesics and review in the clinic in four weeks`,
        `Request plain radiographs and refer to physiotherapy if normal`,
        `Arrange elective bone scan at the next available date`,
        `Admit for bed rest and traction`,
      ],
      correctAnswer: 0,
      explanation: `Back pain in a patient with cancer, particularly thoracic pain worse lying flat or on coughing, suggests spinal metastasis with impending cord compression. Neurological outcome depends on function at the start of treatment, so urgent whole-spine MRI and early corticosteroids, followed by radiotherapy or surgery, are needed before deficits develop. Delayed review or elective bone scanning risk paraplegia. Plain radiographs miss early metastases and cord compression, and traction has no role.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old woman with locally advanced low rectal cancer completes long-course chemoradiotherapy. Pelvic MRI and endoscopy six weeks later show marked tumour shrinkage. She asks when surgery should be done. What is the most appropriate answer?`,
      options: [
        `Immediately, because tumour regrowth begins once radiotherapy ends`,
        `After one year, to allow fibrosis to settle`,
        `Typically about 8–12 weeks after completing chemoradiotherapy, after reassessment`,
        `Surgery is no longer required because the tumour has shrunk`,
        `Only if CEA rises during follow-up`,
      ],
      correctAnswer: 2,
      explanation: `The response of rectal cancer to chemoradiotherapy continues for weeks after treatment ends, so surgery is commonly performed about 8–12 weeks afterwards, after restaging. Operating immediately sacrifices further response and coincides with acute radiation effects. Waiting a year allows regrowth and fibrosis. Shrinkage is not a complete response; "watch and wait" is reserved for a confirmed clinical complete response in specialist centres with reliable surveillance. Waiting for a CEA rise is not an accepted strategy.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old woman has a strong family history of breast and ovarian cancer and is found to carry a pathogenic BRCA1 mutation. She has completed her family. Which intervention gives the greatest reduction in her ovarian cancer risk?`,
      options: [
        `Annual CA 125 measurement`,
        `Annual transvaginal ultrasound`,
        `Combined oral contraceptive pill`,
        `Bilateral risk-reducing mastectomy`,
        `Risk-reducing bilateral salpingo-oophorectomy`,
      ],
      correctAnswer: 4,
      explanation: `Ovarian cancer screening with CA 125 and transvaginal ultrasound has not reliably detected disease early enough to reduce mortality in BRCA carriers. Risk-reducing salpingo-oophorectomy, after childbearing is complete, markedly reduces the risk of ovarian and fallopian tube cancer and is the recommended intervention. The oral contraceptive reduces risk modestly. Bilateral mastectomy reduces breast, not ovarian, cancer risk, although it may also be discussed with her after counselling.`,
    },
    {
      id: 'q14',
      question: `A 65-year-old man with an obstructing, unresectable carcinoma of the gastric antrum and multiple liver metastases has persistent vomiting. His estimated life expectancy is several months, and his performance status is ECOG 2 (ambulatory, self-caring). What is the best palliative option where endoscopic stenting is unavailable?`,
      options: [
        `Total gastrectomy with D2 lymphadenectomy`,
        `Nasogastric decompression indefinitely`,
        `Feeding jejunostomy alone`,
        `Gastrojejunostomy`,
        `Distal gastrectomy with liver resection`,
      ],
      correctAnswer: 3,
      explanation: `Gastrojejunostomy relieves gastric outlet obstruction, allows oral intake and is durable over several months of survival, making it the appropriate palliative operation when stenting is unavailable. Total gastrectomy with D2 dissection is a curative-scale operation with high morbidity, inappropriate with liver metastases. A permanent nasogastric tube is distressing and not a solution. A feeding jejunostomy alone provides nutrition but does not stop vomiting. Liver resection has no role in metastatic gastric cancer of this extent.`,
    },
    {
      id: 'q15',
      question: `A 6-year-old boy presents with a rapidly enlarging jaw mass and abdominal swelling. Biopsy confirms Burkitt lymphoma. What is the role of surgery in his management?`,
      options: [
        `Radical excision of the jaw mass and abdominal debulking before chemotherapy`,
        `Limited to obtaining diagnostic tissue and treating complications such as intussusception or obstruction`,
        `Hemimandibulectomy followed by radiotherapy`,
        `Excision of all involved lymph node groups`,
        `Second-look laparotomy after chemotherapy in all cases`,
      ],
      correctAnswer: 1,
      explanation: `Burkitt lymphoma is one of the fastest-growing human tumours and is highly chemosensitive. Treatment is primarily chemotherapy, with careful management of tumour lysis syndrome. The surgeon's role is to obtain diagnostic tissue with minimal morbidity and to manage surgical complications such as intussusception, obstruction or perforation. Radical excision, hemimandibulectomy and lymph node clearance add morbidity and delay chemotherapy without benefit. Routine second-look laparotomy is not indicated.`,
    },
    {
      id: 'q16',
      question: `A 47-year-old woman with advanced epithelial ovarian cancer and extensive peritoneal disease is fit for surgery. Which statement about cytoreductive surgery in her case is correct?`,
      options: [
        `It has no role, because peritoneal disease means systemic therapy only`,
        `It should be limited to biopsy, because any residual disease negates its benefit`,
        `It is indicated for all solid tumours with peritoneal spread`,
        `Complete or optimal cytoreduction, combined with platinum-based chemotherapy, is associated with improved survival`,
        `It replaces the need for chemotherapy if no visible disease remains`,
      ],
      correctAnswer: 3,
      explanation: `Advanced ovarian cancer is the classic tumour in which cytoreduction improves survival; the less residual disease after surgery, the better the outcome, and complete cytoreduction is the goal, combined with platinum-based chemotherapy. Peritoneal disease does not exclude surgery here. Limiting surgery to biopsy denies benefit. Cytoreduction is not beneficial in most solid tumours with peritoneal spread. Even after complete cytoreduction, chemotherapy is still required because of microscopic disease.`,
    },
    {
      id: 'q17',
      question: `A 38-year-old man has a 4 cm ulcer that has slowly enlarged over a 20-year-old burn scar on his leg. The edge is raised and everted. The inguinal nodes are not palpable. What is the most appropriate first step?`,
      options: [
        `Biopsy of the ulcer edge, including adjacent normal-looking skin, from more than one site`,
        `Split-thickness skin grafting after wound bed preparation`,
        `Long-term dressings and antibiotics`,
        `Below-knee amputation`,
        `Elective inguinal lymph node dissection`,
      ],
      correctAnswer: 0,
      explanation: `A slowly growing ulcer with a raised everted edge in an old burn scar suggests a Marjolin ulcer (squamous cell carcinoma). Tissue diagnosis comes first: incisional biopsies from the edge, at more than one site because the tumour may be patchy. Grafting or dressing a malignant ulcer delays curative treatment. Amputation is considered only for extensive, deep or bone-invading disease after diagnosis and staging. Elective node dissection without histology or clinical nodal disease is not indicated.`,
    },
    {
      id: 'q18',
      question: `A 52-year-old man on cycle three of adjuvant chemotherapy for gastric cancer presents with a temperature of 38.6 °C, rigors and a pulse rate of 118 per minute. His last chemotherapy was 10 days ago. What is the most appropriate immediate management?`,
      options: [
        `Wait for the full blood count before deciding whether antibiotics are needed`,
        `Take blood cultures and give broad-spectrum intravenous antibiotics without delay according to the neutropenic sepsis protocol`,
        `Prescribe oral paracetamol and review the next day`,
        `Perform an urgent CT abdomen before any treatment`,
        `Give granulocyte colony-stimulating factor alone`,
      ],
      correctAnswer: 1,
      explanation: `Fever about 7–14 days after chemotherapy is neutropenic sepsis until proven otherwise, and delay in antibiotics increases mortality. Blood cultures should be taken and empirical broad-spectrum intravenous antibiotics started promptly, ideally within an hour, without waiting for the count. Paracetamol and delayed review are dangerous. CT may be needed later to find a source but must not delay antibiotics. Growth factor support is an adjunct, not a substitute for antibiotics.`,
    },
    {
      id: 'q19',
      question: `A 70-year-old woman with a large but resectable rectal cancer is being considered for neoadjuvant therapy. Which of the following is a recognised disadvantage of neoadjuvant treatment?`,
      options: [
        `It prevents later pathological assessment of response`,
        `It always makes sphincter preservation impossible`,
        `It cannot treat micrometastatic disease`,
        `It requires a tissue diagnosis to be repeated after treatment`,
        `A non-responding tumour may progress during treatment, and pelvic radiotherapy increases wound complications`,
      ],
      correctAnswer: 4,
      explanation: `The main disadvantages of neoadjuvant therapy are that a tumour which does not respond may progress during treatment, and that preoperative radiotherapy increases wound and perineal complications; patients must therefore be reassessed before surgery. Pathological response is in fact assessable after neoadjuvant therapy and is prognostic. Downstaging can improve, not prevent, sphincter preservation. Early treatment of micrometastases is one of its advantages, and the original diagnostic biopsy remains valid.`,
    },
    {
      id: 'q20',
      question: `A resident is asked why at least 12 lymph nodes should be examined after resection of a colon cancer. What is the best explanation?`,
      options: [
        `Removing 12 nodes is itself curative in node-positive disease`,
        `Fewer than 12 nodes indicate that the tumour is node-negative`,
        `Examining fewer nodes risks understaging, so patients who need adjuvant chemotherapy may not receive it`,
        `Twelve nodes are needed to calculate the R classification`,
        `It is required only for rectal cancers after chemoradiotherapy`,
      ],
      correctAnswer: 2,
      explanation: `The number of nodes examined reflects the adequacy of the mesenteric resection and the pathological examination. When fewer than 12 nodes are examined, some node-positive (stage III) cancers are misclassified as stage II, and patients may be denied adjuvant chemotherapy. Removing nodes is not curative in itself. A low count does not prove node-negativity. The R classification relates to residual tumour, not nodal count. After chemoradiotherapy, rectal specimens often yield fewer nodes, so the threshold is not specifically required there.`,
    },
    {
      id: 'q21',
      question: `A 29-year-old woman, 20 weeks pregnant, has a 3 cm breast lump. Core biopsy confirms invasive ductal carcinoma, and staging shows no distant disease. Which statement about her management is correct?`,
      options: [
        `Termination of pregnancy is required before any cancer treatment`,
        `Surgery can be performed during pregnancy, and several chemotherapy agents can be given after the first trimester`,
        `Radiotherapy to the breast should be given during pregnancy to avoid delay`,
        `Staging should be done with CT of chest, abdomen and pelvis with contrast`,
        `Tamoxifen should be started immediately while awaiting delivery`,
      ],
      correctAnswer: 1,
      explanation: `Breast cancer in pregnancy is managed by a multidisciplinary team. Surgery is possible in any trimester, and several standard chemotherapy agents are given after the first trimester. Termination does not improve maternal survival and is not required. Radiotherapy and tamoxifen are deferred until after delivery because of fetal risk. Staging uses ultrasound, chest radiography with shielding and non-contrast MRI where needed rather than CT of the abdomen and pelvis.`,
    },
    {
      id: 'q22',
      question: `A 60-year-old man with a 5 cm left-sided colon cancer presents with complete large bowel obstruction, a distended abdomen and a caecum of 12 cm on imaging. He is ECOG 1 with no evidence of metastases on CT. What is the most appropriate management after resuscitation?`,
      options: [
        `Palliative bypass between the transverse colon and sigmoid colon`,
        `Colonoscopic biopsy and discharge for elective surgery in four weeks`,
        `Neoadjuvant chemotherapy before any operation`,
        `Conservative management with a rectal tube until the obstruction resolves`,
        `Urgent oncological resection, with an anastomosis or end colostomy according to the patient's condition and findings`,
      ],
      correctAnswer: 4,
      explanation: `Complete obstruction with a dilated caecum risks perforation and needs urgent relief. In a fit patient without metastases, an oncological resection with appropriate lymphadenectomy offers both relief and potential cure; whether to anastomose or form an end colostomy (Hartmann's procedure) depends on physiology, bowel condition and experience. A stent as a bridge to surgery is an alternative where available. Bypass is palliative, delay or chemotherapy risks perforation, and a rectal tube does not relieve a proximal malignant obstruction.`,
    },
    {
      id: 'q23',
      question: `A 76-year-old woman, independent and active with good cognition, has a resectable stage II colon cancer. Her daughter asks whether she is "too old for surgery". What is the most appropriate approach?`,
      options: [
        `Recommend non-operative care because of her age`,
        `Offer surgery only if she is under 75 years of physiological age on the ASA scale`,
        `Base the decision on a geriatric assessment of function, comorbidity and her own goals, rather than age alone`,
        `Recommend chemotherapy alone to avoid the risks of an operation`,
        `Delay any decision until she develops symptoms of obstruction`,
      ],
      correctAnswer: 2,
      explanation: `Chronological age alone is not a contraindication to cancer surgery. Functional status, frailty, comorbidity, cognition and the patient's own goals predict outcome better than age, and a geriatric assessment helps the decision. An independent, active 76-year-old with resectable colon cancer will usually benefit from resection. Withholding surgery or offering chemotherapy alone on age grounds is undertreatment. The ASA grade does not measure physiological age, and waiting for obstruction converts an elective operation into a riskier emergency.`,
    },
    {
      id: 'q24',
      question: `In the original Halstedian concept of breast cancer spread, which was later challenged by Fisher's trials, which statement was assumed to be true?`,
      options: [
        `Cancer spreads in an orderly fashion from the primary to regional nodes and only then to distant sites, so more radical local surgery improves cure`,
        `Breast cancer is a systemic disease from the outset, so the extent of local surgery has little effect on survival`,
        `Lymph nodes are biologically unimportant and should not be removed`,
        `Radiotherapy is more effective than surgery for local control`,
        `Distant metastases arise only from haematogenous spread via the internal jugular vein`,
      ],
      correctAnswer: 0,
      explanation: `Halsted believed breast cancer spread centrifugally and in an orderly way from breast to axillary nodes and only later to distant sites, justifying radical mastectomy. Fisher's NSABP trials showed that less extensive local surgery with radiotherapy gave equivalent survival, supporting the idea that breast cancer is often systemic at diagnosis, which is option B. The other statements do not represent either hypothesis: nodes carry prognostic and regional-control importance, and the venous route described is incorrect.`,
    },
    {
      id: 'q25',
      question: `A district hospital surgeon sees a 48-year-old woman with a 4 cm breast lump and a clinically involved axilla. There is no radiotherapy service within the region, and the family can afford only limited treatment. Core biopsy confirms invasive carcinoma, and staging is clear. Which approach best applies surgical oncology principles to this setting?`,
      options: [
        `Breast-conserving surgery and sentinel node biopsy, as in high-income guidelines`,
        `Lumpectomy only, deferring all axillary surgery`,
        `Excision biopsy and follow-up without further treatment`,
        `Modified radical mastectomy with axillary dissection, with systemic therapy planned in discussion with oncology`,
        `Bilateral mastectomy to prevent contralateral disease`,
      ],
      correctAnswer: 3,
      explanation: `Breast conservation depends on postoperative radiotherapy, which is unavailable here, so mastectomy is the safer local treatment. With clinically involved nodes, sentinel node biopsy is inappropriate and axillary dissection is indicated. Systemic therapy is planned with oncology according to receptor status and affordability. Lumpectomy without axillary treatment or radiotherapy leaves an unacceptable risk of local and regional recurrence. Excision biopsy alone is inadequate, and bilateral mastectomy is not indicated without a genetic or high-risk indication.`,
    },
  ],
};

export default article;
