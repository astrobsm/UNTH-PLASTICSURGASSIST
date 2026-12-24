import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Prostate Cancer: Diagnosis, Risk Stratification and Surgical Management`,

  overview: `Prostate cancer is a malignant tumour of the prostate gland, and in more than 95% of cases it is an acinar adenocarcinoma arising from the glandular epithelium of the peripheral zone. It is the commonest cancer diagnosed in men in most of the world and one of the leading causes of cancer death in men. It is also a disease of extraordinary biological range: at one end are small, low-grade tumours that will never trouble the patient in his lifetime, and at the other are aggressive cancers that spread to bone, cause spinal cord compression, renal failure and pain, and kill within a few years. The central task of the clinician is to tell these apart and to match treatment to the threat, avoiding both overtreatment of indolent disease and undertreatment of lethal disease.

For the surgeon the disease presents in three broad settings. The first is localised disease, where the question is whether to watch, operate or irradiate, and where radical prostatectomy is one of the curative options. The second is locally advanced disease, where surgery may form part of multimodal treatment and where the urologist manages obstruction of the bladder outlet and the ureters. The third is metastatic disease, where bilateral subcapsular orchidectomy remains a cheap, immediate and effective form of androgen deprivation, and where surgical palliation (channel transurethral resection, nephrostomy, decompression of the spinal cord) relieves complications.

Men of African ancestry carry the highest incidence and mortality from prostate cancer in the world. In Nigeria prostate cancer is the commonest cancer in men in GLOBOCAN estimates, and hospital series from across the country, including Enugu, consistently describe late presentation, with most men arriving with locally advanced or metastatic disease, high PSA values and bone pain. Limited access to PSA testing, multiparametric MRI, PSMA imaging, radiotherapy and the newer hormonal agents, together with out-of-pocket payment, means that the Nigerian surgeon must know both the international standard of care and how to deliver the best achievable care with the resources available.

This lecture covers the epidemiology, surgical anatomy and pathology of prostate cancer, PSA and early detection, diagnosis by MRI and biopsy, Gleason and ISUP grading, staging and risk stratification, the choice of treatment for localised disease, the technique and complications of radical prostatectomy, management of biochemical recurrence and of advanced and metastatic disease, special groups, and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe the epidemiology and risk factors of prostate cancer, including the burden in men of African ancestry and in Nigeria`,
    `Relate the zonal and fascial anatomy of the prostate, the neurovascular bundles and the urinary sphincter to the clinical features of the disease and to the steps and complications of radical prostatectomy`,
    `Interpret PSA and its derivatives, explain the controversy surrounding screening, and counsel a man about early detection`,
    `Plan the diagnostic pathway using digital rectal examination, multiparametric MRI with PI-RADS scoring and prostate biopsy, and interpret Gleason scores and ISUP grade groups`,
    `Stage prostate cancer with the TNM system and appropriate imaging, and allocate patients to low, intermediate and high risk groups`,
    `Compare active surveillance, watchful waiting, radical prostatectomy and radiotherapy for localised disease, and select treatment according to risk, life expectancy and patient preference`,
    `Outline the operative principles of radical prostatectomy and pelvic lymph node dissection and manage their early and late complications`,
    `Define biochemical recurrence and castration resistance and outline salvage and systemic treatment`,
    `Manage metastatic prostate cancer and its emergencies, including androgen deprivation by bilateral orchidectomy or drugs, spinal cord compression and upper tract obstruction`,
    `Adapt diagnosis and treatment to a resource-limited Nigerian setting`,
  ],

  sections: [
    {
      title: `Definitions and epidemiology`,
      content: `Precise terms are needed because treatment decisions turn on them.

- **Prostate cancer**: a malignant epithelial tumour of the prostate, almost always acinar adenocarcinoma.
- **Clinically significant prostate cancer**: cancer with enough malignant potential to threaten life or health if left untreated, usually defined as ISUP grade group 2 or higher. Definitions vary between studies, and some also use tumour volume.
- **Localised disease**: cancer confined to the prostate (T1–T2, N0, M0).
- **Locally advanced disease**: cancer extending through the capsule or into the seminal vesicles or adjacent organs (T3–T4), or with regional node involvement (N1), without distant metastasis.
- **Metastatic disease**: spread beyond the regional nodes, most often to bone.
- **Biochemical recurrence**: a rise in PSA after curative treatment without clinical or radiological evidence of disease.
- **Castration-resistant prostate cancer (CRPC)**: progression despite castrate serum testosterone (below 50 ng/dL, about 1.7 nmol/L).`,
      subsections: [
        {
          title: `Global burden`,
          content: `GLOBOCAN 2020 estimated about 1.4 million new cases and about 375,000 deaths from prostate cancer worldwide, making it the second most commonly diagnosed cancer in men globally and the leading male cancer in more than half of the world's countries. Incidence varies more than tenfold between regions. Much of this variation reflects PSA testing: in countries where PSA testing became widespread, incidence rose sharply as small, often indolent cancers were found, while mortality changed far less. Autopsy studies show that histological prostate cancer is present in a large proportion of elderly men who died of something else, which is the biological basis of overdiagnosis.

Mortality is a better measure of the real burden than incidence. Mortality rates are highest in the Caribbean and in sub-Saharan Africa, populations largely of West African ancestry.`,
        },
        {
          title: `Prostate cancer in Nigeria and West Africa`,
          content: `In Nigeria prostate cancer is the commonest cancer in men and a leading cause of male cancer death in GLOBOCAN estimates and in hospital-based and population-based cancer registries. The defining feature of Nigerian hospital series is late presentation. Most men present with lower urinary tract symptoms, urinary retention, bone pain, weakness of the lower limbs or anaemia, and a large proportion already have locally advanced or metastatic disease and PSA values in the hundreds or thousands. Early, screen-detected localised disease, the dominant pattern in high-income countries, is uncommon.

Reasons include the absence of organised early detection, the belief that urinary symptoms are a normal part of ageing, the use of herbal remedies and patent medicine vendors before hospital care, cost, and fear of orchidectomy. Exact local incidence and stage distributions vary between registries and over time, so quote figures only from a named source.`,
        },
        {
          title: `Risk factors`,
          content: `| Factor | Effect | Comment |
|---|---|---|
| Age | Strongest risk factor | Rare below 40 years; incidence rises steeply after 50 years |
| African ancestry | Higher incidence, earlier onset, higher mortality | Seen in Black men in the USA, Caribbean and West Africa |
| Family history | Risk roughly doubles with one affected first-degree relative | Higher with several relatives or onset below 55 years |
| Germline mutations | BRCA2 especially, also BRCA1, ATM, CHEK2, HOXB13, mismatch repair genes (Lynch syndrome) | BRCA2 carriers have more aggressive disease |
| Obesity and diet | Associated with more aggressive disease | Evidence weaker; not causal proof |
| Androgens | Required for development | Men castrated before puberty do not develop prostate cancer |

5-alpha reductase inhibitors (finasteride, dutasteride) reduce the overall incidence of prostate cancer in trials but are not licensed for prevention, and they lower PSA by about half, which must be allowed for when PSA is interpreted.`,
        },
      ],
    },
    {
      title: `Surgical anatomy of the prostate`,
      content: `The prostate is a fibromuscular and glandular organ, the size of a walnut in a young man (about 20 g), lying below the bladder neck and surrounding the prostatic urethra. Its base abuts the bladder neck, its apex rests on the urogenital diaphragm and the external sphincter, its anterior surface faces the retropubic space of Retzius, and its posterior surface lies against the rectum, separated by Denonvilliers' fascia. The posterior relation is why the gland can be palpated per rectum and biopsied through the rectum or the perineum.`,
      subsections: [
        {
          title: `Zonal anatomy (McNeal)`,
          content: `| Zone | Share of glandular tissue | Disease relevance |
|---|---|---|
| Peripheral zone | About 70% | Origin of about 70% of cancers; palpable on rectal examination |
| Transition zone | About 5% in youth, enlarges with age | Site of benign prostatic hyperplasia; origin of about 20% of cancers, often found at transurethral resection |
| Central zone | About 25% | Surrounds the ejaculatory ducts; about 5–10% of cancers, sometimes aggressive |
| Anterior fibromuscular stroma | Non-glandular | Anterior tumours are missed by rectal examination and by posterior biopsies |

The peripheral origin of most cancers explains why early prostate cancer rarely causes urinary symptoms: it lies away from the urethra. When an elderly man with prostate cancer has lower urinary tract symptoms, coexisting benign prostatic hyperplasia is often the cause, unless the tumour is advanced.`,
        },
        {
          title: `Fascia, nerves and vessels`,
          content: `- **Endopelvic fascia** covers the levator ani; it is incised lateral to the prostate during retropubic prostatectomy.
- **Puboprostatic ligaments** anchor the anterior prostate to the pubis.
- **Dorsal venous complex (Santorini's plexus)** lies anterior to the prostate and urethra and receives the deep dorsal vein of the penis. It is the main source of bleeding in open prostatectomy and must be controlled before the urethra is divided.
- **Neurovascular bundles** run posterolateral to the prostate between the layers of the lateral pelvic fascia and carry the cavernous nerves from the pelvic plexus to the corpora cavernosa. Walsh and Donker showed in 1982 that preserving them could preserve erections, the basis of nerve-sparing prostatectomy.
- **Denonvilliers' fascia** separates the prostate and seminal vesicles from the rectum and is the plane of posterior dissection.
- **Arterial supply** is from the inferior vesical artery (prostatic branches) with contributions from the middle rectal and internal pudendal arteries. Accessory pudendal arteries may contribute to erectile blood flow.
- **Venous drainage** is to the prostatic plexus and internal iliac veins and communicates with the valveless vertebral venous plexus (Batson), one explanation for the predilection for spinal metastases.
- **Lymphatic drainage** is to the obturator, internal iliac, external iliac and presacral nodes; the obturator and internal iliac nodes are usually the first involved.`,
        },
        {
          title: `The continence mechanism`,
          content: `Continence after prostatectomy depends on the external (rhabdosphincter) striated urethral sphincter at the apex and on the membranous urethra. The bladder neck (internal) sphincter is removed with the gland. Preserving maximal membranous urethral length, careful apical dissection, and reconstruction of the posterior musculofascial plate (the Rocco stitch) aim to hasten return of continence. Damage to the external sphincter at the apex is the main cause of permanent stress incontinence after radical prostatectomy.`,
        },
      ],
    },
    {
      title: `Pathology, grading and natural history`,
      content: `Acinar adenocarcinoma accounts for the great majority of prostate cancers. It is characterised histologically by small crowded glands lacking a basal cell layer, with nuclear enlargement and prominent nucleoli; immunohistochemistry shows loss of basal cell markers (p63, high molecular weight cytokeratin) and expression of alpha-methylacyl-CoA racemase (AMACR). High-grade prostatic intraepithelial neoplasia (PIN) is a precursor lesion. Less common types include ductal adenocarcinoma, intraductal carcinoma, mucinous carcinoma, and neuroendocrine or small cell carcinoma, which behaves aggressively, often has a low PSA and responds poorly to hormonal treatment.`,
      subsections: [
        {
          title: `Gleason score and ISUP grade groups`,
          content: `The Gleason system grades the architectural pattern of the tumour at low magnification. Patterns 1 and 2 are no longer assigned on biopsy, so in modern practice the lowest score is 3+3. On a biopsy the Gleason score is the most common pattern plus the highest grade pattern; on a prostatectomy specimen it is the primary plus the secondary pattern. Because a score of 6 was in practice the lowest, patients wrongly believed they had an intermediate cancer, so the International Society of Urological Pathology introduced grade groups in 2014.

| ISUP grade group | Gleason score | Behaviour |
|---|---|---|
| 1 | 3+3 = 6 | Very low metastatic potential |
| 2 | 3+4 = 7 | Favourable intermediate |
| 3 | 4+3 = 7 | Unfavourable intermediate |
| 4 | 4+4, 3+5 or 5+3 = 8 | High grade |
| 5 | 9 or 10 | Highest grade, worst prognosis |

Note that 3+4 and 4+3 are not equivalent: the predominant pattern matters, and 4+3 carries a substantially worse prognosis. The pathology report should also give the number and percentage of positive cores, the maximum core length involved, perineural invasion and the presence of cribriform pattern or intraductal carcinoma, both of which are adverse.`,
        },
        {
          title: `Patterns of spread`,
          content: `- **Local spread**: through the capsule (extraprostatic extension), often along perineural spaces, into the seminal vesicles, bladder base and trigone (causing ureteric obstruction), and rarely into the rectum, which Denonvilliers' fascia usually resists.
- **Lymphatic spread**: to obturator and internal iliac nodes first, then common iliac and para-aortic nodes; supraclavicular nodes in advanced disease.
- **Haematogenous spread**: overwhelmingly to bone, especially the axial skeleton (lumbar spine, pelvis, ribs, proximal femur). Bone metastases are characteristically osteoblastic (sclerotic) on plain X-ray, unlike most other cancers. Visceral spread to lung and liver occurs late and carries a poor prognosis.`,
        },
        {
          title: `Natural history`,
          content: `The behaviour of untreated prostate cancer depends mainly on grade. Grade group 1 cancer rarely metastasises, and many men with such tumours die of other causes. High-grade cancers progress over a few years. Once metastatic, prostate cancer initially responds to androgen deprivation in almost every patient, but resistance eventually emerges, after a median of about 2–3 years in older series, and the disease becomes castration resistant. Modern combination treatment has prolonged survival substantially.`,
        },
      ],
    },
    {
      title: `Clinical features`,
      content: `Early, organ-confined prostate cancer is usually asymptomatic. Symptoms usually signal either coincidental benign enlargement or advanced disease.`,
      subsections: [
        {
          title: `Presentations`,
          content: `| Setting | Features |
|---|---|
| Screen or opportunistic detection | Raised PSA, abnormal rectal examination, no symptoms |
| Incidental | Cancer found in tissue from transurethral resection of the prostate or open prostatectomy for presumed benign enlargement |
| Local disease | Lower urinary tract symptoms, haematuria, haemospermia, acute or chronic urinary retention |
| Locally advanced | Ureteric obstruction with loin pain, uraemia and anuria; perineal or rectal pain; lower limb oedema from nodal or venous obstruction |
| Metastatic | Bone pain (back, hips), pathological fracture, weight loss, anaemia, spinal cord compression, hypercalcaemia (less common than in other cancers) |
| Paraneoplastic or haematological | Disseminated intravascular coagulation, bone marrow failure with leucoerythroblastic anaemia |

In Nigerian practice the man who walks into clinic with urinary retention, back pain, weight loss and a hard prostate is typical rather than exceptional.`,
        },
        {
          title: `Examination`,
          content: `A full examination includes general condition and performance status, pallor, supraclavicular and inguinal nodes, a palpable bladder, renal angle tenderness, lower limb oedema, spinal tenderness, and a complete neurological examination of the lower limbs, including power, sensory level, reflexes and anal tone, in every man with back pain.

On digital rectal examination the typical cancer is a hard, irregular, sometimes nodular gland with loss of the median sulcus; advanced tumours may extend laterally to the pelvic side wall or upwards into the seminal vesicles, and the rectal mucosa may be fixed. A benign gland is smooth, rubbery and symmetrical with a preserved sulcus. Rectal examination is subjective and misses anterior and small tumours, but a proportion of cancers, some of them high grade, are found in men whose PSA is below the usual threshold, so an abnormal examination alone warrants investigation.`,
        },
        {
          title: `Urological and oncological emergencies`,
          content: `- **Metastatic spinal cord compression**: back pain, often worse lying down or on coughing, then leg weakness, sensory level and sphincter disturbance. Treat as an emergency: dexamethasone, urgent MRI of the whole spine, and decompression or radiotherapy.
- **Acute urinary retention**: catheterise; avoid a trial without catheter until the cancer is treated.
- **Bilateral ureteric obstruction with renal failure**: hyperkalaemia, acidosis and uraemia; needs urgent drainage by percutaneous nephrostomy and immediate androgen deprivation.
- **Pathological fracture**: orthopaedic fixation followed by radiotherapy.
- **Hypercalcaemia and DIC**: uncommon but life-threatening.`,
        },
      ],
    },
    {
      title: `PSA and early detection`,
      content: `Prostate-specific antigen is a serine protease (kallikrein 3) produced by prostatic epithelial cells that liquefies semen. Small amounts leak into the blood. PSA is prostate specific, not cancer specific: any process that disrupts the architecture of the gland raises it.`,
      subsections: [
        {
          title: `Causes of a raised PSA`,
          content: `| Category | Examples |
|---|---|
| Malignant | Prostate cancer |
| Benign enlargement | Benign prostatic hyperplasia (PSA rises with gland volume) |
| Inflammation and infection | Acute or chronic prostatitis, urinary tract infection |
| Instrumentation and trauma | Catheterisation, cystoscopy, biopsy, recent urinary retention |
| Physiological | Increasing age, recent ejaculation, vigorous cycling (minor effect) |
| Factors that lower PSA | 5-alpha reductase inhibitors (halve PSA), obesity (haemodilution), androgen deprivation |

After prostatitis or instrumentation, repeat the PSA after about 6 weeks, once infection has been treated, before acting on a moderately raised value.`,
        },
        {
          title: `Thresholds and PSA derivatives`,
          content: `There is no PSA level below which cancer is impossible. A threshold of 4 ng/mL has been used traditionally, but cancer, including high-grade cancer, is found in a proportion of men with lower values, and many men above 4 ng/mL have no cancer. Many guidelines use age-specific reference ranges or lower thresholds in younger men and men of African ancestry, and now use MRI rather than PSA alone to decide on biopsy.

- **PSA density** (PSA divided by prostate volume on ultrasound or MRI): above 0.15 ng/mL/cc raises the suspicion of clinically significant cancer and is useful with an equivocal MRI.
- **Free to total PSA ratio**: a lower ratio (below about 10–15%) favours cancer when total PSA is in the 4–10 ng/mL range.
- **PSA velocity and doubling time**: a rapid rise is concerning; PSA doubling time is mainly used after treatment.
- **Newer markers** (Prostate Health Index, 4Kscore, urine PCA3, risk calculators) refine selection for biopsy but are rarely available in Nigeria.`,
        },
        {
          title: `The screening controversy`,
          content: `Two large trials gave apparently conflicting results. The European Randomized Study of Screening for Prostate Cancer (ERSPC) showed that PSA screening reduced prostate cancer mortality by about a fifth, at the cost of substantial overdiagnosis and overtreatment. The American PLCO trial found no mortality difference, but a large proportion of its control arm had PSA tests outside the trial, so it compared screening with opportunistic screening.

The current consensus is that population screening is not recommended, but that well-informed men should be offered shared decision-making about PSA testing, usually from about 50 years, from about 45 years in men of African ancestry or with a family history, and from about 40 years in BRCA2 carriers. The harms of screening are reduced by using MRI before biopsy and active surveillance for low-risk cancer. Guidelines differ in detail; the EAU, NCCN and national guidelines should be consulted. Given the late presentation and high mortality in Nigeria, many Nigerian urologists advocate awareness campaigns and opportunistic testing of men of 40–45 years and above who request it, after counselling.`,
        },
      ],
    },
    {
      title: `Diagnosis: MRI and prostate biopsy`,
      content: `The modern diagnostic pathway for a man with a raised PSA or abnormal rectal examination is: confirm the PSA (and exclude infection), perform multiparametric MRI (mpMRI) before biopsy, then perform targeted and, usually, systematic biopsy. The PRECISION trial showed that an MRI pathway with targeted biopsy detected more clinically significant cancer and less insignificant cancer than standard transrectal systematic biopsy, and allowed about a quarter of men to avoid biopsy.`,
      subsections: [
        {
          title: `Multiparametric MRI and PI-RADS`,
          content: `mpMRI combines T2-weighted, diffusion-weighted and dynamic contrast-enhanced sequences. Lesions are scored with the Prostate Imaging Reporting and Data System (PI-RADS version 2.1).

| PI-RADS | Likelihood of clinically significant cancer | Usual action |
|---|---|---|
| 1 | Very low | No biopsy if clinical risk low |
| 2 | Low | No biopsy if clinical risk low |
| 3 | Equivocal | Biopsy if PSA density high or other risk factors; otherwise surveillance |
| 4 | High | Targeted biopsy |
| 5 | Very high | Targeted biopsy |

MRI also provides local staging: extraprostatic extension, seminal vesicle invasion and nodal enlargement. A negative MRI does not exclude cancer completely, so men with high clinical suspicion may still need biopsy. Biopsy before MRI degrades image quality because of haemorrhage, so MRI should come first where possible.`,
        },
        {
          title: `Biopsy technique`,
          content: `Biopsy may be transrectal or transperineal, guided by ultrasound, with MRI targets placed cognitively, by software fusion or in the MRI scanner.

| Feature | Transrectal ultrasound-guided (TRUS) | Transperineal |
|---|---|---|
| Anaesthesia | Local periprostatic block | Local or general anaesthesia |
| Infection and sepsis | Higher risk; antibiotic resistance a growing problem | Lower risk in most series, as the needle does not cross the rectum; now favoured by the EAU |
| Anterior and apical sampling | Poorer | Better |
| Equipment and availability | Widely available, including in Nigeria | Needs grid or freehand access device |

A standard systematic biopsy takes 10–12 cores from the base, mid gland and apex on both sides, laterally directed to the peripheral zone; targeted cores are added for MRI lesions. Before transrectal biopsy, give antibiotic prophylaxis according to local resistance patterns (fluoroquinolones were traditional but resistance and safety warnings have reduced their use) and consider rectal preparation. Check anticoagulants and antiplatelet agents.

Complications include haematuria and haemospermia (common, self-limiting), rectal bleeding, urinary retention, vasovagal reactions and infection. Post-biopsy sepsis, often with resistant Escherichia coli, can be fatal: the man with fever, rigors or hypotension after biopsy needs blood cultures, broad-spectrum intravenous antibiotics according to local guidance, and resuscitation immediately.`,
        },
        {
          title: `When the diagnosis is obvious`,
          content: `In the frail or elderly man with a hard, craggy gland, a PSA above about 100 ng/mL and sclerotic bone metastases, the diagnosis is almost certain. Many urologists would still obtain histology, because small cell and other variants occasionally occur and because oncologists and future drug access often require tissue. Tissue can be obtained by a limited biopsy, or from the chips of a channel transurethral resection performed for retention, or from the orchidectomy setting when combined with biopsy. Treatment of spinal cord compression or renal failure must never wait for histology.`,
        },
      ],
    },
    {
      title: `Staging and risk stratification`,
      content: `Staging uses the TNM classification (AJCC 8th edition and UICC), with clinical T stage from rectal examination (and MRI findings, depending on the guideline), and N and M stage from imaging.`,
      subsections: [
        {
          title: `TNM classification (clinical)`,
          content: `| Category | Definition |
|---|---|
| T1a | Incidental finding in 5% or less of resected tissue |
| T1b | Incidental finding in more than 5% of resected tissue |
| T1c | Found on needle biopsy because of a raised PSA; not palpable |
| T2a | Palpable, one half of one lobe or less |
| T2b | More than one half of one lobe, but only one lobe |
| T2c | Both lobes involved |
| T3a | Extraprostatic extension (unilateral or bilateral) |
| T3b | Seminal vesicle invasion |
| T4 | Fixed or invading adjacent structures other than seminal vesicles: bladder neck, external sphincter, rectum, levator ani, pelvic wall |
| N1 | Regional lymph node metastasis |
| M1a | Non-regional lymph nodes |
| M1b | Bone |
| M1c | Other sites, with or without bone |

Pathological T2 is not subdivided in the 8th edition.`,
        },
        {
          title: `Staging investigations`,
          content: `- **Low-risk disease**: no staging imaging is required.
- **Intermediate-risk disease**: imaging for nodes and bone in unfavourable intermediate risk (grade group 3), according to guideline.
- **High-risk disease**: imaging is mandatory.

Conventional staging is CT of the abdomen and pelvis (or MRI) plus a technetium-99m bone scan. Prostate-specific membrane antigen (PSMA) PET-CT is more accurate: the proPSMA trial showed greater accuracy than conventional imaging in high-risk disease. PSMA PET is available in only a few Nigerian centres, so CT and bone scan remain the usual tools, and in their absence a plain X-ray of the pelvis and spine, an abdominal ultrasound for hydronephrosis, and serum alkaline phosphatase help detect metastatic disease. Baseline tests also include full blood count, urea, electrolytes and creatinine, liver function tests and serum calcium.`,
        },
        {
          title: `Risk groups for localised disease`,
          content: `Risk grouping (D'Amico, adopted with modifications by EAU and NCCN) combines PSA, grade and stage to predict biochemical recurrence after local treatment.

| Risk group | PSA (ng/mL) | Grade | Clinical stage |
|---|---|---|---|
| Low | Below 10 | ISUP 1 | T1–T2a |
| Intermediate | 10–20 | ISUP 2–3 | T2b |
| High | Above 20 | ISUP 4–5 | T2c or higher |
| Locally advanced | Any | Any | T3–T4 or N1 |

A patient falls into the highest group indicated by any of the three factors. NCCN further divides low risk into very low risk and intermediate risk into favourable and unfavourable, and defines a very high-risk group. Nomograms (for example the Memorial Sloan Kettering and CAPRA tools) refine predictions for individual counselling.`,
        },
      ],
    },
    {
      title: `Choosing treatment for localised disease`,
      content: `Treatment of localised prostate cancer is chosen by balancing the threat from the cancer (risk group), the threat from competing causes of death (age, comorbidity, life expectancy), the side effects of each option, and the man's own values. Curative treatment is generally offered only when life expectancy exceeds about 10 years, because the survival benefit of radical treatment takes years to appear.`,
      subsections: [
        {
          title: `Active surveillance versus watchful waiting`,
          content: `These two are often confused in examinations.

| Feature | Active surveillance | Watchful waiting |
|---|---|---|
| Intent | Curative, delayed until needed | Palliative |
| Typical patient | Fit man with low-risk (and selected favourable intermediate) disease | Elderly or comorbid man with limited life expectancy |
| Monitoring | Regular PSA, rectal examination, repeat MRI and confirmatory and repeat biopsy | Symptoms only, little or no testing |
| Trigger to act | Upgrading, increase in volume, MRI progression, patient choice | Symptoms of progression |
| Treatment when triggered | Radical prostatectomy or radiotherapy | Androgen deprivation |

Active surveillance is the preferred management of low-risk disease in most guidelines because many such cancers never progress and radical treatment causes incontinence and erectile dysfunction. A confirmatory biopsy, ideally MRI guided, is advised within the first year or so to exclude undersampled higher-grade disease. Active surveillance demands reliable follow-up, which may be difficult when the patient lives far from the hospital or cannot pay for repeated tests; this must be discussed honestly.`,
        },
        {
          title: `Evidence from randomised trials`,
          content: `- **SPCG-4 (Scandinavia, pre-PSA era)**: radical prostatectomy reduced prostate cancer mortality, metastasis and all-cause mortality compared with watchful waiting, with the benefit seen mainly in men younger than 65 years and persisting at 29 years.
- **PIVOT (USA, early PSA era)**: radical prostatectomy did not significantly reduce all-cause or prostate cancer mortality compared with observation, though a benefit was suggested in men with intermediate-risk disease or PSA above 10 ng/mL.
- **ProtecT (UK, PSA-detected disease)**: active monitoring, radical prostatectomy and radical radiotherapy with neoadjuvant hormones gave similarly low prostate cancer mortality at 10 years (about 1% in each arm), but monitoring was associated with more metastasis and progression, and surgery with more incontinence and sexual dysfunction. The 15-year report (2023) again found no significant difference in prostate cancer mortality (about 3% in each arm), while metastasis remained more frequent with monitoring; many men in the monitoring arm avoided radical treatment altogether.

The message is that for low-risk, screen-detected disease survival is excellent whatever is done, so side effects should drive the decision, while for higher-risk disease in fit men active treatment matters.`,
        },
        {
          title: `Radical prostatectomy versus radiotherapy`,
          content: `| Feature | Radical prostatectomy | External beam radiotherapy (with ADT for intermediate or high risk) |
|---|---|---|
| Staging information | Full pathological stage and nodal status | Clinical staging only |
| PSA follow-up | PSA should become undetectable; recurrence easy to detect | PSA falls to a nadir slowly |
| Urinary effects | Stress incontinence, mainly early | Irritative symptoms, urethral stricture less often |
| Bowel effects | Rare (rectal injury) | Radiation proctitis, bleeding |
| Sexual function | Early erectile dysfunction | Gradual erectile dysfunction; ADT adds loss of libido |
| Salvage option | Salvage radiotherapy is straightforward | Salvage surgery is difficult and morbid |
| Fitness | Requires anaesthesia and fitness for major surgery | Suits less fit men |
| Availability in Nigeria | Open surgery available in many teaching hospitals | Limited radiotherapy centres, long waits and machine downtime |

Brachytherapy (low dose rate seeds) suits low and favourable intermediate risk with a small gland and good urinary function. Focal therapies (high-intensity focused ultrasound, cryotherapy) remain investigational or limited to selected cases. For high-risk disease, radical radiotherapy with long-term ADT (about 2–3 years) and radical prostatectomy as part of multimodal treatment are both accepted options.`,
        },
      ],
    },
    {
      title: `Radical prostatectomy`,
      content: `Radical prostatectomy removes the whole prostate with its capsule, the seminal vesicles and the ampullae of the vasa, with or without pelvic lymph node dissection, followed by vesicourethral anastomosis. The perineal radical operation was described by Young in the first decade of the twentieth century; the retropubic approach followed Millin's description of retropubic prostatectomy in the 1940s, and Walsh later refined the radical retropubic operation on anatomical principles. It is performed open (retropubic or perineal), laparoscopically, or with robotic assistance.`,
      subsections: [
        {
          title: `Indications and contraindications`,
          content: `Indications:

- Intermediate-risk localised disease in a man with a life expectancy of more than 10 years.
- Low-risk disease when the man declines or is unsuitable for active surveillance, or when surveillance shows progression.
- Selected high-risk and locally advanced (cT3a, some cT3b, and limited N1) disease as part of multimodal treatment, in a fit man, by an experienced team.

Contraindications:

- Life expectancy below about 10 years or major comorbidity making anaesthesia hazardous.
- Distant metastases (outside trials).
- Fixed, unresectable disease (T4 with pelvic wall fixation).
- Relative: previous pelvic radiotherapy, severe obesity, bleeding disorders.`,
        },
        {
          title: `Preoperative assessment and counselling`,
          content: `- Confirm histology, risk group and staging.
- Assess fitness: cardiac and respiratory evaluation, anaemia, renal function, diabetes, blood pressure.
- Record baseline continence and erectile function (for example with IPSS and IIEF questionnaires).
- Counsel about incontinence, erectile dysfunction, infertility (dry ejaculate is universal), penile shortening, possible adjuvant or salvage radiotherapy, and the chance of positive margins.
- Plan nerve sparing from MRI and biopsy findings: sparing is avoided on the side of palpable or high-volume, high-grade disease or suspected extraprostatic extension.
- Wait about 6–8 weeks after biopsy to allow haematoma and inflammation to settle.
- Group and save or cross-match blood (open surgery), thromboprophylaxis (mechanical plus low molecular weight heparin per risk), and antibiotic prophylaxis at induction.
- Pelvic floor muscle training before and after surgery improves early continence.`,
        },
        {
          title: `Pelvic lymph node dissection`,
          content: `Extended pelvic lymph node dissection removes nodes from the external iliac, obturator and internal iliac territories. It is the most accurate nodal staging method but has not been shown to improve oncological outcome directly, and it increases operating time and the risk of lymphocele, lymphoedema and obturator nerve injury. It is usually omitted for low-risk disease and performed for intermediate and high risk when the predicted risk of nodal involvement exceeds a threshold (about 5–7% on validated nomograms, depending on the guideline).`,
        },
        {
          title: `Open versus minimally invasive surgery`,
          content: `Open radical retropubic prostatectomy remains the commonest form in Nigerian teaching hospitals, while robotic surgery dominates in high-income countries. The oncological principles are identical: complete excision with negative margins, preservation of continence and, where safe, of erectile nerves, and a watertight, tension-free anastomosis. Comparative trials and large series show similar oncological and functional outcomes between open and robotic surgery in experienced hands; robotic surgery reduces blood loss, transfusion and length of stay. Surgeon volume and experience matter more than approach.`,
        },
        {
          title: `Steps of open retropubic prostatectomy`,
          content: `1. Position supine with slight Trendelenburg and the table broken; catheterise the bladder.
2. Make a lower midline extraperitoneal incision and develop the retropubic space of Retzius.
3. Perform pelvic lymph node dissection if indicated.
4. Incise the endopelvic fascia on each side and divide the puboprostatic ligaments carefully.
5. Ligate and divide the dorsal venous complex (suture ligation, bunching technique) to secure haemostasis.
6. Divide the anterior urethra at the apex, preserving maximal length of the membranous urethra; place anastomotic sutures.
7. Divide the posterior urethra and rectourethralis, and develop the plane posterior to Denonvilliers' fascia.
8. Release the neurovascular bundles from the prostate (nerve sparing) or excise them widely (non-nerve sparing), controlling pedicles with clips or fine ligatures rather than diathermy near the nerves.
9. Dissect and remove the seminal vesicles and divide the vasa.
10. Divide the bladder neck, sparing it if oncologically safe, and reconstruct with mucosal eversion if it is wide.
11. Complete the vesicourethral anastomosis over a 16–20 Fr silicone catheter with about 6–8 interrupted sutures, or a running barbed suture in laparoscopic and robotic surgery.
12. Test for leaks, place a pelvic drain and close.`,
        },
        {
          title: `Robotic and laparoscopic approaches`,
          content: `Robot-assisted laparoscopic prostatectomy is usually transperitoneal in steep Trendelenburg position. Magnified three-dimensional vision and wristed instruments make the anastomosis and nerve sparing easier, and pneumoperitoneum reduces venous bleeding. Specific risks include positioning injuries, raised intraocular and intracranial pressure from steep head-down tilt, port site hernias and bowel injury. The capital and running costs of robotic systems limit access in Nigeria, where open and conventional laparoscopic surgery remain the standard.`,
        },
        {
          title: `Postoperative care and follow-up`,
          content: `- Early mobilisation, oral intake and thromboprophylaxis; enhanced recovery protocols apply.
- Drain removal when output is low; check drain fluid creatinine if output is high (urine leak versus lymph).
- Remove the catheter at about 7–10 days, with a cystogram beforehand if there is concern about the anastomosis.
- Pelvic floor exercises and early penile rehabilitation.
- PSA at about 6–8 weeks: it should be undetectable (below 0.1 ng/mL). A persistent PSA suggests residual or metastatic disease.
- Review the final histology: grade, pathological stage, margins and nodes, which determine whether adjuvant or early salvage treatment is needed.
- PSA every 3–6 months for the first 2–3 years, then 6–12 monthly.`,
        },
      ],
    },
    {
      title: `Complications of radical prostatectomy`,
      content: `Complications are best grouped as intraoperative, early and late, and graded with the Clavien–Dindo system for audit.

| Timing | Complication | Prevention and management |
|---|---|---|
| Intraoperative | Haemorrhage from the dorsal venous complex | Secure the complex before dividing the urethra; transfuse as needed |
| Intraoperative | Rectal injury (below 1% in experienced hands) | Recognise; two-layer repair, interposition of omentum or tissue, consider diverting colostomy if contaminated or irradiated |
| Intraoperative | Ureteric injury | Identify ureteric orifices at the bladder neck; stent or reimplant |
| Intraoperative | Obturator nerve injury | Primary repair if divided |
| Early | Anastomotic urine leak | Keep catheter longer, drain; most seal spontaneously |
| Early | Lymphocele | Percutaneous drainage; marsupialisation if recurrent or infected |
| Early | Venous thromboembolism | Mechanical and pharmacological prophylaxis |
| Early | Infection, ileus, cardiac events | Standard perioperative care |
| Late | Stress urinary incontinence | Pelvic floor training; slings or artificial urinary sphincter if persistent |
| Late | Erectile dysfunction | Penile rehabilitation; PDE5 inhibitors, injections, vacuum device, prosthesis |
| Late | Bladder neck (anastomotic) stricture | Dilatation or endoscopic incision |
| Late | Inguinal hernia, penile shortening, climacturia | Repair hernia; counsel |`,
      subsections: [
        {
          title: `Urinary incontinence`,
          content: `Almost all men leak initially after catheter removal, and continence returns progressively over 3–12 months. Most men are continent or use no more than one safety pad a day at one year, with series varying widely by definition, age and surgeon. Predictors of persistent incontinence include older age, obesity, short membranous urethra, previous transurethral resection, radiotherapy and non-nerve-sparing surgery.

Management starts with supervised pelvic floor muscle training. Duloxetine has a limited role and is off-label in many countries. Persistent bothersome incontinence after about a year is treated with a male sling for mild to moderate leakage or an artificial urinary sphincter for moderate to severe leakage, which remains the gold standard. Exclude an anastomotic stricture and detrusor overactivity with flow studies and urodynamics before surgery.`,
        },
        {
          title: `Erectile dysfunction`,
          content: `Erectile dysfunction is the commonest long-term effect. Its likelihood depends on age, preoperative function, comorbidity and the extent of nerve sparing; even after bilateral nerve sparing, recovery may take 1–2 years, and series report widely varying rates. Non-nerve-sparing surgery causes erectile dysfunction in almost all men.

Treatment follows a stepwise approach:

1. Phosphodiesterase-5 inhibitors (for example sildenafil 50–100 mg or tadalafil 10–20 mg on demand, or tadalafil 5 mg daily), which need at least partially intact nerves; contraindicated with nitrates.
2. Intracavernosal alprostadil injection or intraurethral alprostadil, effective regardless of nerve status.
3. Vacuum erection devices, which also help maintain penile length.
4. Penile prosthesis for refractory cases.

Penile rehabilitation programmes are widely used, although trial evidence that they improve long-term natural erections is inconsistent. Every man should know that orgasm is preserved but ejaculation is dry, so fertility requires sperm banking before surgery.`,
        },
        {
          title: `Rectal injury`,
          content: `Rectal injury occurs during the posterior dissection, particularly in men with previous radiotherapy, transurethral resection, rectal surgery or locally advanced disease. If recognised intraoperatively it is repaired in two layers, the anastomosis is protected by interposing tissue between the rectum and the urethra, and the anus is dilated; a proximal diverting colostomy is used for large injuries, faecal contamination or previous radiotherapy. An unrecognised injury presents with fever, faecaluria, pneumaturia or a rectourethral fistula and usually needs diversion and delayed repair.`,
        },
      ],
    },
    {
      title: `Biochemical recurrence and salvage treatment`,
      content: `After radical prostatectomy PSA should fall to undetectable levels within about 6 weeks because its half-life is about 2–3 days. After radiotherapy it falls slowly to a nadir over 1–2 years.

| Treatment | Definition of biochemical recurrence |
|---|---|
| Radical prostatectomy | PSA of 0.2 ng/mL or more, confirmed on a second test |
| Radiotherapy | Phoenix definition: a rise of 2 ng/mL or more above the PSA nadir |

The pattern of PSA rise helps distinguish local from systemic recurrence. A short PSA doubling time (below about 12 months), early rise, high grade and seminal vesicle or nodal involvement favour systemic disease; a slow, late rise favours local recurrence. Where available, PSMA PET-CT can localise recurrence at PSA levels well below those at which CT and bone scan become positive, and it may change the salvage plan; CT and bone scan are seldom positive at the low PSA values at which salvage treatment works best.`,
      subsections: [
        {
          title: `Adjuvant versus early salvage radiotherapy`,
          content: `Adverse pathology after prostatectomy (positive margins, pT3 disease) increases the risk of recurrence. Three randomised trials (RADICALS-RT, GETUG-AFU 17 and RAVES) and their meta-analysis showed that early salvage radiotherapy, given when PSA starts to rise, achieves similar outcomes to routine adjuvant radiotherapy while sparing many men radiotherapy and its toxicity. Adjuvant radiotherapy is still considered for men with very high-risk features, such as pN1 disease or ISUP 4–5 with pT3 and positive margins, according to guideline. Salvage radiotherapy is most effective when PSA is low (ideally below 0.5 ng/mL) and is often combined with short-term or longer-term ADT.`,
        },
        {
          title: `Recurrence after radiotherapy`,
          content: `Local recurrence after radiotherapy may be treated by salvage radical prostatectomy, salvage brachytherapy, cryotherapy or high-intensity focused ultrasound, in selected fit men with localised recurrence proven by biopsy. Salvage prostatectomy after radiotherapy is technically difficult, with higher rates of rectal injury, anastomotic stricture and incontinence, and should be done only in experienced centres. Many men with recurrence after radiotherapy are managed with ADT when PSA doubling time is short or symptoms develop.`,
        },
      ],
    },
    {
      title: `Advanced disease, metastases and palliation`,
      content: `Androgen deprivation therapy (ADT) is the foundation of treatment for metastatic prostate cancer, because prostate cancer cells depend on androgen receptor signalling. About 90–95% of testosterone comes from the testes. Castration can be achieved surgically or medically, and the target is a serum testosterone below 50 ng/dL (many now aim for below 20 ng/dL).`,
      subsections: [
        {
          title: `Methods of androgen deprivation`,
          content: `| Method | Example and dose | Advantages | Disadvantages |
|---|---|---|---|
| Bilateral subcapsular or simple orchidectomy | Day-case surgery under local, spinal or general anaesthesia | Immediate castration within hours; single cost; no adherence issues; ideal for cord compression | Irreversible; psychological impact; cultural resistance |
| LHRH (GnRH) agonist | Goserelin 3.6 mg subcutaneous implant monthly or 10.8 mg 3-monthly; leuprorelin depot | Reversible; allows intermittent therapy | Testosterone flare for 1–2 weeks; ongoing cost |
| GnRH antagonist | Degarelix 240 mg subcutaneously as a loading dose, then 80 mg monthly | No flare; rapid castration | Monthly injections; injection site reactions; cost |
| Oral GnRH antagonist | Relugolix 360 mg orally on the first day, then 120 mg daily | No flare; oral; fewer cardiovascular events than leuprorelin in the HERO trial | Daily adherence essential; cost; limited availability |
| Antiandrogen monotherapy | Bicalutamide 150 mg daily | Preserves libido and bone density better | Inferior to castration in metastatic disease; gynaecomastia |

**Testosterone flare** with an LHRH agonist can worsen bone pain, urinary obstruction and spinal cord compression. Cover it with an antiandrogen (for example bicalutamide 50 mg daily, started about a week before and continued for 2–4 weeks after the first injection), and avoid agonists altogether in impending cord compression, where orchidectomy or an antagonist is preferred.

In subcapsular orchidectomy the glandular tissue is scraped out of the tunica albuginea, leaving the capsule and epididymis, which preserves some scrotal contents and may be more acceptable to patients. Simple orchidectomy removes the testis entirely; it is equally effective and avoids the small risk of leaving functioning Leydig cells. Discuss the choice openly and allow time for the decision, involving the family if the man wishes.`,
        },
        {
          title: `Metastatic hormone-sensitive prostate cancer`,
          content: `For fit men with metastatic hormone-sensitive prostate cancer (mHSPC), ADT alone is no longer the standard of care in high-income settings. Adding one of the following to ADT prolongs overall survival:

- **Docetaxel** 75 mg/m2 intravenously every 3 weeks for 6 cycles (CHAARTED, STAMPEDE; daily prednisolone was used in STAMPEDE but not mandated in CHAARTED), with most benefit in high-volume disease. Premedication with dexamethasone and monitoring for neutropenia are needed.
- **Abiraterone acetate** 1,000 mg orally daily with prednisolone 5 mg daily (LATITUDE, STAMPEDE), which inhibits CYP17 and adrenal and intratumoural androgen synthesis; monitor blood pressure, potassium and liver function.
- **Enzalutamide** 160 mg daily (ARCHES, ENZAMET), **apalutamide** 240 mg daily (TITAN), or **darolutamide** 600 mg twice daily (ARASENS, combined with docetaxel), the androgen receptor pathway inhibitors.
- **Triplet therapy** (ADT with docetaxel and either darolutamide, as in ARASENS, or abiraterone, as in PEACE-1) is an option for fit men with high-volume or high-risk disease who can tolerate chemotherapy.
- Radiotherapy to the prostate improves survival in men with low-volume metastatic disease (STAMPEDE arm H).

Cost and availability limit access to these agents in Nigeria; where they cannot be obtained, docetaxel (which is relatively affordable) or ADT alone with careful supportive care is used. Guidelines differ on preferred combinations, and the oncology team should be involved.`,
        },
        {
          title: `Castration-resistant prostate cancer`,
          content: `CRPC is defined by castrate testosterone with either biochemical progression (three consecutive rises in PSA a week apart, with two increases of 50% over the nadir and PSA above 2 ng/mL) or radiological progression. ADT is continued, and treatment options include an androgen receptor pathway agent not previously used, docetaxel and then cabazitaxel, radium-223 for symptomatic bone metastases without visceral metastases, PARP inhibitors (olaparib) for men with BRCA and other homologous recombination repair mutations, and lutetium-177 PSMA radioligand therapy for PSMA-positive disease after other lines. Antiandrogen withdrawal produces a brief PSA response in some patients.`,
        },
        {
          title: `Side effects of ADT and bone health`,
          content: `Long-term ADT causes hot flushes, loss of libido and erectile function, fatigue, loss of muscle mass, weight gain, anaemia, gynaecomastia (especially with antiandrogens), osteoporosis and fractures, insulin resistance and diabetes, dyslipidaemia, cardiovascular events and cognitive or mood changes. Mitigation includes exercise, calcium and vitamin D, assessment of bone density where available, and treatment of osteoporosis. The doses used to prevent ADT-related fractures are lower than those used for bone metastases: for example denosumab 60 mg subcutaneously every 6 months, or zoledronic acid 5 mg intravenously once a year. Cardiovascular risk factors should be checked and treated, ideally with the primary care or medical team.

For men with castration-resistant bone metastases, zoledronic acid (4 mg intravenously, every 3–4 weeks, with the dose adjusted for creatinine clearance) or denosumab (120 mg subcutaneously every 4 weeks) reduces skeletal-related events. Dental review beforehand reduces the risk of osteonecrosis of the jaw, and calcium must be monitored to avoid hypocalcaemia.`,
        },
        {
          title: `Palliation of bladder outlet obstruction`,
          content: `Much of the surgeon's work with prostate cancer in Nigeria is palliative. Good palliation relieves suffering, keeps the man out of hospital and often prolongs life.

Men with acute retention due to prostate cancer are catheterised and started on ADT; many can void again after 2–3 months of hormonal treatment as the gland shrinks, so a trial without catheter is reasonable after that period. An alpha-blocker such as tamsulosin 0.4 mg daily may help. If retention persists, a channel (palliative) transurethral resection of the prostate creates a channel through the obstructing tumour. It carries a higher risk of incontinence than resection for benign disease because the tumour may involve the external sphincter, and the urethra should be resected with care at the apex. Long-term catheterisation or suprapubic cystostomy suits the frail.`,
        },
        {
          title: `Upper tract obstruction`,
          content: `Bilateral ureteric obstruction from trigonal invasion causes anuria and renal failure. Correct hyperkalaemia, then decompress, usually by percutaneous nephrostomy because retrograde stenting through an infiltrated trigone is often impossible, and start ADT immediately (orchidectomy gives the quickest effect). Renal function often recovers, and some men become stent or tube free after hormonal response. Discuss goals of care with the patient and family in CRPC, where decompression may only prolong a difficult terminal phase.`,
        },
        {
          title: `Metastatic spinal cord compression`,
          content: `This is a true emergency, and outcome depends on neurological function at the start of treatment. Men who can walk when treatment begins are much more likely to remain ambulant.

1. Give dexamethasone 16 mg daily (orally or intravenously) with gastric protection immediately on suspicion.
2. Lie the patient flat with spinal precautions if there is mechanical pain or instability.
3. Obtain urgent MRI of the whole spine within 24 hours, as there may be several levels.
4. Start immediate ADT if hormone naive: bilateral orchidectomy or a GnRH antagonist, never an LHRH agonist alone because of flare.
5. Refer for decompressive surgery with stabilisation in fit patients with a single level of compression and reasonable prognosis (Patchell trial), followed by radiotherapy.
6. Give radiotherapy alone to those unfit for surgery or with multilevel disease.

Bladder and bowel care, thromboprophylaxis, pressure area care and rehabilitation are essential.`,
        },
        {
          title: `Pain, haematuria and end-of-life care`,
          content: `Bone pain is managed with the WHO analgesic ladder, including oral morphine, plus single-fraction external beam radiotherapy (8 Gy) for localised painful metastases, which is highly effective and cheap. Bisphosphonates help pain in some patients. Haematuria from local progression may need clot evacuation, irrigation, palliative resection or radiotherapy. Early referral to palliative care, honest communication and support for the family are essential parts of management.`,
        },
      ],
    },
    {
      title: `Special groups and practice in resource-limited settings`,
      content: `The principles above must be adapted to the patient and to the setting.`,
      subsections: [
        {
          title: `Elderly and young men`,
          content: `Chronological age alone should not decide treatment. Fit men in their mid-seventies may have a life expectancy above 10 years, while frail men in their sixties may not. The International Society of Geriatric Oncology (SIOG) recommends screening for frailty, comorbidity, nutrition and cognitive function, for example with the G8 screening tool, before deciding on radical treatment. Elderly men with low or intermediate-risk disease and limited life expectancy are best served by watchful waiting, and those with symptomatic or metastatic disease by ADT.

Prostate cancer in men below 55 years is uncommon but should prompt a careful family history and consideration of germline genetic testing (BRCA2 and others), which also affects the risk for relatives. Young men place great weight on sexual function and fertility; sperm banking before surgery, radiotherapy or ADT should be offered.`,
        },
        {
          title: `Men of African ancestry`,
          content: `Men of African ancestry have a higher incidence, are diagnosed younger, and in many datasets have higher mortality. Part of the excess mortality reflects unequal access to care and later diagnosis, and studies in equal-access health systems show that outcomes for Black men treated similarly are comparable to those of other men. Biological contributions, including genetic variants at chromosome 8q24, are under study. The practical implications are earlier informed discussion of PSA testing (from about 45 years, or 40 with additional risk factors) and lower thresholds for investigation. Some data suggest that active surveillance remains reasonable for Black men with low-risk disease, with careful confirmatory MRI and biopsy because of a higher rate of anterior and undersampled tumours.`,
        },
        {
          title: `Practice in a Nigerian teaching hospital`,
          content: `- **Awareness and early detection**: community and religious gatherings, men's health clinics and opportunistic PSA testing with counselling are practical routes to earlier diagnosis.
- **Diagnosis**: transrectal ultrasound-guided biopsy is the most widely available method. Where MRI is unavailable or too costly, a systematic 12-core biopsy guided by rectal examination and PSA density remains reasonable. Use local antibiogram data for prophylaxis.
- **Pathology**: delays in histology reports are common; flagging urgent cases and building relationships with the pathology department improve turnaround.
- **Staging**: abdominal and pelvic CT and bone scan where available; otherwise skeletal X-rays, abdominal ultrasound and alkaline phosphatase.
- **Localised disease**: open radical retropubic prostatectomy is performed in several Nigerian centres. Radiotherapy capacity is limited and machines are periodically out of service, which favours surgery for fit men with intermediate and selected high-risk disease.
- **Metastatic disease**: bilateral orchidectomy is the most cost-effective form of ADT, performed as a day case, and avoids the recurrent cost of LHRH injections that many patients cannot sustain. Counsel carefully about its permanence, involve the family where the patient wishes, and respect refusal. Docetaxel is relatively accessible; abiraterone and newer agents may be obtainable through generic supply or access programmes.
- **Supportive care**: analgesia with oral morphine, single-fraction radiotherapy for bone pain where available, nephrostomy services, and palliative care teams.
- **Multidisciplinary team**: a regular uro-oncology meeting of urologists, oncologists, radiologists and pathologists improves decisions even with limited resources.`,
        },
      ],
    },
    {
      title: `Prognosis and follow-up`,
      content: `Prognosis depends on stage, grade and PSA at diagnosis, on response to treatment, and on competing causes of death. Men with low-risk localised disease have excellent prostate cancer-specific survival whatever the treatment, and most die of other causes. High-risk localised disease treated radically has good long-term cancer-specific survival in modern series, though biochemical recurrence is common. Metastatic disease remains incurable; median survival has improved from about 3 years with ADT alone in older series to considerably longer with modern combination treatment, with low-volume disease doing better than high-volume disease.

Adverse prognostic factors include ISUP grade group 4–5, high PSA, high-volume or visceral metastases, short time to castration resistance, poor performance status, anaemia and raised alkaline phosphatase or lactate dehydrogenase.

Follow-up after curative treatment consists of PSA testing and enquiry about urinary, bowel and sexual function, every 3–6 months initially and then annually, with imaging guided by PSA. Men on ADT need PSA, testosterone, full blood count, renal and liver function, glucose and lipid checks, blood pressure monitoring, and bone health assessment.`,
      subsections: [
        {
          title: `Summary algorithm`,
          content: `1. Raised PSA or abnormal rectal examination: repeat PSA, exclude infection, assess risk factors and life expectancy.
2. Perform mpMRI where available; biopsy if PI-RADS 4–5, if PI-RADS 3 with high PSA density, or if suspicion remains high.
3. Grade (ISUP), stage (TNM and imaging as indicated) and assign a risk group.
4. Low risk: active surveillance for most; watchful waiting if life expectancy is short.
5. Intermediate risk: radical prostatectomy or radiotherapy with short-term ADT if life expectancy is above 10 years; surveillance for selected favourable cases; watchful waiting if frail.
6. High risk and locally advanced: radiotherapy with long-term ADT, or radical prostatectomy as part of multimodal treatment in fit men.
7. Metastatic: ADT (orchidectomy or drug) plus treatment intensification where possible, bone protection, palliation of complications.
8. Castration resistant: continue ADT, add further lines, and integrate palliative care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Prostate cancer is the commonest male cancer in Nigeria and most patients present late, with locally advanced or metastatic disease.`,
    `About 70% of cancers arise in the peripheral zone, which is why early tumours are asymptomatic and palpable on rectal examination.`,
    `PSA is prostate specific but not cancer specific; infection, instrumentation, retention and benign enlargement all raise it, and 5-alpha reductase inhibitors halve it.`,
    `Population screening is not recommended, but informed men should be offered PSA testing, starting earlier in men of African ancestry and those with a family history or BRCA2 mutation.`,
    `MRI before biopsy improves detection of clinically significant cancer and reduces unnecessary biopsies and overdiagnosis.`,
    `Gleason 3+4 (ISUP 2) and 4+3 (ISUP 3) both total 7 but carry different prognoses; the predominant pattern matters.`,
    `Risk groups combine PSA, ISUP grade and clinical stage, and the patient falls into the highest group indicated by any factor.`,
    `Active surveillance is curative in intent and is the preferred option for most low-risk disease; watchful waiting is palliative and suits men with short life expectancy.`,
    `Radical prostatectomy is offered for localised disease in men with a life expectancy above 10 years; its main long-term effects are erectile dysfunction and stress incontinence.`,
    `After radical prostatectomy PSA should be undetectable; a confirmed PSA of 0.2 ng/mL or more defines biochemical recurrence.`,
    `Bilateral orchidectomy gives immediate, permanent and affordable castration and is the ADT of choice in spinal cord compression and in many Nigerian patients.`,
    `LHRH agonists cause testosterone flare and must be covered with an antiandrogen and avoided alone in impending cord compression.`,
    `Adding docetaxel or an androgen receptor pathway inhibitor to ADT prolongs survival in fit men with metastatic hormone-sensitive disease.`,
  ],

  examTips: [
    `Know the McNeal zones and which give rise to cancer and benign hyperplasia; this is a favourite opening question.`,
    `Be able to draw the ISUP grade group table and explain why 3+4 differs from 4+3.`,
    `Distinguish clearly between active surveillance and watchful waiting: intent, patient, monitoring and treatment on progression.`,
    `In a long case of metastatic prostate cancer in a Nigerian man, discuss bilateral orchidectomy with its advantages, counselling and cultural issues, and mention treatment intensification.`,
    `When asked about LHRH agonists, always mention flare and its prevention; examiners expect it.`,
    `List the complications of radical prostatectomy by timing and know the management of incontinence and erectile dysfunction stepwise.`,
    `For the fellowship examination, be able to summarise SPCG-4, PIVOT, ProtecT, PRECISION and the major mHSPC trials in a sentence each.`,
  ],

  clinicalPearls: [
    `Every man with prostate cancer and back pain needs a lower limb neurological examination; spinal cord compression is caught early only if looked for.`,
    `A PSA in the thousands with a hard gland and sclerotic metastases is diagnostic in practice, but never let the search for histology delay treatment of cord compression or renal failure.`,
    `Repeat a moderately raised PSA after treating urinary infection or after about 6 weeks following catheterisation before booking a biopsy.`,
    `A man with fever and rigors after transrectal biopsy has sepsis until proved otherwise; start intravenous antibiotics without waiting for cultures.`,
    `Remember the anterior tumour: a negative posterior biopsy with persistently rising PSA calls for MRI and anterior or transperineal sampling.`,
    `Low PSA with bulky metastatic disease suggests neuroendocrine or small cell variant; it will respond poorly to ADT.`,
    `Many men in retention from prostate cancer void again after 2–3 months of ADT, so channel resection is not always needed at once.`,
    `Bank sperm before radical treatment in younger men; ejaculation after prostatectomy is always dry.`,
  ],

  commonMistakes: [
    `Treating PSA above 4 ng/mL as a diagnosis of cancer and proceeding to biopsy without repeating the test or excluding infection or recent catheterisation.`,
    `Forgetting to double the PSA in a man taking finasteride or dutasteride, and so missing cancer.`,
    `Starting an LHRH agonist alone in a man with spinal metastases, precipitating flare and paraplegia.`,
    `Offering radical prostatectomy to a frail man with a life expectancy well below 10 years, who will bear the side effects without a survival benefit.`,
    `Calling a man on watchful waiting "on active surveillance", or failing to arrange the repeat MRI and biopsy that surveillance requires.`,
    `Delaying nephrostomy or ADT in bilateral ureteric obstruction while awaiting histology.`,
    `Performing an aggressive channel resection at the apex in tumour-infiltrated tissue, causing total incontinence.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, eds. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.`,
    `Cornford P, Tilki D, van den Bergh RCN, et al. EAU-EANM-ESTRO-ESUR-ISUP-SIOG Guidelines on Prostate Cancer. Arnhem: EAU Guidelines Office; 2024.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Prostate Cancer. Plymouth Meeting, PA: NCCN; current version.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.`,
    `Epstein JI, Egevad L, Amin MB, et al. The 2014 International Society of Urological Pathology (ISUP) consensus conference on Gleason grading of prostatic carcinoma. Am J Surg Pathol. 2016;40(2):244–252.`,
    `Schröder FH, Hugosson J, Roobol MJ, et al. Screening and prostate-cancer mortality in a randomized European study. N Engl J Med. 2009;360(13):1320–1328.`,
    `Kasivisvanathan V, Rannikko AS, Borghi M, et al. MRI-targeted or standard biopsy for prostate-cancer diagnosis (PRECISION). N Engl J Med. 2018;378(19):1767–1777.`,
    `Turkbey B, Rosenkrantz AB, Haider MA, et al. Prostate Imaging Reporting and Data System Version 2.1: 2019 update of Prostate Imaging Reporting and Data System Version 2. Eur Urol. 2019;76(3):340–351.`,
    `Hamdy FC, Donovan JL, Lane JA, et al. 10-year outcomes after monitoring, surgery, or radiotherapy for localized prostate cancer (ProtecT). N Engl J Med. 2016;375(15):1415–1424.`,
    `Hamdy FC, Donovan JL, Lane JA, et al. Fifteen-year outcomes after monitoring, surgery, or radiotherapy for prostate cancer. N Engl J Med. 2023;388(17):1547–1558.`,
    `Bill-Axelson A, Holmberg L, Garmo H, et al. Radical prostatectomy or watchful waiting in prostate cancer: 29-year follow-up. N Engl J Med. 2018;379(24):2319–2329.`,
    `Wilt TJ, Brawer MK, Jones KM, et al. Radical prostatectomy versus observation for localized prostate cancer (PIVOT). N Engl J Med. 2012;367(3):203–213.`,
    `Walsh PC, Donker PJ. Impotence following radical prostatectomy: insight into etiology and prevention. J Urol. 1982;128(3):492–497.`,
    `Hofman MS, Lawrentschuk N, Francis RJ, et al. Prostate-specific membrane antigen PET-CT in patients with high-risk prostate cancer before curative-intent surgery or radiotherapy (proPSMA). Lancet. 2020;395(10231):1208–1216.`,
    `Sweeney CJ, Chen YH, Carducci M, et al. Chemohormonal therapy in metastatic hormone-sensitive prostate cancer (CHAARTED). N Engl J Med. 2015;373(8):737–746.`,
    `Fizazi K, Tran N, Fein L, et al. Abiraterone plus prednisone in metastatic, castration-sensitive prostate cancer (LATITUDE). N Engl J Med. 2017;377(4):352–360.`,
    `James ND, de Bono JS, Spears MR, et al. Abiraterone for prostate cancer not previously treated with hormone therapy (STAMPEDE). N Engl J Med. 2017;377(4):338–351.`,
    `Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old teacher has a PSA of 7.2 ng/mL found at a health fair. He has no urinary symptoms and his rectal examination is normal. He was catheterised 2 weeks ago for acute retention after a hernia repair and treated for a urinary infection. What is the most appropriate next step?`,
      options: [
        `Transrectal ultrasound-guided 12-core biopsy this week`,
        `Bone scan to exclude metastases`,
        `Repeat PSA after about 6 weeks, once the infection has cleared`,
        `Start an LHRH agonist with antiandrogen cover`,
        `Reassure and discharge, as PSA below 10 ng/mL is benign`,
      ],
      correctAnswer: 2,
      explanation: `Recent catheterisation, retention and urinary infection all raise PSA, so a single raised value in this setting is unreliable. The value should be repeated after the inflammation has settled, about 6 weeks later, before deciding on MRI or biopsy. Immediate biopsy risks an unnecessary procedure and sepsis. A bone scan and ADT are inappropriate without a diagnosis. Discharging him is wrong because a persistently raised PSA of 7 ng/mL carries a real risk of clinically significant cancer.`,
    },
    {
      id: 'q2',
      question: `A 64-year-old man has a PSA of 8.5 ng/mL on two occasions and a normal rectal examination. Multiparametric MRI shows a 12 mm PI-RADS 5 lesion in the left peripheral zone, with no extraprostatic extension. What is the best next step?`,
      options: [
        `MRI-targeted biopsy of the lesion with systematic biopsy`,
        `Repeat PSA in 12 months`,
        `Radical prostatectomy without biopsy`,
        `PSMA PET-CT before any biopsy`,
        `Bilateral subcapsular orchidectomy`,
      ],
      correctAnswer: 0,
      explanation: `A PI-RADS 5 lesion carries a very high likelihood of clinically significant cancer and must be sampled by targeted biopsy, usually combined with systematic cores. Deferring with a repeat PSA would delay diagnosis of a probably significant cancer. Radical surgery is never performed without histological confirmation. PSMA PET is a staging test, used after diagnosis in higher-risk disease, not a substitute for biopsy. Orchidectomy is treatment for metastatic disease and is not indicated here.`,
    },
    {
      id: 'q3',
      question: `A prostate biopsy report states "acinar adenocarcinoma, Gleason score 4+3 = 7 in 5 of 12 cores". Which ISUP grade group does this represent?`,
      options: [
        `Grade group 1`,
        `Grade group 2`,
        `Grade group 4`,
        `Grade group 5`,
        `Grade group 3`,
      ],
      correctAnswer: 4,
      explanation: `In the ISUP system Gleason 3+3 is grade group 1, 3+4 is grade group 2, 4+3 is grade group 3, a total of 8 is grade group 4, and 9 or 10 is grade group 5. Although 3+4 and 4+3 both total 7, a predominant pattern 4 carries a worse prognosis, which is why they fall into different groups. Calling this grade group 2 is a common error. Grade groups 4 and 5 require a total score of 8 or more.`,
    },
    {
      id: 'q4',
      question: `A fit 59-year-old man has PSA 5.8 ng/mL, ISUP grade group 1 cancer in 2 of 12 cores (each under 3 mm), clinical stage T1c, and a PI-RADS 2 MRI. He is anxious about incontinence and impotence. What is the most appropriate management?`,
      options: [
        `Watchful waiting with treatment only if symptoms develop`,
        `Active surveillance with PSA, MRI and confirmatory biopsy`,
        `Radical prostatectomy with bilateral nerve sparing`,
        `Radical radiotherapy with 2 years of ADT`,
        `Bilateral orchidectomy`,
      ],
      correctAnswer: 1,
      explanation: `He has low-risk disease, a long life expectancy and concerns about side effects, the ideal profile for active surveillance, which has curative intent and includes PSA monitoring, repeat MRI and a confirmatory biopsy, with radical treatment if the cancer progresses. Watchful waiting is palliative and suits men with short life expectancy. Radical prostatectomy and radiotherapy would overtreat low-risk disease. Long-term ADT and orchidectomy are treatments for advanced disease and are inappropriate.`,
    },
    {
      id: 'q5',
      question: `A 67-year-old man with known metastatic prostate cancer presents with 3 weeks of thoracic back pain and 1 day of difficulty walking. He has a sensory level at T10 and has not been treated before. Which immediate action is most appropriate?`,
      options: [
        `Start goserelin 3.6 mg subcutaneously today`,
        `Arrange a bone scan within 2 weeks`,
        `Start oral morphine and review in clinic`,
        `Give dexamethasone 16 mg and arrange urgent whole spine MRI`,
        `Perform a transrectal biopsy to confirm the diagnosis`,
      ],
      correctAnswer: 3,
      explanation: `This is metastatic spinal cord compression, an emergency in which outcome depends on neurological function at treatment. High-dose dexamethasone and urgent MRI of the whole spine, followed by surgery or radiotherapy and immediate ADT by orchidectomy or a GnRH antagonist, are required. An LHRH agonist alone causes testosterone flare that can worsen compression. A bone scan does not show the cord. Analgesia alone and biopsy waste critical time.`,
    },
    {
      id: 'q6',
      question: `A 72-year-old farmer from a rural community has a PSA of 340 ng/mL, a hard craggy prostate and sclerotic lesions in the pelvis and lumbar spine. He has no neurological deficit. He cannot afford regular injections and lives 6 hours from the hospital. What is the most suitable form of androgen deprivation?`,
      options: [
        `Bilateral subcapsular orchidectomy`,
        `Monthly goserelin injections`,
        `Bicalutamide 150 mg daily as monotherapy`,
        `Intermittent LHRH agonist therapy`,
        `Radical prostatectomy`,
      ],
      correctAnswer: 0,
      explanation: `Bilateral orchidectomy provides immediate, permanent castration at a single cost and avoids the need for repeated injections and visits, making it ideal for a man with limited funds and difficult access. Monthly or intermittent LHRH agonists depend on regular payment and travel and would likely lapse. Bicalutamide monotherapy is inferior to castration in metastatic disease. Radical prostatectomy has no role in widespread metastatic disease outside trials.`,
    },
    {
      id: 'q7',
      question: `A 62-year-old man is started on leuprorelin for metastatic prostate cancer with multiple painful bone metastases. Ten days later his bone pain is much worse and he has developed urinary retention. What is the most likely explanation?`,
      options: [
        `Rapid development of castration resistance`,
        `Hypercalcaemia from progressive bone metastases`,
        `Testosterone flare from the LHRH agonist`,
        `Transformation to small cell carcinoma`,
        `Osteonecrosis caused by leuprorelin`,
      ],
      correctAnswer: 2,
      explanation: `LHRH agonists initially stimulate the pituitary, causing a surge of testosterone for 1–2 weeks before castration, which can worsen bone pain, obstruction and cord compression. It is prevented by starting an antiandrogen such as bicalutamide before and during the first weeks. Castration resistance does not develop within days. Small cell transformation is rare and occurs much later. Hypercalcaemia is uncommon with osteoblastic prostate metastases and would not explain new retention, and osteonecrosis of the jaw relates to bisphosphonates and denosumab, not leuprorelin.`,
    },
    {
      id: 'q8',
      question: `A 61-year-old man has a PSA of 14 ng/mL, ISUP grade group 2 cancer, clinical stage T2b and no metastases on CT and bone scan. He is fit, with a life expectancy of more than 15 years, and wants surgery. In which risk group does he belong and what is a suitable treatment?`,
      options: [
        `Low risk; active surveillance only`,
        `High risk; long-term ADT alone`,
        `Very high risk; docetaxel chemotherapy`,
        `Low risk; watchful waiting`,
        `Intermediate risk; radical prostatectomy with pelvic lymph node dissection`,
      ],
      correctAnswer: 4,
      explanation: `PSA 10–20 ng/mL, grade group 2–3 and stage T2b each place a patient in the intermediate-risk group, and a fit man with long life expectancy is a good candidate for radical prostatectomy, with nodal dissection according to nomogram risk, or radiotherapy with short-term ADT. Low risk requires PSA below 10, grade group 1 and stage T2a or less. ADT alone or chemotherapy undertreats curable localised disease, and watchful waiting suits only men with short life expectancy.`,
    },
    {
      id: 'q9',
      question: `Six weeks after an open radical retropubic prostatectomy for pT2, margin-negative, ISUP grade group 2 disease, a man's PSA is undetectable. Eighteen months later it is 0.24 ng/mL and is 0.31 ng/mL on repeat. What does this represent and what is the most appropriate treatment?`,
      options: [
        `Normal PSA after surgery; reassure`,
        `Biochemical recurrence; consider early salvage radiotherapy to the prostate bed`,
        `Castration-resistant disease; start docetaxel`,
        `Metastatic disease; perform bilateral orchidectomy now`,
        `Laboratory error; stop PSA testing`,
      ],
      correctAnswer: 1,
      explanation: `After radical prostatectomy PSA should be undetectable, and a confirmed PSA of 0.2 ng/mL or more defines biochemical recurrence. Early salvage radiotherapy at a low PSA, often with ADT, offers the best chance of cure, after imaging where available. Reassurance ignores a confirmed rise. Castration resistance requires castrate testosterone, which he does not have. There is no evidence of metastatic disease, so orchidectomy is premature. Two consistent results rule out laboratory error.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old man has a hard nodule on rectal examination but a PSA of only 1.8 ng/mL. He takes finasteride 5 mg daily for benign prostatic hyperplasia and has done so for 3 years. How should his PSA be interpreted?`,
      options: [
        `PSA is normal, so the nodule can be ignored`,
        `Finasteride raises PSA, so the true value is lower`,
        `PSA should be repeated after stopping finasteride for 1 week`,
        `The PSA should be roughly doubled to about 3.6 ng/mL, and the nodule needs investigation`,
        `Only free PSA is meaningful in men on finasteride`,
      ],
      correctAnswer: 3,
      explanation: `5-alpha reductase inhibitors reduce PSA by about half after 6–12 months, so the measured value should be roughly doubled for interpretation. More importantly, a hard nodule on rectal examination warrants investigation by MRI and biopsy whatever the PSA, since some cancers occur with low PSA. Finasteride lowers, not raises, PSA. Stopping it for a week will not restore PSA, as the effect takes months to reverse. Free PSA is not the sole valid measure.`,
    },
    {
      id: 'q11',
      question: `Three days after a transrectal ultrasound-guided prostate biopsy, a 66-year-old man presents with fever of 39.4 °C, rigors, a pulse of 118 per minute and a blood pressure of 88/50 mmHg. What is the most appropriate immediate management?`,
      options: [
        `Oral ciprofloxacin and review in 48 hours`,
        `Blood and urine cultures, fluid resuscitation and broad-spectrum intravenous antibiotics according to local guidance`,
        `Urgent transurethral resection of the prostate`,
        `CT of the abdomen before any treatment`,
        `Repeat the biopsy to obtain tissue for culture`,
      ],
      correctAnswer: 1,
      explanation: `This is septic shock after transrectal biopsy, often caused by fluoroquinolone-resistant Escherichia coli. He needs cultures, rapid fluid resuscitation and broad-spectrum intravenous antibiotics according to local resistance patterns, without delay. Oral ciprofloxacin is inadequate for a shocked patient and may not cover resistant organisms. Surgery has no role in acute sepsis. Imaging should not delay antibiotics, and repeat biopsy would be dangerous and pointless.`,
    },
    {
      id: 'q12',
      question: `During an open radical retropubic prostatectomy, which structure, if not controlled before the urethra is divided, is the main source of major haemorrhage?`,
      options: [
        `Inferior epigastric artery`,
        `Internal iliac vein`,
        `Obturator artery`,
        `Superior vesical artery`,
        `Dorsal venous complex (Santorini's plexus)`,
      ],
      correctAnswer: 4,
      explanation: `The dorsal venous complex lies anterior to the prostate and urethra, receives the deep dorsal vein of the penis and is the commonest source of major bleeding in open prostatectomy, so it is ligated before urethral division. The inferior epigastric artery is in the abdominal wall and is avoided at incision. The internal iliac vein and obturator vessels are at risk mainly during lymph node dissection. The superior vesical artery is not encountered in the dissection.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old man asks why he must keep his erectile nerves "if possible" during a planned radical prostatectomy. Where do the cavernous nerves run in relation to the prostate?`,
      options: [
        `Posterolateral to the prostate within the neurovascular bundles`,
        `Anterior to the prostate with the dorsal venous complex`,
        `Within the median lobe of the prostate`,
        `Lateral to the obturator internus muscle`,
        `Within the seminal vesicles`,
      ],
      correctAnswer: 0,
      explanation: `The cavernous nerves travel from the pelvic plexus in the neurovascular bundles, which run posterolaterally along the prostate between the layers of the lateral pelvic fascia, as Walsh and Donker described. Preserving them in nerve-sparing surgery allows recovery of erections. The dorsal venous complex lies anteriorly and contains veins, not erectile nerves. The median lobe and seminal vesicles do not carry them, and the obturator internus is far lateral.`,
    },
    {
      id: 'q14',
      question: `A 70-year-old man with metastatic prostate cancer and creatinine of 650 μmol/L has bilateral hydronephrosis on ultrasound from tumour invading the trigone. Potassium is 6.8 mmol/L. After treating hyperkalaemia, what is the most appropriate step?`,
      options: [
        `Retrograde ureteric stenting under general anaesthesia as the only option`,
        `Start oral bicalutamide and recheck creatinine in 3 months`,
        `Long-term haemodialysis without drainage`,
        `Percutaneous nephrostomy and immediate androgen deprivation`,
        `Radical cystoprostatectomy`,
      ],
      correctAnswer: 3,
      explanation: `Bilateral ureteric obstruction with renal failure needs urgent decompression, usually by percutaneous nephrostomy because retrograde stenting through an infiltrated trigone often fails, plus immediate ADT, which may shrink the tumour and allow tubes to be removed later. Relying on retrograde stenting alone risks failure and delay. Oral bicalutamide and waiting leaves him in life-threatening renal failure. Dialysis without relieving obstruction is illogical, and radical surgery is inappropriate in metastatic disease.`,
    },
    {
      id: 'q15',
      question: `Three months after a nerve-sparing radical prostatectomy, a 60-year-old man is continent but has poor erections. He has no cardiac disease and takes no nitrates. What is the most appropriate first-line treatment?`,
      options: [
        `Penile prosthesis insertion`,
        `Intramuscular testosterone`,
        `A phosphodiesterase-5 inhibitor such as tadalafil`,
        `Bilateral orchidectomy`,
        `Artificial urinary sphincter`,
      ],
      correctAnswer: 2,
      explanation: `After nerve-sparing surgery, erectile function recovers over 1–2 years, and phosphodiesterase-5 inhibitors are first-line, working when the nerves are at least partly intact. Injections, vacuum devices and prosthesis follow if they fail. A prosthesis at three months is premature. Testosterone is generally avoided early after treatment for prostate cancer and does not correct nerve injury in a man with normal levels. Orchidectomy and an artificial sphincter treat unrelated problems.`,
    },
    {
      id: 'q16',
      question: `Fourteen months after radical prostatectomy, a 69-year-old man still needs four pads a day for stress urinary incontinence despite supervised pelvic floor training. Flow studies show no stricture and urodynamics confirm sphincter weakness. What is the most effective treatment?`,
      options: [
        `Indefinite indwelling urethral catheter`,
        `Oxybutynin 5 mg three times daily`,
        `Repeat radical surgery`,
        `Bladder neck incision`,
        `Artificial urinary sphincter`,
      ],
      correctAnswer: 4,
      explanation: `Persistent moderate to severe post-prostatectomy stress incontinence after at least a year of conservative treatment is best treated with an artificial urinary sphincter, the gold standard; male slings suit milder leakage. A permanent catheter is a last resort with infection and erosion risks. Oxybutynin treats detrusor overactivity, which urodynamics excluded. Repeat surgery has no role, and bladder neck incision treats stricture, which he does not have and which would worsen incontinence.`,
    },
    {
      id: 'q17',
      question: `A fit 66-year-old man is newly diagnosed with high-volume metastatic hormone-sensitive prostate cancer, with multiple bone metastases including the ribs and pelvis. He starts ADT. Which addition has been shown in randomised trials to prolong overall survival?`,
      options: [
        `Docetaxel 75 mg/m2 every 3 weeks for 6 cycles`,
        `Finasteride 5 mg daily`,
        `Tamsulosin 0.4 mg daily`,
        `Radical prostatectomy`,
        `Intermittent rather than continuous ADT`,
      ],
      correctAnswer: 0,
      explanation: `In CHAARTED and STAMPEDE, adding docetaxel to ADT prolonged overall survival in men with metastatic hormone-sensitive disease, especially high-volume disease; abiraterone and androgen receptor pathway inhibitors are alternatives. Finasteride and tamsulosin treat benign enlargement and have no survival role. Radical prostatectomy has no proven role in metastatic disease. Intermittent ADT reduces side effects but has not been shown to prolong survival, and in metastatic disease non-inferiority was not established.`,
    },
    {
      id: 'q18',
      question: `A 75-year-old man is on continuous ADT for metastatic prostate cancer. His testosterone is 18 ng/dL. His PSA has risen on three successive measurements, now 12 ng/mL from a nadir of 2 ng/mL, with a new rib metastasis. What is his disease state?`,
      options: [
        `Biochemical recurrence after radiotherapy`,
        `Hormone-naive metastatic disease`,
        `Castration-resistant prostate cancer`,
        `Testosterone flare`,
        `Inadequate castration needing orchidectomy`,
      ],
      correctAnswer: 2,
      explanation: `Progression with a castrate testosterone (below 50 ng/dL) defines castration-resistant prostate cancer. ADT should continue, with further lines such as an androgen receptor pathway agent, taxane chemotherapy, radium-223 or PARP inhibitors where appropriate. Biochemical recurrence refers to a PSA rise after curative treatment. He has had ADT, so he is not hormone naive. Flare occurs within weeks of starting an agonist, and his castrate testosterone shows castration is adequate, so orchidectomy will not help.`,
    },
    {
      id: 'q19',
      question: `Which zone of the prostate gives rise to most prostate adenocarcinomas, explaining why early cancers are usually asymptomatic yet often palpable on rectal examination?`,
      options: [
        `Transition zone`,
        `Peripheral zone`,
        `Central zone`,
        `Anterior fibromuscular stroma`,
        `Periurethral glands`,
      ],
      correctAnswer: 1,
      explanation: `About 70% of prostate cancers arise in the peripheral zone, which lies posteriorly and laterally, away from the urethra and against the rectum, so early tumours cause no urinary symptoms but can be felt on rectal examination. The transition zone is the site of benign hyperplasia and about a fifth of cancers. The central zone gives rise to a small proportion. The anterior fibromuscular stroma is non-glandular, and periurethral glands are associated with benign hyperplasia.`,
    },
    {
      id: 'q20',
      question: `An 83-year-old man with severe heart failure and chronic obstructive pulmonary disease is found to have ISUP grade group 2 prostate cancer, PSA 9 ng/mL, stage T1c. He has no symptoms. His estimated life expectancy is about 3 years. What is the most appropriate management?`,
      options: [
        `Radical prostatectomy`,
        `Active surveillance with repeat biopsies`,
        `Radical radiotherapy with 2 years of ADT`,
        `Watchful waiting with symptom-guided treatment`,
        `Immediate bilateral orchidectomy`,
      ],
      correctAnswer: 3,
      explanation: `With a life expectancy of about 3 years, he is very unlikely to die of an asymptomatic intermediate-risk cancer, so watchful waiting, with ADT only if symptoms develop, is appropriate. Radical surgery or radiotherapy would cause harm without survival benefit. Active surveillance, with repeated biopsies, aims at delayed cure and is pointless in a man who will not live to benefit. Immediate orchidectomy imposes side effects of ADT without benefit in asymptomatic localised disease.`,
    },
    {
      id: 'q21',
      question: `A 64-year-old man is to start an LHRH agonist for metastatic prostate cancer with bone metastases but no neurological signs. How should testosterone flare best be prevented?`,
      options: [
        `Give bicalutamide 50 mg daily starting about a week before the first injection and for 2–4 weeks after`,
        `Give dexamethasone 16 mg daily for 6 weeks`,
        `Give the first injection at a double dose`,
        `Start finasteride 5 mg daily`,
        `Give zoledronic acid on the same day`,
      ],
      correctAnswer: 0,
      explanation: `A short course of an antiandrogen such as bicalutamide, started before and continued for the first weeks of LHRH agonist therapy, blocks the androgen receptor during the testosterone surge. Dexamethasone treats cord compression oedema but does not prevent flare. A double dose increases rather than prevents the initial surge. Finasteride blocks conversion of testosterone to dihydrotestosterone incompletely and is not used. Zoledronic acid protects bone in castration-resistant disease but does not prevent flare.`,
    },
    {
      id: 'q22',
      question: `A 62-year-old man with persistently raised PSA (11 ng/mL, PSA density 0.22) has had two negative transrectal systematic biopsies. MRI shows a PI-RADS 4 lesion in the anterior transition zone. Why might the earlier biopsies have been negative and what should be done?`,
      options: [
        `Anterior tumours are always benign; reassure`,
        `PSA density above 0.15 excludes cancer; repeat PSA only`,
        `Standard transrectal cores under-sample the anterior gland; perform MRI-targeted, ideally transperineal, biopsy`,
        `The MRI is unreliable after biopsy; ignore it`,
        `Start ADT empirically without further biopsy`,
      ],
      correctAnswer: 2,
      explanation: `Systematic transrectal biopsies are directed at the peripheral zone and often miss anterior and apical tumours, which are also not palpable. A PI-RADS 4 anterior lesion with high PSA density needs MRI-targeted biopsy, with a transperineal route giving better anterior access. Anterior tumours can be significant cancers. A PSA density above 0.15 raises rather than excludes suspicion. Post-biopsy haemorrhage can affect MRI but does not invalidate a clear lesion, and ADT without diagnosis is wrong.`,
    },
    {
      id: 'q23',
      question: `A 68-year-old man has bone pain, a PSA of only 2.1 ng/mL, a large prostatic mass, liver metastases and lytic bone lesions. Biopsy shows small round blue cells positive for synaptophysin. What is the significance?`,
      options: [
        `It is typical acinar adenocarcinoma that will respond well to ADT`,
        `It is benign prostatic hyperplasia with inflammation`,
        `It is low-risk disease suitable for active surveillance`,
        `It is lymphoma and needs only steroids`,
        `It is small cell neuroendocrine carcinoma, which responds poorly to ADT and is treated with platinum chemotherapy`,
      ],
      correctAnswer: 4,
      explanation: `A low PSA with bulky visceral and lytic disease, and small blue cells expressing neuroendocrine markers such as synaptophysin, indicates small cell neuroendocrine carcinoma. It is aggressive, does not depend on androgen signalling, responds poorly to ADT and is usually treated with platinum-based chemotherapy. Typical adenocarcinoma produces PSA and osteoblastic metastases. Benign hyperplasia and low-risk disease do not cause metastases. Lymphoma would not be synaptophysin positive.`,
    },
    {
      id: 'q24',
      question: `A 76-year-old man in acute urinary retention is found to have metastatic prostate cancer and is catheterised. He undergoes bilateral orchidectomy. What is the most appropriate plan for his bladder?`,
      options: [
        `Immediate radical prostatectomy`,
        `Keep the catheter and attempt a trial without catheter after about 2–3 months of hormonal response`,
        `Urgent channel transurethral resection the next day in all cases`,
        `Permanent suprapubic catheter inserted at once in all cases`,
        `Remove the catheter the following day`,
      ],
      correctAnswer: 1,
      explanation: `ADT shrinks the prostate, and many men in retention from prostate cancer void again after 2–3 months of hormonal treatment, so a trial without catheter after that period is sensible. Channel resection is reserved for failure, as it carries higher risks of incontinence in tumour-infiltrated tissue. Immediate removal, before any hormonal response, is likely to fail. Routine suprapubic catheterisation is unnecessary for most. Radical prostatectomy has no role in metastatic disease.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old Nigerian banker, whose father died of prostate cancer at 62, asks whether he should have a PSA test. He has no symptoms. What is the best advice?`,
      options: [
        `PSA testing is not useful until age 70`,
        `He should have an immediate prostate biopsy`,
        `PSA should only be checked if he develops symptoms`,
        `Discuss the benefits and harms; offer PSA testing now given his African ancestry and family history`,
        `Start finasteride to prevent prostate cancer`,
      ],
      correctAnswer: 3,
      explanation: `Men of African ancestry and those with a first-degree relative with prostate cancer have a higher risk and earlier onset, so guidelines advise informed discussion and the offer of PSA testing from about 45 years, or earlier with additional risk. Waiting until 70 or until symptoms appear misses curable disease, as symptoms usually signal advanced cancer. Biopsy without a raised PSA or abnormal examination is unjustified. Finasteride is not licensed for prevention and lowers PSA.`,
    },
  ],
};

export default article;
