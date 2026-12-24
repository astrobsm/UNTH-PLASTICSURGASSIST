import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Molecular Dimensions of Surgery: Genes, Signalling and Targeted Therapy`,

  overview: `For most of its history surgery was an anatomical discipline. The surgeon asked where the disease was, how far it had spread and whether it could be removed. That question has not gone away, but it is no longer sufficient. Two patients with a 5 cm adenocarcinoma of the sigmoid colon and three involved lymph nodes now receive different treatment depending on whether the tumour is mismatch-repair deficient, whether it carries a RAS or BRAF mutation, and whether the patient was born with a germline variant that puts the rest of the colon, the endometrium and the patient's relatives at risk. A gastric stromal tumour that would once have been resected and then left to recur is now classified by its KIT or PDGFRA mutation, treated before or after surgery with an oral kinase inhibitor, and followed with a precision that was unimaginable at the turn of the century. A child in a family with medullary thyroid cancer has the thyroid removed before the cancer develops, on the strength of a blood test for a RET mutation.

The molecular dimension of surgery therefore has four practical faces. First, it explains disease: why cancers arise, why wounds heal or fail to heal, why the injured patient becomes inflamed and immunosuppressed at the same time. Second, it diagnoses and classifies disease: immunohistochemistry, in situ hybridisation, polymerase chain reaction and sequencing now sit alongside the microscope. Third, it predicts the behaviour of disease and its response to treatment, through biomarkers that decide who gets which drug. Fourth, it changes the timing, extent and risk of operations: prophylactic surgery in mutation carriers, downstaging by targeted drugs, and perioperative hazards from agents that impair angiogenesis, wound healing, platelet function or adrenal function.

This lecture is written for the Surgery 2 student, the house officer and the junior resident preparing for the membership examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It starts with the molecular building blocks (DNA, genes, mutations, the cell cycle, signalling and cell death), moves to the molecular basis of cancer and the hereditary cancer syndromes that come to surgeons, and then explains the laboratory techniques and how the surgeon's handling of tissue determines whether those tests work. It then covers the molecular pathology of the common surgical cancers, targeted therapy and immunotherapy, and the perioperative implications of these drugs. Because molecular surgery is not only oncology, it also covers the molecular biology of injury, inflammation and wound healing, pharmacogenomic and inherited conditions that matter in theatre, and molecular diagnosis of surgical infection. It closes with special groups, ethics and practice in Nigeria, where the tests are often unavailable, expensive or delayed, and where good clinical judgement must fill the gap. Hereditary breast cancer and BRCA genes are covered in a separate library article and are touched on here only briefly.`,

  learningObjectives: [
    `Describe the structure of DNA, the flow of genetic information and the main classes of mutation, and relate each to a surgical disease.`,
    `Explain the cell cycle, the major growth-factor signalling pathways (RAS–RAF–MEK–ERK and PI3K–AKT–mTOR) and apoptosis, and how their disruption produces cancer.`,
    `Distinguish oncogenes from tumour suppressor genes, apply the two-hit hypothesis and describe the chromosomal instability and microsatellite instability pathways of colorectal cancer.`,
    `Recognise the hereditary cancer syndromes seen in surgical practice (FAP, Lynch syndrome, MEN 1 and 2, hereditary diffuse gastric cancer, Li–Fraumeni) and state the role and timing of prophylactic surgery.`,
    `Choose an appropriate molecular test (immunohistochemistry, ISH, PCR, next-generation sequencing, ctDNA), interpret predictive and prognostic biomarkers, and handle surgical specimens so that the tests remain valid.`,
    `Outline the molecular classification and targeted treatment of colorectal, breast, gastric, thyroid, stromal, melanocytic and lung tumours.`,
    `Plan the perioperative management of patients receiving anti-angiogenic agents, kinase inhibitors, monoclonal antibodies and immune checkpoint inhibitors.`,
    `Explain the molecular events of the surgical stress response, ischaemia–reperfusion injury and wound healing, including keloid formation.`,
    `Identify pharmacogenomic and inherited conditions that alter anaesthesia and surgical drug therapy, including malignant hyperthermia, butyrylcholinesterase deficiency, G6PD deficiency, DPYD deficiency and CYP2D6 variation.`,
    `Adapt molecular principles to practice in resource-limited settings, and recognise the ethical issues of genetic testing.`,
  ],

  sections: [
    {
      title: `Why Molecular Biology Matters to the Surgeon`,
      content: `Molecular surgery is not a separate specialty. It is the application of molecular biology, genetics and molecular pathology to the decisions every surgeon makes: whom to operate on, when, how extensively, and with what added treatment. The phrase covers diagnosis (a mutation that defines a tumour), prognosis (a molecular profile that predicts recurrence), prediction (a marker that predicts response to a drug), prevention (prophylactic surgery in carriers), and the biology of surgical stress, sepsis and repair.

Three historical landmarks frame the subject. The structure of DNA was described by Watson and Crick in 1953, and in 1971 Knudson, studying retinoblastoma, proposed that some cancers need two "hits" to a gene, one of which can be inherited. Later, in 1990, Fearon and Vogelstein described colorectal cancer as a stepwise accumulation of mutations that tracks the adenoma–carcinoma sequence every surgeon already knew from the pathology of polyps. The completion of the Human Genome Project in 2003, and the fall in the cost of sequencing since, turned these ideas into routine tests. Imatinib, licensed in 2001 for chronic myeloid leukaemia and soon after for gastrointestinal stromal tumour, showed that a drug designed against a specific mutant protein could transform a surgical disease.`,
      subsections: [
        {
          title: `Where the surgeon meets molecular medicine`,
          content: `- **The clinic:** recognising a hereditary pattern (young age, multiple primaries, a strong family history) and referring or testing appropriately.
- **The operating theatre:** taking adequate, well-preserved tissue, labelling and fixing it promptly, and deciding the extent of resection in a mutation carrier.
- **The multidisciplinary meeting:** interpreting HER2, hormone receptor, RAS, BRAF, mismatch repair and KIT results with the oncologist and pathologist.
- **The ward:** recognising complications of targeted drugs and immunotherapy, such as bowel perforation on bevacizumab or adrenal crisis on a checkpoint inhibitor.
- **The family:** explaining what a germline result means for children and siblings, many of whom can be protected by surveillance or surgery.
- **Outside oncology:** understanding the cytokine storm of major trauma, the failure of wound healing in diabetes, keloid biology in African skin and the genetics of malignant hyperthermia.`,
        },
        {
          title: `Key definitions`,
          content: `| Term | Meaning |
|---|---|
| Gene | A segment of DNA that encodes a functional product, usually a protein |
| Genome | The whole DNA content of a cell; about 3 billion base pairs in humans |
| Germline variant | Present in the egg or sperm, therefore in every cell, and heritable |
| Somatic variant | Acquired in one cell lineage after conception; present only in the tumour |
| Oncogene | A gene whose activation (gain of function) drives cell growth |
| Tumour suppressor gene | A gene whose loss of function permits uncontrolled growth |
| Biomarker | A measurable characteristic that indicates a biological state or response |
| Targeted therapy | A drug acting on a specific molecule that drives the disease |
| Penetrance | The proportion of carriers of a variant who develop the disease |
| Synthetic lethality | Loss of either of two genes is tolerated but loss of both kills the cell |`,
        },
      ],
    },
    {
      title: `The Molecular Building Blocks: DNA, Genes and Mutation`,
      content: `DNA is a double helix of two antiparallel strands, each a chain of nucleotides (a deoxyribose sugar, a phosphate and one of four bases: adenine, thymine, guanine and cytosine). Adenine pairs with thymine and guanine with cytosine, so each strand is a template for the other. This complementary pairing is the basis of DNA replication, of the polymerase chain reaction and of every hybridisation test used in the laboratory.

The central dogma describes the flow of information: DNA is transcribed into messenger RNA in the nucleus, the RNA is spliced to remove introns and keep exons, and the mature RNA is translated on ribosomes into protein, three bases (one codon) per amino acid. Only about 1–2% of the genome codes for protein; much of the rest regulates when and where genes are expressed. Gene expression is controlled by promoters, enhancers, transcription factors, chromatin structure and small regulatory RNAs.`,
      subsections: [
        {
          title: `Classes of mutation with surgical examples`,
          content: `| Mutation type | Mechanism | Surgical example |
|---|---|---|
| Point (missense) | One base change alters one amino acid | KRAS codon 12 in colorectal and pancreatic cancer; HbS in sickle cell disease |
| Nonsense | Base change creates a premature stop codon | Many truncating APC variants in familial adenomatous polyposis |
| Frameshift | Insertion or deletion shifts the reading frame | Truncating variants in mismatch repair genes |
| Amplification | Many extra copies of a gene | HER2 (ERBB2) in breast and gastric cancer; MYCN in neuroblastoma |
| Translocation | Exchange between chromosomes creates a fusion gene or misplaced gene | BCR–ABL in CML; MYC to immunoglobulin locus in Burkitt lymphoma; RET/PTC in papillary thyroid cancer |
| Deletion | Loss of part of a chromosome | Loss of 18q and 17p in colorectal cancer |
| Epigenetic silencing | Promoter methylation switches a gene off without changing its sequence | MLH1 hypermethylation in sporadic right-sided colon cancer |`,
        },
        {
          title: `Germline versus somatic changes`,
          content: `A germline variant is present in every nucleated cell, can be detected in blood or saliva, and has implications for relatives. A somatic variant is found only in the tumour, needs tumour tissue (or circulating tumour DNA), and has no implications for the family. The distinction matters because a tumour test can reveal a germline condition: a colorectal cancer that has lost MSH2 protein on immunohistochemistry may be the first clue to Lynch syndrome, and a tumour sequencing panel may pick up a variant that then needs confirmation in blood. Patients must be told before tumour testing that this can happen.

Germline variants are reported on a five-tier scale: pathogenic, likely pathogenic, variant of uncertain significance (VUS), likely benign and benign. A VUS should not be used to make surgical decisions such as prophylactic surgery; decisions rest on the family history until the variant is reclassified.`,
        },
        {
          title: `Patterns of inheritance`,
          content: `- **Autosomal dominant:** one faulty copy causes high risk; each child of a carrier has a 50% chance of inheriting it. Most hereditary cancer syndromes (FAP, Lynch syndrome, MEN 1 and 2, Li–Fraumeni, hereditary diffuse gastric cancer) behave this way, even though at the level of the cell the tumour suppressors among them need a second hit.
- **Autosomal recessive:** both copies must be faulty; parents are usually unaffected carriers. Examples are MUTYH-associated polyposis, sickle cell disease and butyrylcholinesterase deficiency.
- **X-linked:** G6PD deficiency is X-linked, so hemizygous males are fully affected and heterozygous females have variable activity.
- **Variable penetrance and expressivity:** not every carrier develops disease and those who do may be affected differently, which is why a negative family history never excludes a hereditary syndrome.`,
        },
      ],
    },
    {
      title: `Cell Cycle, Signalling and Cell Death`,
      content: `Normal tissue maintains its size by balancing cell division against cell death. Both processes are controlled by signals from outside the cell (growth factors, contact with neighbours and matrix) that are relayed through receptors and intracellular pathways to the nucleus. Cancer is fundamentally a failure of this control, and almost every targeted drug acts somewhere in these pathways, so a surgeon who understands them can predict what a drug does and what its side effects will be.`,
      subsections: [
        {
          title: `The cell cycle and its checkpoints`,
          content: `The cycle has four phases: G1 (growth and preparation), S (DNA synthesis), G2 (preparation for division) and M (mitosis). Quiescent cells sit in G0, and progress is driven by cyclins and their cyclin-dependent kinases (CDKs).

1. At the G1/S checkpoint, cyclin D–CDK4/6 phosphorylates the retinoblastoma protein (RB). Phosphorylated RB releases the transcription factor E2F, which switches on the genes for DNA synthesis. RB is therefore the brake, and its loss lets the cell enter S phase freely.
2. p53, the "guardian of the genome", senses DNA damage and halts the cycle (through p21, a CDK inhibitor) to allow repair, or triggers apoptosis if the damage is beyond repair.
3. At the G2/M checkpoint the cell checks that replication is complete and accurate before dividing.
4. The spindle checkpoint in mitosis ensures that chromosomes are correctly attached before they separate.

CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) used in hormone receptor positive breast cancer act at the first of these steps. Human papillomavirus causes cervical and anal cancer partly because its E6 protein degrades p53 and its E7 protein inactivates RB.`,
        },
        {
          title: `Receptor tyrosine kinases and their pathways`,
          content: `Receptor tyrosine kinases (RTKs) span the cell membrane. When a growth factor binds, two receptors pair (dimerise), their intracellular kinase domains phosphorylate each other, and docking proteins pass the signal on. Important RTKs in surgical oncology are EGFR, HER2, VEGF receptors, PDGF receptors, KIT, RET, ALK and MET.

| Pathway | Main steps | Effect | Drugs acting on it |
|---|---|---|---|
| RAS–RAF–MEK–ERK (MAPK) | RTK, RAS, RAF (BRAF), MEK, ERK, nucleus | Proliferation | Anti-EGFR antibodies upstream; BRAF inhibitors (vemurafenib, dabrafenib, encorafenib); MEK inhibitors (trametinib); KRAS G12C inhibitors (sotorasib) |
| PI3K–AKT–mTOR | RTK, PI3K, AKT, mTOR; PTEN opposes it | Survival, growth, metabolism | mTOR inhibitors (everolimus, sirolimus); PI3K inhibitors (alpelisib) |
| JAK–STAT | Cytokine receptor, JAK, STAT, nucleus | Inflammation and haematopoiesis | JAK inhibitors (ruxolitinib, tofacitinib) |
| Wnt–beta-catenin | APC destroys beta-catenin in the resting cell | Stem cell renewal in the colonic crypt | None in routine surgical use |
| VEGF angiogenesis | VEGF binds VEGFR on endothelium | New vessel formation | Bevacizumab, ramucirumab, many TKIs |

RAS is a molecular switch: active when bound to GTP and inactive when bound to GDP. Activating mutations lock it in the "on" position, so signalling continues even if the receptor above it is blocked. This is why a RAS-mutant colorectal cancer does not respond to anti-EGFR antibodies.`,
        },
        {
          title: `Apoptosis, necrosis and other forms of death`,
          content: `Apoptosis is programmed, energy-dependent cell death without inflammation. The intrinsic (mitochondrial) pathway is controlled by the BCL-2 family: pro-survival members (BCL-2, BCL-XL) oppose pro-death members (BAX, BAK). Cell stress releases cytochrome c from mitochondria, which activates caspase 9 and then the executioner caspases (3 and 7), while the extrinsic pathway begins at death receptors (Fas, TNF receptor) and activates caspase 8 first. Cancers evade apoptosis by losing p53, overexpressing BCL-2 (as in follicular lymphoma, through the t(14;18) translocation) or other routes.

Necrosis, by contrast, is uncontrolled death with membrane rupture and release of cell contents (damage-associated molecular patterns) that provoke inflammation, as in ischaemic bowel, crush injury and burns. Necroptosis and pyroptosis are regulated forms of inflammatory death that help explain the systemic inflammation after major tissue injury. Understanding the difference explains why a dead limb or gangrenous bowel makes a patient systemically ill and why prompt debridement or resection is part of resuscitation.`,
        },
      ],
    },
    {
      title: `The Molecular Basis of Cancer`,
      content: `Cancer is a genetic disease of somatic cells, in which a clone accumulates changes that free it from the controls on growth, death, position and lifespan that govern normal tissue. Hanahan and Weinberg summarised these acquired capabilities as the hallmarks of cancer: sustaining proliferative signalling, evading growth suppressors, resisting cell death, enabling replicative immortality, inducing angiogenesis, and activating invasion and metastasis. Their 2011 update added reprogramming of energy metabolism and evading immune destruction, with genome instability and tumour-promoting inflammation as enabling characteristics. Hanahan's 2022 revision proposed further emerging hallmarks and enabling characteristics: unlocking phenotypic plasticity, non-mutational epigenetic reprogramming, polymorphic microbiomes and senescent cells. Many hallmarks now have a matching drug class, which is why this framework is useful at the bedside.`,
      subsections: [
        {
          title: `Hallmarks and their therapeutic targets`,
          content: `| Hallmark | Typical molecular change | Therapeutic example |
|---|---|---|
| Sustained proliferative signalling | HER2 amplification, EGFR or KIT mutation, RAS or BRAF mutation | Trastuzumab, imatinib, BRAF and MEK inhibitors |
| Evading growth suppressors | Loss of RB or p53 | CDK4/6 inhibitors (indirectly) |
| Resisting cell death | BCL-2 overexpression | Venetoclax |
| Replicative immortality | Telomerase reactivation (TERT promoter mutation) | No routine drug; TERT mutation is prognostic in thyroid cancer |
| Inducing angiogenesis | VEGF overproduction | Bevacizumab, sunitinib, lenvatinib |
| Invasion and metastasis | Loss of E-cadherin (CDH1); matrix metalloproteinases | No routine drug |
| Deregulated metabolism | Aerobic glycolysis (Warburg effect) | Exploited by FDG-PET imaging |
| Avoiding immune destruction | PD-L1 expression; loss of antigen presentation | Pembrolizumab, nivolumab, ipilimumab |
| Genome instability | Mismatch repair or homologous recombination defects | Checkpoint inhibitors (dMMR); PARP inhibitors (HR deficiency) |`,
        },
        {
          title: `Oncogenes and tumour suppressor genes`,
          content: `Proto-oncogenes are normal genes that promote growth. A gain-of-function change in one copy (point mutation, amplification or translocation) converts them to oncogenes that act dominantly at the cellular level. Examples are KRAS, BRAF, HER2, EGFR, MYC, KIT and RET.

Tumour suppressor genes restrain growth or maintain genomic integrity. They usually need both copies to be inactivated (recessive at the cellular level). Knudson's two-hit hypothesis explains why inherited retinoblastoma is bilateral and early: every retinal cell already carries one inactivated RB1 allele, so only one further somatic hit is needed, whereas sporadic retinoblastoma needs two somatic hits in the same cell and is usually unilateral and later. The same logic explains early-onset, multiple tumours in FAP (APC), Li–Fraumeni syndrome (TP53) and BRCA carriers. The second hit is often loss of a whole chromosome region, detectable as loss of heterozygosity.

Some tumours become dependent on a single driver oncogene for survival, a state called oncogene addiction. This is why blocking that one protein can make a bulky GIST shrink dramatically with imatinib.`,
        },
        {
          title: `DNA repair defects and genomic instability`,
          content: `Cells repair DNA by several systems, and defects in each produce characteristic cancers.

- **Mismatch repair (MMR):** MLH1, MSH2, MSH6 and PMS2 correct mismatched bases after replication. Loss produces microsatellite instability (MSI), thousands of mutations, and immunogenic tumours. Germline loss causes Lynch syndrome.
- **Homologous recombination:** BRCA1, BRCA2, PALB2 and others repair double-strand breaks accurately. Loss causes hereditary breast, ovarian, prostate and pancreatic cancer, and creates sensitivity to platinum and PARP inhibitors.
- **Base excision repair:** MUTYH repairs oxidative damage; biallelic loss causes MUTYH-associated polyposis.
- **Nucleotide excision repair:** repairs ultraviolet damage; loss causes xeroderma pigmentosum with multiple skin cancers in childhood, seen in Nigerian dermatology and plastic surgery clinics.
- **Polymerase proofreading:** POLE mutations produce ultramutated tumours.

Chromosomal instability, the gain and loss of whole chromosomes or arms, is the commonest form of instability in solid tumours and produces aneuploid, often aggressive cancers.`,
        },
        {
          title: `Multistep carcinogenesis in the colon`,
          content: `The colon is the best model because each stage can be seen and removed by the surgeon or endoscopist.

1. Loss of APC function (germline in FAP, somatic in most sporadic cancers) lets beta-catenin accumulate and drives crypt proliferation; this is the gatekeeper event that produces an early adenoma.
2. Activating KRAS mutation is acquired in a proportion of growing adenomas and promotes enlargement.
3. Loss of chromosome 18q (including SMAD4) occurs in late adenomas.
4. Loss of TP53 function accompanies the transition to invasive carcinoma.

This chromosomal instability pathway accounts for most colorectal cancers. About 15% follow the microsatellite instability pathway, mostly through sporadic MLH1 promoter methylation (often with BRAF V600E and serrated precursors, in older patients and the right colon) and a minority through Lynch syndrome. A CpG island methylator phenotype (CIMP) underlies the serrated pathway. Each pathway has different behaviour, prognosis and drug sensitivity, which is why the pathology report now carries molecular results.`,
        },
        {
          title: `Epigenetics, the microenvironment and metastasis`,
          content: `Epigenetic changes alter gene expression without altering the DNA sequence: DNA methylation of promoters, histone modification and non-coding RNAs. They are reversible, which makes them drug targets in haematological cancers.

A tumour is not a ball of identical cells. It contains cancer cells with different mutations (intratumoural heterogeneity), fibroblasts, blood vessels, immune cells and matrix. Heterogeneity explains why a single biopsy may miss a mutation, why resistance emerges under targeted treatment, and why a metastasis can have a different profile from the primary.

Metastasis requires invasion of the basement membrane, entry into vessels, survival in the circulation, arrest at a distant site and growth there. Epithelial–mesenchymal transition, loss of E-cadherin, matrix metalloproteinases and angiogenesis all contribute. Paget's "seed and soil" idea still describes the observation that certain cancers favour certain organs, such as colorectal cancer to the liver through the portal circulation.`,
        },
        {
          title: `Infection and environment in African cancers`,
          content: `Several cancers common in West Africa have well-understood molecular causes that link environment to genes:

- **Hepatocellular carcinoma:** chronic hepatitis B infection (viral DNA integrates into the host genome) and dietary aflatoxin B1 from mouldy groundnuts and grains. Aflatoxin produces a characteristic TP53 mutation at codon 249 (R249S), found frequently in HCC from high-exposure regions of West Africa and China.
- **Burkitt lymphoma:** the endemic form in children of the malaria belt, including Nigeria, is associated with Epstein–Barr virus and malaria, and always carries a translocation placing MYC beside an immunoglobulin gene, usually t(8;14).
- **Kaposi sarcoma:** caused by human herpesvirus 8 and commonest in people with HIV.
- **Cervical, anal and some oropharyngeal cancers:** high-risk human papillomavirus through E6 and E7.
- **Squamous cell carcinoma in chronic scars (Marjolin ulcer):** chronic inflammation and repeated repair in burn scars and chronic ulcers, a common presentation in Nigerian plastic surgery practice.
- **Bladder squamous carcinoma:** chronic Schistosoma haematobium infection, still seen in parts of Nigeria.`,
        },
      ],
    },
    {
      title: `Hereditary Cancer Syndromes in Surgical Practice`,
      content: `An estimated 5–10% of all cancers arise in people with a high-penetrance germline variant, and the proportion is higher in young patients. These patients matter to surgeons out of proportion to their number because they need different operations, lifelong surveillance and the care of their relatives. Prophylactic (risk-reducing) surgery is one of the clearest examples of a molecular result changing an operation.

**Clues to a hereditary syndrome:** cancer at an unusually young age; multiple primary cancers in one person (including bilateral paired organs); several relatives with related cancers across generations; rare tumours (medullary thyroid cancer, phaeochromocytoma, male breast cancer, adrenocortical carcinoma); distinctive pathology (diffuse gastric cancer with signet ring cells, triple-negative breast cancer at a young age, a dMMR colorectal cancer); or phenotypic features (numerous polyps, mucocutaneous pigmentation, marfanoid habitus with mucosal neuromas).`,
      subsections: [
        {
          title: `Syndromes surgeons must know`,
          content: `| Syndrome | Gene | Main surgical tumours | Key surgical decision |
|---|---|---|---|
| Familial adenomatous polyposis | APC (dominant) | Hundreds to thousands of colorectal adenomas; duodenal adenomas; desmoids | Prophylactic colectomy or proctocolectomy, usually late teens to early twenties |
| MUTYH-associated polyposis | MUTYH (recessive) | Tens to hundreds of adenomas | Colonoscopic control or colectomy |
| Lynch syndrome | MLH1, MSH2, MSH6, PMS2, EPCAM | Colorectal (often right-sided), endometrial, ovarian, gastric, urinary tract | Colonoscopy every 1–2 years; consider extended colectomy at first cancer; hysterectomy after childbearing |
| Peutz–Jeghers syndrome | STK11 | Hamartomatous small bowel polyps (intussusception), multiple cancers | Endoscopic polypectomy to prevent obstruction; limit bowel resection |
| Juvenile polyposis | SMAD4, BMPR1A | Juvenile polyps, colorectal and gastric cancer | Surveillance; colectomy for uncontrolled polyps |
| Hereditary diffuse gastric cancer | CDH1 | Diffuse (signet ring) gastric cancer; lobular breast cancer | Risk-reducing total gastrectomy |
| MEN 1 | MEN1 (menin) | Parathyroid hyperplasia, pancreatic neuroendocrine tumours, pituitary | Subtotal or total parathyroidectomy; pancreatic tumour resection |
| MEN 2A | RET | Medullary thyroid cancer, phaeochromocytoma, parathyroid hyperplasia | Prophylactic thyroidectomy timed by codon |
| MEN 2B | RET (mostly M918T) | Aggressive medullary thyroid cancer, phaeochromocytoma, mucosal neuromas | Thyroidectomy in the first year of life |
| Von Hippel–Lindau | VHL | Renal cell carcinoma, phaeochromocytoma, haemangioblastoma | Nephron-sparing surgery |
| Li–Fraumeni syndrome | TP53 | Sarcomas, breast, adrenocortical, brain tumours, leukaemia | Avoid radiotherapy where possible; mastectomy rather than conservation |
| Hereditary breast and ovarian cancer | BRCA1, BRCA2 (others) | Breast, ovarian, prostate, pancreatic | See the separate BRCA library article |`,
        },
        {
          title: `Familial adenomatous polyposis`,
          content: `FAP is caused by a germline APC variant and produces hundreds to thousands of adenomas, starting in adolescence, with a near-certain risk of colorectal cancer by middle age if the colon is left. About a quarter of cases arise from a new (de novo) variant, so the absence of family history does not exclude it. Extracolonic features include duodenal and periampullary adenomas (periampullary cancer and desmoid disease are the leading causes of death after prophylactic colectomy), fundic gland polyps, desmoid tumours (often triggered by surgery), osteomas, epidermoid cysts, congenital hypertrophy of the retinal pigment epithelium and papillary thyroid cancer.

**Management:**
1. Offer genetic testing to the index patient and then predictive testing to at-risk relatives; endoscopic screening of at-risk children usually begins at about 10–12 years.
2. Timing of colectomy depends on polyp burden, size, dysplasia and the patient's education, fertility and social circumstances; most have surgery in the late teens or early twenties.
3. Options are total colectomy with ileorectal anastomosis (when the rectum has few polyps; the rectum needs lifelong surveillance) or restorative proctocolectomy with ileal pouch–anal anastomosis (when the rectum is heavily involved). Pelvic dissection can reduce female fertility, which is a reason some surgeons prefer an ileorectal anastomosis in young women with rectal sparing.
4. Upper gastrointestinal surveillance is needed for life, staged by the Spigelman classification.
5. Desmoid tumours are managed medically where possible because surgery provokes recurrence.`,
        },
        {
          title: `Lynch syndrome`,
          content: `Lynch syndrome is the commonest hereditary colorectal cancer syndrome. A germline variant in a mismatch repair gene, followed by a somatic second hit, produces tumours with MSI. Colorectal cancers in Lynch syndrome tend to be right-sided, occur at a younger age, and have mucinous or medullary features with tumour-infiltrating lymphocytes. Adenomas progress to cancer faster than in sporadic disease, so surveillance intervals are shorter.

Clinical criteria (Amsterdam II and the revised Bethesda guidelines) miss many carriers, so most guidelines now recommend **universal tumour testing** of every colorectal (and endometrial) cancer by MMR immunohistochemistry or MSI testing. The algorithm is:

1. Stain the tumour for the four MMR proteins.
2. If all four are retained (proficient MMR), Lynch syndrome is unlikely.
3. If MLH1 and PMS2 are lost, test for BRAF V600E or MLH1 promoter hypermethylation; if present, the tumour is almost always sporadic, especially in an older patient.
4. If MSH2 and MSH6, MSH6 alone or PMS2 alone are lost, or MLH1 loss is unexplained, refer for germline testing.

At the first cancer, a carrier may be offered an extended (subtotal) colectomy rather than a segmental resection because of the high risk of metachronous cancer; the decision balances age, function and the patient's wishes. Daily aspirin reduces cancer incidence in carriers (shown in the CAPP2 trial), though the best dose is still debated.`,
        },
        {
          title: `MEN 2 and prophylactic thyroidectomy`,
          content: `MEN 2 is caused by activating (gain-of-function) germline RET mutations, which is unusual because most hereditary cancer genes are tumour suppressors. Almost every carrier develops medullary thyroid cancer, so thyroidectomy before cancer develops is curative. The 2015 American Thyroid Association guidelines group mutations by risk:

| ATA risk category | Typical codons | Recommended timing of total thyroidectomy |
|---|---|---|
| Highest | M918T (MEN 2B) | Within the first year of life, ideally the first months |
| High | C634 and A883F | At or before 5 years of age, guided by serum calcitonin |
| Moderate | Other codons | When calcitonin begins to rise, or in childhood if parents prefer not to wait |

Before any operation in a RET carrier, or in any patient with medullary thyroid cancer, a phaeochromocytoma must be excluded with plasma or urinary metanephrines. If present, it is removed first under alpha-blockade, because unrecognised phaeochromocytoma can cause fatal hypertensive crisis at thyroidectomy. Thyroidectomy in small children demands an experienced surgeon because the parathyroid glands and recurrent laryngeal nerves are tiny.`,
        },
        {
          title: `Hereditary diffuse gastric cancer`,
          content: `Germline CDH1 variants (encoding E-cadherin) cause diffuse gastric cancer, which spreads beneath the mucosa in small foci of signet ring cells that endoscopy and random biopsy often miss, and lobular breast cancer in women. Updated international guidelines advise risk-reducing total gastrectomy for most confirmed pathogenic CDH1 carriers, typically in early adulthood, with intensive endoscopic surveillance in specialist centres for those who decline or defer. A subtotal gastrectomy is inadequate because foci can lie anywhere, including the cardia, and the surgeon must confirm proximal resection margins of squamous oesophageal mucosa. The operation has permanent nutritional consequences, so careful counselling, dietetic support and lifelong vitamin B12 replacement are essential.`,
        },
      ],
    },
    {
      title: `Molecular Techniques, Biomarkers and the Surgeon's Specimen`,
      content: `A surgeon does not need to run these tests but must know what each measures, what tissue it needs, and why it may fail. Most molecular tests in Nigeria are still done on formalin-fixed, paraffin-embedded (FFPE) tissue, so the quality of the result depends on what happened in theatre and in the first hours afterwards.`,
      subsections: [
        {
          title: `Comparison of the main techniques`,
          content: `| Technique | What it detects | Sample | Typical use | Limitations |
|---|---|---|---|---|
| Immunohistochemistry (IHC) | Protein expression and location | FFPE section | ER, PR, HER2, Ki-67, MMR proteins, KIT (CD117), DOG1, PD-L1 | Semi-quantitative; affected by fixation and antibody quality |
| In situ hybridisation (FISH, CISH, SISH) | Gene copy number, translocations | FFPE section | HER2 amplification, ALK rearrangement, MDM2 amplification in liposarcoma | Needs expertise; FISH needs a fluorescence microscope |
| Polymerase chain reaction (PCR) | Specific DNA or RNA sequences | Tissue, blood, fluid | KRAS, BRAF, EGFR hotspots; MSI; infection (GeneXpert) | Detects only what it is designed to find |
| Sanger sequencing | Sequence of a short region | DNA | Confirming a known family variant | Low throughput; insensitive when tumour cells are few |
| Next-generation sequencing (NGS) | Many genes in parallel; tumour mutational burden; MSI | DNA, RNA | Tumour panels; germline multigene panels | Cost; bioinformatics; VUS results |
| Circulating tumour DNA (liquid biopsy) | Tumour DNA fragments in plasma | Blood | Detecting resistance mutations; residual disease | May be negative in low-volume disease |
| Gene expression profiling | Activity of a panel of genes | FFPE tissue | Oncotype DX, MammaPrint in early breast cancer | Expensive; usually sent abroad |
| Flow cytometry | Cell surface markers | Fresh cells | Lymphoma, leukaemia | Needs fresh, unfixed tissue |`,
        },
        {
          title: `Pre-analytical factors: what the surgeon controls`,
          content: `Most molecular test failures are pre-analytical, that is, they happen before the specimen reaches the laboratory.

1. **Cold ischaemia time:** the interval between removal and immersion in fixative should be as short as possible. ASCO/CAP guidance for breast specimens asks for fixation to begin within 1 hour. Delay degrades proteins and nucleic acids and causes false-negative hormone receptor and HER2 results.
2. **Fixative:** use 10% neutral buffered formalin, in a volume about ten times that of the specimen. Large specimens should be incised (by or in agreement with the pathologist) so fixative can penetrate.
3. **Fixation time:** ASCO/CAP guidance specifies 6–72 hours for breast cancer biomarker testing. Under-fixation and prolonged fixation both distort results.
4. **Decalcification:** strong acids destroy DNA; tell the laboratory when bone or calcified tissue may need molecular testing so that a gentler method (EDTA) is used.
5. **Fresh tissue:** suspected lymphoma needs fresh tissue in saline sent immediately for flow cytometry; suspected sarcoma may need fresh tissue for cytogenetics.
6. **Documentation:** record the time of removal and of fixation on the request form, with a clear clinical history and the specific test required.
7. **Adequate sampling:** several core biopsies rather than one; image-guided biopsy of the viable rim rather than the necrotic centre.

A specimen left on the theatre trolley over a weekend, or placed in a small bottle of diluted formalin, may give a confidently wrong "negative" HER2 or hormone receptor result that denies the patient effective treatment.`,
        },
        {
          title: `Reading a molecular pathology report`,
          content: `- Check the **sample**: tumour tissue or blood, primary or metastasis, and the percentage of tumour cells (tumour cellularity). Low cellularity can give a false-negative mutation result.
- Check **what was tested**: "KRAS exon 2 wild type" is not the same as "extended RAS wild type", which includes KRAS and NRAS exons 2, 3 and 4.
- Check the **method and its limit of detection**.
- Distinguish **somatic** from **germline** findings and note any recommendation for germline confirmation.
- Look at **variant classification** in germline reports; never act surgically on a VUS.
- Ask the pathologist when the result does not fit the clinical picture; a discordant result should be repeated, preferably on another block.`,
        },
        {
          title: `Biomarkers: classification and use`,
          content: `A biomarker is any measurable indicator of a biological state. In surgical oncology they are classified by purpose. The distinction between prognostic and predictive markers is a favourite examination question and a frequent source of error in clinical practice.

| Type | Question answered | Examples |
|---|---|---|
| Diagnostic | What is this disease? | KIT and DOG1 for GIST; SS18 fusion for synovial sarcoma; calcitonin for medullary thyroid cancer |
| Prognostic | What will happen regardless of treatment? | Tumour grade, Ki-67, TERT promoter mutation in thyroid cancer, BRAF V600E in microsatellite-stable colorectal cancer |
| Predictive | Will this treatment work? | HER2 for trastuzumab; RAS for anti-EGFR antibodies; EGFR mutation for osimertinib; dMMR for checkpoint inhibitors |
| Pharmacodynamic | Is the drug acting on its target? | Fall in ctDNA after treatment |
| Monitoring | Is the disease returning? | CEA after colorectal resection, calcitonin after thyroidectomy, ctDNA |
| Screening or risk | Is this person at increased risk? | Germline APC, RET, CDH1 and MMR variants |

Many markers serve more than one role. HER2 amplification was prognostic (worse outcome) before trastuzumab and is now chiefly predictive. dMMR in stage II colon cancer is prognostic (good outcome) and predictive (little benefit from fluoropyrimidine alone; high response to checkpoint inhibitors in advanced disease). A **companion diagnostic** is a test required before a specific drug can be prescribed, such as HER2 testing for trastuzumab.`,
        },
        {
          title: `Serum tumour markers in perspective`,
          content: `Classical serum markers are molecules too, and surgeons use them every day, but they are monitoring tools rather than screening tests.

| Marker | Main use | Important caveat |
|---|---|---|
| CEA | Follow-up after colorectal resection; preoperative baseline | Raised in smokers, liver disease and inflammation; normal in many cancers |
| AFP | Hepatocellular carcinoma; non-seminomatous germ cell tumours | Raised in pregnancy, hepatitis and cirrhosis |
| CA 19-9 | Pancreatic and biliary cancer follow-up | Raised in cholangitis and biliary obstruction; absent in Lewis antigen negative people |
| CA 125 | Ovarian cancer monitoring | Raised in peritoneal irritation, endometriosis, menstruation |
| Beta-hCG | Germ cell tumours, gestational trophoblastic disease | Pregnancy must be excluded |
| Calcitonin | Medullary thyroid cancer, RET carrier surveillance | Assay-specific reference ranges |
| Thyroglobulin | Differentiated thyroid cancer after total thyroidectomy and ablation | Unreliable when anti-thyroglobulin antibodies are present |
| PSA | Prostate cancer diagnosis and monitoring | Raised in benign hyperplasia, prostatitis and after catheterisation |

A rising marker after curative surgery should prompt imaging; a single raised preoperative value is never a diagnosis.`,
        },
      ],
    },
    {
      title: `Molecular Pathology of Common Surgical Cancers`,
      content: `Molecular classification now sits alongside TNM staging in the management of most common solid tumours. This section covers the cancers that general and emergency surgeons most often meet, with emphasis on the results that change surgical or systemic treatment. Specific percentages vary between series; the figures given are approximate and drawn mainly from Western and Asian cohorts unless stated otherwise.`,
      subsections: [
        {
          title: `Colorectal cancer`,
          content: `Every colorectal cancer should have MMR or MSI status recorded, and advanced cancers should have extended RAS and BRAF testing before systemic treatment.

| Marker | Approximate frequency | Clinical meaning |
|---|---|---|
| dMMR or MSI-high | About 15–20% of stage II, falling to about 4–5% of stage IV | Good prognosis in early disease; no benefit from 5-FU alone in stage II; dramatic response to checkpoint inhibitors in advanced disease; screen for Lynch syndrome |
| KRAS or NRAS mutation | About 40–50% | Predicts no benefit from cetuximab or panitumumab |
| BRAF V600E | About 8–10% | Poor prognosis in microsatellite-stable disease; encorafenib plus cetuximab after first-line treatment (BEACON trial), and more recently combined with chemotherapy in the first line |
| HER2 amplification | A few percent, mostly RAS wild type | HER2-targeted options in advanced disease |

Anti-EGFR antibodies are used for RAS and BRAF wild-type disease, and benefit is greatest in left-sided primary tumours; right-sided wild-type tumours usually receive bevacizumab-based treatment instead. In advanced dMMR disease the KEYNOTE-177 trial showed first-line pembrolizumab gave longer progression-free survival than chemotherapy. Small studies of PD-1 blockade (dostarlimab) in dMMR locally advanced rectal cancer have produced complete clinical responses in every patient treated so far, raising the prospect of avoiding surgery, but these results come from a small series and are not yet standard practice in Nigeria.

Nigerian series consistently describe a high proportion of young patients and of mucinous and signet ring histology, and late presentation. Whether these reflect a higher hereditary fraction, different somatic biology or the age structure of the population is still under study, which is one more reason to test MMR status in young Nigerian patients and to take a careful family history.`,
        },
        {
          title: `Breast cancer`,
          content: `Breast cancer is the commonest cancer in Nigerian women, and triple-negative tumours are more frequent in indigenous West African women than in white populations. Every invasive cancer needs ER, PR and HER2 status, ideally on the core biopsy so that neoadjuvant treatment can be planned.

| Intrinsic subtype (surrogate) | Receptor profile | Treatment principle |
|---|---|---|
| Luminal A-like | ER positive, PR high, HER2 negative, low Ki-67 | Endocrine therapy; chemotherapy often avoidable |
| Luminal B-like | ER positive, HER2 negative with high Ki-67 or low PR, or HER2 positive | Endocrine therapy plus chemotherapy or HER2 therapy |
| HER2-enriched | ER and PR negative, HER2 positive | Chemotherapy plus trastuzumab (and pertuzumab) |
| Triple-negative (basal-like) | ER, PR and HER2 negative | Chemotherapy; consider germline BRCA testing; immunotherapy in selected cases |

HER2 is scored by IHC as 0, 1+, 2+ or 3+. A score of 3+ is positive, 0 and 1+ are negative, and 2+ is equivocal and must be resolved by in situ hybridisation. Tumours scoring 1+, or 2+ without amplification, are now reported as "HER2-low": they remain negative for trastuzumab, but metastatic HER2-low disease can respond to the antibody–drug conjugate trastuzumab deruxtecan, so the exact score matters. HER2-positive patients receive trastuzumab, a monoclonal antibody that has transformed the prognosis of this subtype; it can cause reversible cardiac dysfunction, so left ventricular ejection fraction is assessed before and during treatment. Gene expression assays such as the 21-gene recurrence score (validated in the TAILORx trial) help decide whether a woman with ER-positive, HER2-negative, node-negative disease needs chemotherapy, but cost limits their use in Nigeria. Hereditary breast cancer is dealt with in the separate BRCA article.`,
        },
        {
          title: `Gastrointestinal stromal tumour`,
          content: `GIST is the commonest mesenchymal tumour of the gut, most often in the stomach and then the small intestine. It arises from the interstitial cells of Cajal or their precursors and is driven by activating mutations of the KIT receptor (about 75–80%) or PDGFRA (about 5–10%). The remainder ("wild type") include SDH-deficient GISTs, typical of children and young women, and NF1-associated tumours.

**Diagnosis:** immunohistochemistry for KIT (CD117) and DOG1 is positive in nearly all GISTs; mutation analysis predicts drug response. Preoperative biopsy is not needed for a resectable tumour that looks typical, but is needed before neoadjuvant treatment. Endoscopic ultrasound-guided biopsy is preferred to percutaneous biopsy, which risks tumour rupture and seeding.

**Mutation and drug sensitivity:**

| Genotype | Imatinib sensitivity | Practical point |
|---|---|---|
| KIT exon 11 | High | Standard imatinib 400 mg orally once daily |
| KIT exon 9 | Lower | Imatinib 800 mg daily is commonly used in advanced disease |
| PDGFRA D842V | Resistant | Adjuvant imatinib gives no benefit; avapritinib is active |
| SDH-deficient or NF1 | Poor | Surgery is the mainstay; lymph node spread can occur in SDH-deficient tumours |

**Surgery:** complete (R0) resection with an intact pseudocapsule is the aim. GISTs rarely spread to lymph nodes, so wide margins and lymphadenectomy are unnecessary; a wedge or segmental resection is usually enough. Tumour rupture, spontaneous or during surgery, implies very high recurrence risk and should be recorded in the operation note.

**Risk and adjuvant treatment:** recurrence risk is estimated from tumour size, mitotic count per 5 mm squared and site (gastric tumours behave better than small-bowel tumours of the same size), using the Miettinen (AFIP) or modified NIH criteria. The SSG XVIII trial showed that 3 years of adjuvant imatinib improved overall survival over 1 year in high-risk patients, so 3 years is standard for high-risk, imatinib-sensitive disease.

**Neoadjuvant treatment:** imatinib can shrink a large or awkwardly placed tumour (for example at the gastro-oesophageal junction, duodenum or rectum) to allow organ-sparing surgery. Response is assessed with CT, and surgery is usually planned once maximum response is reached, often after 6–12 months.`,
        },
        {
          title: `Thyroid cancer`,
          content: `| Tumour | Main molecular events | Relevance |
|---|---|---|
| Papillary carcinoma | BRAF V600E (the commonest single change); RET/PTC rearrangements (especially after radiation) | BRAF V600E is highly specific for malignancy in a nodule |
| Follicular carcinoma and follicular-pattern tumours | RAS mutations; PAX8–PPARG fusion | Molecular testing helps classify indeterminate nodules |
| Poorly differentiated and anaplastic carcinoma | TP53 and TERT promoter mutations added to BRAF or RAS | TERT and TP53 indicate aggressive behaviour; BRAF-mutant anaplastic carcinoma may respond to dabrafenib plus trametinib |
| Medullary carcinoma | RET (germline in MEN 2, somatic in many sporadic cases) | Every patient should be offered germline RET testing |

In high-income settings, molecular testing of fine-needle aspirates in the indeterminate Bethesda III and IV categories can spare some patients a diagnostic lobectomy. In Nigeria such panels are rarely available, so a diagnostic lobectomy remains the usual approach for an indeterminate nodule. Lenvatinib and sorafenib are used for radioiodine-refractory differentiated cancer, and selpercatinib targets RET-altered tumours.`,
        },
        {
          title: `Gastric and oesophageal cancer`,
          content: `The Cancer Genome Atlas divided gastric adenocarcinoma into four molecular subtypes: Epstein–Barr virus positive, microsatellite unstable, genomically stable (largely diffuse type, including CDH1 and RHOA changes) and chromosomally unstable (largely intestinal type, often with HER2 amplification). Clinically useful markers today are HER2 (trastuzumab added to chemotherapy in advanced HER2-positive disease improved survival in the ToGA trial), MMR status (dMMR tumours respond to checkpoint inhibitors and may gain less from perioperative chemotherapy), PD-L1 combined positive score for immunotherapy, and claudin 18.2 for zolbetuximab. Recognising a diffuse-type cancer in a young patient, or a family cluster, should prompt consideration of CDH1 testing.`,
        },
        {
          title: `Melanoma and skin cancers`,
          content: `About half of cutaneous melanomas in white populations carry a BRAF V600 mutation, most of the rest carry NRAS or NF1 changes, and BRAF-mutant advanced melanoma responds to combined BRAF and MEK inhibition. In Nigeria and other African populations most melanomas are acral, arising on the sole of the foot or the palm, or mucosal. These subtypes have fewer BRAF mutations and relatively more KIT mutations and copy-number changes, so BRAF testing is less often positive and KIT testing may be more useful. Acral melanomas are typically diagnosed late after being mistaken for ulcers or fungal infection, so the most important "molecular" step in Nigeria is still early biopsy of any pigmented or non-healing lesion on the sole. Immune checkpoint inhibitors have transformed the outlook for advanced melanoma, including as adjuvant treatment after resection of high-risk disease.

Basal cell carcinoma is driven by the Hedgehog pathway (PTCH1 loss), and vismodegib is used for locally advanced or metastatic disease. Dermatofibrosarcoma protuberans carries the COL1A1–PDGFB fusion and responds to imatinib when unresectable.`,
        },
        {
          title: `Liver, pancreas and lung`,
          content: `- **Hepatocellular carcinoma:** driven by hepatitis B and C, alcohol, metabolic liver disease and aflatoxin (TP53 R249S). Multikinase inhibitors (sorafenib, lenvatinib) and immunotherapy combinations (atezolizumab plus bevacizumab) are used in advanced disease; patients on bevacizumab need the same perioperative precautions as in colorectal cancer.
- **Pancreatic ductal adenocarcinoma:** KRAS mutation in over 90%, with CDKN2A, TP53 and SMAD4 loss. Germline testing is recommended for all patients because a meaningful minority carry BRCA or other variants, which open the way to platinum chemotherapy and maintenance olaparib. A small subset is dMMR.
- **Lung adenocarcinoma:** actionable drivers include EGFR, ALK, ROS1, BRAF, KRAS G12C, MET, RET and NTRK. After complete resection of stage IB–IIIA EGFR-mutant disease, adjuvant osimertinib improved disease-free and overall survival in the ADAURA trial, so EGFR testing of resected specimens has become a thoracic surgical responsibility.`,
        },
      ],
    },
    {
      title: `Targeted Therapy and Immunotherapy`,
      content: `Targeted drugs fall into two main groups that are easy to tell apart by name. Monoclonal antibodies end in "-mab"; they are large proteins given intravenously or subcutaneously that bind to the outside of a cell or to a circulating ligand. Small-molecule inhibitors end in "-ib"; they are oral drugs that enter the cell and block an enzyme, usually a kinase. The infix before "-mab" tells the source: "-ximab" chimeric (cetuximab, rituximab), "-zumab" humanised (trastuzumab, bevacizumab), "-umab" fully human (panitumumab, nivolumab). This source infix scheme applies to most antibodies now in use; the naming rules were revised after 2017, so newer antibodies no longer show their source in the name.`,
      subsections: [
        {
          title: `Monoclonal antibodies in surgical oncology`,
          content: `| Drug | Target | Main surgical indications | Toxicities relevant to surgeons |
|---|---|---|---|
| Trastuzumab | HER2 | HER2-positive breast and gastric cancer | Cardiac dysfunction |
| Pertuzumab | HER2 (dimerisation) | HER2-positive breast cancer, with trastuzumab | Diarrhoea, cardiac dysfunction |
| Bevacizumab | VEGF ligand | Metastatic colorectal cancer, HCC, ovarian cancer | Impaired wound healing, bleeding, bowel perforation, hypertension, proteinuria, thrombosis |
| Ramucirumab | VEGFR2 | Gastric cancer | As for bevacizumab |
| Cetuximab, panitumumab | EGFR | RAS wild-type colorectal cancer; head and neck cancer (cetuximab) | Acneiform rash, paronychia, hypomagnesaemia, infusion reactions |
| Rituximab | CD20 on B cells | B-cell lymphomas | Infusion reactions, hepatitis B reactivation |
| Denosumab | RANK ligand | Bone metastases, giant cell tumour of bone | Osteonecrosis of the jaw, hypocalcaemia |
| Pembrolizumab, nivolumab | PD-1 | Melanoma, dMMR tumours, lung and many others | Immune-related adverse events |
| Ipilimumab | CTLA-4 | Melanoma, in combination | Severe colitis and other immune-related events |

Antibody–drug conjugates attach a cytotoxic payload to an antibody: trastuzumab emtansine is used after neoadjuvant treatment when residual HER2-positive disease remains, and trastuzumab deruxtecan is active even in HER2-low disease.`,
        },
        {
          title: `Small-molecule inhibitors`,
          content: `| Drug | Main target | Main indications | Toxicities relevant to surgeons |
|---|---|---|---|
| Imatinib | KIT, PDGFRA, BCR–ABL | GIST, CML, DFSP | Fluid retention, oedema, myelosuppression |
| Sunitinib, regorafenib | VEGFR, KIT, others | Imatinib-resistant GIST, renal cell carcinoma | Wound complications, hypertension, hypothyroidism, bleeding |
| Lenvatinib, sorafenib | VEGFR and others | HCC, thyroid cancer, renal cancer | Wound complications, hypertension, fistula |
| Osimertinib, erlotinib | EGFR | EGFR-mutant lung cancer | Rash, diarrhoea |
| Vemurafenib, dabrafenib, encorafenib | BRAF V600 | Melanoma, thyroid, colorectal (encorafenib) | Skin squamous cell carcinomas with BRAF inhibitor alone |
| Everolimus, sirolimus | mTOR | Renal cancer, neuroendocrine tumours, breast cancer; transplant immunosuppression | Delayed wound healing, lymphocele, mouth ulcers |
| Olaparib | PARP | BRCA-mutated breast, ovarian, pancreatic, prostate | Anaemia, myelosuppression |
| Ibrutinib | BTK | CLL and other lymphomas | Platelet dysfunction and bleeding, atrial fibrillation |
| Palbociclib, ribociclib | CDK4/6 | ER-positive breast cancer | Neutropenia |

Resistance to targeted therapy is common. It arises from secondary mutations in the target (for example a new KIT mutation in GIST progressing on imatinib), activation of a bypass pathway or transformation to another histology. Focal progression of one GIST nodule on imatinib while the rest remain controlled is one situation in which resection of the resistant lesion can be considered.`,
        },
        {
          title: `Immune checkpoint inhibitors`,
          content: `T cells carry inhibitory receptors (checkpoints) that prevent autoimmunity. CTLA-4 dampens T-cell activation in lymph nodes; PD-1 on activated T cells binds PD-L1 on tissue and tumour cells to switch the T cell off in the periphery. Many tumours exploit this by expressing PD-L1, and antibodies that block PD-1, PD-L1 or CTLA-4 release the brake so the immune system attacks the tumour.

Tumours most likely to respond have many mutations, and therefore many abnormal proteins (neoantigens) for T cells to recognise: dMMR and MSI-high tumours, melanoma, smoking-related lung cancer and tumours with high tumour mutational burden.

The price is immune-related adverse events, which can affect any organ and may appear months after treatment, even after it has stopped. Surgeons meet colitis (which can perforate), hepatitis, pneumonitis, endocrinopathies (hypophysitis, primary adrenal insufficiency, thyroiditis, type 1 diabetes), myocarditis and skin reactions. Diarrhoea in a patient on a checkpoint inhibitor is immune colitis until proved otherwise and needs early oncology input, stool tests to exclude infection and usually corticosteroids; surgery is reserved for perforation, toxic megacolon or failure of medical therapy.`,
        },
        {
          title: `Synthetic lethality and cellular therapies`,
          content: `Synthetic lethality describes a pair of genes where loss of either is survivable but loss of both is fatal. Cancer cells lacking homologous recombination (for example because of BRCA loss) depend on PARP-mediated repair of single-strand breaks; blocking PARP leaves them unable to repair their DNA, while normal cells with one working BRCA allele survive. This is the basis of PARP inhibitor therapy and the clearest example of exploiting a molecular weakness rather than a driver.

Chimeric antigen receptor (CAR) T cells are the patient's own T cells genetically engineered to recognise a tumour antigen such as CD19, and are used in some leukaemias and lymphomas. Cancer vaccines and oncolytic viruses (talimogene laherparepvec for melanoma, injected into skin deposits) are other examples. These remain largely unavailable in Nigeria but examiners may ask about the principles.`,
        },
      ],
    },
    {
      title: `Perioperative Implications of Targeted Drugs`,
      content: `Surgeons increasingly operate on patients who are receiving or have recently received targeted drugs, whether for planned resection after downstaging, for an emergency such as perforation or obstruction, or for an unrelated condition. The guiding principles are to know the drug and its half-life, to involve the oncologist, to weigh the risk of stopping (tumour progression) against the risk of continuing (wound breakdown, bleeding, anastomotic leak), and to restart only when the wound has healed.`,
      subsections: [
        {
          title: `Practical timing table`,
          content: `Recommendations differ between product labels and institutions; the table summarises commonly used practice and should be adapted with the oncology team.

| Drug or class | Main perioperative hazard | Commonly advised interval |
|---|---|---|
| Bevacizumab | Wound dehiscence, anastomotic leak, bleeding, perforation | Labelling: stop at least 28 days before elective surgery and do not restart for at least 28 days after, and only when the wound is fully healed; many surgeons wait 6–8 weeks before major resection because the half-life is about 20 days |
| Oral anti-angiogenic TKIs (sunitinib, regorafenib, lenvatinib) | Wound complications, bleeding, hypertension | Usually stop about 1–2 weeks before (regorafenib labelling asks for at least 2 weeks, lenvatinib at least 1 week); restart when the wound is healed, often 2–4 weeks after |
| Imatinib | Little effect on healing | Often continued until shortly before surgery and restarted when the patient can take oral drugs |
| mTOR inhibitors (everolimus, sirolimus) | Impaired healing, lymphocele, hernia | Discuss with oncology or transplant team; some switch agents around major surgery |
| Ibrutinib | Bleeding from platelet dysfunction | Labelling: withhold at least 3–7 days before and after surgery, depending on the procedure |
| Trastuzumab | Cardiac dysfunction | Usually continued; check recent ejection fraction before anaesthesia |
| Anti-EGFR antibodies | Skin toxicity, hypomagnesaemia | Check magnesium; gentle skin preparation |
| Checkpoint inhibitors | Adrenal insufficiency, hypothyroidism, pneumonitis, colitis | Check cortisol, thyroid function and glucose; consider stress-dose steroids if on or recently on corticosteroids |
| Denosumab and bisphosphonates | Osteonecrosis of the jaw | Dental surgery ideally before starting |`,
        },
        {
          title: `The emergency on targeted treatment`,
          content: `1. **Recognise the drug:** ask specifically about "tablets for cancer" and "drips at the cancer clinic"; many patients do not regard them as medicines, and records may be held at another hospital.
2. **Anticipate atypical presentation:** a patient on bevacizumab may perforate with few signs; a patient on steroids for immune colitis may have a perforated colon with a soft abdomen. Have a low threshold for CT.
3. **Resuscitate with drug effects in mind:** unexplained hypotension, hyponatraemia and hyperkalaemia in a patient on a checkpoint inhibitor suggest adrenal insufficiency; give hydrocortisone 100 mg IV immediately after drawing a cortisol sample, without waiting for the result.
4. **Operate conservatively:** after bevacizumab, an anastomosis is at higher risk; a defunctioning stoma or end stoma is often safer than a primary anastomosis in the emergency.
5. **Close with care:** consider interrupted mass closure and delayed skin closure; monitor the wound closely.
6. **Withhold the drug and discuss restart** with oncology once healing is secure.`,
        },
        {
          title: `Downstaging and conversion surgery`,
          content: `Targeted drugs can convert inoperable disease into resectable disease. Imatinib before resection of a large rectal or gastro-oesophageal GIST may allow sphincter or organ preservation. Chemotherapy combined with anti-EGFR antibodies or bevacizumab can convert initially unresectable colorectal liver metastases to resectable ones. The surgeon must review the patient early in treatment and plan the operation at the point of maximal response, because continued treatment beyond that point adds toxicity (including chemotherapy-associated liver injury) without benefit, and metastases that disappear completely on imaging may still harbour viable tumour that the surgeon can no longer find. Marking lesions before treatment, and close cooperation with the radiologist, prevents this problem.`,
        },
      ],
    },
    {
      title: `Molecular Biology of Injury, Inflammation and Repair`,
      content: `Molecular surgery is not confined to cancer. The response to trauma, burns, sepsis and operation is orchestrated by molecules that are now measurable and, in some cases, treatable. This knowledge underlies modern principles such as damage control surgery, early nutrition, enhanced recovery and judicious fluid use.`,
      subsections: [
        {
          title: `The surgical stress response`,
          content: `Tissue injury releases damage-associated molecular patterns (DAMPs) such as mitochondrial DNA, HMGB1 and heat shock proteins; infection adds pathogen-associated molecular patterns (PAMPs) such as lipopolysaccharide. Both are recognised by pattern recognition receptors, especially Toll-like receptors, on macrophages and other cells. These activate the transcription factor NF-kappa B and the inflammasome, driving release of pro-inflammatory cytokines.

| Mediator | Main source | Principal effects |
|---|---|---|
| TNF-alpha | Macrophages | Early mediator; fever, vasodilatation, catabolism; drives other cytokines |
| IL-1 | Macrophages | Fever, acute phase response |
| IL-6 | Many cells | Main stimulus of hepatic acute phase proteins (CRP); level correlates with extent of injury |
| IL-8 | Many cells | Neutrophil chemotaxis |
| IL-10 | T cells, macrophages | Anti-inflammatory; part of the compensatory response |
| Cortisol, catecholamines, glucagon | Endocrine glands | Hyperglycaemia, protein breakdown, sodium and water retention |
| ADH and aldosterone | Pituitary, adrenal | Postoperative water and sodium retention, oliguria |

The pro-inflammatory systemic inflammatory response is accompanied, often simultaneously, by a compensatory anti-inflammatory response that leaves the patient prone to infection. A "second hit" (further surgery, infection, hypoxia or transfusion) during this vulnerable period can tip the patient into multiple organ dysfunction. This molecular model is the rationale for damage control surgery in the exsanguinating patient and for minimising the trauma of operation.`,
        },
        {
          title: `Ischaemia–reperfusion injury`,
          content: `When blood flow returns to ischaemic tissue, damage can increase. During ischaemia ATP falls, adenosine is broken down to hypoxanthine and xanthine dehydrogenase is converted to xanthine oxidase. On reperfusion, oxygen reacts with hypoxanthine through xanthine oxidase to produce superoxide and other reactive oxygen species, while neutrophils adhere to the endothelium and release proteases. The result is cell membrane damage, capillary leak, swelling and, systemically, release of potassium, myoglobin, acid and cytokines.

Clinically this explains compartment syndrome after revascularisation of an ischaemic limb (so fasciotomy is often performed at the same operation), reperfusion hyperkalaemia and arrhythmia after release of a long-applied tourniquet or crush injury, the systemic illness after reduction of a strangulated hernia or volvulus, and graft dysfunction in transplantation.`,
        },
        {
          title: `Wound healing at the molecular level`,
          content: `| Phase | Approximate timing | Key cells | Key molecules |
|---|---|---|---|
| Haemostasis | Minutes | Platelets | Thrombin, fibrin, PDGF, TGF-beta |
| Inflammation | Days 1–4 | Neutrophils, then macrophages | IL-1, TNF-alpha, chemokines; macrophages switch from pro-inflammatory to reparative |
| Proliferation | Day 4 to about week 3 | Fibroblasts, endothelial cells, keratinocytes | PDGF, FGF, VEGF (angiogenesis), EGF (epithelialisation), TGF-beta (collagen) |
| Remodelling | Week 3 to 1–2 years | Fibroblasts, myofibroblasts | Matrix metalloproteinases and their tissue inhibitors; type III collagen replaced by type I |

Macrophages are the conductors of healing; their depletion (for example by high-dose corticosteroids) impairs repair. Wound strength reaches only about 80% of normal skin at best. Vitamin C is a cofactor for prolyl and lysyl hydroxylase, which stabilise collagen, explaining wound breakdown in scurvy. Zinc and protein deficiency, diabetes (glycation of proteins, impaired neutrophil and macrophage function), smoking, radiation and anti-angiogenic drugs all act at defined molecular steps.

Chronic wounds such as diabetic foot ulcers are stuck in the inflammatory phase with excessive matrix metalloproteinase activity and degraded growth factors. Recombinant PDGF (becaplermin) gel was developed to restore the missing signal in diabetic ulcers, although surgical debridement, offloading and infection control remain the foundation of treatment.`,
        },
        {
          title: `Keloids and hypertrophic scars`,
          content: `Keloids are particularly common in people of African descent and are a daily problem in Nigerian surgical and plastic surgery practice. Keloid fibroblasts overproduce collagen and respond excessively to TGF-beta1, with increased TGF-beta receptor signalling through SMAD proteins, increased VEGF and reduced apoptosis. Unlike hypertrophic scars, keloids grow beyond the original wound margins and rarely regress.

These molecular features explain the treatment logic: intralesional triamcinolone suppresses fibroblast proliferation and collagen synthesis; 5-fluorouracil inhibits proliferating fibroblasts; pressure and silicone modify the local environment; and excision alone has a high recurrence rate, so it is combined with adjuvant steroid injection or radiotherapy. Familial clustering of keloids suggests a genetic predisposition, though no single gene explains most cases.`,
        },
        {
          title: `Sepsis biomarkers`,
          content: `C-reactive protein, synthesised by the liver in response to IL-6, rises within 6–8 hours of injury and peaks at 48–72 hours. After major abdominal surgery a CRP that fails to fall, or rises again, from the third or fourth postoperative day is a useful early warning of anastomotic leak or collection. Procalcitonin rises more specifically in bacterial infection and can guide the duration of antibiotic treatment. Lactate reflects tissue hypoperfusion and mitochondrial dysfunction. None replaces clinical examination and imaging, but serial trends are more useful than single values.`,
        },
      ],
    },
    {
      title: `Pharmacogenomics and Inherited Conditions in Theatre`,
      content: `Pharmacogenomics is the study of how inherited variation alters drug response. For the surgeon and anaesthetist several such conditions are life-threatening yet preventable when a careful personal and family history is taken. Nigeria has a particularly high prevalence of two inherited conditions with major perioperative implications: sickle cell disease and G6PD deficiency.

| Condition | Gene or protein | Trigger | Consequence | Prevention or treatment |
|---|---|---|---|---|
| Malignant hyperthermia susceptibility | RYR1 (most), CACNA1S | Volatile anaesthetics, suxamethonium | Hypermetabolic crisis: rising end-tidal CO2, rigidity, tachycardia, hyperthermia, hyperkalaemia | Trigger-free anaesthesia; dantrolene 2.5 mg/kg IV, repeated until control |
| Butyrylcholinesterase deficiency | BCHE | Suxamethonium, mivacurium | Prolonged apnoea for hours | Keep sedated and ventilated until recovery; test family |
| G6PD deficiency | G6PD (X-linked) | Oxidant drugs (dapsone, primaquine, rasburicase, methylene blue), infection, fava beans | Acute haemolysis | Avoid oxidant drugs; methylene blue contraindicated for methaemoglobinaemia |
| DPYD deficiency | DPYD | 5-fluorouracil, capecitabine | Severe or fatal mucositis, diarrhoea, neutropenia | Pre-treatment genotyping or phenotyping and dose reduction |
| CYP2D6 ultrarapid metaboliser | CYP2D6 | Codeine, tramadol | Excess morphine formation: respiratory depression, death in children | Avoid codeine in children, especially after tonsillectomy for sleep apnoea |
| TPMT or NUDT15 deficiency | TPMT, NUDT15 | Azathioprine, mercaptopurine | Severe myelosuppression | Test before treating inflammatory bowel disease |
| Sickle cell disease | HBB (Glu6Val) | Hypoxia, dehydration, cold, acidosis | Vaso-occlusive crisis, acute chest syndrome | Preoperative transfusion as indicated, warmth, hydration, oxygen, analgesia |`,
      subsections: [
        {
          title: `Malignant hyperthermia`,
          content: `Malignant hyperthermia is an autosomal dominant disorder of skeletal muscle calcium handling, most often from a variant in RYR1, the ryanodine receptor of the sarcoplasmic reticulum. Triggering agents cause uncontrolled calcium release, sustained muscle contraction and a hypermetabolic state. The earliest sign is usually an unexplained rise in end-tidal carbon dioxide with tachycardia; masseter spasm after suxamethonium may be a warning. Hyperthermia is often a late sign.

**Management:**
1. Call for help and stop all triggering agents; switch to total intravenous anaesthesia.
2. Hyperventilate with 100% oxygen at high fresh gas flows.
3. Give dantrolene 2.5 mg/kg IV, then repeat (the AAGBI guideline uses further 1 mg/kg boluses, MHAUS repeats 2.5 mg/kg) until signs resolve; cumulative doses up to about 10 mg/kg are often cited, and more may be given if needed. The standard 20 mg vial must be dissolved in 60 mL of sterile water, so a 70 kg adult needs about nine vials for the first dose alone and several helpers to prepare them.
4. Treat hyperkalaemia, acidosis and arrhythmias; cool actively; monitor urine output and creatine kinase for rhabdomyolysis.
5. Finish surgery as soon as practical and admit to intensive care; recrudescence occurs.
6. Refer the patient and family for testing (genetic testing or muscle contracture test).

Every theatre that gives volatile anaesthetics should keep dantrolene; its availability in Nigerian hospitals is uneven, which makes the preoperative history about anaesthetic problems in relatives even more important.`,
        },
        {
          title: `Sickle cell disease and G6PD deficiency`,
          content: `Sickle cell disease results from a single point mutation in the beta-globin gene that replaces glutamic acid with valine at the sixth position. Deoxygenated HbS polymerises, deforming red cells, causing vaso-occlusion, haemolysis and endothelial damage. Nigeria carries the largest burden of sickle cell disease in the world. Perioperatively the molecular insight translates into simple rules: avoid hypoxia, dehydration, hypothermia and acidosis; give adequate analgesia; and follow haematology advice on preoperative transfusion (the TAPS trial supported preoperative transfusion to a haemoglobin of about 10 g/dL in HbSS patients before medium-risk surgery). Tourniquets are relatively contraindicated in many centres and require haematology discussion. Know the patient's genotype before elective surgery; a solubility (sickling) test does not distinguish HbAS from HbSS.

G6PD deficiency is common in Nigerian men. Red cells cannot regenerate enough NADPH to protect against oxidant stress, so oxidant drugs and infection cause haemolysis. Methylene blue, used for methaemoglobinaemia and sometimes for vasoplegia or sentinel node mapping, works by being reduced by NADPH-dependent pathways; in G6PD deficiency it is ineffective and can precipitate haemolysis. Rasburicase, used to prevent tumour lysis syndrome, is contraindicated.`,
        },
        {
          title: `Fluoropyrimidines and codeine`,
          content: `5-fluorouracil and capecitabine, the backbone of adjuvant chemotherapy for colorectal and gastric cancer, are inactivated by dihydropyrimidine dehydrogenase (DPD, encoded by DPYD). Patients with partial or complete DPD deficiency suffer severe and sometimes fatal toxicity at standard doses. European regulators now recommend testing for DPD deficiency before starting these drugs. Where testing is unavailable, early and severe mucositis, diarrhoea or neutropenia after the first cycle should prompt suspicion and dose reduction or a change of drug.

Codeine is a prodrug converted to morphine by the liver enzyme CYP2D6, and ultrarapid metabolisers, who carry extra functional copies of the gene, produce excess morphine; deaths have occurred in children given codeine after adenotonsillectomy for obstructive sleep apnoea. Regulatory agencies (the FDA and the European Medicines Agency) now contraindicate codeine in children under 12 years and in anyone under 18 years after tonsillectomy or adenoidectomy; tramadol carries similar concerns. Poor metabolisers, conversely, get little analgesia from codeine. The frequency of these variants differs between populations, and ultrarapid metabolism is more common in some North and East African groups (local West African data are limited), so codeine-based analgesia for children is best avoided altogether.`,
        },
      ],
    },
    {
      title: `Molecular Diagnosis of Surgical Infection`,
      content: `Molecular methods have reshaped the diagnosis of infection, and some are among the few molecular tests widely available in Nigeria.

- **Xpert MTB/RIF (GeneXpert):** a cartridge-based real-time PCR that detects Mycobacterium tuberculosis DNA and mutations in the rpoB gene that confer rifampicin resistance, within about two hours. Through the national tuberculosis programme it is available in many Nigerian general hospitals and teaching hospitals. In abdominal, lymph node, bone, spinal and soft tissue tuberculosis, the surgeon can send pus, aspirate or tissue (in saline, not formalin) for Xpert in addition to histology and culture. Extrapulmonary samples are often paucibacillary, so a negative result does not exclude tuberculosis; histology showing caseating granulomas, culture and clinical judgement still matter. Xpert Ultra has better sensitivity in such samples.
- **Antimicrobial resistance genes:** PCR panels can detect mecA (methicillin-resistant Staphylococcus aureus), carbapenemase genes (KPC, NDM, OXA-48) and others directly from samples or positive cultures, guiding early antibiotic choice. Carbapenem-resistant Gram-negative organisms are an increasing problem in Nigerian surgical wards.
- **Syndromic multiplex panels:** detect many pathogens from blood culture, cerebrospinal fluid or stool, though cost limits use.
- **16S ribosomal RNA sequencing:** identifies bacteria in culture-negative samples, for example from a prosthetic joint or after antibiotics have already been given.
- **Viral load testing:** HIV and hepatitis B viral loads, measured by PCR, inform surgical risk, occupational exposure management and the need for antiviral prophylaxis before immunosuppression or rituximab.

Remember the specimen: molecular tests for infection need fresh tissue or fluid; formalin destroys the organism and degrades DNA, and a sample placed in formalin cannot be cultured.`,
      subsections: [
        {
          title: `The microbiome and surgical outcomes`,
          content: `The gut microbiome, now studied by sequencing rather than culture, influences anastomotic healing, postoperative infection and even tumour behaviour. Experimental work suggests that some bacteria with collagenase activity, such as certain strains of Enterococcus faecalis and Pseudomonas aeruginosa, can degrade anastomotic collagen and contribute to leaks. Fusobacterium nucleatum is enriched in colorectal cancers. Clostridioides difficile infection follows disruption of the microbiome by antibiotics, and faecal microbiota transplantation, which restores it, is effective for recurrent disease. These observations support antibiotic stewardship and short courses of prophylaxis, and they are an active area of research rather than routine practice.`,
        },
      ],
    },
    {
      title: `Regenerative Medicine, Gene Therapy and the Future`,
      content: `Molecular advances are moving into reconstruction and organ replacement as well as cancer.

- **Tissue engineering:** cells, scaffolds and growth signals are combined to make replacement tissue. Cultured epidermal autografts and dermal substitutes are used in major burns, and engineered skin substitutes in chronic wounds. Cost limits their use in Nigeria, where split-skin grafting remains the mainstay.
- **Stem cells:** mesenchymal stromal cells and adipose-derived cells, including those in fat grafts, secrete growth factors and modulate inflammation. Many claims made for "stem cell therapy" outside clinical trials are unsupported and some clinics exploit patients; surgeons should counsel caution.
- **Platelet-rich plasma:** a concentrate of autologous platelets releasing PDGF, TGF-beta and VEGF, used in chronic wounds and musculoskeletal conditions with variable evidence.
- **Gene therapy:** delivery of a functional gene, or editing of a faulty one, using viral vectors or CRISPR–Cas9 editing. Gene therapies for sickle cell disease and beta-thalassaemia based on gene editing have been approved in high-income countries; their cost places them far beyond reach in Nigeria at present, but they illustrate how knowledge of a single mutation can lead to cure.
- **Transplant immunology:** HLA typing by molecular methods and donor-specific antibody testing underpin organ matching; donor-derived cell-free DNA is being studied as an early marker of rejection.
- **Molecular imaging and guided surgery:** FDG-PET exploits tumour glycolysis; fluorescent agents such as indocyanine green show perfusion, bile ducts and sentinel nodes, and tumour-targeted fluorescent probes are being developed to show cancer margins during surgery.
- **Artificial intelligence:** deep learning models can predict MSI status and some mutations directly from routine haematoxylin and eosin slides, which may one day offer cheap triage of molecular testing in settings without sequencing.`,
      subsections: [
        {
          title: `Circulating tumour DNA and residual disease`,
          content: `Tumours shed fragments of DNA into the blood. Sequencing assays can detect these fragments and the mutations they carry. Clinical uses are expanding:

1. Detecting actionable mutations when tissue is insufficient or biopsy is unsafe.
2. Identifying resistance mutations during targeted treatment.
3. Detecting minimal residual disease after curative resection: patients with detectable ctDNA after surgery for colorectal cancer have a much higher risk of recurrence than those without, and randomised work (the DYNAMIC trial in stage II colon cancer) has shown that ctDNA-guided adjuvant treatment can reduce chemotherapy use without compromising recurrence-free survival.
4. Earlier detection of recurrence than CEA or imaging.

A negative ctDNA result does not prove the absence of disease, because low-volume tumours may shed too little DNA to detect.`,
        },
      ],
    },
    {
      title: `Special Groups, Ethics and Practice in Nigeria`,
      content: `Molecular medicine raises particular issues in children, pregnant women and the elderly, and its ethics are as important as its science. In Nigeria, the gap between what is possible and what is available is wide, and the surgeon must practise good medicine within that gap.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `- Predictive genetic testing of children is justified only when the result changes management in childhood: RET (thyroidectomy in early childhood), APC (colonoscopic screening from about 10–12 years) and TP53 (childhood surveillance in Li–Fraumeni families) are the classic examples.
- Testing for adult-onset conditions, such as BRCA or Lynch syndrome, is usually deferred until the young person can consent.
- Paediatric solid tumours have distinct molecular features: MYCN amplification in neuroblastoma (poor prognosis), WT1 and other changes in Wilms tumour, and fusion genes in many sarcomas (PAX3–FOXO1 in alveolar rhabdomyosarcoma, EWSR1–FLI1 in Ewing sarcoma). These are diagnostic and prognostic.
- SDH-deficient GIST affects children and young women and behaves differently from adult KIT-mutant disease.
- Avoid codeine in children and use weight-based dosing of all drugs.`,
        },
        {
          title: `Pregnancy and the elderly`,
          content: `**Pregnancy:** most targeted drugs are contraindicated. Trastuzumab causes oligohydramnios and is avoided in pregnancy; anti-angiogenic agents, kinase inhibitors and checkpoint inhibitors are generally avoided, with treatment timed around delivery in consultation with oncology and obstetrics. Surgery for cancer can usually proceed in pregnancy, ideally in the second trimester. Prenatal or pre-implantation genetic diagnosis is technically possible for some hereditary syndromes but raises ethical and practical questions and is rarely available locally.

**The elderly:** molecular testing still matters because targeted drugs are often better tolerated than chemotherapy, but comorbidity, drug interactions (many kinase inhibitors are metabolised by CYP3A4 and interact with common drugs) and cardiac reserve (before trastuzumab) must be considered. MLH1 loss in an elderly patient with right-sided colon cancer is usually sporadic hypermethylation, not Lynch syndrome, and should be checked before alarming the family.`,
        },
        {
          title: `Ethics of genetic information`,
          content: `- **Consent:** patients should know that tumour testing may reveal a germline condition, and germline testing should be preceded by counselling about implications for insurance, employment, marriage and relatives.
- **Family communication:** the duty to inform relatives at risk is usually exercised through the patient; the clinician should encourage and support disclosure, for example with a family letter.
- **Confidentiality:** genetic results must be protected like any other medical information. The Nigeria Data Protection Act 2023 treats health and genetic data as sensitive personal data.
- **Stigma:** in some communities hereditary disease may affect marriage prospects; counselling must be culturally sensitive.
- **Research and biobanking:** samples exported for sequencing require ethical approval, informed consent and appropriate material transfer agreements; African genomic data are under-represented in global databases, which increases the chance of VUS results in African patients and is a strong argument for local research.
- **Equity:** expensive drugs and tests should not be ordered when the patient cannot afford the treatment the result would indicate, without honest discussion.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Molecular testing in Nigeria faces well-known barriers: few laboratories offering validated assays, reagent and antibody shortages, intermittent power for refrigerators and equipment, delays in fixation and processing, out-of-pocket payment for tests and for the drugs they indicate, and long turnaround when samples are sent abroad. A pragmatic approach:

1. **Get the basics right:** prompt fixation in adequate buffered formalin, documented fixation times, and adequate tissue. These cost almost nothing and determine whether any later test is valid.
2. **Prioritise tests that change treatment you can deliver:** ER, PR and HER2 for every invasive breast cancer; KIT/CD117 and DOG1 to confirm GIST (imatinib is relatively affordable as a generic and has been supplied through patient-assistance programmes); MMR immunohistochemistry for colorectal cancer, which is cheap and informs prognosis, adjuvant treatment and family screening.
3. **Use clinical criteria when tests are unavailable:** a three-generation pedigree, the clues to hereditary disease, and clinical examination for polyposis or mucosal neuromas remain powerful.
4. **Use what the system already provides:** GeneXpert through the tuberculosis programme; HIV and hepatitis B testing; haemoglobin electrophoresis.
5. **Network:** multidisciplinary tumour boards, telepathology and partnerships with national and international laboratories can provide access to specialist tests for selected patients.
6. **Choose operations that remain correct without the test:** for example a complete R0 resection of a GIST with an intact capsule is right whatever the genotype, and avoiding tumour rupture is the most important prognostic act the surgeon controls.
7. **Keep records:** document molecular results, family histories and outcomes, because local data are scarce and needed.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Molecular biology now informs diagnosis, prognosis, prediction of treatment response, prevention and perioperative risk in surgery.`,
    `Oncogenes act by gain of function in one allele; tumour suppressor genes usually need loss of both alleles (Knudson's two-hit hypothesis), which explains early and multiple tumours in inherited syndromes.`,
    `RAS–RAF–MEK–ERK and PI3K–AKT–mTOR are the key growth pathways; a RAS mutation lies downstream of EGFR and therefore predicts no benefit from anti-EGFR antibodies.`,
    `Colorectal cancer follows the chromosomal instability pathway (APC, KRAS, 18q, TP53) in most cases and the microsatellite instability pathway in about 15%.`,
    `Every colorectal cancer should be tested for mismatch repair status; loss of MLH1 with BRAF V600E or MLH1 promoter methylation usually indicates sporadic disease.`,
    `Prophylactic surgery is driven by molecular results: colectomy in FAP, thyroidectomy timed by RET codon in MEN 2 (after excluding phaeochromocytoma), and total gastrectomy in CDH1 carriers.`,
    `GIST is driven by KIT or PDGFRA mutations; complete resection with an intact capsule is the aim, and high-risk imatinib-sensitive tumours receive 3 years of adjuvant imatinib.`,
    `HER2 IHC 3+ is positive, 0–1+ negative, and 2+ needs in situ hybridisation; trastuzumab requires cardiac monitoring.`,
    `Distinguish prognostic markers (outcome regardless of treatment) from predictive markers (response to a specific treatment).`,
    `Most molecular test failures are pre-analytical: fix specimens promptly in adequate buffered formalin and record cold ischaemia and fixation times.`,
    `Anti-angiogenic drugs impair healing and increase perforation and leak risk; time elective surgery with the oncologist and favour a stoma over an anastomosis in emergencies.`,
    `Checkpoint inhibitors cause immune-related colitis and endocrinopathies; unexplained shock may be adrenal insufficiency needing immediate IV hydrocortisone.`,
    `Malignant hyperthermia (RYR1), butyrylcholinesterase deficiency, G6PD deficiency, DPYD deficiency and CYP2D6 ultrarapid metabolism are inherited conditions that can kill in the perioperative period.`,
    `Wound healing, keloid formation, the stress response and ischaemia–reperfusion injury are molecular processes with direct treatment implications.`,
  ],

  examTips: [
    `When asked to compare oncogenes and tumour suppressor genes, give an example of each with its mechanism and name a hereditary syndrome for each (RET in MEN 2 is the classic inherited oncogene).`,
    `Draw the adenoma–carcinoma sequence with the gene at each step; examiners love it and it organises any answer on colorectal carcinogenesis.`,
    `In a viva on GIST, mention KIT and DOG1 immunohistochemistry, no need for lymphadenectomy, the risk factors (size, mitoses, site, rupture) and 3 years of adjuvant imatinib for high risk.`,
    `In MEN 2 questions, always state that phaeochromocytoma must be excluded and treated first before thyroidectomy.`,
    `Use the words predictive and prognostic precisely, and give HER2 and RAS as predictive examples.`,
    `For any patient on cancer treatment presenting as an emergency, say that you would identify the drug, involve oncology and adapt the operation, for example a stoma rather than an anastomosis after bevacizumab.`,
    `Remember drug name stems: "-mab" monoclonal antibody, "-ib" small-molecule inhibitor; "-ximab" chimeric, "-zumab" humanised, "-umab" human.`,
    `Relate molecular knowledge to local disease: aflatoxin and TP53 codon 249 in HCC, EBV and MYC in endemic Burkitt lymphoma, HbS in sickle cell disease, and acral melanoma with fewer BRAF mutations.`,
  ],

  clinicalPearls: [
    `A young patient with colorectal cancer and a mucinous or right-sided tumour should have MMR immunohistochemistry and a three-generation family history; the test is cheap and can protect a whole family.`,
    `A specimen left unfixed on a trolley can produce a false-negative HER2 or ER result; put it in adequate formalin within the hour and write down the time.`,
    `Never biopsy a resectable, typical-looking GIST percutaneously; rupture or seeding converts a curable tumour into one with very high recurrence risk.`,
    `In a RET carrier or a patient with medullary thyroid cancer, check metanephrines before thyroidectomy every time.`,
    `Diarrhoea in a patient on a checkpoint inhibitor is immune colitis until proved otherwise; early steroids prevent perforation and colectomy.`,
    `Unexplained postoperative hypotension with hyponatraemia in a patient on immunotherapy may be adrenal insufficiency; give hydrocortisone first and confirm later.`,
    `A rising CRP on the third or fourth day after a bowel anastomosis is an early warning of leak; look before the patient becomes septic.`,
    `Send tissue for suspected tuberculosis or lymphoma fresh (saline), not in formalin; formalin destroys the culture and the flow cytometry.`,
    `Ask every patient before anaesthesia whether any relative had problems with an anaesthetic; this question detects malignant hyperthermia and suxamethonium apnoea families.`,
    `Do not give methylene blue to a patient with G6PD deficiency, and know the sickle genotype before elective surgery.`,
  ],

  commonMistakes: [
    `Treating KRAS exon 2 wild-type colorectal cancer as RAS wild type without testing NRAS and the other KRAS exons before anti-EGFR therapy.`,
    `Referring every patient with MLH1-deficient colon cancer for Lynch syndrome testing without first checking BRAF V600E or MLH1 promoter methylation, causing needless anxiety in older patients.`,
    `Making a prophylactic surgical decision on the basis of a variant of uncertain significance.`,
    `Operating on a patient with medullary thyroid cancer without excluding phaeochromocytoma.`,
    `Performing a lymphadenectomy or wide margin for a GIST while rupturing the tumour; capsule integrity matters far more than margin width.`,
    `Performing an elective anastomosis within a few weeks of bevacizumab, or forgetting to ask about targeted drugs in an emergency.`,
    `Assuming a negative Xpert result on ascitic fluid excludes abdominal tuberculosis.`,
    `Putting all surgical specimens in formalin, including those needed for culture, flow cytometry or cytogenetics.`,
    `Confusing prognostic and predictive biomarkers, or interpreting a serum tumour marker as a diagnostic test.`,
    `Giving codeine to children after tonsillectomy, or full-dose fluorouracil after a first cycle that caused severe unexplained toxicity.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Kumar V, Abbas AK, Aster JC, eds. Robbins and Cotran Pathologic Basis of Disease. 10th ed. Philadelphia: Elsevier; 2021.`,
    `Hanahan D, Weinberg RA. Hallmarks of cancer: the next generation. Cell. 2011;144(5):646–674.`,
    `Hanahan D. Hallmarks of cancer: new dimensions. Cancer Discovery. 2022;12(1):31–46.`,
    `Knudson AG. Mutation and cancer: statistical study of retinoblastoma. Proceedings of the National Academy of Sciences of the USA. 1971;68(4):820–823.`,
    `Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.`,
    `Demetri GD, von Mehren M, Blanke CD, et al. Efficacy and safety of imatinib mesylate in advanced gastrointestinal stromal tumors. New England Journal of Medicine. 2002;347(7):472–480.`,
    `Joensuu H, Eriksson M, Sundby Hall K, et al. One vs three years of adjuvant imatinib for operable gastrointestinal stromal tumor: a randomized trial. JAMA. 2012;307(12):1265–1272.`,
    `Wells SA Jr, Asa SL, Dralle H, et al. Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma. Thyroid. 2015;25(6):567–610.`,
    `André T, Shiu KK, Kim TW, et al. Pembrolizumab in microsatellite-instability-high advanced colorectal cancer. New England Journal of Medicine. 2020;383(23):2207–2218.`,
    `Wolff AC, Hammond MEH, Allison KH, et al. Human epidermal growth factor receptor 2 testing in breast cancer: American Society of Clinical Oncology/College of American Pathologists clinical practice guideline focused update. Journal of Clinical Oncology. 2018;36(20):2105–2122.`,
    `Syngal S, Brand RE, Church JM, et al. ACG clinical guideline: genetic testing and management of hereditary gastrointestinal cancer syndromes. American Journal of Gastroenterology. 2015;110(2):223–262.`,
    `Blair VR, McLeod M, Carneiro F, et al. Hereditary diffuse gastric cancer: updated clinical practice guidelines. Lancet Oncology. 2020;21(8):e386–e397.`,
    `Huo D, Ikpatt F, Khramtsov A, et al. Population differences in breast cancer: survey in indigenous African women reveals over-representation of triple-negative breast cancer. Journal of Clinical Oncology. 2009;27(27):4515–4521.`,
    `Rosenberg H, Pollock N, Schiemann A, Bulger T, Stowell K. Malignant hyperthermia: a review. Orphanet Journal of Rare Diseases. 2015;10:93.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Wu YL, Tsuboi M, He J, et al. Osimertinib in resected EGFR-mutated non-small-cell lung cancer. New England Journal of Medicine. 2020;383(18):1711–1723.`,
    `Tie J, Cohen JD, Lahouel K, et al. Circulating tumor DNA analysis guiding adjuvant therapy in stage II colon cancer. New England Journal of Medicine. 2022;386(24):2261–2272.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Colon Cancer; Gastrointestinal Stromal Tumors. Current versions, available at nccn.org.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 19-year-old student presents with rectal bleeding. Colonoscopy shows more than 500 adenomatous polyps throughout the colon and rectum. His father died of colon cancer at 38 years. Mutation of which gene is most likely responsible?`,
      options: [
        `MUTYH`,
        `APC`,
        `MLH1`,
        `STK11`,
        `SMAD4`,
      ],
      correctAnswer: 1,
      explanation: `Hundreds to thousands of adenomas in a teenager with an affected parent and dominant inheritance is classic familial adenomatous polyposis caused by germline APC variants. MUTYH-associated polyposis also produces adenomas but is autosomal recessive, usually with tens to a few hundred polyps, and parents are usually unaffected. MLH1 causes Lynch syndrome with few adenomas. STK11 (Peutz–Jeghers) and SMAD4 (juvenile polyposis) cause hamartomatous, not adenomatous, polyps.`,
    },
    {
      id: 'q2',
      question: `A 55-year-old man has a sigmoid adenocarcinoma with multiple unresectable liver metastases. The oncologist is considering adding cetuximab to chemotherapy. Which investigation must be available before cetuximab is prescribed?`,
      options: [
        `Serum CEA level`,
        `BRAF V600E testing alone`,
        `HER2 immunohistochemistry`,
        `Extended RAS testing of KRAS and NRAS`,
        `PD-L1 immunohistochemistry`,
      ],
      correctAnswer: 3,
      explanation: `Cetuximab and panitumumab block EGFR, but a mutation in KRAS or NRAS keeps the downstream pathway switched on, so the drugs give no benefit and may harm. Extended RAS testing (KRAS and NRAS exons 2, 3 and 4) is the companion diagnostic. BRAF is also tested but cannot replace RAS testing. CEA is a monitoring marker, not predictive. HER2 is relevant in only a few percent, and PD-L1 does not guide treatment in colorectal cancer, where MMR status is used instead.`,
    },
    {
      id: 'q3',
      question: `A 60-year-old woman undergoes complete resection of a 9 cm gastric GIST with 12 mitoses per 5 mm squared. The capsule was intact. Mutation analysis shows a KIT exon 11 deletion. What is the most appropriate further management?`,
      options: [
        `Imatinib 400 mg orally daily for 3 years`,
        `Imatinib 400 mg orally daily for 1 year`,
        `Sunitinib as first-line adjuvant treatment`,
        `Observation with CT surveillance only`,
        `Adjuvant doxorubicin-based chemotherapy`,
      ],
      correctAnswer: 0,
      explanation: `A large gastric GIST with a high mitotic count is high risk. KIT exon 11 mutations are highly imatinib sensitive, and the SSG XVIII trial showed 3 years of adjuvant imatinib improved overall survival compared with 1 year. Observation alone wastes the benefit of adjuvant therapy in high-risk disease. Sunitinib is a second-line drug for imatinib-resistant disease. GIST is resistant to conventional cytotoxic chemotherapy such as doxorubicin.`,
    },
    {
      id: 'q4',
      question: `A 3-year-old girl is found on family screening to carry a germline RET mutation at codon 634; her mother had medullary thyroid cancer. Serum calcitonin is mildly raised and plasma metanephrines are normal. What is the most appropriate management?`,
      options: [
        `Observe until calcitonin exceeds the adult reference range`,
        `Defer thyroidectomy until she can consent at 16 years`,
        `Total thyroidectomy at or before 5 years of age`,
        `Thyroid lobectomy on the side of any nodule`,
        `Radioactive iodine ablation of the thyroid`,
      ],
      correctAnswer: 2,
      explanation: `Codon 634 is an ATA high-risk mutation, for which total thyroidectomy is recommended at or before 5 years, guided by calcitonin; a rising calcitonin argues for operating promptly. Phaeochromocytoma has been excluded. Waiting for adult levels or for consent allows cancer and nodal spread. Lobectomy is inadequate because medullary carcinoma arises from C cells throughout both lobes. Radioactive iodine is not taken up by C cells and has no role.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old man with colorectal liver metastases has responded well to chemotherapy plus bevacizumab and is now considered resectable. His last bevacizumab dose was 10 days ago. What is the most appropriate plan for timing of the hepatectomy?`,
      options: [
        `Proceed tomorrow because the response is good`,
        `Proceed once 14 days have passed since the last dose`,
        `Proceed after giving vitamin K to reverse the drug`,
        `Proceed after one week of fresh frozen plasma cover`,
        `Delay until at least 6 weeks have passed since the last dose`,
      ],
      correctAnswer: 4,
      explanation: `Bevacizumab, an anti-VEGF antibody with a half-life of about 20 days, impairs wound healing and increases bleeding and perforation. Labelling advises at least 28 days between the last dose and elective surgery, and many hepatobiliary surgeons wait 6–8 weeks before major resection. Operating now, or at 14 days, falls inside that window and risks wound and liver complications. Its effect is not reversed by vitamin K or fresh frozen plasma, because it is not an anticoagulant; only time allows the antibody to clear.`,
    },
    {
      id: 'q6',
      question: `A 14-month-old child has tumours in both eyes diagnosed as retinoblastoma. Which mechanism best explains bilateral, early-onset disease?`,
      options: [
        `An inherited inactivated RB1 allele with a somatic second hit in retinal cells`,
        `Two independent somatic RB1 mutations in a single retinal cell`,
        `Gain-of-function mutation in one RB1 allele`,
        `Amplification of the RB1 gene in retinal cells`,
        `Epigenetic activation of RB1 by promoter hypomethylation`,
      ],
      correctAnswer: 0,
      explanation: `Knudson's two-hit hypothesis: in hereditary retinoblastoma every retinal cell already carries one inactivated RB1 allele, so a single somatic hit in any cell produces a tumour, giving early, bilateral and multifocal disease. Two somatic hits in one cell explain sporadic unilateral, later disease. RB1 is a tumour suppressor, so gain of function or amplification would not cause cancer, and activation of the gene would restrain rather than promote growth.`,
    },
    {
      id: 'q7',
      question: `A core biopsy of a 3 cm breast cancer in a 46-year-old woman shows ER positive, PR positive and HER2 2+ on immunohistochemistry. What is the most appropriate next step regarding HER2 status?`,
      options: [
        `Treat as HER2 positive and start trastuzumab`,
        `Treat as HER2 negative and omit trastuzumab`,
        `Perform in situ hybridisation for HER2 amplification`,
        `Repeat HER2 testing on a fine-needle aspirate`,
        `Decide HER2 therapy on the Ki-67 index`,
      ],
      correctAnswer: 2,
      explanation: `HER2 2+ is equivocal under ASCO/CAP guidance and must be resolved by in situ hybridisation (FISH or a bright-field method) to determine whether the gene is amplified. Treating as positive exposes her to cost and cardiotoxicity without proven benefit; treating as negative may deny effective therapy. Fine-needle aspirate cytology is not validated for HER2 scoring. Ki-67 is a proliferation marker and does not predict response to trastuzumab.`,
    },
    {
      id: 'q8',
      question: `A mastectomy specimen for invasive carcinoma is removed on Friday evening and left unfixed in a dry container in theatre until Monday morning. Immunohistochemistry later shows ER negative and HER2 negative. What is the most likely explanation for a misleading result?`,
      options: [
        `The tumour has lost receptors because of neoadjuvant treatment`,
        `Excessive formalin concentration has amplified the signal`,
        `Tumour heterogeneity between the core biopsy and the specimen`,
        `Contamination with normal breast tissue during grossing`,
        `Prolonged cold ischaemia causing antigen degradation`,
      ],
      correctAnswer: 4,
      explanation: `Prolonged delay before fixation (cold ischaemia) degrades proteins and nucleic acids, producing false-negative ER, PR and HER2 results; ASCO/CAP guidance asks for fixation within 1 hour. There was no neoadjuvant treatment described. Formalin did not reach the tissue at all, and over-fixation would not amplify signal. Heterogeneity exists but is a less likely explanation than an obvious pre-analytical error, and normal tissue would, if anything, express ER.`,
    },
    {
      id: 'q9',
      question: `During a laparoscopic cholecystectomy under sevoflurane, a 24-year-old man develops a rapid rise in end-tidal carbon dioxide, tachycardia, masseter rigidity and a rising temperature despite increased ventilation. Volatile agent has been switched off. What is the most important specific treatment?`,
      options: [
        `Paracetamol 1 g intravenously`,
        `Dantrolene 2.5 mg/kg intravenously, repeated as needed`,
        `Oral dantrolene through a nasogastric tube`,
        `Neostigmine to reverse muscle rigidity`,
        `Propranolol to control the tachycardia`,
      ],
      correctAnswer: 1,
      explanation: `This is malignant hyperthermia, usually from an RYR1 variant causing uncontrolled calcium release from the sarcoplasmic reticulum. Intravenous dantrolene 2.5 mg/kg, repeated every few minutes until control, blocks this release and is the specific treatment, with hyperventilation, cooling and correction of hyperkalaemia. Paracetamol does not affect the hypermetabolic process. Oral dantrolene is too slow. Neostigmine does not affect contracture, and beta-blockade treats a symptom, not the cause.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old woman receiving pembrolizumab for melanoma undergoes inguinal lymph node dissection. On the first postoperative day she is hypotensive despite 3 litres of crystalloid, with sodium 126 mmol/L and potassium 5.9 mmol/L. There is no bleeding. What is the most appropriate immediate action?`,
      options: [
        `Return to theatre to look for occult bleeding`,
        `Start broad-spectrum antibiotics and wait for blood cultures`,
        `Give further fluid boluses and observe`,
        `Take blood for cortisol and give hydrocortisone 100 mg intravenously`,
        `Start levothyroxine for presumed hypothyroidism`,
      ],
      correctAnswer: 3,
      explanation: `Checkpoint inhibitors can cause immune-related adrenalitis or hypophysitis. Fluid-resistant hypotension with hyponatraemia after surgical stress strongly suggests adrenal crisis, and hyperkalaemia points to primary adrenal failure; hydrocortisone must be given immediately after drawing cortisol, without waiting for the result. Re-exploration is not indicated without evidence of bleeding. Antibiotics may be added if sepsis is suspected but do not treat the crisis. More fluid alone fails, and levothyroxine before steroid replacement can worsen adrenal crisis.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man has a resected stage II (T3 N0) colon cancer. Immunohistochemistry shows loss of MSH2 and MSH6 proteins. There are no high-risk pathological features. Which statement best guides his further management?`,
      options: [
        `He should receive single-agent capecitabine because MMR deficiency predicts chemotherapy benefit`,
        `He should have a completion total colectomy now`,
        `His prognosis is favourable, fluoropyrimidine alone gives little benefit, and he should be referred for germline testing`,
        `MSH2 loss is usually caused by promoter methylation and needs no further action`,
        `He should start pembrolizumab as adjuvant treatment`,
      ],
      correctAnswer: 2,
      explanation: `dMMR stage II colon cancer has a good prognosis and gains little benefit from fluoropyrimidine alone, so adjuvant chemotherapy is usually not given without other high-risk features. Loss of MSH2 and MSH6 is not explained by sporadic methylation, which affects MLH1, so Lynch syndrome must be considered and germline testing offered. Completion colectomy is not indicated after the event, though extended resection might have been discussed beforehand. Pembrolizumab is used for advanced, not early, dMMR disease.`,
    },
    {
      id: 'q12',
      question: `A 76-year-old woman has a caecal adenocarcinoma. Immunohistochemistry shows loss of MLH1 and PMS2 with retained MSH2 and MSH6, and she has no family history of cancer. What is the most appropriate next investigation?`,
      options: [
        `Tumour testing for BRAF V600E or MLH1 promoter hypermethylation`,
        `Immediate germline testing of her children`,
        `Germline testing of MSH2 and EPCAM`,
        `Repeat colonoscopy within 3 months`,
        `Serum CEA and CA 19-9 measurement`,
      ],
      correctAnswer: 0,
      explanation: `Combined loss of MLH1 and PMS2 in an elderly woman with a right-sided cancer is most often caused by sporadic MLH1 promoter hypermethylation, usually accompanied by BRAF V600E. Testing for these identifies sporadic disease and avoids unnecessary germline testing. If both are absent, germline MLH1 testing is indicated. Testing her children first is inappropriate before the index patient's status is known. MSH2 and EPCAM are relevant when MSH2 is lost. Tumour markers do not address the question.`,
    },
    {
      id: 'q13',
      question: `A 25-year-old Nigerian woman develops a keloid that extends well beyond the margins of an ear-piercing wound. Which molecular abnormality is most characteristic of keloid fibroblasts?`,
      options: [
        `Excessive matrix metalloproteinase activity degrading collagen`,
        `Deficient prolyl hydroxylase activity`,
        `Reduced fibroblast proliferation with increased apoptosis`,
        `Excess interleukin-10 production`,
        `Overproduction of and excessive response to TGF-beta1`,
      ],
      correctAnswer: 4,
      explanation: `Keloid fibroblasts overproduce collagen and show heightened TGF-beta1 production and receptor signalling through SMAD proteins, with reduced apoptosis, which explains growth beyond the wound margin. Excessive MMP activity characterises chronic non-healing wounds, the opposite problem. Deficient prolyl hydroxylase, as in scurvy, weakens collagen. Keloid fibroblasts proliferate more and die less, not the reverse. IL-10 is anti-inflammatory and anti-fibrotic, and is studied as a means of reducing scarring.`,
    },
    {
      id: 'q14',
      question: `A 34-year-old man with known G6PD deficiency develops cyanosis with a methaemoglobin level of 35% after topical benzocaine spray for endoscopy. Which treatment is most likely to be harmful in this patient?`,
      options: [
        `High-flow oxygen`,
        `Methylene blue 1–2 mg/kg intravenously`,
        `Ascorbic acid`,
        `Exchange transfusion if he deteriorates`,
        `Stopping further exposure to local anaesthetic sprays`,
      ],
      correctAnswer: 1,
      explanation: `Methylene blue reduces methaemoglobin through an NADPH-dependent pathway. In G6PD deficiency red cells cannot generate enough NADPH, so the drug is ineffective and, as an oxidant, can precipitate severe haemolysis; it is contraindicated. Oxygen supports delivery and is always appropriate. Ascorbic acid is a slower alternative reducing agent used when methylene blue cannot be given. Exchange transfusion is a rescue option for severe cases, and removing the trigger is essential.`,
    },
    {
      id: 'q15',
      question: `A 63-year-old woman undergoes lobectomy and lymph node dissection for a stage II lung adenocarcinoma. Tumour testing shows an EGFR exon 19 deletion. After standard adjuvant chemotherapy, which treatment has been shown to improve survival?`,
      options: [
        `Cetuximab`,
        `Bevacizumab`,
        `Crizotinib`,
        `Osimertinib`,
        `Olaparib`,
      ],
      correctAnswer: 3,
      explanation: `The ADAURA trial showed that adjuvant osimertinib, a third-generation EGFR tyrosine kinase inhibitor, improved disease-free and overall survival after complete resection of stage IB–IIIA EGFR-mutant non-small cell lung cancer. Cetuximab is an anti-EGFR antibody without benefit in EGFR-mutant lung cancer. Bevacizumab has no role in the adjuvant setting. Crizotinib targets ALK and ROS1 rearrangements, and olaparib targets homologous recombination deficiency such as BRCA mutations.`,
    },
    {
      id: 'q16',
      question: `After a 10-minute procedure under general anaesthesia with suxamethonium, a 30-year-old woman shows no spontaneous breathing 90 minutes later. A nerve stimulator shows no twitch response. Her brother had a similar problem after an operation. What is the most appropriate management?`,
      options: [
        `Give neostigmine to reverse the block`,
        `Give dantrolene 2.5 mg/kg intravenously`,
        `Give sugammadex 16 mg/kg intravenously`,
        `Extubate and observe in recovery`,
        `Continue sedation and ventilation until neuromuscular function recovers`,
      ],
      correctAnswer: 4,
      explanation: `Prolonged apnoea after suxamethonium with a family history indicates inherited butyrylcholinesterase deficiency, which prevents breakdown of the drug. The patient must be kept sedated and ventilated until the block wears off, often several hours, and the family tested. Neostigmine inhibits cholinesterase and may prolong or complicate the block. Sugammadex encapsulates rocuronium and vecuronium only. Dantrolene treats malignant hyperthermia. Extubating a paralysed patient is dangerous and risks awareness.`,
    },
    {
      id: 'q17',
      question: `A 62-year-old Nigerian farmer has a pigmented ulcerated lesion on the sole of the foot, confirmed on biopsy as melanoma. Compared with cutaneous melanoma in white populations, which molecular feature is more likely?`,
      options: [
        `A higher frequency of BRAF V600E mutation`,
        `A lower frequency of BRAF mutation and relatively more KIT alterations`,
        `Universal microsatellite instability`,
        `Frequent HER2 amplification`,
        `A characteristic COL1A1–PDGFB fusion`,
      ],
      correctAnswer: 1,
      explanation: `Acral melanoma, the predominant type in African patients, has fewer BRAF mutations than sun-exposed cutaneous melanoma and relatively more KIT mutations and copy number changes. This reduces the proportion eligible for BRAF inhibitors and makes KIT testing worth considering. Microsatellite instability is uncommon in melanoma. HER2 amplification is a feature of breast and gastric cancer. The COL1A1–PDGFB fusion defines dermatofibrosarcoma protuberans, not melanoma.`,
    },
    {
      id: 'q18',
      question: `Four weeks after curative resection of a stage III colon cancer, a 58-year-old man has a circulating tumour DNA assay that detects tumour-specific mutations. CT shows no residual disease. How should this result be interpreted?`,
      options: [
        `It indicates minimal residual disease and a high risk of recurrence`,
        `It is meaningless because CT shows no disease`,
        `It is most likely due to contamination by normal colonic DNA`,
        `It proves inherited Lynch syndrome`,
        `It indicates that adjuvant chemotherapy is unnecessary`,
      ],
      correctAnswer: 0,
      explanation: `Detectable ctDNA after curative surgery indicates microscopic residual disease below the resolution of imaging, and patients with detectable ctDNA have a much higher recurrence risk than those without. It supports, rather than removes, the case for adjuvant treatment. The assay looks for tumour-specific somatic mutations, so normal DNA does not produce a positive result. Somatic tumour mutations in plasma do not establish a germline syndrome, and CT is less sensitive.`,
    },
    {
      id: 'q19',
      question: `A 40-year-old man from a rural area of West Africa with chronic hepatitis B infection is diagnosed with hepatocellular carcinoma. His diet includes groundnuts stored in damp conditions. Which molecular finding in the tumour is characteristically linked to this dietary exposure?`,
      options: [
        `BRAF V600E mutation`,
        `KRAS codon 12 mutation`,
        `MYC translocation to chromosome 14`,
        `TP53 codon 249 mutation`,
        `APC truncating mutation`,
      ],
      correctAnswer: 3,
      explanation: `Aflatoxin B1, produced by Aspergillus species on improperly stored groundnuts and grains, forms DNA adducts that characteristically cause a G to T change at TP53 codon 249 (R249S). This mutation is frequent in HCC from high-exposure regions of West Africa and China and acts together with hepatitis B. BRAF V600E is typical of melanoma and papillary thyroid cancer, KRAS of pancreatic and colorectal cancer, MYC translocation of Burkitt lymphoma, and APC of colorectal neoplasia.`,
    },
    {
      id: 'q20',
      question: `A 5-year-old boy has adenotonsillectomy for obstructive sleep apnoea. He is discharged on codeine syrup at a standard weight-based dose and is found unresponsive the next morning with pinpoint pupils. Which inherited characteristic most likely explains this event?`,
      options: [
        `Butyrylcholinesterase deficiency`,
        `G6PD deficiency`,
        `CYP2D6 ultrarapid metaboliser status`,
        `DPYD deficiency`,
        `TPMT deficiency`,
      ],
      correctAnswer: 2,
      explanation: `Codeine is converted to morphine by the enzyme CYP2D6, and ultrarapid metabolisers carry extra functional gene copies and produce excessive morphine, causing respiratory depression; children with obstructive sleep apnoea after tonsillectomy are particularly vulnerable, and regulators advise against codeine in this group. Butyrylcholinesterase deficiency prolongs suxamethonium action. G6PD deficiency causes haemolysis. DPYD deficiency causes fluoropyrimidine toxicity, and TPMT deficiency causes thiopurine myelosuppression.`,
    },
    {
      id: 'q21',
      question: `A 54-year-old woman receives her first cycle of capecitabine after resection of a stage III colon cancer. Within 10 days she develops severe mucositis, profuse diarrhoea and a neutrophil count of 0.2 × 10⁹/L. Which inherited deficiency should be suspected?`,
      options: [
        `Dihydropyrimidine dehydrogenase (DPYD) deficiency`,
        `Thiopurine methyltransferase deficiency`,
        `Butyrylcholinesterase deficiency`,
        `CYP2D6 poor metaboliser status`,
        `UGT1A1 deficiency affecting oxaliplatin`,
      ],
      correctAnswer: 0,
      explanation: `Capecitabine is converted to 5-fluorouracil, which is inactivated mainly by dihydropyrimidine dehydrogenase. DPD deficiency causes accumulation and severe early toxicity; pre-treatment DPYD testing is now recommended in Europe, and the drug must be stopped or dose-reduced. TPMT affects thiopurines, butyrylcholinesterase affects suxamethonium, and CYP2D6 affects codeine and tamoxifen. UGT1A1 deficiency predisposes to irinotecan, not oxaliplatin, toxicity.`,
    },
    {
      id: 'q22',
      question: `A 68-year-old man taking ibrutinib for chronic lymphocytic leukaemia is listed for elective open inguinal hernia repair. Which perioperative plan is most appropriate?`,
      options: [
        `Continue ibrutinib and give tranexamic acid`,
        `Stop ibrutinib 6 weeks before surgery`,
        `Give vitamin K the night before surgery`,
        `Transfuse platelets routinely before incision`,
        `Withhold ibrutinib for about 3–7 days before and after surgery, after discussion with haematology`,
      ],
      correctAnswer: 4,
      explanation: `Ibrutinib inhibits Bruton tyrosine kinase, which also impairs platelet aggregation and causes bleeding. Labelling advises withholding it for at least 3–7 days before and after surgery, depending on the procedure, with haematology input. Six weeks is unnecessarily long and risks disease progression. Vitamin K corrects coagulation factor deficiency, not platelet dysfunction. Routine platelet transfusion is reserved for active bleeding, and continuing the drug with tranexamic acid exposes him to avoidable bleeding.`,
    },
    {
      id: 'q23',
      question: `A 28-year-old woman has ascites, weight loss and night sweats. Ascitic fluid is lymphocyte-predominant with a high protein. Xpert MTB/RIF on the fluid is negative. What is the most appropriate next step?`,
      options: [
        `Exclude tuberculosis and investigate for ovarian cancer only`,
        `Start antituberculous treatment without further tests`,
        `Obtain peritoneal biopsy for histology, culture and Xpert, as a negative fluid result does not exclude tuberculosis`,
        `Repeat Xpert on fluid placed in formalin`,
        `Treat empirically for spontaneous bacterial peritonitis`,
      ],
      correctAnswer: 2,
      explanation: `Peritoneal tuberculosis is paucibacillary, so Xpert on ascitic fluid has limited sensitivity and a negative result does not exclude it. Laparoscopic or image-guided peritoneal biopsy, sent fresh for culture and Xpert and in formalin for histology, gives the best yield and also detects carcinomatosis. Excluding tuberculosis on one negative test is unsafe. Empirical treatment without tissue may miss malignancy. Formalin destroys organisms and degrades DNA, and lymphocytic ascites does not suggest bacterial peritonitis.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old woman is found to carry a pathogenic germline CDH1 variant after her sister died of diffuse gastric cancer at 31 years. Her upper gastrointestinal endoscopy with multiple random biopsies is normal. What is the most appropriate recommendation?`,
      options: [
        `Reassure her because endoscopy and biopsies are normal`,
        `Offer risk-reducing total gastrectomy after counselling`,
        `Offer distal subtotal gastrectomy to preserve the cardia`,
        `Eradicate Helicobacter pylori and discharge her`,
        `Repeat endoscopy only if she develops dyspepsia`,
      ],
      correctAnswer: 1,
      explanation: `Hereditary diffuse gastric cancer arises as small foci of signet ring cells beneath intact mucosa anywhere in the stomach, which endoscopy and random biopsy frequently miss. International guidelines recommend risk-reducing total gastrectomy for most pathogenic CDH1 carriers, with confirmation of oesophageal mucosa at the proximal margin. A subtotal gastrectomy leaves at-risk mucosa, including the cardia. Reassurance, symptom-triggered endoscopy or Helicobacter eradication alone fail to address the high lifetime risk.`,
    },
    {
      id: 'q25',
      question: `A 49-year-old woman with HER2-positive breast cancer is about to start adjuvant trastuzumab after mastectomy. Which monitoring is most specifically required because of this drug?`,
      options: [
        `Serial liver function tests`,
        `Pure-tone audiometry`,
        `Pulmonary function tests`,
        `Baseline and periodic left ventricular ejection fraction assessment`,
        `Serial urinary protein measurement`,
      ],
      correctAnswer: 3,
      explanation: `HER2 signalling helps protect cardiac muscle, so trastuzumab can cause a usually reversible fall in left ventricular ejection fraction, especially after anthracyclines. Echocardiography or a MUGA scan is performed before and periodically during treatment, and the drug is interrupted for significant decline. Hepatotoxicity is not its main concern. Audiometry is used with cisplatin, pulmonary function tests with bleomycin, and urinary protein monitoring with bevacizumab.`,
    },
  ],
};

export default article;
