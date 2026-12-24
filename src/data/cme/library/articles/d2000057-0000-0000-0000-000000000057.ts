import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `BRCA Genes in Breast Cancer: Hereditary Risk, Testing and Management`,

  overview: `Most breast cancers are sporadic: they arise from mutations acquired during a woman's lifetime in the cells of one breast. A minority, usually quoted as about 5–10% in Western series, arise in women who were born with a faulty copy of a cancer susceptibility gene in every cell of the body. The two most important of these genes are BRCA1 and BRCA2 (from BReast CAncer). A woman who carries a harmful variant in either gene has a lifetime breast cancer risk several times higher than that of the general population, a high risk of ovarian (more precisely tubo-ovarian) cancer, and a strong chance of developing cancer at a young age, in both breasts, or more than once. Men who carry these variants, especially in BRCA2, are at risk of male breast cancer and aggressive prostate cancer, and both sexes have a raised risk of pancreatic cancer.

Why should a surgeon, rather than a geneticist, care? Because the surgeon is usually the first specialist to meet these families. The young woman with a lump in the breast clinic, the 38-year-old with triple-negative breast cancer, the man with a breast mass, and the sister who comes in frightened after her sibling's diagnosis all pass through the hands of the general and breast surgeon. Whether a germline BRCA variant is present changes the operation offered (breast conservation or mastectomy, one side or both), the use of radiotherapy, the systemic treatment (platinum chemotherapy and PARP inhibitors), the follow-up, and the care of the patient's relatives, some of whom can have their risk reduced dramatically by surveillance or preventive surgery.

This lecture is built for the Surgery 2 student and the junior resident. It begins with definitions and the history of the discovery, then the molecular biology of the BRCA proteins and why their loss causes cancer. It sets out the cancer risks in carriers in tables, the pathology of BRCA-associated tumours, the epidemiology worldwide and what is genuinely known for Nigerian and other West African women, and the other genes that cause hereditary breast cancer. It then deals with the practical work: recognising who to refer or test, taking a three-generation pedigree, genetic counselling, how tests are done and how results (including variants of uncertain significance) are interpreted. The second half covers management: surveillance, chemoprevention, risk-reducing mastectomy and salpingo-oophorectomy, the surgical treatment of a carrier who already has breast cancer, radiotherapy, chemotherapy and PARP inhibitors, prognosis, and special groups (men, pregnant women, children and adolescents, and the elderly). It closes with how to practise sensibly when testing is expensive and MRI scarce, as it is in much of Nigeria. Figures quoted are those of large prospective cohorts and international guidelines; where guidelines differ, that is stated.`,

  learningObjectives: [
    `Describe the normal function of the BRCA1 and BRCA2 proteins in homologous recombination repair and explain, using the two-hit hypothesis, how a germline variant leads to cancer.`,
    `State the approximate lifetime risks of breast, contralateral breast, ovarian, male breast, prostate and pancreatic cancer in BRCA1 and BRCA2 carriers, and contrast them with the general population.`,
    `Describe the typical pathological phenotype of BRCA1-associated and BRCA2-associated breast cancers and explain why triple-negative breast cancer in a young woman should prompt genetic referral.`,
    `Apply current criteria to identify patients who should be offered germline testing, draw a three-generation pedigree, and recognise the features of other hereditary cancer syndromes.`,
    `Interpret a germline test report, including pathogenic, likely pathogenic, benign and uncertain variants, and explain cascade testing of relatives.`,
    `Outline surveillance, chemoprevention and risk-reducing surgery (mastectomy and salpingo-oophorectomy) for unaffected carriers, including timing, benefits and harms.`,
    `Plan the surgical, radiotherapeutic and systemic management of a carrier with newly diagnosed breast cancer, including the role of platinum chemotherapy and PARP inhibitors.`,
    `Adapt the identification and management of hereditary breast cancer to a resource-limited setting such as a Nigerian teaching hospital.`,
  ],

  sections: [
    {
      title: `Definitions and Historical Background`,
      content: `Precise language matters in cancer genetics, because loose words cause wrong decisions. The terms below are used throughout this lecture.

| Term | Meaning |
|---|---|
| Germline variant | A DNA change present in the egg or sperm, and therefore in every cell of the body; it can be passed to children |
| Somatic variant | A DNA change acquired in a tumour; not inherited and not passed on |
| Pathogenic variant | A variant proven to cause disease (the word "mutation" is still widely used for this) |
| Variant of uncertain significance (VUS) | A change whose effect on cancer risk is not yet known |
| Penetrance | The proportion of carriers who develop the disease by a stated age |
| Proband | The first person in a family to come to medical attention |
| Cascade testing | Testing blood relatives for a variant already found in the family |
| Founder variant | A specific variant common in a population because it descends from a shared ancestor |
| Hereditary breast and ovarian cancer (HBOC) syndrome | The clinical syndrome caused by germline BRCA1 or BRCA2 variants |

**Sporadic, familial and hereditary breast cancer** are three different situations. Sporadic cancer occurs without a notable family history. Familial clustering describes a family with more cases than expected, often from shared environment, chance and many low-risk genetic variants together. Hereditary cancer is caused by a single high-penetrance gene passed down in an identifiable pattern. Only a minority of women with a family history have a hereditary syndrome, and some carriers have no obvious family history at all, especially when the variant has come through the father or the family is small.

**History in brief.** Family clustering of breast cancer was described by Paul Broca in the nineteenth century from his wife's family. In 1990 Mary-Claire King's group used linkage analysis in families with early-onset breast cancer to map a susceptibility locus to chromosome 17q. The gene, BRCA1, was cloned in 1994, and BRCA2 on chromosome 13q was mapped and cloned in 1994–1995. Commercial testing followed; a United States Supreme Court ruling in 2013 held that naturally occurring DNA sequences could not be patented, which opened testing to many laboratories and lowered its cost. In 2005 two groups showed that BRCA-deficient cells are exquisitely sensitive to inhibitors of the enzyme poly(ADP-ribose) polymerase (PARP), the discovery that led to PARP inhibitor drugs, now part of routine treatment.`,
    },
    {
      title: `Molecular Biology: What the BRCA Proteins Do`,
      content: `BRCA1 and BRCA2 are tumour suppressor genes. Their proteins are not structurally related, but both are central to the cell's ability to repair the most dangerous form of DNA damage, the double-strand break, without error.`,
      subsections: [
        {
          title: `The genes and their proteins`,
          content: `| Feature | BRCA1 | BRCA2 |
|---|---|---|
| Chromosome location | 17q21 | 13q12–13 |
| Protein size | About 1,860 amino acids | About 3,400 amino acids |
| Key partners | BARD1, PALB2, the MRN complex | PALB2, RAD51, DSS1 |
| Main role | Damage signalling, cell-cycle checkpoints, promoting resection of broken DNA ends | Loading the recombinase RAD51 onto single-stranded DNA |
| Biallelic loss in a child | Extremely rare; a Fanconi-like disorder | Fanconi anaemia complementation group D1 |

PALB2 (partner and localiser of BRCA2) acts as a physical bridge between the two proteins, which explains why germline PALB2 variants cause a breast cancer risk approaching that of BRCA2.`,
        },
        {
          title: `Homologous recombination repair`,
          content: `A double-strand break can be repaired in two main ways. **Non-homologous end joining** simply glues the broken ends together; it is quick but error-prone and loses or adds bases. **Homologous recombination** uses the intact sister chromatid as a template to rebuild the broken sequence exactly; it works only in the S and G2 phases of the cell cycle, when a sister chromatid exists.

The steps of homologous recombination, simplified:

1. The break is sensed by the MRN complex and the ATM kinase, which signals damage and halts the cell cycle.
2. BRCA1 promotes resection of the broken ends, leaving single-stranded DNA tails.
3. PALB2 links BRCA1 to BRCA2.
4. BRCA2 loads RAD51 onto the single-stranded DNA, forming a filament.
5. The RAD51 filament invades the sister chromatid, finds the matching sequence and copies it.
6. The structures are resolved and the DNA is restored without error.

When BRCA1 or BRCA2 is lost, cells fall back on error-prone pathways. The genome accumulates deletions, rearrangements and copy-number changes, a state called **genomic instability** or **homologous recombination deficiency (HRD)**. This leaves a characteristic "genomic scar" that can be measured in tumours, and it is the reason these tumours are sensitive to platinum drugs and PARP inhibitors.`,
        },
        {
          title: `The two-hit hypothesis and tissue specificity`,
          content: `Alfred Knudson's two-hit hypothesis, first developed for retinoblastoma, applies here. A carrier is born with one faulty copy (the first hit) in every cell. One normal copy is enough for normal function, so cells behave normally. Cancer begins when a breast or tubal epithelial cell loses the remaining normal copy (the second hit), most often by deletion of that chromosome region, which is detected in the tumour as **loss of heterozygosity**. Further mutations, very commonly in TP53 in BRCA1 tumours, then drive the cell to malignancy.

This explains why the condition is inherited as an **autosomal dominant** trait even though, at the cellular level, the gene behaves recessively. It also explains why carriers develop cancer young and in both breasts: every cell starts one step closer to cancer, and there are millions of target cells.

Why the breast and the fallopian tube, when every cell carries the variant? The full answer is unknown. Likely contributors are the high proliferative activity of hormone-responsive epithelium, the effect of oestrogen and its metabolites in causing DNA damage, and the repeated repair needed in tubal epithelium exposed to ovulation. In BRCA1 carriers the cell of origin appears to be a luminal progenitor cell that adopts a basal-like phenotype, which explains the triple-negative pattern described later.`,
        },
      ],
    },
    {
      title: `Cancer Risks in BRCA Carriers`,
      content: `Penetrance figures have fallen as studies have moved from heavily affected families, recruited because they had many cancers, to prospective cohorts and population series. The most widely quoted modern figures come from the prospective cohort of Kuchenbaecker and colleagues (JAMA, 2017), which followed nearly 10,000 carriers. Quote ranges, and tell patients that the individual risk depends on family history and other factors.`,
      subsections: [
        {
          title: `Lifetime risk by gene`,
          content: `| Cancer | General population (approximate) | BRCA1 carriers | BRCA2 carriers |
|---|---|---|---|
| Female breast cancer to age 80 | About 1 in 8 (12%) in high-income countries | About 72% | About 69% |
| Contralateral breast cancer within 20 years of the first | Non-carrier survivors: roughly 0.2–0.5% per year | About 40% | About 26% |
| Ovarian, tubal and primary peritoneal cancer to age 80 | About 1–2% | About 44% | About 17% |
| Male breast cancer, lifetime | About 0.1% | About 1–2% | About 5–8% |
| Prostate cancer | Population risk | Modestly raised | Raised about two- to fourfold; often aggressive and early |
| Pancreatic cancer | About 1% | Raised (a few per cent) | Raised (a few per cent) |
| Melanoma | Population risk | Uncertain | Possibly raised |

Two age patterns are worth remembering. Breast cancer incidence in BRCA1 carriers rises steeply from the late twenties and peaks in the forties, whereas in BRCA2 carriers it rises later and continues into the fifties and sixties. Ovarian cancer is rare before about 40 in BRCA1 carriers and before about 50 in BRCA2 carriers, which underpins the recommended ages for risk-reducing salpingo-oophorectomy.`,
        },
        {
          title: `What modifies the risk`,
          content: `Not every carrier has the same risk. Factors that shift it include:

- **Family history.** Risk is higher when relatives were affected young, or when there are many affected relatives.
- **Position of the variant in the gene.** Certain regions (for example the ovarian cancer cluster region of BRCA2) carry a relatively higher ovarian than breast risk.
- **Polygenic background.** Hundreds of common low-risk variants, combined as a polygenic risk score, modify the risk of carriers.
- **Reproductive and hormonal factors.** Late menarche, early first pregnancy and breast-feeding appear protective; oral contraceptives reduce ovarian cancer risk.
- **Birth cohort.** Women born more recently have higher risks than earlier generations, probably because of changing reproductive patterns.

Risk models used in genetics clinics, such as BOADICEA (implemented in the CanRisk tool), combine these factors to give a personalised estimate. The practical point for a surgeon is that "BRCA carrier" is not a single number, and a counsellor should give the individual figure.`,
        },
        {
          title: `Inheritance pattern`,
          content: `- Autosomal dominant: each child of a carrier, male or female, has a 50% chance of inheriting the variant.
- Incomplete penetrance: some carriers never develop cancer, so the condition can appear to skip a generation.
- Inheritance through the father is common and easily missed, because men in the family seldom develop cancer. A woman's paternal aunts and grandmother count just as much as her maternal relatives.
- Men can carry and transmit the variant even if they are entirely well.
- A child who has not inherited the variant cannot pass it on; the risk in that branch returns to that of the general population.`,
        },
      ],
    },
    {
      title: `Pathology of BRCA-Associated Breast Cancer`,
      content: `BRCA1 and BRCA2 tumours look different under the microscope and behave differently, and recognising the BRCA1 phenotype is one of the most useful clinical triggers for testing.

| Feature | BRCA1-associated | BRCA2-associated | Sporadic (for comparison) |
|---|---|---|---|
| Usual histology | Invasive carcinoma of no special type; medullary-like features (pushing margins, lymphocytic infiltrate) | No special type; lobular slightly more frequent | No special type commonest |
| Grade | Usually grade 3 | Grade 2–3 | Mixed |
| Oestrogen receptor | Negative in about 70–80% | Positive in about 70–80% | Positive in about 70–80% |
| HER2 | Rarely amplified | Rarely amplified | Amplified in about 15–20% |
| Molecular subtype | Basal-like, triple negative | Luminal, similar to sporadic | All subtypes |
| TP53 mutation | Very common | Common | Less common |
| Mean age at onset | Young, often under 45 | Somewhat older than BRCA1 | Older, peak after 50 |

**Triple-negative breast cancer** (ER negative, PR negative, HER2 negative) is the key link. A substantial minority of young women with triple-negative cancer carry a BRCA1 variant, which is why triple-negative disease, especially before 60 years, is an indication for testing in most guidelines and, in several current guidelines, at any age.

**Ductal carcinoma in situ** occurs in carriers, and some guidelines count it alongside invasive cancer when applying testing criteria, but DCIS alone, particularly low-grade DCIS in an older woman, is a weaker trigger than invasive triple-negative disease.

**Tubo-ovarian cancer in carriers** is almost always high-grade serous carcinoma. Much of it is now known to begin in the fimbrial end of the fallopian tube as **serous tubal intraepithelial carcinoma (STIC)**. This has two practical consequences: risk-reducing surgery must remove the tubes completely, and the specimen must be examined with a dedicated protocol that sections the fimbria fully (SEE-FIM), because occult cancer is found in a small percentage of apparently normal specimens.`,
    },
    {
      title: `Epidemiology: Global and Nigerian Perspectives`,
      content: `The frequency of germline BRCA variants differs between populations and between the groups studied (unselected patients, young patients, or families). Avoid applying figures from one population to another without saying so.`,
      subsections: [
        {
          title: `Global picture`,
          content: `- In most Western populations about 1 in 400 to 1 in 500 people carry a pathogenic BRCA1 or BRCA2 variant.
- In unselected Western breast cancer patients, roughly 2–5% carry a BRCA variant; the proportion is much higher in women diagnosed young, with triple-negative disease, or with a strong family history.
- In unselected women with high-grade serous ovarian cancer, about 15% carry a germline BRCA variant, which is why every woman with epithelial ovarian cancer should be offered testing.
- **Founder populations.** About 1 in 40 Ashkenazi Jewish people carries one of three founder variants (two in BRCA1, one in BRCA2). Founder variants are also described in Iceland, Poland, the Netherlands, French Canada and elsewhere; in such groups a cheap targeted test of the founder variants can come first.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Breast cancer is the commonest cancer in Nigerian women and a leading cause of cancer death. Several features of the Nigerian disease are relevant to hereditary risk:

- Women present at a younger median age than in Western series, partly because the population is younger, but early-onset disease is genuinely common.
- A high proportion of cancers are triple negative; Huo and colleagues (J Clin Oncol, 2009) showed over-representation of triple-negative and basal-like tumours in indigenous West African women.
- Presentation is frequently late, with locally advanced or metastatic disease.

The largest relevant study is that of Zheng and colleagues (J Clin Oncol, 2018), from the Nigerian Breast Cancer Study, in which sequencing of over 1,100 Nigerian women with breast cancer, unselected for family history, found that roughly one in seven (about 15%) carried a pathogenic variant in a breast cancer susceptibility gene, compared with under 2% of women without cancer. BRCA1 was the commonest gene (about 7% of patients), followed by BRCA2 (about 4%), with smaller numbers in PALB2, TP53 and others. Treat these figures as approximate and drawn from a limited number of Nigerian centres; they may not apply equally to every region of the country. Carriers were younger at diagnosis, and BRCA1 carriers were enriched among women with triple-negative disease.

The message for practice is important: in Nigeria, hereditary breast cancer is not a rare curiosity. The proportion of carriers in unselected patients appears higher than in most Western series, the variants found are mostly different from European founder variants (so founder-variant panels designed for other populations are inappropriate), and many carriers have no reported family history, in part because relatives may have died undiagnosed. Full sequencing of the genes, rather than targeted testing, is needed. Figures from other West African countries are fewer; extrapolate cautiously.`,
        },
      ],
    },
    {
      title: `Other Genes and Syndromes in Hereditary Breast Cancer`,
      content: `BRCA1 and BRCA2 account for a large share, but not all, of hereditary breast cancer. Modern testing uses **multigene panels**, so a surgeon must know the main alternatives and the clues that point to them.

| Gene or syndrome | Approximate breast cancer risk | Other features and clues |
|---|---|---|
| PALB2 | High; around 35–55% by old age | Pancreatic and possibly ovarian cancer; behaves like a mild BRCA2 |
| TP53 (Li–Fraumeni syndrome) | Very high, often before 35 | Sarcoma, brain tumours, adrenocortical carcinoma, leukaemia; HER2-positive breast cancer common; radiotherapy avoided where possible |
| PTEN (Cowden syndrome, PTEN hamartoma tumour syndrome) | High | Macrocephaly, trichilemmomas, oral papillomas, thyroid and endometrial cancer |
| CDH1 | Raised, lobular cancer | Hereditary diffuse gastric cancer |
| STK11 (Peutz–Jeghers syndrome) | High | Mucocutaneous pigmentation, hamartomatous polyps |
| CHEK2 | Moderate, about two-fold | Often ER positive; colon and other cancers |
| ATM | Moderate, about two-fold | Biallelic loss causes ataxia telangiectasia |
| RAD51C, RAD51D, BRIP1 | Moderate for breast (RAD51C and RAD51D) | Mainly ovarian cancer risk; risk-reducing salpingo-oophorectomy considered |
| Mismatch repair genes (Lynch syndrome) | Little or no clear increase | Colorectal, endometrial and ovarian cancer |

**High-penetrance** genes (BRCA1, BRCA2, PALB2, TP53, PTEN, CDH1, STK11) justify intensive surveillance and discussion of risk-reducing surgery. **Moderate-penetrance** genes (CHEK2, ATM) justify enhanced surveillance but rarely preventive mastectomy on genetic grounds alone. Panels also generate more variants of uncertain significance, so they should be ordered with counselling.`,
    },
    {
      title: `Clinical Recognition: Who Should Be Referred or Tested`,
      content: `The surgeon's first task is to suspect hereditary disease. This depends on asking the right questions, drawing a pedigree and knowing the criteria.`,
      subsections: [
        {
          title: `Red flags in the history`,
          content: `- Breast cancer diagnosed young (most guidelines use 50 years or under; many now go further).
- Triple-negative breast cancer.
- Bilateral breast cancer or more than one primary breast cancer.
- Breast cancer in a man.
- Epithelial ovarian, tubal or primary peritoneal cancer at any age, in the patient or a relative.
- Pancreatic cancer, or metastatic or high-grade prostate cancer, in the family.
- Several relatives on the same side of the family with breast, ovarian, pancreatic or prostate cancer, especially across generations.
- A known pathogenic variant in a relative.
- Ancestry from a population with known founder variants.
- Eligibility for PARP inhibitor treatment, where testing becomes a treatment decision.`,
        },
        {
          title: `Taking a three-generation pedigree`,
          content: `A good pedigree is free, quick and the single most useful tool in a setting without easy access to testing. For each first-degree, second-degree and third-degree relative on both the maternal and paternal sides, record:

1. Sex and current age, or age at death and cause.
2. Every cancer, its site and the age at diagnosis.
3. Whether the diagnosis was confirmed (histology, hospital records) or reported only.
4. Risk-reducing surgery already done, such as hysterectomy with oophorectomy, which can hide an ovarian risk.
5. Ancestry and consanguinity.

Ask specifically about the father's side, about men with breast cancer, and about relatives who died young of "abdominal swelling" or an undiagnosed illness, which may represent ovarian cancer. In Nigerian practice, families are often large but information about distant relatives can be poor; record what is unknown, because a small or uninformative family lowers the value of a negative history.`,
        },
        {
          title: `Testing criteria in current guidelines`,
          content: `Criteria differ between guidelines and change frequently, so check the current version. The broad positions are shown below.

| Guideline | Who is offered germline testing (summary) |
|---|---|
| NCCN (United States) | Breast cancer at 50 years or younger; triple-negative disease at any age; male breast cancer; multiple primaries; Ashkenazi ancestry; ovarian or pancreatic cancer at any age; metastatic prostate cancer; strong family history; to guide PARP inhibitor treatment |
| ASCO–SSO (2024) | All patients newly diagnosed with breast cancer at 65 years or younger; selected older patients who meet family-history, phenotype or treatment criteria |
| NICE (United Kingdom, CG164) | Anyone with a combined probability of carrying a BRCA1, BRCA2 or TP53 variant of 10% or more, estimated by tools such as the Manchester score or BOADICEA |

Probability tools (Manchester scoring system, BOADICEA/CanRisk) are useful when testing is rationed. The Manchester score adds points for each affected relative according to cancer type and age at diagnosis; a combined BRCA1 and BRCA2 score of about 15 points corresponds roughly to a 10% chance of finding a variant. These tools were calibrated in European families and may underestimate the probability in Nigerian women, in whom many carriers have no family history. Used with that caveat, they direct scarce tests to those most likely to carry a variant. In unselected Nigerian patients, where the carrier rate appears high, there is a reasonable argument for liberal testing of young women and all with triple-negative disease, if funds allow.`,
        },
        {
          title: `A breast clinic algorithm`,
          content: `The steps below summarise how a surgeon can handle hereditary risk in two common clinic situations.

**A woman with newly diagnosed breast cancer:**

1. Confirm the diagnosis with triple assessment (clinical examination, imaging and core biopsy with receptor status).
2. Take a three-generation pedigree, including the father's side.
3. Ask whether she meets testing criteria (age, triple-negative status, bilateral disease, male sex, ovarian or pancreatic cancer in the family, PARP inhibitor eligibility).
4. If she does, give structured pre-test counselling and send a germline sample early, before definitive surgery where possible.
5. Plan the index cancer treatment on standard grounds while the result is awaited; neoadjuvant chemotherapy gives useful time.
6. If a pathogenic variant is found, discuss at the multidisciplinary meeting: the local operation, the opposite breast, radiotherapy, platinum or PARP inhibitor use, and RRSO timing.
7. Begin cascade testing of adult relatives with a family letter.

**An unaffected woman worried about her family history:**

1. Take the pedigree and verify diagnoses where possible.
2. Estimate her risk category (population, moderate or high) using the family history or a risk tool.
3. If a relative carries a known variant, offer targeted testing for that variant.
4. If no variant is known, try to test a living affected relative first; test her directly only if none is available, and explain that a negative result may be uninformative.
5. Arrange surveillance, chemoprevention or risk-reducing surgery according to the result and her risk category.`,
        },
      ],
    },
    {
      title: `Genetic Counselling and Testing`,
      content: `Genetic testing is not an ordinary blood test. The result applies to the patient's relatives as well, cannot be "un-known", and may change decisions about surgery, children, marriage and employment. Testing should therefore sit within counselling, ideally by a clinical geneticist or trained genetic counsellor; where none is available, a trained surgeon or oncologist using a structured approach can do much of it.`,
      subsections: [
        {
          title: `Pre-test counselling`,
          content: `The pre-test discussion should cover:

- Why the test is being offered and what it looks for.
- The possible results: pathogenic variant, no variant found, or variant of uncertain significance.
- What a positive result would mean for her own treatment and future risk, and the options that follow.
- What it would mean for relatives, and the expectation (not a legal obligation) that she will share it.
- The limits of a negative result.
- Psychological impact, cost, confidentiality and the possibility of discrimination by employers or insurers.
- Consent, including consent for storage of the sample.

In a woman with a new cancer, **mainstreamed testing** is now common: the surgical or oncology team consents the patient with a short structured discussion and refers to genetics only those with a positive or uncertain result. This approach has been shown to work in busy services and speeds up treatment decisions.`,
        },
        {
          title: `How the test is done`,
          content: `1. **Choose the right person to test first.** The most informative person is an affected relative (ideally the youngest affected), because a negative result in an unaffected person who has not been compared with an affected relative is hard to interpret.
2. **Sample.** A blood sample in an EDTA tube or a saliva kit; buccal swabs are used by some laboratories. In a patient with a haematological malignancy or after allogeneic transplant, a skin fibroblast sample may be needed.
3. **Method.** Next-generation sequencing of the whole coding sequence of BRCA1 and BRCA2 (or a panel), with a method to detect large deletions and duplications (for example multiplex ligation-dependent probe amplification), which sequencing alone can miss.
4. **Targeted test.** When the family variant is known, relatives need only a cheaper test for that single variant.
5. **Turnaround.** Laboratories can return rapid results within a few weeks when treatment depends on them.

**Tumour testing** is different. Sequencing a tumour can find BRCA variants that are somatic (present only in the cancer) or germline. A tumour result suggesting a BRCA variant should prompt germline testing, because only a germline result has implications for the family.`,
        },
        {
          title: `Interpreting the result`,
          content: `Laboratories classify variants into five tiers following the ACMG/AMP framework (Richards and colleagues, 2015).

| Class | Meaning | Clinical action |
|---|---|---|
| Pathogenic | Causes increased cancer risk | Manage as a carrier; offer cascade testing |
| Likely pathogenic | Very probably causes increased risk | Manage as pathogenic |
| Variant of uncertain significance | Effect unknown | Do not use for decisions; manage on family history; await reclassification |
| Likely benign | Very probably harmless | Manage on family history |
| Benign | Harmless | Manage on family history |

**A true negative** is a negative result in a relative of a known carrier when the family variant has been tested for and is absent: her risk returns to that of the population (or the level set by the other side of her family).

**An uninformative negative** is a negative result in someone from a family where no variant has been found. It does not exclude hereditary risk: the cause may be a gene not tested, a variant not detectable by the method, or a relative who carries a variant not shared by the person tested. Such women are managed on the family history.

**A VUS** is common, particularly in populations underrepresented in genetic databases, and is a real problem in African patients, whose genetic diversity is the greatest of any population and is poorly captured in reference data. Most VUS are later reclassified as benign. Never perform risk-reducing surgery on the strength of a VUS.`,
        },
        {
          title: `Post-test counselling and cascade testing`,
          content: `- Explain the result in plain language, with written information.
- Give the personalised risk figures and lay out the options: surveillance, chemoprevention, risk-reducing surgery, and the treatment implications if she has cancer.
- Discuss family communication. A family letter written by the clinician, which the patient gives to relatives, explaining the variant and how they can be tested, greatly improves uptake.
- **Cascade testing** offers first-degree relatives (parents, siblings, children over 18) a targeted test, then extends outward as further carriers are found. It is one of the most cost-effective cancer prevention measures in medicine, because a single positive proband can identify several carriers who can then avoid cancer or have it found early.
- Arrange psychological support. Most people cope well, but anxiety, guilt about passing on a variant and survivor guilt in those who test negative are all recognised.`,
        },
      ],
    },
    {
      title: `Managing the Unaffected Carrier`,
      content: `An unaffected carrier has three broad options, which are not mutually exclusive: intensive surveillance, chemoprevention, and risk-reducing surgery. The choice is hers, made with full information, and may change with age and life plans.`,
      subsections: [
        {
          title: `Breast surveillance`,
          content: `Surveillance aims to find cancer early; it does not prevent it.

| Age | Typical recommendation (NCCN-style) |
|---|---|
| From 18 years | Breast awareness: knowing what is normal for her and reporting changes promptly |
| From 25 years | Clinical breast examination every 6–12 months; annual contrast-enhanced breast MRI |
| From 30 years | Annual mammography (often tomosynthesis) added to annual MRI, commonly staggered so that some imaging occurs every six months |
| After 75 years | Individualised |

Points to note:

- **MRI is the most sensitive test** in young women with dense breasts and is the backbone of surveillance. Mammography alone misses a substantial proportion of cancers in young carriers, partly because BRCA1 cancers grow fast and can look benign (well defined, round) on imaging.
- **Guidelines differ on ages.** NICE (CG164) offers annual MRI to BRCA carriers from 30 years (from 20 years in TP53 carriers) and starts mammography later, from 40 years; it does not mammogram TP53 carriers at all, to limit radiation exposure of young, repair-deficient breast tissue. NCCN starts MRI earlier, at 25 years.
- **Ultrasound** is a reasonable supplement or substitute where MRI is unavailable, but it is less sensitive than MRI and generates false positives.
- Interval cancers (found between scans) occur, especially in BRCA1 carriers.`,
        },
        {
          title: `Ovarian surveillance and its limits`,
          content: `Transvaginal ultrasound and serum CA-125 have been used to screen carriers, but there is no good evidence that they reduce ovarian cancer mortality, because most cancers found are already advanced. Surveillance is therefore not a substitute for risk-reducing salpingo-oophorectomy; it may be offered, with this caveat, to women who are deferring surgery. Symptom awareness (persistent bloating, early satiety, pelvic pain, change in bowel habit) should be taught.`,
        },
        {
          title: `Chemoprevention and reproductive factors`,
          content: `- **Tamoxifen** reduces breast cancer incidence by about a third to a half in high-risk women in general. Its effect in carriers is less certain: benefit is more plausible in BRCA2 carriers, whose cancers are usually ER positive, than in BRCA1 carriers. A usual regimen is tamoxifen 20 mg orally once daily for five years; lower-dose regimens are used in some settings. Risks include venous thromboembolism, endometrial cancer (post-menopausal women) and hot flushes.
- **Aromatase inhibitors** (anastrozole, exemestane) are options in post-menopausal high-risk women, with little carrier-specific data.
- **Tamoxifen after a first cancer** reduces contralateral cancer risk in carriers, according to observational data.
- **Combined oral contraceptives** reduce ovarian cancer risk in carriers by roughly a third to a half; any effect on breast cancer risk is small and debated.
- **Breast-feeding** may modestly reduce breast cancer risk, particularly in BRCA1 carriers.

None of these approaches matches the risk reduction achieved by surgery, and guidelines differ on how strongly to recommend chemoprevention in carriers.`,
        },
      ],
    },
    {
      title: `Risk-Reducing Surgery`,
      content: `Risk-reducing surgery offers the largest reduction in cancer risk available to a carrier. It is elective, irreversible and life changing, so it must be planned carefully, never rushed, and usually discussed over more than one consultation.`,
      subsections: [
        {
          title: `Risk-reducing bilateral mastectomy`,
          content: `**Benefit.** Prospective and retrospective cohorts (for example the PROSE consortium analysis by Rebbeck and colleagues, J Clin Oncol, 2004) show a reduction in breast cancer incidence of about 90% or more. A survival benefit for unaffected carriers is plausible but harder to prove, because intensive MRI surveillance already finds many cancers early.

**Why not 100%?** No mastectomy removes every breast cell; small amounts remain under skin flaps, in the axillary tail and on the chest wall. Rarely, an occult cancer is already present at the time of surgery, so preoperative imaging should be up to date and the specimen examined fully.

**Timing.** Usually offered from the mid-twenties onwards, guided by family ages of onset and the woman's life plans. Many women prefer to complete childbearing and breast-feeding first.

**Operative options:**

| Procedure | Description | Comments |
|---|---|---|
| Total (simple) mastectomy | Breast, nipple–areola complex and skin envelope removed | Simplest; no reconstruction or delayed reconstruction |
| Skin-sparing mastectomy | Breast and nipple removed, skin envelope preserved | Used with immediate reconstruction |
| Nipple-sparing mastectomy | Skin envelope and nipple–areola complex preserved | Good cosmetic outcome; oncologically acceptable for risk reduction in selected women, with careful dissection behind the nipple |

**Axillary surgery** is not required for risk-reducing mastectomy. Sentinel node biopsy is reserved for women with a known or suspected cancer.

**Reconstruction** may be immediate or delayed, using implants or tissue expanders, or autologous flaps (latissimus dorsi, or abdominal flaps such as the deep inferior epigastric perforator flap). Where reconstruction is not available or not wanted, a well-performed flat closure with external prostheses is a legitimate choice.

**Complications** include haematoma, seroma, infection, skin flap or nipple necrosis, implant loss, chronic pain, altered or absent sensation (nipple sensation is usually lost even when it is preserved), and psychological effects on body image and sexuality. Satisfaction is generally high when the decision has been well supported.`,
        },
        {
          title: `Risk-reducing salpingo-oophorectomy`,
          content: `**Benefit.** RRSO reduces ovarian, tubal and peritoneal cancer risk by about 80–96%, and cohorts (for example Domchek and colleagues, JAMA, 2010; Finch and colleagues, J Clin Oncol, 2014) associate it with lower all-cause mortality. It is the single most effective life-saving intervention for a BRCA1 carrier, because there is no effective ovarian screening. A small risk of primary peritoneal cancer remains.

**Timing (NCCN and most guidelines):**

- BRCA1 carriers: at 35–40 years, once childbearing is complete.
- BRCA2 carriers: reasonable to defer to 40–45 years, because ovarian cancer occurs later.

**Effect on breast cancer.** Older studies suggested premenopausal RRSO halved breast cancer risk. Later, better-designed analyses have weakened this conclusion, particularly for BRCA1 carriers; any benefit may be confined to BRCA2 carriers. Do not quote a firm 50% figure as fact.

**Operative principles:**

1. Laparoscopic approach in most women.
2. Peritoneal washings for cytology.
3. Inspection of the whole peritoneal cavity, including diaphragm, omentum and bowel surfaces.
4. Removal of both ovaries and the whole fallopian tubes, dividing the infundibulopelvic ligaments at least 2 cm proximal to the ovary and taking the tube to the uterine cornu.
5. Retrieval in a bag to avoid spillage.
6. Pathology examination with the SEE-FIM protocol; a STIC or occult cancer changes management.

Hysterectomy is not routinely required, though it may be considered (for example in women who will take tamoxifen, or because of a possible small excess of serous uterine cancer in BRCA1 carriers).

**Consequences of surgical menopause** before natural menopause: vasomotor symptoms, sexual dysfunction, bone loss and increased cardiovascular risk. **Hormone replacement therapy** after RRSO in a carrier without a breast cancer history is generally considered safe up to the age of natural menopause and is usually recommended; it is avoided in women who have had breast cancer.

**Risk-reducing salpingectomy with delayed oophorectomy** (removing the tubes first and the ovaries some years later) is being studied to postpone surgical menopause; it is not yet standard outside trials and must not be confused with opportunistic salpingectomy, which is offered to women at population risk having other pelvic surgery.

**Surgical complications** of RRSO are uncommon but include bleeding, port-site problems and injury to the bowel, bladder or ureter (the ureter runs close to the infundibulopelvic ligament). If an occult cancer or STIC is found, the patient is referred to a gynaecological oncologist for staging and treatment.`,
        },
      ],
    },
    {
      title: `The Carrier With Breast Cancer: Surgical Management`,
      content: `When a woman with newly diagnosed breast cancer is found to carry a BRCA variant, the treatment of the index cancer follows standard oncological principles, but the choice of local surgery, the management of the opposite breast and the use of systemic therapy are all influenced by her carrier status. Ideally the result is available before surgery, which is why rapid testing at diagnosis is valuable.`,
      subsections: [
        {
          title: `Breast conservation or mastectomy`,
          content: `**Breast-conserving surgery with radiotherapy is oncologically safe** for a carrier with an otherwise suitable tumour. Ipsilateral recurrence rates in the first decade are broadly similar to those in non-carriers; later, new primary cancers in the same breast become more common. Survival is not shown to be better with mastectomy for the index cancer.

The real issue is **future risk**: a young carrier keeps a high risk of new primary cancer in both breasts for the rest of her life. The choice is therefore between:

1. Breast-conserving surgery with radiotherapy and intensive MRI surveillance of both breasts.
2. Mastectomy of the affected breast, with or without reconstruction, and surveillance of the other.
3. Bilateral mastectomy (therapeutic on one side, risk-reducing on the other), with or without reconstruction.

Factors to weigh:

- **Prognosis of the index cancer.** A woman with a high risk of dying from her current cancer gains little from preventing a future one. Bilateral surgery is usually deferred until the prognosis is clearer and treatment is complete.
- **Age.** The younger the woman, the greater the cumulative future risk.
- **Gene.** BRCA1 carriers have a higher contralateral risk than BRCA2 carriers.
- **Her wishes, body image and support**, and the availability of reconstruction and MRI surveillance.

Contralateral risk-reducing mastectomy reduces contralateral cancer substantially. Evidence that it improves survival is observational and confounded, and a woman should not be told it will definitely prolong her life.`,
        },
        {
          title: `The axilla and the operative details`,
          content: `- Axillary staging follows standard rules: sentinel lymph node biopsy for a clinically and radiologically node-negative axilla, axillary clearance or targeted approaches for node-positive disease according to local protocols. Carrier status does not by itself change axillary management.
- Sentinel node biopsy is not needed on the risk-reducing side.
- When bilateral mastectomy with reconstruction is planned, coordinate with the plastic surgeon and the radiotherapist, because post-mastectomy radiotherapy affects the choice and timing of reconstruction.
- In women having neoadjuvant chemotherapy, a test result often returns during treatment and allows a single definitive operation to be planned.
- Remember RRSO: a carrier with breast cancer still faces her ovarian risk, and RRSO should be planned at the appropriate age, coordinated with other surgery where convenient.`,
        },
        {
          title: `Radiotherapy in carriers`,
          content: `- Radiotherapy is not contraindicated in BRCA1 or BRCA2 carriers, and they do not have clinically important excess acute or late toxicity.
- It is used on the usual indications after breast conservation and after mastectomy.
- The situation is different for **TP53 (Li–Fraumeni) carriers**, in whom radiation increases the risk of radiation-induced sarcoma and new cancers; mastectomy is generally preferred to avoid radiotherapy. This is a reason to know the result of panel testing before surgery.
- Unnecessary diagnostic radiation in young carriers should be kept low, which is why MRI is favoured for surveillance.`,
        },
      ],
    },
    {
      title: `Systemic Therapy: Platinum Drugs and PARP Inhibitors`,
      content: `The DNA repair defect that causes BRCA-associated cancer is also its weakness. Drugs that create damage needing homologous recombination for repair, or that block the backup repair pathways, kill BRCA-deficient cancer cells while largely sparing normal cells, which still have one working copy of the gene.`,
      subsections: [
        {
          title: `Synthetic lethality`,
          content: `Two genetic defects are **synthetically lethal** when either alone is tolerated but the combination kills the cell. PARP enzymes repair single-strand breaks. When PARP is inhibited, single-strand breaks persist and become double-strand breaks when the replication fork reaches them. A normal cell repairs these by homologous recombination; a BRCA-deficient tumour cell cannot, so it accumulates lethal damage and dies. PARP inhibitors also "trap" the PARP enzyme on DNA, which is itself toxic to replicating cells.

The normal cells of a carrier still have one functional BRCA allele, so they can repair the damage. This gives a therapeutic window, making PARP inhibitors a model of targeted therapy based on the biology of the germline defect (Farmer and colleagues; Bryant and colleagues, Nature, 2005).`,
        },
        {
          title: `PARP inhibitors in breast cancer`,
          content: `| Setting | Evidence | Drug and usual dose |
|---|---|---|
| Adjuvant, high-risk HER2-negative early breast cancer with germline BRCA variant, after standard chemotherapy and surgery | OlympiA trial (Tutt and colleagues, NEJM, 2021): improved invasive disease-free survival, with an overall survival benefit reported on later follow-up | Olaparib 300 mg orally twice daily (tablets) for one year |
| Metastatic HER2-negative breast cancer with germline BRCA variant | OlympiAD (Robson and colleagues, NEJM, 2017) and EMBRACA (Litton and colleagues, NEJM, 2018): longer progression-free survival than physician's-choice chemotherapy | Olaparib 300 mg orally twice daily; or talazoparib 1 mg orally once daily |

Practical points:

- Toxicities include anaemia (common, sometimes needing transfusion), neutropenia, thrombocytopenia, nausea and fatigue, and a small risk of myelodysplastic syndrome or acute myeloid leukaemia. Full blood counts are monitored regularly.
- Doses are reduced in renal impairment and adjusted for interacting drugs (strong CYP3A inhibitors and inducers in the case of olaparib).
- PARP inhibitors are contraindicated in pregnancy, and effective contraception is needed.
- Eligibility depends on a **germline** BRCA result, which is why testing at diagnosis has become a treatment decision, not just a family-risk question.
- Resistance develops, often through secondary "reversion" mutations that restore BRCA function.`,
        },
        {
          title: `Chemotherapy and endocrine therapy`,
          content: `- **Platinum agents** (carboplatin, cisplatin) cross-link DNA, damage that needs homologous recombination for repair. In the TNT trial (Tutt and colleagues, Nature Medicine, 2018) in metastatic triple-negative or BRCA-associated breast cancer, carboplatin produced roughly double the response rate of docetaxel in germline BRCA carriers, although not in unselected patients. Carboplatin is also added to neoadjuvant regimens for triple-negative disease, regardless of carrier status, in many centres.
- Standard anthracycline and taxane regimens remain the backbone of adjuvant and neoadjuvant chemotherapy for carriers, chosen on the usual tumour characteristics.
- **Endocrine therapy** is given for ER-positive cancers (common in BRCA2 carriers) exactly as in non-carriers; tamoxifen also reduces contralateral risk.
- **HER2-directed therapy** is given for the rare HER2-positive carrier cancers on standard indications.
- **Immunotherapy** for triple-negative disease is used on standard indications; carrier status does not change eligibility.`,
        },
      ],
    },
    {
      title: `Prognosis and Follow-Up`,
      content: `**Stage for stage, survival is similar.** The large prospective POSH study (Copson and colleagues, Lancet Oncol, 2018) of young women with breast cancer in the United Kingdom found no significant difference in overall survival between BRCA carriers and non-carriers after adjustment for known prognostic factors. BRCA1 carriers with triple-negative disease may have a better early outcome, possibly reflecting chemosensitivity, though data conflict. The worse crude outcome seen in some older series reflected the aggressive phenotype (high grade, ER negative) rather than the gene itself.

**What determines a carrier's long-term outcome** is often not the first cancer but the next one: a contralateral breast cancer or an ovarian cancer. Long-term survival therefore depends heavily on the uptake of RRSO and on surveillance or risk-reducing surgery of the remaining breast tissue.

**Follow-up of a treated carrier should include:**

- Standard follow-up for the treated cancer, including clinical review and imaging of the treated breast if conserved.
- Annual MRI and mammography of any remaining breast tissue for as long as the woman remains fit.
- Timely RRSO at the age appropriate for her gene.
- Review of family communication and cascade testing.
- Attention to menopause, bone health and fertility, and to psychological well-being.
- Re-contact if a VUS in her family is reclassified, or if new management options appear.`,
    },
    {
      title: `Special Groups`,
      content: `The general principles above are modified in several groups.`,
      subsections: [
        {
          title: `Men`,
          content: `- Any man with breast cancer should be offered germline testing; a substantial minority carry a variant, most often in BRCA2.
- Male BRCA2 carriers should be taught breast self-examination and, under NCCN guidance, have annual clinical breast examination from about 35 years; NCCN suggests considering annual mammography in BRCA2 men from about 50 years (or earlier if a male relative was affected young), but this is not universal practice.
- Prostate cancer screening with PSA is usually recommended from about 40 years for BRCA2 carriers (and considered for BRCA1 carriers), because their prostate cancers are often early and aggressive.
- Men transmit the variant to daughters and sons with equal probability, and their unaffected status often hides the family history.`,
        },
        {
          title: `Pregnancy and fertility`,
          content: `- **Pregnancy-associated breast cancer** (during pregnancy or within the year after) is over-represented among carriers because both are concentrated in young women. Management follows the principles for any pregnancy-associated cancer: ultrasound and core biopsy for diagnosis, mastectomy or breast conservation in pregnancy, anthracycline-based chemotherapy after the first trimester, and radiotherapy, tamoxifen, HER2 antibodies and PARP inhibitors avoided until after delivery.
- **Fertility** may be reduced by chemotherapy; discuss fertility preservation (embryo or oocyte freezing) before treatment. Some evidence suggests BRCA1 carriers have lower ovarian reserve.
- **Pregnancy after breast cancer** in a carrier does not appear to worsen survival, on current observational evidence.
- **Reproductive options** for carriers include natural conception with the 50% risk to each child, prenatal diagnosis, or in vitro fertilisation with preimplantation genetic testing. Ethical, religious and cultural values strongly shape these choices and must be respected.`,
        },
        {
          title: `Children and adolescents`,
          content: `- Children are not tested for BRCA variants, because the cancer risk is in adulthood, there is no intervention that would begin in childhood, and testing removes the child's own right to decide. Testing is offered from 18 years, when the person can consent.
- An exception is a child with features of biallelic disease, such as Fanconi anaemia (biallelic BRCA2), who is investigated in paediatric haematology.
- Li–Fraumeni syndrome (TP53) is different: childhood cancers occur, and surveillance from childhood is recommended, so testing of children is considered.
- Breast lumps in adolescent girls from carrier families are almost always benign (fibroadenomas); investigate with ultrasound, not mammography.`,
        },
        {
          title: `The elderly`,
          content: `- Older women with breast cancer are less likely to carry a variant, but testing is still relevant when there is a strong family history, ovarian or pancreatic cancer in the family, or when PARP inhibitor eligibility is in question.
- A positive result in an older patient is often most valuable for her children and grandchildren.
- Risk-reducing surgery is rarely appropriate in an elderly unaffected carrier, but RRSO may still be discussed while she remains fit, because ovarian cancer risk persists.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `In much of Nigeria the barriers to hereditary cancer care are cost, access and awareness, not knowledge. Germline testing is usually paid for out of pocket, samples are often sent abroad or to a few private laboratories, MRI is scarce and expensive, few clinical geneticists or genetic counsellors are available, and stigma about cancer and about "family diseases" can make relatives reluctant to be tested. Good care is still possible by prioritising the measures that give the most benefit for the least cost.`,
      subsections: [
        {
          title: `A pragmatic approach`,
          content: `1. **Take a pedigree for every breast cancer patient.** It costs nothing and identifies the families most likely to benefit.
2. **Prioritise testing** for those most likely to carry a variant or to benefit directly: women diagnosed young, those with triple-negative disease, men with breast cancer, women with ovarian cancer, and patients for whom a PARP inhibitor is a realistic option. Use probability tools when tests are rationed.
3. **Use full-gene sequencing,** not founder panels designed for other populations, because Nigerian variants differ.
4. **Test the affected person first,** then use the cheaper single-variant test for relatives. One positive proband with cascade testing gives far more value than many tests in unaffected women without a known family variant.
5. **Teach breast awareness and clinical breast examination** to carriers and at-risk relatives; where MRI is unavailable, combine clinical examination with ultrasound in young women and mammography from 30 years, accepting lower sensitivity.
6. **Offer RRSO** at the right age to BRCA1 and BRCA2 carriers; it is a relatively inexpensive laparoscopic or open procedure with the largest mortality benefit, and it can be performed by trained gynaecologists in most teaching hospitals.
7. **Offer risk-reducing or contralateral mastectomy without reconstruction** where reconstruction is unavailable, after full counselling; it is an acceptable option.
8. **Build counselling capacity** through trained nurses and doctors using structured scripts, family letters and written information in the local languages.
9. **Record and share data** within ethical frameworks, because better African reference data will reduce the burden of variants of uncertain significance.
10. **Refer** where possible to centres with genetics services and access to PARP inhibitors, including through patient-assistance programmes and clinical trials.`,
        },
        {
          title: `Ethical and cultural considerations`,
          content: `- Confidentiality: the result belongs to the patient, but relatives may be at serious risk. Encourage disclosure, help her do it, and seek senior and ethical advice in the rare case where she refuses and relatives face grave avoidable harm.
- Marriage and family: carrier status may affect marriage prospects in some communities. Discuss how and when to share the information.
- Gender and decision making: respect the patient's autonomy while recognising that spouses and families often take part in decisions; obtain consent from the patient herself.
- Avoid fatalism: emphasise that a carrier has choices that can reduce her risk greatly, and that most relatives who test negative return to population risk.`,
        },
      ],
    },
  ],

  keyPoints: [
    `BRCA1 (chromosome 17q21) and BRCA2 (chromosome 13q12–13) are tumour suppressor genes whose proteins repair double-strand DNA breaks by homologous recombination.`,
    `Germline pathogenic variants are inherited as autosomal dominant traits with incomplete penetrance; each child of a carrier has a 50% chance of inheriting it, and transmission through the father is common and easily missed.`,
    `Cancer requires loss of the second, normal allele in the target cell (Knudson two-hit hypothesis), which explains young onset and bilateral disease.`,
    `Breast cancer risk to age 80 is about 72% for BRCA1 and 69% for BRCA2; ovarian cancer risk is about 44% for BRCA1 and 17% for BRCA2.`,
    `BRCA1 cancers are typically high-grade, triple-negative and basal-like; BRCA2 cancers are usually ER positive and resemble sporadic cancers.`,
    `BRCA2 carriers have the greater risk of male breast cancer and aggressive prostate cancer; both genes raise pancreatic cancer risk.`,
    `In unselected Nigerian women with breast cancer, roughly one in seven (about 15%) carry a pathogenic variant in a susceptibility gene, mostly BRCA1 and BRCA2, often without a reported family history, so full-gene sequencing is needed.`,
    `Indications for testing include young age at diagnosis, triple-negative disease, bilateral or multiple primaries, male breast cancer, ovarian or pancreatic cancer, a known family variant and PARP inhibitor eligibility; guidelines differ on age cut-offs.`,
    `A variant of uncertain significance must not guide management; a negative result is reassuring only when the known family variant has been excluded.`,
    `Breast surveillance for carriers centres on annual MRI from 25 years, with mammography added from 30 years; ovarian screening does not reduce mortality.`,
    `Risk-reducing mastectomy reduces breast cancer incidence by about 90% or more; RRSO reduces tubo-ovarian cancer risk by about 80–96% and lowers all-cause mortality.`,
    `Breast conservation is oncologically safe in carriers; bilateral surgery is about preventing future primaries and is weighed against the prognosis of the index cancer.`,
    `PARP inhibitors exploit synthetic lethality; adjuvant olaparib for one year improves outcome in high-risk HER2-negative early breast cancer in germline carriers.`,
  ],

  examTips: [
    `Know the chromosome locations, the inheritance pattern and the gene-specific risk table; examiners often ask you to contrast BRCA1 with BRCA2.`,
    `When given a young woman with triple-negative breast cancer, always mention genetic counselling and germline testing in your management plan.`,
    `Explain synthetic lethality clearly in two or three sentences: PARP inhibition converts single-strand breaks into double-strand breaks that BRCA-deficient cells cannot repair.`,
    `State that risk-reducing salpingo-oophorectomy, not ovarian screening, is the intervention that saves lives, and give the timing for each gene.`,
    `Distinguish a true negative (family variant excluded) from an uninformative negative (no variant known in the family); this distinction is a favourite viva question.`,
    `In a long case of breast cancer, a three-generation pedigree including the father's side earns marks and shows understanding.`,
  ],

  clinicalPearls: [
    `A man with breast cancer has hereditary disease until proven otherwise; offer him testing and think of his daughters.`,
    `BRCA1 cancers can look benign on imaging, round and well circumscribed, and grow quickly; do not dismiss a "fibroadenoma" in a young carrier without tissue diagnosis.`,
    `Always ask about the father's family: an unaffected father with three sisters who had breast cancer is a classic route of inheritance.`,
    `A hysterectomy with removal of the ovaries in a relative can hide a family's ovarian cancer risk; ask why and when it was done.`,
    `Test the affected relative first; testing an unaffected woman from an untested family gives a negative result that means very little.`,
    `RRSO must remove the whole tube to the cornu, and the pathologist must be told it is a risk-reducing specimen so that the fimbriae are fully examined.`,
    `Before bilateral mastectomy is offered to a newly diagnosed carrier, ask whether her current cancer is likely to be cured; prevention matters most to the woman who will live long enough to benefit.`,
    `In Li–Fraumeni syndrome, avoid radiotherapy where possible and avoid mammography in surveillance, which is a reason to know a panel result before surgery.`,
  ],

  commonMistakes: [
    `Assuming that a negative family history excludes a BRCA variant, particularly in small families, families with few women, or where relatives died undiagnosed.`,
    `Acting on a variant of uncertain significance, such as offering risk-reducing surgery, instead of managing on the family history and awaiting reclassification.`,
    `Using founder-variant panels designed for Ashkenazi or European populations in Nigerian patients, missing most of the variants found in West Africa.`,
    `Relying on mammography alone, or on ovarian ultrasound and CA-125, as adequate surveillance for a young carrier.`,
    `Telling a newly diagnosed carrier that breast conservation is unsafe or that bilateral mastectomy will definitely improve her survival.`,
    `Offering BRCA testing to children or adolescents for adult-onset risk, rather than waiting until they can consent at 18 years.`,
    `Forgetting the ovaries in a carrier treated for breast cancer, so that RRSO is never arranged.`,
  ],

  references: [
    `Kuchenbaecker KB, Hopper JL, Barnes DR, et al. Risks of breast, ovarian, and contralateral breast cancer for BRCA1 and BRCA2 mutation carriers. JAMA. 2017;317(23):2402–2416.`,
    `Zheng Y, Walsh T, Gulsuner S, et al. Inherited breast cancer in Nigerian women. Journal of Clinical Oncology. 2018;36(28):2820–2825.`,
    `Huo D, Ikpatt F, Khramtsov A, et al. Population differences in breast cancer: survey in indigenous African women reveals over-representation of triple-negative breast cancer. Journal of Clinical Oncology. 2009;27(27):4515–4521.`,
    `Tutt ANJ, Garber JE, Kaufman B, et al. Adjuvant olaparib for patients with BRCA1- or BRCA2-mutated breast cancer (OlympiA). New England Journal of Medicine. 2021;384(25):2394–2405.`,
    `Robson M, Im SA, Senkus E, et al. Olaparib for metastatic breast cancer in patients with a germline BRCA mutation (OlympiAD). New England Journal of Medicine. 2017;377(6):523–533.`,
    `Litton JK, Rugo HS, Ettl J, et al. Talazoparib in patients with advanced breast cancer and a germline BRCA mutation (EMBRACA). New England Journal of Medicine. 2018;379(8):753–763.`,
    `Tutt A, Tovey H, Cheang MCU, et al. Carboplatin in BRCA1/2-mutated and triple-negative breast cancer BRCAness subgroups: the TNT trial. Nature Medicine. 2018;24(5):628–637.`,
    `Farmer H, McCabe N, Lord CJ, et al. Targeting the DNA repair defect in BRCA mutant cells as a therapeutic strategy. Nature. 2005;434:917–921.`,
    `Rebbeck TR, Friebel T, Lynch HT, et al. Bilateral prophylactic mastectomy reduces breast cancer risk in BRCA1 and BRCA2 mutation carriers: the PROSE Study Group. Journal of Clinical Oncology. 2004;22(6):1055–1062.`,
    `Copson ER, Maishman TC, Tapper WJ, et al. Germline BRCA mutation and outcome in young-onset breast cancer (POSH): a prospective cohort study. Lancet Oncology. 2018;19(2):169–180.`,
    `Richards S, Aziz N, Bale S, et al. Standards and guidelines for the interpretation of sequence variants: a joint consensus recommendation of the ACMG and AMP. Genetics in Medicine. 2015;17(5):405–424.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Genetic/Familial High-Risk Assessment: Breast, Ovarian, Pancreatic, and Prostate. Current version.`,
    `National Institute for Health and Care Excellence. Familial breast cancer: classification, care and managing breast cancer and related risks in people with a family history of breast cancer (CG164). London: NICE; 2013, updated.`,
    `Bedrosian I, Somerfield MR, Achatz MI, et al. Germline testing in patients with breast cancer: ASCO–Society of Surgical Oncology guideline. Journal of Clinical Oncology. 2024.`,
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapter on the breast.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman has a grade 3 invasive carcinoma of no special type that is oestrogen receptor negative, progesterone receptor negative and HER2 negative. She reports no family history of cancer, though her father was an only child. Which germline variant is she most likely to carry, if she carries one?`,
      options: [
        `CHEK2`,
        `BRCA1`,
        `BRCA2`,
        `CDH1`,
        `ATM`,
      ],
      correctAnswer: 1,
      explanation: `Young-onset, high-grade, triple-negative (basal-like) breast cancer is the classic BRCA1 phenotype, and this pattern is an indication for testing even without family history; a small paternal family gives little information. BRCA2 cancers are usually ER positive and resemble sporadic cancers. CHEK2 and ATM are moderate-penetrance genes typically associated with ER-positive disease. CDH1 is associated with lobular cancer and hereditary diffuse gastric cancer, not triple-negative ductal carcinoma.`,
    },
    {
      id: 'q2',
      question: `A medical student asks why a carrier of a germline BRCA1 variant does not develop cancer in every tissue, given that every cell carries the variant. Which mechanism best explains how a single breast cell becomes malignant in a carrier?`,
      options: [
        `Dominant-negative action of the mutant protein poisoning the normal protein in every cell`,
        `Haploinsufficiency causing immediate failure of DNA repair in all breast cells`,
        `Activation of an oncogene by the inherited variant`,
        `Loss of the remaining normal allele in that cell, followed by further mutations`,
        `Methylation of the mutant allele so that it is silenced`,
      ],
      correctAnswer: 3,
      explanation: `Under Knudson's two-hit hypothesis, the inherited variant is the first hit; one normal allele is sufficient for repair, so cells function normally until the second allele is lost, usually by deletion seen as loss of heterozygosity, followed by mutations such as TP53. BRCA1 is a tumour suppressor, not an oncogene. Haploinsufficiency and dominant-negative effects would produce widespread defects from birth. Silencing the mutant allele would not cause cancer.`,
    },
    {
      id: 'q3',
      question: `A 29-year-old unaffected woman is found to carry a pathogenic BRCA1 variant after her mother died of ovarian cancer. She asks which single intervention will most reduce her risk of dying from cancer. What is the best answer?`,
      options: [
        `Risk-reducing salpingo-oophorectomy at 35–40 years once childbearing is complete`,
        `Six-monthly transvaginal ultrasound and CA-125 from now`,
        `Tamoxifen 20 mg daily for five years`,
        `Annual mammography from 25 years`,
        `Combined oral contraceptive pill until menopause`,
      ],
      correctAnswer: 0,
      explanation: `RRSO reduces tubo-ovarian cancer risk by about 80–96% and is associated with lower all-cause mortality; because no effective ovarian screening exists, it is the key life-saving step for a BRCA1 carrier, timed at 35–40 years. Ultrasound and CA-125 do not reduce ovarian cancer mortality. Tamoxifen has uncertain benefit in BRCA1 carriers, whose cancers are mostly ER negative. Mammography alone is insensitive in young carriers. The oral contraceptive reduces ovarian risk only partly.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man presents with a 2 cm hard retroareolar mass; core biopsy shows invasive ductal carcinoma, ER positive. His sister had breast cancer at 47. Which statement about his genetic assessment is most accurate?`,
      options: [
        `Testing is not indicated because his tumour is ER positive`,
        `BRCA1 is the gene most likely to be involved`,
        `His sons cannot inherit a variant from him because breast cancer risk is sex-limited`,
        `Testing should wait until his sister has been tested`,
        `He should be offered germline testing, BRCA2 being the most likely gene`,
      ],
      correctAnswer: 4,
      explanation: `Male breast cancer is an indication for germline testing at any age, and BRCA2 is the commonest gene involved; male cancers are typically ER positive, so receptor status does not exclude hereditary disease. BRCA1 carries a much smaller male breast cancer risk. Autosomal inheritance means sons and daughters each have a 50% chance. Although testing an affected relative is useful, he is himself affected and the most informative person to test, so there is no reason to wait.`,
    },
    {
      id: 'q5',
      question: `A 31-year-old woman's paternal aunt is known to carry a pathogenic BRCA2 variant. Targeted testing of the woman for that exact variant is negative. How should her breast cancer risk now be described?`,
      options: [
        `Uninformative; she still needs high-risk MRI surveillance`,
        `Uncertain until her father has been tested`,
        `Reduced to approximately that of the general population, unless there is other family history`,
        `Moderately raised, requiring annual mammography from 30 years`,
        `Raised, because a negative test may be a laboratory error`,
      ],
      correctAnswer: 2,
      explanation: `This is a true negative: the known family variant has been specifically excluded, so her risk returns to roughly population level, provided there is no separate family history on her mother's side. An uninformative negative applies only when no variant has been identified in the family. Testing her father would add nothing, because she has not inherited the variant whatever his status. Laboratory error is rare, and high-risk surveillance is unnecessary.`,
    },
    {
      id: 'q6',
      question: `Germline testing of a 40-year-old woman with breast cancer reports a variant of uncertain significance in BRCA2. She has one aunt with breast cancer at 62 and asks for bilateral mastectomy and RRSO. What is the most appropriate response?`,
      options: [
        `Manage her on her personal and family history, without using the variant for decisions, and await reclassification`,
        `Proceed with bilateral mastectomy and RRSO, as for a pathogenic variant`,
        `Offer cascade testing for the variant to her sisters and daughters`,
        `Repeat the test at another laboratory and act if the result is the same`,
        `Reassure her that the result is benign and discharge to routine care`,
      ],
      correctAnswer: 0,
      explanation: `A variant of uncertain significance cannot guide management; most are eventually reclassified as benign. Her treatment and risk management should be based on her cancer and family history, with recall if the variant is reclassified. Surgery or cascade testing on the strength of a VUS risks harm and false reassurance or alarm in relatives. Repeating the test confirms only that the variant is present, not its effect. Calling it benign is equally inaccurate.`,
    },
    {
      id: 'q7',
      question: `A 36-year-old woman with a 2.5 cm unifocal grade 3 triple-negative breast cancer and a clinically negative axilla is found to carry a BRCA1 variant before surgery. She has completed her family. She asks whether lumpectomy is safe. Which statement is most accurate?`,
      options: [
        `Breast conservation is contraindicated because radiotherapy is unsafe in BRCA1 carriers`,
        `Mastectomy improves her overall survival from this cancer compared with breast conservation`,
        `Breast conservation with radiotherapy is oncologically safe for this cancer, but her future risk of new cancers in both breasts must be discussed`,
        `Bilateral mastectomy should be performed immediately, before chemotherapy, to prevent metastasis`,
        `She should have axillary clearance because carriers have a higher rate of nodal involvement`,
      ],
      correctAnswer: 2,
      explanation: `Breast-conserving surgery with radiotherapy gives similar early local control and survival in carriers; radiotherapy is not contraindicated in BRCA carriers (unlike TP53 carriers). The real issue is her high lifetime risk of new ipsilateral and contralateral primaries, which bilateral mastectomy addresses but which has not been proven to improve survival. Bilateral surgery does not prevent metastasis from the index cancer. Axillary management follows standard rules: sentinel node biopsy for a clinically negative axilla.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old woman completed neoadjuvant chemotherapy and surgery for a HER2-negative, ER-negative breast cancer with residual invasive disease. Germline testing shows a pathogenic BRCA2 variant. Which additional treatment has been shown in a randomised trial to improve her invasive disease-free survival?`,
      options: [
        `Tamoxifen 20 mg daily for five years`,
        `Trastuzumab for one year`,
        `Bevacizumab for one year`,
        `Risk-reducing salpingo-oophorectomy alone`,
        `Olaparib 300 mg orally twice daily for one year`,
      ],
      correctAnswer: 4,
      explanation: `The OlympiA trial showed that one year of adjuvant olaparib in germline BRCA carriers with high-risk HER2-negative early breast cancer, including residual disease after neoadjuvant chemotherapy, improved invasive disease-free survival, with later overall survival benefit. Tamoxifen is not useful for ER-negative disease. Trastuzumab requires HER2-positive cancer. Bevacizumab has no adjuvant role in breast cancer. RRSO is indicated for her ovarian risk but is not the adjuvant treatment shown to improve breast cancer outcome.`,
    },
    {
      id: 'q9',
      question: `A pharmacology tutor asks why olaparib kills BRCA-deficient cancer cells but largely spares the normal cells of the same carrier. What is the best explanation?`,
      options: [
        `Normal cells lack PARP enzymes, so the drug has no target in them`,
        `Normal cells retain one functional BRCA allele and can repair resulting double-strand breaks by homologous recombination`,
        `Olaparib is concentrated in breast tissue by oestrogen receptors`,
        `Olaparib directly binds the mutant BRCA protein and triggers apoptosis`,
        `Normal cells repair the damage by non-homologous end joining, which tumour cells lack`,
      ],
      correctAnswer: 1,
      explanation: `PARP inhibition leaves single-strand breaks that become double-strand breaks at replication. Normal carrier cells still have one working BRCA allele and repair them by homologous recombination; tumour cells, having lost the second allele, cannot, and die. This synthetic lethality gives the therapeutic window. All cells contain PARP. The drug does not target BRCA protein or oestrogen receptors. Tumour cells actually rely more heavily on error-prone end joining, not less.`,
    },
    {
      id: 'q10',
      question: `A 26-year-old unaffected BRCA1 carrier with dense breasts asks about breast surveillance. MRI is available. According to NCCN-style recommendations, which programme is most appropriate now?`,
      options: [
        `Annual mammography alone`,
        `Six-monthly breast ultrasound alone`,
        `No imaging until 40 years, with breast awareness only`,
        `Annual contrast-enhanced breast MRI with clinical breast examination every 6–12 months, adding mammography from 30 years`,
        `Annual mammography and CA-125 measurement`,
      ],
      correctAnswer: 3,
      explanation: `Breast MRI is the most sensitive test in young women with dense breasts and is recommended annually from 25 years, with clinical examination every 6–12 months and mammography added from 30 years. Mammography alone misses many cancers in young carriers and adds radiation. Ultrasound is a fallback where MRI is unavailable, being less sensitive. Waiting until 40 ignores the steep rise in BRCA1 risk from the late twenties. CA-125 has no role in breast surveillance.`,
    },
    {
      id: 'q11',
      question: `A 42-year-old BRCA2 carrier undergoes laparoscopic risk-reducing salpingo-oophorectomy. Which operative step is most important in reducing the chance of missing or leaving behind occult malignancy?`,
      options: [
        `Removing the ovaries while leaving the tubes to preserve blood supply to the uterus`,
        `Routine total abdominal hysterectomy in every patient`,
        `Removal of both ovaries and the entire fallopian tubes, peritoneal washings, and full fimbrial sectioning by the pathologist`,
        `Frozen section of the ovaries with oophorectomy only if malignancy is found`,
        `Preoperative CA-125 with surgery only if it is raised`,
      ],
      correctAnswer: 2,
      explanation: `Many carrier tubo-ovarian cancers start as serous tubal intraepithelial carcinoma in the fimbria, so the whole tube must be removed with the ovaries, washings taken, the peritoneum inspected, and the specimen examined with a protocol that sections the fimbria fully. Leaving the tubes defeats the purpose. Hysterectomy is optional, not routine. Frozen section and CA-125 are insensitive for occult microscopic disease, and the operation is indicated regardless of their results.`,
    },
    {
      id: 'q12',
      question: `A 38-year-old woman with newly diagnosed breast cancer in Enugu has no relatives with cancer. Her surgeon wishes to request BRCA testing from an overseas laboratory that offers a cheap panel of the three Ashkenazi Jewish founder variants or a more expensive full-gene sequencing test. Which is most appropriate?`,
      options: [
        `Full-gene sequencing of BRCA1 and BRCA2 with deletion and duplication analysis`,
        `The Ashkenazi founder panel, because it is cheaper and detects most variants worldwide`,
        `No testing, because she has no family history`,
        `Tumour testing only, because germline testing adds nothing`,
        `Testing her unaffected sister first`,
      ],
      correctAnswer: 0,
      explanation: `Nigerian carriers mostly have variants that differ from European founder variants, so founder panels would miss nearly all of them; full sequencing with deletion and duplication analysis is needed. Nigerian data show many carriers lack a reported family history, so its absence does not exclude testing. Tumour testing cannot distinguish germline from somatic variants without a germline test. The affected patient, not an unaffected sister, is the most informative person to test first.`,
    },
    {
      id: 'q13',
      question: `A 27-year-old woman with breast cancer has a sister with osteosarcoma at 14 and a brother who died of a brain tumour at 9. Her tumour is HER2 positive. If she needs radiotherapy, which inherited condition would most change that decision?`,
      options: [
        `BRCA2 variant`,
        `CHEK2 variant`,
        `PTEN variant (Cowden syndrome)`,
        `BRCA1 variant`,
        `TP53 variant (Li–Fraumeni syndrome)`,
      ],
      correctAnswer: 4,
      explanation: `Early-onset breast cancer, often HER2 positive, with childhood sarcoma and brain tumours in siblings suggests Li–Fraumeni syndrome. TP53 carriers are at risk of radiation-induced cancers, so mastectomy is generally preferred to avoid radiotherapy, and mammography is avoided in surveillance. Radiotherapy is not contraindicated in BRCA1 or BRCA2 carriers. CHEK2 is moderate penetrance and does not change radiotherapy decisions. Cowden syndrome features macrocephaly, skin lesions and thyroid and endometrial cancer.`,
    },
    {
      id: 'q14',
      question: `A 33-year-old woman asks whether her 12-year-old daughter should be tested now for the BRCA1 variant the mother carries. What is the most appropriate advice?`,
      options: [
        `Test now so that MRI surveillance can begin at puberty`,
        `Defer testing until the daughter is 18 and can make her own informed decision`,
        `Test now, because the result will determine whether she should use the oral contraceptive`,
        `Test only if the daughter develops a breast lump`,
        `Testing is never indicated in relatives of carriers`,
      ],
      correctAnswer: 1,
      explanation: `BRCA-associated risks are of adult-onset disease, and no surveillance or prevention begins in childhood, so testing is deferred until 18, preserving the child's autonomy. MRI surveillance begins at 25, not puberty. Contraceptive decisions in an adolescent do not depend on carrier status. Breast lumps in adolescents are almost always fibroadenomas and do not justify testing. Cascade testing of adult relatives is strongly encouraged, so the statement that it is never indicated is wrong.`,
    },
    {
      id: 'q15',
      question: `A 47-year-old unaffected BRCA1 carrier who had RRSO at 39 asks about her breast cancer risk. Which statement best reflects current evidence?`,
      options: [
        `Her breast cancer risk has been halved, so she no longer needs breast MRI`,
        `RRSO eliminated her breast cancer risk`,
        `Hormone replacement therapy after RRSO has doubled her breast cancer risk`,
        `Any reduction in breast cancer risk from RRSO is uncertain, particularly in BRCA1 carriers, so breast surveillance or surgery should continue`,
        `Her breast cancer risk has now become greater than before surgery`,
      ],
      correctAnswer: 3,
      explanation: `Early studies suggested premenopausal RRSO halved breast cancer risk, but later better-designed analyses weakened this, especially for BRCA1 carriers, whose cancers are mostly ER negative. Breast surveillance or risk-reducing mastectomy remains necessary. RRSO does not eliminate breast risk. Short-term HRT to the age of natural menopause appears safe in unaffected carriers after RRSO and has not been shown to double risk. RRSO does not increase breast cancer risk.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old unaffected BRCA2 carrier opts for bilateral risk-reducing mastectomy with immediate implant reconstruction. Which statement about the operation is most accurate?`,
      options: [
        `Bilateral sentinel lymph node biopsy should be performed routinely`,
        `A nipple-sparing or skin-sparing mastectomy is acceptable, and the risk of breast cancer is reduced by about 90% or more but not to zero`,
        `Nipple sensation is usually preserved after nipple-sparing mastectomy`,
        `Preoperative imaging is unnecessary because the breasts will be removed`,
        `Postoperative radiotherapy is required to sterilise residual breast tissue`,
      ],
      correctAnswer: 1,
      explanation: `Skin-sparing or nipple-sparing mastectomy is acceptable for risk reduction, and risk falls by about 90% or more, but residual breast tissue means it is not eliminated. Sentinel node biopsy is not needed without a known cancer. Nipple sensation is usually lost even when the nipple is preserved. Up-to-date imaging is needed to exclude an occult cancer, which would change the operation. Radiotherapy has no role in risk-reducing surgery.`,
    },
    {
      id: 'q17',
      question: `A 52-year-old BRCA2 carrier has metastatic HER2-negative breast cancer that has progressed after endocrine therapy. Her oncologist considers a PARP inhibitor. Which is the most important monitoring requirement during treatment?`,
      options: [
        `Monthly echocardiography for cardiotoxicity`,
        `Weekly liver ultrasound`,
        `Twice-weekly serum potassium`,
        `Monthly ophthalmic examination`,
        `Regular full blood count for anaemia, neutropenia and thrombocytopenia`,
      ],
      correctAnswer: 4,
      explanation: `Myelosuppression, especially anaemia, is the commonest significant toxicity of PARP inhibitors, with neutropenia and thrombocytopenia and a small risk of myelodysplasia or acute myeloid leukaemia, so full blood counts are monitored regularly. Echocardiography is required for trastuzumab and anthracyclines, not PARP inhibitors. Routine liver ultrasound, potassium monitoring and eye examination are not standard requirements for olaparib or talazoparib, although clinical review for other adverse effects continues.`,
    },
    {
      id: 'q18',
      question: `A 44-year-old woman with no personal cancer history is worried because her paternal aunt had ovarian cancer at 50 and her paternal grandmother had breast cancer at 41. Her father is well at 70. She thinks her risk is low because "it is on my father's side". What is the best response?`,
      options: [
        `Paternal inheritance is just as important; refer for genetic assessment, ideally testing an affected relative first if available`,
        `Her risk is low because BRCA variants are inherited only through women`,
        `Her father must have cancer before her risk can be raised`,
        `Ovarian cancer in an aunt is irrelevant to breast cancer risk`,
        `She should have bilateral mastectomy without testing because the history is strong`,
      ],
      correctAnswer: 0,
      explanation: `BRCA variants are autosomal and pass through men as often as women; an unaffected father commonly carries and transmits the variant. Breast and ovarian cancer on the same side, at relatively young ages, suggests HBOC and warrants genetic referral, ideally testing an affected relative or, if none survives, the woman herself. Carriers may be unaffected, so the father's health does not exclude risk. Ovarian cancer is a strong pointer to BRCA. Surgery without a genetic diagnosis is inappropriate.`,
    },
    {
      id: 'q19',
      question: `A 37-year-old BRCA1 carrier in her second trimester of pregnancy is diagnosed with a 3 cm triple-negative breast cancer with a palpable axillary node. Which management plan is most appropriate?`,
      options: [
        `Termination of pregnancy is mandatory before any treatment`,
        `Start olaparib immediately because she is a carrier`,
        `Multidisciplinary care with surgery and anthracycline-based chemotherapy during pregnancy, deferring radiotherapy and PARP inhibitors until after delivery`,
        `Defer all treatment until after delivery`,
        `Radiotherapy to the breast during pregnancy with abdominal shielding`,
      ],
      correctAnswer: 2,
      explanation: `Pregnancy-associated breast cancer is treated with curative intent, without mandatory termination; surgery can be done in any trimester and anthracycline-based chemotherapy is used after the first trimester. PARP inhibitors are contraindicated in pregnancy, as are radiotherapy, tamoxifen and trastuzumab, all deferred until after delivery. Deferring all treatment for months in an aggressive node-positive cancer worsens outcome. Termination may be discussed but is not required for maternal survival.`,
    },
    {
      id: 'q20',
      question: `A 35-year-old Nigerian woman is found to carry a pathogenic BRCA1 variant. She has four adult siblings and two adult children. Funds are limited. What is the most cost-effective next step for her family?`,
      options: [
        `Full-gene panel sequencing for every relative`,
        `Breast MRI for every female relative without testing`,
        `Bilateral mastectomy for all female relatives`,
        `Targeted testing of her first-degree adult relatives for her specific variant, after counselling and a family letter`,
        `No testing of relatives, because a test result in her makes theirs unnecessary`,
      ],
      correctAnswer: 3,
      explanation: `Once the family variant is known, cascade testing of first-degree adult relatives uses a cheaper single-variant test and gives definitive results: carriers can be offered surveillance and RRSO, and non-carriers return to population risk. Full panels for everyone waste money. MRI or surgery for all relatives without testing over-treats those who are non-carriers, about half. Each relative has a 50% chance of carrying it, so her result does not tell them their own status.`,
    },
    {
      id: 'q21',
      question: `Which feature of a breast cancer, taken alone, is most strongly associated with an underlying germline BRCA1 variant?`,
      options: [
        `Triple-negative, high-grade invasive carcinoma in a woman under 40`,
        `HER2-amplified carcinoma in a woman of 60`,
        `Low-grade, ER-positive invasive lobular carcinoma at 70`,
        `Pure low-grade ductal carcinoma in situ at 65`,
        `Mucinous carcinoma in a post-menopausal woman`,
      ],
      correctAnswer: 0,
      explanation: `BRCA1 cancers are typically high-grade, triple-negative and basal-like, presenting young, so this phenotype carries the highest probability of a BRCA1 variant and is an indication for testing. HER2 amplification is uncommon in BRCA1 cancers and suggests TP53 in young women. Lobular cancer is more associated with CDH1. Low-grade DCIS and mucinous carcinoma in older women are typical of sporadic disease and carry a low probability of a germline variant.`,
    },
    {
      id: 'q22',
      question: `A 41-year-old BRCA1 carrier had RRSO six months ago, with no personal history of breast cancer. She has severe hot flushes, poor sleep and vaginal dryness. Which advice is most appropriate?`,
      options: [
        `Hormone replacement therapy is absolutely contraindicated in all BRCA carriers`,
        `Her symptoms prove the surgery was premature; consider ovarian tissue reimplantation`,
        `Hormone replacement therapy is generally considered safe until the age of natural menopause in unaffected carriers after RRSO, and should be discussed`,
        `Start tamoxifen, which will relieve her hot flushes`,
        `Advise that symptoms will settle and no bone health assessment is needed`,
      ],
      correctAnswer: 2,
      explanation: `In carriers without a breast cancer history, short-term HRT after RRSO, until the age of natural menopause, is generally considered safe and relieves symptoms and protects bone and cardiovascular health. It is avoided in women who have had breast cancer, so a blanket contraindication is wrong. Tamoxifen worsens hot flushes. Ovarian reimplantation is not standard practice and would defeat the risk reduction. Early surgical menopause threatens bone density, which should be assessed.`,
    },
    {
      id: 'q23',
      question: `A 39-year-old woman with a 4 cm triple-negative breast cancer and matted axillary nodes, found on staging CT to have multiple liver metastases, is a BRCA1 carrier. She asks for bilateral mastectomy "to be safe". What is the most appropriate response?`,
      options: [
        `Perform bilateral mastectomy and axillary clearance as the first step`,
        `Perform contralateral risk-reducing mastectomy only`,
        `Perform RRSO immediately before any systemic treatment`,
        `Decline treatment because metastatic disease cannot be treated in carriers`,
        `Explain that preventing future primaries will not help her now; prioritise systemic treatment such as platinum chemotherapy or a PARP inhibitor`,
      ],
      correctAnswer: 4,
      explanation: `With metastatic disease, her prognosis is determined by the existing cancer, so risk-reducing surgery offers no survival benefit. Systemic therapy is the priority; carriers respond well to platinum (TNT trial) and PARP inhibitors (OlympiAD, EMBRACA). Bilateral or contralateral mastectomy, or immediate RRSO, delays effective treatment without benefit. Metastatic breast cancer in carriers is treatable and often responds well, so declining treatment is wrong. Supportive, honest counselling is essential.`,
    },
    {
      id: 'q24',
      question: `In the metastatic setting, which chemotherapy agent has been shown in a randomised trial to give a higher response rate than docetaxel specifically in germline BRCA carriers?`,
      options: [
        `Capecitabine`,
        `Carboplatin`,
        `Gemcitabine`,
        `Paclitaxel`,
        `Cyclophosphamide`,
      ],
      correctAnswer: 1,
      explanation: `In the TNT trial of metastatic triple-negative or BRCA-associated breast cancer, carboplatin produced roughly twice the objective response rate of docetaxel in germline BRCA carriers, reflecting their inability to repair platinum cross-links by homologous recombination, though no difference was seen in unselected patients. Capecitabine, gemcitabine and paclitaxel are active in breast cancer but were not shown to be superior to docetaxel in carriers. Cyclophosphamide is used in combination regimens but was not tested against docetaxel in this setting.`,
    },
    {
      id: 'q25',
      question: `Germline testing of an unaffected 32-year-old woman with a strong family history of early breast cancer finds no pathogenic variant in BRCA1 or BRCA2. No relative has ever been tested, and all affected relatives have died. How should her result be interpreted?`,
      options: [
        `A true negative; her risk is that of the general population`,
        `A positive result, because the family history is strong`,
        `Evidence that the family cancers were caused by environmental factors alone`,
        `An uninformative negative; she should be managed according to her family history`,
        `A variant of uncertain significance`,
      ],
      correctAnswer: 3,
      explanation: `Because no variant has been identified in the family, a negative result in an unaffected relative is uninformative: the family may carry a variant in another gene, one undetectable by the method, or one she did not inherit. She is managed on the family history, often with enhanced surveillance based on risk-model estimates. A true negative requires exclusion of a known family variant. Nothing was found, so it is neither positive nor a VUS, and environment is not proven.`,
    },
  ],
};

export default article;
