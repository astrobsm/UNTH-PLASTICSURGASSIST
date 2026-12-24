import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Testicular Cancer: Diagnosis, Staging and Management`,

  overview: `Testicular cancer is uncommon, but it is one of the great success stories of modern oncology. In high-income countries it is the commonest solid malignancy of men aged roughly 15–40 years, and since the introduction of cisplatin-based combination chemotherapy in the late 1970s it has become curable in the large majority of patients, including most of those who present with metastatic disease. That cure, however, depends on doing a small number of things correctly and in the right order: recognising that a painless scrotal lump in a young man may be a cancer, measuring the serum tumour markers before the testis is removed, removing the testis through the groin and never through the scrotum, staging the disease accurately, and matching the intensity of further treatment to the risk of relapse.

About 95% of testicular cancers are germ cell tumours (GCTs). They are divided into two broad clinical families: seminomas, which are exquisitely sensitive to both radiotherapy and platinum chemotherapy, and non-seminomatous germ cell tumours (NSGCTs), which are mixtures of embryonal carcinoma, yolk sac tumour, choriocarcinoma and teratoma, are chemosensitive but less radiosensitive, and often leave residual masses that need surgery. The serum markers alpha-fetoprotein (AFP), human chorionic gonadotrophin (hCG) and lactate dehydrogenase (LDH) are unusually powerful in this disease: they help to make the diagnosis, are built into the staging system, define prognostic groups for chemotherapy, and are the most sensitive way of detecting relapse.

Testicular cancer is much less common in men of African ancestry than in men of northern European ancestry, and Nigerian surgeons see relatively few cases. That rarity is itself a hazard. Tumours are often mistaken for hydrocele, epididymo-orchitis, tuberculosis or a hernia, are operated on through the scrotum, or present late with a large scrotal mass, bulky retroperitoneal nodes, lung metastases or a neck mass. Marker assays, CT scanning, sperm banking, cisplatin and specialist oncology are not available in every centre, and some patients are lost to follow-up after orchidectomy. A surgeon in a resource-limited setting who knows the principles can still give the patient the best chance of cure by avoiding the irreversible early mistakes and referring appropriately.

This lecture covers definitions and classification, epidemiology and risk factors, the relevant embryology and anatomy (especially the lymphatic drainage that dictates the pattern of spread), pathology and molecular biology, the clinical presentation and differential diagnosis, tumour markers and imaging, staging and the International Germ Cell Cancer Collaborative Group (IGCCCG) prognostic classification, radical inguinal orchidectomy and organ-sparing surgery, the stage-by-stage management of seminoma and NSGCT, retroperitoneal lymph node dissection (RPLND) and post-chemotherapy surgery, follow-up and survivorship, special groups such as children and older men, and practical management where resources are limited.`,

  learningObjectives: [
    `Describe the epidemiology and risk factors of testicular germ cell tumours, including cryptorchidism, germ cell neoplasia in situ and a previous contralateral tumour`,
    `Classify testicular tumours using the WHO system and explain the clinical difference between seminoma and non-seminomatous germ cell tumours`,
    `Explain the lymphatic drainage of the testis and scrotum and relate it to the pattern of metastasis and to the danger of scrotal violation`,
    `Take a focused history, examine the scrotum, construct a differential diagnosis for a scrotal mass and request and interpret scrotal ultrasound`,
    `Interpret AFP, hCG and LDH before and after orchidectomy, including marker half-lives, false-positive causes and the S category of TNM staging`,
    `Perform or supervise a radical inguinal orchidectomy correctly, and know the indications for partial orchidectomy and contralateral testicular biopsy`,
    `Stage testicular cancer using TNM and the IGCCCG prognostic classification and outline risk-adapted management of stage I, II and III seminoma and NSGCT`,
    `Describe the indications, principles and complications of primary and post-chemotherapy retroperitoneal lymph node dissection`,
    `Recognise the acute and late toxicities of BEP chemotherapy and radiotherapy and plan survivorship care, fertility preservation and follow-up`,
    `Adapt the diagnosis and management of testicular cancer to a resource-limited setting without compromising the steps that determine cure`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Testicular cancer means a malignant neoplasm arising in the testis. In practice the term is used almost synonymously with testicular germ cell tumour, because germ cell tumours account for about 95% of malignant testicular neoplasms in adult men. The remaining tumours are sex cord–stromal tumours (Leydig cell and Sertoli cell tumours, which are mostly benign), lymphomas (the commonest testicular malignancy in men over about 60 years) and rare metastases and paratesticular sarcomas.

| Term | Meaning |
|---|---|
| Germ cell tumour (GCT) | Tumour derived from primordial germ cells; may be gonadal (testis) or extragonadal (mediastinum, retroperitoneum, pineal) |
| Germ cell neoplasia in situ (GCNIS) | Non-invasive precursor lesion of almost all post-pubertal GCTs; formerly called intratubular germ cell neoplasia, unclassified (ITGCNU) or carcinoma in situ (CIS) |
| Seminoma | GCT composed of uniform cells resembling primordial germ cells; radiosensitive and chemosensitive |
| Non-seminomatous GCT (NSGCT) | Embryonal carcinoma, yolk sac tumour, choriocarcinoma, teratoma, or any mixture; also any tumour with a seminoma component plus a non-seminomatous component |
| Mixed GCT | Tumour containing more than one histological type; treated as NSGCT |
| Pure seminoma with raised AFP | Treated as NSGCT, because AFP implies an unsampled non-seminomatous element |
| Radical inguinal orchidectomy | Removal of the testis, epididymis and spermatic cord to the deep inguinal ring through a groin incision |
| RPLND | Retroperitoneal lymph node dissection; may be primary (before chemotherapy) or post-chemotherapy (PC-RPLND) |
| Burned-out tumour | Regressed primary leaving a scar or calcification in the testis, discovered because of metastases |

**Why the seminoma/NSGCT distinction matters.** The two families differ in age of onset, marker profile, radiosensitivity, likelihood of residual masses after chemotherapy, and the role of surgery. Almost every management decision in this disease is first split by this distinction, then by stage, then by risk factors and prognostic group.`,
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Testicular cancer accounts for only about 1% of cancers in men, yet it dominates cancer statistics for young men in many high-income countries. Its incidence has risen over the past half-century in most populations studied, for reasons that are not fully understood but are thought to involve exposures acting in fetal life.`,
      subsections: [
        {
          title: `Global and regional patterns`,
          content: `- **Age.** Post-pubertal GCTs peak between about 15 and 40 years. NSGCTs peak in the mid to late twenties, seminomas about a decade later, in the thirties. Spermatocytic tumour and lymphoma occur in older men, and prepubertal yolk sac tumour and teratoma occur in infants and young children.
- **Geography and ethnicity.** Incidence is highest in northern and western Europe (Norway and Denmark have among the highest rates recorded) and lowest in Africa and Asia. Black men in the United States have a markedly lower incidence than white men, which suggests that genetic susceptibility contributes substantially.
- **Nigeria and West Africa.** Published Nigerian experience consists of small hospital series, and population-based incidence figures are not reliable. These series consistently describe relatively few cases, late presentation, large primary tumours, a meaningful proportion of lymphomas, and a frequent history of prior scrotal surgery or misdiagnosis. A Nigerian trainee should therefore expect to see testicular cancer rarely but must be able to recognise and manage it.
- **Laterality.** Slightly more common on the right, in parallel with the higher frequency of right-sided cryptorchidism. Bilateral tumours occur in about 1–2% of patients, synchronous or metachronous.`,
        },
        {
          title: `Established risk factors`,
          content: `| Risk factor | Comment |
|---|---|
| Cryptorchidism | The strongest common risk factor; relative risk roughly 4–6 times. Risk is lower, but not abolished, if orchidopexy is performed before puberty. The contralateral, normally descended testis is also at modestly increased risk |
| Previous testicular GCT | About 2–5% develop a metachronous tumour in the other testis, a risk many times that of the general population |
| Family history | Brothers of patients carry a relative risk of roughly 8–10, sons a relative risk of about 4–6 |
| GCNIS | Without treatment, about half progress to invasive GCT within 5 years |
| Subfertility and testicular atrophy | Part of the testicular dysgenesis syndrome (cryptorchidism, hypospadias, poor semen quality, GCT) |
| Disorders of sex development | Dysgenetic gonads containing Y chromosome material risk gonadoblastoma and GCT |
| Klinefelter syndrome | Associated with mediastinal, not testicular, GCT |
| Tall stature, perinatal factors | Weaker, inconsistent associations |

Trauma, mumps orchitis, vasectomy and cycling have not been convincingly shown to cause testicular cancer. Trauma is often reported only because a knock draws the patient's attention to a pre-existing lump.`,
        },
      ],
    },
    {
      title: `Embryology and Anatomy`,
      content: `The testis develops on the posterior abdominal wall at the level of the upper lumbar vertebrae, beside the mesonephros, and descends through the inguinal canal into the scrotum during the third trimester. It carries its blood supply, nerves and lymphatics with it. This single fact explains the most important practical points about testicular cancer: the testis drains to the retroperitoneum, not to the groin, and the safest route to remove it is the route it took to get there.`,
      subsections: [
        {
          title: `Coverings and blood supply`,
          content: `The testis is enclosed by the tunica albuginea, a dense fibrous capsule, and partly covered by the visceral and parietal layers of the tunica vaginalis. The epididymis lies posterolaterally. The rete testis lies in the mediastinum testis, where tumour invasion is a recognised adverse feature in seminoma.

The testicular artery arises from the aorta just below the renal arteries. Venous drainage is through the pampiniform plexus to the testicular vein, which enters the inferior vena cava on the right and the left renal vein on the left. The cremasteric artery and the artery to the vas provide collateral supply. During radical orchidectomy the whole cord, with all these vessels and the vas, is divided at the deep inguinal ring.`,
        },
        {
          title: `Lymphatic drainage and pattern of spread`,
          content: `Lymphatics run with the testicular vessels in the spermatic cord to the retroperitoneal nodes.

| Side | Primary landing zone | Comment |
|---|---|---|
| Right testis | Interaortocaval nodes at the level of the renal hilum, then precaval and paracaval | Crossover to the left para-aortic nodes is common |
| Left testis | Left para-aortic (lateral aortic) nodes just below the left renal vein, then preaortic | Crossover to the right is uncommon |
| Scrotal skin | Superficial inguinal nodes | Relevant only after scrotal violation or scrotal wall invasion |
| Epididymis, tunica invasion | Occasionally external iliac nodes | Usually still retroperitoneal |

Spread is predominantly lymphatic and stepwise, from the retroperitoneal nodes to the retrocrural nodes, the posterior mediastinum and the left supraclavicular fossa (via the thoracic duct). Haematogenous spread goes mainly to the lungs. Non-pulmonary visceral metastases (liver, brain, bone) are uncommon and carry a worse prognosis. Choriocarcinoma is the exception to the lymphatic rule: it spreads early through the blood.

**Clinical consequences.** The para-aortic nodes are the first site to image and the template for RPLND. Inguinal nodes are not involved by a tumour confined to the testis, so palpable inguinal nodes should raise the question of previous scrotal surgery, scrotal skin invasion, or a different diagnosis. A transscrotal operation opens a new lymphatic pathway to the groin.`,
        },
      ],
    },
    {
      title: `Pathology and Molecular Biology`,
      content: `The World Health Organization classification (fourth edition 2016, retained with refinements in the fifth edition 2022) divides germ cell tumours into those derived from GCNIS and those not derived from GCNIS. This replaced older descriptive classifications and corresponds well to clinical behaviour.

| Group | Tumours | Usual age |
|---|---|---|
| Derived from GCNIS | Seminoma; embryonal carcinoma; yolk sac tumour, post-pubertal type; choriocarcinoma and other trophoblastic tumours; teratoma, post-pubertal type; mixed GCT | Post-pubertal, about 15–45 years |
| Not derived from GCNIS | Spermatocytic tumour; teratoma, prepubertal type; yolk sac tumour, prepubertal type; dermoid and epidermoid cysts | Spermatocytic tumour in older men; prepubertal types in children |
| Sex cord–stromal | Leydig cell tumour; Sertoli cell tumour; granulosa cell tumours; mixed | Any age |
| Others | Lymphoma (usually diffuse large B-cell); metastases; paratesticular rhabdomyosarcoma, liposarcoma, mesothelioma | Lymphoma mainly over 60 years; rhabdomyosarcoma in children and adolescents |`,
      subsections: [
        {
          title: `Seminoma`,
          content: `Seminoma is the commonest single histological type, accounting for roughly half of GCTs. Macroscopically it is a homogeneous, cream or grey, lobulated mass. Microscopically it consists of sheets of uniform cells with clear cytoplasm and central nuclei, separated by fibrous septa containing lymphocytes, often with granulomas. Immunohistochemistry is positive for OCT3/4, SALL4, PLAP, CD117 (c-KIT) and D2-40 (podoplanin). About 15–20% contain syncytiotrophoblastic giant cells that secrete modest amounts of hCG; this does not change the diagnosis. AFP is never produced by pure seminoma.

The term "anaplastic seminoma" is no longer used as a separate category, and "spermatocytic seminoma" has been renamed spermatocytic tumour because it is a different disease: it arises in older men, is not associated with GCNIS, almost never metastasises, and is cured by orchidectomy alone (except for the rare variant with sarcomatous change).`,
        },
        {
          title: `Non-seminomatous germ cell tumours`,
          content: `| Component | Key features | Marker |
|---|---|---|
| Embryonal carcinoma | Primitive, pleomorphic epithelial cells; CD30 and OCT3/4 positive; often with haemorrhage and necrosis. A high proportion of embryonal carcinoma predicts occult metastasis | Usually none, sometimes modest AFP or hCG |
| Yolk sac tumour | Reticular, microcystic and other patterns; Schiller–Duval bodies; glypican-3 positive | AFP |
| Choriocarcinoma | Cytotrophoblast and syncytiotrophoblast; extensive haemorrhage; early blood-borne spread; may present with haemoptysis or brain bleeding | Very high hCG |
| Teratoma (post-pubertal type) | Tissues from two or more germ layers; malignant even when histologically mature, because it is derived from GCNIS and can metastasise | None |

Teratoma is chemoresistant and radioresistant. It explains why NSGCT may leave a residual mass after chemotherapy despite normal markers, why that mass must be removed, and why unresected teratoma can grow (growing teratoma syndrome) or undergo malignant transformation into a somatic-type malignancy such as sarcoma or adenocarcinoma.`,
        },
        {
          title: `Molecular biology and pathogenesis`,
          content: `Post-pubertal GCTs are thought to originate in fetal life, when primordial germ cells fail to mature normally and persist as GCNIS cells. After puberty, under the influence of gonadotrophins, GCNIS progresses to invasive seminoma, which can in turn be reprogrammed to embryonal carcinoma and then differentiate into the other non-seminomatous lineages.

- **Isochromosome 12p (i12p)** or other gains of 12p are present in most post-pubertal GCTs and are a useful diagnostic marker for tumours of uncertain origin.
- **KIT mutations** are found in a proportion of seminomas.
- **microRNA-371a-3p** is secreted by most seminomas and NSGCTs (but not teratoma) and is a promising serum marker under evaluation; it is not yet standard practice in most centres.
- **Cisplatin sensitivity** is attributed to an intact wild-type TP53 pathway and a limited capacity for DNA repair. Platinum resistance is associated with teratoma and with somatic transformation.`,
        },
        {
          title: `Sex cord–stromal tumours`,
          content: `Sex cord–stromal tumours make up a small minority of testicular neoplasms in adults and a larger share in children. They are not germ cell tumours, do not secrete AFP or hCG, and are not part of the IGCCCG system.

- **Leydig cell tumour** is the commonest. It may secrete androgens (precocious puberty in boys) or oestrogens (gynaecomastia, reduced libido and erectile dysfunction in men). Reinke crystals are characteristic on histology but are present in only a minority. Most are benign; roughly one in ten behaves malignantly.
- **Sertoli cell tumour** is usually benign; the large-cell calcifying variant is associated with Carney complex and Peutz–Jeghers syndrome.
- **Features suggesting malignancy** include size above about 5 cm, necrosis, infiltrative margins, lymphovascular invasion, marked atypia and a high mitotic rate, and older age.
- **Management.** A small, well-defined, marker-negative lesion with endocrine features may be suitable for inguinal testis-sparing excision with frozen section in a specialist centre; otherwise radical inguinal orchidectomy is performed. Tumours with malignant features need staging CT and follow-up, and metastatic disease responds poorly to chemotherapy and radiotherapy, so early RPLND is considered for high-risk cases in some centres.`,
        },
      ],
    },
    {
      title: `Clinical Features and Differential Diagnosis`,
      content: `The classic presentation is a painless, firm swelling or hardness of one testis, discovered by the patient or his partner, often after minor trauma. The diagnosis must be considered in every young man with a scrotal lump, and the default assumption for a solid intratesticular mass is malignancy until proven otherwise.`,
      subsections: [
        {
          title: `Symptoms`,
          content: `- **Painless testicular lump or enlargement**, the commonest presentation.
- **Dull ache or heaviness** in the scrotum or lower abdomen in perhaps a third of patients.
- **Acute pain** in about one in ten, from haemorrhage or infarction within the tumour; this mimics torsion or epididymo-orchitis.
- **Secondary hydrocele**, which may hide the underlying mass.
- **Symptoms of metastasis** in about 10%: back or flank pain from retroperitoneal nodes, abdominal mass, cough, dyspnoea or haemoptysis from lung metastases, a left supraclavicular mass, leg swelling from caval compression, bone pain, or neurological symptoms from brain metastases (particularly with choriocarcinoma).
- **Gynaecomastia** in a small proportion, caused by hCG (from GCT) or by oestrogen from a Leydig cell tumour.
- **Subfertility**, sometimes discovered during infertility evaluation.
- **Paraneoplastic syndromes**, rarely: hyperthyroidism from very high hCG (which shares a common alpha subunit with TSH and weakly stimulates the TSH receptor), or anti-Ma2 limbic encephalitis.`,
        },
        {
          title: `Examination`,
          content: `Examine the patient standing and lying. Start with the normal side to establish a baseline.

1. Confirm that you can get above the swelling: a mass you cannot get above is an inguinoscrotal hernia.
2. Decide whether the mass is separate from the testis (epididymal cyst, spermatocele, varicocele) or arises from it.
3. Feel the testis between the thumb and fingers: a tumour is a firm, irregular, non-tender mass within or replacing the testis, sometimes with loss of normal testicular sensation.
4. Transilluminate: a hydrocele transilluminates, a solid tumour does not; a tense hydrocele may conceal a tumour, so always image it.
5. Examine the spermatic cord, the inguinal and supraclavicular nodes, the abdomen for a mass, the chest, and the breasts for gynaecomastia.
6. Examine the contralateral testis for size (atrophy increases its own risk) and for a second tumour.`,
        },
        {
          title: `Differential diagnosis of a scrotal mass`,
          content: `| Condition | Distinguishing features |
|---|---|
| Epididymo-orchitis | Pain, fever, tenderness, urinary symptoms; should settle on antibiotics within 2–3 weeks; persistent mass needs ultrasound |
| Testicular torsion | Sudden severe pain, high-riding horizontal testis, absent cremasteric reflex; an emergency |
| Tuberculous epididymo-orchitis | Craggy, often painless epididymal mass, beaded vas, sinus; relevant in Nigeria; may involve the testis |
| Hydrocele | Cystic, transilluminates, testis impalpable within it; ultrasound essential in a young man |
| Inguinoscrotal hernia | Cannot get above it, cough impulse, may reduce |
| Haematocele and haematoma | History of trauma; ultrasound shows evolving collection; follow to resolution |
| Varicocele | Bag of worms, usually left, decompresses lying down; new right or non-decompressing varicocele needs imaging for a renal or retroperitoneal mass |
| Epididymal cyst and spermatocele | Separate from and above the testis, transilluminates |
| Syphilitic gumma | Rare; painless, hard testis; serology |
| Lymphoma and leukaemia | Older man or child with leukaemia; often bilateral |
| Benign intratesticular lesions | Simple cyst, epidermoid cyst (onion-ring appearance), adrenal rests in congenital adrenal hyperplasia |
| Filarial and other infections | Funiculitis, chylocele and lymphoedema in endemic areas |

**Practical rule.** Any scrotal swelling in which the testis cannot be clearly felt as normal, and any "orchitis" that has not resolved after a course of antibiotics, needs scrotal ultrasound.`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `Investigation has three aims: confirm that the mass is an intratesticular solid tumour, obtain baseline markers before the testis is removed, and stage the disease. Fertility preservation should be offered in parallel and must never delay orchidectomy by more than a few days.`,
      subsections: [
        {
          title: `Scrotal ultrasound`,
          content: `High-frequency ultrasound is the first-line investigation and has a sensitivity close to 100% for an intratesticular mass. Seminoma is typically a well-defined homogeneous hypoechoic mass; NSGCT is more heterogeneous, with cystic areas and calcification. Colour Doppler usually shows internal vascularity.

Ultrasound also examines the contralateral testis for a second tumour, microlithiasis and atrophy (volume below about 12 mL). Testicular microlithiasis on its own in a man with no other risk factors does not require regular screening, but men with microlithiasis plus risk factors (previous GCT, cryptorchidism, atrophy, subfertility) should be taught self-examination and followed. MRI of the scrotum is a problem-solving tool for indeterminate lesions, not a routine test.`,
        },
        {
          title: `Serum tumour markers`,
          content: `AFP, hCG (total, including the beta subunit) and LDH must be measured **before orchidectomy** and repeated **after orchidectomy** until they have normalised or until their behaviour is clear. The post-orchidectomy (nadir) value, not the pre-operative value, is used for staging.

| Marker | Produced by | Half-life | Interpretation and pitfalls |
|---|---|---|---|
| AFP | Yolk sac tumour, some embryonal carcinoma | About 5–7 days | Never raised by pure seminoma; a raised AFP means NSGCT whatever the histology says. False positives: liver disease (hepatitis B, alcohol, drugs), hepatocellular carcinoma, hereditary persistence. Normally high in infants until about 8–12 months |
| hCG | Choriocarcinoma (very high), syncytiotrophoblast in seminoma and embryonal carcinoma | About 1–3 days | Modest rises in 15–20% of seminomas. False positives: assay cross-reaction with LH in hypogonadism (e.g. after orchidectomy or chemotherapy), cannabis use, other tumours. Very high levels may cause hyperthyroidism |
| LDH | Non-specific; reflects tumour bulk and cell turnover | Variable | Raised in advanced seminoma and NSGCT; many non-cancer causes (haemolysis, liver and muscle disease) |

**Interpreting the post-orchidectomy fall.** After removal of a marker-producing tumour confined to the testis, markers should fall according to their half-life. AFP takes several weeks to normalise from a high level. A plateau or rise means residual disease, even if imaging is normal (clinical stage IS). Because of AFP's long half-life, a premature measurement can mislead; plot the values over time.

Normal markers do not exclude cancer: pure seminoma, teratoma and many embryonal carcinomas produce no markers.`,
        },
        {
          title: `Staging imaging and other tests`,
          content: `- **Contrast-enhanced CT of the chest, abdomen and pelvis** is the standard staging examination. Retroperitoneal nodes above about 1 cm in short axis are suspicious, but smaller nodes in the primary landing zone may also be involved.
- **MRI of the abdomen** is an alternative to reduce radiation exposure during follow-up, if available and of good quality.
- **Chest X-ray** is acceptable for follow-up of the chest in low-risk disease but is insensitive for staging.
- **Brain MRI** for patients with symptoms, very high hCG, extensive lung metastases or poor-prognosis disease.
- **Bone scan** only if symptoms suggest bone metastases.
- **FDG-PET/CT** is not used for initial staging. Its main validated role is assessing a residual mass larger than 3 cm after chemotherapy for seminoma, performed at least 6 weeks after the last cycle. It is unreliable in NSGCT because teratoma is not FDG-avid.
- **Baseline before treatment**: full blood count, renal and liver function, testosterone, LH and FSH, and, before chemotherapy, audiometry if available and pulmonary function including diffusing capacity (because of bleomycin).
- **Fertility**: semen analysis and **sperm cryopreservation** should be offered before orchidectomy if this can be arranged without delay, and in all cases before chemotherapy or radiotherapy.`,
        },
      ],
    },
    {
      title: `Staging and Prognostic Classification`,
      content: `Testicular cancer is unusual in that serum markers are part of the TNM stage. Two systems are used together: TNM (UICC or AJCC eighth edition) for stage, and the IGCCCG classification for the prognosis of metastatic disease. The older Royal Marsden system is still used in some radiotherapy and surgical texts.`,
      subsections: [
        {
          title: `Primary tumour (pT) and nodes (N)`,
          content: `The primary tumour is staged pathologically after orchidectomy.

| Category | Definition |
|---|---|
| pTis | GCNIS only |
| pT1 | Tumour limited to testis (including rete testis invasion) without lymphovascular invasion. In seminoma the AJCC eighth edition subdivides pT1a (under 3 cm) and pT1b (3 cm or larger) |
| pT2 | Limited to testis with lymphovascular invasion, or invading hilar soft tissue, epididymis or the visceral layer of tunica vaginalis |
| pT3 | Invades spermatic cord |
| pT4 | Invades scrotum |

| Nodes | Definition (clinical) |
|---|---|
| N0 | No regional node metastasis |
| N1 | Node mass 2 cm or less in greatest dimension |
| N2 | Node mass over 2 cm but not over 5 cm |
| N3 | Node mass over 5 cm |

Distant metastasis: M1a is non-regional nodal or pulmonary metastasis; M1b is non-pulmonary visceral metastasis (liver, bone, brain).`,
        },
        {
          title: `Serum marker (S) category`,
          content: `The S category uses the post-orchidectomy nadir values.

| S | LDH | hCG (mIU/mL) | AFP (ng/mL) |
|---|---|---|---|
| S0 | Normal | Normal | Normal |
| S1 | Below 1.5 × upper limit of normal | Below 5,000 | Below 1,000 |
| S2 | 1.5–10 × upper limit | 5,000–50,000 | 1,000–10,000 |
| S3 | Above 10 × upper limit | Above 50,000 | Above 10,000 |

S1 requires all three values in the S1 range; S2 or S3 is assigned if any one marker reaches that range.`,
        },
        {
          title: `Stage groups`,
          content: `| Stage | Description |
|---|---|
| IA | pT1, N0, M0, S0 |
| IB | pT2–pT4, N0, M0, S0 |
| IS | Any pT, N0, M0, with persistently raised markers (S1–S3) after orchidectomy |
| IIA | N1, M0, S0–S1 |
| IIB | N2, M0, S0–S1 |
| IIC | N3, M0, S0–S1 |
| IIIA | M1a, S0–S1 |
| IIIB | N1–N3 or M1a with S2 |
| IIIC | S3, or M1b (non-pulmonary visceral metastasis) |

Clinical stage I is therefore subdivided by the pathological risk factors in the primary tumour (below), and stages II and III by marker levels and the IGCCCG group.`,
        },
        {
          title: `IGCCCG prognostic classification`,
          content: `The IGCCCG classification (1997) was derived from more than 5,000 men treated with cisplatin chemotherapy and is used to choose the number of cycles and the regimen in metastatic disease. It uses the primary site, the presence of non-pulmonary visceral metastases (NPVM) and pre-chemotherapy markers.

| Group | NSGCT | Seminoma |
|---|---|---|
| Good | Testis or retroperitoneal primary, no NPVM, and AFP below 1,000 ng/mL, hCG below 5,000 IU/L and LDH below 1.5 × ULN | Any primary site, no NPVM, normal AFP, any hCG, any LDH |
| Intermediate | Testis or retroperitoneal primary, no NPVM, and any of AFP 1,000–10,000, hCG 5,000–50,000 or LDH 1.5–10 × ULN | Any primary site, NPVM present, normal AFP, any hCG, any LDH |
| Poor | Mediastinal primary, or NPVM, or any of AFP above 10,000, hCG above 50,000 or LDH above 10 × ULN | No seminoma is classified as poor prognosis |

In the original series, 5-year survival was roughly 90% for good-prognosis, 80% for intermediate and under 50% for poor-prognosis NSGCT. The IGCCCG Update Consortium (2021) showed that outcomes have improved in every group with modern treatment, and identified additional prognostic factors such as age and lung metastases, but the 1997 categories remain the basis of treatment selection.`,
        },
      ],
    },
    {
      title: `Radical Inguinal Orchidectomy and Organ-Sparing Surgery`,
      content: `Radical inguinal orchidectomy is both diagnostic and therapeutic. It provides the histology and pT stage, removes the primary tumour (which is often a sanctuary from chemotherapy because of the blood–testis barrier), and cures a substantial proportion of men with stage I disease without any further treatment. It should be done promptly, ideally within a few days of diagnosis. Needle biopsy of a suspected testicular tumour is contraindicated.

The one exception to "orchidectomy first" is the patient with life-threatening metastatic disease and a diagnosis already secured by markers (for example a markedly raised AFP or hCG): he should start chemotherapy urgently, and the testis is removed later.`,
      subsections: [
        {
          title: `Pre-operative preparation`,
          content: `- Measure AFP, hCG and LDH; record the result in the notes.
- Ultrasound both testes.
- Counsel about the diagnosis, the operation, the likely need for further treatment, fertility and sexual function, and the option of a testicular prosthesis.
- Offer sperm banking; check testosterone if the contralateral testis is small.
- Mark the side and obtain written consent, including consent for contralateral biopsy if this is planned.
- In a patient with extensive lung metastases who has received or will receive bleomycin, warn the anaesthetist to keep inspired oxygen as low as safely possible.`,
        },
        {
          title: `Operative steps`,
          content: `1. Under general or spinal anaesthesia, make an inguinal incision as for an inguinal herniotomy, a little above and parallel to the inguinal ligament.
2. Open the external oblique aponeurosis in the line of its fibres to the superficial ring, and protect the ilioinguinal nerve.
3. Mobilise the spermatic cord at the pubic tubercle, encircle it with a soft clamp or tape and occlude it early, before handling the testis, to limit theoretical tumour dissemination along the vessels.
4. Deliver the testis from the scrotum into the wound by traction on the cord and gentle pressure on the scrotum, dividing the gubernaculum. Do not open the tunica vaginalis unless partial orchidectomy is planned.
5. Dissect the cord to the deep inguinal ring. Separate the vas, ligate and divide it, then doubly ligate and divide the testicular vessels at the deep ring with non-absorbable suture, leaving a long tail or a clip as a marker for a future RPLND.
6. Remove the testis, epididymis and cord in continuity and send them fresh or in formalin, oriented, with the clinical details and markers.
7. Place a prosthesis if the patient chose one, secured in a dependent position, and close the scrotal neck to prevent ascent.
8. Achieve meticulous haemostasis in the scrotum (a large scrotal haematoma is the commonest complication), close the external oblique and the skin.

**Why not through the scrotum?** A transscrotal orchidectomy or a scrotal biopsy disrupts the tissue planes and lymphatics, risks leaving cord tumour, and exposes the scrotal skin and its inguinal lymphatic drainage to tumour. It changes the surveillance and radiotherapy fields and, in older series, increased local recurrence.`,
        },
        {
          title: `Partial orchidectomy and contralateral biopsy`,
          content: `**Testis-sparing (partial) orchidectomy** may be considered for small tumours (typically under 2 cm) in a solitary testis or with synchronous bilateral tumours, when pre-operative testosterone is normal, in a specialist centre. It uses an inguinal approach, cord clamping, cold ischaemia, intraoperative ultrasound and frozen section. Because GCNIS is usually present in the remaining testis, adjuvant low-dose radiotherapy to the testis (which causes infertility but often preserves Leydig function) or close surveillance is needed. It is also appropriate for small lesions that are likely benign (for example Leydig cell tumours or epidermoid cysts) and for prepubertal teratoma.

**Contralateral testicular biopsy** detects GCNIS, which is present in about 5% of contralateral testes. Guidelines differ. The European Association of Urology suggests offering biopsy to men at high risk, namely those with a contralateral testis under 12 mL, a history of cryptorchidism or poor spermatogenesis, particularly if under 40 years. Many North American centres do not biopsy routinely and instead rely on self-examination and ultrasound. When performed, a double biopsy from two sites is recommended.`,
        },
        {
          title: `Management after scrotal violation`,
          content: `Patients are often referred after a scrotal approach, for example a "hydrocele" operation that found a tumour, or a scrotal orchidectomy elsewhere. Management:

- Obtain the histology, markers and a staging CT as usual.
- If the cord was left behind or the operation was a biopsy only, perform a completion inguinal orchidectomy with excision of the remaining cord to the deep ring; many surgeons also excise the scrotal scar.
- Routine hemiscrotectomy is no longer considered necessary; modern series show that scrotal violation slightly increases local recurrence but does not reduce survival when the patient receives appropriate systemic treatment.
- Include the inguinal and scrotal region in clinical surveillance, and consider it when planning radiotherapy fields.
- Document carefully and do not delay definitive treatment.`,
        },
      ],
    },
    {
      title: `Management of Seminoma`,
      content: `Seminoma is the most treatable of solid tumours. The aim with early-stage disease is cure with the least long-term toxicity, because these men will live for decades after treatment. Survival in stage I seminoma approaches 99% whatever adjuvant policy is chosen, so the choice is about avoiding unnecessary treatment.`,
      subsections: [
        {
          title: `Stage I seminoma`,
          content: `After orchidectomy, about 15–20% of men with clinical stage I seminoma relapse without adjuvant treatment, mostly in the retroperitoneum and mostly within 2–3 years. Primary tumour size above 4 cm and invasion of the rete testis have been associated with higher relapse risk, although their predictive value is modest and guidelines differ on how much weight to give them.

| Option | Details | Advantages | Disadvantages |
|---|---|---|---|
| Active surveillance | Clinical review, markers and abdominal imaging (CT or MRI) at defined intervals for at least 5 years | Avoids treatment in the 80–85% already cured; preferred option in most modern guidelines | Requires reliable follow-up and imaging; relapse needs chemotherapy or radiotherapy |
| Adjuvant carboplatin | Single dose of carboplatin at AUC 7, IV, dosed using a measured or reliably estimated GFR | Reduces relapse to about 4–5%; equivalent to radiotherapy in the MRC TE19 trial; outpatient, low acute toxicity | Treats men who would never relapse; long-term effects of one dose appear small but follow-up is still needed |
| Adjuvant radiotherapy | 20 Gy in 10 fractions to the para-aortic field (dog-leg field if previous inguinal or scrotal surgery) | Very low in-field relapse | Increased risk of second cancers and cardiovascular disease decades later; now used much less often where carboplatin and surveillance are available |

For a patient in a resource-limited setting who is unlikely to attend for repeated imaging, a single dose of adjuvant carboplatin may be safer than a surveillance policy that cannot be delivered.`,
        },
        {
          title: `Stage II seminoma`,
          content: `- **Stage IIA (nodes up to 2 cm)**: radiotherapy (30 Gy to a para-aortic and ipsilateral iliac dog-leg field) or chemotherapy (three cycles of BEP or four of EP). For small equivocal nodes with normal markers, a repeat scan after 6–8 weeks avoids treating benign nodes.
- **Stage IIB (2–5 cm)**: chemotherapy with BEP for three cycles or EP for four cycles is generally preferred; radiotherapy (36 Gy dog-leg) is an alternative for selected patients.
- **Stage IIC and III**: chemotherapy according to the IGCCCG group. Good prognosis: BEP for three cycles or EP for four cycles. Intermediate prognosis (NPVM present): BEP for four cycles, or VIP for four cycles if bleomycin is contraindicated.
- Primary RPLND for low-volume stage II seminoma is being studied in specialist centres and is not yet standard practice.`,
        },
        {
          title: `Residual masses after chemotherapy for seminoma`,
          content: `Residual masses after chemotherapy for seminoma are common and usually consist of fibrosis and necrosis. Seminoma masses are often a desmoplastic sheet around the great vessels, which makes surgery technically hazardous.

1. Residual mass 3 cm or smaller: observe with imaging.
2. Residual mass larger than 3 cm: FDG-PET/CT at least 6 weeks after chemotherapy. A negative scan has a high negative predictive value, and the patient is observed.
3. PET-positive mass: repeat imaging or biopsy before acting, because false positives occur from inflammation; progressive disease needs salvage chemotherapy, and a localised viable mass may need resection or radiotherapy in a specialist centre.`,
        },
      ],
    },
    {
      title: `Management of Non-Seminomatous Germ Cell Tumours`,
      content: `NSGCTs are more likely than seminomas to have occult metastases, produce markers more often, and more often leave residual masses that contain teratoma. Management therefore relies more heavily on marker kinetics, lymphovascular invasion and surgery after chemotherapy.`,
      subsections: [
        {
          title: `Stage I NSGCT`,
          content: `About 30% of men with clinical stage I NSGCT relapse on surveillance. **Lymphovascular invasion (LVI)** in the primary is the strongest predictor: the relapse risk is around 50% with LVI and roughly 15% without. A predominance of embryonal carcinoma also increases risk. This allows risk-adapted management.

| Risk group | Preferred options | Comments |
|---|---|---|
| Low risk (no LVI) | Active surveillance | Relapses are usually small and cured with chemotherapy; avoids treatment in most patients |
| High risk (LVI present) | One cycle of adjuvant BEP, or surveillance in reliable patients who prefer it | One cycle of BEP reduces relapse to around 2–3% in large series |
| Either group, selected | Nerve-sparing primary RPLND in experienced centres | Stages the retroperitoneum and cures a proportion with micrometastatic nodal disease; favoured when teratoma predominates; more widely used in North America |

**Stage IS** (normal imaging but persistently raised markers after orchidectomy) indicates systemic disease and is treated with chemotherapy (BEP for three cycles in most cases), not surveillance or RPLND, after excluding a non-tumour cause such as liver disease or LH cross-reaction.`,
        },
        {
          title: `Stage II and III NSGCT`,
          content: `- **Stage IIA or IIB with normal markers**: the nodes may be teratoma or even benign. Options are repeat imaging after about 6 weeks, or primary nerve-sparing RPLND. Growth with normal markers suggests teratoma (surgery); growth with rising markers indicates chemotherapy.
- **Stage II or III with raised markers**: chemotherapy according to the IGCCCG group, with markers measured before each cycle.

| IGCCCG group | Standard first-line chemotherapy |
|---|---|
| Good | BEP for three cycles, or EP for four cycles if bleomycin is contraindicated |
| Intermediate | BEP for four cycles |
| Poor | BEP for four cycles; VIP for four cycles if lung function or age makes bleomycin risky. Patients with an unfavourable marker decline after the first cycle may benefit from dose-dense intensification (GETUG 13 trial) in specialist centres |

**BEP regimen (21-day cycle, standard 5-day schedule).** Cisplatin 20 mg/m² IV on days 1–5; etoposide 100 mg/m² IV on days 1–5; bleomycin 30,000 IU (30 units) IV on days 1, 8 and 15 of each cycle. Full doses should be given on time, because dose reductions and delays reduce cure rates; granulocyte colony-stimulating factor is used rather than delay where available. Hydration and antiemetics are essential, and the total bleomycin dose must be tracked.

**Patients with very advanced disease**, for example extensive lung or brain metastases with a very high hCG, may be too unwell for full-dose chemotherapy. Some centres give a reduced-dose induction cycle (for example low-dose etoposide and cisplatin) before standard BEP to reduce the risk of haemorrhage, tumour lysis and respiratory failure. This needs specialist oncology input.`,
        },
        {
          title: `Marker monitoring and response`,
          content: `Markers are measured before each cycle and plotted. An appropriate decline, following the expected half-lives, indicates response. A marker rise at the very start of chemotherapy can be a surge from tumour lysis and should not by itself be called resistance. A slow decline, a plateau above normal, or a rise after initial fall suggests resistant disease and needs specialist review. After chemotherapy, markers should normally have returned to normal (or reached a stable low plateau, judged by a specialist team) before surgery for residual masses; resection with rising markers is limited to specialist "desperation" surgery for chemoresistant localised disease.`,
        },
      ],
    },
    {
      title: `Retroperitoneal Lymph Node Dissection`,
      content: `RPLND removes the retroperitoneal lymph nodes that drain the testis. It is a demanding operation on the aorta, inferior vena cava and their branches, and outcomes depend strongly on surgical experience. It should be concentrated in a few centres.`,
      subsections: [
        {
          title: `Indications`,
          content: `| Setting | Indication |
|---|---|
| Primary RPLND | Selected clinical stage I NSGCT (alternative to surveillance or adjuvant BEP); marker-negative stage IIA or IIB NSGCT, particularly with a teratoma-predominant primary |
| Post-chemotherapy RPLND (PC-RPLND) | NSGCT with a residual retroperitoneal mass larger than 1 cm and normal markers after chemotherapy |
| Late relapse | Relapse more than 2 years after treatment, which is often chemoresistant and best removed surgically where possible |
| Growing teratoma syndrome | Enlarging mass with normal or falling markers during or after chemotherapy |
| Desperation surgery | Resectable chemoresistant disease with raised markers, in selected patients |

After chemotherapy for NSGCT, residual masses contain necrosis or fibrosis in about 40–50%, teratoma in about 35–40% and viable cancer in about 10–15%. No imaging test, including PET, reliably distinguishes these, which is why all residual NSGCT masses larger than 1 cm are removed. When viable cancer is found, further chemotherapy may be recommended depending on the completeness of resection and the proportion of viable tumour.`,
        },
        {
          title: `Operative principles`,
          content: `- Approach is usually through a midline laparotomy, reflecting the right colon and small bowel mesentery (Cattell–Braasch manoeuvre) to expose the retroperitoneum; robotic and laparoscopic RPLND are used in selected primary cases in expert centres.
- Templates: a full bilateral template removes nodal tissue from the renal vessels to the bifurcation of the common iliac arteries between both ureters. Modified unilateral templates (right or left) reduce morbidity in low-volume disease.
- The "split and roll" technique divides the lymphatic tissue over the front of the great vessels, ligates the lumbar vessels and removes the nodal packet from behind the aorta and cava.
- The ipsilateral gonadal vein and the residual cord stump (identified by the marker suture placed at orchidectomy) are removed.
- **Nerve sparing**: the post-ganglionic sympathetic fibres from L1 to L4 and the hypogastric plexus are identified and preserved, which maintains antegrade ejaculation in the great majority after primary RPLND.
- Post-chemotherapy surgery may require resection of adjacent structures (kidney, vena cava, aortic replacement), so the team must be ready for vascular reconstruction.`,
        },
        {
          title: `Complications of RPLND`,
          content: `| Complication | Comment |
|---|---|
| Ejaculatory dysfunction (dry ejaculation) | Caused by sympathetic nerve injury; minimised by nerve sparing; sperm can still be retrieved from post-ejaculatory urine in retrograde ejaculation |
| Chylous ascites | Lymphatic leak; manage with low-fat diet with medium-chain triglycerides, octreotide, paracentesis, occasionally surgery |
| Vascular injury and haemorrhage | Particularly in post-chemotherapy dissections |
| Ileus, small bowel obstruction | Common early |
| Pulmonary complications | Bleomycin lung; keep oxygen and fluids restricted |
| Ureteric and renal injury, lymphocele, pancreatitis, wound complications | Less common |`,
        },
      ],
    },
    {
      title: `Survivorship, Relapse and Prognosis`,
      content: `Because most patients are cured young, the late effects of treatment determine much of their long-term health. Survivorship care is part of treatment, not an afterthought.`,
      subsections: [
        {
          title: `Toxicities of chemotherapy`,
          content: `| Agent | Acute or subacute toxicity | Late toxicity |
|---|---|---|
| Cisplatin | Nausea and vomiting, nephrotoxicity, hypomagnesaemia, ototoxicity (high-frequency hearing loss, tinnitus) | Peripheral neuropathy, persistent hearing loss, reduced renal function, hypogonadism |
| Etoposide | Myelosuppression, alopecia, mucositis | Secondary acute myeloid leukaemia (risk rises with higher cumulative doses) |
| Bleomycin | Fever, skin changes, Raynaud phenomenon | Pulmonary fibrosis (risk factors: age, renal impairment, cumulative dose, smoking, high inspired oxygen) |
| All combinations | Neutropenic sepsis, thromboembolism, fatigue | Cardiovascular disease, metabolic syndrome, second solid cancers, anxiety and fear of recurrence |

Bleomycin should be stopped if there are clinical or functional signs of pneumonitis (new crackles, falling diffusing capacity). Patients who have received bleomycin should warn anaesthetists before future operations.`,
        },
        {
          title: `Fertility and hormonal function`,
          content: `Many men already have impaired spermatogenesis at diagnosis, and chemotherapy and radiotherapy cause further temporary or permanent damage. Sperm banking before treatment is the single most important step. Recovery of spermatogenesis after BEP often occurs within 2–3 years, and contraception is advised during and for some time after chemotherapy. Testosterone deficiency occurs in a minority after unilateral orchidectomy and more often after chemotherapy or bilateral tumours; it causes fatigue, sexual dysfunction, mood change, osteoporosis and metabolic syndrome, and should be measured and replaced when appropriate.`,
        },
        {
          title: `Follow-up`,
          content: `Follow-up is designed around when and where relapse occurs: most relapses happen within 2 years, in the retroperitoneum and lungs, and are detected by markers or imaging rather than symptoms. Schedules vary between guidelines and between risk groups, but share these principles:

- Clinical examination, markers and testicular self-examination of the remaining testis at every visit.
- Abdominal CT or MRI at intervals tailored to risk. The MRC TE08 trial showed that two CT scans in the first year (at 3 and 12 months) were as safe as five scans for low-risk stage I NSGCT on surveillance, which supports limiting radiation exposure.
- Chest X-ray or CT according to histology and stage.
- Intensity decreases after 2–3 years; follow-up generally continues to 5 years, and longer for teratoma and residual masses because late relapse can occur.
- Survivorship review: blood pressure, lipids, glucose, weight, testosterone, smoking cessation, hearing, mental health and fertility.`,
        },
        {
          title: `Relapse and salvage`,
          content: `Men who relapse after surveillance are usually cured with standard chemotherapy given according to their IGCCCG group. Men who relapse after chemotherapy need salvage therapy in a specialist centre: conventional-dose regimens such as TIP (paclitaxel, ifosfamide, cisplatin) or high-dose chemotherapy with autologous stem cell rescue, followed by resection of residual disease. Late relapse (beyond 2 years) is often chemoresistant and contains teratoma, and complete surgical resection is the most important treatment.`,
        },
        {
          title: `Prognosis`,
          content: `Testicular cancer has one of the best prognoses among solid tumours. Survival in stage I disease is close to 99% with any appropriate policy. Most men with good-prognosis metastatic disease are cured, and even in the poor-prognosis group a substantial proportion survive. The main threats to cure are not biological but practical: late presentation, scrotal violation, incomplete staging, chemotherapy delays and dose reductions, omission of surgery for residual masses, and loss to follow-up.

| Factor | Effect |
|---|---|
| Histology | Seminoma has a better prognosis stage for stage than NSGCT |
| Stage and IGCCCG group | The dominant determinants of survival in metastatic disease |
| Non-pulmonary visceral metastases | Worse prognosis (intermediate for seminoma, poor for NSGCT) |
| Mediastinal primary NSGCT | Poor prognosis; associated with Klinefelter syndrome and haematological malignancy |
| Marker decline during chemotherapy | Unfavourable decline predicts worse outcome |
| Completeness of residual mass resection | Incomplete resection worsens outcome |
| Treatment in a high-volume centre | Associated with better survival in poor-risk disease |`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Testicular tumours outside the young adult age group are biologically different and need different management.`,
      subsections: [
        {
          title: `Children`,
          content: `Prepubertal testicular tumours are rare and are not derived from GCNIS.

- **Prepubertal teratoma** is benign. Testis-sparing enucleation through an inguinal approach is preferred when the lesion is small and the markers are normal.
- **Prepubertal yolk sac tumour** occurs mostly in children under about 3 years. AFP is raised but must be interpreted against age-specific normal ranges, because AFP is physiologically high in infancy. Most are stage I and are cured by inguinal orchidectomy with surveillance; metastatic disease responds to platinum chemotherapy in paediatric protocols.
- **Paratesticular rhabdomyosarcoma** presents as a scrotal mass in children and adolescents. It is treated by inguinal orchidectomy, staging including retroperitoneal assessment, and multimodality paediatric oncology protocols.
- **Leukaemia and lymphoma** can infiltrate the testis.
- **Adolescents** with post-pubertal tumours are treated like adults, but their fertility, psychological and educational needs deserve particular attention.`,
        },
        {
          title: `Older men`,
          content: `In men over about 60 years a testicular mass is most often a **lymphoma**, usually diffuse large B-cell lymphoma. It is frequently bilateral, carries a risk of central nervous system and contralateral testis relapse, and is treated with orchidectomy followed by immunochemotherapy (rituximab-based), central nervous system prophylaxis according to risk, and radiotherapy to the contralateral testis. **Spermatocytic tumour** also occurs in this age group and is usually cured by orchidectomy alone. Older men tolerate bleomycin poorly, so alternatives to BEP are often used if a GCT needs chemotherapy.`,
        },
        {
          title: `Undescended testis, bilateral and extragonadal tumours`,
          content: `- **Intra-abdominal testis**: a tumour may present as an abdominal mass with an empty scrotum; always examine the scrotum of a young man with an abdominal or retroperitoneal mass.
- **Bilateral tumours**: consider partial orchidectomy in specialist hands if testosterone is normal and tumours are small; otherwise bilateral orchidectomy with sperm banking and lifelong testosterone replacement.
- **Extragonadal GCT**: a young man with a midline retroperitoneal or mediastinal mass, raised AFP or hCG, or a poorly differentiated carcinoma of unknown primary should have testicular ultrasound to look for a primary or a burned-out tumour. Retroperitoneal "extragonadal" tumours are often metastases from a regressed testicular primary, and the testis may need removal after chemotherapy.
- **Partners in pregnancy**: men undergoing chemotherapy should use barrier contraception, and conception is usually deferred for a period after treatment, although guidelines differ on the exact interval.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Testicular cancer is a disease in which the cure rate depends on early, correct decisions that cost little, rather than on expensive technology. A district or general surgeon in Nigeria cannot always provide CT, PET or RPLND, but can protect the patient's chance of cure.`,
      subsections: [
        {
          title: `What every surgeon must do`,
          content: `1. Consider cancer in every young man with a scrotal lump, a "hydrocele" with an impalpable testis, or "orchitis" that has not settled.
2. Obtain scrotal ultrasound before any scrotal operation in a young man; a portable ultrasound machine is widely available.
3. Draw blood for AFP and hCG (and LDH) before orchidectomy, even if the samples must be sent to a distant laboratory; serum can be separated and stored refrigerated or frozen.
4. Remove the testis through the groin with high cord ligation, never through the scrotum and never by biopsy.
5. Send the whole specimen for histopathology with clinical details, and follow up the report.
6. Obtain at least a chest X-ray and abdominal ultrasound if CT is not available, and arrange CT at the nearest centre as soon as possible.
7. Refer to a multidisciplinary team with oncology; do not attempt RPLND or complex chemotherapy without the experience and support.
8. Discuss fertility, and refer for sperm banking where the service exists, before chemotherapy.`,
        },
        {
          title: `Common barriers and adaptations`,
          content: `| Barrier | Adaptation |
|---|---|
| Late presentation and traditional treatments | Community and school health education about testicular self-examination; train primary care workers to refer scrotal masses |
| Cost of markers and imaging | Prioritise pre-orchidectomy AFP and hCG; use chest X-ray and ultrasound for initial assessment; seek support through hospital social welfare and health insurance schemes |
| Unreliable follow-up | Prefer a single adjuvant treatment (carboplatin for seminoma, one cycle of BEP for high-risk NSGCT) over surveillance when the patient is unlikely to return; record multiple contact numbers |
| Limited chemotherapy supply | Plan treatment with the oncology unit before starting; avoid starting a regimen that cannot be completed on schedule |
| Tuberculosis and other mimics | Ultrasound and, if needed, inguinal exploration with frozen section rather than scrotal biopsy |
| Misinterpreted pathology | Request review at a centre with immunohistochemistry for difficult cases (for example seminoma versus lymphoma) |
| No sperm banking | Counsel honestly, document the discussion, and refer to fertility centres where feasible |`,
        },
      ],
    },
  ],

  keyPoints: [
    `Testicular germ cell tumours are the commonest solid malignancy of young men in high-income countries but are much rarer in men of African ancestry, so Nigerian surgeons must actively consider the diagnosis`,
    `A solid intratesticular mass is malignant until proven otherwise; scrotal ultrasound is the first investigation and should precede any scrotal operation in a young man`,
    `Cryptorchidism, a previous contralateral tumour, a family history and GCNIS are the main risk factors`,
    `AFP, hCG and LDH must be measured before and after orchidectomy; staging uses the post-orchidectomy nadir`,
    `A raised AFP means a non-seminomatous element, so the tumour is treated as NSGCT whatever the histology report says`,
    `Radical inguinal orchidectomy with high ligation of the cord at the deep ring is the standard first step; scrotal orchidectomy and testicular biopsy are contraindicated`,
    `The testis drains to the retroperitoneal nodes (interaortocaval for the right, para-aortic for the left), not to the groin`,
    `Stage I seminoma is managed by surveillance or a single dose of carboplatin; stage I NSGCT by surveillance, one cycle of BEP for lymphovascular invasion, or RPLND`,
    `Metastatic disease is treated with cisplatin-based chemotherapy chosen by the IGCCCG prognostic group, given at full dose and on time`,
    `Residual NSGCT masses larger than 1 cm after chemotherapy must be resected because no test excludes teratoma or viable tumour; seminoma residues larger than 3 cm are assessed with PET`,
    `Late effects (cardiovascular disease, second cancers, hypogonadism, neuropathy, hearing loss, infertility) make survivorship care part of treatment`,
    `In resource-limited settings, cure depends most on early correct steps: ultrasound, pre-operative markers, inguinal orchidectomy, histology and referral`,
  ],

  examTips: [
    `When asked about a scrotal swelling, always state that you would examine to get above it, separate it from the testis and transilluminate it, then request ultrasound and markers before orchidectomy`,
    `Know the marker half-lives (AFP about 5–7 days, hCG about 1–3 days) and the causes of false-positive AFP and hCG; examiners love the "pure seminoma with raised AFP" question`,
    `Be able to describe radical inguinal orchidectomy step by step, including early cord occlusion, high ligation at the deep ring and the marker suture for later RPLND`,
    `Draw the lymphatic drainage of the testis and explain why inguinal nodes and scrotal violation matter`,
    `Present stage I management as risk-adapted: seminoma options (surveillance, carboplatin AUC 7, radiotherapy) and NSGCT options (surveillance, one cycle of BEP, RPLND), with lymphovascular invasion as the key NSGCT risk factor`,
    `Memorise the IGCCCG marker thresholds (AFP 1,000 and 10,000; hCG 5,000 and 50,000; LDH 1.5 and 10 times the upper limit) and that there is no poor-prognosis seminoma`,
    `For part II candidates, be ready to discuss residual masses (1 cm rule for NSGCT, 3 cm and PET for seminoma), the histology found at PC-RPLND, and growing teratoma syndrome`,
  ],

  clinicalPearls: [
    `A young man with "epididymo-orchitis" whose swelling has not resolved after antibiotics has a testicular tumour until ultrasound proves otherwise`,
    `A tense hydrocele in a young man can hide a tumour: always image the testis before aspirating or operating`,
    `A raised hCG with a normal AFP after orchidectomy in a hypogonadal man may be LH cross-reaction; repeating after a short course of testosterone can suppress LH and clarify the result`,
    `A young man with a midline retroperitoneal or mediastinal mass, or a neck mass of poorly differentiated carcinoma, should have AFP, hCG and testicular ultrasound before biopsy`,
    `Inguinal lymphadenopathy in a patient with testicular cancer should prompt the question "has the scrotum been operated on?"`,
    `Keep inspired oxygen as low as safely possible during anaesthesia for any patient who has received bleomycin`,
    `Offer sperm banking before orchidectomy if it causes no delay; it becomes even more important before chemotherapy`,
    `A seminoma residual mass is often a fibrotic sheet stuck to the great vessels; PET guides management, and blind resection is dangerous`,
  ],

  commonMistakes: [
    `Operating on a scrotal swelling through the scrotum, or performing a scrotal biopsy, without first excluding a testicular tumour by ultrasound`,
    `Removing the testis without drawing blood for AFP and hCG first, which makes staging and later interpretation uncertain`,
    `Calling a tumour "pure seminoma" and treating it as such when the AFP is raised`,
    `Using the pre-operative marker values instead of the post-orchidectomy nadir to assign the S category`,
    `Starting surveillance in a patient who cannot or will not attend for scheduled markers and imaging`,
    `Reducing doses or delaying cycles of BEP for minor toxicity, which lowers the cure rate`,
    `Ignoring a residual NSGCT mass after chemotherapy because the markers are normal, leaving teratoma that may grow or transform`,
    `Forgetting fertility counselling and sperm banking until after chemotherapy has started`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, eds. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
    `European Association of Urology. EAU Guidelines on Testicular Cancer. Arnhem: EAU Guidelines Office; updated annually.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Testicular Cancer. Plymouth Meeting, PA: NCCN; current version.`,
    `WHO Classification of Tumours Editorial Board. Urinary and Male Genital Tumours. WHO Classification of Tumours, 5th ed. Lyon: International Agency for Research on Cancer; 2022.`,
    `International Germ Cell Cancer Collaborative Group. International Germ Cell Consensus Classification: a prognostic factor-based staging system for metastatic germ cell cancers. J Clin Oncol. 1997;15(2):594–603.`,
    `Gillessen S, Sauvé N, Collette L, et al. Predicting outcomes in men with metastatic nonseminomatous germ cell tumors (NSGCT): results from the IGCCCG Update Consortium. J Clin Oncol. 2021;39(14):1563–1574.`,
    `Williams SD, Birch R, Einhorn LH, et al. Treatment of disseminated germ-cell tumors with cisplatin, bleomycin, and either vinblastine or etoposide. N Engl J Med. 1987;316(23):1435–1440.`,
    `Oliver RTD, Mason MD, Mead GM, et al. Radiotherapy versus single-dose carboplatin in adjuvant treatment of stage I seminoma: a randomised trial. Lancet. 2005;366(9482):293–300.`,
    `Rustin GJ, Mead GM, Stenning SP, et al. Randomized trial of two or five computed tomography scans in the surveillance of patients with stage I nonseminomatous germ cell tumors of the testis: Medical Research Council Trial TE08. J Clin Oncol. 2007;25(11):1310–1315.`,
    `Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 27-year-old man presents with a 3-month history of a painless, firm swelling of the right testis. He had a left orchidopexy at the age of 9 years. Which of the following is the most appropriate first investigation?`,
      options: [
        `Fine-needle aspiration cytology of the testis`,
        `High-frequency scrotal ultrasound with colour Doppler`,
        `Contrast-enhanced CT of the chest, abdomen and pelvis`,
        `Trial of antibiotics for 2 weeks and review`,
        `Scrotal exploration with excision biopsy`,
      ],
      correctAnswer: 1,
      explanation: `Scrotal ultrasound confirms whether the mass is intratesticular and solid, with sensitivity close to 100%, and examines the contralateral testis, which is at increased risk after cryptorchidism. Needle cytology and scrotal biopsy are contraindicated because they breach the scrotum and risk tumour seeding. CT is used for staging after a testicular tumour is confirmed, not for diagnosis. A trial of antibiotics is not justified for a painless mass without infective features and only delays diagnosis.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man undergoes radical inguinal orchidectomy. Histology reports pure classical seminoma, 4 cm, without lymphovascular invasion. His pre-operative AFP was 420 ng/mL (normal below 10) and his liver function is normal. How should his tumour be managed?`,
      options: [
        `As stage IA seminoma, with active surveillance`,
        `As seminoma, with a single dose of carboplatin AUC 7`,
        `As seminoma, with para-aortic radiotherapy 20 Gy`,
        `As a non-seminomatous germ cell tumour`,
        `As a sex cord–stromal tumour requiring no further treatment`,
      ],
      correctAnswer: 3,
      explanation: `Pure seminoma never secretes AFP. A raised AFP without liver disease indicates a non-seminomatous component, usually yolk sac tumour, that was not sampled, so the patient must be staged and treated as NSGCT. Surveillance, carboplatin and radiotherapy are seminoma strategies and would under-treat a possibly radioresistant non-seminomatous element. Sex cord–stromal tumours do not produce AFP, and the histology already shows a germ cell tumour.`,
    },
    {
      id: 'q3',
      question: `During a radical orchidectomy for a suspected testicular tumour, which step is most important for oncological safety?`,
      options: [
        `Division of the spermatic cord at the deep inguinal ring through an inguinal incision`,
        `Delivery of the testis through a scrotal incision to avoid opening the inguinal canal`,
        `Opening the tunica vaginalis to confirm the diagnosis before removal`,
        `Ligation of the cord at the superficial inguinal ring to protect the ilioinguinal nerve`,
        `Excision of the ipsilateral hemiscrotum in every patient`,
      ],
      correctAnswer: 0,
      explanation: `Radical orchidectomy is performed through an inguinal incision with early cord occlusion and high division of the cord at the deep ring, which removes the cord lymphatics and vessels and avoids scrotal violation. A scrotal approach exposes the scrotal skin and its inguinal lymphatics to tumour. Opening the tunica risks spillage unless partial orchidectomy is planned. Ligation at the superficial ring leaves cord behind. Routine hemiscrotectomy is unnecessary.`,
    },
    {
      id: 'q4',
      question: `A 25-year-old man with a left testicular NSGCT is found to have an isolated 3 cm retroperitoneal lymph node. Where is this node most likely to lie?`,
      options: [
        `Right paracaval region at the level of L4`,
        `Superficial inguinal nodes on the left`,
        `Left external iliac nodes`,
        `Retrocrural nodes behind the diaphragm`,
        `Left para-aortic nodes just below the left renal vein`,
      ],
      correctAnswer: 4,
      explanation: `The left testicular lymphatics follow the testicular vein to the left para-aortic (lateral aortic) nodes just below the left renal vein, which is the primary landing zone for left-sided tumours. Right paracaval and interaortocaval nodes are the primary zone for right-sided tumours. Inguinal nodes drain scrotal skin and are involved only after scrotal violation or invasion. External iliac nodes are occasional, and retrocrural nodes are involved later.`,
    },
    {
      id: 'q5',
      question: `A 34-year-old man has stage IA seminoma after inguinal orchidectomy. He lives in a rural area, has missed previous hospital appointments and cannot afford repeated CT scans. Which adjuvant strategy is most appropriate?`,
      options: [
        `Active surveillance with CT every 3 months for 2 years`,
        `Three cycles of BEP chemotherapy`,
        `A single dose of carboplatin AUC 7`,
        `Primary retroperitoneal lymph node dissection`,
        `Para-aortic radiotherapy to 36 Gy`,
      ],
      correctAnswer: 2,
      explanation: `A single dose of carboplatin AUC 7 reduces relapse in stage I seminoma to about 4–5% and was equivalent to radiotherapy in the MRC TE19 trial. It suits a patient who cannot attend reliable surveillance. Surveillance is preferred in many guidelines but is unsafe when follow-up cannot be delivered. Three cycles of BEP is excessive for stage I disease. Primary RPLND is not standard for stage I seminoma, and 36 Gy is a stage IIB dose.`,
    },
    {
      id: 'q6',
      question: `A 22-year-old man has clinical stage I NSGCT after orchidectomy. Histology shows 80% embryonal carcinoma with lymphovascular invasion. Markers have normalised. Which option is best supported for reducing his risk of relapse?`,
      options: [
        `One cycle of adjuvant BEP chemotherapy`,
        `A single dose of carboplatin AUC 7`,
        `Para-aortic radiotherapy 20 Gy`,
        `Four cycles of BEP chemotherapy`,
        `Contralateral orchidectomy`,
      ],
      correctAnswer: 0,
      explanation: `Lymphovascular invasion is the strongest predictor of relapse in stage I NSGCT, with a relapse risk of around 50% on surveillance. One cycle of adjuvant BEP reduces relapse to a few per cent in large series and is a standard option, alongside surveillance or nerve-sparing RPLND. Carboplatin and radiotherapy are seminoma strategies and are inadequate for NSGCT. Four cycles of BEP is metastatic poor-risk treatment, and contralateral orchidectomy has no role.`,
    },
    {
      id: 'q7',
      question: `A 29-year-old man underwent orchidectomy for NSGCT. Pre-operative AFP was 2,400 ng/mL. His staging CT is normal. AFP measured on the fourth post-operative day is 1,500 ng/mL. What is the best interpretation?`,
      options: [
        `Clinical stage IS disease requiring chemotherapy now`,
        `Occult liver metastases requiring liver biopsy`,
        `An expected fall that is too early to interpret; repeat serially`,
        `Laboratory error, because AFP should be normal within 24 hours`,
        `Hepatitis causing a false-positive AFP`,
      ],
      correctAnswer: 2,
      explanation: `AFP has a half-life of about 5–7 days, so a fall from 2,400 to 1,500 ng/mL in 4 days is consistent with normal clearance. Staging uses the nadir, and serial values are needed before calling stage IS. Diagnosing stage IS now is premature. AFP cannot normalise within 24 hours because of its long half-life. Liver biopsy is unjustified with normal imaging, and hepatitis would not explain the pre-operative tumour-related rise.`,
    },
    {
      id: 'q8',
      question: `A 31-year-old man treated for stage IIB NSGCT with three cycles of BEP has normal AFP and hCG. CT shows a 3.5 cm residual interaortocaval mass. What is the most appropriate next step?`,
      options: [
        `Observation with CT every 3 months`,
        `FDG-PET/CT to decide whether to operate`,
        `A fourth cycle of BEP`,
        `Retroperitoneal radiotherapy to 30 Gy`,
        `Post-chemotherapy retroperitoneal lymph node dissection`,
      ],
      correctAnswer: 4,
      explanation: `After chemotherapy for NSGCT, residual masses larger than 1 cm with normal markers should be resected because about 35–40% contain teratoma and about 10–15% viable cancer, and no imaging can exclude these. Observation risks growing teratoma or malignant transformation. PET is unreliable in NSGCT because teratoma is not FDG-avid. Further chemotherapy and radiotherapy do not eradicate teratoma, which is chemoresistant and radioresistant.`,
    },
    {
      id: 'q9',
      question: `A 36-year-old man completed four cycles of EP for stage IIC seminoma 8 weeks ago. Markers are normal and a residual para-aortic mass measures 4.5 cm. What should be done next?`,
      options: [
        `Immediate post-chemotherapy RPLND`,
        `FDG-PET/CT to assess the residual mass`,
        `Two further cycles of EP`,
        `Observation only, because seminoma residues are always fibrosis`,
        `CT-guided core biopsy of the mass`,
      ],
      correctAnswer: 1,
      explanation: `For seminoma residual masses larger than 3 cm, FDG-PET/CT performed at least 6 weeks after chemotherapy is the recommended assessment; a negative scan has a high negative predictive value and allows observation. Immediate resection of desmoplastic seminoma residues is hazardous and often unnecessary. Further chemotherapy without evidence of active disease is over-treatment. Not all large residues are fibrosis, so observation without PET is inadequate. Biopsy is reserved for PET-positive masses.`,
    },
    {
      id: 'q10',
      question: `A 28-year-old man has NSGCT with multiple lung metastases and no other visceral disease. Post-orchidectomy markers are AFP 3,200 ng/mL, hCG 2,000 IU/L and LDH 1.2 times the upper limit of normal. What is his IGCCCG prognostic group and the standard treatment?`,
      options: [
        `Good prognosis; three cycles of BEP`,
        `Good prognosis; four cycles of EP`,
        `Poor prognosis; four cycles of BEP`,
        `Intermediate prognosis; four cycles of BEP`,
        `Intermediate prognosis; single-dose carboplatin`,
      ],
      correctAnswer: 3,
      explanation: `An AFP between 1,000 and 10,000 ng/mL places a testicular NSGCT without non-pulmonary visceral metastases in the intermediate group, even though hCG and LDH are in the good range, because the worst marker determines the group. Standard treatment is four cycles of BEP. Good-prognosis regimens would under-treat. Poor prognosis requires AFP above 10,000, hCG above 50,000, LDH above 10 times normal, NPVM or a mediastinal primary. Carboplatin alone is a stage I seminoma treatment.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man with metastatic seminoma has liver metastases. AFP is normal and hCG is 300 IU/L. Which statement about his prognostic group is correct?`,
      options: [
        `He is poor prognosis because of liver metastases`,
        `He is good prognosis because hCG is below 5,000 IU/L`,
        `He is intermediate prognosis because of non-pulmonary visceral metastases`,
        `He is poor prognosis because hCG is raised in seminoma`,
        `He cannot be classified until a liver biopsy is performed`,
      ],
      correctAnswer: 2,
      explanation: `In the IGCCCG system, seminoma with non-pulmonary visceral metastases (such as liver) is intermediate prognosis; there is no poor-prognosis category for seminoma. Marker levels other than AFP do not alter the seminoma group, so a modest hCG from syncytiotrophoblastic cells is irrelevant and does not mean poor prognosis. Liver metastases would make an NSGCT poor prognosis, which is the trap here. A liver biopsy is not required to classify him.`,
    },
    {
      id: 'q12',
      question: `A 24-year-old man presents with haemoptysis, multiple bilateral lung nodules, a small left testicular mass and an hCG of 180,000 IU/L. Which histological component most likely dominates his tumour?`,
      options: [
        `Choriocarcinoma`,
        `Yolk sac tumour`,
        `Classical seminoma`,
        `Post-pubertal teratoma`,
        `Spermatocytic tumour`,
      ],
      correctAnswer: 0,
      explanation: `Choriocarcinoma produces very high hCG, has a small or even regressed primary, and spreads early through the blood to the lungs and brain, causing haemorrhage such as haemoptysis. Yolk sac tumour produces AFP rather than hCG. Seminoma may produce modest hCG but not at this level and rarely presents with haemorrhagic lung metastases. Teratoma produces no markers. Spermatocytic tumour occurs in older men and almost never metastasises.`,
    },
    {
      id: 'q13',
      question: `A 26-year-old man had a "hydrocele" operation through a scrotal incision at a private clinic; histology showed seminoma, and the cord was not removed. Staging is normal. What is the most appropriate surgical step?`,
      options: [
        `No further surgery; begin surveillance`,
        `Radical hemiscrotectomy with inguinal node dissection`,
        `Bilateral inguinal lymph node dissection`,
        `Para-aortic and inguinal radiotherapy without surgery`,
        `Completion inguinal excision of the spermatic cord to the deep ring`,
      ],
      correctAnswer: 4,
      explanation: `After scrotal violation with the cord left in place, completion inguinal excision of the cord to the deep ring removes residual cord and lymphatics, and the scrotal scar is often excised. Routine hemiscrotectomy and inguinal node dissection are no longer needed because scrotal violation does not reduce survival with appropriate systemic management. Surveillance without completing the excision leaves possible residual tumour. Radiotherapy without completing the surgery is not the preferred approach.`,
    },
    {
      id: 'q14',
      question: `A 33-year-old man has a left testicular tumour. His right testis measures 8 mL on ultrasound and he had right orchidopexy at the age of 7 years. Which additional procedure should be offered at orchidectomy according to European guidance?`,
      options: [
        `Right orchidectomy`,
        `Biopsy of the right testis`,
        `Right orchidopexy revision`,
        `Prophylactic radiotherapy to the right testis`,
        `No procedure; annual ultrasound only`,
      ],
      correctAnswer: 1,
      explanation: `European Association of Urology guidance suggests offering contralateral testicular biopsy to men at high risk of GCNIS: a testis under 12 mL, a history of cryptorchidism or poor spermatogenesis, especially under 40 years. This patient has two risk factors. Removing a functioning testis without proven disease is unjustified. Prophylactic radiotherapy is used only when GCNIS is confirmed. Revision orchidopexy has no role. Surveillance alone is an alternative in some North American practice, but biopsy is the guidance asked about.`,
    },
    {
      id: 'q15',
      question: `A 32-year-old man had orchidectomy for NSGCT 6 weeks ago. His AFP is now normal but hCG remains 9 IU/L (normal below 5). CT is normal. His testosterone is low and LH is high. What is the most appropriate next step?`,
      options: [
        `Start three cycles of BEP for stage IS disease`,
        `Perform primary retroperitoneal lymph node dissection`,
        `Request brain MRI to look for occult metastases`,
        `Repeat hCG after a short course of testosterone to suppress LH`,
        `Perform contralateral orchidectomy`,
      ],
      correctAnswer: 3,
      explanation: `A low-level hCG with low testosterone and high LH may be a false positive caused by assay cross-reaction with LH. Suppressing LH with a short course of testosterone and repeating hCG clarifies whether true tumour hCG is present. Starting chemotherapy for stage IS would be premature without excluding this cause. RPLND does not treat marker-only disease. Brain MRI is not indicated for a minimal rise without symptoms, and contralateral orchidectomy has no basis.`,
    },
    {
      id: 'q16',
      question: `A 26-year-old man due to start four cycles of BEP asks about long-term effects. Which complication is most specifically linked to bleomycin?`,
      options: [
        `High-frequency hearing loss`,
        `Secondary acute myeloid leukaemia`,
        `Peripheral sensory neuropathy`,
        `Pulmonary fibrosis worsened by high inspired oxygen`,
        `Hypomagnesaemia`,
      ],
      correctAnswer: 3,
      explanation: `Bleomycin causes pneumonitis and pulmonary fibrosis, with risk increased by cumulative dose, age, renal impairment, smoking and high inspired oxygen concentrations, which is why anaesthetists must be warned. Hearing loss, peripheral neuropathy and hypomagnesaemia are typical of cisplatin. Secondary acute myeloid leukaemia is linked to etoposide, especially at higher cumulative doses. Knowing which agent causes which toxicity guides monitoring and regimen choice.`,
    },
    {
      id: 'q17',
      question: `A 68-year-old man presents with a painless, firm right testicular mass. Markers are normal. Which diagnosis is most likely?`,
      options: [
        `Classical seminoma`,
        `Diffuse large B-cell lymphoma`,
        `Embryonal carcinoma`,
        `Yolk sac tumour`,
        `Choriocarcinoma`,
      ],
      correctAnswer: 1,
      explanation: `Lymphoma, usually diffuse large B-cell type, is the commonest testicular malignancy in men over about 60 years and is often bilateral. It is treated with orchidectomy followed by rituximab-based chemotherapy, central nervous system prophylaxis according to risk, and contralateral testis radiotherapy. Classical seminoma peaks in the thirties. Embryonal carcinoma, yolk sac tumour and choriocarcinoma are tumours of young men and often raise markers. Spermatocytic tumour is the other consideration in this age group.`,
    },
    {
      id: 'q18',
      question: `A 2-year-old boy has a painless right testicular mass. AFP is markedly raised for age, and CT shows no metastases. What is the most appropriate management?`,
      options: [
        `Radical inguinal orchidectomy followed by surveillance`,
        `Testis-sparing enucleation through a scrotal incision`,
        `Four cycles of adult-dose BEP before surgery`,
        `Primary retroperitoneal lymph node dissection`,
        `Observation, because AFP is normally high at this age`,
      ],
      correctAnswer: 0,
      explanation: `A raised AFP above the age-specific range in a toddler with a testicular mass indicates prepubertal yolk sac tumour. Most are stage I and are cured by radical inguinal orchidectomy with surveillance of AFP and imaging. Testis-sparing surgery is used for prepubertal teratoma with normal markers, and never through the scrotum. Chemotherapy is reserved for metastatic or recurrent disease. Routine RPLND is not indicated in children. AFP must be interpreted against age-specific norms, not dismissed.`,
    },
    {
      id: 'q19',
      question: `A 23-year-old man has a 1.5 cm left para-aortic node on CT after orchidectomy for NSGCT. Histology showed 70% teratoma. Markers are normal. What is the most appropriate approach?`,
      options: [
        `Three cycles of BEP chemotherapy immediately`,
        `Para-aortic radiotherapy to 30 Gy`,
        `Single-dose carboplatin AUC 7`,
        `Discharge with self-examination only`,
        `Repeat imaging in about 6 weeks or nerve-sparing RPLND`,
      ],
      correctAnswer: 4,
      explanation: `Marker-negative clinical stage IIA NSGCT may represent teratoma, viable tumour or even a benign node. Options are repeat imaging after about 6 weeks or nerve-sparing primary RPLND, which is favoured when teratoma predominates because teratoma is chemoresistant. Immediate BEP may leave teratoma untreated. Radiotherapy and carboplatin are seminoma strategies. Discharge ignores a probable metastasis.`,
    },
    {
      id: 'q20',
      question: `A 27-year-old man has just finished nerve-sparing RPLND. Five days later he develops progressive abdominal distension; paracentesis yields milky fluid with high triglycerides. What is the most appropriate initial management?`,
      options: [
        `Immediate re-laparotomy to ligate the cisterna chyli`,
        `Broad-spectrum antibiotics for bacterial peritonitis`,
        `Low-fat diet with medium-chain triglycerides, with drainage as needed`,
        `Peritoneovenous shunt as first-line treatment`,
        `Intravenous albumin and loop diuretics only`,
      ],
      correctAnswer: 2,
      explanation: `Milky, triglyceride-rich ascites after RPLND is chylous ascites from a lymphatic leak. First-line treatment is conservative: a low-fat diet with medium-chain triglycerides (absorbed directly into the portal circulation), therapeutic paracentesis, and if needed parenteral nutrition or octreotide. Most settle without surgery. Re-laparotomy and shunting are reserved for refractory cases. Antibiotics treat infection, not a lymphatic leak, and diuretics alone do not address the cause.`,
    },
    {
      id: 'q21',
      question: `A 30-year-old man has a large left testicular tumour, extensive bilateral lung metastases with hypoxia, multiple brain metastases and an hCG of 400,000 IU/L. Which management sequence is most appropriate?`,
      options: [
        `Urgent chemotherapy in a specialist unit, with orchidectomy deferred`,
        `Inguinal orchidectomy first, then staging and chemotherapy after the wound heals`,
        `Whole-brain radiotherapy first, then orchidectomy`,
        `Testicular biopsy to confirm histology before any treatment`,
        `Palliative care only because brain metastases are incurable`,
      ],
      correctAnswer: 0,
      explanation: `In life-threatening metastatic disease with a diagnostic marker level, chemotherapy should start urgently, usually in a specialist unit that may use a reduced-dose induction cycle to limit haemorrhage and respiratory failure. Orchidectomy is performed later because the testis is a sanctuary site. Delaying chemotherapy for surgery or brain radiotherapy wastes critical time. Testicular biopsy is contraindicated. Poor-prognosis germ cell tumours, even with brain metastases, are still curable in a meaningful proportion.`,
    },
    {
      id: 'q22',
      question: `A 25-year-old man is referred with a 6-week history of a painful, swollen left testis treated as epididymo-orchitis with two courses of antibiotics. The swelling persists. What is the most appropriate next step?`,
      options: [
        `A third, longer course of antibiotics`,
        `Scrotal exploration through a midline raphe incision`,
        `Empirical antituberculous therapy`,
        `Scrotal ultrasound with AFP, hCG and LDH`,
        `Reassurance and review in 3 months`,
      ],
      correctAnswer: 3,
      explanation: `About one in ten testicular tumours present with pain, and an "orchitis" that fails to resolve after antibiotics must be assumed to be a tumour until ultrasound proves otherwise. Ultrasound and pre-operative markers are therefore the next step. More antibiotics or reassurance delays diagnosis. Scrotal exploration risks scrotal violation; if exploration is needed it should be inguinal. Empirical antituberculous therapy without evidence would delay cancer diagnosis, although tuberculosis remains in the differential.`,
    },
    {
      id: 'q23',
      question: `Which characteristic best distinguishes spermatocytic tumour from classical seminoma?`,
      options: [
        `It produces markedly raised AFP`,
        `It is associated with germ cell neoplasia in situ`,
        `It typically affects men aged 20–30 years`,
        `It frequently metastasises to the lungs`,
        `It occurs in older men and is usually cured by orchidectomy alone`,
      ],
      correctAnswer: 4,
      explanation: `Spermatocytic tumour, formerly spermatocytic seminoma, is a distinct GCT not derived from GCNIS. It occurs in older men, is often large, almost never metastasises and is usually cured by orchidectomy alone, except for the rare variant with sarcomatous transformation. It does not produce AFP. Classical seminoma, not spermatocytic tumour, is associated with GCNIS and affects younger men. Lung metastasis is not a feature of spermatocytic tumour.`,
    },
    {
      id: 'q24',
      question: `A 35-year-old man with good-prognosis metastatic NSGCT is in his second cycle of BEP. On day 15 his neutrophil count is mildly low but he is well and afebrile. His oncologist plans to give cycle three on schedule. What principle supports this decision?`,
      options: [
        `Germ cell tumours are radiosensitive, so delays are irrelevant`,
        `Bleomycin causes no myelosuppression, so counts can be ignored`,
        `Dose reductions and delays in BEP reduce cure rates`,
        `Etoposide doses should be doubled after a delay`,
        `Neutropenia during BEP always requires stopping cisplatin`,
      ],
      correctAnswer: 2,
      explanation: `Cure in germ cell tumours depends on giving full-dose chemotherapy on time; delays and dose reductions for minor toxicity reduce efficacy, and granulocyte colony-stimulating factor is used rather than delay where available. Radiosensitivity applies mainly to seminoma and is irrelevant to chemotherapy scheduling. Counts are monitored because etoposide and cisplatin are myelosuppressive. Doubling etoposide is dangerous and unsupported. Asymptomatic mild neutropenia does not require stopping cisplatin.`,
    },
    {
      id: 'q25',
      question: `A 22-year-old man has a 10 cm retroperitoneal mass, an AFP of 8,500 ng/mL and normal-feeling testes. A CT-guided biopsy is being planned by the general surgical team. What should be done first?`,
      options: [
        `Proceed with the biopsy to obtain histology`,
        `Scrotal ultrasound to look for a primary or burned-out testicular tumour`,
        `Laparotomy and resection of the mass`,
        `Radiotherapy to the mass to relieve symptoms`,
        `Repeat the AFP in 3 months`,
      ],
      correctAnswer: 1,
      explanation: `A young man with a midline retroperitoneal mass and raised AFP has a germ cell tumour until proved otherwise. Many apparently extragonadal retroperitoneal GCTs are metastases from a small or regressed testicular primary, which scrotal ultrasound can identify. The markers already establish the diagnosis well enough to start chemotherapy, so biopsy may be unnecessary. Upfront resection is wrong because chemotherapy comes first. Radiotherapy is inappropriate for NSGCT, and waiting 3 months loses curative time.`,
    },
  ],
};

export default article;
