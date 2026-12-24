import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Bladder Cancer: Surgical Approach to Diagnosis, Staging and Management`,

  overview: `Bladder cancer is one of the commonest cancers of the urinary tract and one of the most expensive cancers to manage over a lifetime, because most tumours recur and the patient needs repeated cystoscopy for years. In high-income countries it is overwhelmingly a disease of older smokers, and about three quarters of new tumours are confined to the mucosa or lamina propria at presentation. In Nigeria and much of West Africa the picture has historically been different: schistosomiasis-associated squamous cell carcinoma in younger adults, late presentation with a fixed pelvic mass, obstructed kidneys and anaemia from months of untreated haematuria. In our own urology unit in Enugu both patterns are seen, and every surgeon who sees a patient with visible haematuria must know how to investigate it, how to resect and stage a bladder tumour, and when a bladder must be removed.

The single most important clinical lesson is simple: painless visible haematuria in an adult is bladder cancer until proven otherwise. It is too often treated with repeated courses of antibiotics or herbal remedies, or attributed to schistosomiasis without cystoscopy, and the opportunity for bladder-sparing cure is lost. A second lesson is that the transurethral resection of bladder tumour (TURBT) is both the diagnostic and the first therapeutic operation, and its quality, especially whether detrusor muscle is in the specimen, determines everything that follows.

This lecture builds the subject in a logical order. It begins with definitions, epidemiology and risk factors, then reviews the surgical anatomy of the bladder and its lymphatics, and the pathology and molecular pathways that explain why some tumours recur harmlessly while others invade and kill. It sets out the TNM classification, histological grading and the risk groups that drive treatment of non-muscle-invasive disease. It then covers the clinical features, the investigation of haematuria with interpretation of each test, and the technique and complications of TURBT. Management is treated in detail: intravesical chemotherapy and BCG for non-muscle-invasive bladder cancer (NMIBC), neoadjuvant chemotherapy, radical cystectomy, urinary diversion and bladder-preserving trimodality therapy for muscle-invasive disease (MIBC), and the palliation of advanced disease. The lecture ends with non-urothelial tumours, special groups, prognosis and practice in a resource-limited setting.

The core is pitched at the MBBS final examination, where a candidate must be able to investigate haematuria, describe the stages of bladder cancer and outline treatment. The added depth on risk stratification, BCG failure, the evidence for neoadjuvant chemotherapy, the extent of lymphadenectomy, the metabolic consequences of urinary diversion and trimodality therapy is what senior residents need for the WACS and NPMCN Part II examinations.`,

  learningObjectives: [
    `Describe the epidemiology of bladder cancer globally and in Nigeria, and list the major risk factors, including tobacco, aromatic amines and Schistosoma haematobium`,
    `Explain the pathology of urothelial and squamous cell carcinoma of the bladder, the two molecular pathways of urothelial carcinogenesis, and the WHO grading systems`,
    `Stage bladder cancer with the TNM classification and assign a patient with non-muscle-invasive disease to the correct EAU risk group`,
    `Plan the investigation of visible and non-visible haematuria and interpret urine cytology, ultrasound, CT urography, cystoscopy and staging imaging`,
    `Describe the technique, quality markers and complications of TURBT, and state the indications for a second resection`,
    `Outline risk-adapted management of NMIBC, including single immediate instillation, BCG induction and maintenance, management of BCG toxicity and the options after BCG failure`,
    `Outline management of muscle-invasive disease, including neoadjuvant cisplatin-based chemotherapy, radical cystectomy with pelvic lymphadenectomy, choice of urinary diversion and trimodality bladder preservation`,
    `Recognise and manage the early and late complications of cystectomy and urinary diversion, including metabolic disturbances`,
    `Adapt the evaluation and treatment of bladder cancer to a resource-limited setting without abandoning oncological principles`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Bladder cancer is a malignant tumour arising from the lining or wall of the urinary bladder. More than 90% of bladder cancers in high-income countries are urothelial carcinomas (formerly called transitional cell carcinomas), arising from the urothelium that lines the renal pelvis, ureters, bladder and proximal urethra. The remainder are squamous cell carcinoma, adenocarcinoma, small cell (neuroendocrine) carcinoma and rare sarcomas and lymphomas. Where schistosomiasis is endemic, squamous cell carcinoma forms a much larger share.

The most useful clinical division is by depth of invasion, because it separates two diseases with very different behaviour and treatment.

| Term | Meaning | Usual treatment principle |
| --- | --- | --- |
| Non-muscle-invasive bladder cancer (NMIBC) | Ta, T1 or carcinoma in situ (CIS); tumour has not reached the detrusor muscle | Complete TURBT, then risk-adapted intravesical therapy and cystoscopic surveillance |
| Muscle-invasive bladder cancer (MIBC) | T2 or deeper; tumour invades the muscularis propria (detrusor) | Neoadjuvant chemotherapy with radical cystectomy, or trimodality therapy |
| Metastatic bladder cancer | Nodal disease beyond the pelvis or distant metastases | Systemic therapy and palliation |
| Carcinoma in situ (CIS, Tis) | Flat, high-grade, non-invasive urothelial carcinoma | BCG; cystectomy if unresponsive |
| Upper tract urothelial carcinoma (UTUC) | Urothelial carcinoma of the renal pelvis or ureter | Nephroureterectomy or endoscopic treatment; outside the scope of this lecture |

The old term "superficial bladder cancer" should be abandoned. It lumped together a harmless low-grade papillary tumour and a high-grade T1 tumour with CIS that may progress to muscle invasion in a large proportion of patients; using the word "superficial" encourages under-treatment of the latter.

Two further terms matter. Recurrence means a new tumour of the same or lower stage appearing in the bladder after complete resection; it reflects the field change of the whole urothelium. Progression means an increase in stage (especially to muscle invasion) or grade, and is what kills patients with NMIBC. Prevention of recurrence and prevention of progression are separate aims, and different intravesical agents are better at each.`,
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Bladder cancer is among the ten commonest cancers worldwide. GLOBOCAN 2022 estimates place it at about 600,000 new cases and about 200,000 deaths a year. It is three to four times commoner in men than in women, and the incidence rises steeply with age; most patients in high-income countries are over 65 years at diagnosis. The highest incidence rates are in Southern and Western Europe and North America, reflecting tobacco use and an ageing population, while the highest rates of squamous cell carcinoma have historically been in North Africa, the Middle East and parts of sub-Saharan Africa where Schistosoma haematobium is endemic.`,
      subsections: [
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based incidence data for Nigeria are limited, and most of what we know comes from hospital series and regional cancer registries. Several consistent observations emerge from those series:

- In northern Nigeria, where urinary schistosomiasis is common, older hospital series reported squamous cell carcinoma as the commonest histological type, often in men in their forties and fifties.
- In southern Nigeria, and in more recent series generally, urothelial carcinoma predominates, in keeping with falling schistosomal transmission in some areas, rising tobacco use and better histological reporting.
- Patients present late. A large proportion of tumours are muscle-invasive or locally advanced at first presentation, often after months of haematuria treated as infection or schistosomiasis.
- Anaemia, obstructive uraemia from ureteric obstruction and poor performance status are common at presentation, which limits the use of cisplatin and major surgery.

The exact proportions differ between centres and decades, so a candidate should state the pattern rather than quote a precise percentage.`,
        },
        {
          title: `Risk Factors`,
          content: `| Risk factor | Mechanism or notes | Main histology |
| --- | --- | --- |
| Tobacco smoking | The single most important risk factor; carcinogenic aromatic amines (4-aminobiphenyl) and nitrosamines are excreted in urine; risk roughly two to four times that of non-smokers and declines slowly after stopping | Urothelial |
| Occupational aromatic amines | 2-naphthylamine, benzidine and 4-aminobiphenyl in dye, rubber, leather, textile and paint industries; long latency, often 20 years or more | Urothelial |
| Schistosoma haematobium | Chronic granulomatous inflammation, squamous metaplasia, nitrosamine formation by bacterial superinfection, free radicals | Squamous cell |
| Chronic irritation | Long-term indwelling catheter (spinal cord injury), bladder stones, recurrent infection | Squamous cell |
| Cyclophosphamide | Urinary metabolite acrolein; mesna reduces haemorrhagic cystitis | Urothelial |
| Pelvic radiotherapy | Treatment of cervical or prostate cancer; latency of years | Urothelial and others |
| Arsenic in drinking water | Documented in Taiwan, Bangladesh and Chile | Urothelial |
| Aristolochic acid and phenacetin | Mainly upper tract tumours | Urothelial |
| Genetic factors | Slow acetylator NAT2 genotype and GSTM1 null genotype increase susceptibility to amines; Lynch syndrome mainly affects the upper tract | Urothelial |
| Urachal remnant | Tumour at the bladder dome | Adenocarcinoma |
| Bladder exstrophy | Glandular metaplasia of exposed mucosa | Adenocarcinoma |

The practical value of this table is in history taking. Every patient with haematuria should be asked about smoking (in pack-years), occupation over the whole working life, previous schistosomiasis or residence in an endemic area, cyclophosphamide or pelvic radiotherapy, and long-term catheterisation. Smoking cessation is also a treatment: patients who continue to smoke have more recurrences and worse outcomes after treatment.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Bladder`,
      content: `The bladder is a hollow muscular organ lying in the anterior pelvis behind the pubic symphysis. When empty it is tetrahedral, with an apex pointing towards the umbilicus (continuous with the median umbilical ligament, the remnant of the urachus), a superior surface covered by peritoneum, two inferolateral surfaces and a posterior base. The trigone is the smooth triangular area on the base between the two ureteric orifices and the internal urethral meatus. In the male the base is related to the seminal vesicles, vasa and rectum, separated by the rectovesical (Denonvilliers) fascia; the bladder neck rests on the prostate. In the female the base is related to the cervix and anterior vaginal wall, and the bladder neck sits on the pelvic floor.`,
      subsections: [
        {
          title: `Layers of the Bladder Wall`,
          content: `Staging is defined by the layers of the bladder wall, so the surgeon must know them precisely.

1. Urothelium: a multilayered transitional epithelium with umbrella cells at the surface. Ta and CIS are confined here.
2. Lamina propria: loose connective tissue containing blood vessels, lymphatics and a thin, often discontinuous layer of muscularis mucosae. T1 tumours invade this layer. The muscularis mucosae can be mistaken by an inexperienced pathologist for detrusor, which leads to overstaging.
3. Muscularis propria (detrusor): thick interlacing smooth muscle bundles. Invasion here defines T2 disease; the inner and outer halves separate T2a from T2b.
4. Perivesical fat and adventitia, with serosa over the dome. Invasion here defines T3 disease.

Because the lamina propria is rich in lymphatics and vessels, even T1 tumours can metastasise, and lymphovascular invasion on a TURBT specimen is an adverse feature.`,
        },
        {
          title: `Blood Supply, Lymphatics and Nerves`,
          content: `The arterial supply comes from the superior and inferior vesical arteries, branches of the anterior division of the internal iliac artery, with contributions from the obturator, inferior gluteal and (in women) uterine and vaginal arteries. Venous drainage is to the vesical venous plexus and then the internal iliac veins. During cystectomy the lateral and posterior vascular pedicles are divided between ligatures or with a sealing device; bleeding from the dorsal venous complex anteriorly is the main source of blood loss in men.

Lymphatic drainage proceeds from perivesical nodes to the external iliac, internal iliac (hypogastric) and obturator nodes, and then to the common iliac and para-aortic nodes. The obturator and internal iliac groups are the commonest first sites of nodal spread, and spread is often bilateral even from a lateral tumour, which is why lymphadenectomy is always bilateral.

The autonomic nerves to the bladder, prostate and corpora (the neurovascular bundles) run posterolateral to the prostate and seminal vesicles and lateral to the vagina. Preserving them during cystectomy improves erectile function in men and may improve continence after an orthotopic neobladder, but must never compromise cancer clearance. The ureters cross the pelvic brim over the iliac bifurcation and enter the bladder obliquely through an intramural tunnel, which acts as a flap valve against reflux.`,
        },
      ],
    },
    {
      title: `Pathology and Pathogenesis`,
      content: `Bladder cancer is a disease of the whole urothelium. Carcinogens excreted in urine bathe all the lining at once, so the mucosa is genetically unstable over a wide area (field cancerisation), and intraluminal seeding of tumour cells during resection adds to the problem. Both explain why tumours are often multifocal, why they recur at new sites after complete resection, and why the upper tracts and urethra must be watched.`,
      subsections: [
        {
          title: `Two Molecular Pathways`,
          content: `Urothelial carcinoma develops along two broadly distinct pathways, and understanding them explains its clinical behaviour.

| Feature | Papillary (low-grade) pathway | Flat (high-grade) pathway |
| --- | --- | --- |
| Precursor | Urothelial hyperplasia | Dysplasia and carcinoma in situ |
| Typical lesion | Ta low-grade papillary tumour | CIS, high-grade T1 and muscle-invasive tumours |
| Key molecular change | Activating FGFR3 mutations, HRAS, PIK3CA | TP53 and RB1 inactivation, genomic instability |
| Recurrence | Frequent | Frequent |
| Progression to invasion | Uncommon | Common |
| Clinical implication | Surveillance and intravesical chemotherapy are usually enough | Needs BCG, close surveillance and often radical treatment |

More recent molecular classifications divide muscle-invasive urothelial carcinoma into luminal and basal-squamous subtypes, with different responses to chemotherapy. These are not yet used routinely to choose treatment, but senior residents should know that the subtypes exist.`,
        },
        {
          title: `Histological Grading`,
          content: `Two grading systems are in use, and pathology reports often give both.

| WHO 1973 | WHO 2004/2016/2022 | Behaviour |
| --- | --- | --- |
| Papilloma | Urothelial papilloma | Benign |
| Grade 1 (G1) | Papillary urothelial neoplasm of low malignant potential (PUNLMP) or low-grade carcinoma | Recurs; rarely progresses |
| Grade 2 (G2) | Low-grade or high-grade carcinoma | Heterogeneous; the reason the newer system was introduced |
| Grade 3 (G3) | High-grade carcinoma | High risk of progression |

The 2004 system and its later revisions divide papillary carcinomas into low grade and high grade, which is more reproducible. Carcinoma in situ is by definition high grade. The EAU risk tables use both systems, and the WHO 1973 grade still carries independent prognostic information in some studies.`,
        },
        {
          title: `Variant Histology and Other Cell Types`,
          content: `Urothelial carcinoma can show divergent differentiation (squamous or glandular) or specific variants such as micropapillary, plasmacytoid, sarcomatoid, nested and lymphoepithelioma-like carcinoma. Micropapillary, plasmacytoid and sarcomatoid variants are aggressive, are often understaged at TURBT, and in NMIBC usually prompt early cystectomy. Small cell (neuroendocrine) carcinoma behaves like small cell lung cancer and is treated with chemotherapy first.

Squamous cell carcinoma associated with schistosomiasis typically arises in the posterior wall or trigone, is often bulky and exophytic, is frequently well or moderately differentiated, and spreads locally more than by lymphatics or blood. The bladder wall is often calcified, and there may be associated stones, fibrosis and obstructive uropathy. Ova of S. haematobium may be seen in the specimen. Because these tumours respond poorly to the chemotherapy used for urothelial carcinoma, surgery is the mainstay of curative treatment.

Primary adenocarcinoma is uncommon. Urachal adenocarcinoma arises at the dome or anterior wall, may extend into the space of Retzius and the umbilicus, and is treated by partial cystectomy with en bloc excision of the urachus and umbilicus. A bladder adenocarcinoma must always prompt a search for secondary spread from the colon, rectum, prostate or endometrium.`,
        },
      ],
    },
    {
      title: `Staging and Risk Classification`,
      content: `Staging uses the TNM classification of the UICC and AJCC (eighth edition). The T stage is assigned clinically after TURBT and examination under anaesthesia (cT) and pathologically after cystectomy (pT). TURBT can show whether muscle is invaded, but cannot assess the full depth of the wall; that is why cT2 and pT3 are not the same thing.

| Category | Definition |
| --- | --- |
| Ta | Non-invasive papillary carcinoma |
| Tis | Carcinoma in situ (flat tumour) |
| T1 | Invades subepithelial connective tissue (lamina propria) |
| T2a | Invades superficial muscularis propria (inner half) |
| T2b | Invades deep muscularis propria (outer half) |
| T3a | Invades perivesical tissue microscopically |
| T3b | Invades perivesical tissue macroscopically (extravesical mass) |
| T4a | Invades prostatic stroma, seminal vesicles, uterus or vagina |
| T4b | Invades pelvic wall or abdominal wall |
| N1 | Single node in the true pelvis (perivesical, internal iliac, obturator, external iliac or presacral) |
| N2 | Multiple nodes in the true pelvis |
| N3 | Common iliac node metastasis |
| M1a | Non-regional lymph nodes |
| M1b | Other distant metastases (bone, lung, liver) |

Note that the common iliac nodes are regional (N3) rather than distant. Bimanual examination under anaesthesia before and after resection adds clinical information: a mobile mass suggests T3a or less, a palpable mass after resection suggests T3b, and a mass fixed to the pelvic side wall suggests T4b.`,
      subsections: [
        {
          title: `AJCC Prognostic Stage Groups`,
          content: `The T, N and M categories are combined into stage groups (AJCC eighth edition), which are used in survival statistics and in many trial entry criteria.

| Stage group | T, N and M categories |
| --- | --- |
| 0a | Ta N0 M0 |
| 0is | Tis N0 M0 |
| I | T1 N0 M0 |
| II | T2a or T2b, N0 M0 |
| IIIA | T3a, T3b or T4a with N0 M0; or T1 to T4a with N1 M0 |
| IIIB | T1 to T4a with N2 or N3, M0 |
| IVA | T4b with any N, M0; or any T, any N, M1a |
| IVB | Any T, any N, M1b |

Two points are worth remembering: a single pelvic node already places the patient in stage III, and involvement of non-regional nodes (M1a) is stage IVA rather than IVB, reflecting the better outcome of nodal-only metastatic disease.`,
        },
        {
          title: `EAU Risk Groups for NMIBC`,
          content: `Patients with NMIBC are stratified according to their risk of recurrence and, more importantly, progression. The EORTC risk tables (Sylvester and colleagues, 2006) scored six factors: number of tumours, tumour size, prior recurrence rate, T stage, concomitant CIS and grade. The EAU guidelines group patients into four risk groups, including a very high-risk group; the definitions are revised from time to time, so always check the current edition.

| Risk group | Typical features | Principal concern |
| --- | --- | --- |
| Low | Primary, solitary, Ta low grade (G1), under 3 cm, no CIS | Recurrence; progression rare |
| Intermediate | Tumours not fitting the low or high groups, such as recurrent or multiple Ta low-grade tumours | Recurrence |
| High | Any T1, any high-grade (G3) tumour, any CIS, or multiple, recurrent and large Ta low-grade tumours together | Progression |
| Very high | For example T1 high grade with concurrent CIS, multiple or large T1 high-grade tumours, CIS in the prostatic urethra, aggressive variant histology, lymphovascular invasion | Progression and death; early cystectomy considered |

The table gives the classical definitions. The 2021 EAU model, built on WHO 2004/2016 grade, is more nuanced: three additional clinical risk factors (age over 70 years, multiple papillary tumours and diameter of 3 cm or more) move a patient up or down a group, so that, for example, a T1 low-grade tumour without risk factors may fall into the intermediate group, while a T1 high-grade tumour with CIS and one or more of these factors is very high risk. EAU also provides an online calculator for these groups.

The CUETO scoring model was developed in patients treated with BCG and gives lower recurrence estimates than the EORTC tables in that setting. For examinations, know that risk group drives intravesical treatment and surveillance, and that T1 high-grade disease with CIS is the most dangerous form of NMIBC.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `Painless visible (macroscopic) haematuria is the presenting symptom in about 80–90% of patients. It is typically intermittent and total (throughout the stream), and may contain clots. Its intermittency is dangerous: when the bleeding stops after a course of antibiotics, both patient and doctor are falsely reassured. The degree of bleeding bears no relation to the stage of the tumour.

Other presentations include:

- Non-visible (microscopic) haematuria found on dipstick or microscopy, much less often due to cancer than visible haematuria but still requiring assessment in older patients and smokers.
- Storage symptoms (frequency, urgency, dysuria) without infection, especially with carcinoma in situ, which may be misdiagnosed as cystitis or an overactive bladder for months.
- Clot retention, which may be the first presentation.
- Loin pain or anuria from ureteric obstruction by a tumour at or near the ureteric orifice.
- Suprapubic or pelvic pain, a palpable mass, leg oedema from lymphatic or venous obstruction, and bone pain in advanced disease.
- Symptoms of anaemia, uraemia and weight loss, common in late presentations in our setting.
- In schistosomal squamous cell carcinoma, a long history of terminal haematuria, dysuria and passage of debris, with recurrent infection.`,
      subsections: [
        {
          title: `Examination`,
          content: `General examination looks for pallor, cachexia, signs of uraemia, leg oedema and supraclavicular lymph nodes. Abdominal examination may reveal a suprapubic mass, a palpable bladder from clot retention, or enlarged kidneys from hydronephrosis. Digital rectal examination in the male assesses the prostate and any mass fixed to the bladder base; vaginal examination in the female assesses the anterior vaginal wall and cervix. The definitive bimanual examination is performed under anaesthesia at the time of TURBT, with the bladder empty, and is documented before and after resection.

In most patients with NMIBC the examination is normal. A normal examination never excludes bladder cancer, and the decision to perform cystoscopy rests on the history.`,
        },
        {
          title: `Differential Diagnosis of Haematuria`,
          content: `| Cause | Clues | Key investigation |
| --- | --- | --- |
| Bladder cancer | Painless, intermittent, older smoker; occupational exposure | Cystoscopy |
| Upper tract urothelial carcinoma or renal cell carcinoma | Loin pain, mass, clots shaped like worms | CT urography |
| Urinary schistosomiasis | Terminal haematuria, young patient from endemic area, ova in terminal urine | Urine microscopy; cystoscopy in adults over about 40 |
| Benign prostatic enlargement | Elderly man with LUTS; vascular prostate | Cystoscopy and imaging to exclude cancer |
| Urinary tract infection | Dysuria, frequency, positive culture; haematuria resolves after treatment | Urine culture; repeat urinalysis after treatment |
| Urinary calculi | Colicky loin pain | Non-contrast CT KUB |
| Prostate cancer | Elevated PSA, hard nodular prostate | PSA, MRI, biopsy |
| Glomerular disease | Proteinuria, dysmorphic red cells, red cell casts, hypertension | Urine microscopy, renal function, nephrology referral |
| Trauma, anticoagulation, coagulopathy | History; but anticoagulants unmask rather than cause bleeding | Full evaluation still required |

The rule that anticoagulated patients with haematuria still need full investigation is important: a significant proportion have an underlying urological tumour that the anticoagulant has simply revealed.`,
        },
      ],
    },
    {
      title: `Investigation of Suspected Bladder Cancer`,
      content: `The aims of investigation are to confirm a tumour, to assess the upper tracts (which share the same urothelium), to obtain tissue, and to stage the disease. In practice the standard haematuria evaluation consists of urinalysis and culture, imaging of the upper tracts, and cystoscopy.`,
      subsections: [
        {
          title: `Who Needs a Haematuria Evaluation`,
          content: `Definitions and referral thresholds differ between guidelines, but the principles are shared.

- Visible (macroscopic) haematuria: any adult with unexplained visible haematuria needs cystoscopy and upper tract imaging. UK NICE guidance uses age 45 years or over as the threshold for an urgent suspected-cancer referral; in our setting, where squamous carcinoma presents younger, a lower threshold is sensible.
- Non-visible (microscopic) haematuria: the AUA defines significant microhaematuria as 3 or more red cells per high-power field on microscopy of a properly collected specimen. Dipstick positivity alone should be confirmed. The AUA/SUFU 2020 guideline stratifies patients into low, intermediate and high risk using age, sex, smoking history and the degree of haematuria, and reserves full cystoscopy plus CT urography for those at higher risk.
- Transient causes such as menstruation, vigorous exercise, recent instrumentation or proven infection should be excluded or treated, and the urine retested; persistent haematuria after treatment still needs evaluation.
- Proteinuria, dysmorphic red cells, red cell casts, hypertension or a rising creatinine point to a glomerular cause and nephrology referral, although an older smoker may still need urological evaluation as well.`,
        },
        {
          title: `Urine Tests and Blood Tests`,
          content: `- Urinalysis and culture exclude infection; dipstick haematuria should be confirmed by microscopy where possible.
- Urine microscopy of a terminal sample collected around midday may show ova of S. haematobium. Their presence does not exclude a coexisting cancer in an adult.
- Urine cytology has high specificity and good sensitivity for high-grade tumours and CIS, but poor sensitivity for low-grade tumours. A positive cytology with a normal-looking bladder demands random bladder biopsies, prostatic urethral biopsies in men and imaging of the upper tracts.
- Commercial urinary biomarkers exist but have not replaced cystoscopy and are not widely available in our setting.
- Blood tests include full blood count (anaemia), urea, electrolytes and creatinine (obstruction, suitability for contrast and cisplatin), liver function tests and alkaline phosphatase (metastases), clotting studies and group and save or crossmatch before resection.`,
        },
        {
          title: `Imaging`,
          content: `| Test | Role | Interpretation and limits |
| --- | --- | --- |
| Ultrasound of the kidneys and bladder | First-line screening in many units; cheap and widely available | Shows hydronephrosis, renal masses and larger bladder tumours; cannot exclude small or flat tumours or CIS |
| CT urography | Investigation of choice for the upper tracts in visible haematuria | Shows filling defects in the collecting system and ureters, bladder masses, hydronephrosis; needs adequate renal function |
| CT chest, abdomen and pelvis | Staging of MIBC and high-risk NMIBC | Assesses nodes, liver, lungs and bones; poor at distinguishing T2 from T3a; nodes over 8 mm in the pelvis are suspicious |
| Multiparametric MRI of the bladder | Local staging; VI-RADS scoring predicts muscle invasion | Better than CT for depth of invasion; best performed before TURBT |
| Bone scan | Bone pain or raised alkaline phosphatase | Not routine |
| PET-CT | Equivocal nodal or distant disease | Limited availability; urinary excretion of tracer obscures the bladder |
| Plain abdominal X-ray | Schistosomal bladder calcification | A calcified bladder outline is a clue to chronic schistosomiasis |

Ideally, staging imaging of a suspected invasive tumour is done before TURBT, because post-resection oedema and inflammation make the bladder wall look thickened and can lead to overstaging.`,
        },
        {
          title: `Cystoscopy`,
          content: `Cystoscopy is the key diagnostic test and cannot be replaced by imaging. Flexible cystoscopy under local anaesthetic gel is well tolerated and is used for diagnosis and surveillance; rigid cystoscopy under anaesthesia is usually combined with TURBT. The cystoscopist records the number, size, site and appearance (papillary or solid, sessile or pedunculated) of every tumour, draws a bladder diagram, and looks specifically for flat red velvety areas that may be CIS, and for tumour near the ureteric orifices or bladder neck.

A papillary tumour on a narrow stalk with fronds floating in the irrigant is usually low-stage; a solid, sessile, ulcerated or necrotic tumour, often with surrounding oedema, suggests invasion. Visual impression is useful for planning, but staging is always histological.

Enhanced cystoscopy improves detection. Photodynamic diagnosis (blue-light cystoscopy after intravesical hexaminolevulinate) increases detection of CIS and small papillary tumours and reduces early recurrence after resection. Narrow-band imaging is a cheaper optical alternative that improves contrast between tumour and normal mucosa. Neither is available in most Nigerian centres, which makes careful white-light inspection all the more important.`,
        },
      ],
    },
    {
      title: `Transurethral Resection of Bladder Tumour`,
      content: `TURBT is the first and most important operation for any bladder tumour. It achieves three aims at once: histological diagnosis, local staging (including the presence or absence of muscle invasion), and complete removal of all visible NMIBC. A poor resection, one that leaves tumour behind or omits detrusor muscle, gives a false stage and leads directly to undertreatment.`,
      subsections: [
        {
          title: `Preparation`,
          content: `- Confirm sterile urine or treat infection before elective resection.
- Review imaging, renal function and haemoglobin; correct anaemia where severe.
- Manage antithrombotic drugs in consultation with the prescribing team; most surgeons stop warfarin and direct oral anticoagulants, and continue low-dose aspirin.
- Obtain consent that includes bleeding, infection, perforation, the possibility of a second resection and the possibility of a catheter after the operation.
- Spinal or general anaesthesia may be used. For tumours on the lateral wall, an obturator nerve block or general anaesthesia with muscle relaxation reduces the obturator jerk.
- Prophylactic antibiotics are given according to local policy.`,
        },
        {
          title: `Operative Technique`,
          content: `1. Perform bimanual examination under anaesthesia with the bladder empty and document the findings.
2. Inspect the urethra, prostatic urethra and the whole bladder systematically with 30 and 70 degree lenses, mapping every lesion.
3. Resect the exophytic part of the tumour with a loop in controlled strokes, keeping the bladder partly filled to avoid thinning the wall.
4. Resect the tumour base separately, deep enough to include detrusor muscle, and send it in a separate labelled container.
5. Take biopsies of the edges of the resection area where possible, and of any suspicious flat areas.
6. Take random biopsies from normal-looking mucosa when cytology is positive without visible tumour, and biopsy the prostatic urethra in men with CIS, a positive cytology or a tumour at the bladder neck or trigone.
7. Achieve haemostasis with the roller ball or loop, evacuate all chips with an Ellik evacuator, and repeat the bimanual examination.
8. Insert a three-way catheter for irrigation if bleeding is significant, and give a single immediate instillation when indicated and safe.

En bloc resection, in which a small tumour is removed intact with its base using a loop or laser, preserves orientation and makes it easier for the pathologist to assess depth; it is increasingly used for tumours under about 3 cm. Tumours over the ureteric orifice may be resected with pure cutting current, accepting that the orifice may later need a stent if it becomes obstructed; diathermy coagulation over the orifice causes stenosis.`,
        },
        {
          title: `Quality of Resection`,
          content: `The presence of detrusor muscle in the specimen is the accepted surrogate of a good resection, except for small, obviously low-grade Ta tumours where it is not essential. A pathology report of "T1, no muscle present" means that muscle invasion has not been excluded; the tumour may be T2. Experienced surgeons, a detailed operative note with a bladder diagram, separate specimens of the tumour base, and checklists all improve resection quality.

A report should give the histological type, grade (both WHO systems where possible), depth of invasion, the presence or absence of muscularis propria, CIS, lymphovascular invasion and any variant histology. When the report is incomplete, the surgeon should discuss it with the pathologist before planning treatment.`,
        },
        {
          title: `Second (Re-)Resection`,
          content: `A second TURBT is performed within about 2–6 weeks of the first. It is indicated when:

- the first resection was incomplete;
- there was no muscle in the specimen of a tumour other than a low-grade Ta tumour or primary CIS;
- the tumour is T1;
- the tumour is high grade, except primary CIS (some guidelines allow selected high-grade Ta tumours to be spared).

Re-resection finds residual tumour in a large proportion of T1 tumours and upstages a significant minority to muscle-invasive disease, which changes treatment from BCG to radical therapy. It also improves the response to BCG and recurrence-free survival. If the first specimen already shows muscle invasion, a second TURBT is unnecessary; the patient proceeds to staging and radical treatment.`,
        },
        {
          title: `Complications of TURBT`,
          content: `| Complication | Recognition | Management |
| --- | --- | --- |
| Bleeding | Heavy haematuria, clots, falling haemoglobin | Irrigation, catheter traction is rarely useful, return to theatre for clot evacuation and diathermy |
| Extraperitoneal perforation | Fat seen through the resection, poor return of irrigant, suprapubic swelling | Usually catheter drainage for 5–7 days; avoid intravesical chemotherapy |
| Intraperitoneal perforation | Abdominal distension, shoulder tip pain, peritonism, often from a dome tumour | Laparotomy or laparoscopic repair; theoretical risk of tumour seeding |
| Obturator jerk | Sudden adductor contraction during lateral wall resection, which can cause perforation | Prevent by obturator block, muscle relaxation, low fill and short bursts of current |
| Urinary infection and sepsis | Fever, rigors | Antibiotics guided by culture |
| Ureteric orifice stenosis | Loin pain, hydronephrosis later | Stent or reimplantation |
| TUR syndrome | Confusion, hyponatraemia with monopolar resection and glycine | Rare in TURBT because resection times are short; bipolar resection in saline avoids it |

Perforation during TURBT is not a disaster if recognised early; unrecognised intraperitoneal perforation with urinary ascites and peritonitis is.`,
        },
      ],
    },
    {
      title: `Management of Non-Muscle-Invasive Bladder Cancer`,
      content: `After complete TURBT the treatment of NMIBC is adapted to the patient's risk group. The aims are to prevent recurrence, to prevent progression, and to detect progression early enough for cure. Most patients will need intravesical therapy and all need surveillance cystoscopy.

| Risk group | Adjuvant treatment | Surveillance outline |
| --- | --- | --- |
| Low | Single immediate instillation of chemotherapy; nothing more | Cystoscopy at 3 months, then 12 months, then yearly for about 5 years |
| Intermediate | Single instillation, then a course of intravesical chemotherapy for up to a year, or BCG induction and 1 year of maintenance | Individualised, between the low and high schedules |
| High | Full-dose BCG induction and maintenance, ideally for 3 years (at least 1 year) | Cystoscopy and cytology every 3 months for 2 years, then every 6 months to 5 years, then yearly; yearly upper tract imaging (CT urography) |
| Very high | Offer immediate radical cystectomy; BCG for those who decline or are unfit | As for high risk if bladder preserved |

Guidelines differ in the details of instillation schedules and surveillance intervals, so the local protocol should follow the current EAU or AUA guidance.`,
      subsections: [
        {
          title: `Single Immediate Instillation`,
          content: `A single instillation of chemotherapy given within 24 hours of TURBT, and ideally within 2 hours, destroys floating tumour cells before they implant and ablates microscopic residual tumour at the resection site. The meta-analysis of individual patient data by Sylvester and colleagues (2016) showed a reduction in recurrence of about a third at 5 years, with the benefit concentrated in patients with a low prior recurrence rate and a low EORTC recurrence score.

The usual agent is mitomycin C 40 mg in 40 mL of water or saline, instilled through the catheter and retained for 1–2 hours; gemcitabine 2 g in 100 mL saline and epirubicin are alternatives. A single instillation must never be given when there is a known or suspected perforation, or when bleeding requires continuous irrigation, because extravasation into the perivesical tissues causes severe pain, fat necrosis and fibrosis. It does not reduce progression and is not a substitute for BCG in high-risk disease.`,
        },
        {
          title: `Intravesical BCG`,
          content: `Bacillus Calmette-Guérin (BCG), a live attenuated Mycobacterium bovis, is the most effective intravesical agent for high-risk NMIBC and the only one shown to reduce progression. It induces a local immune response: the bacilli bind to fibronectin on the urothelium, are internalised, and trigger a T-helper type 1 cytokine response and tumour cell killing by lymphocytes, macrophages and natural killer cells.

- Induction: one vial of BCG (dose depends on the strain) suspended in 50 mL of saline, instilled weekly for 6 weeks, starting 2–4 weeks after TURBT once the urothelium has healed and haematuria has settled. The patient retains it for up to 2 hours.
- Maintenance: the SWOG schedule (Lamm and colleagues, 2000) gives three weekly instillations at 3, 6, 12, 18, 24, 30 and 36 months. Maintenance is essential; induction alone has much less effect on progression. One year of maintenance is enough for intermediate risk; high-risk patients benefit from 3 years.
- Contraindications: within 2 weeks of TURBT, visible haematuria, traumatic catheterisation, symptomatic urinary infection, and severe immunosuppression. Pregnancy and active tuberculosis are also contraindications.
- Practical points: void before instillation; avoid excessive fluid intake for a few hours before; sit to void for 6 hours afterwards and add household bleach to the toilet before flushing, according to local protocol.

BCG shortages occur worldwide. When supply is limited, guidelines prioritise induction for high-risk patients, reduced-dose regimens, or substitution with intravesical chemotherapy for intermediate risk.`,
        },
        {
          title: `BCG Toxicity`,
          content: `Most patients have some cystitis symptoms, and these are evidence that the immune response is working rather than a reason to stop. Serious systemic infection is uncommon but potentially fatal.

| Severity | Features | Management |
| --- | --- | --- |
| Local, mild | Frequency, urgency, dysuria, mild haematuria lasting under 48 hours | Symptomatic treatment; anticholinergics and analgesics; exclude bacterial UTI |
| Local, persistent | Symptoms beyond 48 hours, granulomatous prostatitis, epididymo-orchitis | Delay the next instillation; consider quinolone; isoniazid 300 mg daily with or without rifampicin for persistent symptoms |
| Systemic, moderate | Fever above 38.5 °C for over 48 hours, malaise, arthralgia, rash | Stop BCG; exclude bacterial infection; isoniazid and rifampicin |
| BCG sepsis | High fever, rigors, hypotension, hepatitis, pneumonitis | Resuscitate; isoniazid 300 mg, rifampicin 600 mg and ethambutol 1200 mg daily for about 6 months, plus high-dose corticosteroids; never give BCG again |

BCG organisms are resistant to pyrazinamide, so it is not used in treatment. Sepsis is most often caused by instillation after a traumatic catheterisation, which is why instillation is postponed when the catheter causes bleeding.`,
        },
        {
          title: `BCG Failure and Its Options`,
          content: `Several patterns of failure are recognised:

- BCG-refractory disease (EAU): a high-grade T1 tumour present at the 3-month check; high-grade Ta tumour present at 3 months and at 6 months (after reinduction or the first maintenance course); CIS present at 3 months that persists at 6 months; or any high-grade tumour appearing during BCG maintenance. Progression to muscle invasion at any point is also failure.
- BCG-relapsing disease: recurrence of high-grade disease after a complete response.
- BCG-unresponsive disease: a combined category of refractory disease and early relapse (within about 6 months of the last BCG dose for papillary tumours, or 12 months for CIS) in patients who received adequate BCG, defined as at least five of six induction doses plus at least two of three doses of a maintenance course, or at least two doses of a second induction course. These patients are unlikely to benefit from more BCG, and this definition is the entry criterion for most trials of new agents.
- BCG intolerance: treatment stopped because of side effects.

For BCG-unresponsive disease, radical cystectomy is the standard of care in fit patients, because further bladder-sparing treatment risks progression. Patients unfit for or declining cystectomy may receive sequential intravesical gemcitabine and docetaxel, device-assisted chemotherapy, systemic pembrolizumab (approved for BCG-unresponsive CIS in some countries) or newer agents such as intravesical gene therapy; most of these are unavailable or unaffordable in our setting. Late relapse after a long disease-free interval may be treated with another course of BCG.`,
        },
        {
          title: `Upper Tracts and Prostatic Urethra`,
          content: `Patients with high-risk NMIBC, especially those with CIS or tumours at the trigone, have a raised risk of upper tract urothelial carcinoma and of tumour in the prostatic urethra. Persistent positive cytology with a clear bladder must prompt evaluation of the upper tracts by CT urography and ureteroscopy, and of the prostatic urethra by resection biopsy. Prostatic urethral CIS may respond to BCG after transurethral resection of the prostate, but invasion of the prostatic ducts or stroma requires radical cystoprostatectomy.`,
        },
      ],
    },
    {
      title: `Management of Muscle-Invasive Bladder Cancer`,
      content: `Muscle-invasive bladder cancer is a lethal disease when untreated, and about half of patients already have micrometastases at diagnosis. Treatment must therefore address both the primary tumour and occult systemic disease. The two curative strategies are radical cystectomy with pelvic lymphadenectomy, preceded where possible by cisplatin-based chemotherapy, and bladder-preserving trimodality therapy. The choice is made in a multidisciplinary team meeting that includes a urologist, a clinical oncologist, a radiologist and a pathologist.

| Step | Decision | Notes |
| --- | --- | --- |
| Confirm muscle invasion | TURBT with detrusor present; review histology and variants | Re-resect if doubt remains |
| Stage | CT chest, abdomen and pelvis; MRI pelvis if available; bone scan if indicated | Metastatic disease changes intent to palliation |
| Assess fitness | Performance status, renal function, cardiac and respiratory status, nutrition, frailty | Determines eligibility for cisplatin and major surgery |
| Neoadjuvant chemotherapy | Cisplatin-based combination if eligible | Benefit applies to urothelial carcinoma |
| Definitive local treatment | Radical cystectomy with lymphadenectomy, or trimodality therapy | Patient preference and suitability matter |
| Adjuvant therapy | Consider in high-risk pathology | Adjuvant nivolumab or chemotherapy |
| Follow-up | Imaging, urethral and upper tract surveillance, metabolic monitoring | Lifelong |`,
      subsections: [
        {
          title: `Neoadjuvant Chemotherapy`,
          content: `Cisplatin-based combination chemotherapy before cystectomy improves overall survival. The SWOG 8710 trial (Grossman and colleagues, 2003) showed that three cycles of methotrexate, vinblastine, doxorubicin and cisplatin (MVAC) before cystectomy increased median survival from about 46 to 77 months, and patients with no residual tumour at cystectomy (pT0) had the best outcomes. The Advanced Bladder Cancer Meta-analysis Collaboration (2005) found an absolute survival benefit of about 5% at 5 years.

Commonly used regimens:

- Gemcitabine and cisplatin: gemcitabine 1000 mg/m2 intravenously on days 1 and 8 and cisplatin 70 mg/m2 intravenously on day 1, every 21 days, for four cycles.
- Dose-dense MVAC: given every 14 days with growth factor support, for three to six cycles; more toxic but highly active. In the French VESPER trial, six cycles of dose-dense MVAC gave better local control and survival than four cycles of gemcitabine and cisplatin, but with more toxicity, so both remain acceptable choices in fit patients.

Patients are considered unfit for cisplatin if they have any of the following: creatinine clearance below about 60 mL/min, performance status of 2 or worse, grade 2 or worse hearing loss or peripheral neuropathy, or New York Heart Association class III heart failure. Carboplatin-based neoadjuvant chemotherapy has not been shown to give the same benefit and is not recommended in this setting; cisplatin-ineligible patients go straight to cystectomy. Neoadjuvant chemotherapy is given for urothelial carcinoma; its benefit in pure squamous cell carcinoma is not established.

Perioperative immunotherapy is evolving. The NIAGARA trial (2024) reported improved event-free and overall survival when durvalumab was added to neoadjuvant gemcitabine and cisplatin and continued after cystectomy. Such regimens are entering guidelines but are not yet widely available in Nigeria.`,
        },
        {
          title: `Adjuvant Treatment`,
          content: `When neoadjuvant chemotherapy was not given and pathology shows pT3, pT4 or node-positive disease, adjuvant cisplatin-based chemotherapy may be offered, although the evidence is weaker than for neoadjuvant treatment. The CheckMate 274 trial (Bajorin and colleagues, 2021) showed improved disease-free survival with adjuvant nivolumab for 1 year after radical surgery in patients with high-risk muscle-invasive urothelial carcinoma, including those who had received neoadjuvant chemotherapy with residual invasive disease. Adjuvant radiotherapy is used selectively, for example after cystectomy with positive margins.`,
        },
        {
          title: `Trimodality Bladder Preservation`,
          content: `Trimodality therapy combines a maximal TURBT, external beam radiotherapy and concurrent radiosensitising chemotherapy, with cystoscopic assessment of response and salvage cystectomy for persistent or recurrent invasive disease. The BC2001 trial (James and colleagues, 2012) showed that adding fluorouracil and mitomycin C to radiotherapy significantly improved locoregional disease-free survival without a significant increase in late toxicity. Cisplatin and gemcitabine are alternative sensitisers.

The best candidates have a solitary tumour under about 5 cm, T2 disease, a visibly complete TURBT, no hydronephrosis, no extensive CIS and good bladder function. In carefully selected patients long-term survival appears comparable to cystectomy in series from experienced centres, although there is no completed randomised comparison. Trimodality therapy requires access to radiotherapy, regular cystoscopy and willingness to undergo salvage cystectomy. Radiotherapy alone, or partial cystectomy, has a role in selected patients unfit for radical surgery or chemoradiation.`,
        },
        {
          title: `Partial Cystectomy`,
          content: `Partial cystectomy preserves the bladder but is suitable for very few patients: a solitary tumour in a mobile part of the bladder (usually the dome) away from the trigone and bladder neck, with no CIS elsewhere, allowing a 2 cm margin and leaving adequate bladder capacity. Urachal adenocarcinoma is the classical indication. Pelvic lymphadenectomy is still performed. Recurrence in the remaining bladder and wound implantation are the main risks.`,
        },
      ],
    },
    {
      title: `Radical Cystectomy and Urinary Diversion`,
      content: `Radical cystectomy with bilateral pelvic lymphadenectomy remains the standard treatment for MIBC in fit patients and for very high-risk or BCG-unresponsive NMIBC. Large series such as that of Stein and colleagues (2001) established its long-term results: recurrence-free survival depends mainly on pathological stage and nodal status, with excellent survival for organ-confined node-negative disease and poor survival for extravesical or node-positive disease. Cystectomy is also indicated for palliation of intractable haematuria, pain or fistula when other measures fail.

Delay worsens outcome. Cystectomy should be performed within about 3 months of diagnosis of MIBC when no neoadjuvant chemotherapy is given, and within a few weeks of completing chemotherapy when it is.`,
      subsections: [
        {
          title: `Preoperative Preparation`,
          content: `- Multidisciplinary review of histology and staging; written confirmation of muscle invasion.
- Optimisation of anaemia, nutrition, renal function, diabetes, cardiac and respiratory disease; frailty assessment in the elderly.
- Smoking cessation, ideally weeks before surgery.
- Counselling about the type of diversion, sexual function, fertility and body image, with a stoma nurse where available.
- Stoma site marking on both sides with the patient sitting, standing and lying, away from skin creases, scars and the belt line, within the rectus sheath.
- Enhanced recovery after surgery (ERAS) measures: avoidance of mechanical bowel preparation, carbohydrate loading, early feeding, early mobilisation, multimodal analgesia and thromboprophylaxis. Extended low molecular weight heparin for about 4 weeks after surgery is recommended because cystectomy carries a high thromboembolic risk.
- Crossmatched blood available.`,
        },
        {
          title: `Extent of Resection`,
          content: `In the male, radical cystoprostatectomy removes the bladder, prostate, seminal vesicles, distal ureters and the overlying peritoneum and perivesical fat. Urethrectomy is added when there is tumour at the prostatic urethra or a positive urethral margin, especially if a cutaneous diversion is planned. Sexual-function-preserving techniques (nerve-sparing, prostate-sparing or seminal-vesicle-sparing) may be offered to selected motivated men with organ-confined disease, accepting a small oncological risk.

In the female, the traditional operation is an anterior pelvic exenteration: bladder, urethra, uterus, cervix, ovaries and part of the anterior vaginal wall. Where an orthotopic neobladder is planned and the bladder neck is clear, the urethra is preserved, and in selected women with organ-confined disease the uterus, ovaries and vagina may be spared to preserve sexual function and support the neobladder.

Ureteric margins are sent for frozen section in many centres, because CIS at the margin predicts upper tract recurrence, although repeated resection of the ureter does not clearly improve survival.`,
        },
        {
          title: `Pelvic Lymphadenectomy`,
          content: `Lymphadenectomy is both staging and therapeutic. The standard template removes the external iliac, internal iliac and obturator nodes bilaterally up to the common iliac bifurcation; an extended template continues to the aortic bifurcation and includes the common iliac and presacral nodes. Retrospective series suggested better survival with more extensive dissection, but the German LEA randomised trial (Gschwend and colleagues, 2019) found no significant survival advantage of extended over limited dissection, and the SWOG S1011 trial reached a similar conclusion. Most guidelines therefore recommend at least a standard bilateral dissection, with extended dissection at the surgeon's discretion. Omitting lymphadenectomy is a recognised quality failure.`,
        },
        {
          title: `Choice of Urinary Diversion`,
          content: `| Diversion | Description | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Ileal conduit (Bricker) | Ureters anastomosed to an isolated 15–20 cm segment of terminal ileum brought out as a stoma in the right iliac fossa | Simplest, quickest, fewest metabolic problems, suitable for most patients | Lifelong stoma and appliance; stomal stenosis, parastomal hernia |
| Orthotopic neobladder (Studer, Hautmann) | Detubularised ileal reservoir anastomosed to the urethra | No stoma, voiding per urethra, better body image | Requires intact urethra and sphincter, good renal and liver function, manual dexterity and motivation; night-time incontinence, retention needing self-catheterisation |
| Continent cutaneous reservoir (Indiana, Mainz) | Ileocaecal or ileal pouch emptied by catheterisation through a continent stoma | No external appliance | Complex; stomal stenosis, stones, leakage; needs reliable self-catheterisation |
| Ureterosigmoidostomy (Mainz II) | Ureters implanted into the rectosigmoid | No stoma; historically used where appliances are unavailable | Pyelonephritis, hyperchloraemic acidosis, faecal incontinence, a markedly increased risk of colonic adenocarcinoma at the anastomosis |
| Cutaneous ureterostomy | Ureters brought directly to the skin | No bowel used; quick | Stomal stenosis, frequent stenting; used in frail or palliative patients |

Contraindications to an orthotopic neobladder include tumour at the bladder neck or prostatic urethra with a positive urethral margin, impaired renal function (roughly an eGFR below 50 mL/min/1.73 m2), significant liver disease, inflammatory bowel disease or short bowel, poor dexterity or cognition, and inability to perform self-catheterisation. Fear of a stoma is common in our patients and must be addressed honestly; an ileal conduit is the safest diversion when follow-up and stoma care can be guaranteed.`,
        },
        {
          title: `Operative Approaches`,
          content: `Open radical cystectomy remains the standard in most Nigerian centres. Laparoscopic and robot-assisted cystectomy offer less blood loss and shorter hospital stay in experienced hands, with comparable oncological outcomes in randomised trials, but with longer operating time and high cost. The principles are the same whatever the approach: early control of the vascular pedicles, en bloc removal with negative margins, avoidance of tumour spillage, complete lymphadenectomy, tension-free well-vascularised uretero-intestinal anastomoses over stents, and restoration of bowel continuity.`,
        },
      ],
    },
    {
      title: `Complications of Cystectomy and Diversion`,
      content: `Radical cystectomy is one of the most complication-prone operations in urology. Even in high-volume centres, early complications affect more than half of patients and perioperative mortality is a few per cent, higher in the elderly and in emergency or palliative operations. Early recognition is the key to survival.`,
      subsections: [
        {
          title: `Early Complications`,
          content: `| Complication | Features | Management |
| --- | --- | --- |
| Haemorrhage | Hypotension, falling haemoglobin, drain output | Transfusion, correction of coagulopathy, return to theatre |
| Paralytic ileus | Distension, vomiting, absent flatus beyond the third day | Nasogastric decompression if vomiting, electrolyte correction, ERAS measures reduce it |
| Urinary leak | Rising drain output with high creatinine in drain fluid | Ensure stents and catheter drain; percutaneous nephrostomy if persistent |
| Bowel anastomotic leak | Sepsis, peritonitis, enteric drain content | Usually re-laparotomy |
| Wound infection and dehiscence | Fever, discharge, burst abdomen | Drainage, antibiotics, resuture |
| Pyelonephritis and urosepsis | Fever, rigors, loin pain | Culture, antibiotics, check stents and drainage |
| Venous thromboembolism | Leg swelling, chest pain, hypoxia | Anticoagulation; prevention with extended prophylaxis |
| Rectal injury | Recognised intraoperatively during posterior dissection | Primary repair, with or without defunctioning colostomy |
| Lymphocele | Pelvic collection, leg swelling | Drainage if symptomatic |`,
        },
        {
          title: `Late Complications and Metabolic Effects`,
          content: `Late complications include uretero-intestinal anastomotic stricture (causing hydronephrosis and loss of renal function), stomal stenosis and parastomal hernia, stones in the reservoir or kidneys, recurrent infection, neobladder incontinence (especially at night) or retention, adhesive bowel obstruction, and progressive renal impairment.

Metabolic consequences depend on the bowel segment used and the time urine stays in contact with it.

- Ileum and colon: hyperchloraemic metabolic acidosis, because bowel mucosa reabsorbs ammonium and chloride and secretes bicarbonate. It is much commoner with reservoirs (neobladders, ureterosigmoidostomy) than with conduits. Treat with oral sodium bicarbonate.
- Hypokalaemia, particularly with colonic segments.
- Vitamin B12 deficiency after resection of terminal ileum, appearing years later (when liver stores run out) as megaloblastic anaemia or neuropathy. The risk rises with the length of ileum used, so it is commoner after a neobladder (often 40–60 cm) than after a conduit (15–20 cm); check levels yearly and replace with intramuscular hydroxocobalamin.
- Bile acid malabsorption causing diarrhoea.
- Bone demineralisation from chronic acidosis.
- Drug toxicity: drugs absorbed from urine in a reservoir, such as methotrexate, may reach toxic levels.
- Jejunal conduits, now rarely used, cause hyponatraemic, hypochloraemic, hyperkalaemic acidosis.

A useful memory aid is that ileal and colonic diversions cause hyperchloraemic acidosis, whereas the jejunum behaves in the opposite way for sodium and chloride.`,
        },
        {
          title: `Follow-Up After Radical Treatment`,
          content: `Follow-up has three purposes: detection of recurrence, detection of functional complications, and detection of second urothelial tumours in the upper tracts and urethra. A typical schedule includes CT of the chest, abdomen and pelvis every 3–6 months for the first 2 years and then less often to 5 years, renal function and acid-base status, urine cytology or urethral washings where the urethra has been preserved, and vitamin B12 levels from about the third year. After trimodality therapy, regular cystoscopy is mandatory because the bladder remains at risk. Sexual rehabilitation, stoma care and psychological support are part of good follow-up.`,
        },
      ],
    },
    {
      title: `Advanced Disease, Other Tumours and Special Groups`,
      content: `Many of our patients present with locally advanced or metastatic disease, and good palliation is a core surgical skill rather than an afterthought.`,
      subsections: [
        {
          title: `Metastatic Disease`,
          content: `Metastatic urothelial carcinoma was for decades treated with cisplatin-based chemotherapy, with median survival around 14 months. Treatment has changed rapidly: the EV-302 trial (2024) showed that enfortumab vedotin with pembrolizumab improved overall survival compared with platinum chemotherapy, and this combination is now preferred first-line in guidelines where available. Platinum chemotherapy followed by avelumab maintenance remains an alternative. In Nigeria, cost and availability mean that gemcitabine with cisplatin or carboplatin remains the realistic first-line option for most fit patients, and best supportive care for many others. Palliative radiotherapy helps bone pain and bleeding.`,
        },
        {
          title: `Palliation of Haematuria and Obstruction`,
          content: `Intractable haematuria from an advanced bladder tumour is a common reason for admission. A stepwise approach is used:

1. Resuscitate, transfuse and correct coagulopathy; insert a large three-way catheter, evacuate clots and start continuous bladder irrigation.
2. Perform cystoscopy under anaesthesia with clot evacuation, resection or diathermy of bleeding tumour.
3. Give palliative radiotherapy (short hypofractionated courses) where available; it controls bleeding in many patients.
4. Consider intravesical agents: 1% alum irrigation (watch for aluminium toxicity in renal failure), or dilute formalin (1–4%) instillation under anaesthesia after a cystogram has excluded vesicoureteric reflux, because formalin reaching the kidneys causes papillary necrosis.
5. Use selective embolisation of the anterior divisions of the internal iliac arteries where interventional radiology is available.
6. Reserve palliative cystectomy, or urinary diversion with or without cystectomy, for refractory cases.

Bilateral ureteric obstruction causing uraemia may be relieved by percutaneous nephrostomy or retrograde stenting. Before relieving obstruction in a patient with untreatable disease, the team should discuss with the patient and family whether this will prolong a good quality of life or merely prolong dying.`,
        },
        {
          title: `Squamous Cell Carcinoma in Endemic Areas`,
          content: `Schistosomal squamous cell carcinoma tends to present as a bulky, locally advanced tumour in a younger patient. Lymph node metastases are less frequent than in urothelial carcinoma of similar stage, and distant metastases are relatively uncommon, so local control dominates outcome. Radical cystectomy with lymphadenectomy is the main curative treatment, and series from Egypt established its results. Preoperative radiotherapy has been used in some centres to improve local control. Chemotherapy is less effective than in urothelial carcinoma. Treating and preventing schistosomiasis, through praziquantel (40 mg/kg orally as a single dose), safe water and sanitation, is the real primary prevention.`,
        },
        {
          title: `Children, Pregnancy and the Elderly`,
          content: `- Children: urothelial tumours are rare and are usually low-grade papillary lesions with an excellent prognosis after resection. The commonest bladder malignancy in childhood is embryonal rhabdomyosarcoma (sarcoma botryoides), presenting with haematuria, retention or a grape-like mass at the urethra or vagina; it is treated with multi-agent chemotherapy, with surgery and radiotherapy in a paediatric oncology protocol aimed at bladder preservation.
- Pregnancy: bladder cancer is rare. Haematuria in pregnancy should not automatically be blamed on infection or the placenta; ultrasound and cystoscopy are safe, and TURBT can be performed, preferably in the second trimester. BCG is contraindicated; CT is avoided where MRI or ultrasound will answer the question.
- The elderly: age alone is not a contraindication to radical cystectomy, but frailty, comorbidity and cognitive function matter more than chronological age. Ileal conduit is preferred over neobladder in frail elderly patients, and trimodality therapy, radiotherapy alone or palliative TURBT may be more appropriate. A geriatric assessment helps to choose.`,
        },
      ],
    },
    {
      title: `Prognosis and Practice in Resource-Limited Settings`,
      content: `Prognosis depends above all on stage, grade and nodal status. Low-grade Ta tumours recur frequently but rarely threaten life. High-grade T1 tumours, particularly with CIS, carry a substantial risk of progression, and patients who progress to muscle invasion have worse survival than those who present with primary muscle-invasive disease. After radical cystectomy, survival is best for organ-confined node-negative disease and falls substantially with extravesical extension and with nodal metastases. Patients who achieve a complete pathological response (pT0) after neoadjuvant chemotherapy do particularly well. Untreated MIBC is fatal within a few years in most patients.`,
      subsections: [
        {
          title: `Barriers in Our Setting`,
          content: `Surgeons in Nigeria and West Africa face a familiar set of obstacles:

- late presentation, after delays caused by self-medication, herbal treatment and repeated antibiotics for "infection";
- limited access to flexible cystoscopy, CT, MRI and specialist uropathology, with long waiting times for histology;
- intermittent supply of BCG and mitomycin C, and drug costs borne by the patient;
- few radiotherapy machines, with long waiting lists that make trimodality therapy difficult to deliver on time;
- poor availability and high cost of stoma appliances, and social stigma attached to a stoma;
- anaemia, renal failure and malnutrition that limit chemotherapy and increase surgical risk;
- loss to follow-up, which undermines surveillance-based NMIBC care.`,
        },
        {
          title: `Practical Adaptations`,
          content: `- Treat every adult with painless visible haematuria as having cancer until cystoscopy and upper tract imaging are done; educate primary care colleagues and the public about this message.
- Use ultrasound as a first-line imaging tool, but do not let a normal ultrasound replace cystoscopy.
- Make every TURBT count: complete resection, separate base specimens with detrusor, a written bladder diagram and bimanual findings.
- Give a single immediate instillation of mitomycin C when available and safe; it is cheap and effective for low-risk tumours.
- When BCG is unavailable, intravesical chemotherapy courses are a reasonable second choice for intermediate risk, while high-risk patients may need earlier consideration of cystectomy.
- Discuss every muscle-invasive case in a multidisciplinary meeting, and offer cisplatin-based neoadjuvant chemotherapy to eligible patients without letting it delay surgery beyond a few weeks.
- Prefer ileal conduit as the default diversion when stoma care is assured; reserve neobladder for motivated, fit patients with reliable follow-up, and avoid ureterosigmoidostomy unless there is no realistic alternative and lifelong colonoscopic surveillance can be arranged.
- Build palliative pathways: radiotherapy for bleeding, nephrostomy where appropriate, analgesia and early involvement of palliative care.
- Record outcomes. Prospective institutional databases are the only way to produce the Nigerian figures we currently lack.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Painless visible haematuria in an adult is bladder cancer until proven otherwise and requires cystoscopy and upper tract imaging, even in patients on anticoagulants or with schistosomiasis.`,
    `More than 90% of bladder cancers in high-income countries are urothelial carcinomas; in schistosomiasis-endemic areas squamous cell carcinoma forms a larger share and presents younger and later.`,
    `Tobacco smoking is the most important modifiable risk factor; occupational aromatic amines, Schistosoma haematobium, cyclophosphamide and pelvic radiation are other important causes.`,
    `The key division is between non-muscle-invasive disease (Ta, T1, CIS) and muscle-invasive disease (T2 or deeper), because their behaviour and treatment differ fundamentally.`,
    `TURBT is both diagnostic and therapeutic; detrusor muscle must be present in the specimen to exclude muscle invasion, and the base should be sent separately.`,
    `A second resection within about 2–6 weeks is indicated for T1 tumours, high-grade tumours, incomplete resections and specimens without muscle.`,
    `A single immediate instillation of chemotherapy reduces recurrence of low-risk tumours but must never be given after perforation or with heavy bleeding.`,
    `BCG induction plus maintenance is the treatment of choice for high-risk NMIBC and the only intravesical therapy that reduces progression; maintenance is essential.`,
    `BCG-unresponsive high-risk disease is best treated by radical cystectomy in fit patients.`,
    `Cisplatin-based neoadjuvant chemotherapy before radical cystectomy gives an absolute survival benefit of about 5% at 5 years in muscle-invasive urothelial carcinoma.`,
    `Radical cystectomy always includes bilateral pelvic lymphadenectomy; extended dissection has not shown a survival advantage over a standard template in randomised trials.`,
    `Ileal and colonic urinary diversions cause hyperchloraemic metabolic acidosis, and loss of terminal ileum causes vitamin B12 deficiency; both must be monitored.`,
    `Trimodality therapy (maximal TURBT plus chemoradiotherapy) is a valid alternative to cystectomy in well-selected patients with solitary T2 tumours, no hydronephrosis and no extensive CIS.`,
  ],

  examTips: [
    `When asked to investigate haematuria, always name three pillars: urine tests (including cytology), upper tract imaging (CT urography) and cystoscopy; omitting cystoscopy is a fail.`,
    `Know the TNM T categories exactly, including T2a versus T2b, T3a versus T3b, and that common iliac nodes are N3 rather than M1.`,
    `In a viva on NMIBC, start with risk stratification before naming a treatment; examiners want to hear that treatment is risk-adapted.`,
    `Be ready to list the contraindications to an immediate post-TURBT instillation and to intravesical BCG, and the management of BCG sepsis with triple antituberculous therapy without pyrazinamide.`,
    `For fellowship candidates, quote the evidence: SWOG 8710 and the ABC meta-analysis for neoadjuvant chemotherapy, BC2001 for chemoradiation, CheckMate 274 for adjuvant nivolumab, and the SWOG maintenance BCG trial.`,
    `When describing urinary diversion, compare at least three options with their advantages, disadvantages and contraindications, and explain the metabolic consequences.`,
    `In the Nigerian context, discuss schistosomiasis-associated squamous cell carcinoma and the practical barriers to care; examiners expect local relevance.`,
  ],

  clinicalPearls: [
    `A pathology report of "T1 high grade, no muscle seen" means the tumour may be muscle-invasive; the next step is a second resection, not BCG.`,
    `Haematuria that stops after antibiotics has not been explained; cystoscopy is still needed if infection was not proven by culture.`,
    `Image the bladder before TURBT when invasion is suspected; post-resection oedema makes CT and MRI overstage the tumour.`,
    `For a tumour on the lateral wall, ask for an obturator nerve block or full muscle relaxation; the obturator jerk is a common cause of perforation.`,
    `Cystitis symptoms during BCG are expected; fever above 38.5 °C lasting more than 48 hours is not, and should prompt suspension of BCG and assessment for systemic infection.`,
    `Positive cytology with a normal bladder means CIS somewhere: random bladder biopsies, prostatic urethral biopsies and upper tract evaluation are needed.`,
    `Before instilling formalin for intractable haematuria, perform a cystogram; reflux of formalin to the kidneys can cause papillary necrosis and renal failure.`,
    `A patient with a neobladder who becomes confused, drowsy and acidotic may have chronic hyperchloraemic acidosis or retention with reabsorption; check blood gases and drain the reservoir.`,
  ],

  commonMistakes: [
    `Treating painless haematuria repeatedly with antibiotics or antischistosomal drugs without cystoscopy, losing months while the tumour invades.`,
    `Resecting only the exophytic part of a tumour and failing to include detrusor muscle, so that the stage is unknown and the patient is undertreated.`,
    `Giving an immediate post-TURBT instillation after a perforation or during heavy bleeding, causing extravasation and severe pelvic complications.`,
    `Stopping BCG after induction alone, or abandoning it for expected mild cystitis symptoms, so that the benefit against progression is lost.`,
    `Continuing repeated courses of BCG in BCG-unresponsive high-risk disease instead of offering timely cystectomy.`,
    `Delaying radical cystectomy for months after diagnosis of MIBC, or giving carboplatin instead of cisplatin as neoadjuvant chemotherapy.`,
    `Omitting pelvic lymphadenectomy at cystectomy, or failing to monitor acid-base status, renal function and vitamin B12 after urinary diversion.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA (eds). Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
    `Gontero P, Birtle A, Capoun O, et al. EAU Guidelines on Non-muscle-invasive Bladder Cancer (TaT1 and CIS). Arnhem: EAU Guidelines Office; updated annually.`,
    `EAU Guidelines Panel on Muscle-invasive and Metastatic Bladder Cancer. EAU Guidelines on Muscle-invasive and Metastatic Bladder Cancer. Arnhem: EAU Guidelines Office; updated annually.`,
    `Chang SS, Boorjian SA, Chou R, et al. Diagnosis and treatment of non-muscle invasive bladder cancer: AUA/SUO guideline. J Urol. 2016;196(4):1021–1029.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
    `Sylvester RJ, van der Meijden APM, Oosterlinck W, et al. Predicting recurrence and progression in individual patients with stage Ta T1 bladder cancer using EORTC risk tables. Eur Urol. 2006;49(3):466–477.`,
    `Lamm DL, Blumenstein BA, Crissman JD, et al. Maintenance bacillus Calmette-Guérin immunotherapy for recurrent Ta, T1 and carcinoma in situ transitional cell carcinoma of the bladder: a randomized Southwest Oncology Group study. J Urol. 2000;163(4):1124–1129.`,
    `Sylvester RJ, Oosterlinck W, Holmang S, et al. Systematic review and individual patient data meta-analysis of randomized trials comparing a single immediate instillation of chemotherapy after transurethral resection with transurethral resection alone in patients with stage pTa–pT1 urothelial carcinoma of the bladder. Eur Urol. 2016;69(2):231–244.`,
    `Grossman HB, Natale RB, Tangen CM, et al. Neoadjuvant chemotherapy plus cystectomy compared with cystectomy alone for locally advanced bladder cancer. N Engl J Med. 2003;349(9):859–866.`,
    `Advanced Bladder Cancer (ABC) Meta-analysis Collaboration. Neoadjuvant chemotherapy in invasive bladder cancer: update of a systematic review and meta-analysis of individual patient data. Eur Urol. 2005;48(2):202–206.`,
    `James ND, Hussain SA, Hall E, et al. Radiotherapy with or without chemotherapy in muscle-invasive bladder cancer. N Engl J Med. 2012;366(16):1477–1488.`,
    `Bajorin DF, Witjes JA, Gschwend JE, et al. Adjuvant nivolumab versus placebo in muscle-invasive urothelial carcinoma. N Engl J Med. 2021;384(22):2102–2114.`,
    `Stein JP, Lieskovsky G, Cote R, et al. Radical cystectomy in the treatment of invasive bladder cancer: long-term results in 1,054 patients. J Clin Oncol. 2001;19(3):666–675.`,
    `Gschwend JE, Heck MM, Lehmann J, et al. Extended versus limited lymph node dissection in bladder cancer patients undergoing radical cystectomy: survival results from a prospective, randomized trial. Eur Urol. 2019;75(4):604–611.`,
    `Mostafa MH, Sheweita SA, O'Connor PJ. Relationship between schistosomiasis and bladder cancer. Clin Microbiol Rev. 1999;12(1):97–111.`,
    `Powles T, Catto JWF, Galsky MD, et al. Perioperative durvalumab with neoadjuvant chemotherapy in operable bladder cancer (NIAGARA). N Engl J Med. 2024;391(19):1773–1786.`,
    `Powles T, Valderrama BP, Gupta S, et al. Enfortumab vedotin and pembrolizumab in untreated advanced urothelial cancer (EV-302). N Engl J Med. 2024;390(10):875–888.`,
    `Lerner SP, Tangen C, Svatek RS, et al. Standard or extended lymphadenectomy for muscle-invasive bladder cancer (SWOG S1011). N Engl J Med. 2024.`,
    `Barocas DA, Boorjian SA, Alvarez RD, et al. Microhematuria: AUA/SUFU guideline. J Urol. 2020;204(4):778–786.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old retired tyre-factory worker who has smoked 30 pack-years presents with three episodes of painless visible haematuria over two months. Each settled after a course of ciprofloxacin from a pharmacy. Urine culture now shows no growth. Examination is normal. What is the most appropriate next step?`,
      options: [
        `Reassure him and repeat urinalysis in three months`,
        `Prescribe a longer course of antibiotics for chronic cystitis`,
        `Arrange CT urography and cystoscopy`,
        `Request a serum PSA and treat as benign prostatic enlargement if normal`,
        `Give praziquantel empirically and review in six weeks`,
      ],
      correctAnswer: 2,
      explanation: `Painless visible haematuria in an older smoker with occupational exposure to aromatic amines is bladder cancer until proven otherwise, and haematuria settling after antibiotics proves nothing when culture is sterile. He needs upper tract imaging (CT urography) and cystoscopy. Reassurance and repeated antibiotics delay diagnosis. A normal PSA does not explain haematuria, and benign prostatic enlargement is a diagnosis of exclusion. Empirical praziquantel without evidence of schistosomiasis is inappropriate and would not exclude a tumour.`,
    },
    {
      id: 'q2',
      question: `After TURBT of a 2.5 cm solitary papillary tumour, the pathology report reads: "High-grade papillary urothelial carcinoma invading the lamina propria. No muscularis propria identified in the specimen." CT shows no nodal disease. What is the most appropriate next step?`,
      options: [
        `Repeat TURBT within about 2–6 weeks`,
        `Start a six-week induction course of BCG immediately`,
        `Proceed directly to radical cystectomy`,
        `Arrange flexible cystoscopy surveillance at three months only`,
        `Refer for chemoradiotherapy`,
      ],
      correctAnswer: 0,
      explanation: `This is a high-grade T1 tumour with no detrusor in the specimen, so muscle invasion has not been excluded. A second resection is mandatory; it finds residual tumour in many patients and upstages some to muscle-invasive disease, changing treatment. BCG before re-resection risks treating undiagnosed T2 disease. Immediate cystectomy may be over-treatment until the stage is established. Surveillance alone is inadequate for high-grade T1 disease, and chemoradiotherapy is a treatment for muscle-invasive disease.`,
    },
    {
      id: 'q3',
      question: `During TURBT of a 3 cm tumour on the left lateral wall under spinal anaesthesia, the patient's left thigh suddenly adducts as the loop is activated, and perivesical fat becomes visible through the resection bed. The abdomen remains soft. Which measure would most likely have prevented this complication?`,
      options: [
        `Using pure coagulation current throughout the resection`,
        `Fully distending the bladder before resecting`,
        `Converting to a suprapubic open resection from the start`,
        `Giving an immediate instillation of mitomycin C before resection`,
        `Performing an obturator nerve block or using general anaesthesia with muscle relaxation`,
      ],
      correctAnswer: 4,
      explanation: `Stimulation of the obturator nerve, which runs close to the lateral bladder wall, causes adductor contraction (the obturator jerk) and drives the loop through the wall. An obturator block or general anaesthesia with neuromuscular blockade prevents it, as do low bladder filling and short bursts of current. Over-distension thins the wall and increases perforation risk. Coagulation current still stimulates the nerve. Open resection is unnecessary, and pre-resection instillation of mitomycin has no protective role and is contraindicated if perforation follows.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man has a 1.5 cm solitary papillary tumour resected completely. Pathology shows low-grade Ta urothelial carcinoma with no CIS. There was no perforation and minimal bleeding. Which adjuvant treatment is most appropriate?`,
      options: [
        `BCG induction followed by three years of maintenance`,
        `A single intravesical instillation of mitomycin C within 24 hours of resection`,
        `Four cycles of systemic gemcitabine and cisplatin`,
        `Radical cystectomy`,
        `External beam radiotherapy to the bladder`,
      ],
      correctAnswer: 1,
      explanation: `A primary, solitary, low-grade Ta tumour under 3 cm without CIS is low risk. Its main threat is recurrence, which a single immediate instillation of chemotherapy reduces substantially; no further intravesical therapy is needed. BCG maintenance is reserved for high-risk disease because of its toxicity. Systemic chemotherapy, cystectomy and radiotherapy are treatments for muscle-invasive or very high-risk disease and would be gross over-treatment of a tumour that rarely progresses.`,
    },
    {
      id: 'q5',
      question: `A 66-year-old woman has a high-grade T1 tumour with extensive CIS confirmed on re-resection, with detrusor present and free of tumour. She is fit and has no metastases on CT. She wants to keep her bladder if it is safe. What is the most appropriate standard treatment?`,
      options: [
        `A single instillation of mitomycin C and cystoscopy at three months`,
        `Six weekly instillations of epirubicin without maintenance`,
        `Chemoradiotherapy with fluorouracil and mitomycin`,
        `BCG induction and maintenance, with early cystectomy discussed as an alternative`,
        `Systemic pembrolizumab as first-line therapy`,
      ],
      correctAnswer: 3,
      explanation: `T1 high-grade disease with CIS is high or very high risk, with a substantial risk of progression. Full-dose BCG induction and maintenance is standard bladder-preserving treatment, while immediate cystectomy should be discussed because guidelines offer it for very high-risk disease. A single chemotherapy instillation or a short chemotherapy course does not reduce progression. Chemoradiotherapy is for muscle-invasive disease. Pembrolizumab is reserved for selected BCG-unresponsive disease, not first-line therapy.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old man on BCG maintenance develops a fever of 39.8 °C, rigors and hypotension six hours after an instillation that followed a difficult, bloody catheterisation. Blood cultures are taken. In addition to resuscitation and broad-spectrum antibiotics, which treatment is most appropriate?`,
      options: [
        `Isoniazid, rifampicin and ethambutol with corticosteroids, and permanent cessation of BCG`,
        `Isoniazid, rifampicin, ethambutol and pyrazinamide for six months`,
        `Paracetamol and continuation of BCG at a reduced dose`,
        `Oxybutynin and postponement of the next instillation by one week`,
        `Intravesical mitomycin C at the next scheduled visit`,
      ],
      correctAnswer: 0,
      explanation: `High fever, rigors and hypotension after a traumatic instillation indicate BCG sepsis. Treatment is resuscitation with isoniazid, rifampicin and ethambutol, high-dose corticosteroids, and BCG must never be given again. Mycobacterium bovis is inherently resistant to pyrazinamide, so a standard four-drug antituberculous regimen is wrong. Continuing BCG or treating symptomatically ignores a life-threatening reaction. Anticholinergics treat local cystitis only. Switching to mitomycin is irrelevant to the acute emergency.`,
    },
    {
      id: 'q7',
      question: `A 61-year-old man has muscle-invasive urothelial carcinoma (cT2N0M0). His performance status is 0, creatinine clearance 85 mL/min, and hearing and cardiac function are normal. Which management offers the best chance of long-term survival?`,
      options: [
        `Radical cystectomy alone, performed as soon as possible`,
        `Repeated TURBT every three months`,
        `Cisplatin-based neoadjuvant chemotherapy followed by radical cystectomy with pelvic lymphadenectomy`,
        `Carboplatin-based neoadjuvant chemotherapy followed by radical cystectomy`,
        `Intravesical BCG induction and maintenance`,
      ],
      correctAnswer: 2,
      explanation: `He is cisplatin-eligible, so neoadjuvant cisplatin-based chemotherapy (gemcitabine and cisplatin or dose-dense MVAC) followed by cystectomy and lymphadenectomy is standard; SWOG 8710 and the ABC meta-analysis show an absolute survival benefit of about 5% at 5 years. Cystectomy alone is acceptable only when cisplatin cannot be given. Carboplatin has not shown equivalent benefit in the neoadjuvant setting. Repeated TURBT and BCG are inadequate for muscle-invasive disease.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old man with MIBC is being assessed for neoadjuvant chemotherapy. Which finding most clearly makes him ineligible for cisplatin?`,
      options: [
        `Age over 65 years`,
        `Controlled hypertension on amlodipine`,
        `Haemoglobin of 11 g/dL`,
        `Previous smoking history of 40 pack-years`,
        `Creatinine clearance of 42 mL/min`,
      ],
      correctAnswer: 4,
      explanation: `Accepted cisplatin-ineligibility criteria include creatinine clearance below about 60 mL/min, performance status of 2 or worse, significant hearing loss or neuropathy, and class III heart failure. A clearance of 42 mL/min therefore excludes cisplatin. Age alone is not a criterion. Controlled hypertension does not preclude cisplatin. Mild anaemia can be corrected and is not an exclusion. Smoking history increases surgical risk but does not determine cisplatin eligibility.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old farmer from an area endemic for urinary schistosomiasis presents with a long history of terminal haematuria and dysuria. A plain X-ray shows a calcified bladder outline, and cystoscopy reveals a bulky tumour on the posterior wall. What is the most likely histological type?`,
      options: [
        `Urothelial carcinoma`,
        `Squamous cell carcinoma`,
        `Adenocarcinoma`,
        `Small cell carcinoma`,
        `Embryonal rhabdomyosarcoma`,
      ],
      correctAnswer: 1,
      explanation: `Chronic Schistosoma haematobium infection causes granulomatous inflammation, squamous metaplasia and nitrosamine exposure, and is classically associated with squamous cell carcinoma in younger adults, often with a calcified bladder wall and a bulky posterior or trigonal tumour. Urothelial carcinoma predominates elsewhere but is less likely in this setting. Adenocarcinoma is associated with the urachus and exstrophy. Small cell carcinoma is rare. Rhabdomyosarcoma is a childhood tumour.`,
    },
    {
      id: 'q10',
      question: `A 64-year-old man completed adequate BCG induction and two maintenance courses for high-grade T1 disease with CIS. At the nine-month cystoscopy, biopsies show persistent CIS and a new high-grade T1 tumour. CT shows no metastases and he is fit. What is the most appropriate management?`,
      options: [
        `A further six-week course of BCG`,
        `Switch to intravesical mitomycin C maintenance`,
        `Surveillance cystoscopy every three months`,
        `Radical cystectomy with pelvic lymphadenectomy`,
        `Partial cystectomy of the tumour-bearing area`,
      ],
      correctAnswer: 3,
      explanation: `Persistent high-grade disease after adequate BCG defines BCG-unresponsive disease; further BCG is unlikely to work, and delaying radical treatment risks progression to muscle invasion and metastasis. In a fit patient, radical cystectomy is the standard of care. Mitomycin and surveillance are inadequate for this risk. Partial cystectomy is contraindicated when there is CIS, because the whole urothelium is affected. Bladder-sparing salvage agents are reserved for patients unfit for or refusing cystectomy.`,
    },
    {
      id: 'q11',
      question: `A 59-year-old man is to undergo radical cystectomy for cT2N0 urothelial carcinoma. He has an eGFR of 30 mL/min/1.73 m2, type 2 diabetes and poor manual dexterity after a stroke. Tumour is present at the bladder neck. Which urinary diversion is most appropriate?`,
      options: [
        `Orthotopic ileal neobladder`,
        `Ileal conduit`,
        `Indiana continent cutaneous pouch`,
        `Ureterosigmoidostomy`,
        `Mainz I continent pouch with appendiceal stoma`,
      ],
      correctAnswer: 1,
      explanation: `Impaired renal function, poor dexterity and tumour at the bladder neck all argue against any continent reservoir. An ileal conduit is the safest choice: urine passes quickly, so metabolic problems are least, and no self-catheterisation is needed. A neobladder needs good renal function, a tumour-free urethra and the ability to self-catheterise. Continent cutaneous pouches need reliable catheterisation and adequate renal function. Ureterosigmoidostomy causes acidosis, pyelonephritis and colonic cancer, and is worst with renal impairment.`,
    },
    {
      id: 'q12',
      question: `Two years after cystectomy and an orthotopic ileal neobladder, a 63-year-old man complains of fatigue and weakness. Arterial blood gas shows pH 7.30, bicarbonate 16 mmol/L and chloride 114 mmol/L, with normal potassium. What is the most likely metabolic disturbance?`,
      options: [
        `Hyponatraemic, hypochloraemic, hyperkalaemic acidosis`,
        `Hypochloraemic metabolic alkalosis`,
        `Respiratory acidosis`,
        `Lactic acidosis from bowel ischaemia`,
        `Hyperchloraemic metabolic acidosis`,
      ],
      correctAnswer: 4,
      explanation: `Ileal and colonic reservoirs reabsorb ammonium and chloride and secrete bicarbonate, producing hyperchloraemic (normal anion gap) metabolic acidosis, which is commoner with neobladders because urine is stored longer. The low bicarbonate with high chloride fits this. Hyponatraemic, hypochloraemic, hyperkalaemic acidosis is the jejunal conduit pattern. Metabolic alkalosis and respiratory acidosis do not fit the gases. Lactic acidosis would have a raised anion gap and an acute illness. Treatment is oral sodium bicarbonate.`,
    },
    {
      id: 'q13',
      question: `A 71-year-old man has a solitary 3 cm cT2N0 urothelial tumour, completely resected at TURBT, with no hydronephrosis, no CIS and good bladder function. He declines cystectomy. Radiotherapy is available. What is the most appropriate curative alternative?`,
      options: [
        `Maximal TURBT followed by radiotherapy with concurrent radiosensitising chemotherapy`,
        `Intravesical BCG induction and maintenance`,
        `Radiotherapy alone without further cystoscopic assessment`,
        `Partial cystectomy with lymphadenectomy`,
        `Systemic gemcitabine and cisplatin alone`,
      ],
      correctAnswer: 0,
      explanation: `He is an ideal candidate for trimodality therapy: solitary T2 tumour, complete resection, no hydronephrosis and no CIS. BC2001 showed that concurrent chemotherapy (fluorouracil and mitomycin) improves locoregional control over radiotherapy alone, and response must be assessed by cystoscopy with salvage cystectomy available. BCG does not treat muscle-invasive disease. Radiotherapy alone gives poorer control. Partial cystectomy suits only a few dome tumours and is not the standard bladder-sparing alternative. Chemotherapy alone does not control the primary tumour reliably.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old woman with a bladder tumour has a CT scan before TURBT. It reports a 4 cm tumour of the right lateral wall with a single 1.5 cm enlarged right obturator node and a 2 cm enlarged left common iliac node. There are no distant metastases. What is her N stage?`,
      options: [
        `N0`,
        `N1`,
        `N2`,
        `N3`,
        `M1a`,
      ],
      correctAnswer: 3,
      explanation: `In the eighth edition TNM classification, metastasis to common iliac nodes is N3 regardless of the number of nodes in the true pelvis. N1 is a single node in the true pelvis, and N2 is multiple true pelvic nodes; neither describes common iliac involvement. Common iliac nodes are regional rather than distant, so this is not M1a, which refers to non-regional nodes such as para-aortic nodes. N0 would require no nodal involvement.`,
    },
    {
      id: 'q15',
      question: `A 65-year-old man has urine cytology reported as positive for high-grade urothelial carcinoma on two occasions. Flexible cystoscopy shows only a patchy red velvety area on the posterior wall. CT urography is normal. What is the most appropriate next step?`,
      options: [
        `Repeat cytology in six months`,
        `Start a single instillation of mitomycin C`,
        `Rigid cystoscopy under anaesthesia with biopsies of the red area, random bladder biopsies and prostatic urethral biopsies`,
        `Proceed to radical cystectomy without biopsy`,
        `Commence intravesical BCG without histological confirmation`,
      ],
      correctAnswer: 2,
      explanation: `Positive cytology with a flat red area strongly suggests carcinoma in situ. Histological confirmation and mapping are needed: biopsies of the abnormal area, random bladder biopsies and prostatic urethral biopsies in men, because CIS is often multifocal and may involve the prostatic urethra. Waiting six months risks progression. A single mitomycin instillation does not treat CIS. Cystectomy or BCG without histology is premature, since the extent of disease determines the treatment.`,
    },
    {
      id: 'q16',
      question: `An 80-year-old man with metastatic bladder cancer is admitted with clot retention and haemoglobin 6.5 g/dL despite a three-way catheter and irrigation. Cystoscopic clot evacuation and diathermy have failed twice. Interventional radiology is unavailable. Before considering formalin instillation, which investigation is essential?`,
      options: [
        `Bone scan`,
        `Serum PSA`,
        `Renal ultrasound`,
        `Urine cytology`,
        `Cystogram to exclude vesicoureteric reflux`,
      ],
      correctAnswer: 4,
      explanation: `Formalin is a highly effective but toxic haemostatic agent; if it refluxes up the ureters it causes papillary necrosis, ureteric fibrosis and renal failure. A cystogram must exclude vesicoureteric reflux before instillation, and some surgeons occlude the ureters with balloon catheters if reflux is present. Bone scan, PSA and cytology do not change the immediate management of bleeding. Renal ultrasound shows hydronephrosis but does not demonstrate reflux reliably.`,
    },
    {
      id: 'q17',
      question: `A 4-year-old boy presents with urinary retention and haematuria. Ultrasound shows a lobulated, grape-like mass at the bladder base, and biopsy is planned. What is the most likely diagnosis?`,
      options: [
        `Embryonal rhabdomyosarcoma`,
        `Urothelial carcinoma`,
        `Squamous cell carcinoma`,
        `Urachal adenocarcinoma`,
        `Neuroblastoma`,
      ],
      correctAnswer: 0,
      explanation: `Embryonal rhabdomyosarcoma (sarcoma botryoides) is the commonest bladder malignancy in young children, classically a grape-like mass at the bladder base or prostate causing retention and haematuria. It is treated with multi-agent chemotherapy, then surgery and radiotherapy aimed at bladder preservation. Urothelial carcinoma is rare in children and usually low grade. Squamous cell carcinoma and urachal adenocarcinoma are adult tumours. Neuroblastoma arises from the adrenal or sympathetic chain, not within the bladder.`,
    },
    {
      id: 'q18',
      question: `A 55-year-old woman has a solitary adenocarcinoma at the bladder dome extending towards the umbilicus. Colonoscopy and gynaecological examination are normal. Imaging shows no metastases. What is the most appropriate surgical treatment?`,
      options: [
        `TURBT followed by intravesical BCG`,
        `Radical cystectomy with orthotopic neobladder`,
        `Partial cystectomy with en bloc excision of the urachus and umbilicus and pelvic lymphadenectomy`,
        `Radiotherapy alone`,
        `TURBT followed by a single instillation of mitomycin C`,
      ],
      correctAnswer: 2,
      explanation: `A dome adenocarcinoma extending towards the umbilicus, with secondary spread excluded, is a urachal carcinoma. The standard treatment is partial cystectomy with en bloc removal of the urachal remnant and umbilicus, with pelvic lymphadenectomy; it removes the whole tract along which the tumour spreads. Transurethral treatments cannot clear the extravesical urachal component. Radical cystectomy is usually unnecessary for a dome tumour without other bladder disease. Adenocarcinoma responds poorly to radiotherapy.`,
    },
    {
      id: 'q19',
      question: `Final pathology after neoadjuvant gemcitabine and cisplatin and radical cystectomy in a 62-year-old man shows residual pT3a urothelial carcinoma with two positive pelvic nodes and clear margins. He has recovered well. Which further treatment has randomised evidence of improved disease-free survival?`,
      options: [
        `Intravesical BCG to the urethra`,
        `Adjuvant carboplatin monotherapy`,
        `Pelvic radiotherapy alone for all patients`,
        `Adjuvant nivolumab for one year`,
        `Observation only, because further treatment has no proven benefit`,
      ],
      correctAnswer: 3,
      explanation: `CheckMate 274 showed that adjuvant nivolumab for one year improved disease-free survival in high-risk muscle-invasive urothelial carcinoma after radical surgery, including patients with residual invasive disease after neoadjuvant cisplatin. Observation ignores this evidence. Carboplatin monotherapy has no proven adjuvant benefit. Pelvic radiotherapy is used selectively, for example with positive margins, not routinely. BCG has no role after cystectomy for this indication.`,
    },
    {
      id: 'q20',
      question: `A 67-year-old woman underwent TURBT of a 2 cm dome tumour. In recovery she develops abdominal distension, shoulder tip pain and generalised guarding. The resection had been deep, and irrigation return was poor towards the end. What is the most likely diagnosis and appropriate management?`,
      options: [
        `Extraperitoneal perforation; catheter drainage for 5–7 days`,
        `Intraperitoneal perforation; surgical repair by laparotomy or laparoscopy`,
        `TUR syndrome; hypertonic saline infusion`,
        `Clot retention; bladder washout through a three-way catheter`,
        `Paralytic ileus; nasogastric decompression only`,
      ],
      correctAnswer: 1,
      explanation: `Dome tumours lie under the peritoneum, and a deep resection there with poor irrigation return, abdominal distension, shoulder tip pain and peritonism indicates intraperitoneal perforation with fluid in the peritoneal cavity. Standard management is surgical repair. Extraperitoneal perforations, usually lateral or anterior, are managed by catheter drainage, but this patient has peritoneal signs. TUR syndrome causes confusion and hyponatraemia rather than peritonism. Clot retention and ileus do not explain guarding immediately after surgery.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man starts weekly intravesical BCG induction. After the second instillation he reports frequency, urgency and mild dysuria lasting about 24 hours, with no fever. Urine culture is negative. What is the most appropriate management?`,
      options: [
        `Stop BCG permanently and change to mitomycin C`,
        `Start isoniazid, rifampicin and ethambutol for six months`,
        `Arrange immediate radical cystectomy`,
        `Reassure, give symptomatic treatment and continue BCG`,
        `Admit for intravenous antibiotics and corticosteroids`,
      ],
      correctAnswer: 3,
      explanation: `Mild local cystitis symptoms lasting under 48 hours without fever are expected with BCG and reflect the immune response that makes it work. Analgesics or anticholinergics and reassurance are enough, and treatment continues. Stopping BCG would sacrifice its benefit against progression. Antituberculous therapy is for persistent or systemic reactions. Cystectomy is not indicated for side effects. Admission with intravenous treatment is reserved for systemic infection or sepsis.`,
    },
    {
      id: 'q22',
      question: `A 57-year-old man is planned for radical cystoprostatectomy for MIBC. Regarding pelvic lymphadenectomy, which statement best reflects current evidence?`,
      options: [
        `At least a standard bilateral dissection is recommended; randomised trials have not shown a survival advantage for extended dissection`,
        `Lymphadenectomy can be omitted if preoperative CT shows no enlarged nodes`,
        `Only the obturator nodes on the side of the tumour need to be removed`,
        `Extended dissection to the renal hilum is mandatory in all patients`,
        `Lymphadenectomy is purely for staging and has no therapeutic value`,
      ],
      correctAnswer: 0,
      explanation: `Bilateral pelvic lymphadenectomy is an integral part of radical cystectomy. The LEA trial and SWOG S1011 found no significant survival advantage for extended over standard templates, so at least a standard bilateral dissection is recommended. CT misses micrometastases, so a normal scan does not justify omission. Bladder lymphatic drainage is often bilateral, so unilateral obturator sampling is inadequate. Dissection to the renal hilum is not standard. Retrospective data suggest some therapeutic value in limited nodal disease.`,
    },
    {
      id: 'q23',
      question: `Four years after cystectomy with an orthotopic neobladder fashioned from about 50 cm of terminal ileum, a 69-year-old woman presents with tiredness, glossitis and numbness of the feet. Haemoglobin is 8.9 g/dL with a mean cell volume of 112 fL. What is the most appropriate treatment?`,
      options: [
        `Oral ferrous sulphate`,
        `Oral folic acid alone`,
        `Blood transfusion and observation`,
        `Oral sodium bicarbonate`,
        `Intramuscular hydroxocobalamin`,
      ],
      correctAnswer: 4,
      explanation: `Resection of terminal ileum, the site of vitamin B12 absorption, causes B12 deficiency years later because liver stores last several years. Macrocytic anaemia, glossitis and neuropathy fit, and treatment is intramuscular hydroxocobalamin, with lifelong monitoring. Iron treats microcytic anaemia. Folic acid alone may improve the blood count but can worsen neurological damage in B12 deficiency. Transfusion does not correct the cause. Bicarbonate treats acidosis, not anaemia.`,
    },
    {
      id: 'q24',
      question: `A 54-year-old man has a 4 cm solid sessile tumour on the right lateral wall seen at flexible cystoscopy. CT urography shows mild right hydronephrosis. TURBT is scheduled for next week. Multiparametric MRI is available. When should staging imaging of the bladder ideally be performed?`,
      options: [
        `Two weeks after TURBT, once haematuria has settled`,
        `Only if TURBT histology shows muscle invasion`,
        `Before TURBT, because post-resection changes cause overstaging`,
        `Only after radical cystectomy, for pathological correlation`,
        `Imaging is unnecessary because bimanual examination is sufficient`,
      ],
      correctAnswer: 2,
      explanation: `A solid sessile tumour with hydronephrosis is probably muscle-invasive. Bladder MRI or CT is most accurate before TURBT, because resection causes oedema, inflammation and wall thickening that mimic invasion and lead to overstaging. Waiting for histology delays staging and leaves imaging to be read through post-resection change. Imaging after cystectomy cannot guide treatment. Bimanual examination complements imaging but cannot assess nodes or subtle extravesical extension.`,
    },
    {
      id: 'q25',
      question: `In a district hospital without radiotherapy, a 60-year-old man has a 2 cm low-grade papillary bladder tumour resected completely. Mitomycin C is available but BCG is not. He lives far from the hospital. Which plan best balances oncological principles and local resources?`,
      options: [
        `No adjuvant treatment and no follow-up, since low-grade tumours never progress`,
        `A single immediate instillation of mitomycin C if safe, with cystoscopy at three months and a clear follow-up plan`,
        `Radical cystectomy to avoid the need for surveillance`,
        `Systemic gemcitabine and cisplatin to prevent recurrence`,
        `Referral for BCG maintenance at a distant centre for three years`,
      ],
      correctAnswer: 1,
      explanation: `A completely resected small low-grade papillary tumour is low or intermediate risk. A single immediate instillation of mitomycin C reduces recurrence cheaply, and cystoscopy at three months then on a defined schedule detects recurrence while it can still be resected. Low-grade tumours recur often and occasionally progress, so abandoning follow-up is unsafe. Cystectomy and systemic chemotherapy are gross over-treatment. Three years of BCG is for high-risk disease and would add toxicity, cost and travel without justified benefit.`,
    },
  ],
};

export default article;
