import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Tumours of the Urinary System: Kidney, Upper Tract, Bladder and Urethra",
  overview: `Tumours of the urinary system are the tumours of the kidney, the renal pelvis and ureter (the upper urinary tract), the urinary bladder and the urethra. Together, kidney and bladder cancers account for well over a million new cancer diagnoses worldwide each year, and bladder cancer alone is among the ten commonest cancers globally. In everyday surgical practice these tumours announce themselves in a small number of ways: blood in the urine, a mass in the loin or abdomen, an incidental finding on an ultrasound scan done for something else, or a patient who arrives late with clot retention, renal failure or a fungating suprapubic mass. The surgeon who understands the biology behind each of these presentations will investigate correctly and will not lose the window in which cure is possible.

This lecture is written for medical students on the Surgery 2 posting, for house officers who will often be the first doctor to see the patient with haematuria, and for junior residents preparing for the WACS and NPMCN Part I examinations. Prostate, testicular and penile cancers are dealt with in separate library articles; here the focus is the urinary tract proper. The lecture begins with the applied anatomy and lymphatic drainage that dictate spread and surgical planning, and with a structured approach to haematuria, the cardinal symptom of urothelial malignancy. It then works through the solid and cystic renal mass (including benign tumours such as angiomyolipoma and oncocytoma and the Bosniak classification of renal cysts), renal cell carcinoma in depth, and Wilms tumour and the other paediatric renal tumours.

The second half deals with urothelial carcinoma. Bladder cancer is covered from aetiology (tobacco, occupational aromatic amines and, of particular importance in West Africa, Schistosoma haematobium and squamous cell carcinoma) through pathology, staging, the management of non-muscle-invasive disease with transurethral resection and intravesical therapy, and the management of muscle-invasive disease with radical cystectomy, urinary diversion or bladder-preserving chemoradiation. Upper tract urothelial carcinoma and primary urethral carcinoma are then described. The final sections address complications of the disease and its treatment, emergencies such as intractable haematuria and obstructive uraemia, and the realities of practice in resource-limited settings where late presentation, limited access to cystoscopy and systemic therapy, and loss to follow-up shape what is achievable. Throughout, the emphasis is on reasoning: what to ask, what to examine, which test to order and why, and how to make safe decisions.`,
  learningObjectives: [
    "Describe the applied anatomy and lymphatic drainage of the kidney, ureter, bladder and urethra and relate them to tumour spread and surgical planning",
    "Apply a structured approach to the evaluation of visible and non-visible haematuria, including the indications for cystoscopy and CT urography",
    "Classify renal masses and cysts (including the Bosniak classification) and distinguish benign renal tumours from renal cell carcinoma",
    "Describe the epidemiology, genetics, pathology, clinical features, staging and prognostic scoring of renal cell carcinoma",
    "Outline the surgical and systemic management of localised, locally advanced and metastatic renal cell carcinoma",
    "Recognise Wilms tumour, distinguish it from neuroblastoma and outline the SIOP and COG treatment philosophies",
    "Explain the risk factors for bladder cancer, including the role of Schistosoma haematobium in squamous cell carcinoma",
    "Stage bladder cancer by TNM, assign non-muscle-invasive tumours to EAU risk groups and plan TURBT, intravesical therapy and surveillance",
    "Describe the management of muscle-invasive bladder cancer, including neoadjuvant chemotherapy, radical cystectomy, urinary diversion and trimodal therapy",
    "Recognise and manage complications and emergencies of urinary tract tumours, and adapt management to resource-limited settings",
  ],
  sections: [
    {
      title: "Scope, Definitions and Epidemiology",
      content: `Urinary tract tumours can be grouped by site and by tissue of origin. The kidney parenchyma gives rise mainly to renal cell carcinoma (RCC) in adults and Wilms tumour (nephroblastoma) in children. The urothelium, the specialised transitional epithelium that lines the urinary tract from the renal calyces to the proximal urethra, gives rise to urothelial carcinoma (formerly called transitional cell carcinoma, TCC). Because the whole urothelium is exposed to the same urinary carcinogens, urothelial cancer is a field disease: it is often multifocal, recurs frequently, and a tumour at one site obliges the surgeon to examine the rest of the tract.`,
      subsections: [
        {
          title: "Global burden",
          content: `- Bladder cancer is the commonest malignancy of the urinary tract and among the ten commonest cancers worldwide (GLOBOCAN 2020 estimated roughly 570,000 new cases a year). It is three to four times commoner in men than in women and is mainly a disease of people over 60 years.
- Kidney cancer accounts for about 2–3% of adult cancers worldwide (roughly 430,000 new cases a year in GLOBOCAN 2020), with a male predominance of about 2:1 and a peak in the sixth and seventh decades. Incidence has risen in high-income countries, largely because of incidental detection on cross-sectional imaging.
- Upper tract urothelial carcinoma (renal pelvis and ureter) is uncommon, accounting for about 5–10% of urothelial cancers.
- Primary urethral carcinoma is rare, well under 1% of urological cancers.
- Wilms tumour is the commonest primary renal tumour of childhood, affecting roughly 1 in 10,000 children, most of them under 5 years of age.`,
        },
        {
          title: "Nigeria and West Africa",
          content: `Population-based cancer registry data in Nigeria are incomplete, so most of what is known comes from hospital series. Several consistent patterns emerge and are worth knowing:

- Bladder cancer is among the commonest urological cancers seen in Nigerian teaching hospitals. In schistosomiasis-endemic areas, notably parts of northern Nigeria, hospital series have historically reported squamous cell carcinoma as the dominant histological type, often in younger men. In many southern series urothelial carcinoma predominates, reflecting differences in schistosomiasis exposure.
- Patients commonly present late, with muscle-invasive or metastatic disease, clot retention, hydronephrosis or renal failure, rather than with an early papillary tumour.
- Renal cell carcinoma is diagnosed less often than in high-income countries, partly because incidental imaging-detected small renal masses are less frequent, and tumours are therefore larger at diagnosis.
- Wilms tumour is one of the commonest solid tumours of childhood in Nigeria. Outcomes are much worse than the 85–90% survival reported from high-income countries because of late presentation, limited access to chemotherapy and radiotherapy, malnutrition, and treatment abandonment.
- Renal medullary carcinoma, a rare and very aggressive tumour of young people with sickle cell trait or disease, is relevant to a population with a high prevalence of the sickle gene.

The practical message is that in our setting the surgeon will meet advanced disease more often than the textbooks suggest, and that the system problems of delayed referral, cost and follow-up must be addressed alongside the biology.`,
        },
      ],
    },
    {
      title: "Applied Anatomy and Patterns of Spread",
      content: `Surgical decisions in uro-oncology are driven by anatomy: the fascial envelopes that contain or fail to contain a tumour, the venous drainage that a renal tumour can grow along, and the lymphatic chains that must be cleared at cystectomy or nephroureterectomy.`,
      subsections: [
        {
          title: "Kidney and its fascial envelope",
          content: `- The kidneys lie retroperitoneally on the posterior abdominal wall, from about T12 to L3, the right slightly lower than the left because of the liver.
- Each kidney is surrounded, from inside out, by the renal capsule, perirenal (perinephric) fat, Gerota fascia (renal fascia) and pararenal fat. The adrenal gland lies within Gerota fascia in a separate compartment.
- Tumour breaching the capsule into perirenal or renal sinus fat is still contained by Gerota fascia (T3a); invasion beyond Gerota fascia is T4. Radical nephrectomy removes the kidney with its fat inside an intact Gerota fascia.
- The renal vein runs anterior to the artery at the hilum. The left renal vein is longer, crosses anterior to the aorta below the superior mesenteric artery, and receives the left gonadal, left adrenal and often a lumbar vein. This explains why a left renal tumour with renal vein thrombus can cause a left varicocele that does not empty on lying down.
- RCC has a distinctive tendency to grow as a tumour thrombus along the renal vein into the inferior vena cava (IVC), sometimes as far as the right atrium.
- Lymphatic drainage: the right kidney drains to paracaval and interaortocaval nodes, the left to para-aortic nodes. Haematogenous spread is to lung, bone, liver, brain and the contralateral kidney and adrenal.`,
        },
        {
          title: "Renal pelvis, ureter and bladder",
          content: `- The ureter is about 25–30 cm long. It has three classical narrowings: the pelviureteric junction, the pelvic brim where it crosses the iliac vessels, and the vesicoureteric junction. Its wall is thin, so upper tract tumours penetrate the muscle early; the renal pelvis is surrounded by sinus fat and renal parenchyma, giving an extra barrier at that site.
- The bladder wall has four layers: urothelium, lamina propria (containing the muscularis mucosae, which must not be confused with true detrusor), detrusor muscle (muscularis propria) and perivesical fat with serosa over the dome. This layered structure is the basis of the T stage: lamina propria invasion is T1, detrusor invasion is T2.
- The trigone, bladder neck and ureteric orifices matter at TURBT: tumours near an orifice risk ureteric obstruction and resection of the orifice may cause reflux or stenosis.
- The obturator nerve runs on the lateral pelvic wall close to the lateral bladder wall; diathermy near it can provoke a violent adductor jerk and bladder perforation (the obturator reflex).
- Bladder lymphatics drain to the obturator, internal iliac and external iliac nodes (the true pelvis), then to common iliac, then para-aortic nodes. These levels underlie N1, N2 and N3 in TNM and the template of pelvic lymph node dissection.`,
        },
        {
          title: "Urethra",
          content: `- The male urethra has prostatic, membranous, bulbar and penile (pendulous) parts. The prostatic urethra is lined by urothelium and is a site of urothelial carcinoma in situ; the more distal urethra is lined by columnar then squamous epithelium, which is why distal urethral cancers are often squamous.
- The female urethra is about 4 cm long; its distal part is squamous lined. Proximal tumours drain to pelvic nodes and distal tumours to inguinal nodes.
- Involvement of the prostatic urethra or bladder neck by tumour is important when choosing a urinary diversion, because an orthotopic neobladder anastomosed to an involved urethra would leave cancer behind.`,
        },
      ],
    },
    {
      title: "Haematuria: The Cardinal Symptom",
      content: `Haematuria is the commonest presentation of urinary tract cancer, and the junior doctor's handling of it is the single most important determinant of early diagnosis. The rule to remember is simple: **visible haematuria in an adult is cancer until proven otherwise**, even if it is painless, intermittent, or attributed to a urinary infection or to anticoagulants.`,
      subsections: [
        {
          title: "Definitions and significance",
          content: `| Term | Definition | Approximate significance |
|---|---|---|
| Visible (gross) haematuria | Blood seen by the patient or doctor | Urological cancer found in a substantial minority (often quoted around 10–20% of adults evaluated) |
| Non-visible (microscopic) haematuria | 3 or more red cells per high power field on microscopy, or persistent dipstick positivity confirmed | Cancer much less frequent, but still needs risk-based evaluation |
| Pseudohaematuria | Red urine without red cells | Beetroot, rifampicin, phenazopyridine, haemoglobinuria, myoglobinuria, porphyria |
| Initial haematuria | Blood at the start of the stream | Urethral source |
| Terminal haematuria | Blood at the end of voiding | Bladder neck, prostate, or schistosomiasis |
| Total haematuria | Blood throughout the stream | Bladder, upper tract or kidney |

A dipstick reacts to haemoglobin and myoglobin as well as red cells, so a positive strip should be confirmed by microscopy before labelling a patient as having microscopic haematuria.`,
        },
        {
          title: "History and examination",
          content: `- Character: painless total haematuria suggests bladder or upper tract tumour; haematuria with colicky loin pain suggests stone, but clot colic from a bleeding tumour can mimic it; worm-like clots suggest an upper tract source.
- Associated symptoms: irritative storage symptoms (frequency, urgency, dysuria without infection) suggest carcinoma in situ or invasive bladder cancer; weight loss, bone pain and cough suggest metastatic disease.
- Risk factors: smoking history in pack-years, occupation (dyes, rubber, leather, paint, aluminium smelting, truck drivers), residence in or travel to a schistosomiasis area and swimming or farming in fresh water, previous pelvic radiotherapy, cyclophosphamide, analgesic or herbal remedy use (aristolochic acid), family history of colorectal or endometrial cancer (Lynch syndrome).
- Examination: pallor, blood pressure, loin mass (ballotable, moves with respiration), varicocele, supraclavicular nodes, hepatomegaly, a suprapubic mass, digital rectal examination in men and vaginal examination in women for a fixed pelvic mass, lower limb oedema from venous or lymphatic obstruction.`,
        },
        {
          title: "Investigation pathway",
          content: `1. Urine microscopy, culture and, in endemic areas, a terminal urine sample collected around midday for Schistosoma haematobium ova.
2. Full blood count, urea, creatinine and electrolytes, and coagulation screen where relevant.
3. Upper tract imaging: CT urography (unenhanced, nephrographic and excretory phases) is the investigation of choice for visible haematuria in adults because it detects renal masses, stones and upper tract filling defects. Ultrasound is a reasonable first test where CT is unavailable or in younger low-risk patients, but it misses small urothelial tumours of the ureter and renal pelvis.
4. Cystoscopy: flexible cystoscopy under local anaesthesia is the standard way to inspect the bladder; imaging alone cannot exclude a flat lesion such as carcinoma in situ.
5. Urine cytology: highly specific and reasonably sensitive for high-grade tumours and carcinoma in situ, but poor for low-grade papillary tumours. A positive cytology with a normal bladder demands investigation of the upper tracts and prostatic urethra.

Two common errors are worth naming. First, treating haematuria with antibiotics and never investigating once it settles: haematuria from a tumour is characteristically intermittent. Second, accepting anticoagulation as the explanation: patients on warfarin or a direct oral anticoagulant who bleed usually have an underlying urological lesion and deserve the same work-up. In endemic areas, finding Schistosoma ova in a young person does not exclude cancer in an older adult; persistent haematuria after treatment with praziquantel, or any haematuria in a patient over about 40, requires cystoscopy.`,
        },
      ],
    },
    {
      title: "The Renal Mass and Benign Renal Tumours",
      content: `A renal mass may be cystic or solid. Most simple cysts are benign and need nothing; most solid enhancing masses in adults are malignant, but up to about one in five small (under 4 cm) solid masses removed surgically turn out to be benign, chiefly oncocytoma or fat-poor angiomyolipoma. The aim of imaging is therefore to separate the lesion that can be ignored, the lesion that needs follow-up and the lesion that needs treatment.`,
      subsections: [
        {
          title: "Bosniak classification of renal cysts",
          content: `The Bosniak classification, updated in 2019, is applied to cystic masses on contrast-enhanced CT or MRI. Ultrasound can confirm a simple cyst but should not be used alone to grade a complex one.

| Category | Key features | Approximate malignancy risk | Management |
|---|---|---|---|
| I | Simple cyst: thin smooth wall, water density, no septa, no enhancement | Essentially nil | No follow-up |
| II | Few thin septa, fine calcification, or homogeneous high attenuation non-enhancing cyst | Very low | No follow-up |
| IIF | More numerous thin septa or minimally thickened smooth wall or septa | Low (about 5–10%) | Imaging surveillance (for example at 6 months, 12 months, then yearly to 5 years) |
| III | Thick or irregular enhancing wall or septa | About 50% | Surgery (often partial nephrectomy) or surveillance in selected patients |
| IV | Enhancing soft tissue nodule or component | About 90% | Treat as RCC |`,
        },
        {
          title: "Angiomyolipoma",
          content: `- A benign tumour of perivascular epithelioid cells composed of abnormal thick-walled blood vessels, smooth muscle and mature fat.
- Most are sporadic and occur in middle-aged women; about 20% are associated with tuberous sclerosis complex (TSC), in which they are multiple, bilateral and larger, and may also occur with lymphangioleiomyomatosis.
- Diagnosis: fat (negative Hounsfield units, typically below minus 10 HU) within a renal mass on unenhanced CT is almost diagnostic. Fat-poor angiomyolipoma cannot be reliably distinguished from RCC.
- The main risk is haemorrhage from aneurysmal vessels, including massive retroperitoneal bleeding (Wunderlich syndrome) with sudden flank pain, a mass and shock. Risk rises with size, traditionally above 4 cm, and with intratumoral aneurysms above about 5 mm, and in pregnancy.
- Management: small asymptomatic lesions are observed with imaging; symptomatic or large lesions and women planning pregnancy may be offered selective arterial embolisation or nephron-sparing surgery. In TSC, mTOR inhibitors such as everolimus shrink tumours. An actively bleeding angiomyolipoma in a shocked patient is best treated by resuscitation and emergency selective embolisation where available; nephrectomy is the fallback.`,
        },
        {
          title: "Oncocytoma and other benign lesions",
          content: `- Oncocytoma is a benign tumour of eosinophilic cells packed with mitochondria. It accounts for a few percent of solid renal masses. Classical but unreliable imaging features are a central stellate scar on CT and a spoke-wheel vascular pattern on angiography. Because it overlaps with chromophobe RCC both radiologically and sometimes on biopsy, it is usually diagnosed after surgical excision.
- Metanephric adenoma, mixed epithelial and stromal tumour and leiomyoma are rare.
- Inflammatory pseudotumours, xanthogranulomatous pyelonephritis, renal abscess, tuberculosis, lymphoma and metastases (lung, breast, melanoma) can all mimic a renal tumour; clinical context, infection markers and sometimes biopsy separate them.
- Renal mass biopsy is useful when the result would change management: suspected lymphoma, metastasis or abscess; a small mass before ablation or active surveillance; and metastatic disease before systemic therapy. It is not needed before nephrectomy for a typical enhancing mass in a fit patient.`,
        },
      ],
    },
    {
      title: "Renal Cell Carcinoma: Aetiology and Pathology",
      content: `Renal cell carcinoma arises from the epithelium of the renal tubules and accounts for about 90% of malignant tumours of the adult kidney. It is not one disease but a family of tumours with different genetic drivers, behaviour and response to therapy.`,
      subsections: [
        {
          title: "Risk factors",
          content: `- Tobacco smoking, with a dose response.
- Obesity and hypertension, which are independent risk factors and increasingly important in West African cities.
- Chronic kidney disease and long-term dialysis, with acquired cystic kidney disease.
- Occupational exposure to trichloroethylene.
- Hereditary syndromes, which cause about 2–5% of cases and should be suspected with young age, bilateral or multifocal tumours, or a suggestive family history.`,
        },
        {
          title: "Histological subtypes",
          content: `| Subtype | Approximate frequency | Cell of origin and genetics | Behaviour |
|---|---|---|---|
| Clear cell RCC | 70–75% | Proximal tubule; loss of VHL on chromosome 3p | Commonest; drives most metastatic disease; responds to VEGF-targeted therapy and immunotherapy |
| Papillary RCC | 10–15% | Proximal tubule; MET (hereditary papillary) or fumarate hydratase (HLRCC) | Often multifocal; HLRCC-associated tumours are aggressive |
| Chromophobe RCC | About 5% | Intercalated cells of collecting duct | Generally favourable prognosis |
| Collecting duct carcinoma | Under 1% | Collecting ducts of Bellini | Very aggressive, presents advanced |
| Renal medullary carcinoma | Rare | Associated with sickle cell trait or disease; SMARCB1 loss | Young patients, very aggressive, often metastatic at diagnosis |
| Translocation (MiT family) RCC | Rare in adults | TFE3 or TFEB fusions | Important in children and young adults |

Sarcomatoid change can occur in any subtype and signifies poor prognosis. Grading uses the WHO/ISUP system (grades 1–4, based mainly on nucleolar prominence, with sarcomatoid or rhabdoid features defining grade 4), which has replaced the older Fuhrman grade.`,
        },
        {
          title: "Hereditary RCC syndromes",
          content: `| Syndrome | Gene | Renal tumour | Other features |
|---|---|---|---|
| von Hippel–Lindau | VHL (3p25) | Multiple bilateral clear cell RCC and cysts | Retinal and cerebellar haemangioblastoma, phaeochromocytoma, pancreatic cysts and neuroendocrine tumours |
| Hereditary papillary RCC | MET | Multiple papillary RCC | None characteristic |
| Hereditary leiomyomatosis and RCC | Fumarate hydratase | Aggressive papillary-like RCC | Cutaneous and uterine leiomyomas |
| Birt–Hogg–Dubé | FLCN | Chromophobe, hybrid oncocytic tumours | Fibrofolliculomas, lung cysts, pneumothorax |
| Tuberous sclerosis | TSC1, TSC2 | Angiomyolipoma, occasionally RCC | Epilepsy, learning disability, facial angiofibromas |

The biology of VHL loss is worth understanding because it explains modern therapy. The VHL protein normally targets hypoxia-inducible factor (HIF) for destruction. When VHL is lost, HIF accumulates even in normal oxygen and switches on genes such as VEGF and erythropoietin, producing the highly vascular tumour, the occasional polycythaemia and the sensitivity to drugs that block VEGF signalling or HIF-2 alpha.`,
        },
      ],
    },
    {
      title: "Renal Cell Carcinoma: Clinical Features and Staging",
      content: `The classical triad of haematuria, loin pain and a palpable loin mass is present in fewer than 10% of patients and usually indicates advanced disease. In high-income countries more than half of RCCs are now found incidentally. In our setting many patients still present with a large mass, anaemia, weight loss or metastases. RCC has been called the internist's tumour because of its many systemic manifestations.`,
      subsections: [
        {
          title: "Clinical presentation",
          content: `- Local: haematuria (tumour invading the collecting system), dull loin ache or clot colic, a palpable ballotable loin mass.
- Venous: a left varicocele that does not decompress when supine, or a right-sided varicocele (rare and always suspicious), bilateral leg oedema, dilated abdominal wall veins or Budd–Chiari features from IVC thrombus.
- Systemic: fever of unknown origin, weight loss, night sweats, anaemia, raised ESR.
- Metastatic: cough or haemoptysis (lung, with classical cannonball deposits), bone pain or pathological fracture (lytic deposits), neurological symptoms, and occasionally a solitary deposit that is the first presentation.

**Paraneoplastic syndromes** occur in perhaps one in five patients:

| Syndrome | Mechanism |
|---|---|
| Hypercalcaemia | Parathyroid hormone-related peptide or lytic bone metastases |
| Hypertension | Renin secretion or arteriovenous shunting |
| Polycythaemia | Erythropoietin secretion |
| Anaemia | Chronic disease, haematuria |
| Stauffer syndrome | Reversible non-metastatic hepatic dysfunction (raised alkaline phosphatase and transaminases) that resolves after nephrectomy |
| Cushing syndrome | Ectopic ACTH |
| Amyloidosis, neuromyopathy | Immune mechanisms |`,
        },
        {
          title: "Investigations",
          content: `1. Bloods: full blood count, ESR, urea, creatinine and eGFR (and estimate of split function if a nephrectomy is planned), calcium, liver function tests, lactate dehydrogenase.
2. Ultrasound distinguishes a simple cyst from a solid mass and may show IVC thrombus; it is the commonest first test in our setting.
3. Triphasic contrast-enhanced CT of the abdomen is the key staging test. RCC typically enhances by more than 15–20 HU after contrast. CT shows size, location, relation to the collecting system and hilum, perinephric invasion, renal vein and IVC thrombus, nodes, adrenal and liver, and confirms a normal functioning contralateral kidney.
4. CT chest for lung metastases; chest X-ray is a minimum where CT is unavailable.
5. MRI is useful to define the upper extent of an IVC thrombus and in patients who cannot have iodinated contrast.
6. Bone scan or brain imaging only if symptoms, raised alkaline phosphatase or calcium suggest metastases.
7. Isotope renography (DMSA or MAG3) estimates split function when renal function is borderline or a solitary kidney is suspected.`,
        },
        {
          title: "TNM staging (UICC/AJCC 8th edition)",
          content: `| Stage | Definition |
|---|---|
| T1a | Tumour 4 cm or less, confined to the kidney |
| T1b | Tumour more than 4 cm but not more than 7 cm, confined to the kidney |
| T2a | Tumour more than 7 cm but not more than 10 cm, confined to the kidney |
| T2b | Tumour more than 10 cm, confined to the kidney |
| T3a | Extends into renal vein or its segmental branches, invades pelvicalyceal system, or invades perirenal or renal sinus fat but not beyond Gerota fascia |
| T3b | Extends into the IVC below the diaphragm |
| T3c | Extends into the IVC above the diaphragm or invades the wall of the IVC |
| T4 | Invades beyond Gerota fascia, including contiguous extension into the ipsilateral adrenal |
| N1 | Metastasis in regional lymph node(s) |
| M1 | Distant metastasis |

Five-year survival falls steeply with stage: patients with small organ-confined tumours do very well, while survival in metastatic disease has historically been poor, although it has improved substantially with immunotherapy combinations.`,
        },
        {
          title: "Prognostic tools",
          content: `For metastatic disease, the International Metastatic RCC Database Consortium (IMDC) model is used to choose systemic therapy. It counts six adverse factors:

- Karnofsky performance status below 80%.
- Less than 1 year from diagnosis to systemic treatment.
- Haemoglobin below the lower limit of normal.
- Corrected calcium above the upper limit of normal.
- Neutrophils above the upper limit of normal.
- Platelets above the upper limit of normal.

No factors means favourable risk, one or two intermediate risk, and three or more poor risk. For localised disease after surgery, scores combining stage, size, grade and necrosis (such as the Leibovich score) estimate recurrence risk and guide adjuvant therapy and follow-up intensity.`,
        },
      ],
    },
    {
      title: "Renal Cell Carcinoma: Management",
      content: `Surgery remains the only curative treatment for localised RCC. Classical RCC is relatively resistant to conventional cytotoxic chemotherapy and to conventional fractionated radiotherapy, although stereotactic radiotherapy has a growing role for metastases and for patients unfit for surgery. The modern principle for localised disease is to cure the cancer while preserving as much functioning kidney as possible, because chronic kidney disease after radical nephrectomy carries its own cardiovascular cost.`,
      subsections: [
        {
          title: "Localised disease: choosing the operation",
          content: `| Situation | Preferred option | Alternatives |
|---|---|---|
| T1a small renal mass, fit patient | Partial nephrectomy (open, laparoscopic or robotic) | Thermal ablation or active surveillance in selected patients |
| T1a in elderly or comorbid patient | Active surveillance with serial imaging, or ablation | Partial nephrectomy if fit and tumour grows |
| T1b | Partial nephrectomy where technically feasible | Radical nephrectomy |
| T2 | Radical nephrectomy (laparoscopic where expertise exists) | Partial nephrectomy in solitary kidney or bilateral tumours |
| T3 with venous thrombus | Radical nephrectomy with thrombectomy | Requires vascular and sometimes cardiac bypass support |
| T4 | Radical nephrectomy with en bloc resection of involved organs if achievable | Systemic therapy if unresectable |
| Solitary kidney, bilateral tumours, CKD, hereditary syndromes | Nephron-sparing surgery wherever possible | Ablation |

Active surveillance of small renal masses is reasonable because many grow slowly (often a few millimetres a year) and the risk of metastasis while under surveillance is low. Triggers for intervention include growth beyond about 4 cm, rapid growth (more than about 5 mm a year) or patient preference.`,
        },
        {
          title: "Principles of radical nephrectomy",
          content: `1. Approach: transperitoneal (anterior subcostal, chevron or midline) for most large tumours; thoracoabdominal for large upper pole tumours; laparoscopic for tumours up to about T2 where expertise is available. The flank approach is extraperitoneal and familiar but gives poorer access to the hilum for large tumours.
2. Early control of the renal artery before the vein, to reduce bleeding and tumour congestion; the artery is ligated first, then the vein.
3. Removal of the kidney within an intact Gerota fascia.
4. Ipsilateral adrenalectomy only if imaging or operative findings suggest involvement, or for large upper pole tumours with abnormal adrenal; routine adrenalectomy is no longer advised.
5. Lymph node dissection is not routinely needed when nodes are clinically normal; enlarged nodes are removed for staging and local control.
6. For IVC thrombus, the level (renal vein only, infrahepatic, intrahepatic, suprahepatic or atrial) determines the approach, from simple cavotomy after proximal and distal control, through liver mobilisation, to cardiopulmonary bypass. Preoperative embolisation is not routinely recommended.

Specific complications include haemorrhage from the renal hilum or a lumbar vein, injury to the spleen or pancreatic tail on the left and the duodenum or IVC on the right, pneumothorax from pleural injury, chylous ascites after hilar lymph node dissection, and later chronic kidney disease.`,
        },
        {
          title: "Partial nephrectomy and ablation",
          content: `- Partial nephrectomy excises the tumour with a thin rim of normal parenchyma; a wide margin is unnecessary. The renal artery is often clamped (warm ischaemia, which should be kept short, ideally under about 25 minutes) or the kidney cooled with ice slush for longer cold ischaemia.
- Specific complications are urine leak (urinoma or fistula), delayed haemorrhage from a pseudoaneurysm or arteriovenous fistula (presenting days to weeks later with visible haematuria and managed by selective embolisation), a positive margin, and acute kidney injury.
- Thermal ablation (radiofrequency or cryoablation, percutaneous or laparoscopic) suits small tumours under about 3–4 cm in elderly or comorbid patients. A biopsy is taken before or at ablation to confirm histology. Local recurrence is somewhat higher than after surgery, but repeat ablation is possible.`,
        },
        {
          title: "Adjuvant and systemic therapy",
          content: `- **Adjuvant therapy**: for clear cell RCC at increased risk of recurrence after nephrectomy, adjuvant pembrolizumab for about one year improved disease-free survival and, with longer follow-up, overall survival in the KEYNOTE-564 trial. Adjuvant TKIs have not shown a consistent overall survival benefit.
- **First-line treatment of metastatic clear cell RCC**: immune checkpoint inhibitor combinations are now standard where available. Options include nivolumab plus ipilimumab (for intermediate and poor IMDC risk, based on CheckMate 214) and combinations of a PD-1 inhibitor with a VEGF receptor tyrosine kinase inhibitor, such as pembrolizumab plus axitinib or nivolumab plus cabozantinib. Guidelines differ slightly on the choice by risk group.
- **Where immunotherapy is unavailable or unaffordable**, as is often the case in our setting, a VEGF-targeted TKI such as sunitinib or pazopanib alone remains a valid option. Common toxicities include hypertension, hand–foot syndrome, diarrhoea, fatigue, hypothyroidism and liver dysfunction.
- **Later lines** include cabozantinib, axitinib, lenvatinib with everolimus, and the HIF-2 alpha inhibitor belzutifan.
- **Cytoreductive nephrectomy**: the CARMENA trial showed that, in patients with intermediate or poor risk metastatic RCC requiring systemic therapy, sunitinib alone was not inferior to nephrectomy followed by sunitinib. Cytoreductive nephrectomy is therefore now reserved for selected fit patients with good or intermediate risk, a large primary and low volume metastases, or is deferred until a response to systemic therapy is seen. Palliative nephrectomy or embolisation may still be needed for intractable haematuria or pain.
- **Metastasectomy** of a solitary or limited number of metastases, especially lung metastases appearing a long time after nephrectomy, can give prolonged survival.
- **Radiotherapy**: palliative radiotherapy relieves painful bone metastases and spinal cord compression; stereotactic radiotherapy is used for limited metastases and brain deposits.`,
        },
        {
          title: "Follow-up after surgery",
          content: `Follow-up is risk-adapted. Low-risk patients have clinical review, renal function and CT of chest and abdomen at intervals for several years; high-risk patients are imaged more often in the first 3 years, when most recurrences occur. RCC is notorious for late recurrence, sometimes more than 10 years after nephrectomy, so a new solitary lung, bone, pancreatic or thyroid lesion in a patient with a past nephrectomy should raise the suspicion of metastatic RCC.`,
        },
      ],
    },
    {
      title: "Wilms Tumour and Paediatric Renal Tumours",
      content: `Wilms tumour (nephroblastoma) is an embryonal tumour arising from persistent metanephric blastema (nephrogenic rests). It is the commonest renal tumour of childhood and one of the great success stories of paediatric oncology in well-resourced settings, where multimodal therapy cures the large majority. In sub-Saharan Africa the same tumour has a far worse outcome, mostly for reasons that the surgical team can help to address.`,
      subsections: [
        {
          title: "Epidemiology and genetics",
          content: `- Peak age is about 3–4 years; most cases occur before the fifth birthday, and bilateral tumours present earlier.
- About 5–10% are bilateral or multifocal.
- Incidence is reported to be relatively higher in children of African descent than in East Asian children.
- Associated syndromes and genes:

| Syndrome | Genetics | Features |
|---|---|---|
| WAGR | Deletion at 11p13 including WT1 and PAX6 | Wilms tumour, aniridia, genitourinary anomalies, learning disability |
| Denys–Drash | WT1 point mutation | Early nephropathy (mesangial sclerosis), disorders of sex development, Wilms tumour |
| Beckwith–Wiedemann | 11p15 imprinting defects | Macroglossia, overgrowth, hemihypertrophy, omphalocele, neonatal hypoglycaemia |
| Isolated hemihypertrophy | Variable | Increased risk of Wilms tumour and hepatoblastoma |

Children with these predisposition syndromes are offered ultrasound screening of the abdomen every 3–4 months until about 7 years of age.`,
        },
        {
          title: "Clinical features and investigation",
          content: `- The commonest presentation is an asymptomatic, smooth, firm flank or abdominal mass noticed by a parent while bathing the child; in our setting the mass is often huge by the time of presentation.
- Abdominal pain, visible haematuria (in perhaps one in five), fever and hypertension (from renin) are common; acute pain with anaemia suggests tumour rupture or haemorrhage.
- Look for aniridia, hemihypertrophy, genital anomalies and a varicocele.
- Palpate gently and only once: repeated vigorous palpation can rupture the tumour.

Investigations: ultrasound (solid renal mass, renal vein and IVC patency), contrast CT or MRI of abdomen (claw sign of renal origin, contralateral kidney, nodes, liver), CT chest for lung metastases (the commonest site), full blood count, renal function, urinalysis, and coagulation screen (acquired von Willebrand disease occurs). Urinary catecholamine metabolites help exclude neuroblastoma.`,
        },
        {
          title: "Wilms tumour versus neuroblastoma",
          content: `| Feature | Wilms tumour | Neuroblastoma |
|---|---|---|
| Typical age | 3–4 years | Under 2 years |
| Origin | Kidney (claw sign) | Adrenal medulla or sympathetic chain |
| Relation to midline | Usually does not cross | Often crosses the midline |
| Vessels | Displaces vessels, may grow into renal vein and IVC | Encases aorta and its branches |
| Calcification | Uncommon | Common, fine stippled |
| Urinary catecholamines (VMA, HVA) | Normal | Raised in most |
| Systemic features | Child often looks well | Often unwell: bone pain, periorbital bruising, opsoclonus–myoclonus |`,
        },
        {
          title: "Staging and treatment",
          content: `Two philosophies exist, and both produce excellent results where fully implemented:

- **SIOP (International Society of Paediatric Oncology, used in Europe and widely adapted in Africa)**: diagnosis is made on imaging, without routine biopsy, and the child receives preoperative chemotherapy, typically 4 weeks of vincristine and actinomycin D for unilateral localised disease (with doxorubicin added for metastatic disease). This shrinks the tumour and makes rupture at surgery less likely. Staging and risk grouping are based on the post-chemotherapy nephrectomy specimen.
- **COG (Children's Oncology Group, North America)**: primary nephrectomy is performed first, giving untreated histology and accurate surgical staging, followed by chemotherapy with or without radiotherapy according to stage and histology.

Surgical principles: a transperitoneal transverse abdominal approach; radical (total) nephrectomy with the ureter divided as low as possible, without rupturing the tumour; lymph node sampling (essential for staging even if nodes look normal); inspection of the contralateral kidney on imaging; and avoidance of tumour spill, which upstages the tumour and may mandate flank or whole abdominal radiotherapy. Bilateral (stage V) disease is treated with chemotherapy followed by nephron-sparing surgery.

The local stage is assigned from the operative findings and the nephrectomy specimen. In simplified form, the SIOP and COG systems share this outline:

| Stage | Simplified definition |
|---|---|
| I | Tumour limited to the kidney and completely excised, capsule intact, no rupture before or during surgery |
| II | Tumour extends beyond the kidney (perirenal fat, renal sinus, vessels) but is completely excised |
| III | Residual disease in the abdomen: incomplete excision, positive abdominal lymph nodes, rupture or spill, or peritoneal deposits |
| IV | Haematogenous metastases (lung, liver, bone, brain) or lymph node metastases outside the abdomen and pelvis |
| V | Bilateral renal tumours at diagnosis |

The two systems differ in detail: in COG any biopsy before nephrectomy makes the tumour local stage III, whereas in SIOP a percutaneous core biopsy, when it is done, does not upstage it. Check the current protocol in use at your centre.

Histology is classified as favourable or unfavourable; diffuse anaplasia carries a worse prognosis, and in SIOP the blastemal-predominant type after chemotherapy is high risk.

In Africa, adapted protocols (for example the SIOP PODC adapted guideline and the Collaborative Wilms Tumour Africa Project) emphasise preoperative chemotherapy, nutritional support, social support to prevent abandonment, and careful attention to vincristine and actinomycin toxicity in malnourished children.`,
        },
        {
          title: "Other childhood renal tumours",
          content: `- **Congenital mesoblastic nephroma**: the commonest renal tumour in the first months of life; usually cured by nephrectomy alone.
- **Clear cell sarcoma of the kidney**: metastasises to bone ("bone metastasising renal tumour of childhood").
- **Malignant rhabdoid tumour**: infants, very aggressive, associated with brain tumours, SMARCB1 loss.
- **Renal cell carcinoma**: in older children and adolescents, often translocation type.
- **Renal medullary carcinoma**: adolescents and young adults with sickle cell trait; any young person of African descent with haematuria and a renal mass should prompt the question of sickle status.`,
        },
      ],
    },
    {
      title: "Bladder Cancer: Aetiology and Pathology",
      content: `Bladder cancer is a disease of environmental carcinogens excreted in the urine. The bladder stores urine for hours, so its urothelium has prolonged contact with these carcinogens, which is one reason the bladder is affected far more often than the upper tracts.`,
      subsections: [
        {
          title: "Risk factors",
          content: `- **Tobacco smoking**: the most important risk factor worldwide, responsible for roughly half of cases. Risk rises with pack-years and falls slowly after stopping. Aromatic amines and polycyclic aromatic hydrocarbons in smoke are the culprits.
- **Occupational exposure**: aromatic amines such as 2-naphthylamine, benzidine and 4-aminobiphenyl in dye, rubber, leather, textile and paint industries; aluminium smelting; and exhaust fumes. There is typically a latent period of decades.
- **Schistosoma haematobium**: classified by IARC as a Group 1 carcinogen. Chronic infection causes inflammation, fibrosis, calcification and squamous metaplasia, and is associated mainly with squamous cell carcinoma, often in younger patients.
- **Chronic irritation**: long-term indwelling catheters (for example in spinal cord injury), bladder stones and recurrent infection predispose to squamous cell carcinoma.
- **Drugs and radiation**: cyclophosphamide (through its metabolite acrolein; mesna protects), pelvic radiotherapy for cervical or prostate cancer, and aristolochic acid in some herbal remedies (more strongly linked to upper tract tumours).
- **Arsenic** in drinking water.
- **Urachal remnant** at the bladder dome gives rise to adenocarcinoma.`,
        },
        {
          title: "Histological types",
          content: `| Type | Approximate proportion (in high-income series) | Notes |
|---|---|---|
| Urothelial carcinoma | About 90% | Papillary or flat; may show divergent (variant) differentiation such as squamous, glandular, micropapillary, plasmacytoid or sarcomatoid |
| Squamous cell carcinoma | Under 5% in high-income countries; historically much higher in schistosomiasis-endemic regions | Usually solid, ulcerating and muscle-invasive at diagnosis; keratinising; poorly responsive to chemotherapy |
| Adenocarcinoma | About 1–2% | Urachal (dome, midline) or non-urachal; exclude secondary colorectal adenocarcinoma |
| Small cell (neuroendocrine) carcinoma | Under 1% | Aggressive; managed like small cell lung cancer with chemotherapy first |
| Secondary tumours | Uncommon | Direct invasion from colon, rectum, prostate or cervix |`,
        },
        {
          title: "Grading and the two pathways",
          content: `The WHO system classifies non-invasive papillary urothelial tumours as papillary urothelial neoplasm of low malignant potential (PUNLMP), low-grade papillary carcinoma or high-grade papillary carcinoma. Grade matters because two broad molecular pathways exist:

- **Low-grade papillary pathway** (often FGFR3 mutations): tumours that recur frequently but rarely progress to muscle invasion. The burden for the patient is repeated cystoscopy and resections.
- **High-grade pathway** (often TP53 and RB1 alterations): flat carcinoma in situ and high-grade tumours that tend to invade and metastasise.

**Carcinoma in situ (CIS)** is a flat, high-grade, non-invasive lesion that appears as a velvety red patch or may be invisible at cystoscopy. It causes irritative symptoms, positive cytology, and progresses to muscle-invasive cancer in a high proportion of untreated patients. It must never be dismissed as a benign lesion because it is not raised.

**Schistosomal bladder disease** progresses from egg deposition (sandy patches and granulomas), through fibrosis and calcification (the calcified bladder seen on plain X-ray), squamous metaplasia and leukoplakia, to squamous cell carcinoma. Ureteric strictures and hydronephrosis frequently coexist.`,
        },
      ],
    },
    {
      title: "Bladder Cancer: Presentation, Diagnosis and Staging",
      content: `About three quarters of urothelial carcinomas in high-income countries are non-muscle-invasive at diagnosis; the remainder are muscle-invasive or metastatic. In our setting the balance is shifted towards advanced disease. Accurate staging, which depends above all on a good transurethral resection, is the foundation of all treatment decisions.`,
      subsections: [
        {
          title: "Clinical presentation",
          content: `- Painless visible haematuria in the large majority, often intermittent.
- Irritative storage symptoms (frequency, urgency, dysuria) without infection, characteristic of CIS and of invasive tumours.
- Recurrent urinary tract infections, sometimes the only clue.
- Clot retention: acute painful inability to void with a palpable bladder in a patient who has been passing blood.
- Advanced disease: suprapubic or pelvic pain, a palpable suprapubic mass, loin pain or uraemia from ureteric obstruction (bilateral obstruction causes renal failure and is common in our setting), leg oedema, fistula to vagina or rectum, bone pain and weight loss.`,
        },
        {
          title: "Diagnostic work-up",
          content: `1. Flexible cystoscopy (outpatient) confirms a tumour and records its number, size, site and appearance (papillary or solid, sessile or pedunculated) on a bladder diagram.
2. Urine cytology, particularly useful for high-grade tumours and CIS.
3. CT urography to assess the upper tracts, which are involved synchronously in a small percentage of patients and more often with tumours near the trigone.
4. Transurethral resection of bladder tumour (TURBT) under anaesthesia with a bimanual examination before and after resection. The bimanual examination assesses whether a mass is palpable and whether it is mobile or fixed to the pelvic side wall (suggesting T3b or T4).
5. For muscle-invasive tumours: CT of chest, abdomen and pelvis (or MRI of pelvis) to stage nodes and distant spread, renal function, and bone scan if symptoms or raised alkaline phosphatase. Multiparametric MRI with the VI-RADS scoring system can estimate muscle invasion before TURBT where available.
6. In the patient with hydronephrosis and renal failure: urgent decompression by percutaneous nephrostomy, because ureteric stents often fail against invasive tumour at the ureteric orifice.`,
        },
        {
          title: "TNM staging of bladder cancer",
          content: `| Stage | Definition |
|---|---|
| Ta | Non-invasive papillary carcinoma |
| Tis | Carcinoma in situ (flat tumour) |
| T1 | Invades subepithelial connective tissue (lamina propria) |
| T2a | Invades superficial (inner half) detrusor muscle |
| T2b | Invades deep (outer half) detrusor muscle |
| T3a | Invades perivesical tissue microscopically |
| T3b | Invades perivesical tissue macroscopically (extravesical mass) |
| T4a | Invades prostatic stroma, seminal vesicles, uterus or vagina |
| T4b | Invades pelvic wall or abdominal wall |
| N1 | Single node in the true pelvis (obturator, internal or external iliac, presacral) |
| N2 | Multiple nodes in the true pelvis |
| N3 | Common iliac node(s) |
| M1a | Non-regional lymph nodes |
| M1b | Other distant metastases |

The critical distinction for management is between **non-muscle-invasive bladder cancer (NMIBC: Ta, Tis, T1)** and **muscle-invasive bladder cancer (MIBC: T2 and above)**. A pathologist can only report muscle invasion if detrusor muscle is present in the specimen, so the surgeon must resect deeply enough to include it.`,
        },
      ],
    },
    {
      title: "Management of Non-Muscle-Invasive Bladder Cancer",
      content: `NMIBC is managed with endoscopic resection, risk-adapted intravesical therapy and long-term cystoscopic surveillance. The two problems to control are recurrence (common in all risk groups) and progression to muscle invasion (mainly in high-risk disease).`,
      subsections: [
        {
          title: "Principles of TURBT",
          content: `1. Examination under anaesthesia (bimanual) before resection.
2. Systematic inspection of the whole bladder with 30 and 70 degree lenses, recording the site, size and number of tumours. Where available, photodynamic (blue light) cystoscopy or narrow-band imaging improves the detection of CIS and small papillary tumours.
3. Complete resection of all visible tumour, taking the tumour base separately so that the pathologist can assess detrusor muscle.
4. Biopsy of suspicious flat red areas; random biopsies when cytology is positive and the bladder looks normal, and prostatic urethral biopsy in that setting or when tumour involves the bladder neck.
5. Bimanual examination after resection.
6. Haemostasis and a catheter; irrigation if bleeding.

Complications include bleeding and clot retention, infection, and bladder perforation. An extraperitoneal perforation is usually managed with prolonged catheter drainage; an intraperitoneal perforation (more likely at the dome) usually requires open or laparoscopic repair. The obturator jerk during resection of lateral wall tumours can be reduced by an obturator nerve block, general anaesthesia with muscle relaxation, or using bipolar resection with the bladder only partly filled.

**Repeat (second) TURBT** at 2–6 weeks is recommended after incomplete resection, when no detrusor muscle was present in the specimen (except for low-grade Ta and primary CIS), and for T1 tumours. Residual tumour is found in a substantial proportion of such patients, and up-staging to muscle invasion is not rare.`,
        },
        {
          title: "Single immediate postoperative instillation",
          content: `A single instillation of chemotherapy into the bladder within 24 hours (ideally within the first few hours) of TURBT reduces recurrence of low-risk and intermediate-risk tumours by destroying floating tumour cells and treating microscopic residual tumour. Mitomycin C (commonly 40 mg in 40 mL of water or saline, retained for about one hour) is the agent most often used; gemcitabine and epirubicin are alternatives. It is **contraindicated** when there is a suspected bladder perforation or extensive resection, or significant bleeding requiring irrigation, because extravasation can cause severe pelvic inflammation and fibrosis.`,
        },
        {
          title: "EAU risk groups",
          content: `The EAU guidelines group primary NMIBC into risk categories that guide adjuvant treatment. In simplified form:

| Risk group | Typical tumours | Recommended adjuvant treatment |
|---|---|---|
| Low | Primary, solitary, small (under 3 cm) low-grade Ta tumour without CIS in a younger patient | Single immediate chemotherapy instillation only |
| Intermediate | Low-grade Ta tumours not meeting low-risk criteria, without high-risk features | Immediate instillation, then either intravesical chemotherapy for up to a year or BCG induction with 1 year of maintenance |
| High | Most high-grade Ta or T1 tumours and CIS that do not meet very-high-risk criteria, and low-grade tumours with several adverse factors | Full-dose intravesical BCG induction and maintenance for 1–3 years; consider early cystectomy in some |
| Very high | For example T1 high-grade with CIS, multiple or large T1 high-grade tumours, variant histology, lymphovascular invasion, prostatic urethral CIS | Offer immediate radical cystectomy; BCG for those who decline or are unfit |

The EAU risk calculator uses age, number and size of tumours, stage, grade and CIS to place an individual patient; the exact criteria are revised periodically, so consult the current version.`,
        },
        {
          title: "Intravesical BCG",
          content: `Bacillus Calmette–Guérin (BCG), a live attenuated Mycobacterium bovis, is the most effective intravesical treatment for high-risk NMIBC and CIS. It induces a local immune response that destroys tumour cells.

- **Schedule**: an induction course of 6 weekly instillations started 2–4 weeks after TURBT, followed by maintenance (for example 3 weekly instillations at 3, 6 and 12 months, and then 6-monthly up to 3 years in high-risk disease). Maintenance is essential: induction alone gives inferior protection.
- **Absolute contraindications**: within the first 2 weeks after TURBT, visible haematuria, traumatic catheterisation, symptomatic urinary infection, and severe immunosuppression.
- **Common side effects**: cystitis symptoms, haematuria and low-grade fever for 24–48 hours, managed symptomatically.
- **Serious complications**: persistent high fever, granulomatous prostatitis or epididymo-orchitis, and BCG sepsis (BCGitis), which is a medical emergency treated with antituberculous drugs (isoniazid, rifampicin and ethambutol) and, for sepsis, corticosteroids; BCG is resistant to pyrazinamide.
- **BCG failure** (recurrence of high-grade disease or persistent CIS despite adequate BCG) indicates radical cystectomy in fit patients. Bladder-sparing options for BCG-unresponsive disease, such as pembrolizumab or intravesical gemcitabine with docetaxel, exist in well-resourced centres.

Global BCG shortages have repeatedly affected supply, and in such periods the drug is prioritised for high-risk patients.`,
        },
        {
          title: "Surveillance cystoscopy",
          content: `- All patients have a check cystoscopy at 3 months after TURBT; a recurrence at this first check is a strong predictor of further recurrence.
- Low-risk patients with a negative 3-month cystoscopy then have cystoscopy at 12 months and yearly for about 5 years.
- High-risk patients have cystoscopy and cytology every 3 months for 2 years, then 6-monthly to 5 years, then yearly for life, with periodic upper tract imaging.
- Smoking cessation reduces recurrence and is part of treatment, not an optional extra.`,
        },
      ],
    },
    {
      title: "Management of Muscle-Invasive and Metastatic Bladder Cancer",
      content: `Muscle-invasive bladder cancer is a lethal disease if untreated: most patients have micrometastases at diagnosis. Curative treatment combines systemic chemotherapy with either radical cystectomy or radical chemoradiotherapy. The choice depends on fitness, tumour factors, the presence of CIS or hydronephrosis, patient preference and available resources.`,
      subsections: [
        {
          title: "Neoadjuvant chemotherapy",
          content: `Cisplatin-based combination chemotherapy before cystectomy gives an absolute improvement in 5-year overall survival of about 5%, established by the Advanced Bladder Cancer Meta-analysis Collaboration. Regimens are gemcitabine with cisplatin, or dose-dense methotrexate, vinblastine, doxorubicin and cisplatin (ddMVAC), usually for 3–4 cycles.

Patients are **cisplatin-ineligible** if they have, for example, an eGFR below about 50–60 mL/min (thresholds differ between guidelines), poor performance status, significant hearing loss, neuropathy or heart failure. These patients should proceed directly to surgery; carboplatin is not a substitute in the neoadjuvant setting. Nivolumab is an option as adjuvant therapy after cystectomy for high-risk pathology (CheckMate 274), and perioperative immunotherapy combinations are being incorporated into guidelines.`,
        },
        {
          title: "Radical cystectomy",
          content: `1. In men, radical cystoprostatectomy: removal of bladder, prostate and seminal vesicles, with urethrectomy if the prostatic urethra is involved. Nerve-sparing may be attempted in selected men.
2. In women, anterior pelvic exenteration: bladder, urethra, uterus, adnexa and anterior vaginal wall, with organ-sparing modifications in selected patients.
3. Bilateral pelvic lymph node dissection, at least of the obturator, internal and external iliac nodes (standard template), which both stages and may be therapeutic.
4. Urinary diversion.

Cystectomy is major surgery with substantial morbidity. Enhanced recovery protocols, nutritional optimisation, thromboprophylaxis extended for about 4 weeks and careful stoma siting reduce complications. Partial cystectomy is reserved for a solitary tumour in a suitable site (such as urachal adenocarcinoma at the dome or a tumour in a diverticulum) without CIS.

Radical cystectomy is also the treatment of choice for squamous cell carcinoma, which responds poorly to chemotherapy and radiotherapy, and is often the best palliation for a patient with a bleeding, painful bladder tumour and a fistula.`,
        },
        {
          title: "Urinary diversion",
          content: `| Diversion | Description | Advantages | Disadvantages |
|---|---|---|---|
| Ileal conduit (Bricker) | Ureters anastomosed to an isolated 15–20 cm segment of ileum brought out as a stoma in the right iliac fossa | Simplest, quickest, fewest early complications; suitable for most | Lifelong external appliance; stomal stenosis, parastomal hernia; appliance cost |
| Orthotopic neobladder (for example Studer) | Detubularised ileal reservoir anastomosed to the urethra | Natural voiding, no stoma | Needs good renal and liver function, a tumour-free urethra and a motivated patient; nocturnal incontinence; may require self-catheterisation |
| Continent cutaneous pouch (for example Indiana or Mainz) | Reservoir with a catheterisable continent stoma | No external bag | Requires intermittent catheterisation; stomal stenosis or leakage |
| Ureterosigmoidostomy | Ureters implanted into sigmoid colon | No stoma | Pyelonephritis, hyperchloraemic acidosis, and a markedly increased risk of colonic adenocarcinoma at the anastomosis; now rarely used |
| Cutaneous ureterostomy | Ureters brought directly to the skin | Quick, no bowel used; for frail or palliative patients | Stomal stenosis, often needs stents |

**Metabolic consequences of bowel in the urinary tract**: ileum and colon absorb ammonium and chloride and secrete bicarbonate, producing hyperchloraemic metabolic acidosis (worse with longer segments and longer urine contact, as in neobladders). Removal of terminal ileum causes vitamin B12 deficiency (after some years) and bile salt malabsorption with diarrhoea. Other consequences are urinary infection, stones, mucus production and bone demineralisation. Patients with poor renal function are more prone to acidosis and are unsuitable for continent diversion.`,
        },
        {
          title: "Bladder preservation: trimodal therapy",
          content: `Trimodal therapy consists of maximal TURBT followed by radiotherapy with concurrent radiosensitising chemotherapy (for example 5-fluorouracil with mitomycin C, as in the BC2001 trial, cisplatin, or gemcitabine). It is an alternative to cystectomy for well-selected patients and is the main curative option for patients unfit for or unwilling to undergo cystectomy.

- **Best candidates**: solitary T2 tumour, completely resected, no hydronephrosis, no extensive CIS, good bladder function.
- **Requirements**: lifelong cystoscopic surveillance and willingness to undergo salvage cystectomy if invasive tumour recurs.
- **Radiotherapy alone** without chemotherapy gives inferior local control and is used mainly for palliation.

Where radiotherapy capacity is scarce, waiting lists may make timely trimodal therapy impossible; delay beyond about 3 months from diagnosis to definitive treatment is associated with worse outcomes for either approach.`,
        },
        {
          title: "Metastatic and unresectable disease",
          content: `- First-line systemic therapy for fit patients has changed rapidly. Enfortumab vedotin (an antibody–drug conjugate targeting nectin-4) combined with pembrolizumab now gives better survival than platinum-based chemotherapy and is the preferred first line in well-resourced settings. Where it is unavailable, gemcitabine with cisplatin (or carboplatin for cisplatin-ineligible patients), followed by avelumab maintenance in responders, remains standard.
- Palliative radiotherapy is effective for haematuria and pain.
- Bilateral nephrostomies relieve obstructive renal failure but should be offered thoughtfully: in a patient with untreatable metastatic disease, relieving uraemia may prolong suffering, and the decision belongs to an informed patient and family.
- Palliative care, analgesia, management of fistulae and attention to nutrition and family support are central to good care.`,
        },
      ],
    },
    {
      title: "Upper Tract Urothelial Carcinoma and Urethral Cancer",
      content: `Urothelial carcinoma of the renal pelvis and ureter shares the risk factors and histology of bladder cancer but behaves differently because of the thin upper tract wall and the difficulty of endoscopic access. Primary urethral carcinoma is rare but must be recognised.`,
      subsections: [
        {
          title: "Upper tract urothelial carcinoma (UTUC)",
          content: `- **Risk factors**: smoking, aromatic amines, aristolochic acid (Balkan endemic nephropathy and some herbal medicines), analgesic abuse (phenacetin), and Lynch syndrome, which should be suspected in younger patients or those with a personal or family history of colorectal or endometrial cancer.
- **Presentation**: visible haematuria, loin pain from obstruction or clot colic, or a filling defect found on imaging.
- **Diagnosis**: CT urography showing a filling defect, wall thickening or hydronephrosis; cystoscopy to exclude concomitant bladder tumour (present in a significant minority); ureteroscopy with biopsy and selective urine cytology where available.
- **Risk stratification**: low-risk tumours are unifocal, small (under 2 cm), low grade on biopsy and cytology, and non-invasive on imaging. All others are high risk.
- **Radical surgery**: radical nephroureterectomy (open or laparoscopic) with excision of a cuff of bladder around the ureteric orifice is the standard for high-risk tumours. Leaving the distal ureter behind invites recurrence in the stump.
- **Kidney-sparing treatment** (ureteroscopic or percutaneous laser ablation, or segmental ureterectomy for distal ureteric tumours) is preferred for low-risk tumours and is imperative in a solitary kidney or bilateral disease.
- **Bladder instillation**: a single postoperative intravesical chemotherapy instillation after nephroureterectomy reduces subsequent bladder recurrence.
- **Adjuvant therapy**: platinum-based chemotherapy after nephroureterectomy for locally advanced (pT2–T4 or node-positive) tumours improved disease-free survival in the POUT trial.
- **Follow-up**: bladder recurrence occurs in roughly a quarter to nearly half of patients after UTUC, so surveillance cystoscopy is mandatory, along with imaging of the contralateral upper tract.`,
        },
        {
          title: "Primary urethral carcinoma",
          content: `- In men, the commonest risk factors are urethral stricture, chronic inflammation and HPV; squamous cell carcinoma predominates in the bulbomembranous and penile urethra, and urothelial carcinoma in the prostatic urethra.
- Presentation is with obstructive voiding symptoms, a palpable perineal or penile mass, bloody urethral discharge, periurethral abscess or urethrocutaneous fistula. In our setting the most important lesson is that a "stricture" that recurs rapidly, bleeds or forms a mass or fistula should be biopsied.
- In women, presentation is with bleeding, a urethral mass or voiding symptoms; a urethral caruncle that does not behave typically should be biopsied.
- Distal tumours spread to inguinal nodes and proximal ones to pelvic nodes.
- Treatment ranges from local excision or partial penectomy for distal tumours to radical surgery with chemoradiotherapy for proximal and advanced tumours. Secondary urethral recurrence after cystectomy for bladder cancer is a separate problem detected by follow-up.`,
        },
      ],
    },
    {
      title: "Complications, Emergencies and Prognosis",
      content: `Many patients with urinary tract tumours come to the surgeon as emergencies. The house officer on call must be able to stabilise the bleeding or obstructed patient safely while the definitive plan is made.`,
      subsections: [
        {
          title: "Clot retention and intractable haematuria",
          content: `1. Resuscitate: intravenous access, group and crossmatch, full blood count, renal function and coagulation; correct anticoagulation where safe; transfuse according to haemoglobin and haemodynamics.
2. Insert a large three-way irrigating catheter (for example 22–24 Fr), wash out clots with a bladder syringe, then start continuous saline irrigation, titrating to keep the effluent light pink and watching for catheter blockage and overdistension.
3. If bleeding persists, arrange cystoscopy, clot evacuation and diathermy or resection of the bleeding tumour.
4. Second-line measures for diffuse bleeding (for example from an unresectable tumour or radiation cystitis) include intravesical alum (1% solution) irrigation, oral or intravenous tranexamic acid with caution about clot retention, palliative radiotherapy (often a short hypofractionated course), and selective embolisation of the internal iliac artery branches.
5. Intravesical formalin is a last resort for catastrophic bleeding, given under anaesthesia after a cystogram has excluded vesicoureteric reflux, because formalin reaching the kidneys causes severe damage. Hyperbaric oxygen is effective for radiation cystitis where available.
6. Palliative cystectomy or urinary diversion may be needed when all else fails.`,
        },
        {
          title: "Obstructive uraemia and other emergencies",
          content: `- **Bilateral ureteric obstruction** from invasive bladder cancer presents with oliguria, uraemia and hyperkalaemia. Treat hyperkalaemia urgently, then decompress with percutaneous nephrostomy (ultrasound-guided, available in many Nigerian centres). After relief, watch for post-obstructive diuresis with fluid and electrolyte losses.
- **Hypercalcaemia** in RCC or squamous cell carcinoma: rehydrate with intravenous saline, then give a bisphosphonate such as zoledronic acid (dose adjusted for renal function).
- **Spinal cord compression** from vertebral metastases: high-dose dexamethasone, urgent MRI, and radiotherapy or surgical decompression.
- **Spontaneous retroperitoneal haemorrhage** from angiomyolipoma or RCC: resuscitation, CT, and embolisation or surgery.
- **Postoperative complications** of major uro-oncological surgery include haemorrhage, ileus, anastomotic leaks (urinary or bowel), wound dehiscence, venous thromboembolism and sepsis; early recognition with regular observations and early warning scores saves lives.`,
        },
        {
          title: "Prognosis",
          content: `| Tumour and stage | General outlook |
|---|---|
| RCC, small organ-confined | Excellent; most patients are cured by surgery |
| RCC, locally advanced or with venous thrombus | Intermediate; significant risk of recurrence, adjuvant therapy considered |
| RCC, metastatic | Historically poor; median survival now measured in years with immunotherapy combinations where available |
| NMIBC, low risk | High recurrence but very low progression; near-normal survival |
| NMIBC, high risk | Substantial risk of progression; timely BCG or cystectomy is critical |
| MIBC, organ-confined after cystectomy | Roughly half or more alive at 5 years; worse with node involvement |
| Metastatic urothelial carcinoma | Poor, though improving with modern systemic therapy |
| Wilms tumour | 85–90% survival in high-income settings; much lower in sub-Saharan Africa |

These figures are general guides drawn from high-income series; individual prognosis depends on grade, nodal status, margins, histological subtype, performance status and access to treatment.`,
        },
      ],
    },
    {
      title: "Special Groups and Resource-Limited Practice",
      content: `The principles of uro-oncology are universal, but their application must take account of the patient in front of us and the resources around us.`,
      subsections: [
        {
          title: "Elderly patients and pregnancy",
          content: `- **Elderly patients**: bladder and kidney cancers are diseases of older people. Chronological age alone should not exclude curative treatment; formal assessment of frailty, comorbidity, nutrition, cognition and social support should guide the choice between cystectomy, trimodal therapy, ablation, surveillance or palliation. Active surveillance is particularly appropriate for small renal masses in frail elderly patients.
- **Pregnancy**: urinary tract tumours are rare in pregnancy. Haematuria in pregnancy still requires evaluation (ultrasound and, when needed, cystoscopy). Angiomyolipomas may enlarge and bleed in pregnancy. MRI without gadolinium is preferred to CT. Management involves the obstetric team, with timing of surgery individualised to gestation and tumour behaviour.
- **Children**: covered under Wilms tumour; any child with a renal mass should be referred promptly to a paediatric surgeon and oncologist, with gentle examination and no biopsy before discussion.`,
        },
        {
          title: "Practice in resource-limited settings",
          content: `- **Late presentation** is the greatest challenge. Health education about haematuria, especially that schistosomal haematuria in adults is not normal and that blood in urine in older people needs a doctor, and education of primary care staff to refer rather than repeatedly prescribe antibiotics, are the highest-yield interventions.
- **Schistosomiasis control** through mass praziquantel treatment of school-age children, safe water and sanitation is primary prevention of squamous cell bladder cancer.
- **Tobacco control** is primary prevention of most urothelial and many kidney cancers.
- **Diagnostics**: where CT urography is unavailable, ultrasound, intravenous urography and cystoscopy still allow a diagnosis in most patients. Every theatre that performs TURBT should ensure the specimen reaches a pathologist and that the result is acted on.
- **Treatment choices**: when BCG, immunotherapy or radiotherapy are unavailable or delayed, the multidisciplinary team must choose the best achievable option, for example early cystectomy for high-risk NMIBC if BCG is unavailable, TKIs instead of immunotherapy for metastatic RCC, and an ileal conduit rather than a neobladder when follow-up is uncertain. Stoma appliance cost and supply must be discussed before surgery.
- **Follow-up**: NMIBC requires years of cystoscopy, and loss to follow-up is common. Simple measures such as written follow-up schedules, phone reminders, and coordination with the patient's nearest hospital improve adherence.
- **Multidisciplinary teams**: urologists, paediatric surgeons, oncologists, radiologists, pathologists, stoma nurses, palliative care and social workers should plan care together, even where the team must meet virtually.`,
        },
      ],
    },
  ],
  keyPoints: [
    "Visible haematuria in an adult is cancer until proven otherwise and needs cystoscopy plus upper tract imaging (ideally CT urography), even if intermittent or attributed to infection or anticoagulants.",
    "Urothelial carcinoma is a field disease of the whole urothelium: a tumour at one site obliges examination of the rest of the tract.",
    "The classical triad of RCC is present in fewer than 10% of patients; most RCCs in high-income countries are found incidentally, but in our setting large tumours are common.",
    "Clear cell RCC (about 70–75%) is driven by loss of VHL with HIF accumulation, which explains its vascularity, polycythaemia and response to VEGF-targeted drugs.",
    "Partial nephrectomy is preferred for T1 tumours where feasible; radical nephrectomy removes the kidney within intact Gerota fascia with early control of the renal artery.",
    "Bosniak III cysts carry about a 50% and Bosniak IV about a 90% risk of malignancy; Bosniak IIF needs imaging surveillance.",
    "Fat on unenhanced CT is almost diagnostic of angiomyolipoma; bleeding risk rises with size and aneurysm, and embolisation is first-line for haemorrhage.",
    "Wilms tumour presents as an asymptomatic abdominal mass in a child of 3–4 years; SIOP gives preoperative vincristine and actinomycin D, COG operates first, and tumour spill upstages the disease.",
    "Smoking causes about half of bladder cancers; Schistosoma haematobium is a Group 1 carcinogen associated with squamous cell carcinoma in endemic regions.",
    "The key distinction in bladder cancer is NMIBC (Ta, Tis, T1) versus MIBC (T2 and above), which depends on detrusor muscle being present in the TURBT specimen.",
    "A single immediate postoperative chemotherapy instillation reduces recurrence of low- and intermediate-risk NMIBC but is contraindicated after perforation.",
    "BCG induction plus maintenance is the standard for high-risk NMIBC and CIS; BCG sepsis is treated with antituberculous drugs and steroids.",
    "For MIBC, cisplatin-based neoadjuvant chemotherapy before radical cystectomy gives about a 5% absolute survival benefit; trimodal therapy is an alternative in selected patients.",
    "Upper tract urothelial carcinoma is treated by nephroureterectomy with bladder cuff for high-risk tumours, and bladder recurrence is common so cystoscopic follow-up is mandatory.",
  ],
  examTips: [
    "In a haematuria long case, always state your risk-factor history (smoking pack-years, occupation, schistosomiasis exposure, drugs) and finish with cystoscopy plus upper tract imaging; examiners penalise candidates who stop at ultrasound.",
    "Know the TNM T stages of RCC and bladder cancer cold, especially the size cut-offs (4, 7 and 10 cm) for RCC and the Ta/T1/T2 boundaries for bladder; examiners ask why detrusor muscle must be in the TURBT specimen.",
    "When asked about a left varicocele in an older man, mention that one that fails to empty on lying down suggests renal vein obstruction by tumour, and that a right varicocele is always suspicious.",
    "Be able to tabulate Wilms tumour versus neuroblastoma (age, origin, midline, calcification, vessels, catecholamines) and the WT1 syndromes; this comparison is a favourite viva question.",
    "For bladder cancer in a Nigerian candidate's viva, discuss Schistosoma haematobium and squamous cell carcinoma, its late presentation and its treatment by radical cystectomy, and link it to prevention through praziquantel and water sanitation.",
    "List the metabolic complications of an ileal conduit (hyperchloraemic metabolic acidosis, B12 deficiency, stones, infection) and the contraindications to an orthotopic neobladder.",
    "Know the paraneoplastic syndromes of RCC, especially Stauffer syndrome, polycythaemia and hypercalcaemia, and explain each mechanism briefly.",
  ],
  clinicalPearls: [
    "Haematuria from a bladder tumour is characteristically intermittent; a clear urine sample on the day of the clinic visit does not end the investigation.",
    "A positive urine cytology with a normal-looking bladder means CIS, an upper tract tumour or prostatic urethral involvement until proven otherwise: biopsy the bladder, image the upper tracts and biopsy the prostatic urethra.",
    "In a young adult of African descent with haematuria and a renal mass, check sickle status: renal medullary carcinoma is aggressive and easily mistaken for something benign.",
    "Palpate a child's abdominal mass gently and only once; repeated examination by the whole ward round can rupture a Wilms tumour and upstage it.",
    "After a difficult resection of a lateral wall tumour, suspect extraperitoneal perforation if irrigation returns less fluid than instilled and the lower abdomen distends; stop and assess before giving an immediate chemotherapy instillation.",
    "A man with a recurrent urethral stricture that bleeds, forms a mass or develops a fistula should have a biopsy: urethral carcinoma is easily missed for months.",
    "Patients with bilateral hydronephrosis from bladder cancer often fail retrograde stenting because tumour obscures the orifices; percutaneous nephrostomy is usually the reliable route.",
    "A new solitary lung, pancreatic or thyroid lesion years after a nephrectomy should make you think of late metastatic RCC, which may still be resectable for long survival.",
  ],
  commonMistakes: [
    "Treating visible haematuria with repeated courses of antibiotics or praziquantel without ever performing cystoscopy and upper tract imaging in an adult.",
    "Assuming that haematuria in a patient on anticoagulants is simply caused by the drug, and failing to investigate for an underlying tumour.",
    "Performing a TURBT that leaves no detrusor muscle in the specimen, so that muscle invasion cannot be excluded and the patient is under-staged.",
    "Giving an immediate postoperative chemotherapy instillation after a suspected bladder perforation, or starting BCG within two weeks of resection or after a traumatic catheterisation.",
    "Performing a percutaneous biopsy or an open biopsy of a suspected Wilms tumour without discussion with the paediatric oncology team, causing tumour spill and upstaging.",
    "Leaving the distal ureter and bladder cuff behind at nephrectomy for an upper tract urothelial carcinoma, leading to recurrence in the ureteric stump.",
    "Dismissing a flat red velvety patch in the bladder as cystitis instead of biopsying it for carcinoma in situ.",
    "Offering an orthotopic neobladder to a patient with impaired renal function, urethral tumour involvement or no capacity to self-catheterise.",
  ],
  references: [
    "Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.",
    "Brierley JD, Gospodarowicz MK, Wittekind C, editors. TNM Classification of Malignant Tumours (UICC). 8th ed. Oxford: Wiley-Blackwell; 2017.",
    "Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.",
    "European Association of Urology. EAU Guidelines on Renal Cell Carcinoma; EAU Guidelines on Non-muscle-invasive Bladder Cancer; EAU Guidelines on Muscle-invasive and Metastatic Bladder Cancer; EAU Guidelines on Upper Urinary Tract Urothelial Carcinoma. Arnhem: EAU Guidelines Office; updated annually (uroweb.org).",
    "Witjes JA, Bruins HM, Cathomas R, et al. European Association of Urology guidelines on muscle-invasive and metastatic bladder cancer: summary of the 2020 guidelines. Eur Urol. 2021;79(1):82–104.",
    "Advanced Bladder Cancer (ABC) Meta-analysis Collaboration. Neoadjuvant chemotherapy in invasive bladder cancer: update of a systematic review and meta-analysis of individual patient data. Eur Urol. 2005;48(2):202–206.",
    "James ND, Hussain SA, Hall E, et al. Radiotherapy with or without chemotherapy in muscle-invasive bladder cancer (BC2001). N Engl J Med. 2012;366(16):1477–1488.",
    "Méjean A, Ravaud A, Thezenas S, et al. Sunitinib alone or after nephrectomy in metastatic renal-cell carcinoma (CARMENA). N Engl J Med. 2018;379(5):417–427.",
    "Motzer RJ, Tannir NM, McDermott DF, et al. Nivolumab plus ipilimumab versus sunitinib in advanced renal-cell carcinoma (CheckMate 214). N Engl J Med. 2018;378(14):1277–1290.",
    "Choueiri TK, Tomczak P, Park SH, et al. Adjuvant pembrolizumab after nephrectomy in renal-cell carcinoma (KEYNOTE-564). N Engl J Med. 2021;385(8):683–694.",
    "Birtle A, Johnson M, Chester J, et al. Adjuvant chemotherapy in upper tract urothelial carcinoma (the POUT trial): a phase 3, open-label, randomised controlled trial. Lancet. 2020;395(10232):1268–1277.",
    "Silverman SG, Pedrosa I, Ellis JH, et al. Bosniak classification of cystic renal masses, version 2019: an update proposal and needs assessment. Radiology. 2019;292(2):475–488.",
    "IARC Working Group on the Evaluation of Carcinogenic Risks to Humans. Biological agents (Schistosoma haematobium). IARC Monographs on the Evaluation of Carcinogenic Risks to Humans, Volume 100B. Lyon: IARC; 2012.",
    "Spreafico F, Fernandez CV, Brok J, et al. Wilms tumour. Nat Rev Dis Primers. 2021;7:75.",
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 62-year-old retired commercial driver who has smoked 30 pack-years presents with two episodes of painless visible haematuria over 6 weeks. A general practitioner treated him for a urinary infection and the urine is now clear on dipstick. Which is the most appropriate next step?",
      options: [
        "Reassure him, as the haematuria has resolved after antibiotics",
        "Flexible cystoscopy and CT urography",
        "Repeat urine dipstick in 3 months",
        "Renal ultrasound alone and discharge if normal",
        "Prostate-specific antigen and digital rectal examination only",
      ],
      correctAnswer: 1,
      explanation: "Visible haematuria in an adult smoker is cancer until proven otherwise, and tumour bleeding is characteristically intermittent, so a clear urine after antibiotics does not exclude malignancy. The standard work-up is cystoscopy to inspect the bladder plus CT urography for the kidneys and upper tracts. Ultrasound alone misses small upper tract urothelial tumours and cannot assess the bladder mucosa for flat lesions. Repeat dipstick or reassurance delays diagnosis, and PSA addresses the prostate, not the urothelium.",
    },
    {
      id: "q2",
      question: "A 55-year-old man has a 5.5 cm enhancing solid mass confined to the right kidney on triphasic CT, with no venous involvement, no nodes and a clear CT chest. His contralateral kidney and eGFR are normal. Using TNM 8th edition, what is the T stage?",
      options: [
        "T1a",
        "T2a",
        "T3a",
        "T1b",
        "T2b",
      ],
      correctAnswer: 3,
      explanation: "A tumour more than 4 cm but not more than 7 cm confined to the kidney is T1b. T1a is 4 cm or less; T2a is more than 7 cm up to 10 cm and T2b more than 10 cm, both still confined to the kidney. T3a requires extension into the renal vein or its segmental branches, the pelvicalyceal system, or perirenal or renal sinus fat. Knowing these size cut-offs matters because T1 tumours are considered for partial nephrectomy where technically feasible.",
    },
    {
      id: "q3",
      question: "A 48-year-old woman has a 3 cm right renal mass found incidentally on ultrasound. Unenhanced CT shows areas of minus 40 Hounsfield units within the lesion. She is asymptomatic. What is the most likely diagnosis?",
      options: [
        "Angiomyolipoma",
        "Oncocytoma",
        "Clear cell renal cell carcinoma",
        "Bosniak II renal cyst",
        "Renal lymphoma",
      ],
      correctAnswer: 0,
      explanation: "Macroscopic fat, shown by negative attenuation below about minus 10 HU on unenhanced CT, is almost diagnostic of angiomyolipoma, which is commonest in middle-aged women. Oncocytoma is solid, may show a central scar and contains no fat. Clear cell RCC very rarely contains macroscopic fat and typically enhances avidly. A Bosniak II cyst has water density, not fat density. Lymphoma is usually homogeneous soft tissue without fat. A small asymptomatic angiomyolipoma like this can be observed.",
    },
    {
      id: "q4",
      question: "A 58-year-old man with a known large left renal mass reports a new left scrotal swelling that feels like a bag of worms and does not empty when he lies down. What is the most likely explanation?",
      options: [
        "Primary idiopathic varicocele",
        "Epididymal cyst from a paraneoplastic process",
        "Testicular metastasis from RCC",
        "Inguinal hernia caused by raised intra-abdominal pressure",
        "Tumour thrombus obstructing the left renal vein",
      ],
      correctAnswer: 4,
      explanation: "The left gonadal vein drains into the left renal vein, so tumour thrombus in the renal vein obstructs gonadal drainage and produces a varicocele that fails to decompress when supine. A primary varicocele usually empties on lying down and starts in younger men. A testicular metastasis would produce a firm testicular mass, not a bag of worms. A hernia has a cough impulse and is reducible, and epididymal cysts are not paraneoplastic. CT should assess the renal vein and IVC.",
    },
    {
      id: "q5",
      question: "A 64-year-old man with a right renal mass has raised alkaline phosphatase, prolonged prothrombin time and mild hepatomegaly. CT shows no liver metastases. After radical nephrectomy his liver tests return to normal. Which paraneoplastic phenomenon explains this?",
      options: [
        "Budd–Chiari syndrome",
        "Ectopic ACTH secretion",
        "Stauffer syndrome",
        "Hypercalcaemia from PTH-related peptide",
        "Secondary amyloidosis",
      ],
      correctAnswer: 2,
      explanation: "Stauffer syndrome is reversible, non-metastatic hepatic dysfunction associated with RCC, probably cytokine-mediated (for example interleukin-6), and it typically resolves after nephrectomy; persistence or recurrence suggests residual or recurrent disease. Budd–Chiari syndrome results from hepatic venous outflow obstruction by tumour thrombus and would not resolve so simply. Ectopic ACTH causes Cushing features, PTHrP causes hypercalcaemia, and amyloidosis produces proteinuria and organ infiltration that does not reverse quickly after surgery.",
    },
    {
      id: "q6",
      question: "A 3-year-old girl is brought with a smooth, firm, non-tender left flank mass noticed while bathing. She looks well. Ultrasound shows a solid mass arising from the left kidney with a patent renal vein. Urinary VMA and HVA are normal. Under the SIOP approach, what is the next step after staging CT?",
      options: [
        "Preoperative chemotherapy with vincristine and actinomycin D, then nephrectomy",
        "Immediate percutaneous core biopsy before any treatment",
        "Upfront radical nephrectomy followed by whole abdominal radiotherapy",
        "Partial nephrectomy as primary treatment",
        "Observation with repeat ultrasound in 3 months",
      ],
      correctAnswer: 0,
      explanation: "The picture is typical of Wilms tumour. The SIOP strategy diagnoses on imaging and gives about 4 weeks of vincristine and actinomycin D before nephrectomy to shrink the tumour and reduce the risk of rupture. Routine biopsy is not part of SIOP practice for typical cases. Upfront nephrectomy is the COG approach, and routine whole abdominal radiotherapy is reserved for specific high-risk situations such as spill. Partial nephrectomy is mainly for bilateral disease, and observation is unsafe.",
    },
    {
      id: "q7",
      question: "An 18-month-old boy has an abdominal mass crossing the midline, periorbital bruising and irritability. CT shows a suprarenal mass with stippled calcification encasing the aorta. Which investigation is most useful in confirming the likely diagnosis?",
      options: [
        "Serum alpha-fetoprotein",
        "Urine microscopy for red cells",
        "Serum lactate dehydrogenase",
        "Urinary catecholamine metabolites (VMA and HVA)",
        "Serum beta-hCG",
      ],
      correctAnswer: 3,
      explanation: "Age under 2 years, a suprarenal mass crossing the midline with fine calcification and vessel encasement, and periorbital bruising from orbital metastases point to neuroblastoma, which raises urinary VMA and HVA in most cases. Wilms tumour arises within the kidney, rarely calcifies and displaces rather than encases vessels. Alpha-fetoprotein is the marker of hepatoblastoma and germ cell tumours, beta-hCG of germ cell tumours, and LDH is non-specific. Haematuria favours Wilms tumour but confirms nothing.",
    },
    {
      id: "q8",
      question: "A 38-year-old farmer from a schistosomiasis-endemic area presents with haematuria, suprapubic pain and weight loss. Plain X-ray shows a calcified bladder outline, and cystoscopy reveals a large solid ulcerating tumour on the posterior wall. What is the most likely histological type?",
      options: [
        "Low-grade papillary urothelial carcinoma",
        "Squamous cell carcinoma",
        "Urachal adenocarcinoma",
        "Small cell neuroendocrine carcinoma",
        "Leiomyosarcoma",
      ],
      correctAnswer: 1,
      explanation: "Chronic Schistosoma haematobium infection causes bladder wall calcification, fibrosis and squamous metaplasia, and is associated with squamous cell carcinoma, often in younger patients, presenting as a solid ulcerating muscle-invasive tumour. Low-grade papillary urothelial carcinoma forms frond-like non-invasive tumours. Urachal adenocarcinoma arises at the dome in the midline. Small cell carcinoma and leiomyosarcoma are rare and are not specifically linked to schistosomiasis. Radical cystectomy is the main curative option for squamous cell carcinoma.",
    },
    {
      id: "q9",
      question: "A 66-year-old man undergoes TURBT of a 4 cm solid tumour. The pathology report reads: high-grade urothelial carcinoma invading lamina propria; no detrusor muscle in the specimen. What is the most appropriate next step?",
      options: [
        "Start intravesical BCG within 1 week",
        "Proceed directly to radical cystectomy",
        "Single instillation of mitomycin C and cystoscopy at 12 months",
        "Radiotherapy to the bladder",
        "Repeat TURBT within 2–6 weeks",
      ],
      correctAnswer: 4,
      explanation: "This is at least a high-grade T1 tumour, and without detrusor muscle in the specimen muscle invasion cannot be excluded. Repeat TURBT at 2–6 weeks is recommended for T1 tumours and when detrusor is absent; it frequently finds residual tumour and sometimes up-stages to T2, which changes treatment fundamentally. BCG should not start within 2 weeks of resection and should follow accurate staging. Immediate cystectomy may be appropriate for very high-risk disease, but staging must be completed first. Low-risk follow-up is inappropriate.",
    },
    {
      id: "q10",
      question: "During TURBT of a lateral wall tumour, the patient's thigh suddenly adducts violently. Afterwards the irrigation return is poor and the lower abdomen becomes distended. The anaesthetist reports stable vital signs. Which is the most appropriate action regarding the planned single immediate mitomycin C instillation?",
      options: [
        "Give it as planned, since it reduces recurrence",
        "Give a double dose to compensate for incomplete resection",
        "Withhold it because of suspected bladder perforation",
        "Replace it with immediate intravesical BCG",
        "Give it but retain it for only 10 minutes",
      ],
      correctAnswer: 2,
      explanation: "The obturator reflex has probably caused a bladder perforation, suggested by poor irrigation return and abdominal distension. Intravesical chemotherapy is contraindicated after perforation or extensive resection because extravasated mitomycin can cause severe pelvic inflammation, fibrosis and pain. BCG is even more dangerous in this setting because it can cause systemic infection, and it is never given immediately after resection. Altering the dose or duration does not remove the risk. The perforation itself must now be assessed and managed.",
    },
    {
      id: "q11",
      question: "A 70-year-old woman with high-grade T1 bladder cancer and concomitant CIS is receiving intravesical BCG. Two days after her fourth instillation she has a temperature of 39.5 °C, rigors, hypotension and confusion. Blood cultures are taken. Which treatment is most appropriate in addition to resuscitation?",
      options: [
        "Broad-spectrum antibiotics only, and continue BCG next week",
        "Paracetamol and observation, as fever is expected after BCG",
        "Isoniazid, rifampicin and ethambutol with corticosteroids",
        "Pyrazinamide-containing four-drug antituberculous therapy without steroids",
        "Immediate radical cystectomy",
      ],
      correctAnswer: 2,
      explanation: "High fever with rigors, hypotension and confusion after BCG suggests BCG sepsis, a medical emergency. Treatment is antituberculous therapy with isoniazid, rifampicin and ethambutol, plus corticosteroids for the septic response, alongside resuscitation and often empirical broad-spectrum antibiotics until other infection is excluded. BCG (Mycobacterium bovis) is intrinsically resistant to pyrazinamide. Mild fever under 38.5 °C for under 48 hours is common, but this is not mild. BCG must be stopped permanently, not continued, and cystectomy is not an emergency treatment.",
    },
    {
      id: "q12",
      question: "A 60-year-old man has a T2 urothelial carcinoma of the bladder with no hydronephrosis, no nodal or distant disease on CT, eGFR 85 mL/min, good performance status and normal hearing. He is fit for major surgery. What is the most appropriate treatment plan?",
      options: [
        "Cisplatin-based neoadjuvant chemotherapy followed by radical cystectomy and pelvic lymph node dissection",
        "Repeat TURBT and intravesical BCG with maintenance",
        "Radical cystectomy followed by adjuvant carboplatin for all patients",
        "Partial cystectomy and observation",
        "Radiotherapy alone without chemotherapy",
      ],
      correctAnswer: 0,
      explanation: "For fit, cisplatin-eligible patients with MIBC, neoadjuvant cisplatin-based chemotherapy (gemcitabine with cisplatin or ddMVAC) followed by radical cystectomy and bilateral pelvic lymph node dissection is standard and gives about a 5% absolute overall survival benefit. BCG treats non-muscle-invasive disease only. Carboplatin is not an equivalent substitute for cisplatin in the perioperative setting. Partial cystectomy suits only highly selected solitary tumours, and radiotherapy alone gives inferior local control compared with chemoradiation.",
    },
    {
      id: "q13",
      question: "Three years after radical cystectomy with ileal conduit diversion, a 68-year-old man presents with fatigue and lethargy. Bloods show sodium 138, chloride 114 and bicarbonate 16 mmol/L, with a normal anion gap. What is the most likely cause?",
      options: [
        "Recurrent tumour causing ureteric obstruction",
        "Adrenal insufficiency",
        "Diabetic ketoacidosis",
        "Vitamin B12 deficiency",
        "Chloride and ammonium absorption by the ileal segment",
      ],
      correctAnswer: 4,
      explanation: "Bowel segments in contact with urine absorb chloride and ammonium and secrete bicarbonate, giving hyperchloraemic normal anion gap metabolic acidosis, as here. It is more marked with longer segments, longer urine contact (as in neobladders) and impaired renal function, and is treated with oral bicarbonate. B12 deficiency is a real long-term consequence of terminal ileum removal but causes anaemia and neuropathy, not this acid–base picture. Ketoacidosis has a raised anion gap. Obstruction causes rising creatinine, and adrenal insufficiency causes hyponatraemia.",
    },
    {
      id: "q14",
      question: "A 59-year-old man with MIBC is planned for radical cystectomy. Which feature most strongly contraindicates an orthotopic neobladder rather than an ileal conduit?",
      options: [
        "Body mass index of 27 kg/m²",
        "Tumour involvement of the prostatic urethra",
        "Previous appendicectomy",
        "Age of 59 years",
        "Desire to avoid an external stoma",
      ],
      correctAnswer: 1,
      explanation: "An orthotopic neobladder is anastomosed to the urethra, so tumour involving the prostatic urethra would leave cancer behind and is a strong contraindication; urethrectomy and a different diversion are needed. Other contraindications include significantly impaired renal or hepatic function and inability or unwillingness to self-catheterise. Mild overweight and previous appendicectomy are not contraindications. Age 59 is well within the range for neobladder, and wishing to avoid a stoma is a reason in favour of a neobladder, not against it.",
    },
    {
      id: "q15",
      question: "A 72-year-old man with a solitary, completely resected T2 bladder tumour, no hydronephrosis and no CIS declines cystectomy. He has good bladder function and wishes to keep his bladder. Which treatment gives him the best chance of cure with bladder preservation?",
      options: [
        "Intravesical BCG induction and maintenance",
        "Systemic chemotherapy alone",
        "Repeat TURBTs every 3 months without other treatment",
        "Radiotherapy with concurrent radiosensitising chemotherapy after maximal TURBT",
        "Single immediate instillation of mitomycin C",
      ],
      correctAnswer: 3,
      explanation: "Trimodal therapy, maximal TURBT followed by radiotherapy with concurrent chemotherapy (for example 5-fluorouracil with mitomycin C as in BC2001), is the curative bladder-preserving option. He is an ideal candidate: solitary T2, completely resected, no hydronephrosis or CIS, good bladder function. He needs lifelong cystoscopic surveillance and salvage cystectomy for invasive recurrence. BCG and single instillations treat non-muscle-invasive disease. Chemotherapy alone and repeated TURBT alone do not reliably control muscle-invasive cancer.",
    },
    {
      id: "q16",
      question: "A 63-year-old woman has visible haematuria. CT urography shows a 3 cm filling defect in the left renal pelvis with wall thickening; ureteroscopic biopsy confirms high-grade urothelial carcinoma. Cystoscopy is normal and the right kidney is normal. What is the most appropriate operation?",
      options: [
        "Simple nephrectomy, leaving the ureter in situ",
        "Ureteroscopic laser ablation and surveillance",
        "Partial nephrectomy",
        "Radical nephroureterectomy with excision of a bladder cuff",
        "Radical nephrectomy within Gerota fascia, dividing the ureter at the pelvic brim",
      ],
      correctAnswer: 3,
      explanation: "A high-grade, 3 cm upper tract urothelial carcinoma with a normal contralateral kidney is high risk and should be treated by radical nephroureterectomy with excision of a bladder cuff around the ureteric orifice. Because urothelial cancer is a field disease, leaving the distal ureter (as after simple nephrectomy or radical nephrectomy dividing the ureter) risks recurrence in the stump. Endoscopic ablation is reserved for low-risk tumours or imperative situations such as a solitary kidney. Partial nephrectomy is an RCC operation.",
    },
    {
      id: "q17",
      question: "A 45-year-old man presents with a 3.2 cm solid enhancing renal mass found on ultrasound for dyspepsia. He is fit, with a normal contralateral kidney and normal eGFR. CT chest is clear. What is the preferred treatment?",
      options: [
        "Radical nephrectomy with ipsilateral adrenalectomy",
        "Partial nephrectomy",
        "Systemic sunitinib",
        "Radical nephrectomy with extended retroperitoneal lymph node dissection",
        "Watchful waiting with no further imaging",
      ],
      correctAnswer: 1,
      explanation: "A small T1a solid enhancing mass in a young, fit patient is best treated by partial nephrectomy, which gives equivalent cancer control to radical nephrectomy while preserving renal function and reducing the long-term risk of chronic kidney disease. Routine adrenalectomy and extended lymph node dissection are not recommended when imaging is normal. Systemic therapy is for metastatic disease. Active surveillance is reasonable mainly in elderly or comorbid patients, and it still involves serial imaging rather than no follow-up.",
    },
    {
      id: "q18",
      question: "A 61-year-old man has newly diagnosed clear cell RCC with lung and bone metastases. Karnofsky score is 70%, haemoglobin is low and corrected calcium is high; neutrophils and platelets are normal. He was diagnosed this month. What is his IMDC risk group?",
      options: [
        "Favourable risk",
        "Intermediate risk with one factor",
        "Poor risk",
        "Intermediate risk with two factors",
        "Cannot be assigned without a bone scan",
      ],
      correctAnswer: 2,
      explanation: "The IMDC factors are Karnofsky below 80%, under 1 year from diagnosis to systemic treatment, low haemoglobin, high corrected calcium, high neutrophils and high platelets. He has four: Karnofsky 70%, diagnosis to treatment under a year, anaemia and hypercalcaemia. Three or more factors means poor risk. Favourable is zero and intermediate is one or two. Imaging of metastatic sites does not alter the score. Poor-risk patients are usually offered nivolumab plus ipilimumab or a PD-1 inhibitor with a TKI where available.",
    },
    {
      id: "q19",
      question: "A 67-year-old man with metastatic bladder cancer presents with oliguria, creatinine 780 µmol/L and potassium 6.9 mmol/L. Ultrasound shows bilateral hydronephrosis. After treating the hyperkalaemia, what is the most reliable method of decompression?",
      options: [
        "Bilateral percutaneous nephrostomy",
        "Urethral catheterisation alone",
        "Haemodialysis only, without decompression",
        "Emergency radical cystectomy",
        "Intravenous furosemide infusion",
      ],
      correctAnswer: 0,
      explanation: "Bilateral hydronephrosis from invasive bladder cancer usually reflects tumour obstructing the ureteric orifices, so retrograde stenting often fails and urethral catheterisation does not relieve the upper tracts. Percutaneous nephrostomy is the most reliable route, after hyperkalaemia is treated. Dialysis temporises but does not address the obstruction, furosemide cannot overcome mechanical obstruction, and emergency cystectomy is inappropriate in a uraemic metastatic patient. The decision to decompress should still be discussed with an informed patient given his overall prognosis.",
    },
    {
      id: "q20",
      question: "A 74-year-old man has had visible haematuria with clots for 2 days and now cannot void. He has a tender palpable bladder. His haemoglobin is 9.2 g/dL and observations are stable. What is the most appropriate initial management?",
      options: [
        "Insert a 12 Fr two-way Foley catheter and send him home",
        "Suprapubic catheter insertion at the bedside",
        "Start tranexamic acid and await spontaneous voiding",
        "Immediate internal iliac artery embolisation",
        "Insert a large three-way catheter, wash out clots and start continuous irrigation",
      ],
      correctAnswer: 4,
      explanation: "Clot retention is managed by a large-bore (22–24 Fr) three-way catheter, manual bladder washout to remove clots and continuous saline irrigation, along with crossmatch and correction of any coagulopathy, followed by cystoscopy to find and treat the source. A small two-way catheter will block with clot. A suprapubic catheter is avoided because the bladder may contain tumour and it does not allow irrigation. Tranexamic acid can worsen clot retention, and embolisation is reserved for refractory bleeding.",
    },
    {
      id: "q21",
      question: "A 41-year-old woman has had a right ureteric urothelial carcinoma removed. Her mother had colorectal cancer at 48 and her aunt endometrial cancer at 50. Which inherited condition should be considered?",
      options: [
        "von Hippel–Lindau syndrome",
        "Birt–Hogg–Dubé syndrome",
        "Tuberous sclerosis complex",
        "Hereditary leiomyomatosis and RCC",
        "Lynch syndrome (hereditary non-polyposis colorectal cancer)",
      ],
      correctAnswer: 4,
      explanation: "Lynch syndrome, caused by mismatch repair gene mutations, is the main hereditary cause of upper tract urothelial carcinoma, alongside colorectal and endometrial cancers. A young patient with UTUC and this family history should be offered genetic assessment and mismatch repair testing. von Hippel–Lindau causes clear cell RCC and haemangioblastomas, Birt–Hogg–Dubé causes chromophobe and hybrid tumours with lung cysts, tuberous sclerosis causes angiomyolipomas, and HLRCC causes aggressive papillary-like RCC with leiomyomas.",
    },
    {
      id: "q22",
      question: "A 21-year-old man with sickle cell trait presents with visible haematuria and right flank pain. CT shows an infiltrative mass centred on the right renal medulla with retroperitoneal nodes and lung nodules. Which diagnosis must be considered first?",
      options: [
        "Papillary necrosis from sickle trait",
        "Angiomyolipoma",
        "Renal medullary carcinoma",
        "Wilms tumour",
        "Oncocytoma",
      ],
      correctAnswer: 2,
      explanation: "Renal medullary carcinoma is a rare, highly aggressive tumour of adolescents and young adults with sickle cell trait or disease. It arises centrally in the medulla, is infiltrative and is usually metastatic at diagnosis, as here. Papillary necrosis causes haematuria in sickle trait but does not produce a mass with nodes and lung nodules. Angiomyolipoma contains fat and oncocytoma is benign and well circumscribed. Wilms tumour is rare at 21 years and usually forms a well-defined mass.",
    },
    {
      id: "q23",
      question: "A 53-year-old man has a 2.5 cm solitary low-grade papillary Ta tumour, resected completely with an immediate mitomycin C instillation. It is his first tumour and there is no CIS. When should he have his first check cystoscopy?",
      options: [
        "At 1 month",
        "At 3 months",
        "At 12 months",
        "At 2 years",
        "Only if haematuria recurs",
      ],
      correctAnswer: 1,
      explanation: "All patients with NMIBC, whatever the risk group, should have a check cystoscopy at 3 months; a recurrence at that first check is an important predictor of later recurrence and progression. In a low-risk patient with a negative 3-month cystoscopy, the next is at 12 months and then yearly for about 5 years. One month is too early and will mainly show resection changes. Delaying to 12 months or 2 years, or waiting for symptoms, misses early recurrences.",
    },
    {
      id: "q24",
      question: "A 50-year-old man has a positive urine cytology for high-grade urothelial cells on two occasions. Flexible cystoscopy shows a normal bladder and CT urography is normal. What is the most appropriate next step?",
      options: [
        "Reassure him, as the cytology is a false positive",
        "Repeat cytology in 12 months",
        "Start intravesical BCG without further tests",
        "Cystoscopy under anaesthesia with bladder and prostatic urethral biopsies, and upper tract washings",
        "Radical cystectomy",
      ],
      correctAnswer: 3,
      explanation: "Repeated positive high-grade cytology with a normal-looking bladder suggests carcinoma in situ, a small upper tract tumour, or prostatic urethral involvement. The correct step is cystoscopy under anaesthesia with random (mapping) bladder biopsies and prostatic urethral biopsies, plus selective upper tract cytology or ureteroscopy. High-grade cytology has high specificity and should not be dismissed or deferred. BCG without a tissue diagnosis treats an unproven lesion at an unknown site, and cystectomy without a diagnosis is unjustified.",
    },
    {
      id: "q25",
      question: "A 66-year-old man presents with metastatic clear cell RCC, intermediate IMDC risk, a large primary tumour and lung metastases. Immunotherapy is not available or affordable. Based on the CARMENA trial, which approach is most appropriate?",
      options: [
        "Sunitinib alone, with nephrectomy deferred and reserved for selected patients",
        "Immediate cytoreductive nephrectomy for all patients before any systemic therapy",
        "Conventional cytotoxic chemotherapy with cisplatin and gemcitabine",
        "Conventional fractionated radiotherapy to the primary as sole treatment",
        "Observation without treatment until symptoms develop",
      ],
      correctAnswer: 0,
      explanation: "CARMENA showed that in intermediate and poor risk metastatic RCC needing systemic therapy, sunitinib alone was not inferior to nephrectomy followed by sunitinib, so upfront cytoreductive nephrectomy is no longer routine. Where immunotherapy is unavailable, a VEGF-targeted TKI such as sunitinib or pazopanib is a valid first-line option, with nephrectomy considered later in responders or for symptoms. RCC is relatively resistant to cytotoxic chemotherapy and conventional radiotherapy, and observation is generally reserved for selected indolent disease.",
    },
  ],
};

export default article;
