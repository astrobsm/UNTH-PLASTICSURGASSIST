import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Cancer of the Prostate: Diagnosis, Staging and Management`,

  overview: `Cancer of the prostate is the commonest cancer of men in Nigeria and in most of sub-Saharan Africa, and one of the commonest reasons an elderly man is admitted to a surgical or urology ward in a Nigerian teaching hospital. The typical patient seen at UNTH is not the asymptomatic man with a slightly raised PSA who dominates Western textbooks. He is a man in his late sixties or seventies who has had lower urinary tract symptoms for months or years, who has often been treated elsewhere for "prostate enlargement" or "infection", and who now presents with acute urinary retention, bone pain, anaemia, weight loss, swollen legs, renal failure from ureteric obstruction or paralysis from spinal cord compression. By the time he reaches the surgeon the cancer is frequently locally advanced or metastatic, and the aims of care have shifted from cure to control.

This lecture covers the whole disease, because the surgeon in a general hospital will meet every stage of it. The final-year student must be able to take a focused history, perform and interpret a digital rectal examination, request and interpret a PSA, describe how the diagnosis is confirmed, and outline the treatment options for localised and advanced disease. The house officer must be able to recognise and start the management of the emergencies: acute retention, obstructive uropathy, metastatic spinal cord compression, hypercalcaemia and the testosterone flare. The junior resident preparing for the membership examinations of the West African College of Surgeons or the National Postgraduate Medical College needs, in addition, the applied zonal anatomy, the molecular basis of androgen dependence, the ISUP grade groups, the TNM classification and risk groups, the evidence from the landmark screening and treatment trials, and the principles of radical prostatectomy, radiotherapy and systemic therapy.

The lecture begins with definitions and the size of the problem, then revises anatomy and physiology, pathology and grading, and natural history. It sets out the clinical features, the role and limits of PSA, imaging and biopsy, and then staging and risk stratification. Management is taken in stages: localised disease, locally advanced disease and biochemical recurrence, metastatic hormone-sensitive disease and castration-resistant disease. Emergencies and complications are given their own section because they are where junior doctors make the decisions that matter most. The lecture closes with follow-up, prognosis, special groups and practice in resource-limited settings, where bilateral orchidectomy remains one of the most useful operations a general surgeon can perform.`,

  learningObjectives: [
    'Describe the epidemiology of prostate cancer globally and in West Africa, including the established risk factors and why men of African ancestry carry a higher burden.',
    'Relate the zonal anatomy, venous and lymphatic drainage and neurovascular relations of the prostate to the clinical features, spread and surgical treatment of prostate cancer.',
    'Explain the Gleason system and ISUP grade groups, the TNM classification and the EAU and NCCN risk groups, and use them to plan management.',
    'Interpret PSA results, including age, density, free-to-total ratio and the causes of false-positive and false-negative results, and describe the place of multiparametric MRI, PI-RADS and biopsy in diagnosis.',
    'Outline evidence-based options for localised disease (active surveillance, watchful waiting, radical prostatectomy and radiotherapy) and their main complications.',
    'Describe androgen deprivation therapy, including bilateral orchidectomy, LHRH agonists and antagonists, prevention of testosterone flare and treatment intensification in metastatic disease.',
    'Recognise and initiate management of the emergencies of advanced prostate cancer: urinary retention, obstructive uropathy, metastatic spinal cord compression, hypercalcaemia and bone pain.',
    'Adapt the diagnosis and treatment of prostate cancer to a resource-limited setting without abandoning sound oncological principles.',
  ],

  sections: [
    {
      title: 'Definitions, Epidemiology and Risk Factors',
      content: `Prostate cancer is a malignant neoplasm arising from the epithelium of the prostate gland. More than 95% are **acinar adenocarcinomas** arising from the secretory (luminal) cells of the glands. The term "prostate cancer" in clinical practice almost always means acinar adenocarcinoma, and the grading, staging and treatment described in this lecture apply to it unless stated otherwise.

Several terms recur throughout the lecture and must be used precisely.

- **Clinically significant cancer**: a cancer with the potential to cause symptoms or death within the man's lifetime. Most guidelines define it as ISUP grade group 2 or higher, although definitions vary between studies.
- **Insignificant (indolent) cancer**: a small, low-grade cancer (usually grade group 1) unlikely to cause harm. Many are found at autopsy in men who died of something else.
- **Localised disease**: cancer confined to the prostate (T1–T2, N0, M0).
- **Locally advanced disease**: cancer through the capsule or into the seminal vesicles or adjacent organs (T3–T4) or with regional node involvement (N1), without distant metastases.
- **Metastatic disease**: distant spread (M1), most often to bone.
- **Biochemical recurrence**: a rising PSA after treatment with curative intent, before any clinical or radiological evidence of recurrence.
- **Castration-sensitive (hormone-sensitive) disease**: cancer that responds to lowering of serum testosterone.
- **Castration-resistant prostate cancer (CRPC)**: disease that progresses despite a castrate level of testosterone (below 50 ng/dL, about 1.7 nmol/L).`,
      subsections: [
        {
          title: 'Why the subject matters to the general surgeon',
          content: `In many Nigerian hospitals there are few urologists and fewer oncologists. The general surgeon is often the first specialist to see the patient, the one who performs the biopsy, and the one who carries out the orchidectomy. Knowing when cure is possible, when control is the realistic aim and how to prevent the avoidable catastrophes of advanced disease (paraplegia, renal failure, uncontrolled pain) is therefore core surgical knowledge rather than specialist trivia.`,
        },
        {
          title: 'Global pattern of incidence and mortality',
          content: `Prostate cancer is the second most commonly diagnosed cancer in men worldwide after lung cancer, and among the leading causes of cancer death in men. GLOBOCAN estimates published by the International Agency for Research on Cancer place it as the most commonly diagnosed male cancer in more than half the countries of the world, including Nigeria and most of sub-Saharan Africa.

The pattern of incidence and mortality differs sharply between regions. Recorded incidence is highest in North America, Western Europe, Australia and the Caribbean, where PSA testing is widespread and many low-risk cancers are found. Mortality rates are highest in sub-Saharan Africa and the Caribbean, where testing is limited and men present late. The gap between incidence and mortality is one of the clearest illustrations in oncology of the effect of detection practices on what a cancer registry records.`,
        },
        {
          title: 'The burden in Nigeria and West Africa',
          content: `Population-based cancer registries in Nigeria (such as those in Ibadan and Abuja) consistently record prostate cancer as the leading cancer of men. Hospital series from teaching hospitals across the country, including the south-east, report the same clinical picture again and again: most men present with symptomatic, locally advanced or metastatic disease, often with a very high PSA at diagnosis, and a minority present with localised disease suitable for curative treatment.

Several factors contribute to late presentation.

- Lower urinary tract symptoms are attributed by patients and some health workers to "old age" or benign enlargement.
- Many men first consult patent medicine vendors, herbalists or spiritual healers.
- Out-of-pocket payment makes PSA testing, imaging and biopsy expensive for the family.
- Fear of impotence and of surgery delays acceptance of treatment.
- There is no organised screening programme, and awareness campaigns reach mainly urban, educated men.

Exact Nigerian incidence and mortality figures vary between registries and over time, and should be quoted from the current GLOBOCAN or registry report rather than from memory.`,
        },
        {
          title: 'Established risk factors',
          content: `| Risk factor | Strength of evidence | Comment |
| --- | --- | --- |
| Increasing age | Strong | Rare before 40 years; incidence rises steeply after 50 years |
| African ancestry | Strong | Men of West African ancestry have higher incidence and mortality and are diagnosed younger |
| Family history | Strong | Risk roughly doubles with one affected first-degree relative, higher with several or with diagnosis at a young age |
| Germline BRCA2 mutation | Strong | Associated with earlier, more aggressive disease and poorer outcomes |
| Other germline mutations | Moderate | BRCA1, ATM, CHEK2, HOXB13 and the mismatch repair genes (Lynch syndrome) |
| Obesity | Moderate | Associated with aggressive disease rather than overall incidence |
| Diet high in animal fat, low in vegetables | Weak to moderate | Consistent associations, causation unproven |
| Smoking | Weak | Associated with prostate cancer death rather than incidence |

There is no convincing evidence that benign prostatic hyperplasia, vasectomy or sexual activity causes prostate cancer. BPH and cancer often coexist because both are common in old men, but BPH arises mainly in the transition zone and cancer mainly in the peripheral zone.

### Prevention

The 5-alpha reductase inhibitors finasteride and dutasteride reduced the overall detection of prostate cancer in two large chemoprevention trials (PCPT and REDUCE), mainly by reducing low-grade cancers. They are not licensed for prevention in most countries. Dietary supplements such as selenium and vitamin E did not prevent prostate cancer in the SELECT trial, and vitamin E was associated with a small increase in risk.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy and Physiology',
      content: `The prostate is a fibromuscular and glandular organ about the size of a walnut, weighing 20–25 g in a young adult. It surrounds the first part of the urethra between the bladder neck above and the urogenital diaphragm below. Its base lies against the bladder neck and its apex points downwards towards the external sphincter. Anteriorly it is separated from the pubic symphysis by the retropubic space (of Retzius), which contains the dorsal venous complex. Posteriorly it is separated from the rectum by the rectoprostatic (Denonvilliers) fascia. This posterior relation is why the gland can be felt on rectal examination and why biopsies can be taken through the rectal wall.`,
      subsections: [
        {
          title: 'Zonal anatomy (McNeal)',
          content: `McNeal described the prostate in terms of zones rather than the older "lobes", and the zones explain where diseases arise.

| Zone | Proportion of glandular tissue | Main disease |
| --- | --- | --- |
| Peripheral zone | About 70% | About 70% of cancers; palpable on DRE |
| Transition zone | About 5% in youth, enlarging with age | Benign prostatic hyperplasia; about 20% of cancers |
| Central zone | About 25% | About 5–10% of cancers, often aggressive |
| Anterior fibromuscular stroma | Non-glandular | Rarely involved; anterior tumours are missed by DRE and standard biopsy |

Because most cancers arise in the posterior and lateral peripheral zone, an early cancer may be felt as a hard nodule on DRE before it causes any symptoms, and it usually does not obstruct the urethra until it is large. This is why lower urinary tract symptoms in a man with prostate cancer are often due to coexisting BPH or to advanced local disease.`,
        },
        {
          title: 'Blood supply, nerves and lymphatics',
          content: `- **Arteries**: the inferior vesical and middle rectal branches of the internal iliac artery.
- **Veins**: the prostatic venous plexus drains into the internal iliac veins and communicates freely with the **vertebral venous plexus (Batson plexus)**, which has no valves. Rises in intra-abdominal pressure can reverse flow and carry tumour cells to the lumbar spine and pelvis, explaining the predilection of prostate cancer for the axial skeleton.
- **Nerves**: the cavernous nerves, which are essential for erection, run in the **neurovascular bundles** posterolateral to the prostate. Preserving them during radical prostatectomy (nerve-sparing surgery) is the key to preserving potency.
- **Lymphatics**: drain to the obturator, internal iliac, external iliac and presacral nodes, then to the common iliac and para-aortic nodes. The obturator and internal iliac nodes are the first-echelon nodes removed at pelvic lymphadenectomy.
- **Continence**: depends mainly on the external (rhabdo)sphincter at the apex, because the bladder neck mechanism is removed at radical prostatectomy. Careful apical dissection preserves continence.`,
        },
        {
          title: 'Androgens and the prostate',
          content: `Prostatic growth and function depend on androgens. About 90–95% of circulating testosterone is produced by the Leydig cells of the testes under the control of luteinising hormone (LH) from the anterior pituitary, which in turn is driven by pulsatile gonadotrophin-releasing hormone (GnRH, also called LHRH) from the hypothalamus. The adrenal glands contribute a small amount of weak androgens (dehydroepiandrosterone and androstenedione).

Inside the prostatic cell, testosterone is converted by **5-alpha reductase** to dihydrotestosterone (DHT), which binds the **androgen receptor** with greater affinity. The hormone–receptor complex moves to the nucleus and switches on genes for growth and for secretory products, including PSA.

Huggins and Hodges showed in 1941 that castration or oestrogen caused regression of metastatic prostate cancer, work that earned Huggins a Nobel Prize. Every hormonal treatment used today acts at one of these steps.

| Level | Treatment | Mechanism |
| --- | --- | --- |
| Hypothalamus–pituitary | LHRH agonists (goserelin, leuprorelin, triptorelin) | Continuous stimulation desensitises pituitary receptors; initial LH surge causes flare |
| Hypothalamus–pituitary | LHRH antagonists (degarelix, relugolix) | Direct blockade; no flare |
| Hypothalamus–pituitary | Oestrogens (diethylstilboestrol) | Negative feedback; now rarely used because of thrombosis and cardiac risk |
| Testis | Bilateral orchidectomy | Removes 90–95% of testosterone production within hours |
| Adrenal and tumour synthesis | Abiraterone | Inhibits CYP17, blocking androgen synthesis in adrenal, testis and tumour |
| Androgen receptor | Bicalutamide, flutamide, enzalutamide, apalutamide, darolutamide | Block binding of androgen to the receptor |`,
        },
        {
          title: 'Prostate-specific antigen',
          content: `PSA is a serine protease (kallikrein-related peptidase 3) produced by prostatic epithelial cells and secreted into the seminal fluid, where it liquefies the semen. A small amount leaks into the blood. Damage to the normal architecture of the gland, by cancer, inflammation, hyperplasia or instrumentation, increases this leak. PSA is therefore **prostate-specific but not cancer-specific**. Its serum half-life is about 2–3 days, which matters when interpreting the fall in PSA after treatment and when deciding how long to wait after a urinary tract infection before repeating the test.`,
        },
      ],
    },
    {
      title: 'Pathology, Grading and Natural History',
      content: `Prostatic adenocarcinoma is multifocal in most radical prostatectomy specimens. The precursor lesion is **high-grade prostatic intraepithelial neoplasia (HGPIN)**, in which the lining cells of existing glands show nuclear atypia without invasion. Invasive cancer is diagnosed by the absence of the basal cell layer (confirmed if needed with immunohistochemistry for basal cell markers such as p63 and high molecular weight cytokeratin, and positivity for AMACR), together with infiltrative growth and prominent nucleoli.

Less common tumour types behave differently and must be recognised because PSA and hormonal treatment may be unreliable in them.

| Tumour type | Key feature |
| --- | --- |
| Acinar adenocarcinoma | More than 95%; graded by Gleason system |
| Ductal adenocarcinoma | Arises in large ducts; aggressive; may present with haematuria |
| Small cell (neuroendocrine) carcinoma | Low or normal PSA despite extensive disease; treated with chemotherapy |
| Urothelial carcinoma of the prostatic urethra or ducts | Usually from bladder cancer; staged and treated as urothelial cancer |
| Sarcoma (rhabdomyosarcoma in children, leiomyosarcoma in adults) | Rare; presents as a large pelvic mass with normal PSA |`,
      subsections: [
        {
          title: 'The Gleason system and ISUP grade groups',
          content: `The Gleason system grades the **architectural pattern** of the glands at low magnification, from pattern 1 (well formed, uniform glands) to pattern 5 (no gland formation, sheets or single cells). In modern practice patterns 1 and 2 are not reported, so the lowest score now assigned is 3+3=6 in practice.

On biopsy, the Gleason score is the sum of the most common pattern and the highest pattern present. In a prostatectomy specimen it is the sum of the most common and the second most common pattern. A score of 3+4=7 is therefore different from 4+3=7: the latter has more pattern 4 and a worse prognosis.

Because the old range of scores (2–10) misled patients into thinking a score of 6 was "intermediate", the International Society of Urological Pathology introduced **grade groups** in 2014.

| ISUP grade group | Gleason score | Interpretation |
| --- | --- | --- |
| 1 | 3+3=6 | Low grade; very low risk of metastasis |
| 2 | 3+4=7 | Predominantly pattern 3 with some pattern 4 |
| 3 | 4+3=7 | Predominantly pattern 4 |
| 4 | 4+4=8, 3+5=8, 5+3=8 | High grade |
| 5 | 9 or 10 | Highest grade; poorest prognosis |

The pathology report should also give the number and length of cores involved, the percentage of pattern 4, the presence of cribriform pattern or intraductal carcinoma (both adverse), and perineural invasion.`,
        },
        {
          title: 'Spread and natural history',
          content: `Prostate cancer spreads by three routes.

1. **Local spread**: through the capsule into the periprostatic fat (extraprostatic extension), along the perineural spaces, into the seminal vesicles and then the bladder base. Involvement of the trigone can obstruct both ureters and cause renal failure. Denonvilliers fascia usually resists spread to the rectum, so rectal involvement is late, but a large tumour may encircle the rectum and cause large bowel obstruction.
2. **Lymphatic spread**: to the obturator and internal iliac nodes, then the common iliac and para-aortic nodes. Bulky nodes may cause lower limb oedema and venous thrombosis.
3. **Haematogenous spread**: overwhelmingly to bone, especially the lumbar spine, pelvis, proximal femora, ribs and skull. Bone metastases are typically **osteoblastic (sclerotic)**, which is why the serum alkaline phosphatase is often raised. Lung, liver and adrenal metastases occur late and suggest aggressive or castration-resistant disease.

The natural history is extremely variable. Many grade group 1 cancers never progress in a man's lifetime, which is why autopsy studies find cancer in a large proportion of elderly men who died of other causes. In contrast, untreated metastatic disease has a median survival of the order of a few years, and men with grade group 4–5 disease may progress rapidly. The decision whether and how to treat therefore depends on the risk group of the cancer, the man's life expectancy and his preferences.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `Early prostate cancer is asymptomatic. It is found either because a PSA was checked or because a nodule was felt on rectal examination during assessment for something else. Symptoms usually mean either coexisting BPH or locally advanced or metastatic disease. In Nigerian practice, most patients present with the second picture.`,
      subsections: [
        {
          title: 'Symptoms',
          content: `| Category | Symptoms | Underlying cause |
| --- | --- | --- |
| Lower urinary tract | Frequency, nocturia, urgency, poor stream, hesitancy, incomplete emptying | Coexisting BPH or urethral compression by tumour |
| Local advanced | Acute or chronic urinary retention, haematuria, haematospermia, perineal pain | Bulky tumour, bladder base invasion |
| Ureteric obstruction | Oliguria, anuria, vomiting, lethargy, confusion | Uraemia from bilateral ureteric obstruction |
| Bone metastases | Back pain, bone pain worse at night, pathological fracture | Skeletal metastases |
| Spinal cord compression | Back pain, leg weakness, sensory level, urinary retention, constipation | Vertebral metastasis or epidural tumour |
| Lymphatic | Leg or genital swelling, deep vein thrombosis | Pelvic nodal disease |
| Constitutional | Weight loss, anorexia, fatigue, pallor | Advanced disease, marrow infiltration, renal failure |
| Rectal | Change in bowel habit, tenesmus, large bowel obstruction | Encasement of the rectum |

A new onset of back pain in an elderly man with lower urinary tract symptoms is prostate cancer until proved otherwise.`,
        },
        {
          title: 'Examination and the digital rectal examination',
          content: `General examination looks for pallor, cachexia, lymphadenopathy (including the left supraclavicular node), leg oedema, a palpable bladder, flank masses from hydronephrosis, bone tenderness and the neurological signs of cord compression. A full neurological examination of the lower limbs, including perianal sensation and anal tone, is mandatory in any man with back pain.

The DRE is performed with explanation, consent and a chaperone, with the patient in the left lateral position, and ideally after a PSA has been drawn (although DRE raises PSA only trivially). Assess the following.

- **Size**: a normal gland is about the size of a walnut.
- **Consistency**: normal and BPH glands are smooth and rubbery; cancer is hard, like the tip of the nose or a knuckle.
- **Surface**: nodularity or irregularity suggests cancer.
- **Median sulcus**: preserved in BPH, may be obliterated by cancer.
- **Lateral margins and seminal vesicles**: extension beyond the gland or a palpable hard seminal vesicle suggests T3 disease.
- **Mobility of the rectal mucosa**: fixed mucosa suggests rectal invasion.

| Feature | Benign prostatic hyperplasia | Prostate cancer | Chronic prostatitis |
| --- | --- | --- | --- |
| Consistency | Smooth, rubbery | Hard, stony | Boggy or tender |
| Surface | Smooth | Nodular, irregular | Variable |
| Median sulcus | Usually palpable | May be lost | Palpable |
| Fixity | Mobile | May be fixed to pelvic side wall | Mobile |
| Tenderness | Absent | Usually absent | Present |

A normal DRE does not exclude cancer, because tumours in the transition and anterior zones, and small peripheral tumours, are not palpable. Conversely, a hard prostate can be due to calculi, granulomatous prostatitis (including tuberculosis and schistosomiasis) or a previous biopsy.`,
        },
        {
          title: 'Differential diagnosis',
          content: `| Condition | Points in favour |
| --- | --- |
| Benign prostatic hyperplasia | Smooth enlarged gland, PSA modestly raised and proportional to size, no bone pain |
| Acute or chronic prostatitis | Fever, perineal pain, tender gland, pyuria; PSA falls after treatment |
| Prostatic calculi | Crepitus on DRE, calcification on imaging |
| Tuberculosis or schistosomiasis of the prostate | Sterile pyuria, haematospermia, endemic exposure; diagnosis on histology |
| Bladder cancer invading the prostate | Haematuria, cystoscopic tumour, urothelial histology |
| Rectal cancer invading the prostate | Rectal bleeding, mucosal lesion on proctoscopy |
| Multiple myeloma (for bone pain) | Lytic lesions, anaemia, high ESR, paraprotein, normal PSA |`,
        },
      ],
    },
    {
      title: 'PSA, Early Detection and Screening',
      content: `PSA transformed the epidemiology of prostate cancer in the countries that adopted it, but it is a test that must be understood before it is used. A single number must be interpreted in the context of the man's age, the size of his prostate, any recent infection or instrumentation and his drugs.`,
      subsections: [
        {
          title: 'Interpreting the PSA',
          content: `There is no PSA level below which cancer is absent. Traditionally a value above 4 ng/mL prompted further assessment; many guidelines now use 3 ng/mL, and age-specific ranges are also used. The higher the PSA, the higher the likelihood of cancer and of advanced disease. A PSA above 100 ng/mL in a man with a hard prostate almost always means metastatic cancer.

**Causes of a raised PSA other than cancer**

- Benign prostatic hyperplasia (published estimates range from about 0.1 to 0.3 ng/mL per gram of hyperplastic tissue, far less per gram than cancer)
- Prostatitis and urinary tract infection
- Acute urinary retention and urethral catheterisation
- Cystoscopy, prostatic biopsy and transurethral surgery
- Vigorous exercise such as cycling, and recent ejaculation (minor effect)

**Causes of a falsely low PSA**

- 5-alpha reductase inhibitors (finasteride, dutasteride) roughly halve PSA after 6–12 months; the measured value should be doubled for interpretation
- Obesity (haemodilution)
- Poorly differentiated or neuroendocrine tumours that produce little PSA

If a urinary infection is present, treat it and repeat the PSA after about 6 weeks. If a man has just had a catheter placed for retention, a very high PSA should still be acted upon, but a modestly raised value should be repeated once the catheter has been in for some weeks or removed.

**Refinements that improve specificity**

| Measure | Definition | Use |
| --- | --- | --- |
| PSA density | PSA divided by prostate volume (from TRUS or MRI) | Density above 0.15–0.20 ng/mL per mL increases suspicion |
| Free-to-total PSA ratio | Proportion of PSA unbound in serum | A low ratio (for example below 10–25%, cut-offs vary) favours cancer when total PSA is 4–10 ng/mL |
| PSA velocity and doubling time | Rate of rise over time | Rapid rise suggests cancer; most useful after treatment |
| Age-specific ranges | Upper limits rising with age | Reduce biopsies in older men, increase sensitivity in younger men |
| Biomarkers (PHI, 4Kscore, urine tests) | Combinations of kallikreins or urinary RNA | Used in high-income settings to select men for biopsy |`,
        },
        {
          title: 'Screening: what the trials show',
          content: `Two large randomised trials reported in 2009 with apparently contradictory results.

- **ERSPC** (European Randomized Study of Screening for Prostate Cancer) found that PSA screening reduced prostate cancer mortality by about one fifth, at the cost of substantial overdiagnosis; many men needed to be screened and diagnosed to prevent one death.
- **PLCO** (Prostate, Lung, Colorectal and Ovarian trial, USA) found no mortality benefit, but contamination was heavy: many men in the control arm had PSA tests anyway.

Taken together, the evidence supports **informed, individual decision-making** rather than mass population screening. Guidelines such as those of the EAU recommend offering an early PSA test with counselling to well-informed men at elevated risk: men of African ancestry from about 45 years, men with a family history from about 45 years and BRCA2 carriers from about 40 years. Testing is generally not recommended in men whose life expectancy is less than 10–15 years, because they are unlikely to benefit from the detection of early disease.

The harms of screening must be explained: false-positive results, biopsy complications, the diagnosis of cancers that would never have caused harm, and the side effects of treatment. Modern pathways that use MRI before biopsy and active surveillance for low-risk disease reduce these harms.

In Nigeria there is no national screening programme. Opportunistic, informed PSA testing of men over 40–45 years who present to hospital for any reason is reasonable and is widely practised, and community awareness campaigns aim to bring men forward before metastasis.`,
        },
      ],
    },
    {
      title: 'Confirming the Diagnosis: Imaging and Biopsy',
      content: `The diagnosis of prostate cancer is histological. In a man with suspicious findings, the questions are whether to biopsy, how to target the biopsy, and how to do it safely. In a frail, elderly man with a stony hard prostate, a PSA in the hundreds and sclerotic bone metastases, the diagnosis is not in doubt clinically, but histological confirmation should still be obtained where possible, because treatment is lifelong and other diagnoses occasionally mimic the picture.`,
      subsections: [
        {
          title: 'Multiparametric MRI and PI-RADS',
          content: `Multiparametric MRI (mpMRI) combines T2-weighted images, diffusion-weighted imaging and dynamic contrast enhancement. A biparametric study without contrast is increasingly accepted. Lesions are scored with the **Prostate Imaging Reporting and Data System (PI-RADS)**.

| PI-RADS score | Likelihood of clinically significant cancer |
| --- | --- |
| 1 | Very low |
| 2 | Low |
| 3 | Equivocal |
| 4 | High |
| 5 | Very high |

The **PROMIS** study showed that mpMRI was far more sensitive than systematic TRUS biopsy for clinically significant cancer and could allow about a quarter of men to avoid biopsy. The **PRECISION** trial showed that MRI followed by targeted biopsy of suspicious lesions detected more clinically significant cancers and fewer insignificant cancers than standard TRUS biopsy. As a result, the EAU and many other guidelines recommend MRI **before** biopsy where it is available. A PI-RADS 4–5 lesion is targeted; PI-RADS 3 lesions are biopsied or followed according to PSA density and other risk factors; a negative MRI with a low PSA density may allow biopsy to be omitted after discussion.

MRI also stages the cancer locally, showing extraprostatic extension and seminal vesicle invasion, which helps plan nerve-sparing surgery or the extent of radiotherapy.`,
        },
        {
          title: 'Prostate biopsy: technique and complications',
          content: `**Systematic biopsy** takes about 10–12 cores from the peripheral zone of both lobes from base to apex. **Targeted biopsy** adds cores from MRI lesions, by cognitive fusion, software fusion or in-bore MRI guidance.

Two routes are used.

| Feature | Transrectal (TRUS) biopsy | Transperineal biopsy |
| --- | --- | --- |
| Anaesthesia | Periprostatic local anaesthetic block, outpatient | Local or general anaesthesia |
| Infection risk | Higher, including sepsis from rectal flora | Much lower; often done without antibiotic prophylaxis |
| Anterior and apical tumours | Sampled less well | Sampled better |
| Equipment | Ultrasound with end-fire probe | Template or freehand access device |
| Current guideline preference | Being replaced where resources allow | Preferred by the EAU |

**Preparation for TRUS biopsy**: explain risks and obtain consent; check urine for infection; review anticoagulants and antiplatelet drugs; give antibiotic prophylaxis according to local protocol (fluoroquinolones were traditionally used, but their side-effect warnings and local resistance have led many centres to use alternatives guided by rectal swab culture or local antibiograms).

**Complications**

- Haematuria and haematospermia: common, usually self-limiting; haematospermia may last several weeks
- Rectal bleeding: usually minor; persistent bleeding may need a rectal pack or endoscopy
- Urinary tract infection and **sepsis**: the most dangerous complication of transrectal biopsy; any fever or rigors after biopsy require urgent blood cultures and intravenous antibiotics covering resistant Gram-negative organisms
- Acute urinary retention, particularly in men with large glands
- Vasovagal reactions

**Where biopsy is not possible**: in a frail man with obvious metastatic disease, a very high PSA and a malignant-feeling prostate, histology from transurethral resection chips (if a TURP is needed for retention) or from an accessible metastasis can establish the diagnosis. Some clinicians start androgen deprivation on clinical grounds alone when the PSA is grossly elevated and imaging shows typical bone metastases, but this should be a documented, deliberate decision rather than a default.`,
        },
      ],
    },
    {
      title: 'Staging and Risk Stratification',
      content: `Staging answers two questions: how far has the cancer spread, and how aggressive is it likely to be. The answers determine whether cure is possible and which treatment is appropriate.`,
      subsections: [
        {
          title: 'TNM classification (summary)',
          content: `The clinical T stage is based on DRE (and in many centres MRI), not on biopsy findings alone.

| Category | Description |
| --- | --- |
| T1 | Clinically inapparent tumour, not palpable |
| T1a | Incidental finding in 5% or less of tissue resected (for example at TURP) |
| T1b | Incidental finding in more than 5% of tissue resected |
| T1c | Identified by needle biopsy (for example because of raised PSA) |
| T2 | Palpable tumour confined to the prostate |
| T2a | Involves half of one lobe or less |
| T2b | Involves more than half of one lobe but not both lobes |
| T2c | Involves both lobes |
| T3 | Extends through the prostatic capsule |
| T3a | Extraprostatic extension, unilateral or bilateral, including microscopic bladder neck involvement |
| T3b | Invades the seminal vesicle(s) |
| T4 | Fixed or invades adjacent structures other than seminal vesicles: external sphincter, rectum, levator muscles, pelvic wall |
| N0 / N1 | No regional node metastasis / regional node metastasis |
| M1a | Non-regional lymph node metastasis |
| M1b | Bone metastasis |
| M1c | Other sites, with or without bone disease |

The T2a, T2b and T2c subdivisions apply to **clinical** staging. In the 8th edition of the AJCC/UICC classification, pathological T2 (pT2) is no longer subdivided, because the subdivisions did not predict outcome after prostatectomy.`,
        },
        {
          title: 'Risk groups for localised disease',
          content: `Risk groups combine PSA, grade group and clinical stage. The EAU groups are widely used in examinations; NCCN uses more subdivisions (very low, low, favourable and unfavourable intermediate, high and very high). Know the principle and one system well.

| EAU risk group | PSA (ng/mL) | Grade group | Clinical stage |
| --- | --- | --- | --- |
| Low risk | Below 10 | 1 | cT1–T2a |
| Intermediate risk | 10–20 | 2–3 | cT2b |
| High risk (localised) | Above 20 | 4–5 | cT2c |
| Locally advanced | Any | Any | cT3–T4 or cN1 |

Any one high-risk feature places the man in the higher group. Intermediate-risk disease is often subdivided into favourable and unfavourable groups, because the treatment recommendations differ. In the NCCN system, for example, favourable intermediate risk means a single intermediate-risk factor, grade group 1 or 2, and fewer than half of the biopsy cores positive; definitions differ slightly between guidelines.`,
        },
        {
          title: 'Staging investigations',
          content: `| Investigation | Indication | Notes |
| --- | --- | --- |
| mpMRI pelvis | Local staging before curative treatment | Also used before biopsy |
| Isotope bone scan (technetium-99m MDP) | Intermediate unfavourable and high-risk disease, bone pain, high PSA | Traditionally if PSA above 20 ng/mL, grade group 4–5 or cT3 or above; low yield in low-risk disease |
| CT chest, abdomen and pelvis | Nodal and visceral staging in high-risk disease | Detects enlarged nodes and hydronephrosis |
| PSMA PET-CT | High-risk disease and biochemical recurrence, where available | More accurate than CT plus bone scan (proPSMA trial) |
| Plain X-ray of painful bones | Resource-limited settings, pain or fracture risk | Shows sclerotic deposits, pathological fracture |
| MRI whole spine | Suspected spinal cord compression | Urgent; image the whole spine |

**Baseline blood tests** in every patient: full blood count, urea, electrolytes and creatinine, liver function tests including alkaline phosphatase, serum calcium, and PSA. An ultrasound of the kidneys and bladder is a cheap, valuable test in Nigerian practice because it shows hydronephrosis and residual urine.

In a resource-limited setting, a man with a PSA above 100 ng/mL, a stony hard prostate and typical sclerotic lesions on plain films of the spine and pelvis can be confidently staged as metastatic without a bone scan.`,
        },
      ],
    },
    {
      title: 'Management of Localised Disease',
      content: `For localised disease, the choice lies between monitoring and radical treatment, and between the different radical treatments. The decision depends on the risk group, the man's life expectancy and health (comorbidity), his urinary, bowel and sexual function, and his values. Life expectancy is the key filter: a man with low-risk cancer and a life expectancy of 5 years is very unlikely to die of it, while a fit 58-year-old with high-risk disease has much to gain from cure. Decisions should ideally be made in a multidisciplinary team with a urologist, radiation oncologist, medical oncologist, radiologist, pathologist and specialist nurse.

The **ProtecT** trial randomised men with PSA-detected localised cancer to active monitoring, radical prostatectomy or radical radiotherapy with short-course androgen deprivation. At 10 years, and again at 15 years, prostate cancer mortality was low and did not differ significantly between the groups. Metastasis and progression were more common with active monitoring, while urinary incontinence and erectile dysfunction were most common after surgery and bowel symptoms after radiotherapy. Earlier trials (**SPCG-4** in Scandinavia, largely clinically detected cancer, and **PIVOT** in the USA, largely PSA-detected cancer) showed that the benefit of radical prostatectomy over observation is greatest in younger men and in those with higher-risk disease.`,
      subsections: [
        {
          title: 'Active surveillance and watchful waiting',
          content: `These are different strategies and must not be confused.

| Feature | Active surveillance | Watchful waiting |
| --- | --- | --- |
| Aim | Cure, with treatment deferred until needed | Symptom control only |
| Typical patient | Low-risk (and selected favourable intermediate-risk) disease, fit for radical treatment | Any risk group, limited life expectancy or major comorbidity |
| Monitoring | Regular PSA, DRE, repeat MRI and biopsy | Clinical review, PSA less often |
| Trigger for treatment | Upgrading on biopsy, progression on MRI, patient choice | Symptoms of progression |
| Treatment at trigger | Radical prostatectomy or radiotherapy | Androgen deprivation therapy |

Active surveillance is the preferred management for most men with low-risk disease. A typical protocol includes PSA every 3–6 months, DRE yearly, and confirmatory MRI and biopsy within the first year, then at intervals. Roughly a quarter to a third of men move to radical treatment within the first 5–10 years, usually without loss of the chance of cure.

Watchful waiting is suitable for an elderly man with significant comorbidity, in whom radical treatment would cause more harm than the cancer. Hormonal treatment is started when symptoms or metastases appear.`,
        },
        {
          title: 'Radical prostatectomy',
          content: `Radical prostatectomy removes the whole prostate, the seminal vesicles and the ends of the vasa deferentia, with or without pelvic lymph node dissection, and restores continuity by a vesicourethral anastomosis. It is offered to men with localised or selected locally advanced disease and a life expectancy of at least 10 years.

**Approaches**

- **Open retropubic** through a lower midline incision; still widely used in Nigeria
- **Perineal**: less common, no access to pelvic nodes
- **Laparoscopic** and **robot-assisted laparoscopic** (RALP): less blood loss and shorter stay; oncological and functional outcomes broadly similar to open surgery in experienced hands; robotic systems are becoming available in a few Nigerian centres

**Key operative steps (retropubic approach)**

1. Extraperitoneal exposure of the retropubic space through a lower midline incision.
2. Pelvic lymph node dissection when indicated (intermediate and high risk, or according to a nomogram).
3. Incision of the endopelvic fascia and control of the dorsal venous complex, the main source of bleeding.
4. Division of the urethra at the apex, preserving as much length as possible for continence.
5. Release or preservation of the neurovascular bundles (nerve-sparing on one or both sides where oncologically safe).
6. Division of the bladder neck and dissection of the seminal vesicles and vasa.
7. Reconstruction of the bladder neck if needed and vesicourethral anastomosis over a urethral catheter, left for about 1–2 weeks.

**Complications**

- Early: haemorrhage, rectal injury, ureteric injury, anastomotic leak, lymphocele, venous thromboembolism, infection
- Late: **urinary incontinence** (most men regain continence over months; a minority have persistent stress incontinence needing pelvic floor exercises, slings or an artificial urinary sphincter), **erectile dysfunction** (managed with phosphodiesterase-5 inhibitors, intracavernosal injections, vacuum devices or a penile prosthesis), bladder neck or anastomotic stricture, infertility (always), and loss of ejaculation (always)

After surgery the PSA should become undetectable within about 6 weeks. Adverse pathology (positive margins, pT3, node-positive disease) may prompt adjuvant or, more often now, early salvage radiotherapy if PSA rises.`,
        },
        {
          title: 'Radiotherapy for localised disease',
          content: `**External beam radiotherapy (EBRT)** with intensity-modulated and image-guided techniques delivers a high dose to the prostate while sparing the rectum and bladder. Moderate hypofractionation (fewer, larger fractions over about 4 weeks) is now standard in many guidelines, and ultra-hypofractionated stereotactic regimens are used in some centres.

For intermediate-risk disease, short-term androgen deprivation (about 4–6 months) with EBRT improves outcomes. For high-risk and locally advanced disease, long-term androgen deprivation (about 2–3 years) with EBRT improves survival; this was shown in several randomised trials and is a standard of care.

**Brachytherapy** places radioactive sources in the prostate: low-dose-rate permanent seeds (iodine-125) for low and favourable intermediate risk, or high-dose-rate temporary sources (iridium-192), often as a boost to EBRT. It is less suitable for men with large glands or severe obstructive symptoms or a previous TURP.

**Complications of radiotherapy**

- Acute: frequency, dysuria, urgency, diarrhoea, rectal discomfort
- Late: radiation proctitis with rectal bleeding, radiation cystitis with haematuria, urethral stricture, erectile dysfunction, and a small increased risk of second cancers of the bladder and rectum

Radiotherapy services in Nigeria are limited to a small number of centres, and machine breakdowns and long waiting lists are common. Referral should be made early, and a man waiting for radiotherapy should usually start androgen deprivation in the meantime if his risk group warrants it.`,
        },
        {
          title: 'Focal therapy and the choice of treatment',
          content: `Focal therapies (high-intensity focused ultrasound, cryotherapy and others) treat only the index lesion and aim to reduce side effects. They are considered investigational or used only within protocols by most guidelines, because long-term cancer control data are limited.

| Risk group | Reasonable options (fit man, life expectancy over 10 years) |
| --- | --- |
| Low | Active surveillance (preferred); radical treatment for selected men who decline surveillance |
| Favourable intermediate | Active surveillance in selected men; radical prostatectomy; EBRT with or without short ADT; brachytherapy |
| Unfavourable intermediate | Radical prostatectomy with lymph node dissection; EBRT with short-term ADT |
| High (localised) | Radical prostatectomy with extended lymph node dissection as part of multimodal treatment; EBRT with long-term ADT |

**Androgen deprivation alone is not a curative treatment for localised disease** and should not be offered to a fit man as an alternative to radical treatment. It is appropriate for a man unfit for radical treatment who has symptoms or high-risk disease.`,
        },
      ],
    },
    {
      title: 'Locally Advanced Disease and Biochemical Recurrence',
      content: `Locally advanced disease (cT3–T4, or N1) can still be cured in a proportion of men, but almost always with more than one modality.

- **EBRT with long-term ADT** is the standard non-surgical option and has the strongest evidence for improving survival compared with ADT alone.
- **Radical prostatectomy with extended lymph node dissection** is an option in selected fit men with resectable disease, often followed by radiotherapy or ADT according to pathology.
- For node-positive (N1) disease, EBRT to the prostate and pelvic nodes with long-term ADT is commonly recommended; the STAMPEDE trial showed that adding abiraterone to ADT and radiotherapy improved metastasis-free survival in high-risk non-metastatic disease.
- For a man unfit for radical treatment, ADT is used for symptom control and to delay progression.

A man with locally advanced disease who presents in urinary retention may need a channel TURP to relieve obstruction, alongside definitive or palliative treatment.`,
      subsections: [
        {
          title: 'Biochemical recurrence after curative treatment',
          content: `After radical prostatectomy, the PSA should be undetectable. **Biochemical recurrence** is generally defined as a PSA of 0.2 ng/mL or more, confirmed by a second rising value. After radiotherapy the prostate remains, so the **Phoenix definition** is used: a rise of 2 ng/mL or more above the lowest value (nadir) reached after treatment.

A rising PSA does not mean that the man will die of prostate cancer. The risk depends on the PSA doubling time, the time to recurrence and the original grade group. A short doubling time (for example less than 1 year) and high grade predict metastasis.

**Management**

1. Restage, ideally with PSMA PET-CT, which detects recurrence at much lower PSA values than conventional imaging.
2. After radical prostatectomy with local recurrence or no detectable disease, offer **salvage radiotherapy** to the prostate bed, best given early (at a low PSA), with or without ADT.
3. After radiotherapy, local salvage options (salvage prostatectomy, cryotherapy, HIFU, brachytherapy) are technically demanding and suitable only for selected men in specialist centres.
4. Men with low-risk recurrence features may be observed; ADT is reserved for those with high-risk features or symptomatic progression rather than started automatically at the first rise.`,
        },
      ],
    },
    {
      title: 'Metastatic Hormone-Sensitive Prostate Cancer',
      content: `Metastatic disease cannot be cured with current treatment, but survival has improved substantially over the last decade, and good palliation can be achieved even in limited-resource settings. **Androgen deprivation therapy (ADT)** is the foundation of treatment. The aim is a castrate serum testosterone (below 50 ng/dL, ideally below 20 ng/dL), achieved surgically or medically.`,
      subsections: [
        {
          title: 'Bilateral orchidectomy',
          content: `Bilateral orchidectomy is a simple, cheap, one-off operation that achieves castrate testosterone levels within about 12 hours. It removes the problems of adherence and of repeated payments for injections, which makes it the commonest form of ADT in many Nigerian hospitals.

**Technique (subcapsular orchidectomy)**

1. Under local, spinal or general anaesthesia, through a single midline scrotal incision or bilateral incisions.
2. Each testis is delivered and the tunica albuginea is incised.
3. The seminiferous tubules and Leydig cell parenchyma are scraped out of the capsule, leaving the tunica and epididymis.
4. Haemostasis is secured meticulously, and the tunica is closed; the closed capsule and epididymis leave a small mass in each hemiscrotum, which many men find psychologically more acceptable than an empty scrotum.

**Simple (total) orchidectomy**, in which each testis is removed with ligation of the spermatic cord, guarantees complete removal of testicular tissue. Testicular prostheses can be offered.

**Complications**: scrotal haematoma (the commonest and most avoidable), wound infection, and the systemic effects of castration (hot flushes, loss of libido, erectile dysfunction, osteoporosis, metabolic changes). The irreversibility and the psychological impact must be discussed honestly during consent; some men and their wives refuse orchidectomy, and medical castration should then be offered.`,
        },
        {
          title: 'Medical castration and testosterone flare',
          content: `**LHRH agonists** (for example goserelin 3.6 mg subcutaneous implant every 28 days or 10.8 mg every 12 weeks; leuprorelin by depot injection monthly or every 3 months, at a dose that depends on the product, such as 3.75 mg or 7.5 mg monthly and 11.25 mg or 22.5 mg three-monthly; check the formulation in use) initially stimulate the pituitary, causing a surge in LH and testosterone for 1–2 weeks before suppression.

This **testosterone flare** can cause a dangerous worsening of disease: increased bone pain, acute retention, ureteric obstruction and, most seriously, spinal cord compression in a man with vertebral metastases. It is prevented by starting an **antiandrogen** such as bicalutamide 50 mg orally once daily (or cyproterone acetate) before the first agonist injection, commonly for about 1 week before and continued for 2–4 weeks after. In a man with spinal metastases threatening the cord, avoid agonists altogether and use an **LHRH antagonist** or **bilateral orchidectomy**, which lower testosterone immediately without a flare.

**LHRH antagonists**: degarelix 240 mg subcutaneously as a loading dose (two injections of 120 mg), then 80 mg every 28 days; relugolix is an oral antagonist. Antagonists lower testosterone within days without a flare.

**Antiandrogen monotherapy** (for example bicalutamide 150 mg daily) preserves testosterone, and therefore libido and bone density to some extent, but is less effective than castration in metastatic disease and is not the standard of care.

**Intermittent ADT** (stopping treatment when PSA falls and restarting when it rises) can reduce side effects and cost in selected men with a good PSA response; it is an option rather than a standard.`,
        },
        {
          title: 'Treatment intensification',
          content: `Until about 2015, ADT alone was standard for metastatic hormone-sensitive disease. Several randomised trials have since shown that adding a second agent at the start improves overall survival in fit men.

| Added treatment | Key trials | Comment |
| --- | --- | --- |
| Docetaxel (75 mg/m2 intravenously every 3 weeks for 6 cycles) | CHAARTED, STAMPEDE | Greatest benefit in high-volume disease; requires fitness for chemotherapy |
| Abiraterone acetate 1000 mg orally daily with prednisolone 5 mg daily | LATITUDE, STAMPEDE | Monitor blood pressure, potassium and liver function |
| Enzalutamide 160 mg orally daily | ENZAMET, ARCHES | Fatigue, seizures (rare), falls |
| Apalutamide 240 mg orally daily | TITAN | Rash, hypothyroidism |
| Docetaxel plus abiraterone or darolutamide (triplet therapy) | PEACE-1, ARASENS | For fit men with high-volume or high-risk disease |
| Radiotherapy to the prostate | STAMPEDE (arm H) | Improves survival in low-volume (low metastatic burden) disease |

**High-volume disease** (CHAARTED definition) is visceral metastases and/or four or more bone metastases with at least one beyond the vertebral bodies and pelvis.

Guidelines now recommend that every fit man with newly diagnosed metastatic disease be offered ADT plus a second agent, rather than ADT alone. In practice in Nigeria, the cost of the newer oral agents limits their use, and docetaxel is the more accessible intensification where chemotherapy services exist. Orchidectomy plus docetaxel, or orchidectomy plus abiraterone where it can be afforded, are rational regimens.`,
        },
        {
          title: 'Side effects of androgen deprivation',
          content: `ADT is not harmless, and its effects accumulate over years.

| System | Effects | Mitigation |
| --- | --- | --- |
| Vasomotor | Hot flushes, sweating | Reassurance; cyproterone, megestrol or venlafaxine in severe cases |
| Sexual | Loss of libido, erectile dysfunction | Counselling before treatment |
| Bone | Osteoporosis, fractures | Calcium and vitamin D, weight-bearing exercise, bone density assessment, bisphosphonate or denosumab if indicated |
| Metabolic | Weight gain, insulin resistance, diabetes, dyslipidaemia | Monitor glucose and lipids, exercise |
| Cardiovascular | Possible increased cardiovascular events | Manage risk factors |
| Body composition | Loss of muscle mass, fatigue, gynaecomastia | Exercise; breast bud radiotherapy or tamoxifen for antiandrogen-induced gynaecomastia |
| Haematological and cognitive | Anaemia, mood change, possible cognitive effects | Monitor |`,
        },
      ],
    },
    {
      title: 'Castration-Resistant Prostate Cancer',
      content: `Almost all men with metastatic disease eventually progress despite castration, typically after a period of months to a few years. **CRPC** is defined as a castrate serum testosterone (below 50 ng/dL) with either biochemical progression (three consecutive rises in PSA at least 1 week apart, with two rises of 50% above the nadir and a PSA above 2 ng/mL) or radiological progression.

Before diagnosing CRPC, confirm that the testosterone is truly castrate. A man who has been missing injections, or one who was "medically castrated" with a drug that was never actually given, may simply need effective ADT.

Resistance develops through several mechanisms: amplification or mutation of the androgen receptor, splice variants that are active without androgen, synthesis of androgens within the tumour, and transformation to androgen-independent (neuroendocrine) disease. These mechanisms explain why newer drugs that target androgen synthesis or the receptor still work in many men with CRPC.`,
      subsections: [
        {
          title: 'Treatment options in CRPC',
          content: `ADT is continued throughout, because withdrawing it allows testosterone to recover and stimulate the remaining sensitive cells.

| Treatment | Notes |
| --- | --- |
| Abiraterone with prednisolone (5 mg twice daily in CRPC) | Improves survival before and after chemotherapy |
| Enzalutamide | Improves survival before and after chemotherapy |
| Docetaxel with prednisolone | First chemotherapy shown to prolong survival in CRPC (TAX 327) |
| Cabazitaxel | After docetaxel |
| Radium-223 | Alpha-emitter for symptomatic bone metastases without visceral disease |
| Lutetium-177 PSMA radioligand therapy | For PSMA-positive disease after other treatments (VISION trial) |
| PARP inhibitors (olaparib and others) | For men with BRCA or other homologous recombination repair mutations |
| Antiandrogen withdrawal | A small proportion of men show a PSA fall when an antiandrogen such as bicalutamide is stopped |
| Corticosteroids, diethylstilboestrol, ketoconazole | Older, cheaper secondary hormonal manoeuvres that still have a role where newer drugs are unaffordable |
| Palliative radiotherapy | Single fractions (for example 8 Gy) are effective for painful bone metastases |

**Non-metastatic CRPC** is a rising PSA on ADT with a castrate testosterone but no metastases on conventional imaging (CT and bone scan). In men with a short PSA doubling time (10 months or less), the SPARTAN, PROSPER and ARAMIS trials showed that apalutamide, enzalutamide or darolutamide added to ADT delayed metastasis and prolonged overall survival. Men with a longer doubling time are usually observed on continued ADT.

Sequencing depends on what was used in the hormone-sensitive phase, fitness, symptoms and cost. Cross-resistance between abiraterone and enzalutamide is common, so switching from one to the other after progression is less effective than moving to a different class.`,
        },
        {
          title: 'Bone health and bone-targeted agents',
          content: `Skeletal-related events (pathological fracture, spinal cord compression, the need for radiotherapy or surgery to bone) cause much of the suffering of advanced disease.

- **Zoledronic acid** 4 mg intravenously every 3–4 weeks (dose reduced for renal impairment) and **denosumab** 120 mg subcutaneously every 4 weeks reduce skeletal-related events in men with **castration-resistant** bone metastases.
- In hormone-sensitive disease, the doses used for osteoporosis prevention (for example zoledronic acid yearly or denosumab 60 mg every 6 months) are used to protect against ADT-related bone loss rather than to prevent metastatic events.
- Before starting these drugs, arrange a dental assessment, because **osteonecrosis of the jaw** is a recognised complication; give calcium and vitamin D and check serum calcium, because hypocalcaemia can occur, especially with denosumab.`,
        },
      ],
    },
    {
      title: 'Emergencies and Complications of Advanced Disease',
      content: `Many men with prostate cancer in Nigeria are first seen in the emergency room. The house officer and junior resident must be able to manage the following conditions immediately and to start definitive cancer treatment at the same time, since controlling the cancer is often the treatment of the emergency.`,
      subsections: [
        {
          title: 'Metastatic spinal cord compression',
          content: `Metastatic spinal cord compression is an oncological emergency. The outcome depends on the neurological function at the start of treatment: men who can walk when treatment starts usually remain ambulant, while those already paraplegic rarely recover.

**Recognise early**: back pain (especially thoracic, band-like, worse lying down or at night), then leg weakness, sensory level, and bladder and bowel dysfunction. Do not wait for neurological signs; new severe back pain in a man with prostate cancer should prompt urgent assessment.

**Management**

1. Lie flat with spinal precautions if there is mechanical pain or suspected instability.
2. Give high-dose **dexamethasone** immediately (commonly 16 mg daily orally or intravenously, with gastric protection and glucose monitoring; guidelines differ, and some use lower doses).
3. Arrange **urgent MRI of the whole spine** within 24 hours; plain films and CT are inferior but may be all that is available.
4. Refer urgently to the spinal surgeon and clinical oncologist: decompressive surgery followed by radiotherapy is preferred for selected fit patients with a single level of compression and a reasonable life expectancy; radiotherapy alone is used for most others.
5. Start ADT if the patient is hormone-naive, using **bilateral orchidectomy or an LHRH antagonist**, never an agonist without antiandrogen cover, because a flare may complete the paralysis.
6. Catheterise for retention, provide thromboprophylaxis, pressure care, bowel care and physiotherapy.`,
        },
        {
          title: 'Urinary retention and obstructive uropathy',
          content: `**Acute urinary retention**: insert a urethral catheter (a suprapubic catheter if urethral catheterisation fails). Start ADT if the man is hormone-naive; the prostate often shrinks enough over 2–3 months to allow a successful trial without catheter. Channel TURP is reserved for those who fail, or for men already castration-resistant. Do not perform a radical operation on an unstaged prostate in the emergency setting.

**Bilateral ureteric obstruction** presents with uraemia, oliguria or anuria, and hydronephrosis on ultrasound.

1. Correct life-threatening hyperkalaemia, acidosis and fluid overload; dialyse if needed.
2. Decompress the kidneys by **percutaneous nephrostomy** (often the most practical route, as the trigone is distorted by tumour) or retrograde ureteric stents if technically possible.
3. Watch for a post-obstructive diuresis and replace fluid and electrolytes accordingly.
4. Start ADT if hormone-naive; obstruction may resolve as the tumour shrinks.
5. In CRPC with ureteric obstruction, decompression should be discussed openly with the patient and family, because it may prolong life without improving its quality.`,
        },
        {
          title: 'Bone pain, hypercalcaemia and anaemia',
          content: `**Bone pain**: use the WHO analgesic ladder with regular paracetamol, NSAIDs (with caution in renal impairment) and opioids such as oral morphine titrated to effect, with laxatives. Single-fraction palliative radiotherapy is highly effective for localised pain. Bone-targeted agents and radioisotopes help widespread pain. Impending fractures of long bones should be fixed prophylactically by an orthopaedic surgeon.

**Hypercalcaemia** is less common than in breast or lung cancer, because prostatic metastases are sclerotic, but it does occur. Treat with intravenous normal saline, then intravenous bisphosphonate (for example zoledronic acid, adjusted to renal function), and treat the underlying cancer.

**Anaemia** is common and multifactorial: marrow infiltration, chronic disease, renal failure, ADT and haematuria. Transfuse for symptomatic anaemia and investigate for treatable causes.

**Disseminated intravascular coagulation**, usually chronic, may present with bleeding or thrombosis in advanced disease. **Haematuria** from local tumour may require bladder washout, irrigation, palliative radiotherapy or TURP to coagulate bleeding vessels.`,
        },
      ],
    },
    {
      title: 'Follow-Up, Prognosis and Special Groups',
      content: `**Follow-up** after radical treatment is by PSA, typically at about 6 weeks to 3 months after treatment, then every 6 months for the first few years and yearly thereafter, with clinical review of urinary, sexual and bowel function. Imaging is ordered only when PSA rises or symptoms appear. On ADT, PSA and testosterone are checked every 3–6 months, together with renal function, liver function (with abiraterone), haemoglobin and, periodically, glucose, lipids and bone health.

**Prognostic factors**

| Factor | Good prognosis | Poor prognosis |
| --- | --- | --- |
| Stage | Localised | Metastatic, especially visceral |
| Grade group | 1–2 | 4–5, cribriform or intraductal pattern |
| PSA at diagnosis | Low | Very high; but neuroendocrine tumours may have a low PSA |
| PSA response to ADT | Fall to an undetectable or very low nadir within 7 months | Little or no fall |
| Volume of metastases | Low volume | High volume |
| Performance status | Good | Poor |
| Time to castration resistance | Long | Short |

Men with localised disease treated appropriately have a very high 10–15 year cancer-specific survival. The prognosis of metastatic disease has improved with treatment intensification, but survival remains limited and varies widely with the volume of disease and response to ADT.`,
      subsections: [
        {
          title: 'The elderly man',
          content: `Most men with prostate cancer are elderly, and many die of other causes. Assess **health status** rather than chronological age alone: comorbidity, nutrition, cognition and functional status (simple screening tools such as G8 are recommended by the International Society of Geriatric Oncology). A fit 78-year-old may still benefit from radical treatment of high-risk disease, while a frail 70-year-old with low-risk disease needs no treatment at all. Elderly men on ADT are at particular risk of falls, fractures, cognitive decline and cardiovascular events, and should be monitored for them.`,
        },
        {
          title: 'Young men and those with a family history',
          content: `Prostate cancer is uncommon under 50 years. A young man with prostate cancer, or a man with multiple affected relatives or relatives with breast, ovarian or pancreatic cancer, should be considered for **germline genetic testing**, particularly for BRCA2, because a mutation predicts aggressive disease, guides the use of PARP inhibitors and has implications for relatives. Genetic testing is not widely available in Nigeria, but a careful family history costs nothing.

Prostate tumours in children are almost always rhabdomyosarcomas, which are managed as paediatric sarcomas and are a different disease from adult prostate cancer.`,
        },
      ],
    },
    {
      title: 'Prostate Cancer in Resource-Limited Settings',
      content: `Most prostate cancer in the world now occurs in low- and middle-income countries, yet most guidelines are written for health systems with MRI on demand, PSMA PET-CT, robotic surgery and expensive oral drugs. Good care in Nigeria means applying the same principles with the tools available, and being honest with patients about what is possible.`,
      subsections: [
        {
          title: 'A practical pathway',
          content: `1. **Detection**: offer informed PSA testing to men over about 40–45 years who attend hospital for any reason, especially those with urinary symptoms or a family history. Perform a DRE in every man with lower urinary tract symptoms.
2. **Diagnosis**: TRUS-guided 12-core biopsy with antibiotic prophylaxis remains the most widely available method; use transperineal biopsy and MRI where available. Obtain histology from TURP chips when a TURP is done.
3. **Staging**: PSA, full blood count, renal function, alkaline phosphatase, calcium, abdominal and pelvic ultrasound, chest X-ray and plain films of painful bones. Use bone scan, CT or MRI where affordable and likely to change management.
4. **Localised disease**: discuss active surveillance for low-risk disease; offer radical prostatectomy (open or laparoscopic) or referral for radiotherapy to fit men with intermediate- or high-risk disease.
5. **Advanced disease**: bilateral orchidectomy is cost-effective and immediate; medical castration where preferred and affordable; add docetaxel or an androgen receptor pathway inhibitor in fit men when possible.
6. **Supportive care**: analgesia including oral morphine, palliative radiotherapy, management of retention and obstruction, nutritional support, and early involvement of palliative care services.
7. **Follow-up**: PSA every 3–6 months on ADT, with renal function and haemoglobin.`,
        },
        {
          title: 'Common pitfalls in local practice',
          content: `- Treating every man with urinary symptoms as BPH without a DRE or PSA.
- Performing a TURP or open prostatectomy for "BPH" without suspecting cancer, then finding cancer on histology that was never sent.
- Starting an LHRH agonist in a man with spinal metastases without antiandrogen cover.
- Allowing men on ADT to default on injections, then labelling them castration-resistant without measuring testosterone.
- Failing to image the whole spine in a man with back pain until he is paraplegic.
- Undertreating pain because of unfounded fears about morphine.
- Neglecting counselling: the man's wife and family should be involved, with his consent, in discussions about orchidectomy, sexual function and prognosis.

Awareness campaigns, the training of more urologists and oncologists, expanded radiotherapy capacity and health insurance coverage for cancer treatment are the system-level changes most likely to reduce late presentation and mortality.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Prostate cancer is the commonest male cancer in Nigeria, and most men in Nigerian hospital series present with locally advanced or metastatic disease.',
    'Age, African ancestry, family history and germline BRCA2 mutation are the established risk factors.',
    'About 70% of cancers arise in the peripheral zone, which is palpable on DRE; transition-zone and anterior cancers are missed by DRE.',
    'PSA is prostate-specific but not cancer-specific; infection, retention, catheterisation and BPH raise it, and 5-alpha reductase inhibitors roughly halve it.',
    'The ISUP grade groups (1–5) replace the confusing Gleason score range; 3+4=7 (grade group 2) has a better prognosis than 4+3=7 (grade group 3).',
    'MRI before biopsy, with targeted biopsy of PI-RADS 4–5 lesions, detects more significant and fewer insignificant cancers than systematic TRUS biopsy alone.',
    'Active surveillance is the preferred management of low-risk disease; watchful waiting is symptom-directed care for men with limited life expectancy.',
    'Radical prostatectomy and radiotherapy are curative options for localised disease in men with a life expectancy of more than 10 years; ADT alone is not curative.',
    'Bilateral orchidectomy achieves castration within hours, is cheap and avoids adherence problems; LHRH agonists require antiandrogen cover to prevent flare.',
    'Fit men with newly diagnosed metastatic disease benefit from ADT plus a second agent (docetaxel or an androgen receptor pathway inhibitor), not ADT alone.',
    'Castration-resistant disease requires a confirmed castrate testosterone; ADT is continued while further treatments are added.',
    'Metastatic spinal cord compression needs dexamethasone, urgent whole-spine MRI, radiotherapy or surgery, and flare-free ADT within hours, before paralysis is established.',
  ],

  examTips: [
    'When asked about DRE, describe size, consistency, surface, median sulcus, lateral margins, seminal vesicles and rectal mucosal mobility, and state that a normal DRE does not exclude cancer.',
    'Always distinguish active surveillance (curative intent, deferred treatment) from watchful waiting (palliative intent); examiners test this repeatedly.',
    'Know one risk stratification system thoroughly (the EAU low, intermediate and high-risk groups) and be able to apply it to a vignette.',
    'In any question about starting an LHRH agonist, mention testosterone flare and antiandrogen cover, and that orchidectomy or an antagonist is preferred when the cord is threatened.',
    'Be ready to describe subcapsular orchidectomy step by step, including consent issues, because it is a common operation in West African surgical practice and a favourite viva topic.',
    'For a man presenting with retention and a hard prostate, the answer is catheterise, stage and start ADT, not an emergency TURP or prostatectomy.',
    'Quote landmark trials by name and finding (ERSPC, PLCO, PROMIS, PRECISION, ProtecT, CHAARTED, LATITUDE, STAMPEDE) rather than reciting numbers you are unsure of.',
  ],

  clinicalPearls: [
    'New back pain in an elderly man with urinary symptoms is metastatic prostate cancer until proved otherwise; examine the legs and do a PSA the same day.',
    'A PSA above 100 ng/mL with a stony hard prostate is effectively diagnostic of metastatic disease, but obtain histology when it is safe and practical.',
    'After catheterisation for retention a modestly raised PSA is uninterpretable; repeat it later rather than biopsying immediately, but act at once on a grossly elevated value.',
    'Double the PSA of a man taking finasteride or dutasteride for more than 6 months before interpreting it.',
    'A man labelled castration-resistant should have his testosterone measured; missed injections are a common cause of "resistance" in practice.',
    'An advanced cancer with a low PSA and visceral metastases suggests neuroendocrine or ductal differentiation, which responds poorly to hormones.',
    'Fever after transrectal biopsy is urosepsis until proved otherwise; take blood cultures and give intravenous antibiotics that cover resistant Gram-negative organisms.',
    'Ultrasound of the kidneys at diagnosis is cheap and often reveals unsuspected hydronephrosis that changes the urgency of treatment.',
  ],

  commonMistakes: [
    'Diagnosing BPH and planning prostatectomy without a DRE and PSA, and failing to send prostatic chips for histology.',
    'Starting goserelin or leuprorelin in a man with vertebral metastases without antiandrogen cover, precipitating cord compression.',
    'Offering ADT alone as "treatment" to a fit man with localised high-risk disease who could be cured by radical treatment.',
    'Biopsying the prostate in the presence of an untreated urinary tract infection, or repeating PSA too soon after an infection.',
    'Waiting for neurological signs before investigating back pain, or imaging only the painful segment instead of the whole spine.',
    'Stopping ADT when the disease becomes castration-resistant, which allows testosterone to recover and accelerates progression.',
    'Confusing the post-prostatectomy definition of biochemical recurrence (PSA 0.2 ng/mL or more) with the post-radiotherapy Phoenix definition (nadir plus 2 ng/mL).',
  ],

  references: [
    'O’Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, eds. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.',
    'Cornford P, Tilki D, van den Bergh RCN, et al. EAU-EANM-ESTRO-ESUR-ISUP-SIOG Guidelines on Prostate Cancer. Arnhem: European Association of Urology; 2024 (updated annually).',
    'National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Prostate Cancer. Plymouth Meeting, PA: NCCN (current version).',
    'Epstein JI, Egevad L, Amin MB, et al. The 2014 International Society of Urological Pathology (ISUP) Consensus Conference on Gleason Grading of Prostatic Carcinoma. Am J Surg Pathol. 2016;40(2):244–252.',
    'Schröder FH, Hugosson J, Roobol MJ, et al. Screening and prostate-cancer mortality in a randomized European study. N Engl J Med. 2009;360(13):1320–1328.',
    'Ahmed HU, El-Shater Bosaily A, Brown LC, et al. Diagnostic accuracy of multi-parametric MRI and TRUS biopsy in prostate cancer (PROMIS): a paired validating confirmatory study. Lancet. 2017;389(10071):815–822.',
    'Kasivisvanathan V, Rannikko AS, Borghi M, et al. MRI-targeted or standard biopsy for prostate-cancer diagnosis. N Engl J Med. 2018;378(19):1767–1777.',
    'Hamdy FC, Donovan JL, Lane JA, et al. 10-year outcomes after monitoring, surgery, or radiotherapy for localized prostate cancer. N Engl J Med. 2016;375(15):1415–1424.',
    'Hamdy FC, Donovan JL, Lane JA, et al. Fifteen-year outcomes after monitoring, surgery, or radiotherapy for prostate cancer. N Engl J Med. 2023;388(17):1547–1558.',
    'Hofman MS, Lawrentschuk N, Francis RJ, et al. Prostate-specific membrane antigen PET-CT in patients with high-risk prostate cancer before curative-intent surgery or radiotherapy (proPSMA): a prospective, randomised, multicentre study. Lancet. 2020;395(10231):1208–1216.',
    'Sweeney CJ, Chen YH, Carducci M, et al. Chemohormonal therapy in metastatic hormone-sensitive prostate cancer. N Engl J Med. 2015;373(8):737–746.',
    'Fizazi K, Tran N, Fein L, et al. Abiraterone plus prednisone in metastatic, castration-sensitive prostate cancer. N Engl J Med. 2017;377(4):352–360.',
    'Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 62-year-old Nigerian man attends the surgical outpatient clinic for an inguinal hernia. He has no urinary symptoms, but asks whether he should be "checked for prostate cancer" because his elder brother died of it. What is the most appropriate response?',
      options: [
        'Reassure him that screening is not recommended in Nigeria',
        'Arrange an isotope bone scan',
        'Discuss the benefits and harms of testing and offer a PSA with a digital rectal examination',
        'Arrange a transrectal prostate biopsy',
        'Start finasteride to reduce his risk',
      ],
      correctAnswer: 2,
      explanation: 'He has two risk factors (African ancestry and a first-degree relative), so informed PSA testing with DRE, after counselling about false positives, overdiagnosis and treatment side effects, is recommended. Refusing testing ignores his elevated risk. A bone scan is a staging test, not a detection test. Biopsy without a raised PSA, abnormal DRE or MRI lesion is unjustified. Finasteride reduces detection of low-grade cancer but is not licensed for prevention and would halve his PSA, complicating interpretation.',
    },
    {
      id: 'q2',
      question: 'A 70-year-old man presents with acute urinary retention. A urethral catheter is inserted, draining 1200 mL. Blood taken the next morning shows a PSA of 9.2 ng/mL. DRE reveals a smooth, symmetrically enlarged, rubbery gland. What is the best next step regarding the PSA?',
      options: [
        'Repeat the PSA after a period of catheter drainage or after a successful trial without catheter',
        'Arrange an urgent transrectal biopsy before discharge',
        'Start an LHRH agonist',
        'Arrange a bone scan',
        'Ignore the PSA because retention always causes a raised value',
      ],
      correctAnswer: 0,
      explanation: 'Acute retention and catheterisation both raise PSA, so a modestly raised value immediately afterwards is unreliable, and the DRE is benign. Repeating the PSA after some weeks of drainage or after catheter removal gives an interpretable result. Immediate biopsy risks infection in a catheterised man and may be unnecessary. ADT without a diagnosis is inappropriate. A bone scan is not indicated at this PSA without a diagnosis. Ignoring it altogether risks missing cancer, because retention does not explain every raised PSA.',
    },
    {
      id: 'q3',
      question: 'A 58-year-old man has a prostate biopsy. The report states: "Adenocarcinoma, Gleason score 4+3=7 in 4 of 12 cores." Which ISUP grade group does this represent?',
      options: [
        'Grade group 1',
        'Grade group 2',
        'Grade group 4',
        'Grade group 3',
        'Grade group 5',
      ],
      correctAnswer: 3,
      explanation: 'Gleason 4+3=7 means pattern 4 predominates, which is ISUP grade group 3, whereas grade group 2 is 3+4=7, with predominant pattern 3, and carries a better prognosis; the distinction matters for risk group and treatment choice. Grade group 1 is 3+3=6. Grade group 4 is a score of 8 (4+4, 3+5 or 5+3). Grade group 5 is a score of 9 or 10, and examiners frequently test the difference between 3+4 and 4+3.',
    },
    {
      id: 'q4',
      question: 'A 66-year-old man is found to have a raised PSA. Multiparametric MRI shows a 9 mm PI-RADS 5 lesion in the left peripheral zone. What is the most appropriate next step?',
      options: [
        'Repeat MRI in 12 months',
        'Biopsy including targeted cores from the MRI lesion',
        'Radical prostatectomy without biopsy',
        'Start androgen deprivation therapy',
        'Repeat the PSA in 6 months and biopsy only if it rises',
      ],
      correctAnswer: 1,
      explanation: 'A PI-RADS 5 lesion carries a very high likelihood of clinically significant cancer and must be biopsied, with targeted cores from the lesion (plus systematic cores according to local practice), as supported by PRECISION. Surveillance by repeat MRI or PSA alone delays diagnosis of a probably significant cancer. Radical prostatectomy without histological confirmation is not acceptable practice. ADT is never started on an MRI finding alone in a man with presumed localised disease.',
    },
    {
      id: 'q5',
      question: 'Two days after a transrectal ultrasound-guided prostate biopsy, a 64-year-old man presents with rigors, a temperature of 39.4 C, a pulse of 118/min and a blood pressure of 88/52 mmHg. What is the most appropriate immediate management?',
      options: [
        'Oral ciprofloxacin and review in clinic',
        'Urine culture and wait for the result before treatment',
        'Urgent pelvic MRI',
        'Catheterise and discharge with oral antibiotics',
        'Blood cultures, intravenous fluids and intravenous broad-spectrum antibiotics covering resistant Gram-negative organisms',
      ],
      correctAnswer: 4,
      explanation: 'He has septic shock after transrectal biopsy, the most dangerous complication of the procedure, usually caused by rectal Gram-negative organisms that are often fluoroquinolone-resistant. He needs sepsis resuscitation with cultures, fluids and prompt intravenous antibiotics such as a carbapenem or aminoglycoside according to local resistance. Oral ciprofloxacin is inadequate and may not cover the organism. Delaying antibiotics for culture results increases mortality. MRI does not alter immediate management. Discharge is unsafe in a hypotensive patient.',
    },
    {
      id: 'q6',
      question: 'A 54-year-old fit man has a PSA of 6 ng/mL, a normal DRE and grade group 1 cancer in 2 of 12 cores, with a small PI-RADS 3 lesion on MRI. He wants to avoid impotence if possible. What is the preferred management?',
      options: [
        'Watchful waiting with ADT when symptoms develop',
        'Active surveillance with regular PSA, DRE, repeat MRI and biopsy',
        'Bilateral orchidectomy',
        'Radical prostatectomy within 2 weeks',
        'External beam radiotherapy with 3 years of ADT',
      ],
      correctAnswer: 1,
      explanation: 'He has low-risk disease (PSA below 10, grade group 1, cT1c), for which active surveillance is the preferred option: it keeps curative treatment in reserve while avoiding overtreatment and its side effects. Watchful waiting is palliative and suited to men with limited life expectancy, not a fit 54-year-old. Orchidectomy is not a curative treatment and is inappropriate here. Radical prostatectomy is an option but not preferred, given his wish to preserve potency. Long-term ADT with radiotherapy is reserved for high-risk disease.',
    },
    {
      id: 'q7',
      question: 'An 84-year-old man with severe heart failure and chronic obstructive pulmonary disease is found to have grade group 2 prostate cancer with a PSA of 12 ng/mL and no metastases. He is asymptomatic. What is the most appropriate management?',
      options: [
        'Radical prostatectomy',
        'Active surveillance with repeat biopsy',
        'Brachytherapy',
        'Watchful waiting, with ADT if symptoms or metastases develop',
        'Docetaxel chemotherapy',
      ],
      correctAnswer: 3,
      explanation: 'His life expectancy is limited by severe comorbidity, so he is unlikely to benefit from curative treatment of intermediate-risk disease. Watchful waiting, with hormonal treatment reserved for symptomatic progression, is appropriate. Active surveillance implies readiness for radical treatment and repeated biopsies, which he cannot benefit from. Radical prostatectomy and brachytherapy expose him to anaesthetic and treatment harm for little gain. Docetaxel is a treatment for metastatic disease in fit men and has no role here.',
    },
    {
      id: 'q8',
      question: 'A 72-year-old man with newly diagnosed metastatic prostate cancer has back pain, and an X-ray shows sclerotic deposits in the T10 and L2 vertebrae; neurological examination is normal. The urologist plans medical castration. Which regimen is most appropriate to start?',
      options: [
        'Degarelix 240 mg subcutaneously as a loading dose',
        'Goserelin 10.8 mg implant alone',
        'Leuprorelin 22.5 mg depot alone',
        'Finasteride 5 mg orally daily',
        'Tamsulosin 0.4 mg orally daily',
      ],
      correctAnswer: 0,
      explanation: 'With vertebral metastases, a testosterone flare from an LHRH agonist could precipitate spinal cord compression. An LHRH antagonist such as degarelix lowers testosterone within days without a flare and is the safest medical option; bilateral orchidectomy is an equally good alternative. Goserelin or leuprorelin alone would cause a flare; if used, antiandrogen cover must be started first. Finasteride is not a castrating agent. Tamsulosin treats urinary symptoms only and has no effect on the cancer.',
    },
    {
      id: 'q9',
      question: 'A 69-year-old man with known metastatic prostate cancer presents with 5 days of worsening thoracic back pain and, since this morning, difficulty walking and numbness below the umbilicus. What should be done first?',
      options: [
        'Arrange an isotope bone scan',
        'Prescribe oral morphine and review in outpatient clinic',
        'Arrange a CT of the abdomen within the week',
        'Start an LHRH agonist and review in 2 weeks',
        'Give high-dose dexamethasone and arrange urgent whole-spine MRI',
      ],
      correctAnswer: 4,
      explanation: 'He has metastatic spinal cord compression with a sensory level and motor weakness. Immediate high-dose dexamethasone and urgent MRI of the whole spine, followed by radiotherapy or surgical decompression, give the best chance of preserving walking. A bone scan cannot show cord compression. Analgesia alone and outpatient review would allow progression to paraplegia. CT of the abdomen is irrelevant. An LHRH agonist without cover could worsen compression through flare; flare-free ADT is started once the emergency is addressed.',
    },
    {
      id: 'q10',
      question: 'A 75-year-old man presents with anuria for 24 hours. He has a stony hard prostate on DRE and a PSA of 340 ng/mL. Ultrasound shows bilateral hydronephrosis with an empty bladder. Serum potassium is 6.8 mmol/L. After treating the hyperkalaemia, what is the most appropriate next step?',
      options: [
        'Urethral catheterisation alone',
        'Emergency radical prostatectomy',
        'Bilateral percutaneous nephrostomies',
        'Intravenous furosemide',
        'Transurethral resection of the prostate',
      ],
      correctAnswer: 2,
      explanation: 'An empty bladder with bilateral hydronephrosis indicates ureteric obstruction at the trigone from locally advanced cancer, not bladder outflow obstruction. The kidneys must be decompressed, and percutaneous nephrostomy is usually the most reliable route because retrograde stenting is often impossible. A urethral catheter will not relieve ureteric obstruction. Radical surgery has no place in metastatic disease. Furosemide cannot overcome mechanical obstruction. TURP relieves outflow obstruction, not ureteric obstruction. ADT should also be started.',
    },
    {
      id: 'q11',
      question: 'A 67-year-old man consents to bilateral subcapsular orchidectomy for metastatic prostate cancer. What is the commonest early complication of this operation?',
      options: [
        'Scrotal haematoma',
        'Urinary retention',
        'Testosterone flare',
        'Spinal cord compression',
        'Lower limb lymphoedema',
      ],
      correctAnswer: 0,
      explanation: 'Scrotal haematoma is the commonest early complication of orchidectomy and is prevented by meticulous haemostasis of the cut tunica and cord. Orchidectomy causes an immediate fall in testosterone, so there is no flare, which is why it is safe in men with vertebral metastases. Retention is not a characteristic complication, although it can follow spinal anaesthesia. Cord compression is a feature of the disease, not the operation. Lymphoedema relates to pelvic nodal disease or node dissection.',
    },
    {
      id: 'q12',
      question: 'A fit 64-year-old man has newly diagnosed metastatic prostate cancer with liver metastases and more than ten bone metastases, including the femora and ribs. His performance status is good. Which treatment offers the best expected survival?',
      options: [
        'Bicalutamide 150 mg daily alone',
        'Watchful waiting until symptoms develop',
        'Radical prostatectomy',
        'Palliative radiotherapy to the prostate alone',
        'Androgen deprivation therapy combined with docetaxel or an androgen receptor pathway inhibitor',
      ],
      correctAnswer: 4,
      explanation: 'He has high-volume metastatic hormone-sensitive disease. Trials such as CHAARTED, LATITUDE and STAMPEDE showed that adding docetaxel or an androgen receptor pathway inhibitor (for example abiraterone) to ADT improves overall survival compared with ADT alone in fit men. Bicalutamide monotherapy is inferior to castration in metastatic disease. Watchful waiting wastes the survival benefit of early treatment. Radical prostatectomy has no role in established metastatic disease. Prostate radiotherapy improves survival only in low-volume disease.',
    },
    {
      id: 'q13',
      question: 'A man with metastatic prostate cancer has been on 3-monthly goserelin for 2 years. His PSA has risen on three consecutive tests from a nadir of 1.0 to 6.4 ng/mL. Before labelling him castration-resistant, which test is essential?',
      options: [
        'Repeat bone scan',
        'Serum testosterone',
        'Free-to-total PSA ratio',
        'Prostate biopsy',
        'Serum alkaline phosphatase',
      ],
      correctAnswer: 1,
      explanation: 'Castration resistance is defined as progression despite a castrate testosterone (below 50 ng/dL). Measuring testosterone confirms that castration is effective; missed or delayed injections are a common cause of an apparent rise. A bone scan helps assess radiological progression but cannot define castration resistance. The free-to-total ratio is used in diagnosis, not monitoring. Repeat biopsy is rarely needed, mainly when neuroendocrine change is suspected. Alkaline phosphatase reflects bone turnover but does not confirm castrate status.',
    },
    {
      id: 'q14',
      question: 'A 61-year-old man underwent radical prostatectomy 2 years ago for grade group 3 cancer, with an undetectable PSA afterwards. His PSA is now 0.25 ng/mL and, on repeat, 0.32 ng/mL. What is the most appropriate interpretation and plan?',
      options: [
        'Normal variation; no action needed',
        'Phoenix biochemical failure; start chemotherapy',
        'Castration-resistant disease; start enzalutamide',
        'Biochemical recurrence; restage and consider early salvage radiotherapy',
        'Benign prostatic hyperplasia regrowth; start tamsulosin',
      ],
      correctAnswer: 3,
      explanation: 'After radical prostatectomy the PSA should be undetectable; a confirmed value of 0.2 ng/mL or more is biochemical recurrence. He should be restaged (PSMA PET-CT if available) and offered early salvage radiotherapy, which works best at low PSA. The Phoenix definition (nadir plus 2 ng/mL) applies after radiotherapy, not surgery, and chemotherapy is not indicated. He has never had ADT, so he cannot be castration-resistant. The prostate has been removed, so BPH cannot regrow.',
    },
    {
      id: 'q15',
      question: 'A 77-year-old man with metastatic prostate cancer presents with confusion, constipation and polyuria. Serum corrected calcium is 3.4 mmol/L and creatinine is mildly raised. What is the most appropriate initial treatment?',
      options: [
        'Oral calcium restriction alone',
        'Intravenous furosemide as the first measure',
        'Intravenous normal saline rehydration followed by an intravenous bisphosphonate',
        'Oral prednisolone alone',
        'Haemodialysis',
      ],
      correctAnswer: 2,
      explanation: 'Symptomatic hypercalcaemia of this degree is treated first with vigorous intravenous normal saline, because patients are volume-depleted, followed by an intravenous bisphosphonate such as zoledronic acid adjusted to renal function, plus treatment of the cancer. Dietary restriction alone is inadequate. Furosemide before rehydration worsens dehydration and is no longer routine. Corticosteroids are useful in haematological malignancy or vitamin D excess, not as sole treatment here. Dialysis is reserved for refractory cases or severe renal failure.',
    },
    {
      id: 'q16',
      question: 'A 68-year-old man has a stony hard prostate, a PSA of 4.1 ng/mL, and extensive liver and lung metastases on CT. Biopsy shows a poorly differentiated tumour. Which diagnosis best explains the low PSA?',
      options: [
        'Benign prostatic hyperplasia',
        'Acinar adenocarcinoma, grade group 1',
        'Granulomatous prostatitis',
        'Laboratory error',
        'Small cell (neuroendocrine) carcinoma of the prostate',
      ],
      correctAnswer: 4,
      explanation: 'Extensive visceral metastases with a low PSA suggest a tumour that produces little PSA, typically small cell neuroendocrine carcinoma or another poorly differentiated variant; these respond poorly to ADT and are treated with platinum-based chemotherapy. BPH and granulomatous prostatitis do not cause visceral metastases. Grade group 1 acinar cancer rarely metastasises and produces PSA in proportion to volume. Laboratory error is possible but should not be assumed before considering this recognised pattern; immunohistochemistry confirms the type.',
    },
    {
      id: 'q17',
      question: 'A 57-year-old man has localised prostate cancer: PSA 14 ng/mL, grade group 3, cT2b, with negative staging. He has a life expectancy of more than 15 years and wants curative treatment. Which option is most appropriate?',
      options: [
        'Radical prostatectomy with pelvic lymph node dissection, or EBRT with short-term ADT',
        'Bilateral orchidectomy alone',
        'Watchful waiting',
        'Bicalutamide 50 mg daily alone',
        'Docetaxel chemotherapy',
      ],
      correctAnswer: 0,
      explanation: 'He has unfavourable intermediate-risk localised disease and a long life expectancy, so radical treatment with curative intent is indicated: radical prostatectomy with lymph node dissection, or external beam radiotherapy with about 4–6 months of ADT. Orchidectomy and bicalutamide are not curative for localised disease and would subject him to hormonal side effects without cure. Watchful waiting is for men with limited life expectancy. Docetaxel is used in metastatic disease, not as primary treatment of localised cancer.',
    },
    {
      id: 'q18',
      question: 'Six months after radical retropubic prostatectomy, a 63-year-old man complains of leaking urine when he coughs or lifts. Which structure is most important for continence after this operation?',
      options: [
        'The internal (bladder neck) sphincter',
        'The detrusor muscle',
        'The external (rhabdo)sphincter at the prostatic apex',
        'The neurovascular bundles',
        'The bulbospongiosus muscle',
      ],
      correctAnswer: 2,
      explanation: 'Radical prostatectomy removes the bladder neck mechanism along with the prostate, so continence depends on the external striated sphincter at the apex. Careful apical dissection preserving urethral length and the sphincter reduces stress incontinence, which is treated with pelvic floor exercises and, if persistent, a sling or artificial sphincter. The detrusor does not maintain continence. The neurovascular bundles mainly govern erection. Bulbospongiosus helps expel urine and semen from the bulbar urethra but does not provide continence.',
    },
    {
      id: 'q19',
      question: 'A 74-year-old man on long-term LHRH agonist therapy for 4 years attends follow-up. Which complication of androgen deprivation should be specifically assessed and prevented?',
      options: [
        'Hyperthyroidism',
        'Osteoporosis and fragility fractures',
        'Polycythaemia',
        'Hypoglycaemia',
        'Hyperkalaemia',
      ],
      correctAnswer: 1,
      explanation: 'Long-term ADT causes progressive bone loss and increases fracture risk; men should receive calcium and vitamin D, be encouraged to exercise, have bone health assessed, and receive a bisphosphonate or denosumab when indicated. ADT causes anaemia rather than polycythaemia, and insulin resistance with hyperglycaemia rather than hypoglycaemia. Hyperthyroidism is not a recognised effect (apalutamide is associated with hypothyroidism). Hyperkalaemia is not a feature of ADT, although abiraterone can cause hypokalaemia.',
    },
    {
      id: 'q20',
      question: 'A 71-year-old man starts abiraterone acetate 1000 mg daily for castration-resistant prostate cancer. Why is prednisolone prescribed with it?',
      options: [
        'To reduce bone pain from metastases',
        'To prevent testosterone flare',
        'To treat the anaemia of chronic disease',
        'To prevent mineralocorticoid excess caused by CYP17 inhibition',
        'To increase the absorption of abiraterone',
      ],
      correctAnswer: 3,
      explanation: 'Abiraterone inhibits CYP17, which blocks cortisol synthesis; the resulting rise in ACTH drives excess mineralocorticoid production, causing hypertension, hypokalaemia and fluid retention. Low-dose prednisolone replaces glucocorticoid and suppresses ACTH, preventing this. It may modestly help pain, but that is not the reason it is given. Flare relates to LHRH agonists, not abiraterone. Steroids do not treat the anaemia. Absorption of abiraterone is affected by food, not by prednisolone.',
    },
    {
      id: 'q21',
      question: 'A 79-year-old man with a stony hard prostate, PSA 180 ng/mL and sclerotic pelvic deposits presents in acute urinary retention. He is hormone-naive. After catheterisation, what is the most appropriate management?',
      options: [
        'Emergency transurethral resection of the prostate the same day',
        'Start androgen deprivation therapy and plan a trial without catheter after some weeks',
        'Emergency radical prostatectomy',
        'Long-term catheter without further treatment',
        'Start tamsulosin and remove the catheter the next day',
      ],
      correctAnswer: 1,
      explanation: 'Hormone-naive cancer usually shrinks with ADT, so starting ADT (orchidectomy, antagonist, or agonist with antiandrogen cover) and attempting catheter removal after 2–3 months often succeeds without surgery. Channel TURP is kept for men who fail this or are castration-resistant. Radical prostatectomy has no role in metastatic disease. A long-term catheter without treating the cancer neglects both palliation and survival. An early trial with tamsulosin alone is very likely to fail in a gland obstructed by bulky tumour.',
    },
    {
      id: 'q22',
      question: 'A 55-year-old man asks why prostate cancer so often spreads to his lumbar spine and pelvis rather than to his lungs first. Which anatomical feature best explains this pattern?',
      options: [
        'Direct lymphatic drainage to the thoracic duct',
        'Arterial supply from the inferior vesical artery',
        'Direct invasion through Denonvilliers fascia',
        'Drainage of the prostate into the portal venous system',
        'Valveless communications between the prostatic venous plexus and the vertebral venous plexus',
      ],
      correctAnswer: 4,
      explanation: 'The prostatic venous plexus communicates with the valveless vertebral venous plexus of Batson; reversed flow with raised intra-abdominal pressure carries tumour cells directly to the lumbar spine and pelvis, bypassing the lungs. Lymphatic spread goes first to pelvic nodes, not straight to the thoracic duct. Arterial supply does not explain metastatic distribution. Denonvilliers fascia acts as a barrier to posterior spread rather than a route to bone. The prostate does not drain into the portal system, so liver metastases are late.',
    },
    {
      id: 'q23',
      question: 'A 60-year-old man has been taking dutasteride for 2 years for benign prostatic hyperplasia. His PSA is now 3.2 ng/mL, compared with 2.4 ng/mL a year ago. DRE is benign. How should this result be interpreted?',
      options: [
        'Approximately doubled to about 6.4 ng/mL, so the rise warrants further assessment',
        'Normal, because it is below 4 ng/mL',
        'Falsely raised by dutasteride and should be ignored',
        'Diagnostic of prostate cancer',
        'Uninterpretable on dutasteride, so PSA should not be measured',
      ],
      correctAnswer: 0,
      explanation: '5-alpha reductase inhibitors roughly halve PSA after 6–12 months, so his value corresponds to about 6.4 ng/mL. Moreover, any sustained rise in PSA while on dutasteride is suspicious and warrants further assessment, such as MRI. Taking the value at face value as normal ignores the drug effect. Dutasteride lowers rather than raises PSA. No PSA value is diagnostic of cancer on its own. PSA remains useful on these drugs if the effect is corrected for.',
    },
    {
      id: 'q24',
      question: 'Which feature on digital rectal examination most strongly suggests locally advanced (T3) prostate cancer rather than organ-confined disease?',
      options: [
        'A smooth, symmetrical enlargement',
        'A palpable median sulcus',
        'A tender, boggy gland',
        'A hard, irregular mass extending beyond the lateral margin of the gland into the seminal vesicle region',
        'A single small hard nodule confined to one lobe',
      ],
      correctAnswer: 3,
      explanation: 'Extension of a hard, irregular tumour beyond the lateral margin or into the seminal vesicles indicates spread through the capsule (T3a) or seminal vesicle invasion (T3b). Smooth symmetrical enlargement with a palpable median sulcus is typical of BPH. A tender, boggy gland suggests prostatitis. A small nodule confined to one lobe represents T2a, organ-confined disease. Clinical T stage is assigned on DRE and, increasingly, MRI rather than on biopsy findings.',
    },
    {
      id: 'q25',
      question: 'A 73-year-old man with castration-resistant prostate cancer has severe pain localised to a metastasis in the right iliac bone, despite regular oral morphine. There is no fracture. What is the most effective additional treatment for this localised pain?',
      options: [
        'Increase the morphine dose fourfold',
        'Stop androgen deprivation therapy',
        'Single-fraction palliative external beam radiotherapy to the painful site',
        'Bilateral orchidectomy',
        'Oral bicalutamide 50 mg daily',
      ],
      correctAnswer: 2,
      explanation: 'Single-fraction palliative radiotherapy (for example 8 Gy) relieves pain from a localised bone metastasis in most patients and is as effective as multiple fractions for pain. A fourfold increase in morphine is excessive and risks toxicity; doses are titrated gradually. ADT must be continued in CRPC, because stopping it allows testosterone to recover. Orchidectomy adds nothing if testosterone is already castrate. Adding bicalutamide gives little benefit in CRPC and will not relieve focal pain reliably.',
    },
  ],
};

export default article;
