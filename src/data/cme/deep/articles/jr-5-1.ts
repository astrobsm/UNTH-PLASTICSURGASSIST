import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Cancer Biology and Staging: From the Cell to the Clinic',
  overview: `Every operation for cancer is a biological experiment. When a surgeon excises a basal cell carcinoma with a few millimetres of normal skin, performs a wide local excision for an acral melanoma on the sole of a farmer from Nsukka, clears the axilla of a woman with a fungating breast cancer or dissects the groin for squamous cell carcinoma arising in a chronic burn scar, the choice of operation, its extent and its timing rest on what we know about how that particular tumour grows, invades and spreads. Cancer biology is therefore not an abstract preclinical subject for the primary examination; it is the reasoning behind margins, lymph node surgery, biopsy technique, adjuvant therapy and follow-up.

Staging is the bridge between biology and clinical practice. A stage is a shorthand description of the anatomical extent of a cancer at a defined point in time, built on the observation that tumours which are small, confined and node-negative behave better than those which are large, invasive and disseminated. The TNM system, maintained jointly by the Union for International Cancer Control (UICC) and the American Joint Committee on Cancer (AJCC), gives surgeons, oncologists, pathologists, radiologists and registries a common language. It allows a patient to be counselled honestly, treatment to be chosen rationally, results from Enugu to be compared with results from London or Baltimore, and trials to recruit comparable patients.

In Nigeria and across West Africa the subject has particular urgency. Most patients with solid tumours still present with locally advanced or metastatic disease, histopathology may take weeks, immunohistochemistry is not universally available, and staging imaging such as CT or PET-CT may be unaffordable or far away. The surgeon who understands the principles can still stage sensibly with clinical examination, chest radiography, ultrasound and careful pathology, and can avoid the errors that convert curable disease into incurable disease, such as the badly placed biopsy or the unplanned excision of a sarcoma.

This lecture moves from definitions and epidemiology, through the molecular basis of cancer, carcinogenesis, growth kinetics, invasion and metastasis, tumour immunology and tumour markers, to tissue diagnosis and grading. It then covers the rules of TNM staging, site-specific staging examples relevant to plastic and general surgery, performance status, staging investigations, the principles of multimodality treatment and oncological emergencies, prognosis and the biases that distort survival figures, special groups, and practice in resource-limited settings.`,
  learningObjectives: [
    'Define neoplasia, dysplasia, carcinoma in situ, invasion and metastasis, and distinguish benign from malignant tumours on clinical and histological grounds',
    'Describe the hallmarks of cancer and explain the roles of oncogenes, tumour suppressor genes, DNA repair genes and the two-hit hypothesis, with relevant hereditary cancer syndromes',
    'Explain multistep carcinogenesis and identify the chemical, physical and biological carcinogens most relevant to West African practice',
    'Relate tumour growth kinetics and the metastatic cascade to the timing of diagnosis, the patterns of spread and the rationale for lymph node surgery and adjuvant therapy',
    'Apply the rules of TNM classification, including prefixes, residual tumour (R) classification, grade and stage grouping, to common surgical cancers',
    'Select and interpret appropriate biopsy techniques, tumour markers, immunohistochemistry and staging investigations, adapting them to resource-limited settings',
    'Outline the principles of multimodality cancer treatment, response assessment and the recognition and initial management of oncological emergencies',
    'Recognise the biases that affect survival statistics and the special considerations in children, older adults and pregnant women with cancer'
  ],
  sections: [
    {
      title: 'Definitions and the Language of Neoplasia',
      content: `Precise vocabulary is the first requirement in oncology, because the words used in a pathology report determine treatment. A **neoplasm** (literally "new growth") is an abnormal mass of tissue whose growth exceeds and is uncoordinated with that of normal tissue, and which persists after the stimulus that evoked it has ceased. This classic definition, attributed to Willis, captures the essential feature: autonomy. A **tumour** strictly means any swelling, but in surgical usage it usually means a neoplasm. **Cancer** is the common term for any malignant neoplasm.`,
      subsections: [
        {
          title: 'Adaptive and premalignant changes',
          content: `Several cellular changes precede or mimic neoplasia and must not be confused with it:

- **Hyperplasia** is an increase in cell number in response to a stimulus, and it regresses when the stimulus is removed (for example endometrial hyperplasia with unopposed oestrogen).
- **Metaplasia** is the reversible replacement of one differentiated cell type by another, usually as an adaptation to chronic irritation: squamous metaplasia of bronchial epithelium in smokers, intestinal metaplasia of the oesophagus in Barrett oesophagus.
- **Dysplasia** is disordered growth with loss of uniformity and architectural orientation, nuclear pleomorphism, hyperchromasia and increased mitoses. It is graded as low or high grade (or mild, moderate and severe) and is a true precursor of cancer.
- **Carcinoma in situ** is full-thickness dysplasia of an epithelium that has not breached the basement membrane. Because epithelium has no lymphatics or blood vessels above the basement membrane, carcinoma in situ cannot metastasise; it is staged as Tis.
- **Invasion** begins when malignant cells cross the basement membrane into the underlying stroma, and it is the event that gives a tumour access to lymphatics and blood vessels.
- **Metastasis** is the establishment of tumour deposits discontinuous with the primary, and it is the single feature that unequivocally defines malignancy.

Examples of premalignant lesions seen by surgeons include actinic keratosis, Bowen disease (squamous cell carcinoma in situ of skin), oral leukoplakia and erythroplakia, cervical intraepithelial neoplasia, ductal carcinoma in situ of the breast and colorectal adenomas.`
        },
        {
          title: 'Benign versus malignant tumours',
          content: `The distinction is usually made on histology, but clinical behaviour gives strong clues:

| Feature | Benign | Malignant |
| --- | --- | --- |
| Differentiation | Well differentiated, resembles tissue of origin | Variable; may be poorly differentiated or anaplastic |
| Growth rate | Usually slow, may stop | Usually faster, progressive |
| Margin | Expansile, often encapsulated | Infiltrative, poorly defined |
| Local invasion | Absent | Present |
| Metastasis | Never | Possible and defining |
| Nuclear features | Uniform, few mitoses | Pleomorphic, hyperchromatic, abnormal mitoses |
| Recurrence after excision | Uncommon if completely removed | Common if margins inadequate |
| Effect on patient | Pressure, cosmetic, hormone excess | Local destruction, cachexia, death |

Some tumours sit between these categories. Basal cell carcinoma invades and destroys locally but almost never metastasises; dermatofibrosarcoma protuberans and desmoid fibromatosis infiltrate widely and recur but rarely or never metastasise. These "locally aggressive" tumours still demand wide, margin-controlled excision.`
        },
        {
          title: 'Nomenclature of tumours',
          content: `Tumours are named by their tissue of origin and behaviour:

| Tissue of origin | Benign | Malignant |
| --- | --- | --- |
| Surface epithelium (squamous) | Squamous papilloma | Squamous cell carcinoma |
| Glandular epithelium | Adenoma | Adenocarcinoma |
| Fibrous tissue | Fibroma | Fibrosarcoma |
| Adipose tissue | Lipoma | Liposarcoma |
| Smooth muscle | Leiomyoma | Leiomyosarcoma |
| Skeletal muscle | Rhabdomyoma | Rhabdomyosarcoma |
| Blood vessels | Haemangioma | Angiosarcoma |
| Melanocytes | Naevus | Melanoma |
| Lymphoid tissue | None in practice | Lymphoma |
| Germ cells | Mature teratoma | Seminoma, malignant germ cell tumours |

Exceptions are examinable: melanoma, lymphoma, seminoma and hepatoma are malignant despite the "oma" suffix, while a hamartoma (a disorganised mass of tissue native to the site) and a choristoma (normal tissue in an abnormal site) are not neoplasms at all. Carcinomas arise from epithelium and spread typically by lymphatics; sarcomas arise from mesenchyme and spread typically by the bloodstream.`
        }
      ]
    },
    {
      title: 'Epidemiology of Cancer: Global and West African',
      content: `Cancer is now a leading cause of death worldwide. The GLOBOCAN 2022 estimates from the International Agency for Research on Cancer (IARC) reported close to 20 million new cancer cases and about 9.7 million cancer deaths in that year, and the global burden is projected to rise substantially over the coming decades as populations grow and age. Lung, female breast, colorectal, prostate and stomach cancers dominate globally, and lung cancer remains the leading cause of cancer death.`,
      subsections: [
        {
          title: 'The pattern in Nigeria and West Africa',
          content: `Population-based registries in Nigeria, such as those in Ibadan and Abuja that contribute to the African Cancer Registry Network, consistently show that breast cancer is the commonest cancer in women and prostate cancer the commonest in men, with cervical cancer, liver cancer, colorectal cancer and non-Hodgkin lymphoma also prominent. Registry coverage remains incomplete, so national figures should be read as estimates rather than exact counts.

Several features of the West African pattern matter to surgeons:

- **Late presentation** is the rule rather than the exception for breast, cervical, head and neck, skin and soft tissue cancers. Reasons include limited awareness, fear, cost, distance, belief in alternative healers and delays within the health system itself.
- **Infection-related cancers** are relatively more important: hepatitis B related hepatocellular carcinoma, human papillomavirus related cervical cancer, HIV associated Kaposi sarcoma and lymphoma, Epstein–Barr virus associated endemic Burkitt lymphoma in children in the malaria belt, and Schistosoma haematobium associated squamous cell carcinoma of the bladder in endemic areas.
- **Skin cancer differs** from the pattern in white populations. Squamous cell carcinoma is the commonest skin cancer in black Africans, often arising in chronic ulcers, burn scars (Marjolin ulcer) and in people with oculocutaneous albinism, who develop multiple sun-induced cancers from early adulthood. Melanoma in black Africans is predominantly of the acral lentiginous type on the sole and palm, and it typically presents thick and ulcerated.
- **Breast cancer** in Nigerian women tends to occur at a younger median age than in high-income countries and includes a higher proportion of hormone receptor negative and triple-negative tumours, although the reported proportions vary between series.

The practical lesson is that a West African surgeon will meet, far more often than a colleague in Europe, the advanced, ulcerated, node-positive tumour, and must know how to stage and palliate it as well as how to cure early disease.`
        },
        {
          title: 'Risk factors and prevention',
          content: `Prevention is classified as primary (preventing the cancer from arising), secondary (detecting it early, often in a premalignant phase) and tertiary (reducing complications and recurrence in established disease). Major modifiable risk factors include tobacco, alcohol, obesity and physical inactivity, chronic infections, ultraviolet exposure and occupational carcinogens.

Effective preventive measures relevant to Nigeria include hepatitis B vaccination of infants, human papillomavirus vaccination of girls, cervical screening by visual inspection with acetic acid or HPV testing with treatment of precursor lesions, sun protection for people with albinism, early excision of chronic non-healing ulcers and unstable scars, and tobacco control. Breast awareness and clinical breast examination are more practical than population mammography in many settings.`
        }
      ]
    },
    {
      title: 'The Hallmarks of Cancer',
      content: `In 2000 Douglas Hanahan and Robert Weinberg proposed that the bewildering diversity of cancers could be reduced to a small number of acquired capabilities shared by almost all malignant tumours. They expanded the list in their 2011 review, "Hallmarks of cancer: the next generation", and Hanahan added further emerging hallmarks and enabling characteristics in a 2022 update. The hallmarks are a framework for understanding both how cancers behave and how modern drugs attack them.`,
      subsections: [
        {
          title: 'The core hallmarks',
          content: `| Hallmark | Mechanism | Clinical or therapeutic correlate |
| --- | --- | --- |
| Sustaining proliferative signalling | Mutated growth factor receptors and signalling proteins (HER2, EGFR, RAS, BRAF) | Trastuzumab for HER2-positive breast cancer; BRAF and MEK inhibitors in melanoma |
| Evading growth suppressors | Loss of RB and TP53 control of the cell cycle | Loss of TP53 is the commonest single genetic event in human cancer |
| Resisting cell death | Overexpression of BCL-2, loss of pro-apoptotic signals | BCL-2 overexpression in follicular lymphoma |
| Enabling replicative immortality | Reactivation of telomerase | Cells escape senescence after repeated division |
| Inducing angiogenesis | VEGF secretion, "angiogenic switch" | Bevacizumab in colorectal cancer |
| Activating invasion and metastasis | Loss of E-cadherin, epithelial–mesenchymal transition, matrix proteases | The step that makes a tumour lethal |
| Reprogramming energy metabolism | Aerobic glycolysis (Warburg effect) | Basis of FDG PET imaging |
| Avoiding immune destruction | Checkpoint ligand expression (PD-L1), immunosuppressive microenvironment | Anti-PD-1 and anti-CTLA-4 immunotherapy |`
        },
        {
          title: 'Enabling characteristics and new dimensions',
          content: `Two enabling characteristics allow cells to acquire the hallmarks:

- **Genome instability and mutation** generate the variation on which selection acts. Defects in DNA repair, such as mismatch repair deficiency in Lynch syndrome or BRCA-related homologous recombination deficiency, accelerate this process and also create therapeutic vulnerabilities (for example PARP inhibitors in BRCA-mutated cancers and checkpoint inhibitors in mismatch repair deficient tumours).
- **Tumour-promoting inflammation** supplies growth factors, survival signals and mutagenic oxygen radicals. Chronic inflammation explains cancer in chronic osteomyelitis sinuses, burn scars, ulcerative colitis and chronic hepatitis.

The 2022 update proposed phenotypic plasticity (escape from terminal differentiation), non-mutational epigenetic reprogramming, polymorphic microbiomes and senescent cells as further emerging hallmarks or enabling characteristics. For the primary examination, know the core list, the two enabling characteristics and one clinical example for each.`
        },
        {
          title: 'The tumour microenvironment',
          content: `A tumour is not a ball of identical malignant cells but an organ-like ecosystem. Cancer-associated fibroblasts lay down stroma and secrete growth factors; endothelial cells and pericytes form leaky, tortuous vessels; tumour-associated macrophages, regulatory T cells and myeloid-derived suppressor cells blunt immunity; and the extracellular matrix provides both scaffolding and a reservoir of signalling molecules. Hypoxic regions within large tumours select for aggressive, therapy-resistant cells and reduce the effectiveness of radiotherapy. This is one biological reason why bulky tumours do worse and why surgical debulking or neoadjuvant therapy can change outcomes.`
        }
      ]
    },
    {
      title: 'Molecular Basis: Oncogenes, Suppressors and Repair',
      content: `Cancer is fundamentally a genetic disease of somatic cells. Three classes of genes are involved: proto-oncogenes, which promote growth and become oncogenes when abnormally activated; tumour suppressor genes, which restrain growth and cause cancer when inactivated; and DNA repair (caretaker) genes, whose loss increases the mutation rate of every other gene. Genes regulating apoptosis form a fourth, overlapping group.`,
      subsections: [
        {
          title: 'Oncogenes',
          content: `A proto-oncogene is a normal gene involved in growth signalling. It becomes an oncogene through a gain-of-function change, and because the effect is dominant, a mutation in one allele is enough. Mechanisms of activation include:

- **Point mutation**, for example KRAS in pancreatic and colorectal cancer, and BRAF V600E in melanoma and papillary thyroid cancer.
- **Gene amplification**, for example HER2 (ERBB2) in a proportion of breast cancers and MYCN in neuroblastoma, where amplification signifies a poor prognosis.
- **Chromosomal translocation**, for example t(8;14) placing MYC next to the immunoglobulin heavy chain locus in Burkitt lymphoma, and t(9;22) creating the BCR–ABL fusion gene (the Philadelphia chromosome) in chronic myeloid leukaemia, treated with imatinib.

Oncogene products include growth factors, growth factor receptors (EGFR, HER2, KIT, RET), signal transducers (RAS, BRAF), nuclear transcription factors (MYC) and cell cycle regulators (cyclin D1, CDK4).`
        },
        {
          title: 'Tumour suppressor genes and the two hits',
          content: `Tumour suppressor genes normally apply the brakes to proliferation. Their loss is recessive at the cellular level: both alleles must be inactivated. Alfred Knudson's study of retinoblastoma in 1971 explained why hereditary cases are bilateral, multifocal and early: affected children inherit one defective RB1 allele in every cell (the first hit) and need only one further somatic event (the second hit) in a retinal cell, whereas sporadic cases need two somatic events in the same cell and are therefore usually unilateral and later. The second hit is often loss of the remaining normal allele, called loss of heterozygosity.

Key tumour suppressors:

- **RB1**, the "governor" of the G1 to S transition of the cell cycle.
- **TP53**, the "guardian of the genome", which responds to DNA damage by arresting the cycle, inducing repair or triggering apoptosis.
- **APC**, which regulates beta-catenin in the Wnt pathway and is the gatekeeper of colorectal neoplasia.
- **NF1**, a negative regulator of RAS; **PTEN** in the PI3K pathway; **CDKN2A** (p16) in familial melanoma; **VHL** in clear cell renal carcinoma.

Although inherited mutations in tumour suppressors behave as autosomal dominant traits within families, the mechanism in each cell is recessive. This apparent paradox is a favourite examination question.`
        },
        {
          title: 'DNA repair genes and genomic instability',
          content: `Caretaker genes do not control proliferation directly but maintain genomic integrity. Defective mismatch repair (MLH1, MSH2, MSH6, PMS2) produces microsatellite instability, the hallmark of Lynch syndrome and a subset of sporadic colorectal and endometrial cancers. Defective homologous recombination (BRCA1, BRCA2) underlies hereditary breast and ovarian cancer. Defective nucleotide excision repair causes xeroderma pigmentosum, in which children develop skin cancers, including melanoma, in sun-exposed skin in the first decade of life. Albinism, though caused by defects in melanin synthesis rather than DNA repair, produces a similar clinical picture of early ultraviolet-induced carcinoma because the skin lacks its photoprotective pigment.`
        },
        {
          title: 'Epigenetics, clonality and tumour heterogeneity',
          content: `Not every change that silences a gene is a mutation. **Epigenetic** changes alter gene expression without changing the DNA sequence:

- **Promoter hypermethylation** can silence tumour suppressors; methylation of the MLH1 promoter explains most sporadic mismatch repair deficient colorectal cancers, and CDKN2A (p16) is frequently silenced this way.
- **Global hypomethylation** of the genome promotes chromosomal instability.
- **Histone modification and chromatin remodelling** genes (for example ARID1A) are mutated in many cancers.
- **MicroRNAs** can act as oncogenes or tumour suppressors by regulating many target messenger RNAs.

Epigenetic changes are potentially reversible, which is the basis of drugs such as hypomethylating agents in haematological malignancy.

Most cancers are **monoclonal**, arising from a single transformed cell, and this is used diagnostically: a lymphoid proliferation expressing only kappa or only lambda light chain is likely to be a lymphoma. As the clone expands it acquires further changes and divides into subclones with different properties (**intratumoural heterogeneity** and **clonal evolution**). Heterogeneity explains why a single biopsy may not represent the whole tumour, why metastases can differ from the primary in receptor status, and why resistant subclones emerge under the selective pressure of treatment. **Driver mutations** confer a growth advantage; **passenger mutations** accumulate incidentally. A small population of cells with stem-like properties (the cancer stem cell concept) may be particularly resistant to therapy and responsible for relapse, although the idea remains debated.`
        },
        {
          title: 'Hereditary cancer syndromes',
          content: `Perhaps 5–10% of cancers arise in people with a strong inherited predisposition. Clues include young age at diagnosis, multiple primary tumours, bilateral disease in paired organs, rare tumours (male breast cancer, medullary thyroid cancer) and several affected relatives.

| Syndrome | Gene | Principal tumours |
| --- | --- | --- |
| Familial adenomatous polyposis | APC | Hundreds of colorectal adenomas, colorectal cancer, desmoids |
| Lynch syndrome | MLH1, MSH2, MSH6, PMS2, EPCAM | Colorectal, endometrial, ovarian, urothelial cancers |
| Hereditary breast and ovarian cancer | BRCA1, BRCA2 | Breast, ovarian, prostate, pancreatic cancers |
| Li–Fraumeni syndrome | TP53 | Sarcomas, breast, brain, adrenocortical cancers, leukaemia |
| Multiple endocrine neoplasia type 1 | MEN1 | Parathyroid, pancreatic neuroendocrine, pituitary tumours |
| Multiple endocrine neoplasia type 2 | RET | Medullary thyroid cancer, phaeochromocytoma, hyperparathyroidism (2A) |
| Neurofibromatosis type 1 | NF1 | Neurofibromas, malignant peripheral nerve sheath tumour |
| Hereditary retinoblastoma | RB1 | Retinoblastoma, later osteosarcoma |
| Gorlin (naevoid basal cell carcinoma) syndrome | PTCH1 | Multiple basal cell carcinomas, jaw keratocysts |
| Von Hippel–Lindau disease | VHL | Renal cell carcinoma, haemangioblastoma, phaeochromocytoma |
| Xeroderma pigmentosum | Nucleotide excision repair genes | Early skin cancers |

For the plastic surgeon, a patient with a malignant peripheral nerve sheath tumour should be examined for neurofibromatosis, a child with multiple basal cell carcinomas should prompt consideration of Gorlin syndrome, and a young patient with a sarcoma and a family history of early cancers raises the possibility of Li–Fraumeni syndrome, in which radiotherapy should be used cautiously because of the risk of radiation-induced second cancers.`
        }
      ]
    },
    {
      title: 'Carcinogenesis and Carcinogens',
      content: `Carcinogenesis is a multistep process in which a cell accumulates successive genetic and epigenetic changes, each conferring a selective advantage, until a clone emerges with the full malignant phenotype. The interval between exposure to a carcinogen and clinical cancer is often decades, which is why the cancer seen in a 60-year-old reflects exposures in early adulthood.`,
      subsections: [
        {
          title: 'Initiation, promotion and progression',
          content: `Classic experiments on mouse skin painted with chemicals defined three stages:

1. Initiation is a rapid, irreversible DNA alteration caused by a mutagen (the initiator). An initiated cell looks normal and does nothing until promoted.
2. Promotion is the clonal expansion of initiated cells under the influence of agents that stimulate proliferation but are not themselves mutagenic, such as hormones, chronic inflammation or phorbol esters. Promotion is dose dependent and, at least early on, reversible.
3. Progression is the acquisition of further mutations within the expanding clone, leading to invasion, metastasis and therapy resistance. Tumour heterogeneity arises here, as subclones diverge.

The order matters: a promoter applied before an initiator does not cause tumours. This explains why chronic irritation of a scar (promotion) in a person with ultraviolet-damaged skin (initiation) is so dangerous.`
        },
        {
          title: 'The adenoma–carcinoma sequence',
          content: `Fearon and Vogelstein's 1990 model of colorectal carcinogenesis remains the best example of multistep tumour development. Loss of APC function initiates a small adenoma; activating KRAS mutation drives growth of an intermediate adenoma; loss of chromosome 18q genes (including SMAD4) and finally loss of TP53 accompany the transition to invasive carcinoma. The model established that it is the accumulation of changes, rather than their exact order, that matters, and it underpins colonoscopic polypectomy as cancer prevention. A second, distinct pathway driven by mismatch repair deficiency produces microsatellite-unstable cancers, often right-sided, mucinous and with a prominent lymphocytic infiltrate.`
        },
        {
          title: 'Carcinogens relevant to practice',
          content: `| Class | Agent | Cancer |
| --- | --- | --- |
| Chemical | Tobacco smoke (polycyclic hydrocarbons, nitrosamines) | Lung, head and neck, oesophagus, bladder, pancreas |
| Chemical | Aflatoxin B1 from Aspergillus-contaminated grain and groundnuts | Hepatocellular carcinoma, with a characteristic TP53 codon 249 mutation |
| Chemical | Aromatic amines (dye and rubber industries) | Bladder urothelial carcinoma |
| Chemical | Asbestos | Mesothelioma, lung cancer |
| Physical | Ultraviolet B radiation | Basal cell carcinoma, squamous cell carcinoma, melanoma |
| Physical | Ionising radiation | Leukaemia, thyroid cancer, sarcoma in irradiated fields |
| Physical | Chronic scarring and ulceration | Marjolin ulcer (squamous cell carcinoma) |
| Viral | Human papillomavirus types 16 and 18 | Cervix, anus, vulva, penis, oropharynx |
| Viral | Hepatitis B and C viruses | Hepatocellular carcinoma |
| Viral | Epstein–Barr virus | Endemic Burkitt lymphoma, nasopharyngeal carcinoma, some Hodgkin lymphoma |
| Viral | Human herpesvirus 8 | Kaposi sarcoma |
| Viral | HTLV-1 | Adult T-cell leukaemia or lymphoma |
| Bacterial | Helicobacter pylori | Gastric adenocarcinoma, gastric MALT lymphoma |
| Parasitic | Schistosoma haematobium | Squamous cell carcinoma of the bladder |
| Parasitic | Liver flukes (Opisthorchis, Clonorchis) | Cholangiocarcinoma |

HIV is not itself directly oncogenic in most cancers but, through immunosuppression, greatly increases the risk of virus-driven tumours such as Kaposi sarcoma, aggressive B-cell lymphoma and HPV-related anogenital cancer. Viruses act in different ways: HPV proteins E6 and E7 inactivate p53 and RB respectively; EBV drives B-cell proliferation, with malaria acting as a cofactor in endemic Burkitt lymphoma; hepatitis B causes cancer largely through chronic inflammation and regeneration.`
        },
        {
          title: 'Marjolin ulcer: carcinogenesis at the bedside',
          content: `Malignant change in a chronic wound is the clearest surgical illustration of inflammation-driven carcinogenesis. Squamous cell carcinoma, and less often basal cell carcinoma or sarcoma, may arise in burn scars, chronic venous or tropical ulcers, osteomyelitis sinuses, pressure injuries and unstable scars, usually after a latent period of many years. Features that should prompt biopsy include a change in an old ulcer, raised or everted edges, exuberant granulation, contact bleeding, a foul discharge, new pain and failure to heal despite adequate treatment. Biopsies should be taken from several sites, including the edge, because the malignant focus may be patchy. These tumours tend to be aggressive, with a higher rate of nodal metastasis than ordinary cutaneous squamous cell carcinoma, so the regional nodes must be examined carefully and imaged where possible.`
        }
      ]
    },
    {
      title: 'Tumour Growth Kinetics',
      content: `Understanding how tumours grow explains why "early" cancer is not biologically early, why micrometastases are present at diagnosis in many patients, and why chemotherapy works best when tumour burden is smallest.`,
      subsections: [
        {
          title: 'Doubling time and the clinical horizon',
          content: `A single transformed cell must undergo about 30 doublings to produce roughly 10^9 cells, a mass of about 1 g and 1 cm in diameter, which is approximately the smallest lesion detectable clinically or on most imaging. Only about ten further doublings produce around 10^12 cells, a tumour of about 1 kg, which is often lethal. In other words, by the time a tumour is palpable, it has already passed through roughly three quarters of its doubling history, and the preclinical phase may have lasted years.

Volume doubling time varies enormously: Burkitt lymphoma may double in a matter of days, whereas many breast and prostate cancers take months. Doubling time is influenced by three variables:

- **Cell cycle time**, which is surprisingly similar between tumours and normal tissues.
- **Growth fraction**, the proportion of cells actively cycling, which is high in small tumours and falls as tumours enlarge.
- **Cell loss**, through apoptosis, necrosis, exfoliation and metastasis, which can be very high.`
        },
        {
          title: 'Gompertzian growth and treatment',
          content: `Tumours do not grow exponentially forever. Their growth follows a Gompertzian curve: fast when small, then slowing as the tumour outstrips its blood supply, becomes hypoxic and acquires a lower growth fraction. Several clinical principles follow:

- **The log-kill hypothesis** (Skipper) states that each dose of a cytotoxic drug kills a constant fraction, not a constant number, of tumour cells. A treatment that kills 99.9% of cells reduces 10^9 cells to 10^6, not to zero, so repeated cycles are needed.
- **Small tumours are more chemosensitive**, because a higher proportion of cells is cycling. This is the rationale for adjuvant chemotherapy after removal of the primary, when only micrometastases remain.
- **The Norton–Simon hypothesis** proposes that, because small tumours regrow faster, giving chemotherapy at shorter intervals (dose-dense therapy) can improve results; this concept underlies dose-dense regimens in breast cancer.
- **Debulking** can, in selected tumours such as ovarian cancer, return the residual tumour to a faster, more chemosensitive part of the growth curve.
- **Resistance** emerges because large tumours contain more cells and therefore more spontaneously resistant mutants (the Goldie–Coldman concept), favouring early treatment with combinations of non-cross-resistant drugs.`
        }
      ]
    },
    {
      title: 'Invasion, Metastasis and Routes of Spread',
      content: `Metastasis causes most cancer deaths, yet it is an inefficient process: of the millions of cells shed into the circulation, very few establish a clinically important deposit. Understanding the steps explains staging, the patterns of spread for different tumours and the rationale for lymph node surgery.`,
      subsections: [
        {
          title: 'The metastatic cascade',
          content: `1. Local invasion: tumour cells lose E-cadherin mediated adhesion, undergo epithelial–mesenchymal transition, secrete matrix metalloproteinases that degrade the basement membrane and migrate into the stroma.
2. Intravasation: cells enter lymphatics or blood vessels, often through leaky tumour neovessels.
3. Survival in the circulation: most cells die from shear stress and immune attack; survivors are protected by platelet aggregates.
4. Arrest and extravasation: cells lodge in capillary beds or bind specific endothelial ligands and leave the vessel.
5. Colonisation: cells must survive in a foreign microenvironment. Many remain dormant as single cells or micrometastases for years, which explains late recurrence of breast cancer and melanoma.

Stephen Paget's "seed and soil" hypothesis of 1889, drawn from autopsy studies of breast cancer, proposed that metastases develop only where the tumour cell (seed) finds a compatible organ (soil). This complements the purely mechanical explanation that tumours seed the first capillary bed they meet, which is why colorectal cancer goes first to the liver via the portal vein and sarcomas go first to the lungs.`
        },
        {
          title: 'Routes of spread',
          content: `| Route | Typical tumours | Clinical implication |
| --- | --- | --- |
| Direct local invasion | All malignant tumours; basal cell carcinoma, sarcomas | Determines margins and resectability; perineural invasion in head and neck squamous cell carcinoma and adenoid cystic carcinoma |
| Lymphatic | Carcinomas, melanoma; some sarcomas (rhabdomyosarcoma, synovial, clear cell, epithelioid, angiosarcoma) | Basis of nodal staging, sentinel node biopsy and lymphadenectomy |
| Haematogenous | Sarcomas, renal, thyroid follicular, hepatocellular carcinoma, melanoma | Lung, liver, bone and brain metastases; chest imaging is mandatory in sarcoma |
| Transcoelomic | Ovary, stomach, colon, pancreas; lung and breast in the pleura | Peritoneal carcinomatosis, malignant ascites and effusions; Krukenberg tumours |
| Implantation | Any tumour cut during surgery or biopsy | Tumour seeding along biopsy tracts, drain sites and port sites |
| Perineural and intraductal | Head and neck squamous cell carcinoma, pancreatic cancer, desmoplastic melanoma | Spread far beyond the visible margin; cranial nerve palsies |

Bone metastases may be predominantly osteolytic (breast, lung, kidney, thyroid, myeloma) or osteoblastic (prostate). The five cancers that most commonly metastasise to bone are breast, prostate, lung, kidney and thyroid.`
        },
        {
          title: 'Lymph nodes and the sentinel node concept',
          content: `Lymphatic spread is usually orderly. Tumour cells first reach the sentinel node, defined as the first lymph node or nodes on the direct drainage pathway from the primary tumour. If the sentinel node is free of tumour, the remaining nodes in that basin are very unlikely to be involved. Sentinel lymph node biopsy, using a radioisotope, blue dye, indocyanine green or a combination, therefore allows accurate nodal staging while sparing most node-negative patients the morbidity of a full dissection, such as lymphoedema, seroma and nerve injury.

Two controversies are worth knowing. First, whether regional nodes are indicators of systemic disease or a true way station whose removal improves survival; trials in breast cancer and melanoma suggest that for many patients the value of nodal surgery lies chiefly in staging and regional control rather than in survival. Second, skip metastases (involvement of higher-echelon nodes with a negative first-echelon node) do occur, particularly in tumours with unpredictable drainage such as melanoma of the trunk and head and neck, which is why preoperative lymphoscintigraphy is used where available.`
        }
      ]
    },
    {
      title: 'Tumour Immunology, Markers and Paraneoplasia',
      content: `The immune system recognises many tumours as foreign through tumour-specific and tumour-associated antigens. The immunoediting concept describes three phases: elimination of immunogenic tumour cells, equilibrium in which the immune system holds residual tumour in check, and escape when the tumour evolves ways to avoid destruction. Evidence for immune surveillance in humans includes the increased incidence of virus-driven cancers, squamous cell carcinoma of skin and Kaposi sarcoma in transplant recipients and people with HIV.`,
      subsections: [
        {
          title: 'Immune escape and immunotherapy',
          content: `Tumours escape by losing antigen or HLA class I expression, secreting immunosuppressive cytokines such as TGF-beta, recruiting regulatory T cells and expressing checkpoint ligands such as PD-L1 that switch off cytotoxic T cells. Checkpoint inhibitors (antibodies against CTLA-4, PD-1 or PD-L1) release these brakes and have transformed the treatment of advanced melanoma and are now used in many other cancers, including advanced cutaneous squamous cell carcinoma. Their side effects are immune-related: colitis, hepatitis, pneumonitis, endocrinopathies and dermatitis, which may be severe and require corticosteroids. Tumours with a high mutational burden or mismatch repair deficiency tend to respond best because they display more neoantigens.`
        },
        {
          title: 'Tumour markers and their interpretation',
          content: `A tumour marker is a substance produced by a tumour, or by the body in response to it, that can be measured in blood or tissue. Most markers lack the sensitivity and specificity to diagnose or screen for cancer; their main value is in monitoring treatment and detecting recurrence in a patient with a known tumour whose marker was raised at diagnosis.

| Marker | Principal use | Important non-malignant causes of elevation |
| --- | --- | --- |
| Alpha-fetoprotein (AFP) | Hepatocellular carcinoma; non-seminomatous germ cell tumours (yolk sac elements) | Pregnancy, hepatitis, cirrhosis |
| Beta human chorionic gonadotrophin | Choriocarcinoma, gestational trophoblastic disease, germ cell tumours | Pregnancy |
| Carcinoembryonic antigen (CEA) | Monitoring colorectal cancer after resection | Smoking, inflammatory bowel disease, cirrhosis |
| CA-125 | Epithelial ovarian cancer monitoring; part of the risk of malignancy index | Menstruation, endometriosis, peritonitis, pelvic inflammation, ascites from any cause |
| CA 19-9 | Pancreatic and biliary cancer monitoring | Obstructive jaundice, pancreatitis |
| Prostate-specific antigen (PSA) | Prostate cancer diagnosis pathway and monitoring | Benign prostatic hyperplasia, prostatitis, urinary retention, catheterisation |
| Calcitonin | Medullary thyroid carcinoma | Renal failure, some neuroendocrine tumours |
| Thyroglobulin | Recurrence after total thyroidectomy for differentiated thyroid cancer | Residual normal thyroid; antibodies interfere with assay |
| Lactate dehydrogenase | Prognosis in lymphoma, germ cell tumours and metastatic melanoma | Haemolysis, tissue injury |

Interpretation rules: use a trend, not a single value; know the baseline before treatment; a marker that does not fall after apparently complete resection suggests residual disease; and a rising marker in follow-up should trigger imaging rather than empirical treatment. Germ cell tumour markers (AFP, beta-hCG and LDH) are unusual in being incorporated into the formal TNM stage as the S category.`
        },
        {
          title: 'Paraneoplastic syndromes',
          content: `Paraneoplastic syndromes are symptom complexes not explained by local or metastatic tumour spread or by hormones native to the tissue of origin. They may be the first sign of an occult cancer, and they can be lethal in their own right.

| Syndrome | Mechanism | Typical tumours |
| --- | --- | --- |
| Humoral hypercalcaemia of malignancy | PTH-related protein (hypercalcaemia from osteolytic metastases or myeloma is not strictly paraneoplastic) | Squamous cell carcinomas (lung, head and neck, skin), breast, renal |
| Cushing syndrome | Ectopic ACTH | Small cell lung cancer, carcinoid tumours |
| Hyponatraemia (SIADH) | Ectopic antidiuretic hormone | Small cell lung cancer |
| Lambert–Eaton myasthenic syndrome | Antibodies to voltage-gated calcium channels | Small cell lung cancer |
| Migratory thrombophlebitis (Trousseau syndrome) | Procoagulant release | Pancreatic, gastric and lung adenocarcinoma |
| Acanthosis nigricans (sudden adult onset) | Growth factor secretion | Gastric adenocarcinoma |
| Dermatomyositis | Autoimmune | Ovarian, lung, gastric cancers |
| Hypertrophic pulmonary osteoarthropathy | Uncertain | Non-small cell lung cancer, mesothelioma |
| Polycythaemia | Erythropoietin | Renal cell carcinoma, hepatocellular carcinoma, cerebellar haemangioblastoma |
| Hypoglycaemia | IGF-2 secretion | Large mesenchymal tumours, hepatocellular carcinoma |

Adult-onset dermatomyositis and sudden widespread acanthosis nigricans in an adult who is not obese or diabetic should both prompt a search for an underlying cancer.

**Cancer cachexia** deserves separate mention because it is so common in late-presenting West African patients. It is a multifactorial syndrome of ongoing loss of skeletal muscle, with or without loss of fat, that cannot be fully reversed by conventional nutritional support. It is driven by tumour and host cytokines (such as TNF-alpha, IL-1 and IL-6), reduced intake and altered metabolism. It impairs wound healing, raises operative risk and lowers tolerance of chemotherapy, so weight loss, muscle wasting and serum albumin should be recorded as part of the pre-treatment assessment.`
        }
      ]
    },
    {
      title: 'Tissue Diagnosis, Histological Grading and Pathology',
      content: `No cancer should be treated definitively without tissue confirmation, except in rare, carefully defined circumstances (for example some hepatocellular carcinomas diagnosed by characteristic imaging in a cirrhotic liver, or where an excisional biopsy is itself the appropriate operation). The way the tissue is obtained can determine whether the patient can later be cured.`,
      subsections: [
        {
          title: 'Choosing the biopsy technique',
          content: `| Technique | Strengths | Limitations | Typical use |
| --- | --- | --- | --- |
| Fine needle aspiration cytology | Cheap, quick, minimal morbidity, outpatient | Cytology only, no architecture, cannot reliably show invasion, operator dependent | Thyroid nodules, lymph nodes, breast triple assessment, recurrence |
| Core needle biopsy | Architecture preserved; allows grading, receptor status and immunohistochemistry | Sampling error; tract must be planned | Breast lumps, soft tissue masses, liver lesions |
| Incisional biopsy | Larger sample of a big lesion | Opens tissue planes; must be placed in line of later excision | Large ulcerated skin tumours, sarcomas where core is not possible |
| Excisional biopsy | Diagnosis and treatment at once; full margin assessment | Inappropriate for large lesions or where a sarcoma is possible | Small skin lesions, suspicious pigmented lesions, small superficial lumps |
| Punch or shave biopsy | Simple skin sampling | Shave biopsy of melanoma may transect the base and prevent accurate Breslow thickness | Skin rashes, non-melanoma skin cancer |
| Endoscopic or image-guided biopsy | Access to deep lesions | Requires equipment and expertise | Gastrointestinal, bronchial, deep visceral tumours |

A suspected melanoma should ideally be excised completely with a narrow (about 2 mm) margin and a cuff of subcutaneous fat, oriented along the long axis of the limb, so that the pathologist can measure the full Breslow thickness. Wide excision follows once thickness is known.`
        },
        {
          title: 'Principles of biopsy for suspected sarcoma',
          content: `Mankin and colleagues showed in 1982, and confirmed in a later multicentre study, that poorly performed biopsies of bone and soft tissue sarcomas frequently changed the treatment, sometimes converting limb salvage into amputation. Rules worth memorising:

- Any soft tissue mass that is larger than 5 cm, deep to the fascia, growing or painful should be regarded as a possible sarcoma and imaged (ideally MRI) before biopsy.
- Biopsy should be performed, or at least planned, by the team that will carry out the definitive resection, preferably at a sarcoma centre.
- Core needle biopsy is preferred; if open biopsy is needed, use a longitudinal incision on a limb, placed so that the whole tract can be excised en bloc with the tumour.
- Do not raise flaps, do not cross or contaminate additional compartments or neurovascular planes, and achieve meticulous haemostasis because haematoma spreads tumour cells.
- If a drain is used, bring it out through or immediately in line with the incision.
- Never "shell out" a deep mass as an unplanned excision; the so-called "whoops" procedure leaves contaminated tissue and usually requires a much larger re-excision, often with radiotherapy.`
        },
        {
          title: 'Grade, differentiation and the pathology report',
          content: `Grade describes how aggressive a tumour looks under the microscope, while stage describes how far it has spread. Grade is based on differentiation, nuclear pleomorphism and mitotic activity, and for some tumours specific systems are used:

- **Breast carcinoma**: Nottingham (modified Bloom–Richardson) grade, scoring tubule formation, nuclear pleomorphism and mitotic count.
- **Soft tissue sarcoma**: FNCLCC (French Federation of Cancer Centres) grade, scoring tumour differentiation, mitotic count and tumour necrosis, giving grades 1–3; grade is part of the AJCC stage for sarcoma.
- **Prostate adenocarcinoma**: Gleason score and the derived Grade Group.

A complete pathology report for a resected cancer should include tumour type, grade, size, depth of invasion, lymphovascular invasion, perineural invasion, margin status with distances, number of nodes examined and involved, extranodal extension and a pathological TNM. Synoptic (checklist) reporting, such as the datasets of the Royal College of Pathologists and the College of American Pathologists, improves completeness. The surgeon helps by orienting the specimen with sutures or clips, marking margins, sending it fresh or in adequate formalin (about ten times the specimen volume) and giving clinical details on the request form.`
        },
        {
          title: 'Immunohistochemistry and molecular pathology',
          content: `When histology cannot determine the cell of origin, a panel of antibodies is used:

| Marker | Suggests |
| --- | --- |
| Pan-cytokeratin (for example AE1/AE3) | Carcinoma |
| S100, SOX10, HMB-45, Melan-A | Melanoma (S100 and SOX10 are also positive in nerve sheath tumours) |
| CD45 (leucocyte common antigen) | Lymphoma; CD20 for B-cell and CD3 for T-cell lineage |
| Desmin, myogenin, MyoD1 | Rhabdomyosarcoma |
| Smooth muscle actin, desmin, h-caldesmon | Smooth muscle tumours |
| CD31, CD34, ERG | Vascular tumours such as angiosarcoma and Kaposi sarcoma (HHV-8 stain confirms Kaposi) |
| CD117 (KIT) and DOG1 | Gastrointestinal stromal tumour |
| TTF-1 | Lung adenocarcinoma, thyroid carcinoma |
| GATA3, oestrogen receptor | Breast and urothelial origin |
| CDX2 with CK20 positive and CK7 negative | Colorectal origin |
| Ki-67 | Proliferation index; very high (close to 100%) in Burkitt lymphoma |

Molecular tests increasingly guide treatment: HER2 amplification in breast cancer, BRAF mutation in melanoma, KRAS and NRAS status and mismatch repair status in colorectal cancer, and characteristic translocations in sarcomas (for example SS18 fusion in synovial sarcoma). Where these tests are unavailable locally, paraffin blocks can be sent to referral laboratories, so blocks must be kept safely and the patient told how to retrieve them.`
        }
      ]
    },
    {
      title: 'Principles and Rules of TNM Staging',
      content: `TNM classification describes the anatomical extent of cancer using three components: T for the primary tumour, N for regional lymph nodes and M for distant metastasis. It is published by the UICC (TNM Classification of Malignant Tumours) and the AJCC (Cancer Staging Manual), whose eighth editions were harmonised and came into use around 2017–2018. Both organisations now revise the system continuously: the UICC has published a ninth edition, and the AJCC is releasing version 9 chapters site by site. Always check which edition your hospital, registry and examiners use, and state it in every report. This lecture uses the AJCC eighth edition unless stated otherwise.`,
      subsections: [
        {
          title: 'Purposes of staging',
          content: `Staging serves several purposes, which the UICC lists explicitly:

- To help the clinician plan treatment.
- To give an indication of prognosis.
- To assist in evaluating the results of treatment.
- To facilitate the exchange of information between treatment centres.
- To contribute to continuing research into human cancer.
- To support cancer control activities, including registries.

A stage is only as good as the investigations that produced it. Two patients both labelled "stage II" may have been staged with very different rigour, which is one reason results between centres are hard to compare.`
        },
        {
          title: 'The T, N and M categories',
          content: `| Category | Meaning |
| --- | --- |
| TX | Primary tumour cannot be assessed |
| T0 | No evidence of primary tumour (for example node metastasis with an unknown primary) |
| Tis | Carcinoma in situ |
| T1–T4 | Increasing size or local extent; definitions are specific to each site |
| NX | Regional nodes cannot be assessed |
| N0 | No regional lymph node metastasis |
| N1–N3 | Increasing involvement by number, size, location, fixity or extranodal extension |
| M0 | No distant metastasis |
| M1 | Distant metastasis; may be subdivided by site or burden (M1a, M1b, M1c) |

Important points: MX was removed from recent editions, because a patient is assumed to be M0 unless there is clinical or pathological evidence of metastasis; "pM0" is not used, since absence of metastasis can only be proven at autopsy. Involvement of nodes outside the regional basin is classified as M1, not N. Isolated tumour cells (clusters of 0.2 mm or less in breast cancer) are generally classified as N0 with the suffix (i+), while micrometastases (larger than 0.2 mm and up to 2 mm in breast) are classified as N1mi.`
        },
        {
          title: 'Prefixes, suffixes and descriptors',
          content: `| Symbol | Meaning |
| --- | --- |
| c | Clinical classification, based on examination, imaging, endoscopy and biopsy before treatment |
| p | Pathological classification, based on the resected specimen; pT generally requires resection of the primary sufficient to assess the highest T category |
| y | Classification after neoadjuvant chemotherapy or radiotherapy (ycTNM or ypTNM) |
| r | Classification of recurrent tumour after a disease-free interval (rTNM) |
| a | Classification first made at autopsy |
| m | Multiple primary tumours at one site, written in parentheses, for example pT2(m) |
| (sn) | Nodal status established by sentinel node biopsy alone |
| G | Histological grade |
| L, V, Pn | Lymphatic invasion, venous invasion and perineural invasion |

The clinical stage is never changed after treatment; the pathological stage is recorded alongside it. Both matter: cTNM guides the initial decision to operate or to give neoadjuvant therapy, while pTNM refines prognosis and the need for adjuvant therapy. After neoadjuvant therapy, the ypTNM reflects tumour response, and a complete pathological response (ypT0 N0) usually carries an excellent prognosis.`
        },
        {
          title: 'Residual tumour (R) classification',
          content: `The R classification describes tumour remaining after treatment, usually after surgery, and is one of the strongest predictors of local recurrence and survival:

| Category | Definition |
| --- | --- |
| RX | Presence of residual tumour cannot be assessed |
| R0 | No residual tumour; margins microscopically clear |
| R1 | Microscopic residual tumour at the margin |
| R2 | Macroscopic residual tumour left behind, at the primary site or as unresected metastases |

R status considers the whole patient, not only the specimen margin: a perfect resection of a colorectal primary with known unresected liver metastases is R2, and definitions of a "positive" margin differ between sites; in rectal cancer, tumour within 1 mm of the circumferential resection margin is regarded as involved. R0 resection is the central aim of curative cancer surgery.`
        },
        {
          title: 'Stage grouping and prognostic factors',
          content: `TNM categories are combined into stage groups, conventionally 0 (in situ) and I to IV, in which stage IV almost always means distant metastasis. Stage groups are designed so that patients within a group have similar survival and survival worsens from group to group.

Modern editions increasingly incorporate non-anatomical prognostic factors. In the AJCC eighth edition, breast cancer has both an anatomical stage and a "prognostic stage" that includes grade, oestrogen and progesterone receptor status, HER2 status and, where available, multigene assays. Oropharyngeal cancer is staged separately according to whether it is HPV associated (p16 positive), because these tumours have a much better prognosis. Soft tissue sarcoma stage incorporates grade, thyroid cancer stage incorporates age, and germ cell tumours include serum markers. The consequence for the exam candidate is that one cannot simply memorise "T plus N plus M"; one must know which sites include extra factors.`
        }
      ]
    },
    {
      title: 'Site-Specific Staging Relevant to Surgeons',
      content: `TNM definitions differ by site and must be checked in the current manual. The following summaries, based on the AJCC eighth edition, cover the systems most frequently examined and most often used by plastic and general surgeons. They are simplified; consult the full manual for borderline cases.`,
      subsections: [
        {
          title: 'Cutaneous melanoma',
          content: `T category is defined by Breslow thickness (measured from the top of the granular layer of the epidermis to the deepest invasive cell) and ulceration:

| T category | Breslow thickness | Subdivision |
| --- | --- | --- |
| T1 | 1.0 mm or less | T1a: under 0.8 mm without ulceration; T1b: 0.8–1.0 mm, or under 0.8 mm with ulceration |
| T2 | More than 1.0 mm to 2.0 mm | a without ulceration; b with ulceration |
| T3 | More than 2.0 mm to 4.0 mm | a without ulceration; b with ulceration |
| T4 | More than 4.0 mm | a without ulceration; b with ulceration |

Mitotic rate was removed from T1 staging in the eighth edition but should still be reported. N category considers the number of involved nodes, whether they were clinically occult or detected, and the presence of in-transit, satellite or microsatellite metastases. M category is subdivided by site (skin, soft tissue and non-regional nodes; lung; other visceral sites; central nervous system) with a suffix for raised LDH. Clark level is no longer used in staging. Where facilities exist, sentinel node biopsy is generally discussed for T1b melanomas and recommended for T2 and thicker clinically node-negative melanomas; guidelines differ slightly at the T1b threshold.

Wide local excision margins are set by Breslow thickness once the diagnostic excision has been reported. The figures below follow widely used guidelines (for example NCCN and the UK guidelines); they are clinical margins measured from the scar or lesion edge, and some anatomical sites force compromise:

| Breslow thickness | Recommended clinical margin |
| --- | --- |
| In situ | 0.5–1 cm |
| 1.0 mm or less | 1 cm |
| More than 1.0 mm to 2.0 mm | 1–2 cm |
| More than 2.0 mm | 2 cm |

Excision is taken down to, but not usually through, the deep fascia. For acral melanoma of the sole the margin may need a local flap or graft for closure, but it should not be narrowed simply to avoid reconstruction.`
        },
        {
          title: 'Cutaneous squamous cell carcinoma',
          content: `The AJCC eighth edition stages cutaneous squamous cell carcinoma of the head and neck; tumours elsewhere are often staged by analogy or by the UICC skin carcinoma classification.

| T category | Definition (head and neck, AJCC eighth edition) |
| --- | --- |
| T1 | Under 2 cm in greatest dimension |
| T2 | 2 cm or more but under 4 cm |
| T3 | 4 cm or more, or minor bone erosion, or perineural invasion, or deep invasion (beyond the subcutaneous fat or more than 6 mm) |
| T4a | Gross cortical bone or marrow invasion |
| T4b | Skull base invasion or skull base foramen involvement |

Nodal staging follows the head and neck system, in which extranodal extension upstages the disease. High-risk features include size of 2 cm or more, depth greater than 6 mm, poor differentiation, perineural invasion, location on the ear or lip, arising in a scar or chronic wound, and immunosuppression. Many Marjolin ulcers in Nigerian practice are T3 or T4 at presentation.`
        },
        {
          title: 'Breast cancer',
          content: `| T category | Definition |
| --- | --- |
| T1 | 20 mm or less (subdivided T1mi, T1a, T1b, T1c) |
| T2 | More than 20 mm but not more than 50 mm |
| T3 | More than 50 mm |
| T4a | Extension to chest wall (not pectoralis muscle alone) |
| T4b | Skin ulceration, satellite skin nodules or peau d'orange not meeting criteria for inflammatory cancer |
| T4c | Both T4a and T4b |
| T4d | Inflammatory carcinoma |

Clinical N1 is mobile ipsilateral level I–II axillary nodes; N2 is fixed or matted axillary nodes or internal mammary nodes alone; N3 includes infraclavicular nodes, internal mammary with axillary nodes, or supraclavicular nodes. Inflammatory breast cancer is a clinical diagnosis (diffuse erythema and oedema of at least a third of the breast, developing rapidly) and requires neoadjuvant systemic therapy, not primary surgery. A large proportion of Nigerian patients present with T4 disease.`
        },
        {
          title: 'Colorectal cancer and the Dukes system',
          content: `| Category | Definition |
| --- | --- |
| T1 | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades through the muscularis propria into pericolorectal tissues |
| T4a | Penetrates the visceral peritoneum |
| T4b | Directly invades or adheres to other organs or structures |
| N1 | Metastasis in 1–3 regional nodes (N1c: tumour deposits without nodal metastasis) |
| N2 | Metastasis in four or more regional nodes |

At least 12 lymph nodes should be examined for adequate staging; fewer suggests inadequate surgery or pathology and may understage the patient. Dukes' original classification of 1932 for rectal cancer (A confined to the wall, B through the wall, C nodal involvement, with D later added for distant spread) remains historically important and is still asked about, but TNM has replaced it for treatment decisions.`
        },
        {
          title: 'Soft tissue sarcoma',
          content: `For sarcomas of the trunk and extremities, the AJCC eighth edition uses size categories of 5 cm or less (T1), more than 5 cm to 10 cm (T2), more than 10 cm to 15 cm (T3) and more than 15 cm (T4), together with FNCLCC grade, nodal status and metastasis. Grade carries as much prognostic weight as size, and nodal disease, although uncommon, carries a prognosis similar to distant metastasis. Retroperitoneal, head and neck, and visceral sarcomas have separate classifications. The lungs are the commonest site of metastasis, so chest CT, or at minimum a chest radiograph where CT is unavailable, is an essential staging test.`
        },
        {
          title: 'Non-TNM systems surgeons must know',
          content: `Not every cancer uses TNM in daily practice:

| System | Cancer | Key principle |
| --- | --- | --- |
| FIGO | Gynaecological cancers (cervix, endometrium, ovary, vulva) | The 2018 revision for cervical cancer allows imaging and pathology to assign stage |
| Ann Arbor with Lugano modification | Hodgkin and non-Hodgkin lymphoma | Stage I single node region; II two or more regions on the same side of the diaphragm; III both sides; IV diffuse extranodal disease. B symptoms (fever above 38 °C, drenching night sweats, weight loss over 10% in six months) carry prognostic weight; Lugano records the A or B suffix only for Hodgkin lymphoma |
| St Jude (Murphy) | Childhood non-Hodgkin lymphoma, including Burkitt | Distinguishes limited from extensive intrathoracic, abdominal, marrow and CNS disease |
| COG and SIOP systems | Wilms tumour | COG stages after primary surgery; SIOP stages after preoperative chemotherapy |
| Barcelona Clinic Liver Cancer | Hepatocellular carcinoma | Combines tumour burden, liver function and performance status to select treatment |
| Gleason and Grade Group with TNM | Prostate cancer | Histological pattern is central to prognosis |
| Kaposi sarcoma (AIDS Clinical Trials Group) | AIDS-related Kaposi sarcoma | Tumour extent, immune status and systemic illness |`
        }
      ]
    },
    {
      title: 'Staging Investigations, Performance and Prognosis',
      content: `Staging investigations should be chosen on the basis of the tumour's known patterns of spread, the likelihood that the result will change management, cost and availability. Over-investigation wastes scarce resources and delays treatment; under-investigation leads to futile radical surgery on patients who already have metastases.`,
      subsections: [
        {
          title: 'Choosing staging investigations',
          content: `| Investigation | Strengths | Typical staging role |
| --- | --- | --- |
| Clinical examination | Free, immediate | Nodal basins, skin, liver, in-transit melanoma deposits, breast and axilla |
| Chest radiograph | Cheap, widely available | Lung metastases from sarcoma and melanoma where CT is unavailable; pleural effusion |
| Ultrasound | Cheap, portable, no radiation; guides fine needle aspiration or core biopsy | Lymph nodes, liver metastases, ascites, breast and axilla |
| CT of chest, abdomen and pelvis | Standard cross-sectional staging | Lung, liver, nodal and peritoneal disease in most carcinomas and sarcomas |
| MRI | Superior soft tissue contrast | Local staging of rectal cancer, soft tissue sarcoma, head and neck, brain and spine metastases |
| Bone scintigraphy | Sensitive for osteoblastic metastases | Prostate and breast cancer with symptoms or high risk |
| PET-CT | Whole-body functional imaging | Lymphoma, melanoma stage III and above, suspected recurrence, unknown primary; limited availability in Nigeria |
| Staging laparoscopy | Detects peritoneal and small liver metastases missed on CT | Gastric, pancreatic and some oesophageal cancers |
| Endoscopic ultrasound | Depth of wall invasion and local nodes | Oesophageal, gastric, pancreatic and rectal cancers |
| Sentinel node biopsy | Detects micrometastases | Melanoma, breast cancer, selected cutaneous and head and neck cancers |

False positives matter as much as false negatives: a small indeterminate lung nodule in an area endemic for tuberculosis or an inflammatory node on PET-CT should not, on its own, deny a patient curative surgery. Where a single suspicious lesion would change the plan from cure to palliation, it should be biopsied.`
        },
        {
          title: 'Performance status',
          content: `Performance status measures how well the patient functions and is one of the strongest predictors of tolerance of treatment and survival. It must be recorded for every patient being considered for cancer treatment.

| ECOG (WHO) grade | Description |
| --- | --- |
| 0 | Fully active, able to carry on all pre-disease activity without restriction |
| 1 | Restricted in strenuous activity but ambulatory and able to do light work |
| 2 | Ambulatory and capable of self-care but unable to work; up and about more than half of waking hours |
| 3 | Capable of only limited self-care; confined to bed or chair more than half of waking hours |
| 4 | Completely disabled; cannot carry on any self-care; totally confined to bed or chair |
| 5 | Dead |

The Karnofsky Performance Status scores from 100 (normal) down to 0 (dead) in steps of ten. In general, patients with ECOG 3 or 4 are poor candidates for intensive chemotherapy or major surgery, although exceptions exist when the poor performance is caused by a highly treatable tumour.`
        },
        {
          title: 'Stage migration and the Will Rogers phenomenon',
          content: `When more sensitive staging tests are introduced, some patients previously labelled as localised are found to have small metastases and are moved into a higher stage. These "migrating" patients have a worse prognosis than the patients left behind in the lower stage, but a better prognosis than the typical patient in the higher stage. As a result, survival in both stages improves, although no individual patient has benefited. The effect, named after the American humorist's joke about migration between American states, was described in lung cancer by Feinstein and colleagues in 1985, and it explains why apparent improvements in stage-specific survival over time, or between a well-equipped and a poorly equipped centre, must be interpreted with caution.`
        }
      ]
    },
    {
      title: 'Multimodality Treatment and Oncological Emergencies',
      content: `Modern cancer treatment is rarely the work of one specialist. Surgery, radiotherapy and systemic therapy are combined in sequences decided by a multidisciplinary team (MDT) or tumour board that includes surgeons, medical and radiation oncologists, pathologists, radiologists, specialist nurses and palliative care. Every new cancer diagnosis should, wherever possible, be discussed before definitive treatment, and the first decision is the intent of treatment: curative or palliative.`,
      subsections: [
        {
          title: 'The roles of surgery in cancer',
          content: `- **Prevention**: risk-reducing surgery such as prophylactic colectomy in familial adenomatous polyposis, prophylactic thyroidectomy in RET mutation carriers, and bilateral mastectomy or salpingo-oophorectomy in selected BRCA carriers; excision of premalignant lesions and unstable scars.
- **Diagnosis**: biopsy of all kinds.
- **Staging**: sentinel node biopsy, lymphadenectomy, staging laparoscopy.
- **Curative resection**: removal of the primary with an adequate margin and, where indicated, the regional nodes, en bloc.
- **Cytoreduction**: debulking in selected tumours such as advanced ovarian cancer, sometimes with intraperitoneal chemotherapy.
- **Resection of metastases**: liver metastases from colorectal cancer and lung metastases from sarcoma in carefully selected patients can be cured.
- **Palliation**: relief of obstruction, bleeding, fungation, pain or fracture; toilet mastectomy for a fungating breast tumour; fixation of pathological fractures.
- **Reconstruction and rehabilitation**: flaps, breast reconstruction, facial reanimation and lymphoedema surgery restore form and function.
- **Supportive procedures**: vascular access, feeding gastrostomy.`
        },
        {
          title: 'Oncological principles of resection',
          content: `1. Plan the operation on the stage, histology and imaging, never on the appearance of the tumour at the time of surgery.
2. Excise the tumour en bloc with an adequate margin of normal tissue, including any biopsy tract and adherent structures, without cutting into or rupturing the tumour.
3. Achieve margins appropriate to the tumour type, for example wide local excision margins for melanoma that are based on Breslow thickness, and margins measured in centimetres or defined by uninvolved fascial barriers for soft tissue sarcomas.
4. Remove regional lymph nodes in continuity when nodal surgery is indicated, and examine enough nodes for accurate staging.
5. Handle the tumour minimally, ligate the venous drainage early where practical (the "no-touch" principle, with uncertain clinical benefit), and protect wound edges to avoid implantation.
6. Change gloves and instruments after the excisional phase before reconstruction, and do not use the same instruments for a donor site when there is a risk of contamination.
7. Orient and mark the specimen for the pathologist and document the operative findings in TNM terms.
8. Delay complex reconstruction that would bury a possible margin, or use frozen sections or staged excision (for example Mohs or "slow Mohs" surgery for basal cell carcinoma of the face), when margin clearance is uncertain.

Commonly quoted clinical margins for skin cancers are useful starting points, although guidelines vary and margins are individualised for site and risk:

| Tumour | Typical peripheral clinical margin |
| --- | --- |
| Basal cell carcinoma, small, well defined, low risk | About 4 mm |
| Basal cell carcinoma, high risk (large, morphoeic, recurrent, central face) | Wider margins or Mohs surgery |
| Cutaneous squamous cell carcinoma, low risk | At least 4 mm |
| Cutaneous squamous cell carcinoma, high risk (including Marjolin ulcer) | At least 6 mm, often wider |
| Melanoma | 0.5–2 cm according to Breslow thickness (see staging section) |
| Dermatofibrosarcoma protuberans | Wide margins (often 2–3 cm) or margin-controlled surgery |`
        },
        {
          title: 'Radiotherapy and systemic therapy basics',
          content: `Radiotherapy damages DNA, mainly through free radicals generated from water, and is prescribed in grays (Gy) delivered in fractions. Fractionation exploits the "four Rs" of radiobiology: repair of sublethal damage (better in normal tissues), reoxygenation of hypoxic tumour cells, redistribution of cells into radiosensitive phases of the cycle, and repopulation (which argues against prolonged gaps). Radiosensitivity is often added as a fifth R. Radiotherapy may be curative (for example in head and neck and cervical cancers), neoadjuvant, adjuvant (after breast-conserving surgery or close sarcoma margins) or palliative (bone pain, bleeding, spinal cord compression).

Systemic therapy includes cytotoxic chemotherapy, endocrine therapy (tamoxifen, aromatase inhibitors, androgen deprivation), targeted agents (trastuzumab, imatinib, BRAF inhibitors) and immunotherapy. The timing terms are important:

- **Neoadjuvant** therapy is given before surgery to shrink the tumour, permit less radical surgery, test chemosensitivity and treat micrometastases early.
- **Adjuvant** therapy is given after complete resection to eradicate micrometastases and reduce recurrence.
- **Concurrent chemoradiotherapy** uses drugs such as cisplatin as radiosensitisers.
- **Palliative** systemic therapy aims to prolong life and control symptoms in incurable disease.`
        },
        {
          title: 'Assessing response to treatment',
          content: `Tumour response to systemic therapy in solid tumours is measured by the RECIST 1.1 criteria, which sum the longest diameters of up to five target lesions (no more than two per organ):

| Response | RECIST 1.1 definition |
| --- | --- |
| Complete response | Disappearance of all target lesions; pathological nodes under 10 mm short axis |
| Partial response | At least a 30% decrease in the sum of diameters from baseline |
| Progressive disease | At least a 20% increase from the smallest sum recorded, with an absolute increase of at least 5 mm, or new lesions |
| Stable disease | Neither sufficient shrinkage for partial response nor sufficient increase for progression |

Immunotherapy can produce pseudoprogression, an initial apparent enlargement caused by immune infiltration, so modified criteria (iRECIST) are used in that setting. Pathological response after neoadjuvant therapy is graded in the resected specimen and is reflected in the ypTNM stage.`
        },
        {
          title: 'Metastatic spinal cord compression',
          content: `Cancer and its treatment produce emergencies that a surgical resident will meet on call. Rapid recognition often preserves function or life, and many of these patients are still potentially curable.

Back pain in a patient with cancer, especially thoracic pain, pain worse on lying flat or coughing, or band-like radicular pain, should be regarded as possible spinal metastasis before neurological signs appear. Weakness, sensory level and sphincter disturbance are late signs; ambulatory status at the start of treatment is the strongest predictor of ambulatory status afterwards. Investigate with whole-spine MRI as an emergency. Give corticosteroids promptly; dexamethasone 16 mg daily (orally or intravenously, with gastric protection) is a common recommendation, though guidelines differ on the dose. Definitive treatment is radiotherapy, with surgical decompression and stabilisation for selected patients with spinal instability, a single level of compression, good performance status and reasonable life expectancy, as shown in the randomised trial by Patchell and colleagues in 2005.`
        },
        {
          title: 'Hypercalcaemia of malignancy',
          content: `Symptoms include thirst, polyuria, constipation, abdominal pain, confusion and drowsiness ("stones, bones, groans and psychic moans"), and severe hypercalcaemia may cause arrhythmia and coma. Measure corrected calcium, renal function, PTH (which is suppressed in PTH-related protein mediated hypercalcaemia) and phosphate.

Management:

- Rehydrate with intravenous 0.9% sodium chloride, typically several litres over the first 24–48 hours, adjusted to cardiac and renal function.
- Give an intravenous bisphosphonate once rehydration is under way, for example zoledronic acid 4 mg by intravenous infusion over at least 15 minutes, with dose adjustment in renal impairment, or pamidronate as an alternative.
- Stop drugs that raise calcium (thiazides, calcium and vitamin D supplements).
- Consider calcitonin for rapid short-term effect, denosumab for bisphosphonate-refractory cases and treatment of the underlying tumour.

Hypercalcaemia of malignancy usually indicates advanced disease and a limited prognosis, which should inform discussions with the family.`
        },
        {
          title: 'Other emergencies',
          content: `| Emergency | Recognition | Initial management |
| --- | --- | --- |
| Superior vena cava obstruction | Facial and arm swelling, distended neck and chest wall veins, dyspnoea, worse on bending | Sit up, oxygen; establish histology before steroids where possible (steroids may obscure lymphoma); stenting, radiotherapy or chemotherapy depending on tumour |
| Tumour lysis syndrome | Hyperkalaemia, hyperuricaemia, hyperphosphataemia, hypocalcaemia and acute kidney injury after treatment of bulky, chemosensitive tumours such as Burkitt lymphoma | Prevention with vigorous hydration and allopurinol or rasburicase; treat hyperkalaemia; dialysis if needed |
| Neutropenic sepsis | Fever after chemotherapy with neutrophils below about 0.5 x 10^9/L | Broad-spectrum intravenous antibiotics within one hour of presentation, per local protocol |
| Malignant bowel obstruction | Colicky pain, vomiting, distension in advanced intra-abdominal cancer | Assess for single-level surgical relief or stenting; otherwise medical management |
| Pathological fracture | Pain and deformity through a lytic metastasis | Fixation followed by radiotherapy; prophylactic fixation for lesions at high risk using the Mirels score |
| Haemorrhage from fungating tumour | Bleeding from ulcerated breast, skin or head and neck tumours | Pressure, topical haemostatics or tranexamic acid, haemostatic radiotherapy, ligation or embolisation where available |`
        },
        {
          title: 'Complications of cancer surgery',
          content: `Cancer patients are at higher risk of surgical complications because of malnutrition, anaemia, cachexia, prior radiotherapy, chemotherapy-induced neutropenia and a prothrombotic state. Venous thromboembolism is common; mechanical and pharmacological prophylaxis should be considered for all major cancer surgery, and extended prophylaxis for about four weeks after major abdominal or pelvic cancer surgery is recommended by several guidelines. Wound healing is impaired in irradiated tissue, which often requires healthy vascularised flap cover. Lymphoedema follows axillary, groin and neck dissection, and seroma and flap necrosis follow extensive lymphadenectomy. Nutritional assessment and optimisation before major resection reduces complications.`
        },
        {
          title: 'Measures of outcome',
          content: `Prognosis in cancer depends on tumour factors (stage, grade, histological subtype, molecular profile), patient factors (age, performance status, comorbidity, nutrition, immune status) and treatment factors (completeness of resection, access to adjuvant therapy, quality of care). Stage is usually the dominant factor, but it is never the only one.

- **Overall survival** is the time from diagnosis or treatment to death from any cause; it is the most objective endpoint.
- **Cancer-specific survival** counts only deaths from the cancer, but it depends on accurate death certification.
- **Disease-free survival** (after curative treatment) and **progression-free survival** (in established disease) measure the time to recurrence or progression.
- **Five-year survival** is a conventional benchmark, but some cancers, notably breast cancer and melanoma, recur after five years, so it is not synonymous with cure.
- **Relative survival** compares observed survival with that expected in a matched general population and is the standard registry measure.

In resource-limited settings, loss to follow-up is common, and survival calculated only on patients who return to clinic will overestimate true survival.`
        },
        {
          title: 'Biases that distort survival',
          content: `| Bias | Explanation | Consequence |
| --- | --- | --- |
| Lead-time bias | Earlier diagnosis (for example by screening) moves the start of the survival clock forward without delaying death | Survival appears longer even if death is no later |
| Length-time bias | Screening preferentially detects slow-growing tumours with long preclinical phases | Screen-detected cancers appear less aggressive |
| Overdiagnosis | Detection of cancers that would never have caused symptoms or death | Inflated incidence and survival without mortality benefit |
| Stage migration (Will Rogers) | Better staging moves patients between stages | Stage-specific survival improves without real benefit |
| Selection bias | Fitter patients are chosen for surgery or trials | Treatment appears more effective than it is |

The only robust proof that early detection works is a reduction in disease-specific mortality in a randomised trial, not an improvement in survival time.`
        }
      ]
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Cancer biology and staging apply to all patients, but the age of the patient, pregnancy and the resources available change how the principles are applied.`,
      subsections: [
        {
          title: 'Children',
          content: `Childhood cancers differ fundamentally from adult cancers. They are mostly embryonal tumours, leukaemias, lymphomas, brain tumours and sarcomas rather than carcinomas, they arise with few mutations and little environmental exposure, and they are usually highly chemosensitive, so cure rates are high where treatment is available. In West Africa, endemic Burkitt lymphoma (classically presenting as a jaw or abdominal mass in a young child), Wilms tumour, retinoblastoma, rhabdomyosarcoma and Kaposi sarcoma are among the solid tumours that surgeons meet. Burkitt lymphoma is one of the fastest-growing human tumours and is exquisitely chemosensitive; surgery is mainly for diagnosis, and the surgeon must anticipate tumour lysis syndrome once treatment starts. Paediatric tumours use their own staging systems, and treatment should be within national or international paediatric protocols with experienced paediatric oncology support.`
        },
        {
          title: 'Older adults',
          content: `Cancer incidence rises steeply with age. Chronological age alone should not determine treatment; physiological age, comorbidity, cognition, nutrition, social support and the patient's own goals matter more. A comprehensive geriatric assessment, or a screening tool such as the G8, helps predict toxicity and identifies correctable problems. Older patients with good performance status often tolerate curative surgery well, whereas frail patients may be better served by less aggressive options, for example primary endocrine therapy in a frail woman with hormone receptor positive breast cancer, or radiotherapy for a facial skin cancer when general anaesthesia is unsafe.`
        },
        {
          title: 'Pregnancy',
          content: `Cancer in pregnancy, most often breast cancer, cervical cancer, melanoma, lymphoma and thyroid cancer, is uncommon but challenging, and delayed diagnosis is frequent because symptoms are attributed to pregnancy. Principles include:

- Tissue diagnosis should not be delayed; core biopsy under local anaesthesia is safe.
- Staging uses ultrasound and MRI without gadolinium where possible; chest radiography with abdominal shielding is acceptable; CT and nuclear medicine studies are used only when essential.
- Surgery can be performed in any trimester, ideally in the second trimester for elective procedures, with obstetric input.
- Many cytotoxic drugs can be given in the second and third trimesters, but chemotherapy is avoided in the first trimester because of the risk of malformation.
- Radiotherapy and some agents (trastuzumab, tamoxifen, methotrexate) are generally avoided during pregnancy.
- Termination of pregnancy does not, in general, improve the prognosis of breast cancer and is not routinely required.

Management should be agreed by a multidisciplinary team including obstetricians, oncologists and neonatologists.`
        },
        {
          title: 'Staging and treating with limited resources',
          content: `The Breast Health Global Initiative and similar resource-stratified guidelines from the National Comprehensive Cancer Network (NCCN Harmonized Guidelines for Sub-Saharan Africa) and ASCO recognise that care must be adapted to what is available. Practical principles for a Nigerian teaching hospital or district hospital:

- Stage clinically and carefully: measure the tumour, examine all nodal basins, the liver and skin, and record the findings in TNM terms with the prefix c.
- Use chest radiography and abdominal ultrasound as baseline staging when CT is unavailable or unaffordable, and target CT or MRI to cases where the result will change management.
- Fine needle aspiration of lymph nodes and ultrasound-guided core biopsy provide fast, cheap tissue diagnosis.
- Fix specimens promptly in adequate formalin, label them carefully and keep the blocks; immunohistochemistry and molecular tests can be obtained later from referral laboratories.
- Avoid unplanned excisions and poorly sited biopsies, which squander the patient's best chance of cure.
- Discuss patients in a tumour board, even an informal one, and refer early when radiotherapy or specialised surgery is needed.
- Integrate palliative care from the start in advanced disease: oral morphine, wound care for fungating tumours with metronidazole and odour control, and honest communication.
- Support cancer registries, because accurate local data drive planning and funding.

The cost of treatment is often borne directly by the patient and family; the surgeon should plan a realistic, complete course rather than starting a regimen that cannot be finished.`
        }
      ]
    }
  ],
  keyPoints: [
    'A neoplasm is autonomous growth; metastasis is the only feature that unequivocally defines malignancy, and carcinoma in situ cannot metastasise because it has not breached the basement membrane',
    'The hallmarks of cancer include sustained proliferative signalling, evasion of growth suppressors, resistance to cell death, replicative immortality, angiogenesis, invasion and metastasis, altered metabolism and immune evasion, enabled by genomic instability and inflammation',
    'Oncogenes act dominantly through gain of function (point mutation, amplification, translocation); tumour suppressors act recessively and require two hits, as Knudson showed in retinoblastoma',
    'Carcinogenesis is multistep (initiation, promotion, progression), exemplified by the colorectal adenoma–carcinoma sequence, and inflammation-driven cancers such as Marjolin ulcer are common in West Africa',
    'About 30 doublings produce a 1 cm, 10^9 cell tumour, so clinically detectable cancer is biologically late and micrometastases are often already present',
    'Carcinomas spread typically by lymphatics and sarcomas by blood, but important exceptions exist; the sentinel node is the first node on the drainage pathway and predicts the status of the basin',
    'Tumour markers are mainly for monitoring treatment and detecting recurrence, not for screening or diagnosis, and must be interpreted as trends against a pre-treatment baseline',
    'Biopsy technique can determine curability: plan the tract in the line of definitive resection, prefer core biopsy for possible sarcomas, and never shell out a deep mass',
    'Grade describes how aggressive a tumour looks; stage describes how far it has spread; both, plus molecular factors, determine prognosis and treatment',
    'TNM uses prefixes c, p, y, r and a; MX and pM0 are no longer used; nodes outside the regional basin are M1; and the clinical stage is never changed after treatment',
    'The R classification (R0, R1, R2) describes residual tumour in the whole patient and is a major predictor of local recurrence and survival',
    'Performance status, recorded with ECOG or Karnofsky, is one of the strongest predictors of tolerance of treatment and survival',
    'Survival comparisons are distorted by lead-time, length-time, overdiagnosis, stage migration and selection biases; only mortality reduction in randomised trials proves benefit from early detection',
    'In resource-limited settings, careful clinical staging, chest radiography, ultrasound, fine needle aspiration and core biopsy, a tumour board and early palliative care deliver most of the value of staging'
  ],
  examTips: [
    'Examiners love the apparent paradox that inherited tumour suppressor mutations show autosomal dominant inheritance while acting recessively in each cell; explain it with Knudson\'s two hits',
    'When asked about staging, always state the system and edition (for example AJCC or UICC eighth edition), and distinguish clinical from pathological stage',
    'Know at least three oncogenes with their mechanism of activation (KRAS point mutation, HER2 amplification, MYC translocation in Burkitt lymphoma) and three tumour suppressors with their functions (TP53, RB1, APC)',
    'For melanoma, quote Breslow thickness cut-offs (1, 2 and 4 mm, with 0.8 mm dividing T1a from T1b) and the role of ulceration; Clark level is no longer part of staging',
    'In viva questions on a soft tissue mass, describe imaging before biopsy, core biopsy by the definitive surgical team, and the dangers of the unplanned excision',
    'Give one infection-related cancer example for each class of organism (HPV, HBV, EBV, HHV-8, H. pylori, Schistosoma haematobium), with a West African context',
    'Be able to define R0, R1 and R2, and to explain why unresected metastases make the resection R2 even with clear specimen margins'
  ],
  clinicalPearls: [
    'Any change in an old burn scar or chronic ulcer (new pain, bleeding, heaped edges, exuberant granulation) is squamous cell carcinoma until biopsies from several sites, including the edge, prove otherwise',
    'A pigmented lesion on the sole of a Nigerian adult is acral melanoma until proven otherwise; excise it fully with a narrow margin for diagnosis rather than shaving or partially sampling it',
    'Write the TNM stage in the notes before the first definitive treatment; once neoadjuvant therapy or surgery has been given, the clinical stage cannot be reconstructed',
    'Ask the pathologist for synoptic reporting, and orient every cancer specimen with sutures and a labelled diagram; an unoriented positive margin cannot be re-excised precisely',
    'In a patient with known cancer and new back pain, think spinal metastasis and request MRI before weakness appears; once the patient cannot walk, function is rarely recovered',
    'Avoid burying an uncertain margin under a complex flap; use frozen sections, staged excision or delayed reconstruction when clearance is in doubt',
    'A falling tumour marker after resection is reassuring; a marker that fails to normalise suggests residual disease and deserves imaging rather than complacency',
    'Keep the paraffin blocks; when immunohistochemistry or molecular testing becomes affordable or available elsewhere, the blocks, not the slides, are what the referral laboratory needs'
  ],
  commonMistakes: [
    'Shelling out a deep soft tissue mass as a presumed lipoma without imaging, producing an unplanned excision of a sarcoma that needs far more extensive re-excision and radiotherapy',
    'Placing a transverse biopsy incision on a limb, or raising flaps at biopsy, so that the tract cannot be excised en bloc with the tumour',
    'Changing the clinical stage after surgery instead of recording a separate pathological stage, or using obsolete categories such as MX and pM0',
    'Classifying involved nodes outside the regional basin as N disease rather than M1, which understages the patient',
    'Using tumour markers such as CEA or CA-125 to diagnose or screen for cancer, and being misled by benign causes of elevation',
    'Embarking on radical resection without staging investigations appropriate to the tumour, only to discover lung or liver metastases soon afterwards',
    'Treating cancer without a tissue diagnosis, or starting steroids for superior vena cava obstruction before a possible lymphoma has been biopsied',
    'Ignoring performance status and nutrition, so that frail, malnourished patients are offered treatment they cannot tolerate'
  ],
  references: [
    'Hanahan D, Weinberg RA. The hallmarks of cancer. Cell. 2000;100(1):57–70.',
    'Hanahan D, Weinberg RA. Hallmarks of cancer: the next generation. Cell. 2011;144(5):646–674.',
    'Hanahan D. Hallmarks of cancer: new dimensions. Cancer Discovery. 2022;12(1):31–46.',
    'Knudson AG Jr. Mutation and cancer: statistical study of retinoblastoma. Proceedings of the National Academy of Sciences USA. 1971;68(4):820–823.',
    'Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.',
    'Amin MB, Edge SB, Greene FL, et al, editors. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.',
    'Brierley JD, Gospodarowicz MK, Wittekind C, editors. TNM Classification of Malignant Tumours (UICC). 8th ed. Oxford: Wiley-Blackwell; 2017.',
    'Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA: A Cancer Journal for Clinicians. 2024;74(3):229–263.',
    'Eisenhauer EA, Therasse P, Bogaerts J, et al. New response evaluation criteria in solid tumours: revised RECIST guideline (version 1.1). European Journal of Cancer. 2009;45(2):228–247.',
    'Mankin HJ, Lange TA, Spanier SS. The hazards of biopsy in patients with malignant primary bone and soft-tissue tumors. Journal of Bone and Joint Surgery (American). 1982;64(8):1121–1127.',
    'Paget S. The distribution of secondary growths in cancer of the breast. Lancet. 1889;133(3421):571–573.',
    'Feinstein AR, Sosin DM, Wells CK. The Will Rogers phenomenon: stage migration and new diagnostic techniques as a source of misleading statistics for survival in cancer. New England Journal of Medicine. 1985;312(25):1604–1608.',
    'Oken MM, Creech RH, Tormey DC, et al. Toxicity and response criteria of the Eastern Cooperative Oncology Group. American Journal of Clinical Oncology. 1982;5(6):649–655.',
    'Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.',
    'Kumar V, Abbas AK, Aster JC, editors. Robbins and Cotran Pathologic Basis of Disease. 10th ed. Philadelphia: Elsevier; 2020 (chapter on neoplasia).',
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (principles of surgical oncology).',
    'DeVita VT Jr, Lawrence TS, Rosenberg SA, editors. DeVita, Hellman, and Rosenberg\'s Cancer: Principles and Practice of Oncology. 11th ed. Philadelphia: Wolters Kluwer; 2019.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 4-year-old girl is found to have retinoblastoma in both eyes. Her father had an eye removed for the same tumour in childhood. Which explanation best accounts for the bilateral, early-onset disease?`,
      options: [
        `She inherited an activated oncogene that acts dominantly in every retinal cell`,
        `She inherited one inactivated RB1 allele, so a single somatic event in a retinal cell abolishes RB function`,
        `She inherited two inactivated RB1 alleles, so every retinal cell is already malignant at birth`,
        `She inherited a mismatch repair defect that raises the mutation rate in all tissues`,
        `She acquired two somatic RB1 mutations in each eye through ultraviolet exposure`
      ],
      correctAnswer: 1,
      explanation: `Knudson's two-hit hypothesis explains hereditary retinoblastoma: every cell carries one inherited defective RB1 allele, so only one further somatic hit is needed, making bilateral, multifocal, early tumours likely. RB1 is a tumour suppressor, not an oncogene, so a dominant gain of function is wrong. Only one defective allele is inherited from the affected parent; the second hit is somatic, so retinal cells are not malignant at birth. Mismatch repair defects cause Lynch syndrome, not retinoblastoma. Two somatic hits in the same cell is the sporadic mechanism, which usually produces a single, unilateral tumour in an older child, and ultraviolet light plays no role.`
    },
    {
      id: 'q2',
      question: `A 9-year-old boy from a rural community in south-eastern Nigeria presents with a rapidly enlarging jaw mass over three weeks. Biopsy shows sheets of medium-sized lymphoid cells with a "starry sky" pattern and a Ki-67 index close to 100%. Which molecular event is most characteristic of this tumour?`,
      options: [
        `t(9;22) translocation producing a BCR–ABL fusion protein`,
        `Amplification of the HER2 (ERBB2) gene`,
        `Germline mutation of the APC gene`,
        `t(8;14) translocation placing MYC beside the immunoglobulin heavy chain locus`,
        `Activating point mutation of BRAF at codon 600`
      ],
      correctAnswer: 3,
      explanation: `Endemic Burkitt lymphoma in a child from the malaria belt, with a starry sky appearance and near 100% Ki-67, is driven by MYC translocation, most often t(8;14), with Epstein–Barr virus and malaria as cofactors. The BCR–ABL fusion is the Philadelphia chromosome of chronic myeloid leukaemia. HER2 amplification occurs in a subset of breast cancers. Germline APC mutation causes familial adenomatous polyposis. BRAF V600E is found in melanoma and papillary thyroid carcinoma, not Burkitt lymphoma. Recognising the translocation also reminds the surgeon of the very rapid growth and the risk of tumour lysis.`
    },
    {
      id: 'q3',
      question: `A 52-year-old man has a non-healing ulcer at the site of a flame burn scar on his leg sustained 30 years ago. The ulcer has enlarged over four months, the edges are raised and everted, and it bleeds on contact. Which is the most appropriate next step?`,
      options: [
        `Incisional biopsies from several sites including the ulcer edge, with careful examination of the inguinal nodes`,
        `Two weeks of oral antibiotics and dressings, then review for healing`,
        `Split-thickness skin grafting of the ulcer after debridement of granulation tissue`,
        `Excision of the ulcer with a 2 mm margin and primary closure as a combined diagnostic and therapeutic procedure`,
        `Tumour markers including CEA and squamous cell carcinoma antigen before any tissue sampling`
      ],
      correctAnswer: 0,
      explanation: `A changing ulcer in an old burn scar is a Marjolin ulcer until proven otherwise. Several biopsies, including the edge, are needed because malignant foci may be patchy, and the regional nodes must be assessed because these tumours metastasise more often than ordinary cutaneous squamous cell carcinoma. Antibiotics and dressings only delay diagnosis. Grafting without histology risks burying a carcinoma. A 2 mm margin excision is inadequate for a large invasive tumour and compromises definitive surgery. Serum markers have no diagnostic role and cannot replace histology.`
    },
    {
      id: 'q4',
      question: `A 38-year-old farmer has a 6 cm, firm, painless mass deep to the fascia of the anterior thigh that has grown over five months. A colleague offers to "shell it out" on the next elective list because it feels like a lipoma. What is the most appropriate plan?`,
      options: [
        `Excision through a transverse incision along the skin crease for a better scar`,
        `Fine needle aspiration cytology alone, followed by marginal excision if no malignant cells are seen`,
        `Incisional biopsy through raised skin flaps to sample the centre of the mass`,
        `Marginal excision with frozen section and immediate reconstruction`,
        `MRI first, then a core needle biopsy planned by the team that will perform any definitive resection`
      ],
      correctAnswer: 4,
      explanation: `A deep mass larger than 5 cm that is growing must be treated as a possible sarcoma. Imaging (ideally MRI) precedes biopsy, and a core biopsy placed in the line of future resection by the definitive team preserves the chance of limb salvage. A transverse incision cannot be excised en bloc along the limb. A negative fine needle aspiration does not exclude sarcoma and does not justify marginal excision. Raising flaps contaminates tissue planes. Unplanned marginal excision with immediate reconstruction spreads tumour and usually needs a far larger re-excision and radiotherapy.`
    },
    {
      id: 'q5',
      question: `A 45-year-old woman underwent anterior resection for rectal cancer. The specimen margins are microscopically clear, but at operation two liver metastases were seen and left in place for later consideration. How should the residual tumour status be recorded?`,
      options: [
        `R0, because the specimen margins are microscopically clear`,
        `R1, because microscopic disease probably remains in the liver`,
        `R2, because macroscopic tumour remains in the patient`,
        `RX, because the liver lesions have not been biopsied`,
        `R0 with the suffix (m) to indicate multiple sites`
      ],
      correctAnswer: 2,
      explanation: `The R classification describes residual tumour in the whole patient, not only the specimen margins. Known, unresected macroscopic metastases make the resection R2 even though the rectal specimen margins are clear. R0 would apply only if no tumour remained anywhere. R1 indicates microscopic residual tumour, usually at a margin. RX applies when residual tumour cannot be assessed, which is not the case when the metastases were seen. The (m) suffix denotes multiple primary tumours at one site and is part of the T classification, not the R classification.`
    },
    {
      id: 'q6',
      question: `A 60-year-old man has a pigmented lesion on the sole of his foot excised. The pathology shows a melanoma with a Breslow thickness of 2.6 mm and ulceration. What is the T category in the AJCC eighth edition?`,
      options: [
        `T3b`,
        `T2b`,
        `T3a`,
        `T4b`,
        `T2a`
      ],
      correctAnswer: 0,
      explanation: `In the AJCC eighth edition, T3 melanomas are more than 2.0 mm and up to 4.0 mm thick, and the suffix b indicates ulceration, so a 2.6 mm ulcerated melanoma is T3b. T2 covers more than 1.0 mm to 2.0 mm, so T2a and T2b are wrong. T3a would be correct only without ulceration. T4 requires thickness greater than 4.0 mm. Acral lentiginous melanoma on the sole is the commonest subtype in black Africans, and lesions are often thick and ulcerated at presentation, which affects prognosis and the indication for sentinel node biopsy.`
    },
    {
      id: 'q7',
      question: `A 50-year-old woman presents with a 6 cm breast mass, an ulcer in the overlying skin and mobile ipsilateral axillary nodes. There is no clinical or radiological evidence of distant metastasis. What is the clinical T category?`,
      options: [
        `T3, because the tumour is larger than 50 mm`,
        `T4d, because the skin is involved`,
        `T4b, because there is skin ulceration`,
        `T4a, because the tumour is large and ulcerated`,
        `T2, because the size category is overridden by nodal status`
      ],
      correctAnswer: 2,
      explanation: `Skin ulceration, satellite skin nodules or peau d'orange (without the criteria for inflammatory cancer) define T4b regardless of tumour size. T3 would apply to a tumour larger than 50 mm without skin or chest wall involvement. T4d is reserved for inflammatory carcinoma, a clinical diagnosis of rapidly developing diffuse erythema and oedema of at least a third of the breast. T4a requires extension to the chest wall. Nodal status does not alter the T category; T and N are assessed independently and combined only in stage grouping.`
    },
    {
      id: 'q8',
      question: `A 64-year-old man had a right hemicolectomy for colon cancer 18 months ago. His CEA was raised before surgery and normalised afterwards. On follow-up it has risen steadily over three readings. He is a non-smoker and is asymptomatic. What is the most appropriate next step?`,
      options: [
        `Repeat CEA in six months, because isolated rises are usually due to benign causes`,
        `Start empirical palliative chemotherapy, because the rise confirms metastatic disease`,
        `Measure CA-125 and AFP to confirm the source of the rise`,
        `Reassure him, because CEA is not useful in colorectal cancer follow-up`,
        `Arrange CT of the chest, abdomen and pelvis to look for recurrence`
      ],
      correctAnswer: 4,
      explanation: `CEA is valuable for monitoring colorectal cancer when it was raised before treatment and fell after resection. A sustained rise is a signal of possible recurrence and should prompt imaging, because isolated liver or lung metastases may still be resectable for cure. Waiting six months loses that opportunity. Empirical chemotherapy without imaging or histological confirmation is inappropriate. CA-125 and AFP are not relevant markers here. Reassurance is wrong, since the steady rise in a non-smoker with a prior raised marker is significant. The trend, not a single value, is what matters.`
    },
    {
      id: 'q9',
      question: `A screening programme for a cancer is introduced. Five-year survival of screen-detected cases is much longer than that of symptomatic cases, but deaths from the cancer in the population are unchanged. Which explanation best accounts for this?`,
      options: [
        `Stage migration caused by better staging imaging`,
        `Lead-time bias, because diagnosis is made earlier without delaying death`,
        `Selection bias, because sicker patients were excluded from screening`,
        `Improved effectiveness of treatment for early disease`,
        `Reduced overdiagnosis compared with symptomatic detection`
      ],
      correctAnswer: 1,
      explanation: `Lead-time bias occurs when earlier diagnosis starts the survival clock sooner without postponing death, so survival appears longer while mortality is unchanged. Stage migration relates to better staging tests shifting patients between stages, not to screening versus symptoms. Selection bias may contribute but does not explain an unchanged population mortality as directly. Genuinely more effective treatment would reduce deaths, which has not happened. Screening tends to increase, not reduce, overdiagnosis. The proper test of screening is a fall in disease-specific mortality in randomised trials.`
    },
    {
      id: 'q10',
      question: `A 40-year-old woman with locally advanced breast cancer receives neoadjuvant chemotherapy followed by mastectomy and axillary clearance. The specimen shows a 15 mm residual tumour and two involved axillary nodes. How should the stage be recorded?`,
      options: [
        `The clinical stage should be amended to reflect the new findings`,
        `pT1c pN1, replacing the earlier clinical stage`,
        `rpT1c rpN1, because the tumour has responded to treatment`,
        `ypT1c ypN1, with the original clinical stage retained in the record`,
        `cT1c cN1, because the clinical examination now shows a smaller tumour`
      ],
      correctAnswer: 3,
      explanation: `After neoadjuvant therapy the pathological classification carries the prefix y, so this is ypT1c ypN1, and the pre-treatment clinical stage is kept unchanged alongside it. The clinical stage is never amended after treatment. Using pT and pN without y implies no prior systemic treatment and misrepresents the response. The prefix r denotes recurrent tumour after a disease-free interval, not response. Re-assigning a clinical stage after chemotherapy would destroy the baseline needed for prognosis and comparison of results.`
    },
    {
      id: 'q11',
      question: `A 55-year-old man with melanoma of the forearm has a staging CT showing enlarged contralateral axillary nodes, confirmed on biopsy as metastatic melanoma. The ipsilateral axilla is clinically and radiologically normal. How should the contralateral nodes be classified?`,
      options: [
        `N1, because a single nodal basin is involved`,
        `N3, because the nodes are matted and distant from the primary`,
        `M1, because they are non-regional lymph nodes`,
        `N2, as in-transit metastases`,
        `NX, because the ipsilateral nodes have not been sampled`
      ],
      correctAnswer: 2,
      explanation: `Metastasis to lymph nodes outside the regional drainage basin is classified as distant metastasis. For a forearm melanoma the regional basin is the ipsilateral axilla (and epitrochlear nodes), so contralateral axillary nodes are M1 (M1a, with skin and soft tissue sites). Calling them N1, N2 or N3 understages the patient. In-transit metastases are cutaneous or subcutaneous deposits between the primary and the regional nodes, not nodal disease. NX applies only when regional nodes cannot be assessed, which is not the case here.`
    },
    {
      id: 'q12',
      question: `A 47-year-old woman with known metastatic breast cancer presents with thirst, constipation and confusion. Corrected calcium is 3.6 mmol/L and PTH is suppressed. She is clinically dehydrated. What is the most appropriate initial management?`,
      options: [
        `Intravenous 0.9% sodium chloride rehydration, followed by an intravenous bisphosphonate such as zoledronic acid`,
        `Intravenous furosemide alone to promote calciuresis`,
        `Oral fluids and repeat calcium in 48 hours`,
        `Urgent parathyroidectomy for a presumed parathyroid adenoma`,
        `High-dose oral calcium-free diet and vitamin D supplementation`
      ],
      correctAnswer: 0,
      explanation: `Severe symptomatic hypercalcaemia of malignancy needs intravenous saline rehydration first, followed by an intravenous bisphosphonate, for example zoledronic acid 4 mg infused over at least 15 minutes with adjustment for renal function. Furosemide alone in a dehydrated patient worsens volume depletion and is no longer a first-line measure. Oral fluids are inadequate for a confused patient with calcium of 3.6 mmol/L. A suppressed PTH excludes primary hyperparathyroidism, so parathyroidectomy is wrong. Vitamin D raises calcium further and must be stopped.`
    },
    {
      id: 'q13',
      question: `A 25-year-old man presents with a testicular mass. Before orchidectomy, serum AFP is markedly raised and beta-hCG is mildly raised. Which statement best describes the use of these markers?`,
      options: [
        `They confirm a pure seminoma and make biopsy unnecessary`,
        `They are only useful for population screening of young men`,
        `They should be measured only after orchidectomy to avoid false positives`,
        `A raised AFP excludes a germ cell tumour and suggests hepatocellular carcinoma`,
        `They contribute to the serum (S) category of the stage and are used to monitor response and recurrence`
      ],
      correctAnswer: 4,
      explanation: `Germ cell tumours are unusual in that serum markers (AFP, beta-hCG and LDH) form part of the TNM stage as the S category, and their decline after orchidectomy and chemotherapy is used to monitor response and detect relapse. A raised AFP indicates non-seminomatous elements such as yolk sac tumour, so a pure seminoma is unlikely. Markers are not used for population screening. They must be measured before orchidectomy to establish a baseline. AFP rises in both hepatocellular carcinoma and germ cell tumours, so it does not exclude a testicular primary.`
    },
    {
      id: 'q14',
      question: `A 33-year-old woman presents at 20 weeks of gestation with a 3 cm hard breast lump and a palpable axillary node. What is the most appropriate approach to diagnosis and staging?`,
      options: [
        `Defer all investigation until after delivery to protect the fetus`,
        `Perform CT of chest, abdomen and pelvis and a bone scan without delay`,
        `Recommend termination of pregnancy before any diagnostic test`,
        `Ultrasound and core biopsy under local anaesthesia, with staging by chest radiograph with shielding and liver ultrasound`,
        `Excisional biopsy under general anaesthesia as the only acceptable diagnostic method`
      ],
      correctAnswer: 3,
      explanation: `Breast cancer in pregnancy should be diagnosed without delay. Ultrasound and core biopsy under local anaesthesia are safe and provide histology and receptor status, and staging favours tests without significant fetal radiation, such as shielded chest radiography and liver ultrasound, with MRI without gadolinium if needed. Deferring diagnosis worsens prognosis. Routine CT and bone scanning add avoidable fetal exposure unless essential. Termination does not generally improve the prognosis and is not required for diagnosis. Excisional biopsy under general anaesthesia is unnecessary when core biopsy is available.`
    },
    {
      id: 'q15',
      question: `A 68-year-old woman with lung cancer has new thoracic back pain for two weeks that is worse lying flat. Neurological examination of the legs is normal and she is walking. What is the most appropriate immediate action?`,
      options: [
        `Prescribe analgesia and review if leg weakness develops`,
        `Arrange urgent whole-spine MRI and start corticosteroids if compression is confirmed or strongly suspected`,
        `Request plain thoracic spine radiographs and refer to physiotherapy if normal`,
        `Arrange a bone scan in the next routine slot`,
        `Refer for palliative care only, because spinal metastasis is incurable`
      ],
      correctAnswer: 1,
      explanation: `Back pain in a patient with cancer, particularly thoracic pain worse lying flat, may be early metastatic spinal cord compression. Urgent whole-spine MRI and prompt corticosteroids, followed by radiotherapy or surgery, give the best chance of preserving mobility, because neurological status at treatment predicts outcome. Waiting for weakness loses that chance. Plain radiographs miss many metastases and soft tissue compression. A routine bone scan does not show cord compression and delays care. Palliative care is valuable, but preserving the ability to walk greatly improves quality of life.`
    },
    {
      id: 'q16',
      question: `A study reports that after a hospital acquired PET-CT, the survival of both stage III and stage IV patients with a cancer improved, although overall survival of all patients combined did not change. Which phenomenon best explains this?`,
      options: [
        `Lead-time bias from earlier symptomatic presentation`,
        `Length-time bias from detection of slow-growing tumours`,
        `Overdiagnosis of indolent tumours that would never progress`,
        `Improved surgical technique introduced at the same time`,
        `Stage migration, also called the Will Rogers phenomenon`
      ],
      correctAnswer: 4,
      explanation: `More sensitive staging moves patients with small metastases from stage III to stage IV. They do worse than the remaining stage III patients but better than typical stage IV patients, so survival in both stages improves while overall survival is unchanged. This is stage migration, the Will Rogers phenomenon. Lead-time bias concerns earlier diagnosis, not reclassification. Length-time bias and overdiagnosis relate to screening of asymptomatic people. Better surgery would be expected to improve overall survival, which did not change, so it does not explain the observation.`
    },
    {
      id: 'q17',
      question: `A tumour reaches a diameter of 1 cm and is first palpated. Assuming constant doubling, approximately how many further doublings would bring it to a mass of about 1 kg, and what is the main clinical implication?`,
      options: [
        `About ten; most of the tumour's growth history has already passed before it becomes detectable`,
        `About thirty; most of the tumour's growth lies ahead of the clinical diagnosis`,
        `About three; the tumour will become lethal within weeks of diagnosis`,
        `About ten; micrometastases cannot yet be present at this size`,
        `About fifty; screening is unlikely to detect tumours before they metastasise`
      ],
      correctAnswer: 0,
      explanation: `About 30 doublings produce a 1 cm tumour of roughly 10^9 cells, and only about ten more produce roughly 10^12 cells, or about 1 kg. Most of the tumour's doubling history therefore precedes clinical detection, and micrometastases may already be present, which is the rationale for adjuvant systemic therapy. Thirty further doublings would greatly overshoot. Three doublings would produce only about eight times the volume. Saying micrometastases cannot be present contradicts the biology. Fifty doublings is far beyond a lethal tumour burden.`
    },
    {
      id: 'q18',
      question: `A 30-year-old man from northern Nigeria with haematuria is found to have a bladder tumour. Biopsy shows squamous cell carcinoma, and there is a long history of urinary symptoms since childhood. Which aetiological factor is most likely?`,
      options: [
        `Aflatoxin exposure from stored groundnuts`,
        `Human herpesvirus 8 infection`,
        `Chronic Schistosoma haematobium infection`,
        `Hepatitis B virus infection`,
        `Helicobacter pylori infection`
      ],
      correctAnswer: 2,
      explanation: `Chronic urinary schistosomiasis due to Schistosoma haematobium causes long-standing inflammation of the bladder and is associated with squamous cell carcinoma rather than urothelial carcinoma, often at a younger age in endemic areas. Aflatoxin and hepatitis B are associated with hepatocellular carcinoma. Human herpesvirus 8 causes Kaposi sarcoma. Helicobacter pylori is linked to gastric adenocarcinoma and MALT lymphoma. The case illustrates infection and inflammation-driven carcinogenesis, a pattern especially relevant in West Africa.`
    },
    {
      id: 'q19',
      question: `A 58-year-old man with a large soft tissue sarcoma has ECOG performance status 3, confined to bed or chair for more than half the day, because of weight loss and general debility from the tumour. Which statement about his performance status is most accurate?`,
      options: [
        `Performance status has no bearing on treatment choice once the stage is known`,
        `An ECOG score of 3 means he is fully active without restriction`,
        `Performance status is relevant only to chemotherapy and not to surgery`,
        `It is a strong predictor of tolerance of treatment and survival and must be weighed with stage when planning treatment`,
        `It should be recorded only after treatment has been completed`
      ],
      correctAnswer: 3,
      explanation: `Performance status is one of the strongest predictors of how well a patient will tolerate surgery, chemotherapy or radiotherapy, and of survival, so it must be recorded before treatment and weighed with stage. Ignoring it leads to treatment that frail patients cannot tolerate. ECOG 3 indicates limited self-care with more than half of waking hours in bed or chair; ECOG 0 is fully active. It is relevant to surgical fitness as well as systemic therapy. Recording it only after treatment defeats its purpose in planning.`
    },
    {
      id: 'q20',
      question: `A 46-year-old woman has a breast cancer that shows a strongly positive result for HER2 overexpression on immunohistochemistry, confirmed as gene amplification by in situ hybridisation. Which mechanism and clinical implication fit best?`,
      options: [
        `Loss of a tumour suppressor gene; she should be offered prophylactic oophorectomy`,
        `Oncogene amplification; she is a candidate for HER2-targeted therapy such as trastuzumab`,
        `Chromosomal translocation; she should receive a tyrosine kinase inhibitor such as imatinib`,
        `Germline mismatch repair defect; her relatives need colonoscopic screening`,
        `Point mutation of RAS; anti-HER2 therapy will be ineffective`
      ],
      correctAnswer: 1,
      explanation: `HER2 (ERBB2) is a proto-oncogene encoding a growth factor receptor, and amplification is its typical mode of activation in breast cancer. Amplified tumours are candidates for HER2-targeted therapy such as trastuzumab, and HER2 status forms part of the AJCC prognostic stage. Loss of a tumour suppressor describes BRCA or TP53, not HER2, and translocation with imatinib therapy describes BCR–ABL in chronic myeloid leukaemia or KIT in GIST. Mismatch repair defects cause Lynch syndrome. RAS mutation is not the mechanism shown by HER2 testing.`
    },
    {
      id: 'q21',
      question: `During a wide local excision of a cutaneous squamous cell carcinoma from the cheek, the defect is large and the surgeon plans a rotation flap. The margins are not clearly visible and frozen section is unavailable. What is the most appropriate course?`,
      options: [
        `Dress the wound or apply a temporary cover and delay flap reconstruction until margins are confirmed clear on paraffin sections`,
        `Proceed with the flap immediately, since any residual tumour can be treated with radiotherapy later`,
        `Close the defect directly under tension to avoid moving tissue`,
        `Proceed with the flap and ask the pathologist not to report margins to save time`,
        `Excise a further 1 cm all round and reconstruct, without sending the original specimen`
      ],
      correctAnswer: 0,
      explanation: `When margin clearance is uncertain, delaying complex reconstruction until paraffin sections confirm clearance avoids burying residual tumour under a flap, where recurrence is harder to detect and re-excision is more destructive. This staged approach is sometimes called "slow Mohs". Proceeding immediately and relying on radiotherapy accepts an avoidable R1 resection. Tight direct closure risks wound breakdown and distortion. Margins must always be reported. Discarding the original specimen loses the diagnosis, stage and margin information entirely.`
    },
    {
      id: 'q22',
      question: `A 35-year-old man has a 4 cm undifferentiated malignant tumour in a cervical lymph node. Immunohistochemistry is negative for cytokeratin and CD45, and strongly positive for S100, SOX10 and HMB-45. Which is the most likely diagnosis?`,
      options: [
        `Metastatic squamous cell carcinoma`,
        `Diffuse large B-cell lymphoma`,
        `Rhabdomyosarcoma`,
        `Metastatic papillary thyroid carcinoma`,
        `Metastatic melanoma`
      ],
      correctAnswer: 4,
      explanation: `S100, SOX10 and HMB-45 positivity with negative cytokeratin and CD45 indicates melanoma. A careful search for a primary should include the skin, scalp, mucosal surfaces and, in Africans, the soles and nail beds; some cases have no identifiable primary. Squamous cell carcinoma and papillary thyroid carcinoma are cytokeratin-positive epithelial tumours, and thyroid tumours also express TTF-1 and thyroglobulin. Lymphoma expresses CD45 (leucocyte common antigen). Rhabdomyosarcoma expresses desmin, myogenin and MyoD1, not HMB-45.`
    },
    {
      id: 'q23',
      question: `A 44-year-old woman with a dark, ulcerated nodule on the sole of her foot is referred. The referring clinician plans a shave biopsy of the raised part of the nodule. What is the strongest objection to this plan?`,
      options: [
        `Shave biopsy causes more scarring than any other technique`,
        `Shave biopsy always spreads melanoma to the regional lymph nodes`,
        `Shave biopsy may transect the base of the lesion and prevent accurate measurement of Breslow thickness`,
        `Shave biopsy cannot be performed under local anaesthesia on the sole`,
        `Shave biopsy produces a specimen that cannot be stained for melanocytic markers`
      ],
      correctAnswer: 2,
      explanation: `For a suspected melanoma, Breslow thickness determines the T category, the wide excision margin and the indication for sentinel node biopsy. A shave biopsy may transect the deep part of the tumour, making the thickness unmeasurable and the stage uncertain. Excisional biopsy with a narrow margin, or a full-thickness incisional or punch biopsy for very large lesions, is preferred. Scarring is not the main concern. Biopsy does not reliably spread melanoma to nodes. Local anaesthesia is feasible on the sole, and shave specimens can still be stained.`
    },
    {
      id: 'q24',
      question: `A 39-year-old man has had a lateral thigh "lipoma" shelled out at another hospital. Histology shows a high-grade sarcoma with tumour at all margins. Postoperative imaging shows no residual mass and no lung metastases. What is the most appropriate next step?`,
      options: [
        `Observation with clinical review every six months, since no residual mass is visible`,
        `Referral to a sarcoma multidisciplinary team for re-excision of the tumour bed and scar with wide margins, usually with radiotherapy`,
        `Immediate above-knee amputation, because positive margins mean the limb cannot be saved`,
        `Systemic chemotherapy alone, avoiding further surgery`,
        `Radiotherapy alone to the scar, without any further surgery`
      ],
      correctAnswer: 1,
      explanation: `An unplanned excision of a sarcoma with positive margins leaves microscopic tumour throughout the contaminated field. The standard approach is referral to a sarcoma MDT for wide re-excision of the tumour bed, scar and any drain sites, usually combined with radiotherapy, which reduces local recurrence and still allows limb preservation in most cases. Observation accepts a high risk of recurrence. Amputation is rarely required at this stage. Chemotherapy alone does not control local disease. Radiotherapy alone, without re-excision, is less effective for gross contamination.`
    },
    {
      id: 'q25',
      question: `A 7-year-old boy with a large abdominal Burkitt lymphoma begins chemotherapy. Within 48 hours he becomes oliguric, with potassium 6.8 mmol/L, raised phosphate, low calcium and raised uric acid. What is the most likely diagnosis?`,
      options: [
        `Hypercalcaemia of malignancy`,
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Ectopic ACTH secretion with hypokalaemic alkalosis`,
        `Tumour lysis syndrome`,
        `Septic shock from bowel perforation`
      ],
      correctAnswer: 3,
      explanation: `Rapid destruction of a bulky, highly chemosensitive tumour releases potassium, phosphate and nucleic acids, causing hyperkalaemia, hyperphosphataemia, secondary hypocalcaemia, hyperuricaemia and acute kidney injury: tumour lysis syndrome. Burkitt lymphoma is the classic setting, so prevention with vigorous hydration and allopurinol or rasburicase is essential. Hypercalcaemia does not fit the low calcium. SIADH causes hyponatraemia without these changes. Ectopic ACTH produces hypokalaemia, not hyperkalaemia. Perforation can occur in bowel lymphoma, but the electrolyte pattern points to lysis.`
    }
  ]
};

export default article;
