import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Colorectal Cancer: Surgical Principles`,

  overview: `Colorectal cancer (CRC) is a malignant epithelial tumour arising from the mucosa of the colon or rectum; more than 95% are adenocarcinomas. It is one of the commonest cancers in the world and one of the best examples in surgery of a disease whose outcome is decided by the quality of the operation. A patient with a node-negative colon cancer who undergoes a complete en bloc resection with its lymphatic drainage, by a surgeon who respects embryological planes, is very likely to be cured. The same patient treated with a hurried segmental excision through a contaminated field, with a positive margin and four lymph nodes in the specimen, may be dead within three years. In rectal cancer the gap between good and poor surgery is even wider: total mesorectal excision (TME) transformed local recurrence from a common, miserable mode of death into an uncommon event.

Colorectal cancer was traditionally regarded as rare in sub-Saharan Africa. That view is no longer tenable. Hospital-based series from Nigerian teaching hospitals, including Enugu, Ibadan, Lagos, Ile-Ife and Zaria, describe a rising number of cases, a striking proportion of young patients, a high proportion of rectal tumours, frequent mucinous and signet-ring histology, and late presentation with obstruction, perforation, fistulae or metastases. Many patients have been treated for "piles" or "dysentery" for months before the first digital rectal examination. Colonoscopy, CT, MRI, histopathology turnaround, radiotherapy and chemotherapy are unevenly available and often paid for out of pocket. The surgeon in this setting must therefore know not only the ideal pathway, but how to deliver safe, oncologically sound care when parts of that pathway are missing.

This lecture covers the definition and epidemiology of colorectal cancer, the surgical anatomy that underpins every resection, the molecular pathways of carcinogenesis and the hereditary syndromes, pathology and staging (TNM and Dukes), clinical presentation, investigations and their interpretation, the multidisciplinary team, the principles and conduct of colonic and rectal resections, emergency presentations, adjuvant and neoadjuvant therapy, metastatic disease, complications, follow-up and prognosis, special groups, and practice in resource-limited settings. It is pitched at final MBBS level, with the depth required for the WACS and NPMCN Part II examinations flagged throughout.`,

  learningObjectives: [
    `Describe the epidemiology of colorectal cancer globally and in Nigeria, and list the environmental, inflammatory and hereditary risk factors.`,
    `Explain the adenoma–carcinoma sequence, the chromosomal instability, microsatellite instability and serrated pathways, and the clinical features and surveillance of Lynch syndrome and familial adenomatous polyposis.`,
    `Apply the surgical anatomy of the colon, rectum, mesentery, mesorectum and pelvic nerves to the planning of a cancer resection.`,
    `Stage colorectal cancer using the AJCC/UICC TNM (eighth edition) and Dukes classifications, and interpret a histopathology report including margins, nodal yield and high-risk features.`,
    `Plan the investigation and multidisciplinary management of colon and rectal cancer, including the indications for neoadjuvant and adjuvant therapy.`,
    `Describe the principles and steps of right hemicolectomy, left hemicolectomy, sigmoid colectomy, anterior resection with TME and abdominoperineal excision.`,
    `Manage the emergency presentations of colorectal cancer: obstruction, perforation and bleeding.`,
    `Recognise and manage the major complications of colorectal surgery, especially anastomotic leak, and organise follow-up.`,
    `Adapt the standard pathway safely to resource-limited settings without compromising oncological principles.`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `**Colorectal cancer** is an invasive malignant tumour of the colon or rectum. Invasion is defined by penetration of the muscularis mucosae into the submucosa: a lesion confined to the mucosa (high-grade dysplasia or intramucosal carcinoma, staged pTis) does not metastasise, because the mucosa of the large bowel has almost no lymphatics. This is why an adenoma with high-grade dysplasia that is completely removed at colonoscopy is cured.

The **rectum** is defined for surgical and oncological purposes as the bowel lying within 15 cm of the anal verge measured on rigid sigmoidoscopy (some guidelines use 12 cm, or the MRI-defined sigmoid take-off). The distinction matters because rectal cancer, particularly below the peritoneal reflection, has a higher risk of local recurrence and is treated with pelvic MRI staging, consideration of neoadjuvant therapy and TME, whereas colon cancer is not.`,
      subsections: [
        {
          title: `Global burden`,
          content: `According to GLOBOCAN 2020 estimates, colorectal cancer accounted for about 1.9 million new cases and about 935,000 deaths worldwide, making it the third most commonly diagnosed cancer and the second leading cause of cancer death. Incidence is highest in high-income countries, but it is rising fastest in countries undergoing economic transition, where diets are becoming more Westernised and populations are ageing.

- Incidence rises steeply with age; most patients in high-income countries are over 60 years.
- **Early-onset colorectal cancer** (diagnosed below 50 years) is increasing in many high-income countries, which is one reason the US Preventive Services Task Force lowered the screening start age to 45 years in 2021.
- About two thirds of tumours arise in the colon and one third in the rectum in most Western series.
- Men are affected slightly more often than women, particularly for rectal cancer.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based incidence data for Nigeria are limited; the Ibadan and Abuja cancer registries and many hospital series provide most of what is known. Rather than quoting precise local rates, the consistent themes across Nigerian and West African reports are these:

- The number of cases seen in teaching hospitals has risen over the past three decades.
- A substantially larger fraction of patients are young (under 40 years) than in Western series.
- The **rectum** is the commonest site in many series, so a large share of tumours is within reach of the examining finger.
- **Mucinous and signet-ring cell** histology is reported more often, and these subtypes carry a worse prognosis.
- Presentation is typically late (stage III or IV), with obstruction, perforation, fistula or a fixed pelvic mass, after months of symptoms attributed to haemorrhoids, dysentery or "ulcer".
- Access to colonoscopy, MRI, radiotherapy and modern chemotherapy is limited and costly.

The practical lesson is simple: **every adult with rectal bleeding or a change in bowel habit deserves a digital rectal examination and endoscopy**, whatever the age.`,
        },
        {
          title: `Risk factors`,
          content: `| Category | Factor | Comment |
|---|---|---|
| Age | Rising age | The strongest single risk factor |
| Diet and lifestyle | Red and processed meat, low fibre, obesity, physical inactivity, alcohol, smoking | Account for much of the international variation |
| Protective factors | Physical activity, dietary fibre, possibly aspirin | Aspirin reduces risk in Lynch syndrome (CAPP2) |
| Personal history | Previous adenoma or CRC | Basis of post-polypectomy surveillance |
| Inflammatory bowel disease | Long-standing extensive ulcerative colitis or Crohn's colitis, primary sclerosing cholangitis | Risk rises with duration, extent and inflammatory activity |
| Family history | One first-degree relative, especially if diagnosed young | Two to four-fold increased risk |
| Hereditary syndromes | Lynch syndrome, FAP, MUTYH-associated polyposis, Peutz–Jeghers, juvenile polyposis | About 5% of all CRC |
| Other | Ureterosigmoidostomy, pelvic irradiation, acromegaly | Rare but examinable |`,
        },
      ],
    },
    {
      title: `Surgical Anatomy for Cancer Resection`,
      content: `Every cancer operation on the colon and rectum is an anatomical dissection: the surgeon removes the bowel segment together with its **mesentery as an intact envelope**, containing the feeding vessels and the lymph nodes that drain the tumour. The extent of resection is therefore dictated by the blood supply, not by the size of the tumour.`,
      subsections: [
        {
          title: `Arterial supply and the named resections`,
          content: `The midgut (caecum to the distal third of the transverse colon) is supplied by the **superior mesenteric artery (SMA)** through the ileocolic, right colic (absent in a significant proportion of people) and middle colic arteries. The hindgut (distal transverse colon to upper anal canal) is supplied by the **inferior mesenteric artery (IMA)**, which gives the left colic artery, sigmoid branches, and continues as the superior rectal artery.

| Tumour site | Standard resection | Vessels divided at origin |
|---|---|---|
| Caecum, ascending colon | Right hemicolectomy | Ileocolic, right colic, right branch of middle colic |
| Hepatic flexure, proximal transverse | Extended right hemicolectomy | As above plus middle colic trunk |
| Mid transverse colon | Extended right hemicolectomy (commonest choice) or transverse colectomy | Middle colic |
| Splenic flexure | Extended right hemicolectomy, left hemicolectomy, or segmental resection; practice varies | Left branch of middle colic and/or left colic |
| Descending colon | Left hemicolectomy | Left colic, or IMA |
| Sigmoid colon | Sigmoid colectomy or high anterior resection | IMA or sigmoid branches with superior rectal |
| Rectum | Anterior resection or abdominoperineal excision, with TME | IMA (high tie) or below the left colic (low tie) |

The **marginal artery of Drummond** runs along the mesenteric border and links the SMA and IMA territories. Its weak points, **Griffiths' point** at the splenic flexure and **Sudeck's point** at the rectosigmoid, are vulnerable to ischaemia after high ligation, which is why the colon used for an anastomosis must bleed briskly from its cut edge.`,
        },
        {
          title: `Lymphatic drainage`,
          content: `Lymph nodes follow the arteries in four tiers: **epicolic** (on the bowel wall), **paracolic** (along the marginal artery), **intermediate** (along the named vessels) and **central or apical** (at the origin of the named vessels). Dukes C2 disease and the logic of high ligation both derive from this: an operation that ties the vessel close to the bowel leaves the intermediate and apical nodes behind.

The rectum drains mainly upwards along the superior rectal vessels to the inferior mesenteric nodes. Low rectal tumours, particularly below the peritoneal reflection, can also drain laterally along the middle rectal and internal iliac vessels (**lateral pelvic sidewall nodes**). Tumours invading the anal canal below the dentate line can spread to the **inguinal nodes**.`,
        },
        {
          title: `Mesorectum, fascia and pelvic nerves`,
          content: `The **mesorectum** is the fatty, lymphovascular envelope surrounding the rectum, bounded by the **mesorectal (visceral) fascia**. It is bulkiest posteriorly and laterally and thins out towards the pelvic floor. Outside it lie the parietal pelvic fascia (presacral fascia with the presacral veins), **Waldeyer's fascia** (rectosacral fascia) posteriorly, and **Denonvilliers' fascia** anteriorly separating the rectum from the seminal vesicles and prostate in men and the vagina in women. Between visceral and parietal layers is an avascular areolar plane, the "**holy plane**" described by Heald.

The autonomic nerves lie just outside this plane and must be preserved:

- **Superior hypogastric plexus** in front of the aortic bifurcation, at risk during high ligation of the IMA (ejaculatory dysfunction).
- **Hypogastric nerves** (sympathetic) running down the posterolateral pelvic wall.
- **Pelvic splanchnic nerves** (nervi erigentes, parasympathetic, from the second to fourth sacral roots) joining them to form the **inferior hypogastric (pelvic) plexus** on the pelvic sidewall; injury causes bladder atony and erectile dysfunction.
- The **neurovascular bundles** anterolateral to the lower rectum, at risk during the anterior dissection.

The left ureter crosses the pelvic brim near the bifurcation of the common iliac artery and is the structure most at risk during sigmoid and rectal mobilisation; the gonadal vessels lie lateral to it.`,
        },
        {
          title: `Embryological planes of the colon`,
          content: `The ascending and descending colon become secondarily retroperitoneal when their mesenteries fuse with the posterior parietal peritoneum, creating the **fusion fascia of Toldt**. Mobilisation in this avascular plane lifts the mesocolon off the retroperitoneum (Gerota's fascia, duodenum, ureter, gonadal vessels) with its posterior fascial covering intact. This is the basis of **complete mesocolic excision (CME)**, described by Hohenberger, which applies the TME principle to the colon: dissection in the embryological plane plus **central vascular ligation**. The duodenum and pancreatic head behind the right mesocolon, and the spleen at the splenic flexure, are the commonest sites of inadvertent injury.`,
        },
      ],
    },
    {
      title: `Carcinogenesis and Hereditary Syndromes`,
      content: `Most colorectal cancers arise from a precursor polyp, through a series of acquired genetic and epigenetic changes accumulated over many years. Understanding the pathways explains why polypectomy prevents cancer, why some cancers respond to immunotherapy, and why some families need lifelong surveillance or prophylactic surgery.`,
      subsections: [
        {
          title: `The adenoma–carcinoma sequence`,
          content: `Fearon and Vogelstein proposed a stepwise model in 1990. Loss of the **APC** tumour suppressor gene (chromosome 5q) initiates a small adenoma; activating mutations of **KRAS** promote growth to an intermediate adenoma; loss of chromosome 18q (SMAD4) and mutation of **TP53** (17p) accompany the transition to carcinoma. The whole process is thought to take about 10–15 years, which is the window that screening exploits.

Adenomas are tubular, tubulovillous or villous. The risk that an adenoma contains or will become a cancer rises with **size (especially over 1 cm), villous architecture, high-grade dysplasia and number**. Large flat villous adenomas of the rectum may also cause mucus diarrhoea and hypokalaemia.`,
        },
        {
          title: `Three molecular pathways`,
          content: `| Pathway | Proportion of sporadic CRC | Key features | Clinical relevance |
|---|---|---|---|
| Chromosomal instability (CIN) | Majority, roughly 70–85% | Aneuploidy, APC, KRAS, TP53 mutations | Classic adenoma–carcinoma sequence |
| Microsatellite instability (MSI) | About 15% | Defective DNA mismatch repair (MMR); sporadic cases usually from MLH1 promoter hypermethylation | Right-sided, mucinous, lymphocyte-rich; better stage-for-stage prognosis; little benefit from 5-FU alone in stage II; responds to immune checkpoint inhibitors |
| Serrated pathway (CpG island methylator phenotype) | About 15–30%, overlaps with sporadic MSI | BRAF V600E mutation, sessile serrated lesions | Right-sided flat lesions easily missed at colonoscopy; BRAF-mutant metastatic disease has a poor prognosis |

**MMR status** (by immunohistochemistry for MLH1, MSH2, MSH6 and PMS2, or by MSI testing) should now be determined for every newly diagnosed colorectal cancer; NICE recommends this universally, both to screen for Lynch syndrome and to guide treatment.`,
        },
        {
          title: `Lynch syndrome`,
          content: `Lynch syndrome (formerly hereditary non-polyposis colorectal cancer, HNPCC) is the commonest inherited cause of CRC, accounting for about 3% of cases. It is **autosomal dominant**, caused by a germline mutation in a mismatch repair gene (**MLH1, MSH2, MSH6, PMS2**) or deletion of **EPCAM** that silences MSH2.

- Cancers arise at a younger age (often in the forties), are predominantly right-sided, and **synchronous and metachronous tumours** are common.
- Extracolonic cancers: endometrium (the commonest in women), ovary, stomach, small bowel, urothelium (ureter and renal pelvis), hepatobiliary tract, brain (Turcot variant) and sebaceous skin tumours (Muir–Torre variant).
- Adenomas progress to cancer faster than in sporadic disease, so surveillance colonoscopy is performed every 1–2 years, typically from 25 years (MLH1, MSH2) and later for MSH6 and PMS2 carriers; guidelines differ on exact ages.
- The **Amsterdam II criteria** (the "3-2-1 rule"): three relatives with a Lynch-associated cancer, one a first-degree relative of the other two, across two successive generations, one diagnosed before 50 years, with FAP excluded. The **revised Bethesda guidelines** identify tumours that should be tested; universal tumour testing has now largely replaced both as a screening tool.
- When a patient with Lynch syndrome develops colon cancer, **extended (subtotal) colectomy with ileorectal anastomosis** is often offered because of the high metachronous risk; segmental resection with intensive surveillance is an alternative, particularly in older patients. Hysterectomy and bilateral salpingo-oophorectomy may be discussed with women who have completed childbearing.
- Aspirin reduces cancer incidence in Lynch carriers (CAPP2 trial).`,
        },
        {
          title: `Familial adenomatous polyposis`,
          content: `FAP is an **autosomal dominant** syndrome caused by a germline **APC** mutation (chromosome 5q21); about a quarter of cases are new mutations with no family history. Patients develop **hundreds to thousands of colorectal adenomas** from adolescence, and colorectal cancer is virtually certain, typically by the fourth decade, unless the colon is removed.

- **Extracolonic features**: duodenal and periampullary adenomas (the commonest cause of cancer death after colectomy; staged by the Spigelman classification), fundic gland polyps, **desmoid tumours** (a major cause of morbidity, often in the mesentery after surgery), congenital hypertrophy of the retinal pigment epithelium, osteomas and epidermoid cysts (**Gardner syndrome**), thyroid cancer, and brain tumours (medulloblastoma, Turcot variant).
- **Attenuated FAP** (fewer than 100 adenomas, later onset) and **MUTYH-associated polyposis** (autosomal recessive) are important differentials.
- Surveillance of at-risk relatives starts with flexible sigmoidoscopy or colonoscopy in early adolescence, after genetic testing where available.
- **Prophylactic surgery** is usually performed in the late teens or early twenties. Options are **total colectomy with ileorectal anastomosis** (IRA; simpler, good function, no pelvic dissection, but the retained rectum needs lifelong surveillance and may later require proctectomy) and **restorative proctocolectomy with ileal pouch–anal anastomosis** (IPAA; removes almost all at-risk mucosa, chosen when the rectal polyp burden is heavy, with a small risk to fertility and sexual function). Panproctocolectomy with end ileostomy is reserved for low rectal cancer or when a pouch is not possible.`,
        },
      ],
    },
    {
      title: `Pathology and Staging`,
      content: `The pathology report is the single most important document after a cancer resection. It confirms the diagnosis, defines the stage, tells the multidisciplinary team (MDT) whether adjuvant therapy is needed, and audits the quality of the surgery.`,
      subsections: [
        {
          title: `Macroscopic and microscopic types`,
          content: `Macroscopically, tumours are **polypoid (exophytic)**, more common in the capacious caecum where they present with bleeding and anaemia; **ulcerative**, the commonest type, with raised everted edges; **annular (stenosing)**, producing the "apple-core" appearance and obstruction, typical of the narrow left colon; and **diffusely infiltrating (linitis plastica-like)**, rare and aggressive.

Microscopically, most are adenocarcinoma not otherwise specified, graded as low grade (well or moderately differentiated) or high grade (poorly differentiated). **Mucinous adenocarcinoma** (more than 50% extracellular mucin) and **signet-ring cell carcinoma** (more than 50% signet-ring cells) are important subtypes; signet-ring tumours have a strong tendency to peritoneal spread and a poor prognosis. Other tumours of the large bowel (neuroendocrine tumours, lymphoma, gastrointestinal stromal tumour, Kaposi sarcoma in HIV infection, squamous carcinoma of the anal canal) are managed differently and must not be confused with adenocarcinoma.`,
        },
        {
          title: `Routes of spread`,
          content: `- **Direct (local) spread** circumferentially and through the bowel wall into adjacent organs (bladder, uterus, vagina, small bowel, abdominal wall, duodenum); longitudinal intramural spread is limited, usually under 2 cm in the rectum, which underpins the shorter distal margins accepted in rectal surgery.
- **Lymphatic spread** in the tiered pattern described above.
- **Haematogenous spread** via the portal vein to the **liver** (the commonest site of distant metastasis), and to the **lungs**; low rectal tumours drain partly into the systemic circulation and may metastasise to the lungs first.
- **Transcoelomic spread** to the peritoneum, ovaries (Krukenberg tumours) and pouch of Douglas (Blumer's shelf on rectal examination).
- **Implantation** at anastomoses, port sites and wounds, the rationale for wound protection and for not breaching the tumour.`,
        },
        {
          title: `TNM classification (AJCC/UICC 8th edition)`,
          content: `| Category | Definition |
|---|---|
| Tis | Carcinoma in situ or intramucosal carcinoma (lamina propria, not beyond the muscularis mucosae) |
| T1 | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades through the muscularis propria into pericolorectal tissues |
| T4a | Penetrates the visceral peritoneum |
| T4b | Directly invades or is adherent to other organs or structures |
| N1a | Metastasis in one regional node |
| N1b | Metastasis in two or three regional nodes |
| N1c | Tumour deposits in the subserosa, mesentery or pericolorectal tissue without nodal metastasis |
| N2a | Metastasis in four to six regional nodes |
| N2b | Metastasis in seven or more regional nodes |
| M1a | Metastasis confined to one organ (for example liver or lung) without peritoneal disease |
| M1b | Metastasis to two or more organs, without peritoneal disease |
| M1c | Peritoneal metastasis, with or without other organ involvement |

Prefixes matter: **c** (clinical), **p** (pathological), **y** (after neoadjuvant therapy, for example ypT2N0), **r** (recurrence). R status describes the resection margin: **R0** no residual tumour, **R1** microscopic residual tumour (in rectal cancer, tumour within 1 mm of the circumferential margin is regarded as R1), **R2** macroscopic residual tumour.`,
        },
        {
          title: `Stage groups and Dukes classification`,
          content: `| Stage | TNM | Modified Dukes |
|---|---|---|
| 0 | Tis N0 M0 | – |
| I | T1–T2 N0 M0 | A |
| IIA | T3 N0 M0 | B |
| IIB | T4a N0 M0 | B |
| IIC | T4b N0 M0 | B |
| IIIA | T1–T2 N1/N1c M0, or T1 N2a M0 | C |
| IIIB | T3–T4a N1/N1c, T2–T3 N2a, or T1–T2 N2b, all M0 | C |
| IIIC | T4a N2a, T3–T4a N2b, or T4b N1–N2, all M0 | C |
| IVA | Any T, any N, M1a | D |
| IVB | Any T, any N, M1b | D |
| IVC | Any T, any N, M1c | D |

**Dukes' original classification** (1932, for rectal cancer): A, confined to the bowel wall; B, through the bowel wall without nodal involvement; C, lymph node metastases, later subdivided by Dukes and his colleagues at St Mark's into C1 (apical node free) and C2 (apical node involved). Do not confuse this with the **Astler–Coller modification** (1954), which uses the same labels differently (B1/B2 and C1/C2 according to whether the tumour has penetrated the muscularis propria). Stage D (distant metastases) was added later by Turnbull. Dukes remains popular in examinations and in conversation but TNM is the international standard and must be used for treatment decisions.

Note the counter-intuitive point: **stage IIIA (T1–T2 N1) has a better prognosis than stage IIB or IIC (T4 N0)**, which is why T4 disease is regarded as a high-risk feature in stage II.`,
        },
        {
          title: `The quality-assured pathology report`,
          content: `A complete report should include: tumour type and grade; depth of invasion (pT); number of nodes examined and number involved (**at least 12 nodes should be examined** for adequate staging of colon cancer; a low yield suggests inadequate surgery or pathology and may understage the patient); tumour deposits; extramural venous invasion (EMVI), lymphatic and perineural invasion; tumour budding; proximal, distal and circumferential (CRM) margin status with distances; peritoneal involvement; **plane of mesorectal or mesocolic excision** (mesorectal, intramesorectal or muscularis propria plane); tumour regression grade after neoadjuvant therapy; and MMR status.

Fewer than 12 nodes is common after neoadjuvant chemoradiotherapy for rectal cancer and does not by itself mean poor surgery in that setting.`,
        },
        {
          title: `Malignant polyps (pT1 cancers)`,
          content: `A **malignant polyp** is an adenoma in which carcinoma has invaded through the muscularis mucosae into the submucosa (pT1), found after endoscopic removal. The surgeon must then decide whether polypectomy alone is enough or whether a formal resection is needed, by weighing the risk of lymph node metastasis against the risk of surgery.

| System | Applies to | Levels |
|---|---|---|
| Haggitt | Pedunculated polyps | Level 0, intramucosal; 1, invasion into the submucosa of the head; 2, into the neck; 3, into the stalk; 4, into the submucosa of the bowel wall below the stalk |
| Kikuchi | Sessile and flat lesions | sm1, upper third of the submucosa; sm2, middle third; sm3, lower third |

By definition, every sessile lesion with submucosal invasion counts as Haggitt level 4, which is why the Kikuchi system is used for them. Haggitt levels 1–3 and Kikuchi sm1 carry a low risk of nodal metastasis; Haggitt level 4 and sm3 carry a substantially higher risk.

**Unfavourable features** that favour formal resection with lymphadenectomy:

- Poor differentiation (high grade).
- Lymphovascular invasion.
- High-grade tumour budding.
- Resection margin involved or less than 1 mm, or piecemeal removal so that the margin cannot be assessed.
- Deep submucosal invasion (Haggitt level 4, Kikuchi sm2–sm3, or more than about 1 mm depth in Japanese criteria).

A completely excised pedunculated polyp with none of these features can usually be managed by surveillance alone. Each case should be discussed at the MDT, balancing the nodal risk against the patient's operative risk; this is a particular issue for low rectal lesions, where the alternative is a major pelvic operation and possibly a stoma. The polypectomy site should be tattooed at the time of removal so that it can be found later.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `Symptoms depend on the site of the tumour, the calibre of the bowel and the consistency of its contents. Many patients, particularly in our setting, present with complications rather than early symptoms.`,
      subsections: [
        {
          title: `Right versus left versus rectum`,
          content: `| Feature | Right colon | Left colon and sigmoid | Rectum |
|---|---|---|---|
| Typical tumour | Polypoid, ulcerating | Annular, stenosing | Ulcerating or polypoid |
| Main symptom | Fatigue, breathlessness from iron-deficiency anaemia | Change in bowel habit, colicky pain, obstruction | Bright or dark red bleeding mixed with stool, mucus |
| Bleeding | Occult | Visible, dark, mixed with stool | Fresh, often mistaken for haemorrhoids |
| Obstruction | Late, because contents are liquid and lumen wide | Common, often the first presentation | Less common unless very low or bulky |
| Other | Right iliac fossa mass, weight loss | Alternating constipation and diarrhoea | Tenesmus, incomplete evacuation, pelvic pain, sacral pain (advanced) |
| Examination | Mass in right iliac fossa or flank | Mass may be palpable | Tumour often palpable on rectal examination |

**Unexplained iron-deficiency anaemia in a man of any age or a postmenopausal woman is colorectal (or gastric) cancer until proved otherwise.**`,
        },
        {
          title: `Complicated and advanced presentations`,
          content: `- **Large bowel obstruction**: colicky pain, absolute constipation, distension, late vomiting; with a competent ileocaecal valve, a **closed-loop obstruction** can cause caecal distension and perforation.
- **Perforation**: either at the tumour (local abscess or faecal peritonitis) or in the dilated caecum proximal to an obstruction (diastatic perforation, which carries a higher mortality).
- **Fistula**: colovesical (pneumaturia, faecaluria, recurrent urinary infection), colovaginal, or enterocutaneous.
- **Massive bleeding** is uncommon; most bleeding is chronic.
- **Metastatic disease**: hepatomegaly, jaundice, ascites, a Sister Mary Joseph nodule, Blumer's shelf, Virchow's node, bone pain, cough.
- **Intussusception** in an adult, from a polypoid caecal tumour.
- **Streptococcus gallolyticus (bovis) bacteraemia or endocarditis**, and **Clostridium septicum** infection, should prompt colonoscopy.`,
        },
        {
          title: `History and examination`,
          content: `Ask specifically about the nature and duration of bleeding, change in bowel habit, weight loss, family history of bowel, endometrial and other Lynch-associated cancers, previous polyps or colitis, and urinary or gynaecological symptoms that suggest local invasion. Assess comorbidity, performance status (ECOG), nutrition and frailty, which will shape every subsequent decision.

Examination includes general signs (pallor, cachexia, jaundice, lymphadenopathy), abdominal examination for mass, hepatomegaly and ascites, and a **digital rectal examination in every patient**. For a rectal tumour, record the distance of its lower edge from the anal verge, its position (anterior, posterior, lateral), circumferential extent, mobility (mobile, tethered, fixed), relation to the anorectal ring and sphincter tone. **Rigid sigmoidoscopy** gives the most accurate height measurement. In women, a vaginal examination detects posterior vaginal wall invasion.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations have three aims: to make the diagnosis with tissue, to stage the disease locally and distantly, and to assess the patient's fitness for treatment.`,
      subsections: [
        {
          title: `Diagnosis`,
          content: `- **Colonoscopy with biopsy** is the gold standard. It allows histological confirmation, detection of **synchronous cancers (about 3–5% of patients) and synchronous adenomas**, and tattooing of small lesions (India ink placed distal to, or around, the tumour) so that they can be found at laparoscopy.
- If the colonoscope cannot pass an obstructing tumour, the proximal colon must be imaged by **CT colonography** before surgery or examined by colonoscopy within about 3–6 months after resection.
- **CT colonography** is a sensitive alternative for frail patients or after incomplete colonoscopy; **double-contrast barium enema** is less sensitive but remains in use where nothing else is available (the classic "apple-core" stricture).
- **Flexible sigmoidoscopy** is adequate for initial diagnosis of a palpable or visible rectal tumour, but the rest of the colon must still be evaluated.
- Laboratory tests: full blood count (iron deficiency), urea and electrolytes, liver function tests, clotting, blood group and crossmatch, albumin.`,
        },
        {
          title: `Staging`,
          content: `| Investigation | Purpose | Interpretation points |
|---|---|---|
| CT chest, abdomen and pelvis with contrast | Distant staging (liver, lungs, peritoneum), local extent of colon cancer | Most liver metastases are hypodense in the portal venous phase; small indeterminate lung nodules are common and may need follow-up rather than treatment |
| High-resolution pelvic MRI | Local staging of rectal cancer | Defines T stage, depth of extramural spread, EMVI, nodal and lateral node status, and the relationship to the mesorectal fascia (predicted CRM) and to the sphincters |
| Endorectal ultrasound | Early rectal cancer (T1 versus T2) when local excision is considered | Operator dependent; poor for nodes and for bulky or stenosing tumours |
| Liver MRI with hepatocyte-specific contrast | Characterise indeterminate liver lesions, plan hepatectomy | More sensitive than CT for small lesions |
| PET-CT | Not routine; used for suspected recurrence, rising CEA without a source, or before major metastasectomy | False positives from inflammation |
| Carcinoembryonic antigen (CEA) | Baseline before surgery; prognostic; for surveillance | Not a diagnostic or screening test: raised in smokers, liver disease, inflammation and other cancers, and normal in many CRCs |

The **MERCURY study** (2006) showed that high-resolution MRI accurately predicts a clear circumferential resection margin. An MRI-predicted margin of **1 mm or less from the mesorectal fascia** ("threatened CRM") is a key indication for neoadjuvant therapy, because surgery alone will probably leave tumour behind.`,
        },
        {
          title: `Molecular tests`,
          content: `- **MMR immunohistochemistry or MSI testing** on every tumour: identifies possible Lynch syndrome (loss of MSH2 or MSH6, or loss of MLH1 without BRAF mutation or MLH1 promoter methylation, needs germline testing), informs the use of 5-FU monotherapy in stage II, and selects patients for immunotherapy.
- **RAS (KRAS and NRAS) and BRAF** testing in metastatic disease: anti-EGFR antibodies (cetuximab, panitumumab) work only in RAS wild-type tumours, and best in left-sided primaries.
- HER2 amplification is tested in some centres for metastatic disease.`,
        },
        {
          title: `Fitness for surgery`,
          content: `Assess cardiorespiratory reserve (history, ECG, echocardiography where indicated; cardiopulmonary exercise testing where available), renal function, diabetes control, nutrition (weight loss over 10%, albumin), anaemia and frailty. Correct iron-deficiency anaemia preoperatively where time allows; intravenous iron is more effective than oral iron in the short window before surgery. Plan stoma sites with the patient, and mark them before any operation in which a stoma is possible.`,
        },
      ],
    },
    {
      title: `Screening and the Multidisciplinary Team`,
      content: `Screening detects cancers earlier and, by removing adenomas, prevents them. The multidisciplinary team ensures that each patient's treatment is decided by surgeons, radiologists, pathologists, oncologists and specialist nurses together, before treatment begins.`,
      subsections: [
        {
          title: `Population screening`,
          content: `| Test | Interval (typical) | Notes |
|---|---|---|
| Faecal immunochemical test (FIT) | Every 1–2 years | Detects human globin; more sensitive and specific than guaiac tests; positive result needs colonoscopy |
| Guaiac faecal occult blood test | Every 1–2 years | Older test; randomised trials showed reduced CRC mortality; affected by diet |
| Colonoscopy | Every 10 years if normal | Diagnostic and therapeutic; risk of perforation and bleeding |
| Flexible sigmoidoscopy | Every 5–10 years | Reduced incidence and mortality in trials, mainly for distal cancers |
| CT colonography | Every 5 years | Radiation; findings need colonoscopy |

The USPSTF (2021) recommends screening for average-risk adults aged 45–75 years; programmes in other countries start at 50 or 60 years and differ in method. Nigeria has no national population screening programme, so opportunistic case-finding, a low threshold for colonoscopy in symptomatic patients, and surveillance of high-risk families are the realistic priorities.`,
        },
        {
          title: `High-risk surveillance`,
          content: `- **Lynch syndrome**: colonoscopy every 1–2 years from the age recommended for the specific gene.
- **FAP**: annual or biennial endoscopy from early adolescence until colectomy, then lifelong surveillance of the rectum or pouch and of the duodenum.
- **Long-standing colitis**: colonoscopic surveillance with chromoendoscopy from about 8–10 years after onset of symptoms, at intervals determined by risk (more frequent with primary sclerosing cholangitis, which warrants annual surveillance from diagnosis).
- **Family history without a syndrome**: earlier and more frequent colonoscopy depending on the number and age of affected relatives.
- **Post-polypectomy and post-cancer resection** surveillance according to national guidelines.`,
        },
        {
          title: `The colorectal MDT`,
          content: `Every new case should be discussed before treatment, and again after the pathology report. The core members are the colorectal surgeon, radiologist, histopathologist, clinical and medical oncologists, specialist nurse (and stoma nurse), and, for metastatic disease, a liver surgeon. The MDT decides:

1. Whether the tumour is colon or rectum, and its stage.
2. Whether neoadjuvant treatment is indicated (rectal cancer, locally advanced colon cancer, potentially resectable metastases).
3. The operation, its timing, and the need for a stoma.
4. After surgery, whether adjuvant chemotherapy is indicated.
5. The follow-up schedule, genetic referral and palliative care needs.

Where a formal MDT does not exist, the same decisions should be made by at least the surgeon, the pathologist and the oncologist together, and documented.`,
        },
      ],
    },
    {
      title: `Principles of Colon Cancer Surgery`,
      content: `The aim of curative surgery is an **R0 en bloc resection** of the tumour with its lymphovascular pedicle, adequate bowel margins and any adherent structure, followed by a safe restoration of continuity. The oncological principles are the same whether the operation is open, laparoscopic or robotic.`,
      subsections: [
        {
          title: `Core oncological principles`,
          content: `- **Adequate longitudinal margins**: 5 cm of normal bowel on either side of the tumour is the traditional standard for colon cancer; in practice the margin is determined by the vessels divided, and the resected segment is usually much longer.
- **High ligation** of the feeding vessels at their origin, to harvest the apical nodes, with **at least 12 nodes** in the specimen.
- **Dissection in the embryological plane** (complete mesocolic excision) with an intact mesocolic envelope.
- **En bloc resection of adherent organs**: any adhesion between tumour and another organ must be presumed malignant (it is in a substantial proportion of cases) and resected en bloc, never separated by blunt dissection; a T4b tumour can still be cured by an R0 multivisceral resection.
- **Minimal handling** of the tumour; the "**no-touch isolation**" technique (early vascular ligation before mobilisation) is logical though not proven to improve survival.
- **Protection of the wound** and avoidance of tumour perforation, which greatly increases local recurrence.
- **Thorough laparotomy or laparoscopy**: inspect the liver, peritoneum, ovaries and pelvis, and look for synchronous tumours.`,
        },
        {
          title: `Preparation and enhanced recovery`,
          content: `Enhanced recovery after surgery (ERAS) programmes reduce complications and length of stay. Key elements are preoperative counselling, correction of anaemia and malnutrition, stoma marking and teaching, avoidance of prolonged fasting (clear fluids up to 2 hours and carbohydrate loading where available), thromboprophylaxis, antibiotic prophylaxis within 60 minutes before incision (for example a cephalosporin with metronidazole), goal-directed fluids, minimally invasive surgery where feasible, avoidance of routine nasogastric tubes and drains, early feeding and early mobilisation.

**Bowel preparation** remains debated. Mechanical bowel preparation alone does not reduce infective complications in colonic surgery. Many guidelines now favour **oral antibiotics combined with mechanical preparation** before elective colorectal resection, and preparation is generally used before anterior resection with a defunctioning stoma; other guidelines do not mandate it for right-sided resections. Follow your unit's protocol.`,
        },
        {
          title: `Right hemicolectomy`,
          content: `Indicated for tumours of the caecum, ascending colon and hepatic flexure (extended for transverse tumours).

1. Midline or transverse incision (or laparoscopic approach), with a full assessment of the abdomen.
2. Identify the ileocolic pedicle, ligate the ileocolic vessels at their origin from the superior mesenteric vessels, then the right colic (if present) and the right branch of the middle colic.
3. Mobilise the right colon medially to laterally (or laterally to medially in open surgery) in Toldt's plane, lifting the mesocolon off the duodenum, pancreatic head, right ureter, gonadal vessels and Gerota's fascia.
4. Divide the hepatocolic ligament and the right side of the gastrocolic omentum, including the omentum attached to the tumour.
5. Divide the terminal ileum about 10–15 cm from the ileocaecal valve and the transverse colon at the chosen point.
6. Restore continuity by an **ileocolic anastomosis** (hand-sewn or stapled, end-to-side or side-to-side), checking that both ends are well perfused and tension free.
7. Close the mesenteric defect (optional, practice varies) and the abdomen.

Right-sided anastomoses between well-vascularised small bowel and colon have a low leak rate, so a **primary anastomosis is usually safe even in the emergency setting** if the patient is physiologically stable.`,
        },
        {
          title: `Left hemicolectomy and sigmoid colectomy`,
          content: `For descending colon and sigmoid tumours the colon is mobilised from the lateral peritoneal attachments (white line of Toldt) and from the retroperitoneum, with identification and protection of the **left ureter and gonadal vessels**. The IMA is ligated at its origin (high tie) or below the left colic (low tie), the inferior mesenteric vein at the lower border of the pancreas, and the **splenic flexure is mobilised** when needed to achieve a tension-free anastomosis. Avoid splenic injury by gentle traction and division of the splenocolic ligament under vision. Continuity is restored by colocolic or colorectal anastomosis; a circular stapler passed per anum is commonly used for sigmoid and rectal anastomoses.

**High versus low tie**: high ligation of the IMA gives the most complete nodal harvest and the reach needed for a low anastomosis, but no randomised evidence shows a survival advantage, and it endangers the superior hypogastric plexus and the blood supply via the marginal artery. Many surgeons perform a low tie with apical node dissection. This is a favourite viva discussion; present both sides.`,
        },
        {
          title: `Laparoscopic and robotic surgery`,
          content: `Randomised trials (COST, COLOR, CLASICC) established that laparoscopic colectomy for cancer gives **equivalent oncological outcomes** to open surgery, with less pain, faster recovery and shorter stay, provided the surgeon is appropriately trained. Port-site recurrence, an early concern, is not more frequent than wound recurrence after open surgery. Robotic surgery offers better ergonomics in the narrow pelvis but higher cost and no proven oncological advantage. In units without laparoscopic equipment, a well-performed open operation following the same anatomical principles is entirely acceptable.`,
        },
        {
          title: `Locally advanced colon cancer`,
          content: `For T4b tumours invading bladder, small bowel, abdominal wall, uterus or duodenum, plan an **en bloc multivisceral resection** if R0 is achievable. CT may suggest invasion that turns out to be inflammatory, but intraoperative separation risks tumour spillage. The FOxTROT trial showed that **neoadjuvant chemotherapy** for radiologically locally advanced colon cancer is safe and causes tumour downstaging; it is increasingly offered, though practice varies.`,
        },
      ],
    },
    {
      title: `Rectal Cancer Surgery`,
      content: `Rectal cancer surgery is technically harder than colonic surgery because of the confined bony pelvis, the proximity of the sphincters, autonomic nerves, bladder, prostate and vagina, and the higher risk of local recurrence. Local recurrence in the pelvis causes intractable pain, discharge, bleeding and fistulae, and is often incurable. Three principles dominate: **MRI-directed staging and neoadjuvant therapy, TME, and sphincter preservation where oncologically safe.**`,
      subsections: [
        {
          title: `Total mesorectal excision`,
          content: `In 1982 Heald proposed that the mesorectum is the site of tumour deposits responsible for pelvic recurrence, and that sharp dissection in the avascular "holy plane" between the mesorectal fascia and the parietal fascia removes the rectum and its mesorectum as an intact package. TME reduced local recurrence from the levels reported in older series (often 20–30% or more) to under 10% in specialist hands, and later trials confirmed this.

Principles of TME:

- Sharp dissection under direct vision (diathermy or scissors), not blunt hand dissection, which tears the mesorectum and the presacral veins.
- Preservation of the hypogastric nerves and pelvic plexus.
- Posterior dissection anterior to the presacral fascia, dividing Waldeyer's fascia; anterior dissection in front of or behind Denonvilliers' fascia depending on the tumour position.
- For tumours of the **upper rectum**, a **partial (tumour-specific) mesorectal excision** with transection of the mesorectum at least 5 cm below the tumour, perpendicular to the bowel without coning, is acceptable.
- For **mid and low rectal** tumours, complete TME down to the pelvic floor.
- A **distal bowel margin of 1 cm** (and in some low tumours less, after neoadjuvant therapy, provided a frozen section is clear) is now accepted, because distal intramural spread is limited; the older 5 cm rule and later 2 cm rule have been relaxed.
- The quality of the specimen (mesorectal, intramesorectal or muscularis propria plane) is graded by the pathologist and correlates with local recurrence.`,
        },
        {
          title: `Choice of rectal operation`,
          content: `| Operation | Indication | Key points |
|---|---|---|
| Local excision (transanal excision, TEM, TAMIS) | Selected T1 N0 tumours with favourable histology, or frail patients | Full-thickness excision; if histology shows deep submucosal invasion, lymphovascular invasion or poor differentiation, completion TME is advised |
| Anterior resection (high or low) with TME | Upper and mid rectal tumours, and low tumours where a clear distal and circumferential margin can be achieved above the sphincters | Colorectal or coloanal anastomosis; temporary defunctioning loop ileostomy for low anastomoses |
| Intersphincteric resection | Very low tumours not invading the external sphincter, in selected patients | Coloanal anastomosis; function often poor |
| Abdominoperineal excision (APE) | Tumours invading the sphincters or pelvic floor, or when a clear margin cannot be achieved without removing the sphincters; poor preoperative sphincter function | Permanent end colostomy; **extralevator APE** avoids the "waist" in the specimen and reduces CRM involvement |
| Hartmann's procedure | Frail patients, poor sphincter function, or high risk of anastomotic leak | End colostomy, rectal stump closed |
| Pelvic exenteration | Locally advanced or recurrent tumours involving bladder, prostate, uterus or sacrum | Specialist centres only; R0 is the goal |

The decision between anterior resection and APE depends on the height of the tumour, its relation to the levators and sphincters on MRI, the response to neoadjuvant therapy, the patient's continence, and the surgeon's expertise. A low anastomosis in a patient who is already incontinent produces a miserable life; an APE in a patient who could have kept the sphincters is a different failure.`,
        },
        {
          title: `Steps of anterior resection with TME`,
          content: `1. Patient in modified Lloyd-Davies position, catheterised, with the stoma site marked.
2. Laparotomy or laparoscopy; assess liver, peritoneum and pelvis.
3. Medial-to-lateral mobilisation of the sigmoid mesocolon, identifying and protecting the left ureter, gonadal vessels and hypogastric nerves.
4. Ligate the IMA (high or low tie) and the inferior mesenteric vein; mobilise the splenic flexure to give a tension-free reach to the pelvis.
5. Enter the presacral (holy) plane posteriorly at the sacral promontory and continue sharp dissection down, then laterally, then anteriorly, keeping the mesorectal fascia intact.
6. Divide the rectum with a linear stapler below the tumour after rectal washout (cytocidal washout is used by many surgeons to reduce implantation, although evidence is limited).
7. Divide the proximal colon at a point with good bleeding, insert the anvil, and fashion a stapled end-to-end (or side-to-end, or colonic J-pouch) colorectal anastomosis.
8. Check the doughnuts for completeness and perform an air-leak test.
9. Fashion a **defunctioning loop ileostomy** for low anastomoses or after neoadjuvant radiotherapy, which reduces the consequences, if not the rate, of leak; reversal is usually planned after a contrast study confirms healing.
10. Consider a pelvic drain per unit protocol.`,
        },
        {
          title: `Neoadjuvant therapy for rectal cancer`,
          content: `The purpose of preoperative treatment is to reduce local recurrence and, in threatened-margin or low tumours, to shrink the tumour so that an R0 resection (and sometimes sphincter preservation) becomes possible.

| Regimen | Description | Typical use |
|---|---|---|
| Short-course radiotherapy (SCRT) | 25 Gy in 5 fractions over 1 week, surgery within about a week or after a delay of 6–8 weeks | Reduces local recurrence in resectable tumours (Swedish Rectal Cancer Trial; Dutch TME trial); convenient where radiotherapy capacity is limited |
| Long-course chemoradiotherapy (LCCRT) | About 45–50.4 Gy in 25–28 fractions with concurrent fluoropyrimidine (capecitabine or 5-FU), surgery after 6–12 weeks | Locally advanced tumours, threatened CRM, when downstaging is required (German CAO/ARO/AIO-94 trial showed preoperative better than postoperative CRT for local control and toxicity) |
| Total neoadjuvant therapy (TNT) | Radiotherapy plus systemic chemotherapy all given before surgery (for example RAPIDO, PRODIGE 23) | High-risk locally advanced tumours; reduces distant failure and increases complete response |

Indications vary between guidelines, but commonly include: MRI-threatened or involved CRM (1 mm or less), T4 tumours, low tumours threatening the sphincters, extensive nodal disease, EMVI, and involved lateral pelvic nodes. Small T1–T2 tumours, and many upper rectal T3 tumours with a clear CRM, can go straight to TME. Neoadjuvant radiotherapy has costs: worse bowel, sexual and urinary function, infertility, pelvic fractures and second cancers.

**Lateral pelvic lymph nodes**: in Japan, lateral lymph node dissection has long been routine for low rectal cancer (the JCOG0212 trial), whereas Western practice relies on neoadjuvant chemoradiotherapy to sterilise these nodes. Persistently enlarged lateral nodes on MRI after chemoradiotherapy predict lateral local recurrence, and selective lateral node dissection is increasingly offered in that situation; practice still differs between East and West.

**Watch and wait**: about 10–20% of patients achieve a clinical complete response after chemoradiotherapy, and a larger proportion after TNT. Following the work of Habr-Gama and others, selected patients may avoid surgery with intensive surveillance (MRI, endoscopy, CEA), accepting a significant chance of local regrowth that usually remains salvageable. This should be offered only in units able to provide that surveillance.`,
        },
        {
          title: `Functional consequences`,
          content: `**Low anterior resection syndrome (LARS)** affects a large proportion of patients after low anterior resection: frequency, urgency, clustering of stools, incontinence and incomplete evacuation, worse after radiotherapy and with lower anastomoses. A colonic J-pouch or side-to-end anastomosis improves early function. Management includes dietary measures, loperamide, bulking agents, pelvic floor rehabilitation, transanal irrigation and, in severe cases, sacral neuromodulation or a permanent stoma. **Urinary and sexual dysfunction** from autonomic nerve injury must be discussed when obtaining consent.`,
        },
      ],
    },
    {
      title: `Emergency Presentations`,
      content: `A substantial minority of colorectal cancers present as emergencies, and in our setting the proportion is higher. Emergency surgery carries higher mortality, more stomas and poorer oncological outcomes than elective surgery. The priority is to save life first, then to perform the best cancer operation the patient's physiology allows.`,
      subsections: [
        {
          title: `Malignant large bowel obstruction`,
          content: `Assessment: resuscitate with intravenous fluids, correct electrolytes, decompress the stomach if vomiting, catheterise, and give antibiotics if perforation or ischaemia is suspected. Obtain a CT scan of the abdomen and pelvis (with chest where possible), which confirms the level and cause, excludes **pseudo-obstruction** and volvulus, shows caecal diameter, perforation and metastases. A water-soluble contrast enema is an alternative where CT is not available. Caecal tenderness, peritonism, or a caecal diameter above about 10–12 cm indicate impending perforation and urgent surgery.

| Site | Options | Comment |
|---|---|---|
| Right colon and transverse colon | Right or extended right hemicolectomy with primary ileocolic anastomosis | Standard; ileostomy and mucous fistula if the patient is unstable or the bowel is ischaemic |
| Left colon and sigmoid | Hartmann's procedure | Safest in unstable, septic, immunosuppressed or malnourished patients, but many stomas are never reversed |
| Left colon and sigmoid | Resection with primary anastomosis, with or without on-table lavage and a covering loop ileostomy | Acceptable in stable patients in experienced hands |
| Left colon and sigmoid | Subtotal colectomy with ileorectal or ileosigmoid anastomosis | When the caecum is ischaemic or perforated, or synchronous proximal tumours are present; diarrhoea afterwards |
| Left colon | Self-expanding metal stent as a bridge to surgery | Allows resuscitation, staging and an elective one-stage resection; risk of perforation (which may worsen oncological outcome); not recommended in all guidelines as first choice for curable disease |
| Any site, unfit or incurable | Defunctioning stoma (loop transverse colostomy or ileostomy), or palliative stent | For moribund patients, unresectable or metastatic disease |
| Rectum | Defunctioning loop colostomy (sigmoid loop if APE is likely; transverse loop if a sphincter-saving resection is planned, so the colon needed for the anastomosis is not used) | Followed by staging and neoadjuvant therapy; never attempt an emergency low rectal resection |

The European Society of Gastrointestinal Endoscopy and the World Society of Emergency Surgery publish guidance on stenting; their recommendations differ on its role as a bridge to curative surgery.`,
        },
        {
          title: `Perforation and bleeding`,
          content: `**Perforation with faecal peritonitis** requires resuscitation, broad-spectrum antibiotics and emergency laparotomy: resection of the perforated segment including the tumour, with a stoma in most cases (Hartmann's procedure for left-sided perforation). A **diastatic caecal perforation** proximal to a distal obstruction needs subtotal colectomy, including the tumour if possible. A localised perforation with abscess may be drained percutaneously and the resection performed later.

**Significant bleeding** is managed by resuscitation, colonoscopy or CT angiography to localise it, and resection; massive bleeding from colorectal cancer is uncommon.`,
        },
        {
          title: `Damage-control principles`,
          content: `In the septic, acidotic, coagulopathic or haemodynamically unstable patient, perform the minimum operation needed: control contamination, resect the perforated segment with staplers, leave the bowel in discontinuity if necessary, use a temporary abdominal closure, resuscitate in intensive care and return within 24–48 hours for a stoma or anastomosis. A perfect cancer operation on a dying patient is not a cure.`,
        },
      ],
    },
    {
      title: `Adjuvant Therapy and Metastatic Disease`,
      content: `Surgery cures most stage I and many stage II and III cancers, but micrometastatic disease left behind causes most deaths after curative resection. Systemic therapy reduces this risk, and modern multimodality treatment can cure a proportion of patients with liver or lung metastases.`,
      subsections: [
        {
          title: `Adjuvant chemotherapy for colon cancer`,
          content: `| Stage | Recommendation |
|---|---|
| I | No adjuvant chemotherapy |
| II, low risk | Usually observation; MMR-deficient tumours have a good prognosis and do not benefit from fluoropyrimidine alone |
| II, high risk (T4, fewer than 12 nodes, perforation, obstruction, lymphovascular or perineural invasion, poor differentiation if MMR proficient, positive margin) | Discuss fluoropyrimidine chemotherapy, with or without oxaliplatin |
| III | **Oxaliplatin-based chemotherapy** (FOLFOX or CAPOX), or fluoropyrimidine alone in older or frailer patients |
| IV after resection of metastases | Perioperative chemotherapy, individualised |

The **MOSAIC trial** showed that adding oxaliplatin to 5-FU and leucovorin (FOLFOX) improves disease-free and overall survival in stage III colon cancer. The **IDEA collaboration** showed that 3 months of CAPOX is non-inferior to 6 months for low-risk stage III disease (T1–T3 N1), with much less cumulative oxaliplatin neuropathy; 6 months is still favoured for high-risk stage III (T4 or N2), particularly with FOLFOX.

A standard **CAPOX** cycle is oxaliplatin 130 mg/m² intravenously on day 1 with capecitabine 1,000 mg/m² orally twice daily on days 1–14, repeated every 21 days. Chemotherapy should ideally begin within about 6–8 weeks of surgery. Dosing is the oncologist's responsibility and must be adjusted for renal function, neuropathy, and toxicity; dihydropyrimidine dehydrogenase (DPD) deficiency causes severe fluoropyrimidine toxicity and is tested for before treatment in some countries.`,
        },
        {
          title: `Liver and lung metastases`,
          content: `Roughly 15–25% of patients have liver metastases at diagnosis, and more develop them later. **Resectable liver metastases** should be considered for hepatectomy if all disease can be removed with clear margins while leaving an adequate future liver remnant (commonly quoted as at least 20–30% of a normal liver, more after chemotherapy or in cirrhosis) with intact inflow, outflow and biliary drainage. Long-term survival after liver resection is substantial in selected patients, far better than with chemotherapy alone, and a proportion are cured.

- **Synchronous disease** can be treated by colon first, liver first (when liver disease is the greater threat), or a simultaneous resection; the sequence is an MDT decision.
- **Conversion chemotherapy** (combination chemotherapy, with anti-EGFR antibody for RAS wild-type tumours or bevacizumab) can make initially unresectable liver disease resectable.
- Adjuncts: portal vein embolisation to enlarge the remnant, two-stage hepatectomy, and thermal ablation for small lesions.
- **Lung metastases**: selected patients benefit from pulmonary metastasectomy or stereotactic radiotherapy.
- **Peritoneal metastases**: cytoreductive surgery in specialist centres for limited disease; the role of hyperthermic intraperitoneal chemotherapy (HIPEC) with oxaliplatin was questioned by the PRODIGE 7 trial.`,
        },
        {
          title: `Unresectable metastatic disease`,
          content: `Systemic therapy (FOLFOX, FOLFIRI, CAPOX, with targeted agents selected by RAS, BRAF and MMR status) prolongs survival. **Immune checkpoint inhibitors** (for example pembrolizumab) are first-line treatment for MMR-deficient/MSI-high metastatic disease. The asymptomatic primary tumour does not usually need resection before chemotherapy; resection, stent, stoma or radiotherapy are reserved for symptoms (obstruction, bleeding, perforation). Palliative care, pain control, nutrition and psychosocial support should be introduced early, not at the end.`,
        },
      ],
    },
    {
      title: `Postoperative Complications`,
      content: `Complications after colorectal resection are common and some are lethal. They must be anticipated, recognised early and managed decisively.

| Complication | Timing | Key points |
|---|---|---|
| Haemorrhage | First 24 hours | Intra-abdominal or anastomotic; return to theatre if unstable |
| Anastomotic leak | Usually days 3–10, can be later | The most feared complication; see below |
| Surgical site infection | Days 4–10 | Higher after emergency surgery; open the wound and drain |
| Intra-abdominal or pelvic abscess | Days 5–14 | CT; percutaneous or transanal drainage |
| Prolonged ileus | Days 3–7 | Exclude leak and obstruction; correct electrolytes |
| Ureteric injury | Intraoperative, detected late | Urinary ascites, fistula, rising creatinine; repair or stent |
| Splenic injury | Intraoperative | During splenic flexure mobilisation; repair or splenectomy |
| Venous thromboembolism | Days to weeks | Extended prophylaxis (about 28 days) after major cancer surgery |
| Stoma complications | Early and late | Ischaemia, retraction, high output (dehydration, renal failure), parastomal hernia, prolapse |
| Urinary retention and sexual dysfunction | Early and late | Autonomic nerve injury after pelvic dissection |
| Incisional hernia | Months to years | Commoner after midline laparotomy and wound infection |`,
      subsections: [
        {
          title: `Anastomotic leak`,
          content: `Leak rates are lowest for ileocolic anastomoses and highest for low colorectal and coloanal anastomoses, especially after radiotherapy. **Risk factors**: male sex, narrow pelvis, low anastomosis, neoadjuvant radiotherapy, obesity, malnutrition (low albumin), smoking, steroids, diabetes, emergency surgery, contamination, blood loss and transfusion, poor blood supply and tension.

Presentation ranges from frank peritonitis and septic shock to subtle signs: tachycardia, fever, prolonged ileus, abdominal pain out of proportion, new atrial fibrillation, confusion, rising C-reactive protein after the third postoperative day, oliguria, or feculent drain fluid. **A patient who is not progressing as expected after a colorectal resection has a leak until proved otherwise.**

Management:

- Resuscitate, give broad-spectrum antibiotics, and obtain a CT with rectal contrast if the patient is stable enough.
- **Generalised peritonitis or a sick patient**: laparotomy, washout and, in most cases, take down the anastomosis and form an end stoma (Hartmann's); in selected cases with a small defect, repair and proximal diversion.
- **Contained leak or abscess with a stable patient**: antibiotics with percutaneous or transanal drainage; endoluminal vacuum therapy for low pelvic leaks in specialist units.
- A defunctioning ileostomy does not prevent leaks but reduces the severity of their consequences.`,
        },
        {
          title: `Preventing leaks and other complications`,
          content: `- Good blood supply: brisk bleeding from the cut edge, pulsatile marginal artery; indocyanine green fluorescence angiography where available.
- No tension: splenic flexure mobilisation, high tie when length is needed.
- Healthy bowel ends without contamination, and a technically sound anastomosis (doughnut check, air-leak test).
- Optimise the patient: stop smoking, correct anaemia and malnutrition, control diabetes.
- Defunction low or high-risk anastomoses.
- Do not anastomose in the presence of faecal peritonitis, shock, gross oedema or severe malnutrition; a stoma is not a failure.`,
        },
      ],
    },
    {
      title: `Follow-up and Prognosis`,
      content: `After curative treatment, most recurrences occur within the first 2–3 years and almost all within 5 years. Follow-up aims to detect recurrence while it can still be cured (particularly isolated liver or lung metastases and anastomotic recurrence), to detect metachronous cancers and adenomas, and to manage the functional and psychological consequences of treatment.`,
      subsections: [
        {
          title: `Surveillance schedule`,
          content: `Schedules differ between NCCN, ESMO, ASCO and NICE; a typical regime for stage II and III disease is:

| Test | Frequency |
|---|---|
| Clinical review and CEA | Every 3–6 months for the first 2–3 years, then every 6 months to 5 years |
| CT chest, abdomen and pelvis | Every 6–12 months for 3–5 years (at least two scans in the first 3 years in UK guidance) |
| Colonoscopy | At 1 year after surgery (or within 3–6 months if the colon was not cleared preoperatively), then at 3 years, then every 5 years if normal |
| Pelvic MRI or endoscopy of the rectal stump | For rectal cancer, particularly after local excision or watch and wait, at more frequent intervals |

A **rising CEA** after a normal postoperative level should prompt CT (and PET-CT if the CT is negative), not empirical chemotherapy. Stage I patients need less intensive surveillance, mainly colonoscopy.`,
        },
        {
          title: `Prognostic factors and survival`,
          content: `Stage is the dominant prognostic factor. Approximate five-year survival, as commonly reported in high-income countries, is above 90% for stage I, around 70–85% for stage II, roughly 50–80% for stage III depending on T and N, and low (often around 10–15%) for stage IV as a whole, although resected oligometastatic disease does much better. Survival figures from Nigerian hospital series are generally lower, reflecting late presentation, incomplete treatment and loss to follow-up.

Adverse prognostic factors include T4, nodal number (N2), EMVI and lymphovascular invasion, perineural invasion, high tumour budding, poor differentiation, mucinous and especially signet-ring histology, CRM involvement, obstruction and perforation at presentation, fewer than 12 nodes examined, raised preoperative CEA and BRAF V600E mutation. MMR deficiency is favourable in early-stage disease.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Colorectal cancer occurs across the whole of life, and some groups need particular thought.`,
      subsections: [
        {
          title: `Young patients`,
          content: `Colorectal cancer in children and adolescents is rare; it is often mucinous or signet-ring, presents late, and has a poor prognosis. Any young patient with CRC should be assessed for a hereditary syndrome (Lynch syndrome, FAP, juvenile polyposis, Peutz–Jeghers syndrome, and the rare **constitutional mismatch repair deficiency** from biallelic MMR mutations), with tumour MMR testing and genetic counselling. In young adults, symptoms are frequently attributed to haemorrhoids, which is one reason for late diagnosis. Fertility preservation (sperm banking, oocyte or embryo storage, ovarian transposition) should be discussed before pelvic radiotherapy or chemotherapy.`,
        },
        {
          title: `Elderly patients`,
          content: `Chronological age alone should not exclude a patient from curative surgery. A structured **geriatric assessment** (frailty, cognition, function, nutrition, comorbidity, social support; screening tools such as G8) predicts complications better than age. Options for the frail include laparoscopic surgery with ERAS, Hartmann's procedure rather than a risky anastomosis, local excision or contact radiotherapy for early rectal cancer, short-course radiotherapy, endoscopic stenting for obstruction, and best supportive care. Pooled analyses suggest that adding oxaliplatin gives little extra benefit over fluoropyrimidine alone in patients over 70 years, so many oncologists use capecitabine alone in that group, although fit older patients with high-risk stage III disease may still be offered it.`,
        },
        {
          title: `Pregnancy`,
          content: `Colorectal cancer in pregnancy is uncommon but is often diagnosed late because rectal bleeding, constipation, anaemia and abdominal pain are attributed to pregnancy. Flexible sigmoidoscopy is safe; colonoscopy can be done when needed; MRI without gadolinium is preferred for staging; CEA is less reliable. Management is planned by surgeon, oncologist, obstetrician and neonatologist together:

- **Early pregnancy (first trimester)**: surgery may be offered, typically delayed to the second trimester when feasible; termination may be discussed with the woman for advanced disease needing urgent pelvic treatment.
- **Second trimester**: the safest time for colonic resection; fluoropyrimidine-based chemotherapy has been given after the first trimester in reported cases, with specialist oncology and obstetric input, but radiotherapy to the pelvis is contraindicated during pregnancy.
- **Late pregnancy**: deliver when the fetus is viable, then treat; caesarean section may be combined with resection, and vaginal delivery is avoided when a low rectal tumour obstructs the birth canal.
- Emergencies (obstruction, perforation) are operated on at any gestation.
- Ovaries should be inspected for metastases.`,
        },
        {
          title: `Inflammatory bowel disease`,
          content: `Cancers in colitis arise from flat dysplasia rather than discrete adenomas, may be multifocal and are harder to see. A cancer, or dysplasia that cannot be endoscopically resected, in a patient with ulcerative colitis is usually an indication for **proctocolectomy** (restorative or with end ileostomy), because the rest of the colitic mucosa remains at high risk.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of our patients present late, pay for care themselves, and may lose time waiting for investigations. Excellent outcomes are still possible if the surgeon holds to the principles while adapting the methods.`,
      subsections: [
        {
          title: `Getting the diagnosis and stage`,
          content: `- Perform a **digital rectal examination and proctoscopy or rigid sigmoidoscopy** in every patient with rectal bleeding or change in bowel habit; a large share of tumours will be felt.
- Biopsy every suspicious lesion before definitive surgery when the patient is not in an emergency; follow up pathology results actively.
- Where CT is not available or affordable, a **chest radiograph and abdominal ultrasound** provide basic distant staging; the operative findings, with careful inspection of the liver and peritoneum, complete it.
- Where MRI is not available for rectal cancer, careful digital examination (mobile, tethered, fixed) and examination under anaesthesia, ideally with CT, guide the decision about neoadjuvant therapy; a fixed tumour indicates the need for preoperative treatment.
- Barium enema or CT colonography can replace colonoscopy for evaluating the whole colon when necessary.
- Send every specimen for histology, open on a board, pinned and fixed in adequate formalin, with the margins marked, to maximise node yield and accurate staging.`,
        },
        {
          title: `Adapting treatment`,
          content: `- **Short-course radiotherapy** (5 fractions) uses far less machine time than long-course chemoradiotherapy and can be followed by consolidation chemotherapy, which suits centres with long radiotherapy waiting lists.
- **Capecitabine** avoids the need for infusion pumps and central lines for 5-FU, although its cost may be prohibitive; bolus 5-FU with leucovorin regimens remain alternatives.
- **Hand-sewn anastomoses** remain safe and acceptable for colonic resections when carefully performed; a Cochrane review found fewer leaks with stapled than hand-sewn ileocolic anastomoses, but no clear difference for colorectal anastomoses, and staplers matter most for low pelvic anastomoses that are hard to sew.
- In frail, malnourished, late-presenting patients, a **Hartmann's procedure** or a defunctioning stoma is a sound choice; arrange stoma care, appliances and teaching before discharge, because ill-fitting improvised appliances cause great distress and social isolation.
- Use **cheap, effective ERAS elements**: early feeding, early mobilisation, avoidance of unnecessary tubes, thromboprophylaxis.
- Build referral links for radiotherapy, oncology and hepatobiliary surgery, and hold a regular MDT meeting, even a small one.`,
        },
        {
          title: `Communication and follow-up`,
          content: `Many patients and families fear or reject a stoma because of stigma, religious concerns or cost. Honest counselling, meeting a patient who already lives well with a stoma, involvement of the family and spiritual leaders where welcomed, and early contact with a stoma nurse improve acceptance. Late presentation is partly driven by fear and by consultation with traditional and patent-medicine providers first; public awareness campaigns and education of primary care workers that rectal bleeding in an adult is never "just piles" are part of the surgeon's role. Loss to follow-up is common, so record reliable telephone numbers, give clear written follow-up plans, and arrange surveillance appointments before discharge.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Colorectal cancer is the third commonest cancer and the second commonest cause of cancer death worldwide; in Nigeria it is rising, presents late, affects many young adults, and the rectum is a common site.`,
    `Most CRCs arise from adenomas over about 10–15 years through the chromosomal instability pathway; about 15% have mismatch repair deficiency, most of which is sporadic MLH1 methylation rather than Lynch syndrome.`,
    `Every new CRC should have MMR or MSI testing to screen for Lynch syndrome and to guide adjuvant and immunotherapy decisions.`,
    `FAP is caused by germline APC mutation and needs prophylactic colectomy (IRA or IPAA) in the late teens or early twenties; duodenal cancer and desmoids are the main threats afterwards.`,
    `Every adult with rectal bleeding or change in bowel habit needs a digital rectal examination and endoscopic evaluation of the whole colon.`,
    `Staging needs colonoscopy with biopsy, CT of chest, abdomen and pelvis, baseline CEA and, for rectal cancer, high-resolution pelvic MRI to assess the CRM, EMVI and sphincters.`,
    `The extent of colonic resection is dictated by the blood supply; high ligation, dissection in the embryological plane and at least 12 nodes are the quality standards.`,
    `TME with sharp dissection in the holy plane is the standard for mid and low rectal cancer and dramatically reduces local recurrence; a 1 cm distal margin is acceptable.`,
    `Neoadjuvant radiotherapy or chemoradiotherapy (and increasingly total neoadjuvant therapy) is indicated for rectal cancers with a threatened CRM, T4 disease, extensive nodes or EMVI.`,
    `Stage III colon cancer needs oxaliplatin-based adjuvant chemotherapy; 3 months of CAPOX suffices for low-risk stage III; high-risk stage II is discussed individually.`,
    `In malignant obstruction, right-sided tumours are usually treated by resection and primary anastomosis; left-sided options include Hartmann's procedure, primary anastomosis, subtotal colectomy and stenting as a bridge; obstructing rectal cancers are defunctioned first.`,
    `Anastomotic leak should be suspected in any patient who is not progressing as expected; resected liver and lung metastases can be cured in selected patients.`,
  ],

  examTips: [
    `Draw the arterial supply of the colon and show which vessels are divided in each named resection; examiners often ask "what would you remove for a hepatic flexure tumour and why?"`,
    `Know the TNM eighth edition definitions precisely, especially T4a versus T4b, N1c tumour deposits and M1c peritoneal disease, and remember that stage IIIA can carry a better prognosis than stage IIB.`,
    `In a rectal cancer viva, structure your answer: confirm the diagnosis, stage locally (MRI) and distantly (CT), MDT, neoadjuvant decision, operation choice (AR versus APE), and follow-up.`,
    `When asked about the obstructed left colon, give a balanced list of options and say what you would choose in a stable patient and in a septic, frail patient, rather than a single dogmatic answer.`,
    `Be able to state the Amsterdam II criteria, the genes involved in Lynch syndrome and FAP, and the surgical options for each.`,
    `For a malignant polyp, know the Haggitt (pedunculated) and Kikuchi (sessile) levels and list the histological features that mandate a formal resection.`,
    `Name the landmark trials and their message: Heald (TME), MERCURY (MRI predicts CRM), German CAO/ARO/AIO-94 (preoperative better than postoperative CRT), Dutch TME (short-course RT), MOSAIC (oxaliplatin), IDEA (3 versus 6 months), COST/COLOR/CLASICC (laparoscopy).`,
    `In clinical examinations, always comment on the rectal examination: height from the anal verge, position, mobility and sphincter tone.`,
  ],

  clinicalPearls: [
    `Iron-deficiency anaemia without an obvious cause in a man or a postmenopausal woman demands both upper and lower gastrointestinal endoscopy.`,
    `A tumour adherent to another organ should be resected en bloc; separating it by blunt dissection may convert a curable T4b cancer into an incurable local recurrence.`,
    `A competent ileocaecal valve converts distal colonic obstruction into a closed loop; a tender caecum is an indication for urgent surgery.`,
    `A patient who is "not quite right" on the third to fifth day after a colorectal anastomosis, with tachycardia, new atrial fibrillation or a rising CRP, has a leak until proved otherwise.`,
    `Always mark a stoma site before a colorectal operation, even when you hope not to need one; a badly placed stoma ruins quality of life.`,
    `CEA is a follow-up tool, not a diagnostic test; a normal CEA does not exclude cancer and a raised CEA alone does not establish it.`,
    `Fewer than 12 nodes in a colon cancer specimen should prompt you to ask whether the patient has been understaged and might need adjuvant therapy.`,
    `In a young patient with right-sided, mucinous CRC, think of Lynch syndrome and take a three-generation family history.`,
  ],

  commonMistakes: [
    `Treating rectal bleeding in an adult as haemorrhoids without a digital rectal examination and endoscopy.`,
    `Performing an emergency resection for an obstructing low rectal cancer instead of defunctioning, staging and considering neoadjuvant therapy.`,
    `Relying on CEA to diagnose or exclude colorectal cancer.`,
    `Proceeding to resection of a rectal cancer without pelvic MRI, then discovering an involved circumferential margin on histology.`,
    `Forgetting to evaluate the proximal colon after an obstructing tumour has prevented complete colonoscopy, and missing a synchronous cancer.`,
    `Forcing a primary anastomosis in a septic, malnourished, unstable patient, when a Hartmann's procedure would have been safer.`,
    `Discharging patients after resection without MMR testing, a genetic family history, a follow-up plan and stoma support.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st edition. Philadelphia: Elsevier; 2022.`,
    `Amin MB, Edge SB, Greene FL, et al (eds). AJCC Cancer Staging Manual. 8th edition. New York: Springer; 2017.`,
    `Heald RJ, Husband EM, Ryall RD. The mesorectum in rectal cancer surgery: the clue to pelvic recurrence? British Journal of Surgery. 1982;69(10):613–616.`,
    `Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.`,
    `Hohenberger W, Weber K, Matzel K, Papadopoulos T, Merkel S. Standardized surgery for colonic cancer: complete mesocolic excision and central ligation. Colorectal Disease. 2009;11(4):354–364.`,
    `MERCURY Study Group. Diagnostic accuracy of preoperative magnetic resonance imaging in predicting curative resection of rectal cancer: prospective observational study. BMJ. 2006;333:779.`,
    `Sauer R, Becker H, Hohenberger W, et al. Preoperative versus postoperative chemoradiotherapy for rectal cancer. New England Journal of Medicine. 2004;351(17):1731–1740.`,
    `Kapiteijn E, Marijnen CA, Nagtegaal ID, et al. Preoperative radiotherapy combined with total mesorectal excision for resectable rectal cancer. New England Journal of Medicine. 2001;345(9):638–646.`,
    `André T, Boni C, Mounedji-Boudiaf L, et al. Oxaliplatin, fluorouracil, and leucovorin as adjuvant treatment for colon cancer. New England Journal of Medicine. 2004;350(23):2343–2351.`,
    `Grothey A, Sobrero AF, Shields AF, et al. Duration of adjuvant chemotherapy for stage III colon cancer. New England Journal of Medicine. 2018;378(13):1177–1188.`,
    `Clinical Outcomes of Surgical Therapy Study Group. A comparison of laparoscopically assisted and open colectomy for colon cancer. New England Journal of Medicine. 2004;350(20):2050–2059.`,
    `National Institute for Health and Care Excellence. Colorectal cancer (NICE guideline NG151). London: NICE; 2020, updated 2021.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA: A Cancer Journal for Clinicians. 2021;71(3):209–249.`,
    `US Preventive Services Task Force. Screening for colorectal cancer: US Preventive Services Task Force recommendation statement. JAMA. 2021;325(19):1965–1977.`,
    `Haggitt RC, Glotzbach RE, Soffer EE, Wruble LD. Prognostic factors in colorectal carcinomas arising in adenomas: implications for lesions removed by endoscopic polypectomy. Gastroenterology. 1985;89(2):328–336.`,
    `Glynne-Jones R, Wyrwicz L, Tiret E, et al. Rectal cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Annals of Oncology. 2017;28(suppl 4):iv22–iv40.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old man is found to have a 4 cm adenocarcinoma at the hepatic flexure on colonoscopy. CT shows no metastases. Which operation is most appropriate?`,
      options: [
        `Segmental resection of the hepatic flexure with 5 cm margins`,
        `Standard right hemicolectomy dividing the ileocolic artery only`,
        `Extended right hemicolectomy with division of the middle colic vessels at their origin`,
        `Left hemicolectomy with division of the inferior mesenteric artery`,
        `Subtotal colectomy with ileosigmoid anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `The hepatic flexure drains along both the right colic/ileocolic territory and the middle colic vessels, so the lymphovascular pedicle that must be removed includes the middle colic trunk. An extended right hemicolectomy with central ligation achieves this. Segmental resection ignores the blood supply and leaves nodes behind. A standard right hemicolectomy dividing only the ileocolic artery misses the middle colic nodes. Left hemicolectomy addresses the wrong territory, and subtotal colectomy is unnecessarily extensive without a syndrome or synchronous tumour.`,
    },
    {
      id: 'q2',
      question: `A sigmoid colectomy specimen shows adenocarcinoma penetrating the visceral peritoneum, with metastasis in 2 of 15 lymph nodes and no distant spread. What is the TNM stage?`,
      options: [
        `T4a N1b M0, stage IIIB`,
        `T3 N1b M0, stage IIIA`,
        `T4a N1a M0, stage IIIB`,
        `T4b N1b M0, stage IIIC`,
        `T4a N2a M0, stage IIIC`,
      ],
      correctAnswer: 0,
      explanation: `Penetration of the visceral peritoneum is T4a; invasion of an adjacent organ would be T4b. Two or three involved nodes is N1b (one node is N1a, four to six N2a). T4a N1 M0 falls into stage IIIB. T3 is wrong because the tumour has breached the peritoneum, T4b overstates local spread, and N2a requires at least four involved nodes, so stage IIIC is incorrect.`,
    },
    {
      id: 'q3',
      question: `A 34-year-old woman has a mucinous adenocarcinoma of the caecum. Her mother had endometrial cancer at 48 and her maternal uncle had colon cancer at 45. Immunohistochemistry shows loss of MSH2 and MSH6. What is the most appropriate next step?`,
      options: [
        `Test the tumour for BRAF V600E mutation`,
        `Test the tumour for MLH1 promoter methylation`,
        `Arrange flexible sigmoidoscopy for her siblings`,
        `Proceed to standard right hemicolectomy with no further testing`,
        `Refer for genetic counselling and germline mismatch repair gene testing`,
      ],
      correctAnswer: 4,
      explanation: `Loss of MSH2 and MSH6 is not explained by sporadic MLH1 promoter methylation, and with her age and family history it strongly suggests Lynch syndrome, so germline testing after genetic counselling is required; it also informs the choice of extended colectomy and gynaecological risk management. BRAF and MLH1 methylation tests are used to separate sporadic from hereditary cases when MLH1/PMS2 are lost, not MSH2. Sigmoidoscopy is inadequate for Lynch relatives, who need colonoscopy, and ignoring the result loses the chance to protect the family.`,
    },
    {
      id: 'q4',
      question: `A 19-year-old man has more than 500 colonic adenomas on colonoscopy, with about 30 small adenomas in the rectum. Genetic testing confirms an APC mutation. Which statement about his management is most accurate?`,
      options: [
        `Surveillance colonoscopy every year is sufficient until a cancer appears`,
        `Prophylactic surgery is advised, and total colectomy with ileorectal anastomosis is reasonable with lifelong rectal surveillance`,
        `Panproctocolectomy with end ileostomy is mandatory for all patients`,
        `Upper gastrointestinal surveillance is unnecessary after colectomy`,
        `Celecoxib alone is an acceptable alternative to surgery`,
      ],
      correctAnswer: 1,
      explanation: `Cancer is almost inevitable in FAP, so prophylactic colectomy in the late teens or early twenties is advised. With a modest rectal polyp burden, colectomy with ileorectal anastomosis gives good function, avoiding pelvic dissection, but the rectum needs lifelong surveillance; IPAA is chosen for heavy rectal involvement. End ileostomy is not mandatory. Duodenal adenomas are the main cancer risk after colectomy, so upper endoscopic surveillance is essential, and chemoprevention does not replace surgery.`,
    },
    {
      id: 'q5',
      question: `A 58-year-old man has a rectal adenocarcinoma 7 cm from the anal verge. Pelvic MRI shows a T3 tumour extending to within 0.5 mm of the mesorectal fascia, with extramural venous invasion. CT shows no metastases. What is the best next step?`,
      options: [
        `Immediate low anterior resection with TME`,
        `Transanal endoscopic microsurgery`,
        `Abdominoperineal excision without preoperative treatment`,
        `Neoadjuvant long-course chemoradiotherapy or total neoadjuvant therapy, then restaging`,
        `Palliative chemotherapy alone`,
      ],
      correctAnswer: 3,
      explanation: `An MRI-predicted margin of 1 mm or less from the mesorectal fascia, with EMVI, predicts an involved circumferential margin and high local and distant recurrence if surgery is performed first. Neoadjuvant chemoradiotherapy or TNT aims to shrink the tumour away from the fascia, followed by restaging MRI and TME. Immediate surgery risks an R1 resection, local excision is only for selected T1 tumours, APE is not needed for a mid rectal tumour, and the disease is potentially curable, so palliative treatment alone is wrong.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old woman presents with 4 days of absolute constipation and distension. CT shows an obstructing sigmoid tumour with a caecal diameter of 13 cm and caecal wall thinning. She is tender in the right iliac fossa. What does the caecal tenderness most likely indicate?`,
      options: [
        `Impending caecal perforation from closed-loop obstruction`,
        `A synchronous caecal carcinoma`,
        `Acute appendicitis`,
        `Colonic pseudo-obstruction`,
        `Caecal volvulus`,
      ],
      correctAnswer: 0,
      explanation: `With a competent ileocaecal valve, a distal obstruction creates a closed loop; by Laplace's law the wide caecum has the highest wall tension, so a large, thin-walled caecum with local tenderness signals ischaemia and impending diastatic perforation requiring urgent surgery. A synchronous caecal tumour would not explain tenderness with these CT findings. Pseudo-obstruction is excluded because CT shows a mechanical lesion. Appendicitis and caecal volvulus are not suggested by the scan.`,
    },
    {
      id: 'q7',
      question: `During laparotomy for a sigmoid carcinoma, the tumour is found densely adherent to the dome of the bladder. The patient is fit and there is no metastatic disease. What is the correct course of action?`,
      options: [
        `Separate the tumour from the bladder by finger dissection and resect the sigmoid`,
        `Close the abdomen and refer for palliative chemotherapy`,
        `Perform en bloc sigmoid colectomy with partial cystectomy`,
        `Fashion a defunctioning colostomy and leave the tumour in place`,
        `Perform total cystectomy with ileal conduit as a routine`,
      ],
      correctAnswer: 2,
      explanation: `An adhesion between a colorectal cancer and another organ may be malignant and must be treated as such; en bloc resection with a partial cystectomy gives an R0 resection and can cure a T4b tumour. Blunt separation risks leaving tumour and seeding the pelvis. Palliation or defunctioning abandons a potentially curable patient. Total cystectomy is unnecessary when a dome involvement can be cleared with a partial cystectomy and adequate margins.`,
    },
    {
      id: 'q8',
      question: `A 66-year-old man had a right hemicolectomy for caecal carcinoma. On the fourth postoperative day he has a pulse of 118/min, new atrial fibrillation, a CRP that has risen from 140 to 260 mg/L, and mild abdominal distension without peritonism. What is the most appropriate next step?`,
      options: [
        `Start amiodarone and observe`,
        `Commence total parenteral nutrition for ileus`,
        `Insert a nasogastric tube and review in 48 hours`,
        `Arrange a chest radiograph to exclude pneumonia only`,
        `Resuscitate, start broad-spectrum antibiotics and obtain an urgent contrast CT of the abdomen`,
      ],
      correctAnswer: 4,
      explanation: `Tachycardia, new atrial fibrillation and a rising CRP after the third postoperative day are classic early signs of anastomotic leak or intra-abdominal sepsis, even without peritonism. The patient needs resuscitation, antibiotics and urgent CT to direct drainage or re-laparotomy. Treating the arrhythmia alone, or managing it as simple ileus with a tube or nutrition, delays diagnosis. A chest radiograph is reasonable but must not replace abdominal imaging when a leak is suspected.`,
    },
    {
      id: 'q9',
      question: `A 47-year-old man has a 3 cm low rectal adenocarcinoma whose lower edge is 3 cm from the anal verge. MRI shows that the tumour invades the external anal sphincter. There are no metastases. After neoadjuvant chemoradiotherapy, which operation is most appropriate?`,
      options: [
        `Low anterior resection with coloanal anastomosis`,
        `Abdominoperineal excision, ideally extralevator`,
        `Transanal endoscopic microsurgery`,
        `Hartmann's procedure`,
        `Intersphincteric resection`,
      ],
      correctAnswer: 1,
      explanation: `Invasion of the external sphincter means the sphincters must be removed to obtain a clear margin, so abdominoperineal excision with a permanent colostomy is required; the extralevator approach reduces the risk of a waisted specimen and CRM involvement. Anterior resection and intersphincteric resection preserve the external sphincter and would leave tumour. TEM is a local excision for small T1 tumours. Hartmann's procedure leaves the low rectum and tumour behind.`,
    },
    {
      id: 'q10',
      question: `A 59-year-old woman had a sigmoid colectomy for a pT3 N1a M0 adenocarcinoma; the tumour is MMR proficient and she is fit. Which adjuvant plan is most appropriate?`,
      options: [
        `No adjuvant treatment, with surveillance alone`,
        `Pelvic radiotherapy`,
        `Six months of single-agent capecitabine in all cases`,
        `Oxaliplatin-based chemotherapy such as 3 months of CAPOX`,
        `Immune checkpoint inhibitor therapy`,
      ],
      correctAnswer: 3,
      explanation: `Node-positive (stage III) colon cancer benefits from adjuvant oxaliplatin-based chemotherapy, shown by MOSAIC. Her tumour is T3 N1, which is low-risk stage III, and the IDEA collaboration showed 3 months of CAPOX to be non-inferior to 6 months with less neuropathy. Surveillance alone forfeits a proven survival benefit. Radiotherapy has no routine role in colon cancer. Capecitabine alone is reserved for patients unfit for oxaliplatin, and immunotherapy is not standard adjuvant therapy for MMR-proficient tumours.`,
    },
    {
      id: 'q11',
      question: `A pathology report on a right hemicolectomy for a pT3 N0 caecal cancer states that 6 lymph nodes were examined, all negative. The tumour is MMR proficient with lymphovascular invasion. What is the most important implication?`,
      options: [
        `The patient is definitively stage IIA and needs no further discussion`,
        `A completion extended colectomy is required to harvest more nodes`,
        `The patient may be understaged and has high-risk stage II disease warranting discussion of adjuvant chemotherapy`,
        `Radiotherapy to the tumour bed is indicated`,
        `CEA should be measured to determine whether nodes are involved`,
      ],
      correctAnswer: 2,
      explanation: `At least 12 nodes are needed to stage colon cancer reliably; with only 6 examined, nodal disease may have been missed. Inadequate node harvest and lymphovascular invasion are high-risk features in stage II, so adjuvant chemotherapy should be discussed. Accepting the stage without comment ignores this. Re-operation to find nodes is not practised, radiotherapy has no role, and CEA cannot determine nodal status.`,
    },
    {
      id: 'q12',
      question: `A 52-year-old man with an obstructing tumour of the descending colon is resuscitated. He is septic with faecal peritonitis from a perforation at the tumour, needs noradrenaline and has a lactate of 6 mmol/L. What is the most appropriate operation?`,
      options: [
        `Resection of the perforated tumour with end colostomy (Hartmann-type procedure)`,
        `Resection with primary anastomosis and no stoma`,
        `Endoscopic stent insertion`,
        `Defunctioning transverse colostomy without resection`,
        `Laparoscopic washout and drain placement only`,
      ],
      correctAnswer: 0,
      explanation: `A shocked patient with faecal peritonitis needs source control by resection of the perforated segment and an end colostomy, avoiding an anastomosis that is very likely to leak in sepsis and shock. Primary anastomosis without diversion is unsafe here. Stenting is contraindicated in perforation. A proximal colostomy without resection leaves the perforation contaminating the peritoneum, and washout alone does not control the source of a free tumour perforation.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old woman is told her preoperative CEA is normal although she has a biopsy-proven sigmoid adenocarcinoma. She asks whether this means her cancer is early. What is the best response?`,
      options: [
        `A normal CEA confirms that there are no liver metastases`,
        `A normal CEA means that surgery can be avoided`,
        `A normal CEA means that the biopsy was probably wrong`,
        `A normal CEA does not exclude advanced disease; staging depends on imaging and pathology`,
        `CEA should be repeated weekly until it rises`,
      ],
      correctAnswer: 3,
      explanation: `CEA is neither sensitive nor specific; many colorectal cancers, including some advanced ones, do not raise it. Stage is determined by CT, MRI where relevant, and pathology. A baseline value is still useful, because a later rise from a normal postoperative level can signal recurrence. A normal CEA does not exclude metastases, does not obviate surgery, does not cast doubt on a positive biopsy, and repeated weekly measurement has no diagnostic value.`,
    },
    {
      id: 'q14',
      question: `During anterior resection, the surgeon wants to minimise the risk of postoperative erectile and ejaculatory dysfunction. Which technical point is most important?`,
      options: [
        `Ligating the inferior mesenteric vein at the lower border of the pancreas`,
        `Sharp dissection in the plane between the mesorectal fascia and the parietal pelvic fascia, preserving the hypogastric nerves and pelvic plexus`,
        `Blunt manual dissection of the posterior mesorectum for speed`,
        `Dividing Waldeyer's fascia with blunt finger dissection`,
        `Leaving a long rectal stump to avoid the pelvic floor`,
      ],
      correctAnswer: 1,
      explanation: `The hypogastric nerves, pelvic splanchnic nerves and pelvic plexus lie just outside the mesorectal fascia; sharp dissection in the holy plane under vision preserves them while removing the mesorectum intact. Blunt dissection tears both the mesorectum and the nerves and causes presacral bleeding. Ligating the inferior mesenteric vein has no bearing on pelvic nerves. Leaving a long stump compromises the oncological clearance for mid and low tumours.`,
    },
    {
      id: 'q15',
      question: `A 64-year-old man had an anterior resection for rectal cancer 18 months ago. His CEA, normal after surgery, has risen on two consecutive measurements. He is asymptomatic. What is the most appropriate next step?`,
      options: [
        `Start empirical palliative chemotherapy`,
        `Repeat CEA in one year`,
        `Perform a second-look laparotomy`,
        `Arrange a barium enema`,
        `Arrange CT of chest, abdomen and pelvis, with PET-CT or liver MRI if CT is inconclusive`,
      ],
      correctAnswer: 4,
      explanation: `A sustained rise in CEA after curative resection suggests recurrence, and the aim is to find it while it may still be resectable, for example an isolated liver or lung metastasis or a local recurrence. Cross-sectional imaging is the first step, with PET-CT or MRI if CT is unhelpful, plus colonoscopy if due. Empirical chemotherapy without a target, waiting a year, or blind second-look surgery are outdated or harmful. A barium enema assesses only the lumen.`,
    },
    {
      id: 'q16',
      question: `A 55-year-old woman has a sigmoid cancer and, on CT, three lesions confined to the right lobe of the liver. The left lobe is normal and there is no extrahepatic disease. What is the most appropriate approach?`,
      options: [
        `Palliative chemotherapy only, as stage IV disease is incurable`,
        `MDT discussion for curative-intent treatment including resection of the primary and the liver metastases with perioperative chemotherapy`,
        `Resection of the primary only, followed by best supportive care`,
        `Radiotherapy to the liver`,
        `Liver transplantation`,
      ],
      correctAnswer: 1,
      explanation: `Liver metastases that can be completely resected while leaving an adequate future liver remnant should be considered for curative treatment; a proportion of such patients are cured. The MDT decides the sequence (colon first, liver first or simultaneous) and perioperative chemotherapy. Treating all stage IV disease as incurable denies her that chance. Resecting only the primary leaves the disease that will kill her, radiotherapy is not standard for resectable lesions, and transplantation is not standard practice.`,
    },
    {
      id: 'q17',
      question: `A 77-year-old man has an obstructing descending colon cancer. CT shows multiple bilateral liver metastases and no perforation. He has poor performance status. What is the most appropriate management of the obstruction?`,
      options: [
        `Subtotal colectomy with ileorectal anastomosis`,
        `Left hemicolectomy with primary anastomosis and covering ileostomy`,
        `Hartmann's procedure with hepatic resection`,
        `Palliative colonic stent, or a defunctioning colostomy if stenting is not possible`,
        `Long-course pelvic chemoradiotherapy`,
      ],
      correctAnswer: 3,
      explanation: `With unresectable metastases and a poor performance status, the goal is to relieve obstruction with the least morbidity. A self-expanding metal stent achieves this without laparotomy; a defunctioning stoma is the alternative. Major resections carry high morbidity and mortality with no survival benefit in this setting, and liver resection is not feasible for bilateral multiple disease in a frail patient. Pelvic radiotherapy is irrelevant to a descending colon tumour and does not relieve obstruction.`,
    },
    {
      id: 'q18',
      question: `A 39-year-old man presents with a low rectal tumour that is obstructing. He has distension and absolute constipation but is haemodynamically stable with no peritonism. Biopsy confirms adenocarcinoma. What is the most appropriate initial surgical management?`,
      options: [
        `Defunctioning loop colostomy, then full staging and consideration of neoadjuvant therapy`,
        `Emergency abdominoperineal excision`,
        `Emergency low anterior resection with primary anastomosis`,
        `Transanal excision of the tumour`,
        `Subtotal colectomy`,
      ],
      correctAnswer: 0,
      explanation: `An obstructing low rectal cancer is usually locally advanced and likely to need neoadjuvant therapy; emergency pelvic resection without MRI staging risks an R1 resection and poor nerve preservation. A defunctioning loop colostomy relieves obstruction, allows MRI and CT staging and neoadjuvant treatment, and is followed by planned TME. Emergency APE or anterior resection are oncologically and technically unsound. Transanal excision is inappropriate for an obstructing tumour, and subtotal colectomy does not deal with it.`,
    },
    {
      id: 'q19',
      question: `A frail 81-year-old woman has a 2 cm moderately differentiated rectal tumour 6 cm from the anal verge. MRI and endorectal ultrasound suggest T1 N0. She has severe heart failure and declines a stoma. Which option is most appropriate?`,
      options: [
        `Abdominoperineal excision`,
        `Low anterior resection with defunctioning ileostomy`,
        `Palliative care only`,
        `Long-course chemoradiotherapy followed by TME`,
        `Full-thickness local excision by transanal endoscopic surgery`,
      ],
      correctAnswer: 4,
      explanation: `Local excision (TEM or TAMIS) is suitable for small T1 N0 rectal cancers with favourable histology, particularly in patients unfit for major surgery, with an acceptable risk of nodal disease that is traded against high operative risk. If histology shows adverse features, further treatment is considered. APE and anterior resection carry significant mortality in severe heart failure and she declines a stoma. Palliative care alone abandons a curable cancer, and long-course CRT followed by TME is excessive.`,
    },
    {
      id: 'q20',
      question: `After anterior resection for a mid rectal cancer, the pathology report states that tumour lies 0.6 mm from the circumferential resection margin and that the mesorectum was excised in the intramesorectal plane. Which statement is correct?`,
      options: [
        `This is an R0 resection with a complete mesorectal plane`,
        `The margin is satisfactory because the distal margin was clear`,
        `The resection is regarded as R1 and the specimen quality is suboptimal, both increasing local recurrence risk`,
        `The CRM is irrelevant in rectal cancer`,
        `This is an R2 resection`,
      ],
      correctAnswer: 2,
      explanation: `In rectal cancer, tumour within 1 mm of the circumferential margin is regarded as an involved margin (R1), and an intramesorectal plane indicates an incomplete TME; both predict local recurrence and should be discussed at the MDT. A clear distal margin does not compensate for a positive CRM, which is the more important margin in rectal surgery. R2 means gross residual disease, which is not described here.`,
    },
    {
      id: 'q21',
      question: `A 41-year-old man underwent low anterior resection after chemoradiotherapy for rectal cancer, with a defunctioning ileostomy that was later reversed. Six months later he reports frequency, urgency, clustering of stools and occasional incontinence. What is the most likely diagnosis?`,
      options: [
        `Anastomotic stricture`,
        `Local recurrence`,
        `Clostridioides difficile colitis`,
        `Radiation proctitis alone`,
        `Low anterior resection syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Frequency, urgency, clustering and incontinence after low anterior resection, particularly after radiotherapy, is the classic picture of low anterior resection syndrome. It is managed with diet, loperamide, bulking agents, pelvic floor therapy and transanal irrigation. An anastomotic stricture causes obstructive symptoms and difficult evacuation. Recurrence and C. difficile infection need to be excluded if there is bleeding, pain or acute diarrhoea, but they do not explain this chronic pattern. Radiation proctitis is a contributory factor rather than the full syndrome.`,
    },
    {
      id: 'q22',
      question: `A patient with an obstructing sigmoid cancer had an incomplete colonoscopy because the scope could not pass the tumour. CT shows no metastases. He undergoes elective sigmoid colectomy. What should be done about the proximal colon?`,
      options: [
        `Image it by CT colonography before surgery or perform colonoscopy within about 3–6 months after resection`,
        `No further evaluation is needed`,
        `Perform a prophylactic subtotal colectomy`,
        `Rely on CEA to detect synchronous tumours`,
        `Perform colonoscopy only if symptoms recur`,
      ],
      correctAnswer: 0,
      explanation: `Synchronous cancers occur in about 3–5% of patients, and synchronous adenomas are common, so the whole colon must be evaluated: either by CT colonography before surgery, which may change the operation, or by colonoscopy within a few months after resection. Ignoring the proximal colon risks a missed cancer. Prophylactic subtotal colectomy is unjustified without a syndrome or proximal disease. CEA cannot detect polyps or early cancers, and waiting for symptoms delays diagnosis.`,
    },
    {
      id: 'q23',
      question: `A 29-week pregnant woman is diagnosed with a non-obstructing adenocarcinoma of the sigmoid colon. CT is avoided; MRI without gadolinium and ultrasound show no metastases. What is the most appropriate plan?`,
      options: [
        `Immediate termination of pregnancy followed by surgery`,
        `Pelvic radiotherapy before delivery`,
        `Multidisciplinary planning with delivery when the fetus is viable and mature enough, followed by resection`,
        `Defer all cancer treatment until 6 months after delivery`,
        `Immediate sigmoid colectomy with routine caesarean section at the same operation`,
      ],
      correctAnswer: 2,
      explanation: `In the third trimester, a non-obstructing tumour can usually be managed by multidisciplinary planning of delivery at a gestation that balances fetal maturity against cancer progression, followed by resection. Termination is not indicated at this gestation for a non-obstructing cancer. Pelvic radiotherapy is contraindicated during pregnancy. Deferring treatment for months after delivery allows progression. Combining routine caesarean section and colectomy is not the default; emergency surgery is reserved for obstruction or perforation.`,
    },
    {
      id: 'q24',
      question: `At a district hospital without CT or MRI, a 50-year-old man has a biopsy-proven rectal cancer palpable at 6 cm that is fixed to the pelvic sidewall on digital examination. What is the most appropriate management plan?`,
      options: [
        `Immediate anterior resection at the district hospital`,
        `Transanal local excision`,
        `Abdominoperineal excision without preoperative therapy`,
        `Chest radiograph and liver ultrasound for distant staging, then referral for neoadjuvant chemoradiotherapy before planned TME`,
        `Palliative care only because imaging is unavailable`,
      ],
      correctAnswer: 3,
      explanation: `A fixed rectal tumour is clinically locally advanced and is likely to threaten the circumferential margin, so neoadjuvant therapy is required before TME. Where cross-sectional imaging is unavailable, chest radiograph and ultrasound provide basic distant staging, and referral to a centre with radiotherapy is the priority. Immediate resection or APE would likely leave tumour behind. Local excision is only for small early tumours, and lack of imaging is no reason to abandon curative intent.`,
    },
    {
      id: 'q25',
      question: `In a debate on laparoscopic versus open colectomy for colon cancer, which statement is best supported by randomised trial evidence such as COST, COLOR and CLASICC?`,
      options: [
        `Laparoscopic colectomy gives better overall survival than open surgery`,
        `Laparoscopic colectomy gives equivalent oncological outcomes with faster short-term recovery when performed by trained surgeons`,
        `Laparoscopic colectomy has an unacceptably high port-site recurrence rate`,
        `Laparoscopic colectomy yields fewer lymph nodes and should be avoided`,
        `Open colectomy has lower postoperative pain and shorter hospital stay`,
      ],
      correctAnswer: 1,
      explanation: `The landmark trials showed that laparoscopic colectomy achieves equivalent survival, recurrence and node yields to open surgery, with less pain, faster return of bowel function and shorter hospital stay, provided the surgeon is trained. No survival superiority was demonstrated. Early fears of port-site recurrence were not borne out, with rates similar to wound recurrence after open surgery. The claim of fewer nodes is false, and open surgery causes more, not less, pain and longer stay.`,
    },
  ],
};

export default article;
