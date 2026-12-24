import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Colorectal Cancer: From Screening to Treatment`,

  overview: `Colorectal cancer (CRC) is the third commonest cancer in the world and the second commonest cause of cancer death. It is also one of the most preventable and most curable solid cancers: almost all sporadic tumours pass through a premalignant polyp stage lasting a decade or more, and a patient whose tumour is removed with clear margins and an adequate lymph node harvest before it has spread has an excellent chance of cure. The tragedy of colorectal cancer in Nigeria and much of West Africa is that this window is usually missed. Our patients commonly present late, often with a palpable mass, anaemia, obstruction or a fixed rectal tumour, after months of rectal bleeding attributed to haemorrhoids, dysentery or "piles" treated with herbal preparations. Nigerian series have repeatedly described a strikingly large proportion of patients under the age of 40–50 years, a predominance of rectal tumours and a higher share of mucinous and signet-ring histology than in Western series.

Every surgeon must therefore be able to do four things well. First, recognise the symptoms and signs early and investigate them properly, beginning with a digital rectal examination that is too often omitted. Second, understand the biology (the adenoma–carcinoma sequence, the serrated pathway and the hereditary syndromes) because it underpins screening, surveillance and the decision about who needs genetic testing. Third, stage the disease accurately with the TNM system, because stage drives every treatment decision. Fourth, perform or coordinate an oncologically sound operation: high vascular ligation, en bloc resection with clear margins, total mesorectal excision for rectal cancer and at least 12 lymph nodes in the specimen, delivered within a multidisciplinary pathway that includes chemotherapy, radiotherapy, stoma care and follow-up.

This lecture moves from definitions and epidemiology, through surgical anatomy and molecular pathogenesis, to hereditary syndromes and screening. It then covers pathology and staging, clinical presentation, investigation and the multidisciplinary approach. Management of colon cancer, rectal cancer, emergency presentations and metastatic disease is treated in detail, followed by adjuvant and neoadjuvant therapy, complications, surveillance, prognosis, special groups and practice in resource-limited settings. Throughout, the aim is the level of understanding expected in the MBBS final examination, with the depth needed for the West African College of Surgeons (WACS) and National Postgraduate Medical College of Nigeria (NPMCN) Part I and Part II examinations.`,

  learningObjectives: [
    `Describe the global and Nigerian epidemiology of colorectal cancer, including the distinctive features of the disease in young Nigerian patients, and list its major risk and protective factors`,
    `Explain the adenoma–carcinoma sequence, the serrated pathway and the chromosomal instability, microsatellite instability and CpG island methylator pathways, and relate them to screening and treatment`,
    `Recognise familial adenomatous polyposis, Lynch syndrome and other hereditary syndromes, and outline their genetic testing, surveillance and prophylactic surgery`,
    `Compare the available screening tests and design an appropriate screening or surveillance plan for average-risk, increased-risk and high-risk individuals`,
    `Stage colorectal cancer with the AJCC/UICC TNM classification and interpret the key pathological features (margins, nodal yield, lymphovascular invasion, tumour deposits, MMR status) that guide adjuvant therapy`,
    `Plan the investigation and multidisciplinary management of colon cancer and rectal cancer, including the principles of complete mesocolic excision, total mesorectal excision and neoadjuvant therapy`,
    `Manage the emergency presentations of colorectal cancer (obstruction, perforation and bleeding) and justify the choice between resection with anastomosis, Hartmann's procedure, defunctioning stoma and stenting`,
    `Outline the management of metastatic disease, standard chemotherapy regimens, postoperative surveillance and the adaptations needed in a resource-limited setting`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Risk Factors`,
      content: `Colorectal cancer is a malignant epithelial tumour arising from the mucosa of the colon or rectum. More than 90% are adenocarcinomas; the remainder include mucinous and signet-ring cell variants of adenocarcinoma, neuroendocrine tumours, squamous and adenosquamous carcinomas, lymphomas and gastrointestinal stromal tumours. Anal canal cancer is a different disease (usually squamous, HPV-related and treated primarily with chemoradiotherapy) and is not covered here.

A carcinoma is defined in the colorectum by invasion through the muscularis mucosae into the submucosa. This is unusual: in most organs any invasion beyond the basement membrane is called carcinoma, but in the colon and rectum the mucosa has few lymphatics, so neoplasia confined to the mucosa (formerly "intramucosal carcinoma" or "carcinoma in situ") has almost no metastatic potential and is classified as high-grade dysplasia or pTis.

The definition of the rectum matters for treatment, because rectal cancer below the peritoneal reflection is treated differently from colon cancer. Definitions have varied, but most current guidance (including the European Society for Medical Oncology and an international consensus) defines a rectal tumour as one whose lower edge lies within 15 cm of the anal verge on rigid sigmoidoscopy, or below the sigmoid take-off on MRI. The rectum is conventionally divided into thirds measured from the anal verge.

| Term | Meaning |
|---|---|
| Adenoma | Benign dysplastic epithelial neoplasm; tubular, tubulovillous or villous |
| Advanced adenoma | Adenoma of 10 mm or more, or with villous component, or with high-grade dysplasia |
| Malignant polyp | Polyp containing carcinoma invading the submucosa (pT1) |
| Synchronous tumour | Second primary present at the time of diagnosis (about 3–5% of patients) |
| Metachronous tumour | New primary arising after treatment of the first |
| Low rectal cancer | Lower edge within about 5 cm of the anal verge, or at or below the levators on MRI |
| Circumferential resection margin (CRM) | Shortest distance from tumour to the non-peritonealised surgical margin; involved if 1 mm or less |
| Early-onset CRC | Colorectal cancer diagnosed before 50 years of age |`,
      subsections: [
        {
          title: `Global and Nigerian epidemiology`,
          content: `Global estimates from GLOBOCAN put the annual burden at about 1.9 million new cases and more than 900,000 deaths, making colorectal cancer the third commonest cancer and the second leading cause of cancer death worldwide. Incidence is highest in high-income countries of Europe, North America, Australasia and East Asia, and is rising rapidly in countries undergoing economic transition as diets and lifestyles change. In several high-income countries overall incidence has fallen among older adults, largely through screening and polypectomy, while incidence in adults under 50 has risen steadily, which led the United States Preventive Services Task Force (USPSTF) to lower the starting age for screening to 45 years in 2021.

In sub-Saharan Africa the recorded incidence is lower, but registry coverage is incomplete and diagnostic access is limited, so the true burden is underestimated. Nigerian hospital-based series and cancer registry reports consistently show that colorectal cancer is among the commonest gastrointestinal cancers seen, that the number of cases is rising, and that patients present late. Three features recur in Nigerian and other West African series: a large proportion of patients below 40–50 years of age, a predominance of rectal over colonic tumours, and a relatively high proportion of mucinous and signet-ring histology. Whether this reflects true biological difference, the young age structure of the population, or referral and survival bias is not settled, and it should be described as an observed pattern rather than an established fact.`,
        },
        {
          title: `Modifiable and non-modifiable risk factors`,
          content: `| Category | Factor | Comment |
|---|---|---|
| Non-modifiable | Age | Risk rises steeply after 50 years, though early-onset disease is increasing |
| Non-modifiable | Family history | One first-degree relative roughly doubles risk; more if diagnosed young |
| Non-modifiable | Hereditary syndromes | FAP, Lynch syndrome, MUTYH-associated polyposis, hamartomatous syndromes |
| Non-modifiable | Inflammatory bowel disease | Extensive ulcerative colitis and Crohn's colitis of long duration; primary sclerosing cholangitis adds risk |
| Non-modifiable | Previous adenoma or CRC | Risk of metachronous neoplasia |
| Modifiable | Red and processed meat | Classified by IARC as probable and definite carcinogens respectively |
| Modifiable | Low fibre, low fruit and vegetable intake | Associated with higher risk |
| Modifiable | Obesity and physical inactivity | Consistent associations, stronger in men |
| Modifiable | Smoking and alcohol | Both increase risk |
| Modifiable | Type 2 diabetes | Associated with higher risk |
| Other | Ureterosigmoidostomy | Carcinoma at the anastomosis many years later |
| Other | Pelvic radiotherapy | Small increase in rectal cancer risk |`,
        },
        {
          title: `Protective factors`,
          content: `Physical activity, dietary fibre, whole grains, calcium and dairy intake are associated with lower risk. Aspirin reduces the incidence of colorectal adenomas and cancer, and in Lynch syndrome carriers the CAPP2 trial showed that aspirin taken for at least two years reduced cancer incidence on long-term follow-up. Aspirin is not recommended for general population chemoprevention in most guidelines because of bleeding risk, but its use in Lynch syndrome is endorsed by several guidelines. The strongest protective intervention of all is removal of adenomas at colonoscopy, which reduces both incidence and mortality.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy Relevant to Resection`,
      content: `The oncological operation for colorectal cancer is a lymphovascular resection: the bowel is removed together with its mesentery, the vascular pedicle is divided at its origin and the lymph nodes that drain the tumour are removed en bloc. The surgeon must therefore know the blood supply, because the lymphatics follow the arteries, and the embryological fascial planes, because the mesentery is a package that can be removed intact.

The colon and rectum derive from the midgut (caecum to the junction of the proximal two-thirds and distal third of the transverse colon) and the hindgut (distal third of the transverse colon to the upper anal canal). The midgut is supplied by the superior mesenteric artery (SMA) through the ileocolic, right colic (inconstant) and middle colic arteries. The hindgut is supplied by the inferior mesenteric artery (IMA) through the left colic, sigmoid and superior rectal arteries. The marginal artery (of Drummond) links these territories along the mesenteric border; the splenic flexure (Griffiths' point) and the rectosigmoid junction (Sudeck's point) are classic watershed areas.

Lymph nodes are arranged in four tiers: epicolic (on the bowel wall), paracolic (along the marginal artery), intermediate (along the named vessels) and principal or central nodes (at the origin of the named vessels from the SMA or IMA). Lymphatic spread is usually orderly but skip metastases occur, which is the rationale for high (central) ligation.`,
      subsections: [
        {
          title: `The rectum, mesorectum and pelvic nerves`,
          content: `The rectum is about 12–15 cm long and begins at the rectosigmoid junction, where the taeniae coli splay out (classically at the level of the third sacral vertebra, although surgeons often take the sacral promontory as the landmark). It ends at the anorectal junction at the level of the puborectalis sling. The upper third is covered by peritoneum anteriorly and laterally, the middle third anteriorly only, and the lower third is extraperitoneal.

The mesorectum is the fatty envelope surrounding the rectum posteriorly and laterally, containing the superior rectal vessels, lymphatics and lymph nodes. It is enclosed by the mesorectal (visceral) fascia. Behind it lies the presacral (parietal) fascia over the presacral venous plexus; between the two lies the avascular "holy plane" described by Heald, which is the plane of total mesorectal excision. Anteriorly, Denonvilliers' fascia separates the rectum from the prostate and seminal vesicles in men and the rectovaginal septum lies in front in women. The mesorectum tapers towards the pelvic floor, so low rectal tumours lie close to the surgical margin and the levator ani.

The pelvic autonomic nerves are at risk during rectal surgery. The superior hypogastric plexus lies over the aortic bifurcation and is endangered during high ligation of the IMA; injury causes ejaculatory dysfunction. The hypogastric nerves (sympathetic) run down on each side posterolaterally, close to the mesorectal fascia, and their injury also causes ejaculatory failure and impaired bladder storage. They join the inferior hypogastric (pelvic) plexus on the pelvic side wall, which also receives parasympathetic input from the pelvic splanchnic nerves (S2–S4); injury to the pelvic splanchnic nerves, the plexus or the neurovascular bundles anterolateral to the rectum causes erectile dysfunction and bladder atony with retention. Careful dissection in the correct plane preserves them.`,
        },
        {
          title: `Venous drainage and the pattern of metastasis`,
          content: `The colon and upper rectum drain through the portal venous system, so the liver is the first and commonest site of haematogenous metastasis. The middle and lower rectum also drain through the middle and inferior rectal veins into the internal iliac veins and the systemic circulation, so low rectal cancer can metastasise to the lungs without liver involvement. Low rectal tumours also spread to lateral pelvic (internal iliac and obturator) nodes, and tumours invading the anal canal may spread to inguinal nodes. These patterns explain why staging always includes the chest and why lateral pelvic nodes are assessed on MRI in low rectal cancer.`,
        },
      ],
    },
    {
      title: `Pathogenesis and Hereditary Syndromes`,
      content: `Most colorectal cancers develop over 10–15 years through a stepwise accumulation of genetic and epigenetic changes in the colonic epithelium. This long latent phase, during which a visible and removable precursor lesion exists, is the biological basis of screening. Three overlapping molecular pathways are recognised, and they have direct clinical consequences.`,
      subsections: [
        {
          title: `The adenoma–carcinoma sequence (CIN pathway)`,
          content: `The classic model, described by Vogelstein and Fearon, accounts for most sporadic cancers and for familial adenomatous polyposis. It is driven by chromosomal instability (CIN): tumours are aneuploid with gains and losses of chromosome arms.

1. Loss of function of the APC tumour suppressor gene (chromosome 5q) is the initiating event; it activates the Wnt/beta-catenin pathway and produces aberrant crypt foci and early adenomas.
2. Activating mutation of KRAS promotes growth of the adenoma.
3. Loss of chromosome 18q (including SMAD4) occurs in larger, more dysplastic adenomas.
4. Loss of function of TP53 (chromosome 17p) marks the transition to invasive carcinoma.

The risk that an adenoma contains or will become carcinoma rises with size (especially above 10 mm), villous architecture and high-grade dysplasia. Most adenomas never become cancers, but almost all sporadic cancers on this pathway arise from adenomas.`,
        },
        {
          title: `Microsatellite instability (MSI pathway)`,
          content: `About 15% of colorectal cancers show microsatellite instability: failure of the DNA mismatch repair (MMR) system causes errors to accumulate in short repetitive DNA sequences (microsatellites). The MMR proteins are MLH1, MSH2, MSH6 and PMS2. Deficient MMR (dMMR) arises in two ways:

- germline mutation of an MMR gene (Lynch syndrome), with a second somatic "hit" in the tumour; this accounts for about 3% of all CRC
- sporadic silencing of MLH1 by promoter hypermethylation, usually in older women with right-sided tumours, often with a BRAF V600E mutation

MSI-high tumours are typically right-sided, poorly differentiated or mucinous, with prominent tumour-infiltrating lymphocytes and a Crohn's-like lymphoid reaction. They have a better stage-for-stage prognosis in early disease, gain little benefit from fluorouracil alone in stage II disease, and respond strikingly to immune checkpoint inhibitors because their many mutations generate neoantigens.`,
        },
        {
          title: `The serrated pathway and CIMP`,
          content: `Up to a quarter or more of colorectal cancers arise from serrated precursors rather than conventional adenomas. Sessile serrated lesions (formerly sessile serrated adenomas or polyps) are flat, pale, mucus-capped, mostly right-sided and easily missed at colonoscopy. They usually carry a BRAF V600E mutation and show the CpG island methylator phenotype (CIMP), in which widespread promoter hypermethylation silences tumour suppressor genes, including MLH1 in some cases. Traditional serrated adenomas are rarer and usually left-sided, often with KRAS mutations. The serrated pathway is thought to explain many "interval cancers" that appear between colonoscopies, which is why high-quality bowel preparation and careful inspection of the right colon matter.`,
        },
        {
          title: `Clinical relevance of molecular markers`,
          content: `| Marker | How tested | Clinical use |
|---|---|---|
| MMR protein status / MSI | Immunohistochemistry for four proteins, or PCR | Screen every new CRC for Lynch syndrome; stage II adjuvant decisions; immunotherapy in metastatic and locally advanced disease |
| RAS (KRAS and NRAS) | Tumour DNA sequencing | Any RAS mutation predicts no benefit from anti-EGFR antibodies (cetuximab, panitumumab) |
| BRAF V600E | Sequencing or IHC | Poor prognosis in metastatic disease; targetable with encorafenib plus cetuximab; in an MLH1-deficient tumour it points to a sporadic rather than Lynch cause |
| HER2 amplification | IHC or in situ hybridisation | Targetable in a small subset of RAS wild-type metastatic disease |
| CEA | Serum | Prognosis and surveillance; not a screening or diagnostic test |`,
        },
        {
          title: `Hereditary syndromes: an overview`,
          content: `About 5% of colorectal cancers arise in a recognisable hereditary syndrome, and a larger proportion (perhaps 20–30%) occur in people with a family history that does not fit a defined syndrome. Recognising a syndrome changes management for the patient (extent of surgery, surveillance of other organs) and for the family (predictive testing and surveillance of carriers). Clues include young age at diagnosis, multiple primary cancers, many polyps and a strong family history.`,
        },
        {
          title: `Familial adenomatous polyposis (FAP)`,
          content: `FAP is an autosomal dominant condition caused by germline mutation of the APC gene on chromosome 5q21; about a quarter of cases arise from new mutations with no family history. Hundreds to thousands of adenomas develop from adolescence, and colorectal cancer is virtually certain, typically by the fourth or fifth decade, without prophylactic surgery. Attenuated FAP produces fewer (usually 10–100) adenomas with later onset.

Extracolonic manifestations include duodenal and periampullary adenomas (duodenal cancer is the leading cause of cancer death after colectomy), desmoid tumours (a major cause of morbidity and death, often provoked by surgery), fundic gland polyps, osteomas, epidermoid cysts, dental abnormalities, congenital hypertrophy of the retinal pigment epithelium (CHRPE), papillary thyroid cancer and hepatoblastoma in childhood. Gardner syndrome describes FAP with prominent osteomas and soft tissue tumours; Turcot syndrome describes polyposis with brain tumours (medulloblastoma in FAP).

At-risk children of affected parents are offered predictive genetic testing and, if positive or untested, annual flexible sigmoidoscopy or colonoscopy from 12–14 years of age (some guidelines say from 10–12 years). Upper gastrointestinal endoscopy with a side-viewing duodenoscope begins at about 25 years and is repeated according to the Spigelman stage of duodenal polyposis.

Prophylactic surgery is usually performed in the late teens or early twenties, timed around education and the polyp burden:

| Operation | Suitable for | Main drawback |
|---|---|---|
| Total colectomy with ileorectal anastomosis (IRA) | Relative rectal sparing (few rectal polyps), attenuated FAP, desire to avoid pelvic dissection | Lifelong rectal surveillance; residual rectal cancer risk |
| Restorative proctocolectomy with ileal pouch–anal anastomosis (IPAA) | Many rectal polyps, or rectal cancer risk high | Pelvic dissection; possible fertility and sexual effects; pouch surveillance still needed |
| Panproctocolectomy with end ileostomy | Low rectal cancer, poor sphincter function, or pouch not possible | Permanent stoma |`,
        },
        {
          title: `Lynch syndrome`,
          content: `Lynch syndrome (formerly hereditary non-polyposis colorectal cancer, HNPCC) is the commonest hereditary CRC syndrome. It is autosomal dominant and caused by a germline mutation in one of the MMR genes (MLH1, MSH2, MSH6, PMS2) or deletion of EPCAM, which silences MSH2. Patients develop relatively few adenomas, but these progress rapidly to carcinoma ("accelerated carcinogenesis"), so cancers appear at a younger age, often in the right colon, and synchronous and metachronous tumours are common. Lifetime cancer risks vary widely by gene, being highest for MLH1 and MSH2 carriers.

Extracolonic cancers include endometrial cancer (the commonest cancer in women with Lynch syndrome), ovarian, gastric, small bowel, pancreatic, hepatobiliary, upper urinary tract urothelial, brain (glioblastoma, Turcot variant) and sebaceous skin tumours (Muir–Torre variant).

Clinical criteria (Amsterdam II, the "3–2–1 rule": three relatives with a Lynch-associated cancer, one a first-degree relative of the other two, across two successive generations, at least one diagnosed before 50, with FAP excluded) and the revised Bethesda guidelines were used historically to select patients for testing, but they miss many carriers. Current guidelines (including NICE DG27) recommend universal testing of every new colorectal cancer by MMR immunohistochemistry or MSI testing. A tumour with loss of MLH1 and PMS2 is then tested for BRAF V600E or MLH1 promoter methylation; if either is present, the cause is sporadic, and if absent, germline testing follows.

Carriers are offered colonoscopy every 1–2 years, starting at 20–25 years for MLH1 and MSH2 carriers (later for MSH6 and PMS2, according to guideline), aspirin chemoprevention, and discussion of risk-reducing hysterectomy and bilateral salpingo-oophorectomy once childbearing is complete. When a Lynch carrier develops colon cancer, an extended (subtotal) colectomy with ileorectal anastomosis may be offered to reduce metachronous cancer risk, balanced against bowel function and the patient's wishes.`,
        },
        {
          title: `Other polyposis syndromes`,
          content: `| Syndrome | Inheritance and gene | Key features |
|---|---|---|
| MUTYH-associated polyposis | Autosomal recessive, MUTYH | Attenuated adenomatous polyposis; siblings rather than parents affected |
| Peutz–Jeghers syndrome | Autosomal dominant, STK11 | Hamartomatous polyps, small bowel intussusception, perioral pigmentation, breast and pancreatic cancer risk |
| Juvenile polyposis syndrome | Autosomal dominant, SMAD4 or BMPR1A | Multiple juvenile polyps, rectal bleeding in childhood; SMAD4 overlaps with hereditary haemorrhagic telangiectasia |
| PTEN hamartoma tumour syndrome (Cowden) | Autosomal dominant, PTEN | Hamartomas, breast, thyroid and endometrial cancer |
| Serrated polyposis syndrome | Usually no single gene identified | Multiple serrated lesions proximal to the rectum; raised CRC risk |`,
        },
      ],
    },
    {
      title: `Screening and Surveillance`,
      content: `Screening is the testing of asymptomatic people to detect cancer early or to find and remove premalignant polyps. Colorectal cancer fulfils the Wilson and Jungner criteria well: it is common and serious, it has a long detectable preclinical phase, effective tests and treatments exist, and randomised trials of faecal occult blood testing and flexible sigmoidoscopy have shown reductions in CRC mortality. The guaiac faecal occult blood trials from Minnesota, Nottingham and Funen showed mortality reductions, and once-only flexible sigmoidoscopy trials (UK, Norway, Italy and the United States PLCO trial) reduced both incidence and mortality.

Screening must be distinguished from the investigation of symptoms. A patient with rectal bleeding, change in bowel habit or iron-deficiency anaemia is not a screening candidate; they need diagnostic investigation, usually colonoscopy.`,
      subsections: [
        {
          title: `Screening tests compared`,
          content: `| Test | Interval (average risk) | Advantages | Disadvantages |
|---|---|---|---|
| Faecal immunochemical test (FIT) | Every 1–2 years | Non-invasive, cheap, specific for human haemoglobin, no dietary restriction, quantitative thresholds | Misses many advanced adenomas; positive result needs colonoscopy |
| Guaiac FOBT | Every 1–2 years | Cheap; proven in trials | Lower sensitivity; false positives with meat and some vegetables; largely replaced by FIT |
| Multitarget stool DNA with FIT | Every 1–3 years | Higher sensitivity for cancer than FIT | More false positives, expensive, not widely available |
| Flexible sigmoidoscopy | Every 5 years (or once-only in some programmes) | Proven mortality reduction for distal cancers | Misses proximal lesions; enema preparation |
| CT colonography | Every 5 years | Whole colon, no sedation | Radiation, needs preparation, flat lesions missed, colonoscopy needed for polyps |
| Colonoscopy | Every 10 years | Diagnostic and therapeutic; gold standard | Invasive, needs full preparation and sedation; perforation about 1 in 1000 or fewer; operator dependent |`,
        },
        {
          title: `Who to screen and when`,
          content: `For average-risk adults, the USPSTF (2021) recommends screening from 45 to 75 years, with individual decisions between 76 and 85 years of age. The UK programme offers FIT every two years from 50 to 74 years in England, and many European programmes use FIT from 50 years. Guidelines differ in starting age and preferred test, and none is "wrong"; the best test is the one the population will actually complete.

Increased-risk groups need colonoscopy rather than stool tests:

- one first-degree relative diagnosed before 60 years, or two or more first-degree relatives at any age: colonoscopy from 40 years (or 10 years before the youngest affected relative), repeated every five years in United States guidance; UK guidance (BSG/ACPGBI/UKCGG 2019) is somewhat different, so follow local policy
- extensive ulcerative colitis or Crohn's colitis: surveillance colonoscopy from about eight years after symptom onset, interval by risk, ideally with chromoendoscopy
- Lynch syndrome and FAP: as described in the previous section

Nigeria has no organised population screening programme. Opportunistic screening with FIT, and prompt colonoscopy for those with symptoms or a positive test, are the practical priorities. Given the young age of many Nigerian patients, the most useful message for clinicians is not about screening at all: any adult with rectal bleeding or change in bowel habit deserves a rectal examination and endoscopy, whatever their age.`,
        },
        {
          title: `Polyps found at colonoscopy`,
          content: `Polyps are removed and retrieved for histology. Pedunculated polyps are snared with diathermy; sessile lesions over 20 mm are removed by endoscopic mucosal resection (EMR) or endoscopic submucosal dissection (ESD) in expert hands, and the site tattooed if surgery may be needed. Surveillance intervals after polypectomy depend on the number, size and histology of polyps (UK BSG 2020 and US Multi-Society Task Force 2020 guidelines); a patient with one or two small tubular adenomas needs little or no extra surveillance, whereas one with many or advanced adenomas needs colonoscopy at about three years.

A malignant polyp (pT1) can sometimes be cured by polypectomy alone. Features that favour endoscopic cure are a clear resection margin (more than 1 mm), well or moderately differentiated tumour, no lymphovascular invasion, no high-grade tumour budding and, for sessile lesions, shallow submucosal invasion. Haggitt levels (for pedunculated polyps, level 1–4 according to depth into the head, neck, stalk and beyond) and Kikuchi levels (sm1–sm3, the depth of submucosal invasion in sessile lesions) describe the risk of nodal metastasis, which is substantial for Haggitt level 4 and Kikuchi sm3. When unfavourable features are present, formal oncological resection is advised.`,
        },
      ],
    },
    {
      title: `Pathology, Grading and Staging`,
      content: `Macroscopically, colorectal cancers are exophytic (polypoid, cauliflower-like, typical of the caecum and right colon), ulcerative (raised everted edges, the commonest form in the rectum), annular (circumferential "apple-core" stricture, typical of the left colon) or diffusely infiltrative (linitis plastica-like, often signet-ring). Tumour distribution in Western series is roughly a third in the rectum, a third in the sigmoid and descending colon and a third proximal; right-sided tumours are increasing in older patients.

Microscopically, most are adenocarcinomas of no special type. Mucinous adenocarcinoma has more than 50% extracellular mucin and signet-ring cell carcinoma more than 50% signet-ring cells; both are commoner in young patients and in Nigerian series. Grading is now two-tiered (low grade, which includes well and moderately differentiated, and high grade, poorly differentiated). The pathology report should include tumour type and grade, depth of invasion, margins (proximal, distal and circumferential), number of nodes examined and involved, tumour deposits, lymphovascular and perineural invasion, tumour budding, MMR status and, for rectal cancer, the quality of the mesorectal excision and tumour regression grade after neoadjuvant therapy.`,
      subsections: [
        {
          title: `TNM classification (AJCC 8th / UICC 8th)`,
          content: `| Category | Definition |
|---|---|
| Tis | Intramucosal carcinoma (invasion of lamina propria, not through muscularis mucosae) |
| T1 | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades through muscularis propria into pericolorectal tissues |
| T4a | Penetrates the visceral peritoneum |
| T4b | Directly invades or adheres to other organs or structures |
| N0 | No regional lymph node metastasis |
| N1a | One regional node involved |
| N1b | Two or three regional nodes involved |
| N1c | No nodes involved, but tumour deposits in subserosa, mesentery or non-peritonealised tissue |
| N2a | Four to six regional nodes involved |
| N2b | Seven or more regional nodes involved |
| M1a | Metastasis to one organ or site, without peritoneal metastasis |
| M1b | Metastasis to two or more sites, without peritoneal metastasis |
| M1c | Peritoneal metastasis, with or without other organ involvement |`,
        },
        {
          title: `Stage grouping and the Dukes legacy`,
          content: `| Stage | TNM | Approximate Dukes equivalent |
|---|---|---|
| 0 | Tis N0 M0 | Not applicable |
| I | T1–T2 N0 M0 | A |
| IIA | T3 N0 M0 | B |
| IIB | T4a N0 M0 | B |
| IIC | T4b N0 M0 | B |
| IIIA | T1–T2 N1/N1c M0, or T1 N2a M0 | C |
| IIIB | T3–T4a N1/N1c, T2–T3 N2a, or T1–T2 N2b, all M0 | C |
| IIIC | T4a N2a, T3–T4a N2b, or T4b N1–N2, all M0 | C |
| IVA | Any T, any N, M1a | D (added by Turnbull) |
| IVB | Any T, any N, M1b | D |
| IVC | Any T, any N, M1c | D |

Dukes' original classification (1932) was for rectal cancer: A confined to the bowel wall, B through the wall without nodal involvement, C nodal involvement. Stage D (distant metastasis) was added later. Examiners still ask about Dukes, but TNM is the standard for treatment decisions.

The prefix y indicates staging after neoadjuvant therapy (ypTNM), c clinical staging, p pathological staging and r recurrent tumour. Note that T4 node-negative disease (stage IIB and IIC) carries a worse prognosis than some stage IIIA disease, which is why stage II is not a single risk group.`,
        },
        {
          title: `Why at least 12 lymph nodes?`,
          content: `The number of nodes examined is a marker of the quality of both the surgery and the pathology. If too few nodes are examined, node-positive patients are understaged as stage II and denied adjuvant chemotherapy ("stage migration"). International standards (AJCC, NCCN, ESMO, Royal College of Pathologists) recommend examination of at least 12 nodes, and fewer than 12 nodes is listed as a high-risk feature in stage II colon cancer. After neoadjuvant chemoradiotherapy for rectal cancer, fewer nodes are found even with good surgery, so a lower yield does not by itself indicate poor surgery in that setting.`,
        },
      ],
    },
    {
      title: `Clinical Features and Investigation`,
      content: `Symptoms depend on the site of the tumour, its size and whether it has spread. Many early cancers are asymptomatic, which is why screening matters. In Nigerian practice the commonest presenting symptoms of rectal cancer are rectal bleeding, tenesmus and change in bowel habit, often with a duration of many months before the first specialist visit.

| Feature | Right colon (caecum, ascending) | Left colon (descending, sigmoid) | Rectum |
|---|---|---|---|
| Typical growth | Exophytic, bulky | Annular, stenosing | Ulcerating |
| Main symptoms | Fatigue and breathlessness from iron-deficiency anaemia, weight loss, right iliac fossa mass, vague pain | Change in bowel habit, colicky pain, blood mixed with stool, obstruction | Fresh bleeding, tenesmus, mucus, sense of incomplete evacuation, narrow stools |
| Obstruction | Late (liquid faeces, wide lumen) | Common and earlier | Possible with large tumours |
| Examination | Mass, pallor | Mass, distension | Palpable on digital rectal examination in low and many mid rectal tumours |

Signs of advanced disease include hepatomegaly, ascites, jaundice, a palpable left supraclavicular node (Virchow's node), a Sister Mary Joseph umbilical nodule, a "rectal shelf" of Blumer from peritoneal deposits in the pouch of Douglas, and fistula to bladder (pneumaturia, faecaluria) or vagina. Local invasion of the sacral plexus causes severe perineal or sciatic pain. Streptococcus gallolyticus (formerly S. bovis) bacteraemia or endocarditis and Clostridium septicum infection are associated with colorectal neoplasia and should prompt colonoscopy.`,
      subsections: [
        {
          title: `Differential diagnosis`,
          content: `| Condition | Points of distinction |
|---|---|
| Haemorrhoids | Bright red blood on the paper or dripping, no change in bowel habit; but they are common and coexist with cancer, so they never explain bleeding without endoscopy in an adult with risk features |
| Amoebic colitis and amoeboma | Bloody diarrhoea, tender caecal mass; can mimic carcinoma on imaging and colonoscopy; biopsy and stool microscopy |
| Ileocaecal tuberculosis | Right iliac fossa mass, fever, weight loss, ascites; common in our setting; biopsy, histology and culture |
| Diverticular disease | Left-sided pain, stricture on imaging; colonoscopy and biopsy needed to exclude cancer |
| Inflammatory bowel disease | Younger patients, bloody diarrhoea, extraintestinal features |
| Appendix mass or abscess | Short history, fever, tenderness; in older patients a caecal cancer must be excluded |
| Lymphoma | Bulky mass, B symptoms; biopsy with immunohistochemistry |
| Solitary rectal ulcer | Young patients, straining; biopsy shows fibromuscular obliteration of the lamina propria |
| Schistosomal polyps | Endemic areas; biopsy shows ova |`,
        },
        {
          title: `Bedside assessment and aims`,
          content: `The investigation of suspected colorectal cancer has three aims: to make the tissue diagnosis, to stage the disease and to assess the patient's fitness for treatment. It begins at the bedside: a digital rectal examination detects most low and mid rectal tumours and documents their distance from the anal verge, mobility (mobile, tethered or fixed), circumferential extent and relationship to the sphincters and prostate or vagina. Rigid or flexible sigmoidoscopy in clinic allows immediate biopsy.`,
        },
        {
          title: `Diagnosis`,
          content: `Colonoscopy is the investigation of choice. It visualises the whole colon, allows biopsy of the primary, detects synchronous cancers (about 3–5%) and polyps, and allows tattooing of small lesions to help localisation at laparoscopy. If the tumour is obstructing and the scope cannot pass, the proximal colon is imaged by CT colonography preoperatively, or a colonoscopy is performed within 3–6 months after resection.

CT colonography is a good alternative when colonoscopy is incomplete, unavailable or unsafe, especially in frail patients. Double-contrast barium enema showing an "apple-core" stricture is now obsolete in well-resourced centres but may still be the only option in some settings; any abnormality still needs tissue confirmation.`,
        },
        {
          title: `Staging investigations`,
          content: `| Investigation | Purpose | Interpretation points |
|---|---|---|
| CT chest, abdomen and pelvis with contrast | Distant metastases (liver, lung, peritoneum), local extent of colon cancer, complications | Standard for all; indeterminate small lung nodules are common and need interval review rather than assumption |
| MRI pelvis (high resolution) | Local staging of rectal cancer | Reports T stage, depth of extramural spread in mm, distance to the mesorectal fascia (involved if 1 mm or less; some guidelines call 1–2 mm threatened), extramural venous invasion (EMVI), nodes, lateral nodes and tumour height |
| Endorectal ultrasound | Early rectal tumours (T1 versus T2) considered for local excision | Operator dependent; poor for bulky or stenosing tumours |
| MRI liver with hepatocyte-specific contrast | Characterising indeterminate liver lesions and planning liver resection | More sensitive than CT for small metastases |
| PET-CT | Selected cases: equivocal metastases, rising CEA with negative CT, before major metastasectomy | Not routine for staging |`,
        },
        {
          title: `Blood tests and fitness assessment`,
          content: `Baseline tests are full blood count (iron-deficiency anaemia), electrolytes, urea and creatinine (dehydration, obstructive uropathy), liver function tests and serum carcinoembryonic antigen (CEA). CEA is not a diagnostic test: it is raised in smokers and in benign conditions such as hepatitis, pancreatitis and inflammatory bowel disease, and it is normal in many cancers. Its value is as a baseline for surveillance (a preoperative CEA that falls to normal after resection and later rises suggests recurrence) and as a prognostic factor; a preoperative CEA above 5 ng/mL carries a worse prognosis.

Fitness is assessed by history, functional capacity, comorbidity, nutritional status, ECG and, where indicated, echocardiography or cardiopulmonary exercise testing. Older patients should have a frailty assessment. Preoperative anaemia should be corrected, preferably with intravenous iron when there is time, rather than relying on transfusion.`,
        },
        {
          title: `The multidisciplinary team (MDT)`,
          content: `Every patient should be discussed by a colorectal MDT including surgeons, radiologists, pathologists, medical and clinical oncologists, specialist nurses (including stoma care) and, where relevant, hepatobiliary and thoracic surgeons. The MDT reviews imaging and pathology together and makes treatment recommendations before surgery for rectal cancer and after surgery for colon cancer. In our setting, the MDT may be small and partly virtual, but the principle of joint decision-making before irreversible treatment remains essential, especially for rectal cancer, where omitting preoperative MRI and neoadjuvant therapy cannot be corrected afterwards.`,
        },
      ],
    },
    {
      title: `Surgical Management of Colon Cancer`,
      content: `Surgery is the only curative treatment for non-metastatic colon cancer. The principles are the same whatever the operation: adequate longitudinal margins (at least 5 cm, usually far more because the resection is defined by the vascular territory), division of the main feeding vessels at their origin, en bloc removal of the mesentery with its lymph nodes, en bloc resection of any adherent organ (adhesion may be malignant, and separating it risks tumour spillage and a positive margin), minimal handling of the tumour, and a well-vascularised tension-free anastomosis.`,
      subsections: [
        {
          title: `Choice of operation by tumour site`,
          content: `| Tumour site | Operation | Vessels ligated |
|---|---|---|
| Caecum, ascending colon | Right hemicolectomy | Ileocolic, right colic (if present), right branch of middle colic |
| Hepatic flexure | Extended right hemicolectomy, or right hemicolectomy with the middle colic divided at its origin | Ileocolic and middle colic at origin |
| Transverse colon (proximal or mid) | Extended right hemicolectomy | As above plus middle colic at origin |
| Splenic flexure | Extended right or left hemicolectomy, or segmental splenic flexure resection | Middle colic and/or left colic at origin |
| Descending colon | Left hemicolectomy | Left colic, or IMA |
| Sigmoid colon | Sigmoid colectomy or high anterior resection | IMA or superior rectal artery and sigmoid branches |
| Synchronous tumours in separate segments, or Lynch syndrome | Subtotal colectomy with ileorectal anastomosis | Multiple pedicles |`,
        },
        {
          title: `Complete mesocolic excision`,
          content: `Complete mesocolic excision (CME) with central vascular ligation, popularised by Hohenberger, applies the TME principle to the colon: sharp dissection in the embryological plane between the mesocolic fascia and the retroperitoneum keeps the mesocolon intact, and the vessels are divided at their origin from the SMA or IMA. It yields more lymph nodes and observational data suggest better local control and survival, although randomised evidence is limited and it carries a higher risk of injury to the superior mesenteric vein and its tributaries. The minimum standard every trainee must achieve is an intact mesocolic specimen with high tie and at least 12 nodes.`,
        },
        {
          title: `Open versus minimally invasive surgery`,
          content: `Laparoscopic colectomy has equivalent oncological outcomes to open surgery for colon cancer, shown in randomised trials such as COST, COLOR and the UK MRC CLASICC trial, with less pain, faster recovery and shorter stay. Robotic surgery offers technical advantages in the pelvis but is costly and its superiority in outcomes is not established. Open surgery remains appropriate and safe where laparoscopic expertise or equipment is lacking, and for bulky T4b tumours requiring multivisceral resection.`,
        },
        {
          title: `Perioperative care and enhanced recovery`,
          content: `Enhanced recovery after surgery (ERAS) programmes reduce complications and length of stay. Core elements are preoperative counselling and stoma site marking, avoidance of prolonged fasting (clear fluids until two hours before anaesthesia, carbohydrate loading where available), correction of anaemia, prophylactic antibiotics at induction (for example cefuroxime 1.5 g IV plus metronidazole 500 mg IV, or per local policy), goal-directed fluids and avoidance of fluid overload, opioid-sparing multimodal analgesia, early removal of drains and catheters, early feeding and early mobilisation.

Venous thromboembolism prophylaxis with low-molecular-weight heparin (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and weight) plus mechanical prophylaxis is given, and extended prophylaxis for 28 days after major abdominal or pelvic cancer surgery is recommended by most guidelines. Many surgeons give oral antibiotics with mechanical bowel preparation before left-sided and rectal resections, which reduces surgical site infection and possibly anastomotic leak; practice varies and guidelines differ, so follow local protocol.`,
        },
      ],
    },
    {
      title: `Surgical Management of Rectal Cancer`,
      content: `Rectal cancer is a different surgical problem from colon cancer. The pelvis is narrow, the margin of clearance around the mesorectum is small, the pelvic nerves and sphincters are at risk, and local recurrence (historically 20–40% after conventional surgery) is a miserable and often incurable outcome. Two developments transformed results: total mesorectal excision, and preoperative MRI selection for neoadjuvant therapy.

Total mesorectal excision (TME), described by Heald in 1982, is sharp dissection under direct vision in the avascular plane between the mesorectal and presacral fasciae, removing the rectum and its entire mesorectum as an intact, shiny, bilobed package. For mid and low tumours the whole mesorectum is removed to the pelvic floor; for upper rectal tumours a partial (tumour-specific) mesorectal excision transects the mesorectum at right angles at least 5 cm below the tumour, without coning. TME with good quality specimens reduced local recurrence to well below 10% in expert series. The pathologist grades the specimen as mesorectal (complete, good), intramesorectal or muscularis propria plane, and the grade predicts local recurrence.

Distal margin: because distal intramural spread rarely exceeds 1 cm, a distal margin of 1 cm (2 cm preferred where achievable) is acceptable for low tumours, and less after good response to neoadjuvant therapy. This "1 cm rule" is what allows sphincter preservation for many low tumours that were once treated by abdominoperineal excision.`,
      subsections: [
        {
          title: `Choice of rectal operation`,
          content: `| Operation | Indication | Key points |
|---|---|---|
| Transanal local excision or TEM/TAMIS | Selected small, well-differentiated cT1 N0 tumours, or after complete clinical response; or frail patients | Full-thickness excision; no nodal staging; completion TME if pathology unfavourable |
| Anterior resection (high or low) with colorectal anastomosis | Upper and mid rectal tumours; low tumours when a clear distal margin can be achieved | Defunctioning loop ileostomy usually for low anastomoses |
| Ultralow anterior resection with coloanal anastomosis | Low tumours above the sphincters | Poorer function; colonic J-pouch or side-to-end anastomosis improves early function |
| Intersphincteric resection | Very low tumours not invading the external sphincter | Selected patients with good sphincters; functional cost is high |
| Abdominoperineal excision (APE) | Tumours invading the sphincters or levators, or where a clear margin cannot be achieved, or poor continence | Permanent end colostomy; extralevator APE (ELAPE) aims to avoid a narrow "waisted" specimen and CRM involvement, although comparative evidence is mixed |
| Hartmann's procedure | Frail patients, or emergency | End colostomy; rectal stump closed |
| Pelvic exenteration | Locally advanced (T4b) or recurrent tumours invading pelvic organs | Specialist centres; R0 resection is the aim |`,
        },
        {
          title: `Neoadjuvant therapy for rectal cancer`,
          content: `Preoperative treatment is given to reduce local recurrence, to shrink tumours that threaten the margin and, increasingly, to treat micrometastatic disease and to allow organ preservation. It is selected on the basis of high-resolution MRI.

| MRI risk group (simplified) | Typical features | Usual approach |
|---|---|---|
| Early | cT1–T2, or early T3 (T3a–b), N0, clear mesorectal fascia, no EMVI | TME surgery alone |
| Intermediate | T3b–c, N1, clear mesorectal fascia, mid or high tumour | Surgery alone in expert centres with high-quality MRI, or short-course radiotherapy, according to MDT and guideline |
| Locally advanced | Threatened or involved mesorectal fascia, T4, N2, EMVI positive, involved lateral nodes, low tumours threatening the sphincters | Long-course chemoradiotherapy or total neoadjuvant therapy, then reassessment and surgery |

The main options are short-course radiotherapy (25 Gy in five fractions over one week), followed either by surgery within a week or by delayed surgery or chemotherapy; and long-course chemoradiotherapy (45–50.4 Gy in 25–28 fractions with concurrent fluoropyrimidine, for example capecitabine 825 mg/m2 orally twice daily on radiotherapy days), followed by surgery after an interval of several weeks. The Swedish Rectal Cancer Trial and the Dutch TME trial showed that preoperative radiotherapy reduces local recurrence, and the German CAO/ARO/AIO-94 trial showed that preoperative chemoradiotherapy gives better local control with less toxicity than postoperative treatment.

Total neoadjuvant therapy (TNT) gives all the systemic chemotherapy before surgery as well as the radiotherapy. The RAPIDO trial (short-course radiotherapy then chemotherapy) and the PRODIGE 23 trial (FOLFIRINOX then chemoradiotherapy) showed fewer distant failures and higher complete response rates than standard chemoradiotherapy, and TNT is now widely used for high-risk tumours. Longer follow-up of RAPIDO showed a higher locoregional failure rate in the short-course TNT arm, so the choice of TNT schedule remains an MDT decision. In the OPRA trial, giving consolidation chemotherapy after chemoradiotherapy allowed about half of patients to keep their rectum at three years with a watch-and-wait approach.

Lateral pelvic lymph nodes are handled differently in East Asia and the West. Japanese practice adds lateral lymph node dissection for low rectal tumours (supported by the JCOG0212 trial), whereas Western practice relies on chemoradiotherapy; enlarged lateral nodes (short axis about 7 mm or more on MRI) that persist after neoadjuvant therapy are increasingly treated with selective lateral dissection.`,
        },
        {
          title: `Watch and wait, and dMMR rectal cancer`,
          content: `About 15–20% of patients have a pathological complete response after chemoradiotherapy, and more after TNT. Patients with a clinical complete response (no tumour on digital examination, endoscopy and MRI) may choose a "watch and wait" strategy with intensive surveillance, pioneered by Habr-Gama in Brazil and supported by the International Watch and Wait Database. About a quarter regrow, mostly within two years, and most regrowths can still be salvaged by surgery, so the strategy is only safe where frequent high-quality MRI and endoscopy are available.

Rectal tumours with deficient MMR are uncommon but respond dramatically to immune checkpoint blockade: in a phase 2 study of dostarlimab, every patient with locally advanced dMMR rectal cancer who completed treatment had a clinical complete response, avoiding radiotherapy and surgery. This is why MMR testing on the diagnostic biopsy is essential before planning rectal cancer treatment.`,
        },
      ],
    },
    {
      title: `Emergency Presentations`,
      content: `A substantial proportion of colorectal cancers present as emergencies, and in Nigerian series this proportion is high because of late presentation. Emergency presentation carries higher operative mortality, more stomas and worse long-term survival than elective surgery. The first priorities are resuscitation, correction of fluid and electrolyte deficits, analgesia, nasogastric decompression when vomiting, urinary catheterisation, antibiotics where there is perforation or sepsis, and CT of the abdomen and pelvis to confirm the diagnosis, identify the site and look for perforation and metastases.`,
      subsections: [
        {
          title: `Large bowel obstruction`,
          content: `Obstruction is the commonest emergency presentation. With a competent ileocaecal valve the obstruction becomes a closed loop and the caecum, as the widest part of the colon (Laplace's law), is at greatest risk of ischaemia and perforation; a caecal diameter above 12 cm with tenderness demands urgent surgery. Pseudo-obstruction and sigmoid volvulus are the important differentials and are distinguished on CT.

Management depends on the site of obstruction, the patient's physiology and the surgeon's experience:

1. For right-sided and transverse colon tumours, right or extended right hemicolectomy with primary ileocolic anastomosis is the standard, because the small bowel end is healthy and leak rates are acceptable. An ileostomy with mucous fistula is reserved for the unstable or severely malnourished patient.
2. For left-sided tumours in a stable patient with healthy bowel, resection with primary anastomosis (with or without on-table colonic lavage and a defunctioning ileostomy) is increasingly preferred by experienced surgeons.
3. Hartmann's procedure (resection, end colostomy and closure of the rectal stump) is safer for the unstable patient, faecal peritonitis, poor tissue or an inexperienced team; many Hartmann's colostomies are never reversed.
4. A defunctioning loop colostomy (transverse or sigmoid proximal to the tumour) is useful for obstructing rectal cancer, allowing staging MRI and neoadjuvant therapy before definitive resection; obstructing rectal cancer should not be resected blind as an emergency.
5. Self-expanding metal stents can relieve left-sided obstruction as a bridge to elective surgery in selected patients, or as palliation in metastatic disease or frail patients; risks include perforation (which may worsen oncological outcome), migration and re-obstruction. ESGE guidance supports stenting as a bridge in selected cases, and the UK CReST trial found similar outcomes with fewer stomas.`,
        },
        {
          title: `Perforation and bleeding`,
          content: `Perforation may occur at the tumour (often with local abscess or contained leak) or proximally in the dilated caecum (with faecal peritonitis). Management is resuscitation, broad-spectrum antibiotics and laparotomy; the tumour is resected whenever feasible, and Hartmann's procedure is usual for left-sided perforation with peritonitis. Perforation at the tumour is a T4a feature with a high risk of peritoneal recurrence and is an indication for adjuvant chemotherapy.

Massive bleeding is uncommon in colorectal cancer, which more often causes chronic occult loss. Persistent haemorrhage is localised by CT angiography or colonoscopy and treated by resection; angiographic embolisation is a temporising measure.`,
        },
      ],
    },
    {
      title: `Systemic Therapy and Metastatic Disease`,
      content: `Adjuvant chemotherapy aims to eradicate micrometastatic disease after complete resection. Fluoropyrimidines (5-fluorouracil with folinic acid, or oral capecitabine) are the backbone, and oxaliplatin adds benefit in stage III disease, as shown in the MOSAIC trial (FOLFOX versus 5-FU/leucovorin) and the NSABP C-07 and XELOXA trials. Treatment should ideally begin within 6–8 weeks of surgery once the patient has recovered.`,
      subsections: [
        {
          title: `Who should receive adjuvant therapy?`,
          content: `| Stage | Recommendation |
|---|---|
| Stage I | No adjuvant therapy |
| Stage II, low risk, or MMR deficient (MSI-H) | Observation; dMMR stage II tumours have good prognosis and do not benefit from fluoropyrimidine alone |
| Stage II, high risk (T4, fewer than 12 nodes, perforation or obstruction, lymphovascular or perineural invasion, poor differentiation in pMMR tumours, close or involved margins) | Discuss adjuvant chemotherapy; fluoropyrimidine alone or with oxaliplatin, especially for T4 |
| Stage III, low risk (T1–T3 and N1) | CAPOX for three months, or FOLFOX for six months (some guidelines accept three) (IDEA collaboration) |
| Stage III, high risk (T4 or N2) | Oxaliplatin-based chemotherapy for six months (or three months CAPOX in selected patients) |
| Older or frail patients | Oxaliplatin adds little benefit over 70 years in some analyses; fluoropyrimidine alone is often chosen |

The IDEA collaboration pooled six trials and showed that three months of CAPOX was non-inferior to six months for low-risk stage III disease, with much less oxaliplatin-induced neuropathy.`,
        },
        {
          title: `Standard regimens and toxicity`,
          content: `| Regimen | Usual doses | Cycle |
|---|---|---|
| Modified FOLFOX6 | Oxaliplatin 85 mg/m2 IV over 2 hours, leucovorin 400 mg/m2 IV, 5-FU 400 mg/m2 IV bolus then 2400 mg/m2 IV infusion over 46 hours | Every 2 weeks |
| CAPOX (XELOX) | Oxaliplatin 130 mg/m2 IV on day 1, capecitabine 1000 mg/m2 orally twice daily on days 1–14 | Every 3 weeks |
| Capecitabine alone | 1250 mg/m2 orally twice daily on days 1–14 | Every 3 weeks |

Oncologists adjust these doses for renal function, performance status and toxicity, so check current local protocols before prescribing. Main toxicities are cumulative sensory peripheral neuropathy and cold-induced dysaesthesia from oxaliplatin, palmar–plantar erythrodysaesthesia (hand–foot syndrome), diarrhoea and mucositis from fluoropyrimidines, and myelosuppression. Patients with dihydropyrimidine dehydrogenase (DPD) deficiency can develop life-threatening fluoropyrimidine toxicity; European regulators recommend DPD testing before starting treatment where available. In a resource-limited setting CAPOX is often preferred because it avoids infusion pumps and central venous access.`,
        },
        {
          title: `Metastatic disease: the approach`,
          content: `About a fifth of patients have metastases at diagnosis, and many more develop them later. Metastatic colorectal cancer is not uniformly incurable: selected patients with liver or lung metastases that can be completely resected achieve five-year survival rates of around 40% or more in surgical series, and some are cured. Management is therefore decided by an MDT that includes a hepatobiliary surgeon, and the key question is whether the disease is resectable now, potentially resectable after chemotherapy, or never resectable.`,
        },
        {
          title: `Liver and lung metastases`,
          content: `Liver metastases are resectable if all disease can be removed with clear margins while leaving an adequate future liver remnant (usually at least 20–30% of total liver volume in a normal liver, more after heavy chemotherapy or in a diseased liver) with its own inflow, outflow and biliary drainage. Number and size are no longer absolute contraindications. Strategies to make more patients resectable include conversion chemotherapy, portal vein embolisation, two-stage hepatectomy and ablation (radiofrequency or microwave) for small lesions. For synchronous metastases the primary and liver may be resected simultaneously, the primary first (classic approach) or the liver first (especially when the primary is asymptomatic rectal cancer awaiting radiotherapy). Perioperative FOLFOX improved progression-free survival in the EORTC 40983 trial.

Isolated lung metastases may be resected or treated with stereotactic radiotherapy in selected patients.`,
        },
        {
          title: `Peritoneal metastases`,
          content: `Peritoneal disease carries a worse prognosis than other metastatic sites (hence M1c). In selected patients with limited disease (assessed by the peritoneal cancer index) and no extra-abdominal spread, cytoreductive surgery in specialist centres improves survival. The PRODIGE 7 trial found that adding oxaliplatin-based hyperthermic intraperitoneal chemotherapy (HIPEC) to cytoreduction gave no overall survival benefit, so HIPEC is not standard for colorectal peritoneal metastases outside trials or specialist protocols.`,
        },
        {
          title: `Palliative systemic therapy`,
          content: `For unresectable disease, systemic therapy prolongs survival from a median of about six months with supportive care alone to around 30 months in modern trials. Choice depends on performance status, tumour sidedness and molecular profile:

- doublet chemotherapy (FOLFOX, CAPOX or FOLFIRI) or triplet (FOLFOXIRI) in fit patients
- bevacizumab (anti-VEGF) can be added regardless of RAS status
- cetuximab or panitumumab (anti-EGFR) only for RAS wild-type tumours, with greatest benefit in left-sided primaries
- pembrolizumab as first-line treatment for MSI-H/dMMR metastatic disease, which was superior to chemotherapy in progression-free survival in KEYNOTE-177
- encorafenib plus cetuximab after first-line treatment for BRAF V600E-mutant tumours (BEACON trial)
- fluoropyrimidine alone, or best supportive care, for frail patients

The asymptomatic primary in a patient with unresectable metastases does not routinely need resection; randomised data (the SYNCHRONOUS and JCOG1007 trials) showed no survival benefit from upfront primary resection, and chemotherapy is started first. Symptomatic primaries (obstruction, bleeding, perforation) are managed by stenting, defunctioning stoma, radiotherapy or resection as appropriate.`,
        },
      ],
    },
    {
      title: `Complications of Treatment`,
      content: `Complications after colorectal surgery are common, and a few are life-threatening. Every trainee must recognise them early, because the commonest preventable cause of death after elective resection is a delayed diagnosis of anastomotic leak.`,
      subsections: [
        {
          title: `Anastomotic leak`,
          content: `Leak rates range from about 1–3% for ileocolic anastomoses to 10% or more for low rectal anastomoses. Risk factors include low anastomosis, male sex and narrow pelvis, malnutrition and hypoalbuminaemia, anaemia, obesity, smoking, steroids, neoadjuvant radiotherapy, prolonged surgery, blood loss, emergency surgery and technical factors (tension, poor blood supply).

Leaks usually present between the third and seventh postoperative days but may occur later. Warning signs are persistent tachycardia, fever, ileus, new atrial fibrillation, confusion, increasing abdominal pain, rising C-reactive protein after the third day, feculent or purulent drain fluid and failure to progress. The diagnosis is confirmed by CT with intravenous and rectal contrast. Management depends on severity: a small contained collection may be drained percutaneously with antibiotics; a leak with generalised peritonitis needs laparotomy, washout and usually takedown of the anastomosis with an end stoma, or defunctioning ileostomy with drainage for a low rectal anastomosis. A defunctioning loop ileostomy after low anterior resection reduces the rate of clinically significant leaks and the need for reoperation, although it does not prevent anastomotic dehiscence itself and carries its own morbidity (dehydration, readmission and the need for closure).

The International Study Group of Rectal Cancer grades leaks as A (no change in management), B (active treatment such as antibiotics or radiological drainage, without relaparotomy) and C (relaparotomy needed), which is a useful framework for audit and for describing management in examinations.`,
        },
        {
          title: `Other surgical complications`,
          content: `| Complication | Comment |
|---|---|
| Surgical site infection | Commonest; reduced by antibiotic prophylaxis, wound protectors, glove change, normothermia and glycaemic control |
| Ileus | Prolonged ileus is often a sign of an intra-abdominal complication |
| Bleeding | Intra-abdominal or anastomotic; presacral venous bleeding during TME is controlled by packing, pressure or thumbtacks |
| Ureteric injury | Left ureter at risk during sigmoid and rectal mobilisation; identify it before ligating the IMA |
| Splenic injury | During splenic flexure mobilisation |
| Venous thromboembolism | Prevented by pharmacological and mechanical prophylaxis, extended after cancer surgery |
| Stoma complications | Retraction, necrosis, parastomal hernia, prolapse, stenosis, high output with dehydration and acute kidney injury after ileostomy |
| Sexual and urinary dysfunction | Pelvic nerve injury during rectal surgery |
| Low anterior resection syndrome (LARS) | Urgency, frequency, clustering and incontinence after sphincter-preserving rectal surgery; scored with the LARS score; managed with diet, loperamide, pelvic floor therapy, transanal irrigation and occasionally a stoma |
| Perineal wound problems | After APE, especially after radiotherapy; flap reconstruction may be used |`,
        },
        {
          title: `Late effects of radiotherapy and chemotherapy`,
          content: `Pelvic radiotherapy may cause radiation proctitis, bowel dysfunction, sexual dysfunction, infertility and premature menopause, insufficiency fractures of the sacrum and pelvis, and a small risk of second cancers. Fertility preservation (sperm banking or oocyte cryopreservation, ovarian transposition) should be discussed with young patients before treatment. Oxaliplatin neuropathy may be permanent in some patients and is a common reason to stop treatment early.`,
        },
      ],
    },
    {
      title: `Surveillance and Prognosis`,
      content: `After curative treatment, surveillance aims to detect resectable recurrence and metachronous tumours while the patient is still fit for further surgery. The FACS trial showed that intensive follow-up with CEA and CT increased the rate of curative surgery for recurrence, although a clear overall survival benefit from intensive follow-up has not been demonstrated. About 80% of recurrences occur within three years of surgery and more than 90% within five years.

A typical schedule (NCCN, ESMO and NICE broadly agree, with minor differences) is:

- clinical review and CEA every 3–6 months for two years, then every six months to five years
- CT of the chest, abdomen and pelvis every 6–12 months for up to five years
- colonoscopy one year after surgery (or within 3–6 months if the colon was not fully examined before surgery), then at three years, then every five years if normal
- for rectal cancer, additional flexible sigmoidoscopy or pelvic MRI may be used to detect local recurrence, and intensive surveillance is mandatory after watch and wait`,
      subsections: [
        {
          title: `Prognostic factors and survival`,
          content: `Stage is the dominant prognostic factor. United States SEER data report five-year relative survival of around 90% for localised disease, around 70% for regional (node-positive) disease and around 15% for distant disease, and stage-specific figures vary by T and N category within each stage. Nigerian series generally report much poorer outcomes than these, reflecting late stage at presentation, emergency surgery, limited access to adjuvant therapy, loss to follow-up and the costs of treatment; reliable population-based Nigerian survival data are scarce.

Adverse prognostic factors besides stage include perforation or obstruction at presentation, positive circumferential margin, extramural venous invasion, lymphovascular and perineural invasion, tumour deposits, high tumour budding, high-grade or signet-ring histology, raised preoperative CEA, BRAF V600E mutation in metastatic disease and an inadequate lymph node harvest. MSI-H status is favourable in early-stage disease.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Colorectal cancer occurs across the age spectrum and in circumstances that alter both diagnosis and treatment. The principles of oncological resection remain the same, but the timing, intensity of treatment and goals of care must be individualised.`,
      subsections: [
        {
          title: `Young adults and children`,
          content: `Early-onset colorectal cancer (before 50 years) is rising worldwide and is a large share of the disease seen in Nigeria. Young patients often present late because neither they nor their clinicians suspect cancer, and their tumours are more often left-sided or rectal, mucinous or signet-ring and advanced. Every young patient should have MMR testing and a detailed family history, and referral for genetic counselling should be considered, because a hereditary syndrome is more likely. Fertility preservation and psychosocial support are important.

Colorectal cancer in children and adolescents is rare, but when it occurs it is usually advanced, often mucinous or signet-ring, and carries a poor prognosis. It should prompt evaluation for FAP, Lynch syndrome (including constitutional MMR deficiency, a recessive condition with childhood cancers) and juvenile polyposis. Rectal bleeding in a child is usually due to a fissure or juvenile polyp, but persistent bleeding or anaemia needs endoscopy.`,
        },
        {
          title: `The elderly`,
          content: `Older patients form the majority of those with colorectal cancer in high-income countries. Chronological age alone should not exclude curative surgery: fit older patients benefit from resection and enhanced recovery as much as younger ones. Decisions are guided by frailty assessment, comorbidity, cognition and the patient's goals. Options for the frail include local excision, endoscopic stenting, short-course radiotherapy alone, a defunctioning stoma or supportive care. Adjuvant oxaliplatin adds limited benefit in patients over 70 years in pooled analyses, and fluoropyrimidine alone is often preferred.`,
        },
        {
          title: `Pregnancy`,
          content: `Colorectal cancer in pregnancy is uncommon but its symptoms (rectal bleeding, constipation, abdominal pain, anaemia) are easily attributed to the pregnancy or to haemorrhoids, so diagnosis is often delayed. Flexible sigmoidoscopy and colonoscopy can be performed when strongly indicated, and MRI without gadolinium is the preferred staging investigation; CT is avoided where possible. CEA is not reliable in pregnancy. Management depends on gestation and stage: before about 20 weeks' gestation resection is usually performed during the pregnancy, whereas later in pregnancy definitive surgery is often deferred until the fetus is mature and has been delivered, provided no obstruction, perforation or bleeding intervenes. Fluoropyrimidine-based chemotherapy can be given in the second and third trimesters after multidisciplinary discussion, but radiotherapy is avoided. Delivery is usually vaginal unless there is an obstetric indication or an obstructing rectal tumour. A combined obstetric, oncology and surgical team is essential.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `In Nigeria the outcome of colorectal cancer is determined less by the operation itself than by the delays before and after it. Patients often present after many months of symptoms, having consulted patent medicine vendors, traditional healers and several clinicians, and many arrive with obstruction, anaemia, malnutrition or metastatic disease. Colonoscopy, MRI and radiotherapy are concentrated in a few centres, chemotherapy and biological agents are paid for largely out of pocket, and stoma appliances are expensive and sometimes unavailable. Fear of a stoma, and the social stigma attached to it, is a major reason patients refuse or abandon treatment.

Practical adaptations that improve outcomes include the following.

1. Examine the rectum of every adult with rectal bleeding, tenesmus or change in bowel habit, and biopsy any lesion at the first visit with a rigid sigmoidoscope.
2. Never label rectal bleeding as haemorrhoids without at least proctosigmoidoscopy, especially in young adults, given the age pattern of the disease in our population.
3. Use FIT where colonoscopy capacity is limited, to prioritise symptomatic patients for endoscopy.
4. When colonoscopy is not possible before surgery, use CT colonography or a contrast study, and perform completion colonoscopy after resection.
5. Obtain pelvic MRI for rectal cancer before any treatment; if it is not available locally, refer before surgery rather than operating first, because a positive margin cannot be corrected afterwards.
6. Short-course radiotherapy uses fewer treatment visits and machine time than long-course chemoradiotherapy, which may be decisive where radiotherapy capacity is scarce.
7. Prefer capecitabine-based regimens (CAPOX or capecitabine alone), which avoid infusion pumps and central lines and can be taken at home.
8. Involve a stoma care nurse before surgery: counselling, site marking and peer support from patients living with stomas reduce refusal and improve quality of life; teach patients practical alternatives when appliances are scarce.
9. Optimise nutrition and correct anaemia before elective surgery; many patients are malnourished, and leak and wound infection rates fall when this is corrected.
10. Document pathology carefully (margins, nodes, MMR status) so that adjuvant decisions can be made, and build a hospital colorectal cancer database to audit outcomes, since reliable local data are few.`,
      subsections: [
        {
          title: `Palliative care`,
          content: `Many patients in our setting are beyond cure at presentation. Good palliative care relieves obstruction (defunctioning stoma, stent or bypass), bleeding (short-course radiotherapy, tranexamic acid), pain (WHO analgesic ladder with regular oral morphine, adjuvants for neuropathic pelvic pain), malignant ascites and jaundice, and addresses nutrition, psychological, spiritual and financial needs. Early involvement of the palliative care team and honest discussion of prognosis with the patient and family are part of good surgical practice, not a sign of failure.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Colorectal cancer is the third commonest cancer and the second commonest cause of cancer death worldwide; in Nigeria it is rising, often presents late, and a large share of patients are young with rectal tumours.`,
    `Most sporadic cancers develop over 10–15 years through the adenoma–carcinoma sequence (APC, KRAS, 18q loss, TP53), which is the basis of screening and polypectomy.`,
    `About 15% of cancers are MSI-high from mismatch repair deficiency, either sporadic MLH1 methylation or Lynch syndrome; every new colorectal cancer should be tested for MMR status.`,
    `FAP (APC, autosomal dominant) requires surveillance from adolescence and prophylactic colectomy or proctocolectomy; duodenal cancer and desmoids are the main threats after colectomy.`,
    `FIT, flexible sigmoidoscopy, CT colonography and colonoscopy are valid screening tests; increased-risk and high-risk people need colonoscopy, and symptomatic patients need investigation, not screening.`,
    `Staging uses TNM (AJCC/UICC 8th); at least 12 lymph nodes should be examined, and T4 node-negative tumours can carry a worse prognosis than some node-positive ones.`,
    `Colonoscopy with biopsy, CT of the chest, abdomen and pelvis, and baseline CEA are standard; rectal cancer additionally needs high-resolution pelvic MRI before any treatment decision.`,
    `Oncological colon resection means high vascular ligation, en bloc removal of the intact mesentery and any adherent organ, and adequate margins; laparoscopic and open surgery give equivalent oncological outcomes.`,
    `Total mesorectal excision in the avascular "holy plane" and MRI-selected neoadjuvant therapy are the foundations of low local recurrence after rectal cancer surgery.`,
    `Obstructing right-sided tumours are usually resected with primary anastomosis; left-sided obstruction is managed by resection with anastomosis, Hartmann's procedure or stent according to physiology and expertise; obstructing rectal cancer is defunctioned, then staged.`,
    `Adjuvant oxaliplatin-based chemotherapy is standard for stage III colon cancer (three months CAPOX for low-risk disease); stage II is usually treated only when high-risk features are present, and dMMR stage II tumours are not given fluoropyrimidine alone.`,
    `Resectable liver or lung metastases can be cured in selected patients; anti-EGFR antibodies are used only in RAS wild-type tumours, and pembrolizumab is first-line for MSI-H metastatic disease.`,
  ],

  examTips: [
    `Examiners expect a digital rectal examination in every case of rectal bleeding or change in bowel habit; mentioning it first in a long case shows clinical maturity.`,
    `Know the genetic sequence of the adenoma–carcinoma pathway in order (APC, KRAS, 18q/SMAD4, TP53) and the four mismatch repair genes; these are favourite Part I questions.`,
    `Be able to draw the TNM table and explain why stage IIB/IIC can do worse than stage IIIA, and why fewer than 12 nodes is a high-risk feature.`,
    `For rectal cancer, always say "MRI pelvis and MDT discussion before treatment" and know what the MRI report should include: T stage, distance to mesorectal fascia, EMVI, nodes and height.`,
    `In emergency questions, state your choice according to the site of obstruction and the patient's physiology, and justify Hartmann's procedure versus primary anastomosis; mention the caecal diameter and the closed-loop concept.`,
    `Distinguish screening from diagnosis: a patient with symptoms is investigated, not screened. Know at least three screening tests with their intervals.`,
    `In the Part II viva, quote landmark evidence briefly and accurately (Heald's TME, Dutch TME trial, MOSAIC, IDEA, RAPIDO, KEYNOTE-177) rather than inventing figures.`,
  ],

  clinicalPearls: [
    `Rectal bleeding in a young Nigerian adult is not "piles" until a finger and a proctoscope or sigmoidoscope have said so; many of our rectal cancer patients are under 40 years of age.`,
    `Iron-deficiency anaemia in a man or a postmenopausal woman without obvious cause is a right colon cancer until proven otherwise; the right colon may produce no other symptom.`,
    `Streptococcus gallolyticus bacteraemia or endocarditis should prompt colonoscopy, because of its association with colorectal neoplasia.`,
    `Anything stuck to a colon cancer should be removed with it: an adhesion may be tumour, and dividing it can leave a positive margin and spill cells.`,
    `Persistent tachycardia or new atrial fibrillation on the third to fifth postoperative day after anterior resection is an anastomotic leak until a CT says otherwise.`,
    `Identify the left ureter before ligating the inferior mesenteric artery, and stay in the holy plane to protect the hypogastric nerves.`,
    `An obstructing low rectal cancer should usually be defunctioned with a loop colostomy and then staged with MRI; resecting it in an emergency risks a positive margin and denies the patient neoadjuvant therapy.`,
    `Loss of MLH1 and PMS2 on immunohistochemistry with a BRAF V600E mutation points to sporadic cancer, not Lynch syndrome, and spares the family unnecessary germline testing.`,
  ],

  commonMistakes: [
    `Attributing rectal bleeding to haemorrhoids, dysentery or schistosomiasis without rectal examination and endoscopy, delaying diagnosis by months.`,
    `Using CEA as a screening or diagnostic test; it is a baseline and surveillance marker, and a normal CEA does not exclude cancer.`,
    `Operating on rectal cancer without pelvic MRI and MDT discussion, so that patients who needed neoadjuvant therapy are left with involved circumferential margins.`,
    `Failing to examine the whole colon before or soon after resection, missing synchronous cancers and polyps.`,
    `Performing a primary anastomosis on unprepared, oedematous, ischaemic bowel in a septic, unstable patient instead of choosing Hartmann's procedure or a defunctioning stoma.`,
    `Giving anti-EGFR antibodies without knowing the RAS status, or giving fluoropyrimidine alone to a patient with dMMR stage II disease who does not need it.`,
    `Not offering MMR testing and genetic referral to young patients with colorectal cancer, missing Lynch syndrome in them and their relatives.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Amin MB, Edge SB, Greene FL, et al (eds). AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
    `Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.`,
    `US Preventive Services Task Force. Screening for colorectal cancer: US Preventive Services Task Force recommendation statement. JAMA. 2021;325(19):1965–1977.`,
    `Heald RJ, Husband EM, Ryall RD. The mesorectum in rectal cancer surgery: the clue to pelvic recurrence? Br J Surg. 1982;69(10):613–616.`,
    `Kapiteijn E, Marijnen CA, Nagtegaal ID, et al. Preoperative radiotherapy combined with total mesorectal excision for resectable rectal cancer. N Engl J Med. 2001;345(9):638–646.`,
    `Sauer R, Becker H, Hohenberger W, et al. Preoperative versus postoperative chemoradiotherapy for rectal cancer. N Engl J Med. 2004;351(17):1731–1740.`,
    `André T, Boni C, Mounedji-Boudiaf L, et al. Oxaliplatin, fluorouracil, and leucovorin as adjuvant treatment for colon cancer. N Engl J Med. 2004;350(23):2343–2351.`,
    `Grothey A, Sobrero AF, Shields AF, et al. Duration of adjuvant chemotherapy for stage III colon cancer. N Engl J Med. 2018;378(13):1177–1188.`,
    `Bahadoer RR, Dijkstra EA, van Etten B, et al. Short-course radiotherapy followed by chemotherapy before total mesorectal excision (TME) versus preoperative chemoradiotherapy, TME, and optional adjuvant chemotherapy in locally advanced rectal cancer (RAPIDO): a randomised, open-label, phase 3 trial. Lancet Oncol. 2021;22(1):29–42.`,
    `André T, Shiu KK, Kim TW, et al. Pembrolizumab in microsatellite-instability-high advanced colorectal cancer. N Engl J Med. 2020;383(23):2207–2218.`,
    `Cercek A, Lumish M, Sinopoli J, et al. PD-1 blockade in mismatch repair-deficient, locally advanced rectal cancer. N Engl J Med. 2022;386(25):2363–2376.`,
    `Hohenberger W, Weber K, Matzel K, Papadopoulos T, Merkel S. Standardized surgery for colonic cancer: complete mesocolic excision and central ligation, technical notes and outcome. Colorectal Dis. 2009;11(4):354–364.`,
    `Argilés G, Tabernero J, Labianca R, et al. Localised colon cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2020;31(10):1291–1305.`,
    `Glynne-Jones R, Wyrwicz L, Tiret E, et al. Rectal cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2017;28(suppl 4):iv22–iv40.`,
    `National Institute for Health and Care Excellence. Colorectal cancer (NG151). London: NICE; 2020.`,
    `National Institute for Health and Care Excellence. Molecular testing strategies for Lynch syndrome in people with colorectal cancer (DG27). London: NICE; 2017.`,
    `Monahan KJ, Bradshaw N, Dolwani S, et al. Guidelines for the management of hereditary colorectal cancer from the British Society of Gastroenterology (BSG)/Association of Coloproctology of Great Britain and Ireland (ACPGBI)/United Kingdom Cancer Genetics Group (UKCGG). Gut. 2020;69(3):411–444.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old trader presents with eight months of rectal bleeding, mucus and tenesmus. He has been treated twice for "piles" with suppositories and herbal preparations. He has lost 6 kg. What is the most appropriate first step at this visit?`,
      options: [
        `Prescribe a stool softener and review in six weeks`,
        `Request serum CEA to decide whether further investigation is needed`,
        `Perform digital rectal examination and rigid sigmoidoscopy with biopsy of any lesion`,
        `Arrange haemorrhoidectomy`,
        `Request stool microscopy and treat for amoebiasis`,
      ],
      correctAnswer: 2,
      explanation: `Rectal bleeding with tenesmus, mucus and weight loss is rectal cancer until proven otherwise, whatever the age, and young Nigerians form a large share of patients with rectal cancer. Digital rectal examination and sigmoidoscopy with biopsy can make the diagnosis at the first visit. CEA is not a diagnostic test and a normal result does not exclude cancer. Treating for haemorrhoids or amoebiasis without examining the rectum delays diagnosis further. Haemorrhoidectomy without first excluding a tumour is dangerous.`,
    },
    {
      id: 'q2',
      question: `A 16-year-old girl is referred because her father had a total colectomy for "hundreds of polyps" and died of duodenal cancer. Genetic testing confirms a pathogenic APC mutation. Colonoscopy shows about 200 small adenomas in the colon and about 10 in the rectum. What is the best long-term plan?`,
      options: [
        `Prophylactic colectomy in late adolescence or early adulthood, with lifelong upper gastrointestinal surveillance`,
        `Annual colonoscopy with removal of all polyps, avoiding surgery`,
        `Immediate panproctocolectomy with permanent ileostomy`,
        `Aspirin chemoprevention alone with colonoscopy every five years`,
        `Surveillance only until a cancer is found, then hemicolectomy`,
      ],
      correctAnswer: 0,
      explanation: `In FAP colorectal cancer is virtually certain without surgery, so prophylactic colectomy (here colectomy with ileorectal anastomosis is reasonable given few rectal polyps, or a pouch) is planned in late adolescence or early adulthood. Duodenal cancer is the leading cause of cancer death after colectomy, so upper gastrointestinal surveillance is lifelong. Endoscopic clearance of hundreds of polyps is impossible. A permanent ileostomy is not needed with modest rectal disease. Aspirin alone and waiting for cancer are unacceptable.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old woman undergoes right hemicolectomy for caecal adenocarcinoma. Immunohistochemistry shows loss of MSH2 and MSH6 with retained MLH1 and PMS2. Her mother had endometrial cancer at 48 years. What is the most appropriate next step?`,
      options: [
        `Test the tumour for BRAF V600E to exclude a sporadic cause`,
        `Reassure her that this pattern is typical of sporadic MLH1 methylation`,
        `Give adjuvant fluorouracil because MMR deficiency predicts benefit`,
        `Arrange annual CEA only, without further testing`,
        `Refer for genetic counselling and germline testing of the MMR genes`,
      ],
      correctAnswer: 4,
      explanation: `Loss of MSH2 and MSH6 is not caused by sporadic MLH1 promoter methylation, so it strongly suggests Lynch syndrome, supported by young age and a family history of endometrial cancer. She needs genetic counselling and germline testing, with cascade testing of relatives. BRAF or methylation testing is used only when MLH1 and PMS2 are lost. MMR deficiency predicts no benefit from fluorouracil alone in stage II disease. CEA surveillance does not address the hereditary risk.`,
    },
    {
      id: 'q4',
      question: `A 52-year-old man has a pathology report after laparoscopic sigmoid colectomy: pT3 adenocarcinoma, clear margins, no lymphovascular invasion, MMR proficient, and 0 of 7 lymph nodes involved. What is the most important implication of this report?`,
      options: [
        `He has stage I disease and needs no follow-up`,
        `The low nodal yield is a high-risk feature and adjuvant chemotherapy should be discussed`,
        `Re-operation to remove more lymph nodes is required`,
        `He has stage III disease because the nodal status is uncertain`,
        `Radiotherapy to the tumour bed is indicated`,
      ],
      correctAnswer: 1,
      explanation: `At least 12 nodes should be examined; with only seven, node-positive disease may have been missed and he may be understaged. Fewer than 12 nodes is a recognised high-risk feature in stage II colon cancer, so adjuvant chemotherapy should be discussed. He has pT3 N0 (stage IIA), not stage I, and needs surveillance. Re-operation for nodes is not practised. He cannot be labelled stage III without positive nodes. Radiotherapy has no routine role in colon cancer.`,
    },
    {
      id: 'q5',
      question: `A 58-year-old woman has a biopsy-proven adenocarcinoma 6 cm from the anal verge. Pelvic MRI shows a T3 tumour extending to within 1 mm of the mesorectal fascia, with extramural venous invasion and three enlarged mesorectal nodes. CT shows no metastases. What is the best next step?`,
      options: [
        `Immediate low anterior resection with TME`,
        `Transanal local excision`,
        `Abdominoperineal excision without preoperative treatment`,
        `Neoadjuvant therapy (long-course chemoradiotherapy or total neoadjuvant therapy), then reassessment`,
        `Palliative chemotherapy only`,
      ],
      correctAnswer: 3,
      explanation: `A threatened mesorectal fascia, EMVI and nodal disease make this locally advanced rectal cancer at high risk of an involved circumferential margin and of local and distant recurrence. Neoadjuvant chemoradiotherapy or total neoadjuvant therapy shrinks the tumour, improves the chance of a clear margin and treats micrometastases, followed by MRI reassessment and TME. Immediate surgery risks a positive margin. Local excision is only for selected early tumours. APE is not needed at 6 cm. She has no metastases, so palliation is wrong.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old man presents with three days of absolute constipation, distension and vomiting. CT shows an obstructing sigmoid carcinoma, a dilated colon with caecal diameter of 13 cm and a competent ileocaecal valve. He has a pulse of 118 per minute, lactate is raised and there is free fluid with pneumoperitoneum near the caecum. After resuscitation, what is the most appropriate operation?`,
      options: [
        `Laparotomy, sigmoid resection with end colostomy (Hartmann's procedure) and management of the caecum, possibly subtotal colectomy`,
        `Colonic stent and elective resection in two weeks`,
        `Laparoscopic sigmoid colectomy with primary anastomosis and no stoma`,
        `Conservative management with nasogastric drainage and enemas`,
        `Defunctioning loop ileostomy only`,
      ],
      correctAnswer: 0,
      explanation: `This is a closed-loop obstruction with caecal perforation and sepsis; he needs urgent laparotomy. With an unstable patient and contamination, Hartmann's procedure is safer than a primary anastomosis, and a perforated or non-viable caecum may require subtotal colectomy with end ileostomy. Stenting is contraindicated with perforation. A primary anastomosis without a stoma in a septic patient risks a lethal leak. Conservative management will fail. A loop ileostomy does not decompress a closed-loop colon or deal with perforation.`,
    },
    {
      id: 'q7',
      question: `A 63-year-old woman presents with fatigue and breathlessness. Haemoglobin is 7.2 g/dL with microcytic indices and low ferritin. She has no gastrointestinal symptoms, and her stool is brown on rectal examination. Upper endoscopy is normal. What is the most likely diagnosis and next investigation?`,
      options: [
        `Coeliac disease; small bowel biopsy`,
        `Haemorrhoidal bleeding; proctoscopy`,
        `Right-sided colon cancer; colonoscopy`,
        `Dietary iron deficiency; oral iron and review`,
        `Sigmoid diverticular disease; barium enema`,
      ],
      correctAnswer: 2,
      explanation: `Unexplained iron-deficiency anaemia in a postmenopausal woman with a normal upper endoscopy is caused by right-sided colon cancer until proven otherwise, because exophytic right colon tumours bleed occultly and cause few other symptoms. Colonoscopy is the investigation of choice. Coeliac disease is a consideration but far less likely. Haemorrhoids and diverticular disease rarely cause chronic iron deficiency without visible bleeding. Treating as dietary deficiency without investigation is a classic error.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old asymptomatic man with no family history asks about bowel cancer screening. Which option is an appropriate evidence-based screening strategy for him?`,
      options: [
        `Annual serum CEA measurement`,
        `Annual double-contrast barium enema`,
        `CT of the abdomen and pelvis every two years`,
        `Colonoscopy every two years`,
        `Faecal immunochemical test every one to two years, with colonoscopy if positive`,
      ],
      correctAnswer: 4,
      explanation: `For an average-risk adult, FIT every one to two years, with colonoscopy for a positive result, is a validated screening strategy; colonoscopy every ten years, flexible sigmoidoscopy or CT colonography every five years are alternatives. CEA lacks the sensitivity and specificity to screen. Barium enema has been superseded. Standard CT without colonic preparation is not a screening test. Colonoscopy every two years is unnecessarily frequent for an average-risk person and adds risk without benefit.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man undergoes colonoscopy. A 2 cm pedunculated polyp is removed whole. Histology shows a well-differentiated adenocarcinoma invading the head of the polyp (Haggitt level 1), clear resection margin of 3 mm, no lymphovascular invasion and no tumour budding. What is the best management?`,
      options: [
        `Sigmoid colectomy with lymphadenectomy`,
        `Endoscopic surveillance, with no further surgery`,
        `Adjuvant chemotherapy`,
        `Pelvic radiotherapy`,
        `Repeat polypectomy at the same site immediately`,
      ],
      correctAnswer: 1,
      explanation: `This malignant polyp has favourable features: Haggitt level 1, well differentiated, clear margin over 1 mm, no lymphovascular invasion and no budding. The risk of nodal metastasis is very low, so polypectomy is curative and endoscopic surveillance (with a check of the site) is appropriate. Colectomy would carry more risk than benefit here, but would be indicated with unfavourable features such as Haggitt level 4 or an involved margin. Chemotherapy and radiotherapy have no role. Re-excision is unnecessary with a clear margin.`,
    },
    {
      id: 'q10',
      question: `A 66-year-old woman with a hepatic flexure carcinoma is planned for elective surgery. CT shows no metastases. Which operation and vascular ligation is most appropriate?`,
      options: [
        `Segmental resection of the hepatic flexure with ligation of the marginal vessels only`,
        `Left hemicolectomy with ligation of the inferior mesenteric artery`,
        `Total colectomy with ileorectal anastomosis`,
        `Extended right hemicolectomy with ligation of the ileocolic and middle colic vessels at their origins`,
        `Ileocaecal resection with ligation of the ileocolic artery only`,
      ],
      correctAnswer: 3,
      explanation: `A hepatic flexure tumour drains to nodes along the right branch of the middle colic and the ileocolic vessels. An extended right hemicolectomy (or a right hemicolectomy with division of the middle colic at its origin) with central ligation removes this lymphatic territory en bloc. Segmental resection with marginal ligation leaves the intermediate and central nodes. The IMA does not supply this region. Total colectomy is unnecessary without synchronous tumours or Lynch syndrome. Ileocaecal resection is inadequate.`,
    },
    {
      id: 'q11',
      question: `During right hemicolectomy for a caecal cancer, the tumour is found densely adherent to a loop of terminal ileum and the right ovary. There is no other spread. What is the best intraoperative decision?`,
      options: [
        `Separate the tumour from the ileum and ovary by blunt dissection, then proceed with standard hemicolectomy`,
        `Resect the ileal loop and ovary en bloc with the colon`,
        `Abandon the resection and perform an ileotransverse bypass`,
        `Biopsy the tumour, close and refer for chemotherapy`,
        `Perform a defunctioning ileostomy`,
      ],
      correctAnswer: 1,
      explanation: `Adhesion of a colon cancer to an adjacent organ is malignant in a substantial proportion of cases, and separating the structures risks tumour spillage, a positive margin (R1) and local recurrence. The correct oncological principle is en bloc resection of the adherent organs with the colon, which offers cure for T4b disease. Bypass, biopsy alone and defunctioning stoma are palliative options for genuinely unresectable disease, and this tumour is resectable. Blunt separation is the classic mistake.`,
    },
    {
      id: 'q12',
      question: `A 59-year-old man is on the fourth day after low anterior resection with a defunctioning ileostomy. He has a pulse of 115 per minute, new atrial fibrillation, low-grade fever and lower abdominal pain. CRP is rising. What is the next step?`,
      options: [
        `Start amiodarone and observe on the ward`,
        `Treat as hospital-acquired pneumonia with antibiotics`,
        `Perform a contrast enema only after the ileostomy starts working`,
        `Reassure him that these features are expected after pelvic surgery`,
        `Urgent CT of the abdomen and pelvis with intravenous and rectal contrast`,
      ],
      correctAnswer: 4,
      explanation: `Tachycardia, new atrial fibrillation, fever, pain and rising CRP on the fourth day after anterior resection are an anastomotic leak until proven otherwise. Urgent CT with intravenous and rectal contrast confirms the leak and any collection and guides drainage or reoperation. Treating the arrhythmia or a presumed chest infection alone delays diagnosis, the commonest preventable cause of death after colorectal resection. Waiting for a contrast enema later wastes time, and these features are not normal.`,
    },
    {
      id: 'q13',
      question: `A 48-year-old woman has had a sigmoid colectomy for a pT3 N1a (stage IIIB) adenocarcinoma with clear margins and 18 nodes examined. She is fit, with normal renal function. What adjuvant treatment is recommended?`,
      options: [
        `Oxaliplatin-based chemotherapy, such as CAPOX for three months or FOLFOX for three to six months`,
        `No adjuvant treatment, because the margins are clear`,
        `Pelvic radiotherapy`,
        `Bevacizumab alone`,
        `Cetuximab alone after RAS testing`,
      ],
      correctAnswer: 0,
      explanation: `Node-positive colon cancer benefits from adjuvant oxaliplatin plus fluoropyrimidine, shown in MOSAIC and other trials. For low-risk stage III disease (T1–T3 and N1), the IDEA collaboration showed that three months of CAPOX is non-inferior to six months, with less neuropathy. Clear margins do not remove the risk of micrometastases. Radiotherapy is not used for colon cancer. Bevacizumab and cetuximab gave no benefit as adjuvant treatment in trials and are reserved for metastatic disease.`,
    },
    {
      id: 'q14',
      question: `A 41-year-old man presents with large bowel obstruction. CT shows a stenosing tumour in the low rectum, 4 cm from the anal verge, with no distant metastases. He is stable after resuscitation and the caecum is 9 cm. What is the most appropriate emergency operation?`,
      options: [
        `Emergency abdominoperineal excision`,
        `Emergency low anterior resection with primary anastomosis`,
        `Hartmann's procedure`,
        `Defunctioning loop colostomy, then MRI staging and multidisciplinary planning`,
        `Subtotal colectomy with ileorectal anastomosis`,
      ],
      correctAnswer: 3,
      explanation: `Obstructing low rectal cancer should be defunctioned with a loop colostomy, after which the patient can have pelvic MRI and neoadjuvant therapy as indicated before planned TME. Emergency resection of a low rectal tumour without staging risks an involved circumferential margin, poor-quality TME and denying the patient neoadjuvant therapy. Hartmann's procedure for a low rectal cancer is technically poor and oncologically inadequate in the emergency. Subtotal colectomy is not indicated.`,
    },
    {
      id: 'q15',
      question: `A 64-year-old man has metastatic colon cancer with multiple bilobar liver metastases judged unresectable. The primary is in the sigmoid and causes no symptoms. The tumour is RAS wild-type, BRAF wild-type and MMR proficient. Which first-line plan is most appropriate?`,
      options: [
        `Resection of the sigmoid primary before any systemic therapy`,
        `Pembrolizumab monotherapy`,
        `Doublet chemotherapy (FOLFOX or FOLFIRI) with an anti-EGFR antibody, and reassessment for resectability`,
        `Capecitabine with radiotherapy to the liver`,
        `Best supportive care only`,
      ],
      correctAnswer: 2,
      explanation: `For a fit patient with RAS wild-type, left-sided metastatic disease, doublet chemotherapy with cetuximab or panitumumab gives high response rates and may convert liver metastases to resectable disease, so reassessment by the MDT is essential. Resecting an asymptomatic primary first gave no survival benefit in randomised trials. Pembrolizumab first line is for MSI-H/dMMR tumours, not this pMMR tumour. Liver radiotherapy with capecitabine is not standard. Supportive care alone denies effective treatment to a fit patient.`,
    },
    {
      id: 'q16',
      question: `After TME for rectal cancer, a man complains of loss of ejaculation but preserved erections. Which structure was most likely injured?`,
      options: [
        `Pudendal nerve`,
        `Pelvic splanchnic nerves (S2–S4)`,
        `Obturator nerve`,
        `Genitofemoral nerve`,
        `Superior hypogastric plexus or hypogastric nerves`,
      ],
      correctAnswer: 4,
      explanation: `Ejaculation depends on sympathetic fibres from the superior hypogastric plexus and hypogastric nerves, which are at risk during high ligation of the inferior mesenteric artery and posterior mesorectal dissection. Injury causes ejaculatory failure with preserved erections. The pelvic splanchnic nerves carry parasympathetic fibres for erection and bladder function; their injury causes erectile dysfunction and urinary retention. The pudendal nerve supplies the external sphincter and perineal sensation. The obturator and genitofemoral nerves do not control ejaculation.`,
    },
    {
      id: 'q17',
      question: `A 57-year-old woman underwent anterior resection two years ago for stage IIIB rectal cancer. Her CEA was 18 ng/mL before surgery and fell to 2 ng/mL afterwards. It is now 14 ng/mL on two readings. She is well. What is the most appropriate next step?`,
      options: [
        `Repeat CEA in one year`,
        `Start palliative chemotherapy immediately`,
        `CT of the chest, abdomen and pelvis, with further imaging such as liver MRI or PET-CT as needed`,
        `Reassure her because CEA is unreliable`,
        `Immediate re-laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `A CEA that falls to normal after resection and then rises on repeated measurement strongly suggests recurrence. Cross-sectional imaging of the chest, abdomen and pelvis is the next step, with liver MRI or PET-CT if CT is negative or equivocal, because a localised liver, lung or pelvic recurrence may still be resectable. Waiting a year loses that opportunity. Chemotherapy without confirming and locating the disease is premature. Blind laparotomy without imaging is not justified.`,
    },
    {
      id: 'q18',
      question: `A patient with metastatic colorectal cancer is being considered for cetuximab. Which result must be available before it is prescribed?`,
      options: [
        `Extended RAS (KRAS and NRAS) mutation status`,
        `Serum CEA level`,
        `HER2 status only`,
        `Dihydropyrimidine dehydrogenase activity only`,
        `Tumour grade`,
      ],
      correctAnswer: 0,
      explanation: `Anti-EGFR antibodies (cetuximab and panitumumab) give no benefit, and may cause harm, in tumours with any activating KRAS or NRAS mutation, so extended RAS testing is mandatory before use; benefit is greatest in left-sided RAS wild-type tumours. CEA level does not predict response. HER2 is a separate target in a small subset. DPD activity matters before fluoropyrimidines, not cetuximab. Tumour grade does not select patients for anti-EGFR therapy.`,
    },
    {
      id: 'q19',
      question: `A 39-year-old woman is diagnosed with sigmoid adenocarcinoma. Her brother had colon cancer at 45 years and her mother had endometrial cancer at 50 years. What should happen to her tumour specimen?`,
      options: [
        `No additional testing is needed, because family history is enough`,
        `Testing for BRAF V600E alone`,
        `Testing for APC mutation in the tumour`,
        `Mismatch repair immunohistochemistry or MSI testing, which is recommended for all new colorectal cancers`,
        `HER2 testing to guide adjuvant therapy`,
      ],
      correctAnswer: 3,
      explanation: `Universal MMR immunohistochemistry or MSI testing of every new colorectal cancer is recommended (for example NICE DG27), and this family history strongly suggests Lynch syndrome. The result guides germline testing, family cascade testing, surgical extent and immunotherapy options. Family history alone misses many carriers and does not identify the gene. BRAF testing is only a second step after MLH1 loss. Tumour APC testing does not diagnose a hereditary syndrome. HER2 does not guide adjuvant treatment.`,
    },
    {
      id: 'q20',
      question: `A 72-year-old woman with a mid-rectal cancer had long-course chemoradiotherapy. At reassessment, digital examination, endoscopy and MRI show no residual tumour. She strongly wishes to avoid a stoma and lives near a centre with good MRI and endoscopy. Which option is most appropriate to discuss?`,
      options: [
        `Abdominoperineal excision`,
        `Watch and wait with intensive surveillance, and surgery if the tumour regrows`,
        `Discharge to her general practitioner without follow-up`,
        `Further pelvic radiotherapy`,
        `Immediate palliative care`,
      ],
      correctAnswer: 1,
      explanation: `A clinical complete response after chemoradiotherapy allows a watch and wait strategy in a patient who understands the risk and can attend intensive surveillance with MRI and endoscopy. About a quarter regrow, mostly within two years, and most regrowths can be salvaged by surgery. APE is unnecessary for a mid-rectal tumour and is not first choice here. Discharge without surveillance is unsafe. Further radiotherapy adds toxicity without benefit. Palliation is inappropriate for potentially cured disease.`,
    },
    {
      id: 'q21',
      question: `A 50-year-old man is to undergo elective open anterior resection for upper rectal cancer. Which perioperative measure is supported by evidence and current guidelines?`,
      options: [
        `Fasting from midnight including clear fluids`,
        `Routine nasogastric tube until bowel sounds return`,
        `Liberal intravenous fluid of 5 litres per day for three days`,
        `Extended low-molecular-weight heparin prophylaxis for 28 days after surgery`,
        `Bed rest for the first 48 hours`,
      ],
      correctAnswer: 3,
      explanation: `Major abdominal or pelvic cancer surgery carries a high risk of venous thromboembolism that persists after discharge, and extended LMWH prophylaxis for 28 days is recommended by most guidelines. Enhanced recovery principles reject prolonged fasting (clear fluids are allowed until two hours before anaesthesia), routine nasogastric tubes, fluid overload and bed rest, all of which increase complications and delay recovery. Fluid overload in particular worsens ileus and anastomotic healing.`,
    },
    {
      id: 'q22',
      question: `A 45-year-old man has an obstructing carcinoma of the ascending colon. He is stable after resuscitation, with healthy small bowel and no perforation. What is the most appropriate operation?`,
      options: [
        `Ileotransverse bypass without resection`,
        `Right hemicolectomy with primary ileocolic anastomosis`,
        `Caecostomy`,
        `Colonic stenting`,
        `Loop transverse colostomy`,
      ],
      correctAnswer: 1,
      explanation: `For obstructing right colon cancer in a stable patient, right hemicolectomy with primary ileocolic anastomosis is standard because the small bowel end is healthy and leak rates are acceptable, and the patient receives a definitive oncological resection. Bypass is reserved for unresectable tumours. Caecostomy is an obsolete temporising measure. Stenting of the right colon is technically difficult and less well supported. A loop transverse colostomy above a right colon tumour does not decompress the obstruction.`,
    },
    {
      id: 'q23',
      question: `A 68-year-old man has stage II (pT3 N0) colon cancer with 20 nodes examined, no adverse features and a tumour showing loss of MLH1 and PMS2 with BRAF V600E mutation. What is the most appropriate adjuvant plan?`,
      options: [
        `Six months of fluorouracil and leucovorin`,
        `Three months of CAPOX`,
        `Pelvic radiotherapy`,
        `Germline testing and prophylactic total colectomy`,
        `No adjuvant chemotherapy, with standard surveillance`,
      ],
      correctAnswer: 4,
      explanation: `Stage II dMMR (MSI-H) colon cancer has an excellent prognosis and does not benefit from adjuvant fluorouracil alone, which may even be harmful; with no high-risk features, observation and surveillance are recommended. Oxaliplatin-based CAPOX is not indicated for low-risk stage II disease. Radiotherapy has no role in colon cancer. The BRAF mutation with MLH1 loss indicates a sporadic tumour, not Lynch syndrome, so germline testing and prophylactic colectomy are not needed.`,
    },
    {
      id: 'q24',
      question: `A 30-year-old woman at 20 weeks' gestation presents with rectal bleeding and tenesmus. Sigmoidoscopy shows an ulcerated mid-rectal tumour; biopsy confirms adenocarcinoma. Which staging investigation is most appropriate now?`,
      options: [
        `CT of the chest, abdomen and pelvis with contrast`,
        `PET-CT`,
        `MRI of the pelvis and abdomen without gadolinium, with ultrasound of the liver as needed`,
        `Barium enema`,
        `Serum CEA alone`,
      ],
      correctAnswer: 2,
      explanation: `In pregnancy, MRI without gadolinium is the preferred staging investigation for rectal cancer and can assess the liver as well, with ultrasound as an adjunct, avoiding ionising radiation to the fetus. CT and PET-CT involve radiation and are avoided where possible. Barium enema adds radiation and gives no local staging. CEA is unreliable in pregnancy and is not a staging test. Management then needs combined obstetric, surgical and oncology planning according to gestation.`,
    },
    {
      id: 'q25',
      question: `In a teaching hospital with limited radiotherapy capacity and long waiting lists, a fit 50-year-old man has an MRI-defined locally advanced mid-rectal cancer needing preoperative radiotherapy. Which approach best balances evidence and resources?`,
      options: [
        `Short-course radiotherapy (25 Gy in five fractions), with chemotherapy as in total neoadjuvant therapy, followed by TME`,
        `Immediate TME without radiotherapy, accepting the risk of an involved margin`,
        `Postoperative radiotherapy only if the margin is involved`,
        `Chemotherapy alone with no plan for surgery`,
        `Defer all treatment until long-course chemoradiotherapy becomes available`,
      ],
      correctAnswer: 0,
      explanation: `Short-course radiotherapy needs only five treatment visits, which suits scarce radiotherapy capacity, and in the RAPIDO trial short-course radiotherapy followed by chemotherapy before TME reduced disease-related treatment failure compared with chemoradiotherapy. Immediate surgery for a locally advanced tumour risks an involved margin. Postoperative radiotherapy is less effective and more toxic than preoperative treatment (German CAO/ARO/AIO-94). Chemotherapy alone without surgery is not curative here, and indefinite deferral allows progression.`,
    },
  ],
};

export default article;
