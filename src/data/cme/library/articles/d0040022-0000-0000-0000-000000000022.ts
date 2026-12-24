import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Renal Cell Carcinoma: Diagnosis, Staging and Surgical Management`,

  overview: `Renal cell carcinoma (RCC) is the commonest malignant tumour of the adult kidney and accounts for roughly nine in every ten primary renal cancers in adults. It arises from the epithelium of the renal tubules and is not one disease but a family of tumours with different cells of origin, genetic drivers, behaviour and response to treatment. Clear cell RCC, driven by loss of the von Hippel–Lindau (VHL) tumour suppressor gene, makes up about three quarters of cases and is the subtype on which most of the evidence for systemic therapy is based.

The clinical picture of RCC has changed sharply in high-income countries. The classic triad of haematuria, loin pain and a palpable flank mass is now seen in fewer than one patient in ten, because more than half of renal tumours are found incidentally on ultrasound or CT performed for unrelated complaints. These small renal masses are usually low stage and curable, and the surgical debate has moved from whether to remove the whole kidney to how much functioning kidney can be preserved, and which small masses can safely be watched.

The Nigerian and wider West African picture is different. Published hospital series from Nigeria describe RCC as uncommon compared with prostate and bladder cancer, but they consistently report late presentation: large tumours, a palpable mass, anaemia, weight loss, venous tumour thrombus and metastases at first contact are frequent. Access to cross-sectional imaging, histopathology with immunohistochemistry, and modern systemic drugs is limited and costly. A surgeon in our setting must therefore be expert at open radical nephrectomy for bulky disease, comfortable with the vascular control needed when tumour enters the renal vein or inferior vena cava, and realistic about what can be offered to a patient with metastases.

This lecture covers the definitions, epidemiology and risk factors of RCC, the surgical anatomy of the kidney, the pathology and molecular biology that underpin modern classification, clinical features including paraneoplastic syndromes, investigation and staging, prognostic models, the management of small renal masses, radical nephrectomy and locally advanced disease, venous tumour thrombus, metastatic disease, complications, follow-up, special groups and practice in resource-limited settings. Wilms tumour, upper tract urothelial carcinoma and benign renal cysts are covered in neighbouring library articles and are discussed here only where they matter for differential diagnosis.`,

  learningObjectives: [
    `Describe the epidemiology, risk factors and hereditary syndromes associated with renal cell carcinoma, including the pattern of late presentation reported in Nigeria`,
    `Relate the VHL–HIF pathway and the WHO classification of renal tumours to the behaviour and treatment of the main RCC subtypes`,
    `Recognise the local, systemic and paraneoplastic presentations of RCC and plan an evidence-based diagnostic and staging work-up`,
    `Stage RCC using the TNM system, classify cystic masses with the Bosniak system, and apply the Leibovich and IMDC prognostic models`,
    `Choose between active surveillance, ablation, partial nephrectomy and radical nephrectomy for a localised renal mass, and justify the choice`,
    `Outline the operative principles of radical nephrectomy, including the management of venous tumour thrombus by Mayo level`,
    `Plan the management of metastatic RCC, including the place of cytoreductive nephrectomy, metastasectomy and immune checkpoint and targeted therapy`,
    `Adapt the diagnosis and treatment of RCC to resource-limited settings without abandoning sound oncological principles`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Renal cell carcinoma is a malignant epithelial tumour arising from the renal tubular epithelium. Most subtypes arise from the proximal convoluted tubule (clear cell and papillary RCC), whereas chromophobe RCC and the benign oncocytoma arise from the intercalated cells of the distal nephron and collecting duct.

Several related terms recur throughout this lecture and in examinations.`,
      subsections: [
        {
          title: `Key terms`,
          content: `- **Renal mass:** any space-occupying lesion of the kidney seen on imaging. It may be solid or cystic, benign or malignant.
- **Small renal mass (SRM):** a contrast-enhancing renal mass 4 cm or less in diameter, corresponding to T1a. About one in five SRMs is benign at surgery, and most malignant SRMs are low grade.
- **Radical nephrectomy:** removal of the kidney outside Gerota's fascia with the perirenal fat, with or without the ipsilateral adrenal gland and regional lymph nodes.
- **Partial nephrectomy (nephron-sparing surgery):** excision of the tumour with a rim of normal parenchyma, preserving the remainder of the kidney.
- **Cytoreductive nephrectomy:** removal of the primary tumour in a patient who already has metastases.
- **Tumour thrombus:** direct extension of tumour into the lumen of the renal vein and sometimes the inferior vena cava (IVC) and right atrium. It is not bland clot, although bland thrombus may coexist.
- **Paraneoplastic syndrome:** a systemic effect of the tumour mediated by hormones or cytokines rather than by local or metastatic spread.`,
        },
        {
          title: `Where RCC sits among renal tumours`,
          content: `Adult renal tumours can be grouped broadly as follows.

| Group | Examples | Comment |
| --- | --- | --- |
| Malignant epithelial | Clear cell, papillary and chromophobe RCC, collecting duct carcinoma | RCC, the subject of this lecture |
| Malignant urothelial | Upper tract urothelial carcinoma of the renal pelvis | Treated by nephroureterectomy, not nephrectomy |
| Benign epithelial | Oncocytoma, papillary adenoma | Oncocytoma mimics RCC on imaging |
| Mesenchymal | Angiomyolipoma, leiomyosarcoma | Fat-containing AML usually diagnosable on CT |
| Embryonal | Wilms tumour (nephroblastoma) | Mainly children under 5 years |
| Secondary | Lymphoma, metastases from lung, breast, melanoma | Biopsy changes management |`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Kidney cancer is among the fifteen most common cancers worldwide. GLOBOCAN estimates for 2022 placed it at over 430,000 new cases a year globally, with the highest incidence in Europe and North America and the lowest in Africa and much of Asia. Men are affected about twice as often as women, and peak incidence is in the sixth and seventh decades. Incidence has risen in high-income countries over several decades, largely because of incidental detection on imaging, while mortality has risen much less, which suggests that many small, indolent tumours are now being found.`,
      subsections: [
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based incidence data for RCC in Nigeria are scarce; most information comes from hospital case series and cancer registries in a few cities. These series agree on several points that matter clinically:

- RCC is the commonest primary renal malignancy in Nigerian adults, while Wilms tumour dominates in children.
- Patients often present late, with large tumours (frequently more than 7 cm), a palpable mass, haematuria, weight loss and anaemia.
- A substantial proportion have locally advanced or metastatic disease at diagnosis, so the incidental small renal mass that dominates Western practice is less common.
- Histology is not always available, and subtyping with immunohistochemistry is limited, which affects the choice of systemic therapy.

Some patients in African series are younger than the typical Western patient. Any young patient, especially of African descent, with sickle cell trait or disease and a centrally placed infiltrative renal mass should raise the possibility of renal medullary carcinoma, a rare and very aggressive tumour discussed below.`,
        },
        {
          title: `Acquired risk factors`,
          content: `The best-established modifiable risk factors are:

- **Tobacco smoking:** risk rises with pack-years and falls after cessation.
- **Obesity:** a strong, consistent association, especially in women.
- **Hypertension:** an independent risk factor, separate from the antihypertensive drugs used to treat it.
- **End-stage kidney disease and acquired cystic kidney disease:** patients on long-term dialysis develop multiple cysts and have a markedly increased risk of RCC, often papillary.
- **Occupational exposures:** trichloroethylene is the best supported; others such as cadmium and asbestos have weaker evidence.
- **Analgesic nephropathy** and long-term phenacetin use, now historical in most countries.

Moderate alcohol intake and physical activity appear protective in observational studies, but the effects are small.`,
        },
        {
          title: `Hereditary syndromes`,
          content: `About 2–5% of RCC is hereditary. Suspect a hereditary syndrome when RCC is bilateral or multifocal, occurs at a young age (commonly under 46 years), or there is a family history or other stigmata.

| Syndrome | Gene | RCC type | Other features |
| --- | --- | --- | --- |
| von Hippel–Lindau disease | VHL | Multiple, bilateral clear cell RCC | CNS and retinal haemangioblastoma, phaeochromocytoma, pancreatic cysts and tumours |
| Hereditary papillary RCC | MET | Multiple papillary RCC | Kidney only |
| Hereditary leiomyomatosis and RCC | FH (fumarate hydratase) | Aggressive FH-deficient RCC | Cutaneous and uterine leiomyomas |
| Birt–Hogg–Dubé syndrome | FLCN (folliculin) | Chromophobe, hybrid oncocytic tumours | Fibrofolliculomas, lung cysts, pneumothorax |
| Tuberous sclerosis complex | TSC1, TSC2 | Angiomyolipoma, occasionally RCC | Epilepsy, learning difficulty, skin lesions |
| Hereditary paraganglioma–phaeochromocytoma | SDHB and others | SDH-deficient RCC | Paragangliomas |

In hereditary disease the principle is to preserve nephrons: tumours in VHL disease are often observed until the largest reaches about 3 cm and then removed by partial nephrectomy, so that the patient can face repeated procedures over a lifetime without reaching dialysis. FH-deficient RCC is the exception: it metastasises early even when small and should be excised promptly with a wide margin.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Kidney`,
      content: `Safe renal surgery rests on a clear understanding of the kidney's fascial envelope, blood supply and relations. Each kidney lies retroperitoneally on the posterior abdominal wall, from about T12 to L3, the right slightly lower than the left because of the liver.`,
      subsections: [
        {
          title: `Fascial layers and relations`,
          content: `From inside outwards the kidney is covered by its true capsule, the perirenal fat, Gerota's (renal) fascia and the pararenal fat. Gerota's fascia encloses the kidney, adrenal gland and perirenal fat; it is closed superiorly and laterally but open inferiorly along the ureter, which is why perirenal collections can track down towards the pelvis. Breach of Gerota's fascia by tumour defines T4 disease, whereas invasion of perirenal or sinus fat inside it is T3a.

- **Right kidney relations:** liver, second part of the duodenum (medially, in front of the hilum), hepatic flexure of the colon, and the IVC medially.
- **Left kidney relations:** spleen, tail of pancreas, stomach, splenic flexure and the aorta medially.
- **Posteriorly:** diaphragm, psoas, quadratus lumborum and the 12th rib, with the pleura reaching below the rib posteriorly, which explains pneumothorax after flank incisions.`,
        },
        {
          title: `Renal vessels and the hilum`,
          content: `At the hilum the order from front to back is renal vein, renal artery, renal pelvis. The renal artery usually arises at L1–L2 and divides into anterior and posterior divisions; the anterior division gives segmental arteries to the apical, upper, middle and lower segments, and the posterior division supplies the posterior segment. Segmental arteries are end arteries, so their ligation causes segmental infarction, a fact exploited in segmental clamping during partial nephrectomy.

Accessory or multiple renal arteries are present in roughly a quarter to a third of kidneys and must be anticipated on CT before surgery. The left renal vein is long, passes anterior to the aorta beneath the superior mesenteric artery, and receives the left gonadal, left adrenal and often a lumbar vein. The right renal vein is short and drains directly into the IVC, which makes right-sided hilar dissection and caval control more demanding. Anatomical variants such as a retroaortic or circumaortic left renal vein must be identified on imaging.

The surgical rule is to ligate the renal artery before the vein, so that the kidney is not engorged and the tumour is not squeezed into the circulation. When the artery cannot be reached first, for example behind a large hilar tumour, a vascular stapler on the vein or a posterior approach to the artery may be needed.`,
        },
        {
          title: `Lymphatic drainage`,
          content: `Right kidney lymphatics drain mainly to the paracaval, precaval and interaortocaval nodes, and left kidney lymphatics to the para-aortic and preaortic nodes, from the level of the renal hilum down towards the inferior mesenteric artery. Drainage is variable, and direct communication with the thoracic duct explains occasional early pulmonary or mediastinal spread without regional node involvement.`,
        },
      ],
    },
    {
      title: `Pathology and Molecular Biology`,
      content: `Modern RCC classification combines morphology, immunohistochemistry and molecular features. The subtype predicts behaviour and determines eligibility for many trials and drugs, so a histopathology report that says only "renal cell carcinoma" is incomplete.`,
      subsections: [
        {
          title: `The VHL–HIF pathway`,
          content: `In clear cell RCC the defining event is loss of function of both copies of the VHL gene on the short arm of chromosome 3, by mutation, deletion or promoter methylation; loss of 3p is present in the great majority of sporadic clear cell tumours. The VHL protein normally targets the hypoxia-inducible factors (HIF-1α and HIF-2α) for degradation in the presence of oxygen. When VHL is lost, HIF accumulates even in normal oxygen tension and switches on hypoxia-response genes, including:

- **Vascular endothelial growth factor (VEGF)** and platelet-derived growth factor (PDGF), which drive the intense vascularity of clear cell RCC.
- **Erythropoietin**, which explains paraneoplastic polycythaemia.
- **Glucose transporters and transforming growth factor alpha**, which promote tumour growth.

This biology explains why clear cell RCC responds to VEGF receptor tyrosine kinase inhibitors (TKIs) such as sunitinib, pazopanib, axitinib and cabozantinib, and why the HIF-2α inhibitor belzutifan is effective in VHL disease and in pretreated clear cell RCC. Further mutations in chromatin-modifying genes, notably PBRM1, SETD2 and BAP1, influence aggressiveness; BAP1 loss is associated with high grade and poorer outcome. The marked immune cell infiltration of many RCCs underlies their response to immune checkpoint inhibitors.`,
        },
        {
          title: `WHO classification of renal tumours`,
          content: `The 2022 WHO classification (fifth edition) recognises a growing list of molecularly defined entities. The main ones a surgeon must know are summarised below.

| Subtype | Approximate share | Key features | Behaviour |
| --- | --- | --- | --- |
| Clear cell RCC | 70–75% | Golden-yellow cut surface, haemorrhage, clear cytoplasm rich in lipid and glycogen, VHL loss | Most common cause of RCC death |
| Papillary RCC | 10–15% | Often multifocal, hypovascular on CT, trisomy 7 and 17, MET alterations | Generally better than clear cell at the same stage |
| Chromophobe RCC | 5% | Tan-brown, pale cells with perinuclear halos, CK7 positive | Usually indolent |
| Clear cell papillary renal cell tumour | 1–4% | Low-grade, CK7 positive | Essentially benign; now called a tumour, not carcinoma |
| Collecting duct carcinoma | Under 1% | Medullary, infiltrative, desmoplastic | Very aggressive |
| SMARCB1-deficient renal medullary carcinoma | Rare | Young patients with sickle cell trait or disease, loss of SMARCB1 (INI1) | Usually metastatic at diagnosis, very poor prognosis |
| MiT family translocation RCC | Rare | TFE3 or TFEB fusions | Commonest RCC in children and young adults |
| FH-deficient RCC | Rare | Hereditary or sporadic | Aggressive even when small |

Sarcomatoid or rhabdoid change is not a separate subtype; it is a pattern of dedifferentiation that can occur in any subtype and signals a poor prognosis, although sarcomatoid tumours respond relatively well to immune checkpoint inhibitors.`,
        },
        {
          title: `Grading`,
          content: `The WHO/ISUP (International Society of Urological Pathology) grading system has replaced the older Fuhrman grade. It is validated for clear cell and papillary RCC but not for chromophobe RCC.

| WHO/ISUP grade | Defining feature |
| --- | --- |
| Grade 1 | Nucleoli absent or inconspicuous at ×400 magnification |
| Grade 2 | Nucleoli conspicuous at ×400 but not at ×100 |
| Grade 3 | Nucleoli conspicuous at ×100 |
| Grade 4 | Extreme nuclear pleomorphism, tumour giant cells, sarcomatoid or rhabdoid change |

Grade, together with stage, tumour size and necrosis, feeds into postoperative risk scores such as the Leibovich score and the SSIGN score.`,
        },
        {
          title: `Benign mimics`,
          content: `Two benign tumours cause most diagnostic confusion:

- **Angiomyolipoma (AML):** composed of blood vessels, smooth muscle and fat. Macroscopic fat (attenuation below about –10 HU on unenhanced CT) is diagnostic in most cases. Fat-poor AML can mimic RCC and may need biopsy. AMLs larger than about 4 cm carry a risk of spontaneous haemorrhage (Wunderlich syndrome), and selective arterial embolisation is the first-line treatment for bleeding.
- **Oncocytoma:** a benign tumour of intercalated cells. A central stellate scar on imaging is suggestive but not reliable, and oncocytoma cannot be reliably distinguished from chromophobe RCC on imaging or always on core biopsy.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `RCC has been called "the internist's tumour" because of its protean presentations. In current high-income practice most tumours are found incidentally, but in Nigerian teaching hospitals the majority of patients are symptomatic at presentation, often with advanced disease.`,
      subsections: [
        {
          title: `Local features`,
          content: `- **Haematuria:** usually painless, total and intermittent, sometimes with clots. Worm-like clots suggest upper tract bleeding. It implies invasion of the collecting system, so it is a late sign.
- **Loin pain:** a dull ache from capsular stretch, or colic from passage of clots.
- **Abdominal or flank mass:** ballotable, moves with respiration, and the colon lies in front of it, so it is resonant to percussion anteriorly. A large mass is common in our setting.
- **Classic triad:** haematuria, loin pain and a mass together occur in fewer than 10% of patients and usually indicate advanced disease.
- **Varicocele:** a new, left-sided varicocele that fails to decompress when the patient lies down suggests obstruction of the left gonadal vein at its entry into the left renal vein by tumour or nodes. A right-sided varicocele from IVC obstruction is rarer.
- **IVC obstruction:** bilateral leg oedema, dilated abdominal wall veins, and proteinuria or Budd–Chiari syndrome if hepatic veins are involved.`,
        },
        {
          title: `Paraneoplastic syndromes`,
          content: `Paraneoplastic syndromes occur in perhaps a fifth to a third of patients with RCC. Most resolve after nephrectomy, and their persistence or return after surgery suggests residual or metastatic disease.

| Syndrome | Mechanism | Notes |
| --- | --- | --- |
| Anaemia | Chronic disease, haematuria | Commonest; worsens prognosis |
| Polycythaemia | Erythropoietin secretion | Seen in a minority |
| Hypercalcaemia | PTH-related peptide, or bone metastases | Treat with fluids and bisphosphonate |
| Hypertension | Renin secretion, arteriovenous shunting, compression | May resolve after nephrectomy |
| Stauffer syndrome | Cytokines, especially IL-6 | Non-metastatic hepatic dysfunction: raised ALP, prolonged prothrombin time, no liver metastases |
| Cachexia, fever, night sweats | Cytokines (IL-6, TNF) | Pyrexia of unknown origin presentation |
| Amyloidosis (AA type) | Chronic inflammation | Rare |
| Cushing syndrome, galactorrhoea | Ectopic ACTH or prolactin | Rare |

Stauffer syndrome is a favourite examination topic: the liver function tests normalise after nephrectomy in most patients, and failure to normalise is an adverse prognostic sign.`,
        },
        {
          title: `Features of metastatic disease`,
          content: `RCC spreads by the bloodstream more than by lymphatics. The common sites, in rough order of frequency, are lung, bone, lymph nodes, liver, adrenal gland and brain. Metastases may be the first presentation:

- Cough, haemoptysis or "cannonball" lung metastases on chest radiograph.
- Bone pain or a pathological fracture; RCC bone metastases are lytic and highly vascular, so a biopsy or fixation of an undiagnosed lytic lesion can bleed torrentially. Preoperative embolisation should be considered before surgery on known RCC bone metastases.
- Headache, seizures or focal deficit from brain metastases.
- Unusual sites, including the thyroid, pancreas, skin and the contralateral kidney, sometimes many years after nephrectomy. Late recurrence, a decade or more after surgery, is characteristic of RCC.`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `Investigation aims to answer four questions: is this lesion a renal cell carcinoma, how far has it spread, how well is the patient (and the other kidney), and what operation or treatment is feasible.`,
      subsections: [
        {
          title: `Laboratory tests`,
          content: `- **Full blood count:** anaemia is common; polycythaemia is occasional.
- **Urea, electrolytes and creatinine with estimated GFR:** essential baseline before any nephrectomy. Chronic kidney disease after surgery is associated with cardiovascular morbidity, so baseline function influences the choice between partial and radical nephrectomy.
- **Serum calcium (corrected), alkaline phosphatase and liver function tests:** for hypercalcaemia, bone metastases and Stauffer syndrome.
- **Lactate dehydrogenase (LDH):** used in some prognostic models.
- **Urinalysis and urine cytology:** cytology helps exclude upper tract urothelial carcinoma when a central mass invades the collecting system.
- **Coagulation profile, blood group and crossmatch:** bulky tumours and caval thrombus can bleed heavily.
- **Sickle cell screen (haemoglobin electrophoresis):** in young patients of African descent with an infiltrative central mass, because of renal medullary carcinoma.`,
        },
        {
          title: `Imaging the primary tumour`,
          content: `- **Ultrasound:** often the first test in our setting. It distinguishes solid from simple cystic lesions and may show renal vein or IVC thrombus. It cannot stage reliably and is operator dependent.
- **Multiphase contrast-enhanced CT of the abdomen:** the standard investigation. An unenhanced phase, a corticomedullary or nephrographic phase and, where needed, a delayed excretory phase are obtained. Enhancement of 15–20 HU or more after contrast indicates a solid enhancing lesion and is suspicious for RCC. CT defines size, location, relationship to the collecting system and hilum, perinephric invasion, renal vein and IVC thrombus, nodes, adrenals, liver and the contralateral kidney, and it maps the arterial anatomy for surgery.
- **MRI:** useful when iodinated contrast is contraindicated (although gadolinium needs care at low eGFR), for characterising indeterminate or complex cystic lesions, and for defining the cranial extent of a caval thrombus. MRI is the best test for thrombus level and for distinguishing tumour thrombus, which enhances, from bland clot.
- **Doppler ultrasound and transoesophageal echocardiography:** help assess caval and atrial thrombus, and intraoperative TOE guides surgery for high-level thrombus.

Excretory urography (IVU) has no place in staging RCC.`,
        },
        {
          title: `Cystic masses and the Bosniak system`,
          content: `The Bosniak classification (updated in 2019) stratifies cystic renal masses by imaging features and guides management.

| Bosniak class | Features (simplified) | Approximate malignancy risk | Management |
| --- | --- | --- | --- |
| I | Simple cyst, thin smooth wall, water density, no septa or enhancement | Essentially nil | No follow-up |
| II | Few thin septa, fine calcification, or uniformly hyperdense small cysts | Essentially nil | No follow-up |
| IIF | More septa, minimally thickened wall or septa, or larger hyperdense cyst | Low (around 5–10%) | Imaging surveillance |
| III | Thickened irregular or enhancing walls or septa | About 50% | Surgery, or surveillance in selected patients |
| IV | Enhancing soft-tissue nodules | Most are malignant | Surgery as for a solid mass |

Many malignant cystic tumours are low grade and low stage, so some guidelines now permit surveillance of Bosniak III lesions in frail patients after shared decision-making.`,
        },
        {
          title: `Staging the rest of the body`,
          content: `- **Chest:** CT of the chest is the standard for staging because lung is the commonest site of metastasis. A chest radiograph is an acceptable minimum for small, low-risk tumours when CT is unavailable.
- **Bone:** a bone scan only when there is bone pain, a raised alkaline phosphatase or hypercalcaemia, or advanced disease.
- **Brain:** CT or MRI of the brain only when there are neurological symptoms, or in metastatic disease before systemic therapy where brain metastases would change management.
- **PET-CT:** FDG-PET is not routinely recommended because many RCCs have low FDG avidity.
- **Assessment of the contralateral kidney:** CT shows its size and appearance; a split renal function test (DMSA or MAG3 renography) is valuable when partial nephrectomy versus radical nephrectomy is finely balanced or when baseline function is impaired.`,
        },
        {
          title: `Renal mass biopsy`,
          content: `Historically, biopsy was discouraged because of fears of tumour seeding and poor accuracy. Modern image-guided core biopsy is safe, with tract seeding now very rare, and has high diagnostic accuracy for malignancy, although grading and the distinction of oncocytoma from chromophobe RCC remain imperfect.

Biopsy is recommended when it will change management:

- A small renal mass in a patient being considered for active surveillance or ablation.
- Before systemic therapy in metastatic disease, to confirm the diagnosis and subtype.
- When lymphoma, metastasis from another primary, or infection (abscess, xanthogranulomatous pyelonephritis) is suspected.
- A suspicious mass in a patient with a known other cancer.

Biopsy is not needed when the patient is fit and has an enhancing solid mass that will be removed anyway, and it should not be performed on cystic masses because of low yield. Core biopsy (preferably two cores, 18-gauge) is preferred to fine-needle aspiration.`,
        },
      ],
    },
    {
      title: `Staging and Prognostic Systems`,
      content: `Stage is the most important determinant of prognosis in RCC. The TNM system of the AJCC and UICC (eighth edition) is used worldwide.`,
      subsections: [
        {
          title: `TNM classification`,
          content: `| Category | Definition |
| --- | --- |
| T1a | Tumour 4 cm or less, limited to the kidney |
| T1b | Tumour more than 4 cm but not more than 7 cm, limited to the kidney |
| T2a | Tumour more than 7 cm but not more than 10 cm, limited to the kidney |
| T2b | Tumour more than 10 cm, limited to the kidney |
| T3a | Extends into the renal vein or its segmental branches, or invades the pelvicalyceal system, perirenal or renal sinus fat, but not beyond Gerota's fascia |
| T3b | Extends into the vena cava below the diaphragm |
| T3c | Extends into the vena cava above the diaphragm or invades the wall of the vena cava |
| T4 | Invades beyond Gerota's fascia, including contiguous extension into the ipsilateral adrenal gland |
| N0 | No regional lymph node metastasis |
| N1 | Metastasis in regional lymph node(s) |
| M0 | No distant metastasis |
| M1 | Distant metastasis, including non-contiguous adrenal metastasis |

Note two common examination traps. Direct extension into the ipsilateral adrenal gland is T4, whereas a separate (non-contiguous) adrenal deposit is M1. Invasion of renal sinus fat is T3a even in a small tumour, and sinus fat invasion is often missed on imaging.`,
        },
        {
          title: `Stage grouping`,
          content: `| Stage | TNM | Approximate 5-year cancer-specific survival |
| --- | --- | --- |
| I | T1 N0 M0 | Over 90% |
| II | T2 N0 M0 | About 75–85% |
| III | T3 N0 M0, or T1–T3 N1 M0 | About 55–70% |
| IV | T4 any N M0, or any T any N M1 | Historically under 15%; improving with modern systemic therapy |

These survival figures are approximate and vary between series and eras; they are given to show the steep gradient with stage rather than as precise values.`,
        },
        {
          title: `The historical Robson classification`,
          content: `Older textbooks and some local examiners still refer to the Robson classification (1969), which preceded TNM. It is worth knowing so that older case notes and questions can be interpreted, but TNM should be used for all current staging.

| Robson stage | Extent |
| --- | --- |
| I | Confined within the renal capsule |
| II | Invades perinephric fat, still within Gerota's fascia |
| IIIA | Renal vein or IVC involvement |
| IIIB | Regional lymph node involvement |
| IIIC | Both venous and nodal involvement |
| IVA | Invasion of adjacent organs beyond Gerota's fascia |
| IVB | Distant metastases |

Its main weakness is that it groups venous and nodal disease in stage III although nodal disease carries a much worse prognosis, and it ignores tumour size, which TNM uses to separate T1 from T2.`,
        },
        {
          title: `Prognostic models for localised disease`,
          content: `After nephrectomy for clear cell RCC, the risk of recurrence is estimated with integrated scores. The Leibovich score (Mayo Clinic) uses pathological T stage, nodal status, tumour size, nuclear grade and the presence of tumour necrosis to classify patients as low, intermediate or high risk of metastasis. The SSIGN score (stage, size, grade and necrosis) predicts cancer-specific survival, and the UISS (UCLA Integrated Staging System) combines stage, grade and performance status. These scores determine the intensity of follow-up and eligibility for adjuvant therapy.`,
        },
        {
          title: `IMDC model for metastatic disease`,
          content: `The International Metastatic RCC Database Consortium (IMDC, or Heng) criteria are the standard way to stratify metastatic RCC. They were derived in patients treated with VEGF-targeted therapy and remain prognostic in the immunotherapy era. One point is given for each adverse factor:

- Karnofsky performance status below 80%.
- Time from diagnosis to start of systemic therapy less than 1 year.
- Haemoglobin below the lower limit of normal.
- Corrected calcium above the upper limit of normal.
- Neutrophil count above the upper limit of normal.
- Platelet count above the upper limit of normal.

| Risk group | Number of factors | Use |
| --- | --- | --- |
| Favourable | None | Several first-line options; surveillance possible in selected patients |
| Intermediate | One or two | Combination immunotherapy preferred |
| Poor | Three or more | Combination immunotherapy preferred; cytoreductive nephrectomy rarely beneficial |

The older MSKCC (Motzer) model, from the cytokine era, uses LDH instead of neutrophils and platelets.`,
        },
      ],
    },
    {
      title: `Management of the Small Renal Mass`,
      content: `For a localised renal mass the treatment goals are cure, preservation of renal function, and avoidance of overtreatment of indolent or benign lesions. The options are active surveillance, thermal ablation, partial nephrectomy and radical nephrectomy. Choice depends on tumour size and location, renal function, life expectancy, comorbidity and patient preference.`,
      subsections: [
        {
          title: `Why preserve nephrons`,
          content: `Radical nephrectomy for small tumours increases the risk of new chronic kidney disease, and observational studies link CKD with cardiovascular events and death. The EORTC 30904 randomised trial compared partial with radical nephrectomy for tumours up to 5 cm; oncological outcomes were similar, and partial nephrectomy preserved more renal function. Overall survival was not better with partial nephrectomy in that trial, which was criticised for poor accrual and crossover, but the guideline consensus is that partial nephrectomy is the standard for T1a tumours whenever technically feasible, and should be considered for T1b tumours.

Partial nephrectomy is **imperative** when radical nephrectomy would leave the patient anephric or close to dialysis: a solitary kidney, bilateral tumours, or severe CKD. It is **relative** when the other kidney is threatened by a condition such as diabetes, hypertension, stones or hereditary RCC, and **elective** when the contralateral kidney is normal.`,
        },
        {
          title: `Active surveillance`,
          content: `Small renal masses grow slowly, often at about 2–3 mm a year on average, and the risk of metastasis during surveillance is low. Active surveillance with serial imaging is appropriate for elderly or comorbid patients with a limited life expectancy, especially for masses under 2–3 cm. A biopsy beforehand is encouraged.

Typical triggers for intervention are:

- Growth to more than 3–4 cm.
- Rapid growth, for example more than 5 mm a year.
- Development of symptoms.
- Patient preference.

Active surveillance differs from watchful waiting, in which a frail patient is followed only for symptoms with no intention of curative treatment.`,
        },
        {
          title: `Thermal ablation`,
          content: `Percutaneous radiofrequency ablation, microwave ablation or cryoablation, usually under CT or ultrasound guidance, is an option for T1a tumours, ideally under 3 cm, in older or comorbid patients, patients with a solitary kidney, and those with hereditary multifocal disease. Posterior and exophytic tumours away from the hilum and ureter are the best targets. Ablation has lower morbidity than surgery but a higher local recurrence rate, which can usually be treated by repeat ablation. A biopsy should be taken before or at the time of ablation, because no specimen is otherwise available. Stereotactic ablative radiotherapy is an emerging alternative for patients unfit for other options.`,
        },
        {
          title: `Partial nephrectomy: principles`,
          content: `Partial nephrectomy can be performed open, laparoscopically or robotically, by a transperitoneal or retroperitoneal route. The principles are the same:

1. Plan from imaging: tumour location, depth, relation to the collecting system and hilar vessels, and arterial anatomy.
2. Expose the kidney, defat it to see the tumour clearly, and use intraoperative ultrasound to define the margins of endophytic tumours.
3. Control the renal artery. Options include clamping the main artery (warm ischaemia), clamping the artery with surface cooling with ice slush (cold ischaemia), selective segmental clamping, or no clamping at all for small exophytic tumours.
4. Excise the tumour with a thin rim of normal parenchyma (enucleoresection or enucleation is acceptable for many tumours, because the pseudocapsule usually contains the tumour).
5. Repair the collecting system with absorbable sutures, then close the parenchyma (renorrhaphy) over bolsters or with sliding-clip techniques to secure haemostasis.
6. Release the clamp early and check haemostasis; leave a drain.

Warm ischaemia time should be kept as short as possible; a target of under about 25 minutes is often quoted, while cold ischaemia is better tolerated for longer periods. A positive surgical margin occurs in a minority of cases; most patients with a positive margin do not recur, and surveillance rather than immediate completion nephrectomy is usual unless there is gross residual tumour.`,
        },
        {
          title: `Scoring tumour complexity`,
          content: `Nephrometry scores describe how difficult a tumour is to remove by partial nephrectomy and predict complications. The R.E.N.A.L. nephrometry score assigns 1–3 points to each of four features: **R**adius (maximal diameter), **E**xophytic or endophytic proportion, **N**earness to the collecting system or sinus, and **L**ocation relative to the polar lines. The **A** component (anterior, posterior or neither) is not scored but added as a letter suffix, and an "h" suffix marks a hilar tumour touching the main renal artery or vein. Total scores of 4–6 indicate low, 7–9 moderate and 10–12 high complexity. The PADUA score is an alternative. High complexity points towards an experienced surgeon, open surgery, or radical nephrectomy when the contralateral kidney is normal.`,
        },
      ],
    },
    {
      title: `Radical Nephrectomy and Locally Advanced Disease`,
      content: `Radical nephrectomy remains the standard for large tumours unsuitable for partial nephrectomy, for tumours with renal vein or caval thrombus, and for most locally advanced tumours. In Nigerian practice, where many tumours are larger than 7 cm at presentation, it is the operation most surgeons perform most often.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- Confirm the diagnosis on imaging and stage fully; document the function and normality of the contralateral kidney.
- Correct anaemia; transfusion is often needed in patients with long-standing haematuria.
- Treat hypercalcaemia and optimise hypertension, diabetes and nutrition.
- Crossmatch generously: at least 2–4 units for a bulky tumour, and more for caval thrombus.
- Arrange postoperative high-dependency care for large or complex cases.
- Thromboprophylaxis with mechanical methods and low-molecular-weight heparin according to local protocol.
- Obtain informed consent that covers bleeding, injury to adjacent organs (spleen, pancreas, bowel, liver, duodenum, IVC), pneumothorax, renal impairment and the possibility of an inoperable finding.
- Preoperative angioembolisation of the renal artery is not routinely recommended; it may be used for a very large hypervascular tumour where early arterial control will be difficult, or for palliation of haematuria in a patient unfit for surgery.`,
        },
        {
          title: `Operative approaches`,
          content: `- **Transperitoneal anterior approach:** through a midline, subcostal or chevron (roof-top) incision. It gives early access to the renal pedicle and the IVC and is preferred for large tumours and caval thrombus.
- **Thoracoabdominal approach:** usually through the 8th, 9th or 10th rib or intercostal space, entering the chest and abdomen together; useful for very large upper pole tumours.
- **Flank (loin) approach:** extraperitoneal through the bed of the 11th or 12th rib; good for smaller tumours and obese patients, but pedicle control is less direct.
- **Laparoscopic or robotic radical nephrectomy:** now the standard of care for T1 and T2 tumours where expertise exists, with less pain, shorter stay and equivalent oncological outcomes. Open surgery remains appropriate for very large tumours, extensive thrombus and settings without laparoscopic expertise.`,
        },
        {
          title: `Operative steps of open radical nephrectomy`,
          content: `1. Explore the abdomen for liver, peritoneal and nodal metastases and assess resectability.
2. Reflect the colon medially: on the right, mobilise the hepatic flexure and kocherise the duodenum to expose the IVC and renal vein; on the left, mobilise the splenic flexure and descending colon, protecting the spleen and pancreatic tail.
3. Identify the renal vein and palpate it and the IVC for thrombus before any manipulation.
4. Ligate and divide the renal artery first, with a transfixion suture or ligatures leaving an adequate stump, then the renal vein. On the left, the gonadal, adrenal and lumbar tributaries are ligated if the vein is divided close to the cava.
5. Mobilise the kidney outside Gerota's fascia, dividing the ureter low and ligating the gonadal vessels.
6. Remove the adrenal gland only if indicated (see below).
7. Perform lymph node dissection if nodes are enlarged or the tumour is high risk.
8. Secure haemostasis, consider a drain, and check the pleura if the diaphragm was mobilised.`,
        },
        {
          title: `The adrenal gland and lymph nodes`,
          content: `Routine ipsilateral adrenalectomy is no longer recommended. Adrenal involvement is uncommon, and modern CT reliably shows a normal adrenal. The adrenal should be removed when imaging shows it is abnormal, when there is direct invasion, or when a large upper pole tumour cannot be separated from it with confidence.

The EORTC 30881 randomised trial found no survival benefit from routine extended lymph node dissection in patients with clinically node-negative disease. Lymph node dissection is therefore recommended for staging when nodes are clinically enlarged, and may be considered in high-risk tumours (large, high grade, sarcomatoid features), accepting that its therapeutic value remains uncertain.`,
        },
        {
          title: `Venous tumour thrombus`,
          content: `RCC has a striking tendency to grow into the renal vein and IVC; venous involvement occurs in a minority of patients, but more often in advanced presentations. Even with caval thrombus, surgery can cure a substantial proportion of patients without nodal or distant metastases, so caval thrombus alone is not a contraindication to surgery.

The Mayo Clinic classification of thrombus level guides the approach.

| Level | Extent | Surgical approach |
| --- | --- | --- |
| 0 | Limited to the renal vein | Clamp or staple the renal vein beyond the thrombus |
| I | IVC within 2 cm of the renal vein ostium | Side-biting (Satinsky) clamp on the IVC; cavotomy around the ostium |
| II | IVC more than 2 cm above the renal vein but below the hepatic veins | Clamp infrarenal IVC, contralateral renal vein and suprarenal IVC below the hepatic veins |
| III | Intrahepatic IVC, below the diaphragm | Liver mobilisation (piggyback technique), Pringle manoeuvre, often veno-venous bypass |
| IV | Above the diaphragm or into the right atrium | Combined with cardiac surgery; cardiopulmonary bypass, sometimes with circulatory arrest |

Key principles:

- Image within a short interval before surgery, because thrombus can grow; MRI defines the upper level best.
- Ligate the renal artery early, which often shrinks the thrombus.
- Obtain proximal and distal control before opening the cava, and milk the thrombus down when feasible; intraoperative TOE monitors the cephalad tip.
- The commonest catastrophic intraoperative event is tumour embolism to the pulmonary artery, so anaesthetists must be warned and prepared.
- Invasion of the caval wall may require resection and reconstruction or, for the infrarenal cava with good collaterals, ligation.

In most Nigerian centres, level III and IV thrombi need a team that includes hepatobiliary or vascular and cardiothoracic surgeons; transfer to such a centre is preferable to an improvised operation.`,
        },
        {
          title: `Locally advanced tumours and adjuvant therapy`,
          content: `T4 tumours invading the colon, spleen, pancreas, liver, duodenum, diaphragm or psoas may be resected en bloc when complete (R0) resection is achievable, but the prognosis is poor and the morbidity high. Incomplete resection offers little benefit.

After complete resection of clear cell RCC at high risk of recurrence, the KEYNOTE-564 trial showed that adjuvant pembrolizumab 200 mg intravenously every 3 weeks for up to about 1 year (17 cycles) improved disease-free survival compared with placebo, and later follow-up reported an overall survival benefit. It is now recommended by major guidelines for intermediate-high and high-risk disease, including patients rendered free of disease after metastasectomy.

The KEYNOTE-564 risk groups, which define who is eligible, were:

- **Intermediate-high risk:** pT2 with WHO/ISUP grade 4 or sarcomatoid features, or pT3 of any grade, with N0 M0.
- **High risk:** pT4 of any grade, or any pT with N1, with M0.
- **M1 with no evidence of disease:** complete resection of the primary and of solitary or oligometastatic soft-tissue disease within a year of nephrectomy.

A low-grade pT1 or pT2 tumour does not qualify, and the benefit must be weighed against immune-related toxicity, which can be permanent (for example hypothyroidism or adrenal insufficiency). Adjuvant sunitinib gave conflicting results across trials (S-TRAC positive for disease-free survival, ASSURE negative) and is not widely recommended. There is no role for adjuvant conventional chemotherapy or routine adjuvant radiotherapy.`,
        },
      ],
    },
    {
      title: `Management of Metastatic Disease`,
      content: `Metastatic RCC was once almost uniformly fatal, with median survival of about a year in the cytokine era. Targeted therapy and immune checkpoint inhibitors have transformed the outlook, and some patients now achieve durable remissions. RCC is resistant to conventional cytotoxic chemotherapy and relatively resistant to conventionally fractionated radiotherapy, although stereotactic radiotherapy is effective for limited metastases.`,
      subsections: [
        {
          title: `Initial assessment`,
          content: `- Confirm histology, by biopsy of the primary or a metastasis if no nephrectomy is planned.
- Determine the subtype; most first-line data apply to clear cell RCC.
- Calculate the IMDC risk group and record performance status.
- Count and map metastases: oligometastatic disease may be suitable for local treatment.
- Address urgent problems: spinal cord compression, impending fracture, hypercalcaemia, symptomatic brain metastases and haematuria needing transfusion.
- Discuss goals of care honestly, including cost, which in Nigeria is usually met out of pocket.`,
        },
        {
          title: `First-line systemic therapy for clear cell RCC`,
          content: `Current guidelines (EAU, NCCN, ESMO) favour combination therapy based on an immune checkpoint inhibitor for most patients. The main regimens are shown below; doses are those used in the registration trials and should be confirmed against current guidance and the product information.

| Regimen | Usual dosing | Key trial |
| --- | --- | --- |
| Pembrolizumab + axitinib | Pembrolizumab 200 mg IV every 3 weeks; axitinib 5 mg orally twice daily | KEYNOTE-426 |
| Nivolumab + cabozantinib | Nivolumab 240 mg IV every 2 weeks; cabozantinib 40 mg orally once daily | CheckMate 9ER |
| Pembrolizumab + lenvatinib | Pembrolizumab 200 mg IV every 3 weeks; lenvatinib 20 mg orally once daily | CLEAR |
| Nivolumab + ipilimumab | Nivolumab 3 mg/kg + ipilimumab 1 mg/kg IV every 3 weeks for four doses, then nivolumab maintenance | CheckMate 214 (intermediate and poor risk) |
| Sunitinib (single agent) | 50 mg orally once daily for 4 weeks, then 2 weeks off | Former standard; still used when immunotherapy is unavailable |
| Pazopanib (single agent) | 800 mg orally once daily | COMPARZ (non-inferior to sunitinib) |

Nivolumab plus ipilimumab is not preferred for favourable-risk disease, in which it did not improve survival over sunitinib in CheckMate 214; the EAU does not recommend it in this group, although NCCN lists it among other acceptable options. Single-agent VEGF TKIs remain reasonable where checkpoint inhibitors are contraindicated or unaffordable. Second-line options include cabozantinib, axitinib, lenvatinib with everolimus, nivolumab monotherapy for patients not previously given immunotherapy, and belzutifan after immunotherapy and a TKI. For non-clear cell RCC the evidence is weaker; cabozantinib or pembrolizumab-based regimens and clinical trials are preferred for papillary disease.`,
        },
        {
          title: `Cytoreductive nephrectomy`,
          content: `In the cytokine era, two randomised trials (SWOG 8949 and EORTC 30947) showed that nephrectomy before interferon improved survival, and cytoreductive nephrectomy became standard. The CARMENA trial then compared sunitinib alone with nephrectomy followed by sunitinib in intermediate and poor-risk patients and found sunitinib alone to be non-inferior. The SURTIME trial suggested that deferring nephrectomy until after systemic therapy may select patients who benefit.

Current practice is therefore selective:

- **Upfront cytoreductive nephrectomy** may be considered for patients with good performance status, a large primary and a low volume of metastatic disease, especially IMDC favourable risk, or when the primary is causing symptoms.
- **Deferred cytoreductive nephrectomy** is considered in patients whose metastases respond to systemic therapy.
- **Avoid nephrectomy** in IMDC poor-risk patients, those with poor performance status, rapidly progressive disease or a large metastatic burden, and those who need systemic therapy urgently.
- **Palliative nephrectomy** or arterial embolisation may still be justified for uncontrollable haematuria or pain.

In our setting, where systemic drugs are often unaffordable, nephrectomy may be the only treatment available, and the decision must weigh the patient's fitness, symptoms and prognosis rather than imitate trial protocols that assume access to modern drugs.`,
        },
        {
          title: `Metastasectomy and local therapy`,
          content: `Complete surgical removal of solitary or limited metastases, particularly pulmonary metastases appearing after a long disease-free interval, is associated with prolonged survival in observational series and is recommended where complete resection is achievable. Favourable features are a long interval from nephrectomy, a solitary lesion, lung rather than other sites, and good performance status. Stereotactic body radiotherapy is an alternative for patients unfit for surgery and for brain metastases (stereotactic radiosurgery).

Bone metastases need orthopaedic input: prophylactic fixation of lesions at risk of fracture (after embolisation), radiotherapy for pain, bisphosphonates or denosumab to reduce skeletal events, and decompression and stabilisation for spinal cord compression. Solitary bone metastases may be resected with curative intent.`,
        },
        {
          title: `Palliative and supportive care`,
          content: `Patients who cannot receive systemic therapy need good palliative care: analgesia following the WHO ladder with access to oral morphine, management of hypercalcaemia, transfusion for symptomatic anaemia, palliative radiotherapy for painful bone or brain metastases, and embolisation for haematuria. Early involvement of the palliative care team improves symptom control and helps families plan.`,
        },
      ],
    },
    {
      title: `Complications of Treatment`,
      content: `Complications follow surgery, ablation and systemic therapy, and the surgeon must recognise those of drug therapy because these patients often return to the surgical clinic.`,
      subsections: [
        {
          title: `Complications of nephrectomy`,
          content: `| Complication | Prevention and management |
| --- | --- |
| Haemorrhage (intraoperative or postoperative) | Early arterial control, careful hilar ligation; return to theatre for unstable bleeding |
| Injury to spleen, pancreas, bowel, duodenum, liver or IVC | Careful mobilisation; splenorrhaphy or splenectomy, repair of viscus or cava |
| Pneumothorax or pleural tear | Recognise and repair at closure; chest drain if needed |
| Pancreatic leak or fistula (left side) | Drain; octreotide and nutrition; most close conservatively |
| Chylous ascites (after node dissection) | Low-fat diet with medium-chain triglycerides, octreotide, drainage |
| Wound infection, incisional hernia, flank bulge | Careful closure; flank bulge from denervation is common after flank incisions |
| Acute kidney injury and chronic kidney disease | Avoid nephrotoxins, maintain perfusion; nephron-sparing surgery where feasible |
| Venous thromboembolism | Mechanical and pharmacological prophylaxis; early mobilisation |

After partial nephrectomy there are specific complications:

- **Urinary leak (urinoma):** usually settles with drainage; a ureteric stent may be needed.
- **Delayed haemorrhage from a pseudoaneurysm or arteriovenous fistula:** typically presents as gross haematuria days to weeks after surgery and is treated by selective angioembolisation.
- **Positive surgical margin:** surveillance is usual, as discussed above.`,
        },
        {
          title: `Toxicity of systemic therapy`,
          content: `- **VEGF tyrosine kinase inhibitors:** hypertension, fatigue, diarrhoea, hand–foot skin reaction, mucositis, hypothyroidism, proteinuria and hepatotoxicity (especially pazopanib). They impair wound healing and should be stopped before major surgery, typically for a period set by the drug's half-life and local protocol, and restarted after the wound has healed.
- **Immune checkpoint inhibitors:** immune-related adverse events affecting the skin, colon (colitis), liver (hepatitis), lungs (pneumonitis), endocrine glands (thyroiditis, hypophysitis, adrenalitis, type 1 diabetes) and kidneys. They can appear late, even after the drug is stopped. Treatment is with corticosteroids and withholding the drug, guided by grade and by oncology. A surgeon seeing diarrhoea or abdominal pain in a patient on immunotherapy must consider immune colitis before attributing symptoms to something else.`,
        },
      ],
    },
    {
      title: `Follow-up and Prognosis`,
      content: `Follow-up after treatment of localised RCC aims to detect local recurrence, metastases amenable to further treatment and deterioration of renal function.`,
      subsections: [
        {
          title: `Surveillance schedules`,
          content: `Schedules are risk-adapted. Guidelines differ in details, but a typical approach is:

- **Low risk (for example pT1, low grade):** clinical review, renal function and imaging of the chest and abdomen at intervals widening over the years, with CT or ultrasound and chest imaging. Some guidelines allow ultrasound and chest radiograph rather than CT for low-risk patients.
- **Intermediate and high risk:** CT of the chest and abdomen every 6 months for the first 2–3 years, then annually to at least 5 years.
- After 5 years, continued surveillance is considered for high-risk patients because late recurrence is characteristic of RCC.

After partial nephrectomy and ablation, imaging must also look for local recurrence in the treated kidney. Every patient needs lifelong monitoring of blood pressure and renal function, and proteinuria should be checked.`,
        },
        {
          title: `Prognostic factors`,
          content: `| Category | Factors |
| --- | --- |
| Anatomical | TNM stage, tumour size, venous thrombus, nodal and distant metastases |
| Histological | Subtype, WHO/ISUP grade, sarcomatoid or rhabdoid change, necrosis, microvascular invasion |
| Clinical | Performance status, symptoms at presentation, cachexia, anaemia, hypercalcaemia, raised platelets and neutrophils |
| Molecular | BAP1 loss and other genomic markers (largely research tools) |

Stage remains the single strongest predictor. The late presentation typical of Nigerian practice is the main reason for poorer outcomes in our setting compared with high-income countries.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `RCC in certain groups of patients raises specific diagnostic and therapeutic problems.`,
      subsections: [
        {
          title: `Children and young adults`,
          content: `Most solid renal tumours in children are Wilms tumours, but RCC accounts for a significant proportion of renal malignancy in adolescents and young adults, and RCC becomes more common than Wilms tumour in the second decade. In this age group RCC is frequently MiT family translocation RCC (TFE3 or TFEB fusions), which may present at an advanced stage. Renal medullary carcinoma affects adolescents and young adults with sickle cell trait or disease and is usually metastatic at presentation. Management of paediatric RCC is surgical, with nephron-sparing surgery where possible, and young patients should be assessed for hereditary syndromes.`,
        },
        {
          title: `The elderly and comorbid`,
          content: `Elderly patients with small renal masses are more likely to die of other causes than of their tumour. Assessment of frailty and competing risks guides the choice between active surveillance, ablation and surgery. When surgery is chosen, minimally invasive approaches and nephron sparing reduce morbidity and the risk of dialysis. For large symptomatic tumours in elderly patients, nephrectomy may still be the best palliation.`,
        },
        {
          title: `Pregnancy`,
          content: `RCC in pregnancy is rare and is usually found on ultrasound performed for the pregnancy or for loin pain. MRI without gadolinium is the preferred staging test. Management is individualised by a multidisciplinary team: a small tumour found in the third trimester may be observed until after delivery, whereas a large or growing tumour early in pregnancy may justify nephrectomy, ideally in the second trimester. Systemic therapies are generally avoided in pregnancy because of fetal toxicity.`,
        },
        {
          title: `Solitary kidney, bilateral tumours and CKD`,
          content: `Patients with a solitary kidney, bilateral tumours or chronic kidney disease need nephron-sparing approaches: partial nephrectomy, ablation or surveillance. Radical nephrectomy in these patients commits them to dialysis, which is costly and often unsustainable in Nigeria, so referral to a centre experienced in complex partial nephrectomy is justified. Patients on long-term dialysis should be screened for acquired cystic kidney disease and RCC, and renal transplant candidates need imaging of their native kidneys.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `The principles of RCC management do not change in a resource-limited hospital, but the route to them must be adapted. The aim is to diagnose earlier, operate safely, and use scarce resources where they bring the most benefit.`,
      subsections: [
        {
          title: `Diagnosis with limited resources`,
          content: `- Investigate every case of painless haematuria in an adult with at least an ultrasound of the kidneys and bladder, followed by cystoscopy. Many late presentations follow months of haematuria treated as infection or schistosomiasis without imaging.
- Ultrasound in skilled hands identifies most solid renal masses and many venous thrombi; Doppler adds information on renal vein and IVC patency.
- Contrast CT of the abdomen and chest is the minimum standard before elective nephrectomy. Where only abdominal CT is affordable, a chest radiograph is a reasonable substitute for chest staging.
- Send the whole nephrectomy specimen for histology, oriented and labelled, and request immunohistochemistry where available, because subtype affects prognosis and any later systemic therapy.`,
        },
        {
          title: `Safe surgery with limited resources`,
          content: `- An open transperitoneal approach through a generous incision, with early arterial ligation, is the safest technique for the large tumours typical of our practice.
- Secure blood before surgery; blood shortages are a common cause of cancelled or unsafe operations. Cell salvage is generally avoided in cancer surgery because of the theoretical risk of disseminating tumour cells, although leucocyte filters reduce this risk where available.
- Plan caval control in advance for any tumour with renal vein thrombus; a caval clamp and vascular sutures must be in the theatre before the incision.
- Refer patients with level III and IV thrombus, solitary kidney tumours and complex partial nephrectomy cases to centres with the appropriate teams rather than operating beyond local capability.
- Postoperative care should include high-dependency monitoring for the first night after major nephrectomy.`,
        },
        {
          title: `Metastatic disease and cost`,
          content: `Checkpoint inhibitors and TKIs are expensive and often inaccessible. Practical measures include:

- Discuss every case at a multidisciplinary tumour board with urology, oncology, radiology, pathology and palliative care.
- Explore patient assistance programmes, health insurance and access schemes for TKIs, which are oral and avoid the cost of infusion services.
- Offer metastasectomy or stereotactic radiotherapy where available for limited disease.
- Offer high-quality palliative care, including oral morphine, palliative radiotherapy and nephrectomy or embolisation for intractable haematuria.
- Encourage enrolment in trials and registries; better local data are needed to plan services.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Renal cell carcinoma accounts for about 90% of primary adult renal cancers; clear cell RCC, driven by VHL loss and HIF accumulation, makes up about 75%.`,
    `Smoking, obesity, hypertension and end-stage kidney disease are the main acquired risk factors; bilateral, multifocal or young-onset RCC suggests a hereditary syndrome.`,
    `The classic triad of haematuria, loin pain and a mass occurs in fewer than 10% of patients and indicates advanced disease; most tumours in high-income countries are found incidentally.`,
    `Paraneoplastic syndromes include anaemia, polycythaemia, hypercalcaemia, hypertension and Stauffer syndrome, and they usually resolve after nephrectomy.`,
    `Multiphase contrast CT of the abdomen with CT of the chest is the standard staging investigation; MRI best defines the upper level of a caval thrombus.`,
    `Enhancement of 15–20 HU or more indicates a solid enhancing lesion; macroscopic fat indicates an angiomyolipoma.`,
    `The Bosniak classification guides cystic masses: I and II need no follow-up, IIF needs surveillance, and III and IV usually need surgery.`,
    `Direct extension into the ipsilateral adrenal gland is T4, whereas a separate adrenal deposit is M1; renal vein involvement or sinus fat invasion is T3a.`,
    `Partial nephrectomy is the standard for T1a tumours and is imperative in a solitary kidney, bilateral tumours or severe CKD.`,
    `Active surveillance and ablation are appropriate for selected small renal masses, especially in elderly and comorbid patients, after biopsy.`,
    `Radical nephrectomy ligates the renal artery before the vein; routine adrenalectomy and extended node dissection are not required.`,
    `Caval tumour thrombus is not a contraindication to surgery; the Mayo level determines the operative approach.`,
    `RCC is resistant to cytotoxic chemotherapy; metastatic clear cell RCC is treated with immune checkpoint inhibitor combinations, stratified by IMDC risk.`,
    `Cytoreductive nephrectomy is selective after CARMENA and is avoided in IMDC poor-risk patients and those with poor performance status.`,
  ],

  examTips: [
    `Learn the TNM T categories precisely, especially the size thresholds (4, 7 and 10 cm), the T3 subdivisions by venous level, and the T4 versus M1 adrenal distinction.`,
    `When asked about a left varicocele that does not empty on lying down, link it to left renal vein obstruction by tumour or nodes and examine the kidney.`,
    `In a short case of a flank mass, show that it is ballotable, moves with respiration and is resonant anteriorly to distinguish a renal mass from a spleen or liver.`,
    `Know Stauffer syndrome: abnormal liver function tests without liver metastases that resolve after nephrectomy.`,
    `List the six IMDC adverse factors and explain how risk group changes the choice of first-line therapy and the role of cytoreductive nephrectomy.`,
    `For a viva on a small renal mass, structure the answer around surveillance, ablation, partial and radical nephrectomy, and state the indications for biopsy.`,
    `Be ready to describe the Mayo levels of tumour thrombus and the vascular control needed for each level.`,
  ],

  clinicalPearls: [
    `Ligate the renal artery before the renal vein; ligating the vein first engorges the kidney and causes troublesome bleeding.`,
    `Always palpate the renal vein and IVC for thrombus before dividing or clamping the vein, and check that preoperative imaging is recent.`,
    `A lytic bone lesion of unknown origin in an adult may be a vascular RCC metastasis: image the kidneys before biopsy, and embolise before fixation.`,
    `Gross haematuria one to three weeks after partial nephrectomy suggests a pseudoaneurysm or arteriovenous fistula; angiography and embolisation are usually curative.`,
    `A young patient with sickle cell trait and an infiltrative central renal mass has renal medullary carcinoma until proved otherwise.`,
    `Hypercalcaemia in RCC may be humoral (PTH-related peptide) or from bone metastases; treat it before anaesthesia.`,
    `In a patient taking a VEGF tyrosine kinase inhibitor, stop the drug before elective surgery and restart only after the wound has healed.`,
    `Diarrhoea in a patient receiving a checkpoint inhibitor may be immune colitis; involve oncology early, because corticosteroids are the treatment.`,
  ],

  commonMistakes: [
    `Treating painless haematuria in an adult as infection or schistosomiasis without imaging the upper tracts and doing cystoscopy, which delays the diagnosis of RCC.`,
    `Performing radical nephrectomy for a small T1a tumour that could be managed by partial nephrectomy, especially in a patient with diabetes, hypertension or a solitary kidney.`,
    `Performing core biopsy of a cystic renal mass, which has a low yield and is not recommended.`,
    `Removing the adrenal gland routinely when imaging shows it is normal and the tumour is not an upper pole tumour adherent to it.`,
    `Assuming that caval tumour thrombus makes a tumour inoperable, and so denying a patient potentially curative surgery.`,
    `Recommending cytoreductive nephrectomy for an IMDC poor-risk patient with a poor performance status and a heavy metastatic burden.`,
    `Prescribing cytotoxic chemotherapy for metastatic clear cell RCC, which is chemoresistant.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey & Love's Short Practice of Surgery, 28th edition. Boca Raton: CRC Press; 2023. Chapter on the kidneys and ureters.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA (eds). Campbell-Walsh-Wein Urology, 12th edition. Philadelphia: Elsevier; 2021. Chapters on malignant renal tumours and open, laparoscopic and robotic renal surgery.`,
    `European Association of Urology. EAU Guidelines on Renal Cell Carcinoma. Arnhem: EAU Guidelines Office; updated annually. Available at uroweb.org.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Kidney Cancer. Current version, available at nccn.org.`,
    `Campbell SC, Clark PE, Chang SS, et al. Renal mass and localized renal cancer: evaluation, management, and follow-up: AUA guideline: Part I. Journal of Urology. 2021;206(2):199–208.`,
    `Moch H, Amin MB, Berney DM, et al. The 2022 World Health Organization classification of tumours of the urinary system and male genital organs, Part A: renal, penile, and testicular tumours. European Urology. 2022;82(5):458–468.`,
    `Silverman SG, Pedrosa I, Ellis JH, et al. Bosniak classification of cystic renal masses, version 2019: an update proposal and needs assessment. Radiology. 2019;292(2):475–488.`,
    `Van Poppel H, Da Pozzo L, Albrecht W, et al. A prospective, randomised EORTC intergroup phase 3 study comparing the oncologic outcome of elective nephron-sparing surgery and radical nephrectomy for low-stage renal cell carcinoma. European Urology. 2011;59(4):543–552.`,
    `Heng DY, Xie W, Regan MM, et al. Prognostic factors for overall survival in patients with metastatic renal cell carcinoma treated with vascular endothelial growth factor-targeted agents. Journal of Clinical Oncology. 2009;27(34):5794–5799.`,
    `Motzer RJ, Tannir NM, McDermott DF, et al. Nivolumab plus ipilimumab versus sunitinib in advanced renal-cell carcinoma (CheckMate 214). New England Journal of Medicine. 2018;378(14):1277–1290.`,
    `Rini BI, Plimack ER, Stus V, et al. Pembrolizumab plus axitinib versus sunitinib for advanced renal-cell carcinoma (KEYNOTE-426). New England Journal of Medicine. 2019;380(12):1116–1127.`,
    `Méjean A, Ravaud A, Thezenas S, et al. Sunitinib alone or after nephrectomy in metastatic renal-cell carcinoma (CARMENA). New England Journal of Medicine. 2018;379(5):417–427.`,
    `Choueiri TK, Tomczak P, Park SH, et al. Adjuvant pembrolizumab after nephrectomy in renal-cell carcinoma (KEYNOTE-564). New England Journal of Medicine. 2021;385(8):683–694.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA: A Cancer Journal for Clinicians. 2024;74(3):229–263.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man has a CT scan for suspected gallstones. It shows a 3 cm solid mass in the lower pole of the left kidney that enhances from 30 HU to 110 HU after contrast. There is no fat within it. Which is the most likely diagnosis?`,
      options: [`Angiomyolipoma`, `Simple renal cyst`, `Renal cell carcinoma`, `Renal abscess`, `Upper tract urothelial carcinoma`],
      correctAnswer: 2,
      explanation: `An incidentally found solid renal mass that enhances by more than 15–20 HU after contrast is renal cell carcinoma until proved otherwise; most small renal masses that are malignant are RCC. Angiomyolipoma usually contains macroscopic fat with negative attenuation, which is absent here. A simple cyst has water density and does not enhance. An abscess is usually associated with fever and a rim-enhancing collection. Urothelial carcinoma arises centrally in the renal pelvis rather than as a polar parenchymal mass.`,
    },
    {
      id: 'q2',
      question: `A 46-year-old man has haematuria and a left loin mass. On examination there is a left-sided varicocele that remains distended when he lies supine. What is the best explanation for the varicocele?`,
      options: [
        `Obstruction of the left gonadal vein at the left renal vein by tumour or nodes`,
        `Incompetent valves in the pampiniform plexus, a common normal finding`,
        `Compression of the external iliac vein by pelvic lymph nodes`,
        `Raised intra-abdominal pressure from ascites`,
        `Thrombosis of the right gonadal vein`,
      ],
      correctAnswer: 0,
      explanation: `The left gonadal vein drains into the left renal vein, so tumour thrombus in the renal vein or compressive nodes obstruct it and produce a varicocele that does not empty when the patient lies down. An idiopathic varicocele from valve incompetence decompresses on lying flat. External iliac compression would cause leg swelling rather than a varicocele. Ascites does not cause a unilateral non-decompressing varicocele. The right gonadal vein drains into the IVC and would not explain a left-sided finding.`,
    },
    {
      id: 'q3',
      question: `A 62-year-old woman has a 9 cm right renal mass. Her alkaline phosphatase and prothrombin time are raised, but CT shows no liver metastases. After radical nephrectomy these abnormalities return to normal. What is this phenomenon called?`,
      options: [`Wunderlich syndrome`, `Budd–Chiari syndrome`, `Trousseau syndrome`, `Stauffer syndrome`, `Cushing syndrome`],
      correctAnswer: 3,
      explanation: `Stauffer syndrome is non-metastatic hepatic dysfunction associated with RCC, probably mediated by cytokines such as interleukin-6; it typically resolves after nephrectomy, and persistence suggests residual disease. Wunderlich syndrome is spontaneous perirenal haemorrhage, classically from angiomyolipoma. Budd–Chiari syndrome results from hepatic venous obstruction, which can occur with high caval thrombus but would not resolve simply and would show on imaging. Trousseau syndrome is migratory thrombophlebitis. Cushing syndrome reflects ectopic ACTH and causes different features.`,
    },
    {
      id: 'q4',
      question: `A 55-year-old man has a 6 cm right renal tumour confined to the kidney with a 2 cm deposit in the left adrenal gland, separate from the left kidney. Regional nodes are normal. How is this best staged?`,
      options: [`T1b N0 M0`, `T1b N0 M1`, `T4 N0 M0`, `T3a N0 M0`, `T2a N0 M1`],
      correctAnswer: 1,
      explanation: `The primary tumour measures more than 4 cm but not more than 7 cm and is confined to the kidney, so it is T1b. A deposit in the contralateral adrenal gland, or a non-contiguous ipsilateral adrenal deposit, is a distant metastasis and is classified as M1. T4 is reserved for direct contiguous invasion of the ipsilateral adrenal or beyond Gerota's fascia. T3a describes renal vein or fat invasion. T2a requires a tumour larger than 7 cm.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old woman with type 2 diabetes, hypertension and an eGFR of 58 mL/min/1.73 m2 has a 3.2 cm exophytic enhancing mass in the lower pole of the right kidney. The left kidney is normal. She is fit and wants curative treatment. What is the most appropriate management?`,
      options: [
        `Laparoscopic radical nephrectomy`,
        `Active surveillance with ultrasound every 6 months`,
        `Systemic therapy with sunitinib`,
        `Radiotherapy to the right kidney`,
        `Partial nephrectomy`,
      ],
      correctAnswer: 4,
      explanation: `Partial nephrectomy is the standard of care for a T1a tumour when technically feasible, and is especially important in a patient with diabetes, hypertension and reduced eGFR, whose remaining nephrons are at risk. Radical nephrectomy gives similar cancer control but increases the risk of chronic kidney disease. Active surveillance suits elderly or frail patients with limited life expectancy, not a fit 52-year-old seeking cure. Sunitinib is for metastatic disease, and conventional radiotherapy is not curative treatment for a primary RCC.`,
    },
    {
      id: 'q6',
      question: `Which molecular event underlies most sporadic clear cell renal cell carcinomas and explains their high vascularity?`,
      options: [
        `Loss of VHL function leading to accumulation of hypoxia-inducible factor`,
        `Activating mutation of the MET proto-oncogene`,
        `Germline loss of fumarate hydratase`,
        `Translocation involving the TFE3 gene`,
        `Loss of SMARCB1 expression`,
      ],
      correctAnswer: 0,
      explanation: `Biallelic inactivation of the VHL gene on chromosome 3p prevents degradation of hypoxia-inducible factors, which then drive VEGF, PDGF and erythropoietin expression; this explains the vascularity of clear cell RCC and its response to VEGF inhibitors. MET activation characterises hereditary papillary RCC. Fumarate hydratase loss underlies HLRCC-associated RCC. TFE3 translocations define MiT family translocation RCC, common in young patients. SMARCB1 loss defines renal medullary carcinoma, associated with sickle cell trait.`,
    },
    {
      id: 'q7',
      question: `A 19-year-old man with sickle cell trait presents with haematuria, weight loss and a cough. CT shows an infiltrative mass in the centre of the right kidney with para-aortic nodes and multiple lung nodules. What is the most likely diagnosis?`,
      options: [`Wilms tumour`, `Chromophobe renal cell carcinoma`, `Oncocytoma`, `Xanthogranulomatous pyelonephritis`, `Renal medullary carcinoma`],
      correctAnswer: 4,
      explanation: `Renal medullary carcinoma, now termed SMARCB1-deficient renal medullary carcinoma, typically affects adolescents and young adults with sickle cell trait or disease, arises centrally, infiltrates, and is usually metastatic at presentation. Wilms tumour mostly affects children under 5 years and usually forms a well-circumscribed mass. Chromophobe RCC is generally indolent and well defined. Oncocytoma is benign and does not metastasise. Xanthogranulomatous pyelonephritis is inflammatory, usually associated with a staghorn calculus, and does not cause lung nodules.`,
    },
    {
      id: 'q8',
      question: `A 60-year-old man is to undergo open radical nephrectomy for a 10 cm left renal tumour. CT shows the left renal vein is filled with tumour thrombus that extends 1 cm into the inferior vena cava. What is the Mayo level of the thrombus and the key manoeuvre for its removal?`,
      options: [
        `Level 0; simple ligation of the renal vein`,
        `Level I; side-biting clamp on the IVC and excision around the renal vein ostium`,
        `Level II; clamping of the suprarenal IVC above the hepatic veins`,
        `Level III; cardiopulmonary bypass`,
        `Level IV; mobilisation of the liver with a Pringle manoeuvre`,
      ],
      correctAnswer: 1,
      explanation: `Thrombus extending into the IVC but within 2 cm of the renal vein ostium is Mayo level I. It can usually be removed by placing a side-biting (Satinsky) clamp on the IVC beyond the thrombus tip and excising a cuff of cava around the ostium. Level 0 is confined to the renal vein. Level II extends more than 2 cm but stays below the hepatic veins, needing full caval control. Liver mobilisation is for level III, and cardiopulmonary bypass for level IV.`,
    },
    {
      id: 'q9',
      question: `A 64-year-old man with metastatic clear cell RCC has a Karnofsky score of 70%, was diagnosed 4 months ago, and has haemoglobin below normal and a raised corrected calcium. Neutrophil and platelet counts are normal. What is his IMDC risk group?`,
      options: [
        `Favourable risk, with no adverse factors`,
        `Intermediate risk, with one adverse factor`,
        `Intermediate risk, with two adverse factors`,
        `Poor risk, with four adverse factors`,
        `Poor risk, with six adverse factors`,
      ],
      correctAnswer: 3,
      explanation: `The IMDC model scores one point each for Karnofsky below 80%, under 1 year from diagnosis to systemic therapy, haemoglobin below normal, corrected calcium above normal, and raised neutrophils and platelets. This man has four factors: performance status, short interval, anaemia and hypercalcaemia. Three or more factors define poor risk. Intermediate risk needs one or two factors and favourable risk none. Six factors would require raised neutrophils and platelets, which he does not have.`,
    },
    {
      id: 'q10',
      question: `A 74-year-old man with heart failure and chronic obstructive pulmonary disease has a 2.2 cm enhancing renal mass found incidentally. Core biopsy shows low-grade clear cell RCC. Which is the most appropriate initial management?`,
      options: [
        `Open radical nephrectomy`,
        `Open partial nephrectomy`,
        `Active surveillance with serial imaging`,
        `Pembrolizumab and axitinib`,
        `Renal artery embolisation`,
      ],
      correctAnswer: 2,
      explanation: `Small renal masses grow slowly and rarely metastasise, and in an elderly patient with serious cardiopulmonary disease competing risks dominate. Active surveillance with serial imaging, intervening if the mass grows beyond about 3–4 cm or grows rapidly, is appropriate; ablation would be an alternative. Open radical or partial nephrectomy carries substantial anaesthetic risk for little survival gain. Systemic therapy is for metastatic or high-risk resected disease. Embolisation is used for palliation of bleeding, not as primary treatment of a small tumour.`,
    },
    {
      id: 'q11',
      question: `A 48-year-old woman has a cystic left renal mass with several thick, irregular, enhancing septa but no enhancing soft-tissue nodules. What is the Bosniak category, and what is the usual management in a fit patient?`,
      options: [
        `Bosniak II; no follow-up`,
        `Bosniak III; surgical excision, usually by partial nephrectomy`,
        `Bosniak IIF; ultrasound surveillance`,
        `Bosniak IV; percutaneous drainage`,
        `Bosniak I; reassurance`,
      ],
      correctAnswer: 1,
      explanation: `Thick, irregular enhancing walls or septa without discrete enhancing nodules define Bosniak III, which carries roughly a 50% risk of malignancy. In a fit patient, surgical excision, preferably nephron sparing, is usual, although surveillance is acceptable in frail patients. Bosniak I and II have essentially no malignant potential. Bosniak IIF lesions have minimally thickened septa and are followed with imaging. Bosniak IV requires enhancing soft-tissue nodules and is treated as a solid tumour; drainage is never appropriate.`,
    },
    {
      id: 'q12',
      question: `Two weeks after a robotic partial nephrectomy for a 3.5 cm central tumour, a 50-year-old man presents with heavy painless haematuria and clots. His haemoglobin has fallen by 3 g/dL. He is haemodynamically stable. What is the most appropriate next step?`,
      options: [
        `Immediate completion radical nephrectomy`,
        `Bladder irrigation and observation only`,
        `Insertion of a ureteric stent`,
        `Renal angiography with selective embolisation`,
        `Start tranexamic acid and discharge home`,
      ],
      correctAnswer: 3,
      explanation: `Delayed gross haematuria after partial nephrectomy is typically due to a pseudoaneurysm or arteriovenous fistula. In a stable patient, CT angiography or direct renal angiography with superselective embolisation is diagnostic and usually curative, preserving the kidney. Completion nephrectomy sacrifices the nephrons the operation aimed to save and is a last resort. Irrigation alone does not treat the bleeding vessel. A ureteric stent treats a urine leak, not haemorrhage. Discharging a patient with a significant bleed is unsafe.`,
    },
    {
      id: 'q13',
      question: `A 41-year-old woman has bilateral multifocal clear cell RCCs, the largest 2.5 cm, and a history of cerebellar haemangioblastoma excised at age 30. What is the most appropriate approach to her renal tumours?`,
      options: [
        `Observe and treat with nephron-sparing surgery when the largest tumour reaches about 3 cm`,
        `Bilateral radical nephrectomy and renal transplant`,
        `Immediate left radical nephrectomy and right partial nephrectomy`,
        `Systemic sunitinib to shrink all tumours`,
        `Whole-kidney radiotherapy`,
      ],
      correctAnswer: 0,
      explanation: `This is von Hippel–Lindau disease. Patients develop multiple tumours over a lifetime, so management aims to preserve renal function: tumours are observed until the largest reaches about 3 cm, then removed by partial nephrectomy or ablation, since metastasis below this size is rare. Bilateral nephrectomy commits her to dialysis. Radical nephrectomy on one side sacrifices nephrons unnecessarily. Sunitinib is not first-line for localised VHL tumours, although belzutifan has a role. Radiotherapy is not used for renal tumours in VHL disease.`,
    },
    {
      id: 'q14',
      question: `A 66-year-old man has metastatic clear cell RCC with a 12 cm primary tumour, multiple lung and liver metastases and bone pain. His Karnofsky performance status is 50% and he is IMDC poor risk. Systemic therapy is available. What is the most appropriate first step?`,
      options: [
        `Upfront cytoreductive radical nephrectomy`,
        `Radical nephrectomy with liver resection`,
        `Systemic therapy with a checkpoint inhibitor combination, without upfront nephrectomy`,
        `Cytotoxic chemotherapy with gemcitabine`,
        `Partial nephrectomy`,
      ],
      correctAnswer: 2,
      explanation: `After the CARMENA trial, upfront cytoreductive nephrectomy is not recommended in IMDC poor-risk patients with poor performance status and high-volume metastases; they need prompt systemic therapy, and for clear cell RCC a checkpoint inhibitor-based combination is preferred. Nephrectomy, with or without liver resection, would delay systemic therapy and carry high morbidity with no survival benefit. Clear cell RCC is chemoresistant to conventional cytotoxic drugs. Partial nephrectomy is irrelevant for a 12 cm tumour in metastatic disease.`,
    },
    {
      id: 'q15',
      question: `During open left radical nephrectomy for a 9 cm tumour, the surgeon is ready to deal with the renal pedicle. What is the correct sequence of vascular control?`,
      options: [
        `Ligate the renal vein first to prevent tumour embolism, then the artery`,
        `Ligate the artery and vein together en masse with a single ligature`,
        `Ligate the gonadal vein first, then the renal artery`,
        `Clamp the aorta above the renal arteries before any hilar dissection`,
        `Ligate the renal artery first, then the renal vein`,
      ],
      correctAnswer: 4,
      explanation: `The renal artery should be ligated before the vein so that the kidney is devascularised and not engorged; this reduces bleeding from the many collateral veins around the tumour and often shrinks a tumour thrombus. Ligating the vein first leaves arterial inflow with no outflow, causing swelling and haemorrhage. Mass ligation risks arteriovenous fistula and slippage. The gonadal vein is ligated, but it is not the first priority. Supracoeliac or suprarenal aortic clamping is not part of routine radical nephrectomy.`,
    },
    {
      id: 'q16',
      question: `A 57-year-old man undergoes radical nephrectomy. Histology shows a 9 cm clear cell RCC, WHO/ISUP grade 4, with renal vein invasion (pT3a N0), completely excised. Staging CT shows no metastases. What adjuvant treatment has the best evidence?`,
      options: [
        `Sunitinib for 5 years`,
        `Interferon-alpha for 1 year`,
        `External beam radiotherapy to the renal bed`,
        `Doxorubicin-based chemotherapy`,
        `Pembrolizumab for about 1 year`,
      ],
      correctAnswer: 4,
      explanation: `KEYNOTE-564 showed that adjuvant pembrolizumab for about 1 year after nephrectomy for intermediate-high and high-risk clear cell RCC improved disease-free survival, and later analysis showed an overall survival benefit; this patient's pT3a grade 4 tumour qualifies. Adjuvant sunitinib produced conflicting trial results and was never given for 5 years. Cytokines such as interferon showed no benefit in adjuvant trials. Renal bed radiotherapy has no proven benefit, and RCC is resistant to cytotoxic chemotherapy.`,
    },
    {
      id: 'q17',
      question: `A 45-year-old woman presents with a painful lytic lesion in the proximal femur. A chest radiograph shows multiple round "cannonball" opacities. The orthopaedic team plans an open biopsy and fixation tomorrow. What should be done first?`,
      options: [
        `Proceed with open biopsy and fixation as planned`,
        `Start empirical chemotherapy for metastatic disease`,
        `Image the kidneys and consider preoperative embolisation of the lesion`,
        `Give radiotherapy to the femur before any imaging`,
        `Perform a bone marrow aspirate`,
      ],
      correctAnswer: 2,
      explanation: `A lytic bone lesion with cannonball lung metastases strongly suggests metastatic RCC. RCC bone metastases are highly vascular and can bleed torrentially during biopsy or fixation, so the kidneys should be imaged first and preoperative embolisation considered before surgery. Proceeding without this risks massive haemorrhage. Empirical chemotherapy is inappropriate before diagnosis, and RCC is chemoresistant. Radiotherapy before diagnosis is premature. Bone marrow aspiration is relevant for myeloma, which does not cause cannonball lung lesions.`,
    },
    {
      id: 'q18',
      question: `A 53-year-old man with a 7 cm upper pole right renal tumour has a normal right adrenal gland on CT, separate from the tumour. Nodes are not enlarged. Which statement best describes the extent of radical nephrectomy?`,
      options: [
        `Routine ipsilateral adrenalectomy and extended retroperitoneal lymph node dissection are mandatory`,
        `Adrenalectomy is required because the tumour is in the upper pole, regardless of imaging`,
        `The adrenal can be spared and routine extended lymph node dissection is not required`,
        `Bilateral adrenalectomy is recommended`,
        `Only the tumour should be removed, preserving Gerota's fascia`,
      ],
      correctAnswer: 2,
      explanation: `Adrenalectomy is indicated only when the adrenal is abnormal on imaging, directly invaded, or cannot be separated from a large upper pole tumour; here it is normal and separate, so it can be spared. EORTC 30881 found no survival benefit from routine extended lymph node dissection in clinically node-negative patients. Upper pole location alone does not mandate adrenalectomy. Bilateral adrenalectomy would cause adrenal insufficiency. Radical nephrectomy removes the kidney outside Gerota's fascia; preserving it would be inadequate.`,
    },
    {
      id: 'q19',
      question: `A 59-year-old man has a 2.8 cm posterior, exophytic renal mass in a solitary kidney after a previous nephrectomy for trauma. He is unfit for general anaesthesia because of severe heart disease. Biopsy confirms clear cell RCC. Which treatment is most appropriate?`,
      options: [
        `Radical nephrectomy followed by haemodialysis`,
        `Percutaneous thermal ablation`,
        `Pazopanib monotherapy`,
        `Robotic partial nephrectomy`,
        `Nephroureterectomy`,
      ],
      correctAnswer: 1,
      explanation: `A small, posterior, exophytic tumour under 3 cm in a solitary kidney of a patient unfit for general anaesthesia is ideal for percutaneous thermal ablation (cryoablation, radiofrequency or microwave ablation), which can often be done under sedation and preserves renal function. Radical nephrectomy would leave him dialysis dependent. Pazopanib is a treatment for metastatic disease. Partial nephrectomy requires general anaesthesia. Nephroureterectomy is the operation for upper tract urothelial carcinoma, not RCC.`,
    },
    {
      id: 'q20',
      question: `A 63-year-old woman with metastatic clear cell RCC has been receiving pembrolizumab and axitinib for 3 months. She presents with 8 loose stools a day and abdominal cramps. Stool culture is negative. What is the most likely cause and the key treatment?`,
      options: [
        `Clostridioides difficile infection; oral vancomycin`,
        `Bowel metastases; laparotomy`,
        `Irritable bowel syndrome; loperamide alone`,
        `Immune-mediated colitis; withhold immunotherapy and give corticosteroids`,
        `Hypercalcaemia; intravenous fluids`,
      ],
      correctAnswer: 3,
      explanation: `Diarrhoea and cramps in a patient on a checkpoint inhibitor suggest immune-mediated colitis. Severe colitis is managed by withholding immunotherapy and giving corticosteroids, with oncology input; axitinib may also contribute and is often paused. Clostridioides difficile should be excluded, but negative investigations and the drug history point to colitis. Bowel metastases are rare and would not present this way. Loperamide alone risks missing a dangerous immune toxicity. Hypercalcaemia causes constipation rather than diarrhoea.`,
    },
    {
      id: 'q21',
      question: `A 50-year-old man has a 5.5 cm solid right renal mass. Which test is the standard investigation for staging the chest?`,
      options: [
        `Plain chest radiograph only`,
        `FDG-PET scan`,
        `Isotope bone scan`,
        `Bronchoscopy with lavage cytology`,
        `CT of the chest`,
      ],
      correctAnswer: 4,
      explanation: `CT of the chest is the standard for staging because lung is the commonest site of RCC metastasis and CT detects small nodules missed on plain radiographs; a chest radiograph is an acceptable minimum only for small low-risk tumours when CT is unavailable. FDG-PET is not routinely recommended because many RCCs show low FDG uptake. A bone scan is used for bone symptoms or raised alkaline phosphatase, not chest staging. Bronchoscopy has no role in routine staging.`,
    },
    {
      id: 'q22',
      question: `A 67-year-old man has an 11 cm right renal tumour with tumour thrombus extending into the intrahepatic IVC, below the diaphragm. He has no metastases. He is referred to a district hospital without vascular or hepatobiliary surgeons. What is the best course of action?`,
      options: [
        `Refer to a centre with a multidisciplinary team experienced in caval thrombectomy`,
        `Advise that the tumour is inoperable and offer palliative care only`,
        `Perform radical nephrectomy and leave the caval thrombus in place`,
        `Start sunitinib and repeat CT every 3 months indefinitely`,
        `Embolise the renal artery as definitive treatment`,
      ],
      correctAnswer: 0,
      explanation: `This is a Mayo level III thrombus. Patients with caval thrombus and no metastases can be cured by radical nephrectomy and thrombectomy, but level III surgery needs liver mobilisation, caval control and sometimes veno-venous bypass, best done by an experienced team. He should be referred. Labelling him inoperable denies a curative option. Leaving thrombus in the cava is oncologically inadequate and risks embolism. Sunitinib alone is not curative, and embolisation is palliative only.`,
    },
    {
      id: 'q23',
      question: `A 39-year-old woman has a 3 cm renal mass. Her mother had multiple uterine fibroids and skin leiomyomas, and the patient has several cutaneous leiomyomas. Genetic testing reveals a fumarate hydratase mutation. What is the appropriate approach to her renal mass?`,
      options: [
        `Observe until it reaches 3 cm, as in VHL disease`,
        `Annual ultrasound surveillance only`,
        `Prompt surgical excision with a wide margin`,
        `Thermal ablation without biopsy`,
        `No treatment, because the tumour is likely benign`,
      ],
      correctAnswer: 2,
      explanation: `Hereditary leiomyomatosis and renal cell cancer, caused by fumarate hydratase mutation, produces aggressive FH-deficient RCC that can metastasise even when small. Unlike VHL disease, the "3 cm rule" does not apply, and prompt surgical excision with a wide margin, often radical nephrectomy, is recommended. Surveillance or a watch-and-wait strategy risks metastasis. Ablation has a higher local recurrence rate and is not appropriate for this aggressive tumour. Considering the tumour benign is a dangerous error.`,
    },
    {
      id: 'q24',
      question: `A 61-year-old man with metastatic clear cell RCC (IMDC intermediate risk) lives where checkpoint inhibitors are unavailable but sunitinib can be obtained through an access programme. What is the standard dosing schedule for sunitinib?`,
      options: [
        `50 mg orally once daily for 4 weeks, followed by 2 weeks off treatment`,
        `50 mg orally twice daily continuously`,
        `800 mg orally once daily continuously`,
        `5 mg orally twice daily continuously`,
        `200 mg intravenously every 3 weeks`,
      ],
      correctAnswer: 0,
      explanation: `Sunitinib is given as 50 mg orally once daily for 4 weeks followed by 2 weeks off (schedule 4/2), with dose adjustment or alternative schedules for toxicity. Single-agent VEGF TKIs remain reasonable when checkpoint inhibitors are unavailable. 800 mg once daily is the pazopanib dose. 5 mg twice daily is the axitinib starting dose. 200 mg intravenously every 3 weeks is the pembrolizumab dose. Sunitinib 50 mg twice daily would be double the standard dose and excessively toxic.`,
    },
    {
      id: 'q25',
      question: `Six years after radical nephrectomy for pT2a clear cell RCC, a 65-year-old woman is found on CT to have a single 2 cm lung nodule. There is no other disease, and biopsy confirms metastatic RCC. Her performance status is excellent. What is the most appropriate management?`,
      options: [
        `Palliative care only`,
        `Cytotoxic chemotherapy`,
        `Whole-lung radiotherapy`,
        `Surgical metastasectomy`,
        `Observation without any treatment for 5 years`,
      ],
      correctAnswer: 3,
      explanation: `A solitary lung metastasis appearing after a long disease-free interval in a fit patient is the best scenario for metastasectomy, which is associated with prolonged survival when complete resection is achievable; stereotactic body radiotherapy is an alternative if she is unfit for surgery. Palliative care alone ignores a potentially curable situation. RCC is resistant to cytotoxic chemotherapy. Whole-lung radiotherapy is not used. Prolonged observation without treatment risks progression and is not recommended in a fit patient with resectable disease.`,
    },
  ],
};

export default article;
