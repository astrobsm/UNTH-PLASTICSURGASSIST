import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Colorectal Surgery: Cancer, Diverticular Disease and Anorectal Conditions`,

  overview: `Colorectal and anal disease fills a large part of every general surgical clinic, theatre list and emergency take. The same patient who comes to the clinic with "piles" may have a low rectal cancer; the elderly woman with left iliac fossa pain may have a pericolic abscess or a perforated sigmoid tumour; the young man with a recurrent perianal discharge may have a complex fistula that a careless operation will turn into lifelong incontinence. The surgeon in training must therefore be able to take a focused history, perform a competent digital rectal examination and proctoscopy, choose the right investigation, and know the principles of the operations that treat these conditions.

Colorectal cancer is now the third commonest cancer in the world and the second commonest cause of cancer death. In Nigeria it was once regarded as rare, but hospital series from across the country, including Enugu, describe a steady rise in cases, a striking proportion of young patients, a predominance of rectal tumours and very late presentation, often after months of treatment for presumed haemorrhoids or dysentery. Diverticular disease, historically uncommon in Africa and famously linked by Denis Burkitt to the low-fibre Western diet, is increasingly seen in urban Nigerians. Haemorrhoids, anal fissure, anorectal abscess and fistula-in-ano remain among the commonest surgical problems at every level of care.

This lecture builds the subject in a logical order. It begins with the surgical anatomy of the colon, rectum and anal canal, because the lymphatic and fascial planes explain cancer operations and the sphincter anatomy explains fistula surgery. It then covers colorectal cancer in depth: epidemiology, the adenoma–carcinoma sequence and hereditary syndromes, screening, clinical presentation, investigation, TNM staging, the operations for colon and rectal cancer, neoadjuvant and adjuvant therapy, emergency presentations, metastatic disease and follow-up. Diverticular disease is treated next, with the Hinchey classification and the modern evidence that has changed management of both uncomplicated and perforated diverticulitis. The anorectal section covers haemorrhoids, fissure, anorectal sepsis and fistula-in-ano, rectal prolapse, pilonidal disease and anal cancer. The lecture closes with stomas, special groups and the realities of practice in a resource-limited setting. Throughout, the emphasis is on judgement: what to do first, what not to do, and why.`,

  learningObjectives: [
    `Describe the surgical anatomy of the colon, rectum and anal canal, including blood supply, lymphatic drainage, the mesorectal fascia and the anal sphincter complex, and relate it to colorectal operations`,
    `Explain the epidemiology, risk factors and molecular pathways of colorectal cancer, including the adenoma–carcinoma sequence, familial adenomatous polyposis and Lynch syndrome, and the pattern of disease seen in Nigeria`,
    `Plan the investigation and TNM staging of a patient with suspected colorectal cancer, and interpret colonoscopy, CT, pelvic MRI and CEA results`,
    `Outline the principles of curative resection for colon and rectal cancer, including total mesorectal excision, the indications for neoadjuvant therapy and adjuvant chemotherapy, and the management of malignant large bowel obstruction`,
    `Classify diverticular disease using the Hinchey and modified Hinchey systems and describe the evidence-based management of uncomplicated and complicated diverticulitis and diverticular bleeding`,
    `Diagnose and manage haemorrhoids, anal fissure, anorectal abscess and fistula-in-ano, applying the Goligher and Parks classifications and protecting continence`,
    `Recognise rectal prolapse, pilonidal disease and anal cancer, and state the principles of their treatment`,
    `Describe the types, siting, construction and complications of intestinal stomas, and adapt colorectal care to children, the elderly, pregnancy and resource-limited settings`,
  ],

  sections: [
    {
      title: `Surgical Anatomy of the Colon, Rectum and Anus`,
      content: `Colorectal operations are, at heart, anatomical operations. A cancer resection succeeds when the surgeon removes the bowel together with its lymphovascular pedicle inside an intact fascial envelope; a fistula operation succeeds when the surgeon knows exactly how much sphincter lies between the track and the skin. A working knowledge of the anatomy below is examined at every level.

The colon is about 1.5 m long. The caecum, ascending colon, hepatic flexure and proximal two thirds of the transverse colon are midgut derivatives supplied by the superior mesenteric artery; the distal transverse colon, splenic flexure, descending and sigmoid colon and rectum are hindgut derivatives supplied by the inferior mesenteric artery. The ascending and descending colon are retroperitoneal, fixed by a fusion fascia (Toldt's fascia) that is the avascular plane used for medial-to-lateral mobilisation. The transverse and sigmoid colon have their own mesentery and are mobile, which is why they are the sites of volvulus.`,
      subsections: [
        {
          title: `Blood supply and the watershed areas`,
          content: `- The ileocolic, right colic (inconstant) and middle colic arteries arise from the superior mesenteric artery.
- The inferior mesenteric artery gives the left colic artery, two to four sigmoid arteries and continues as the superior rectal artery.
- The marginal artery (of Drummond) links the two systems along the mesenteric border of the colon; it allows high ligation of the inferior mesenteric artery without colonic ischaemia in most patients.
- The splenic flexure (Griffiths' point) and the rectosigmoid junction (Sudeck's point) are watershed areas, vulnerable in ischaemic colitis and important when judging the blood supply of an anastomosis.
- The middle rectal arteries (from the internal iliac) are small and inconstant; the inferior rectal arteries (from the internal pudendal) supply the anal canal.
- Venous drainage follows the arteries into the portal system, explaining why the liver is the commonest site of haematogenous metastasis. The lower rectum and anal canal also drain into the systemic circulation through the middle and inferior rectal veins, so low rectal cancer can metastasise directly to the lung.`,
        },
        {
          title: `Lymphatic drainage and the mesentery`,
          content: `Lymph drains from epicolic nodes on the bowel wall, to paracolic nodes along the marginal artery, to intermediate nodes along the named vessels, and finally to central (apical) nodes at the origin of the superior or inferior mesenteric artery. This orderly pattern is the basis of oncological resection: the extent of a colectomy is decided by which vessels must be ligated at their origin to remove the regional nodes, not by the length of bowel. The rectum drains mainly upward along the superior rectal vessels to the inferior mesenteric nodes; low rectal tumours may also drain laterally along the middle rectal vessels to the internal iliac nodes, and anal canal tumours below the dentate line drain to the inguinal nodes.`,
        },
        {
          title: `The rectum and its fascial planes`,
          content: `The rectum is about 12–15 cm long, extending from the rectosigmoid junction (at the level of the sacral promontory, where the taeniae coli splay out) to the anorectal junction at the puborectalis sling. Rectal tumours are described by the distance of their lower edge from the anal verge on rigid sigmoidoscopy or MRI: low (up to 5 cm), mid (5–10 cm) and high (10–15 cm), although definitions vary between guidelines.

- The upper third of the rectum is covered by peritoneum anteriorly and laterally, the middle third anteriorly only, and the lower third is entirely extraperitoneal.
- The mesorectum is the fatty, lymphovascular tissue surrounding the rectum, thickest posteriorly, enclosed by the mesorectal (visceral) fascia. It contains the regional nodes of the rectum.
- The "holy plane" of Heald lies between the mesorectal fascia and the parietal presacral fascia. Dissection in this areolar plane removes the mesorectum intact and preserves the hypogastric nerves and pelvic plexus.
- Waldeyer's fascia (rectosacral fascia) must be divided sharply posteriorly; tearing it, or straying behind the presacral fascia, causes torrential presacral venous bleeding.
- Denonvilliers' fascia separates the rectum from the prostate and seminal vesicles in men and the rectovaginal septum in women.`,
        },
        {
          title: `The anal canal and sphincters`,
          content: `The surgical anal canal is about 4 cm long, from the anorectal ring to the anal verge. The dentate (pectinate) line lies about 2 cm from the verge and marks the junction of endoderm and ectoderm.

| Feature | Above the dentate line | Below the dentate line |
| --- | --- | --- |
| Epithelium | Columnar (with transitional zone) | Squamous (anoderm), then hair-bearing skin |
| Sensation | Autonomic, insensitive to pain | Somatic (inferior rectal nerve), very sensitive |
| Arterial supply | Superior rectal artery | Inferior rectal artery |
| Venous drainage | Portal (superior rectal vein) | Systemic (inferior rectal vein) |
| Lymph drainage | Inferior mesenteric and internal iliac nodes | Inguinal nodes |
| Disease example | Internal haemorrhoids, adenocarcinoma | External haemorrhoids, fissure, squamous carcinoma |

The anal glands open into the crypts at the dentate line; their ducts pass into or through the internal sphincter, which is why cryptoglandular infection produces intersphincteric abscesses and fistulae. The internal anal sphincter is the thickened continuation of the circular smooth muscle of the rectum and provides about 70–80% of resting pressure. The external anal sphincter is striated muscle under voluntary control, continuous above with puborectalis and the levator ani; it provides squeeze pressure. The anorectal angle maintained by puborectalis is a major contributor to continence. Any operation that divides sphincter muscle must take account of these structures, particularly anteriorly in women, where the external sphincter is short and may already be damaged by childbirth.`,
        },
      ],
    },
    {
      title: `Colorectal Cancer: Epidemiology and Risk Factors`,
      content: `Colorectal cancer (CRC) is a malignant epithelial tumour of the colon or rectum; more than 90% are adenocarcinomas. GLOBOCAN 2022 estimates put it third in incidence and second in mortality among cancers worldwide, with about 1.9 million new cases and over 900,000 deaths each year. Incidence is highest in high-income countries, but it is rising quickly in countries undergoing economic transition, including Nigeria, as diets, physical activity and body weight change.

Nigerian and other West African hospital series consistently describe a pattern that differs from the Western textbook picture. A relatively large proportion of patients are under 40 years of age; rectal and rectosigmoid tumours make up a high share of cases; mucinous and signet-ring histology has been reported more often than in Western series; and most patients present with locally advanced or metastatic disease. Delays arise because rectal bleeding is attributed to haemorrhoids, dysentery or typhoid, because patients first consult patent medicine vendors or traditional healers, and because colonoscopy and pathology services are concentrated in tertiary centres. These are hospital-based observations rather than population figures, and we should be careful not to quote precise national incidence rates that do not exist.`,
      subsections: [
        {
          title: `Risk factors`,
          content: `| Category | Factor | Comment |
| --- | --- | --- |
| Age | Rising incidence after 50 years | Early-onset CRC (under 50) is increasing worldwide |
| Diet | Red and processed meat, low fibre | Fibre, calcium and whole grains are protective |
| Lifestyle | Obesity, physical inactivity, smoking, alcohol | Modifiable; relevant to urban Nigerian populations |
| Polyps | Adenomas and sessile serrated lesions | Risk rises with size, number, villous change and dysplasia |
| Inflammatory bowel disease | Ulcerative colitis, Crohn's colitis | Risk rises with duration and extent; colitis surveillance needed |
| Family history | First-degree relative with CRC | Risk roughly doubles; higher if relative was young |
| Hereditary syndromes | FAP, Lynch syndrome, MUTYH, Peutz–Jeghers | About 5% of all CRC; suspect in the young |
| Other | Previous CRC, pelvic radiotherapy, acromegaly, ureterosigmoidostomy | Ureterosigmoidostomy carries a high long-term risk at the anastomosis |

Aspirin reduces CRC incidence in Lynch syndrome carriers (CAPP2 trial) and in some population studies, but its use for primary prevention in the general population is not recommended routinely because of bleeding risk.`,
        },
      ],
    },
    {
      title: `Pathogenesis, Polyps and Hereditary Syndromes`,
      content: `Most CRCs arise from a pre-existing benign polyp through an accumulation of genetic and epigenetic changes over 10–15 years. This long window is the reason screening and polypectomy reduce both incidence and mortality.`,
      subsections: [
        {
          title: `The three molecular pathways`,
          content: `- **Chromosomal instability (CIN) pathway**, about 70–85% of sporadic CRC. This is the classical adenoma–carcinoma sequence described by Fearon and Vogelstein: loss of APC (chromosome 5q) initiates the adenoma, KRAS activation drives growth, loss of 18q (SMAD4, DCC) and finally TP53 mutation accompany the transition to invasive carcinoma.
- **Microsatellite instability (MSI) pathway**, about 15% of sporadic CRC and almost all Lynch syndrome cancers. Defective DNA mismatch repair (MLH1, MSH2, MSH6, PMS2) produces many mutations in short repeat sequences. In sporadic cases MLH1 is usually silenced by promoter hypermethylation; in Lynch syndrome there is a germline mutation.
- **Serrated (CpG island methylator phenotype, CIMP) pathway**. Sessile serrated lesions, usually right-sided and flat, carry BRAF V600E mutations and widespread methylation; many become MSI-high cancers.

MSI-high (mismatch repair deficient, dMMR) tumours tend to be right-sided, mucinous, poorly differentiated with tumour-infiltrating lymphocytes, have a better stage-for-stage prognosis, gain little from fluorouracil alone and respond strikingly to immune checkpoint inhibitors. Every new CRC should now be tested for MMR status by immunohistochemistry or MSI testing, both to screen for Lynch syndrome and to guide treatment.`,
        },
        {
          title: `Colorectal polyps`,
          content: `| Type | Malignant potential | Key points |
| --- | --- | --- |
| Hyperplastic polyp | Negligible (small, distal) | Common in the rectosigmoid |
| Tubular adenoma | Low | Commonest adenoma; mostly tubular architecture |
| Tubulovillous adenoma | Intermediate | Mixed architecture |
| Villous adenoma | High | Often large, sessile, rectal; may cause mucus diarrhoea and hypokalaemia |
| Sessile serrated lesion | Significant | Flat, right-sided, easily missed; serrated pathway |
| Juvenile and hamartomatous polyp | Low if solitary | Commonest polyp in children; syndromic forms carry risk |
| Inflammatory pseudopolyp | None | Seen in colitis |

The risk of cancer in an adenoma increases with size (over 1 cm, and sharply over 2 cm), villous histology, high-grade dysplasia and number. A "malignant polyp" is one in which carcinoma has invaded through the muscularis mucosae into the submucosa (pT1). Whether endoscopic excision is enough depends on clear margins (more than 1 mm), well or moderately differentiated tumour, no lymphovascular invasion, no high-grade tumour budding and, for sessile lesions, shallow submucosal invasion (Kikuchi sm1). The Haggitt levels describe invasion in pedunculated polyps. Unfavourable features call for formal oncological resection because the risk of nodal metastasis may exceed 10%.`,
        },
        {
          title: `Hereditary colorectal cancer syndromes`,
          content: `| Feature | Familial adenomatous polyposis (FAP) | Lynch syndrome (HNPCC) |
| --- | --- | --- |
| Gene | APC (5q21), autosomal dominant | MLH1, MSH2, MSH6, PMS2, EPCAM; autosomal dominant |
| Polyps | Hundreds to thousands of adenomas (classically over 100) | Few adenomas, but accelerated progression |
| Cancer risk | Near 100% by about 40 years without surgery | High lifetime risk, varying by gene |
| Site | Throughout the colon and rectum | Predominantly right-sided |
| Extracolonic features | Duodenal and periampullary adenomas, desmoid tumours, osteomas, epidermoid cysts, CHRPE, thyroid cancer | Endometrial (commonest extracolonic), ovarian, gastric, small bowel, urothelial, pancreatic cancers |
| Surgery | Prophylactic restorative proctocolectomy with ileal pouch, or colectomy with ileorectal anastomosis if few rectal polyps | Colonoscopy every 1–2 years; extended colectomy may be chosen when cancer develops |

Attenuated FAP (fewer than 100 adenomas, later onset) and MUTYH-associated polyposis (autosomal recessive) are important variants. Gardner syndrome is FAP with prominent osteomas and soft tissue tumours; Turcot syndrome links polyposis with brain tumours. Peutz–Jeghers syndrome (STK11, mucocutaneous pigmentation, hamartomatous polyps, intussusception) and juvenile polyposis syndrome (SMAD4, BMPR1A) are hamartomatous syndromes with increased cancer risk.

The Amsterdam II criteria identify families likely to have Lynch syndrome: at least three relatives with a Lynch-associated cancer, one a first-degree relative of the other two; at least two successive generations affected; at least one diagnosed before 50 years; and FAP excluded. These criteria are insensitive, which is why universal tumour MMR testing has replaced them as the main screening method.

Once the colon and rectum have been dealt with, desmoid tumours and duodenal or periampullary cancer become the leading causes of death in FAP. Desmoids are often provoked by abdominal surgery, which influences the timing and choice of prophylactic operation, and duodenal surveillance (graded by the Spigelman classification) is lifelong.`,
        },
      ],
    },
    {
      title: `Screening and Surveillance`,
      content: `Screening aims to find early cancer and to remove adenomas before they become malignant. Randomised trials of guaiac faecal occult blood testing and flexible sigmoidoscopy have shown reductions in CRC mortality, and colonoscopy-based programmes are widely used. Many guidelines start average-risk screening at 50 years; the American Cancer Society (2018) and the US Preventive Services Task Force (2021) lowered the start to 45 years because of rising early-onset disease. Guidelines differ and should be applied to local resources.

| Test | Interval (average risk) | Advantages | Limitations |
| --- | --- | --- | --- |
| Faecal immunochemical test (FIT) | Every 1–2 years | Cheap, home-based, specific for human haemoglobin, no diet restriction | Positive test needs colonoscopy; misses many adenomas |
| Guaiac faecal occult blood test | Every 1–2 years | Cheap | Less sensitive; diet and drug interference |
| Colonoscopy | Every 10 years | Diagnostic and therapeutic; whole colon | Bowel preparation, sedation, perforation risk, operator dependent |
| Flexible sigmoidoscopy | Every 5 years | No full preparation | Misses proximal lesions |
| CT colonography | Every 5 years | Non-invasive, images whole colon | Radiation; no biopsy; flat lesions missed |

In Nigeria there is no national CRC screening programme. In practice, the most effective step a clinician can take is opportunistic: never ascribe rectal bleeding, change of bowel habit or iron deficiency anaemia in an adult to haemorrhoids or worms without examining the rectum and, where indicated, the whole colon. FIT-based screening of first-degree relatives of patients and of older adults is a realistic starting point in resource-limited settings.`,
      subsections: [
        {
          title: `High-risk surveillance`,
          content: `- **First-degree relative with CRC**: colonoscopy from about 40 years, or 10 years before the age at which the relative was diagnosed, repeated every 5 years in most guidelines.
- **Lynch syndrome**: colonoscopy every 1–2 years from 20–25 years (later for MSH6 and PMS2 carriers), and gynaecological counselling.
- **FAP**: flexible sigmoidoscopy or colonoscopy yearly from about 12–14 years, prophylactic surgery when polyps become numerous, usually in late adolescence, and upper gastrointestinal endoscopy from about 25 years.
- **Ulcerative colitis or Crohn's colitis**: surveillance colonoscopy with chromoendoscopy starting about 8 years after symptom onset, interval by risk; earlier and yearly with primary sclerosing cholangitis.
- **After polypectomy**: interval determined by number, size and histology of polyps removed; most guidelines now recommend surveillance only for high-risk findings.`,
        },
      ],
    },
    {
      title: `Clinical Features and Investigation of Colorectal Cancer`,
      content: `The presentation depends on the site of the tumour, the calibre of the bowel and the consistency of its contents.

| Site | Typical presentation | Reason |
| --- | --- | --- |
| Caecum and ascending colon | Iron deficiency anaemia, fatigue, right iliac fossa mass, weight loss; obstruction late | Wide lumen, liquid stool, occult bleeding |
| Transverse colon | Anaemia, mass, sometimes gastrocolic fistula | Mobile segment |
| Descending and sigmoid colon | Change in bowel habit, dark blood mixed with stool, colicky pain, large bowel obstruction | Narrow lumen, formed stool, annular tumours |
| Rectum | Bright red bleeding, mucus, tenesmus, sense of incomplete evacuation, early morning "spurious diarrhoea" | Mass in a sensitive reservoir |
| Advanced disease | Hepatomegaly, jaundice, ascites, Sister Mary Joseph nodule, fistula to bladder or vagina, Blumer's shelf | Metastatic and locally advanced spread |

About a fifth to a third of patients in Western series present as emergencies with obstruction, perforation or bleeding; in our setting the emergency proportion is often higher. Every patient with suspected CRC needs a full examination including the abdomen, liver, inguinal and supraclavicular nodes, and a digital rectal examination. Many rectal cancers are within reach of the examining finger: record the distance from the anal verge, the position (anterior, posterior, lateral), mobility or fixity, the circumference involved and the relationship to the anorectal ring. Proctoscopy and rigid sigmoidoscopy in the clinic allow biopsy at the first visit.`,
      subsections: [
        {
          title: `Investigations and their interpretation`,
          content: `- **Full blood count and iron studies**: microcytic anaemia with low ferritin suggests chronic blood loss. Unexplained iron deficiency anaemia in a man or a post-menopausal woman requires both upper endoscopy and colonoscopy.
- **Colonoscopy with biopsy**: the gold standard. It confirms histology, tattoos small lesions for later laparoscopic localisation, and excludes synchronous cancers (present in about 3–5%) and adenomas. If the colon cannot be completed because of an obstructing tumour, CT colonography or colonoscopy within a few months after resection is required.
- **CT colonography or double-contrast barium enema**: when colonoscopy is incomplete or unavailable. A barium enema showing an "apple core" stricture is still a useful finding in many hospitals, but biopsy is needed.
- **CT of chest, abdomen and pelvis with contrast**: the standard staging test for distant disease (liver, lung, peritoneum, nodes) and local complications.
- **MRI of the pelvis (high-resolution, rectal protocol)**: essential for rectal cancer. It defines the T stage, depth of extramural spread, the circumferential resection margin (CRM) threat (tumour within 1 mm of the mesorectal fascia), extramural venous invasion (EMVI), nodal disease, lateral pelvic nodes and sphincter involvement. It determines who needs neoadjuvant therapy.
- **Endorectal ultrasound**: more accurate than MRI for distinguishing T1 from T2 in early tumours considered for local excision.
- **Carcinoembryonic antigen (CEA)**: not a diagnostic or screening test, because it is raised in smokers, liver disease and other cancers. A preoperative value is a baseline; failure to normalise after resection suggests residual disease; a rising CEA during follow-up should prompt imaging for recurrence.
- **Liver MRI or PET-CT**: for characterising indeterminate liver lesions or before resection of metastases.
- **Liver function tests, renal function, albumin**: assess fitness and nutrition.
- **MMR immunohistochemistry, RAS and BRAF testing**: guide Lynch screening, prognosis and choice of biological therapy in metastatic disease.`,
        },
      ],
    },
    {
      title: `Staging and Pathology Reporting`,
      content: `The TNM system (AJCC 8th edition and UICC) has replaced the Dukes classification for treatment decisions, although Dukes stages are still widely understood and appear in examinations.`,
      subsections: [
        {
          title: `TNM classification (AJCC 8th edition)`,
          content: `| Category | Definition |
| --- | --- |
| Tis | Carcinoma in situ, intramucosal carcinoma (lamina propria, not through muscularis mucosae) |
| T1 | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades through muscularis propria into pericolorectal tissues |
| T4a | Penetrates the visceral peritoneum |
| T4b | Directly invades or adheres to other organs or structures |
| N1a | Metastasis in one regional node |
| N1b | Metastasis in two or three regional nodes |
| N1c | Tumour deposits in subserosa or mesentery without nodal metastasis |
| N2a | Metastasis in four to six regional nodes |
| N2b | Metastasis in seven or more regional nodes |
| M1a | Metastasis confined to one organ, without peritoneal disease |
| M1b | Metastasis in more than one organ |
| M1c | Peritoneal metastasis, with or without other organ involvement |`,
        },
        {
          title: `Stage groups and Dukes equivalents`,
          content: `| Stage | TNM | Dukes equivalent | Approximate 5-year survival |
| --- | --- | --- | --- |
| I | T1–T2, N0, M0 | A | Over 90% |
| IIA–IIC | T3–T4, N0, M0 | B | About 70–85% |
| IIIA–IIIC | Any T, N1–N2, M0 | C | About 45–80%, by T and N |
| IV | Any T, any N, M1 | D (added by Turnbull) | Under 15% overall; higher after resection of limited metastases |

Survival figures vary between series and are given as broad ranges. Nodal status is the single most powerful prognostic factor in non-metastatic disease, which is why at least 12 lymph nodes should be examined in a resection specimen; fewer nodes means the stage may be underestimated.`,
        },
        {
          title: `The pathology report`,
          content: `A complete report, which the surgeon should read and understand, includes:

- tumour type and grade (well, moderately or poorly differentiated; mucinous; signet-ring);
- depth of invasion (pT), number of nodes examined and involved (pN), tumour deposits;
- lymphovascular, perineural and extramural venous invasion, and tumour budding;
- proximal, distal and circumferential margins; for rectal cancer, the distance of tumour from the CRM (involved if 1 mm or less);
- quality of the mesorectum (complete, nearly complete or incomplete), graded by the pathologist and a direct measure of surgical quality;
- tumour regression grade after neoadjuvant therapy, with the prefix "y" (ypTNM);
- MMR status.

High-risk stage II features include T4 disease, fewer than 12 nodes examined, poor differentiation (in MMR-proficient tumours), lymphovascular or perineural invasion, presentation with obstruction or perforation, and a close or positive margin. These features influence the decision on adjuvant chemotherapy.`,
        },
      ],
    },
    {
      title: `Surgical Management of Colon Cancer`,
      content: `The aim of curative surgery is an R0 resection: removal of the tumour with clear margins together with its draining lymph nodes, by ligating the supplying vessels at their origin, with an adequate (at least 5 cm) margin of bowel on each side. Laparoscopic resection gives equivalent oncological outcomes to open surgery in experienced hands (COLOR, COST and CLASICC trials) with faster recovery, but open surgery remains standard in many Nigerian centres and gives excellent results when the principles are followed.`,
      subsections: [
        {
          title: `Choice of resection by tumour site`,
          content: `| Tumour site | Operation | Vessels ligated |
| --- | --- | --- |
| Caecum, ascending colon | Right hemicolectomy | Ileocolic, right colic, right branch of middle colic |
| Hepatic flexure, proximal transverse | Extended right hemicolectomy | As above plus middle colic trunk |
| Mid transverse colon | Extended right hemicolectomy (preferred) or transverse colectomy | Middle colic |
| Splenic flexure, descending colon | Left hemicolectomy or extended right hemicolectomy | Left colic, with or without inferior mesenteric artery |
| Sigmoid colon | Sigmoid colectomy or high anterior resection | Inferior mesenteric artery (high tie) or sigmoid branches |
| Synchronous tumours, Lynch syndrome, FAP | Subtotal or total colectomy, or proctocolectomy | As required |

Complete mesocolic excision (CME) with central vascular ligation extends the principle of total mesorectal excision to the colon: sharp dissection in the embryological plane keeps the mesocolon intact and maximises nodal yield. It may improve local control but carries risks around the superior mesenteric vessels and is not universally adopted.`,
        },
        {
          title: `Perioperative care and ERAS`,
          content: `- Assess and optimise: anaemia correction (intravenous iron or transfusion), nutrition, glycaemic control, cardiorespiratory reserve; the frail elderly patient benefits from a geriatric assessment.
- Counsel and consent, including the possibility of a stoma; site the stoma preoperatively with a stoma nurse where available.
- Enhanced recovery after surgery (ERAS): carbohydrate loading, avoidance of prolonged fasting, goal-directed fluids, opioid-sparing analgesia, early oral feeding and early mobilisation reduce length of stay without increasing complications.
- Mechanical bowel preparation combined with oral antibiotics before left-sided resections reduces surgical site infection and leak in large observational studies and some randomised trials, although trial results are not uniform and practice varies. Prophylactic intravenous antibiotics covering aerobes and anaerobes are given at induction.
- Venous thromboembolism prophylaxis with low-molecular-weight heparin, extended for 28 days after major cancer surgery in most guidelines.`,
        },
        {
          title: `Anastomotic leak`,
          content: `Anastomotic leak is the most feared complication of colorectal surgery, occurring in about 2–5% of colonic and up to 10–15% of low rectal anastomoses. Risk factors include male sex, low anastomosis, obesity, malnutrition, smoking, steroids, preoperative radiotherapy, emergency surgery, blood loss and technical problems with blood supply or tension.

It usually declares itself between the third and seventh postoperative days with fever, tachycardia, ileus, rising C-reactive protein, abdominal or pelvic pain, faeculent drain output or sepsis. A persistent tachycardia or a C-reactive protein that rises again after the third day should prompt CT with rectal or oral contrast rather than reassurance. Small contained leaks may be managed with antibiotics and radiological drainage; generalised peritonitis demands laparotomy, washout and usually takedown of the anastomosis with an end stoma, or diversion of a salvageable low anastomosis. A defunctioning loop ileostomy after low anterior resection reduces the rate of clinically significant leak and the need for re-operation, mainly by limiting the consequences of an anastomotic defect; it does not make a technically poor anastomosis safe.`,
        },
      ],
    },
    {
      title: `Rectal Cancer: Multimodal Management`,
      content: `Rectal cancer differs from colon cancer in three important ways: the confined pelvis makes clear margins difficult, local recurrence is a devastating and often incurable problem, and the operation threatens anal, urinary and sexual function. Management is planned by a multidisciplinary team using pelvic MRI.

Before the 1980s, local recurrence after rectal cancer surgery was commonly 20–40%. Heald introduced total mesorectal excision (TME), sharp dissection under direct vision in the plane outside the mesorectal fascia, removing the rectum and mesorectum as an intact package; local recurrence in his series fell to under 5%. TME is now the standard for mid and low rectal cancer. For upper rectal tumours, tumour-specific mesorectal excision (dividing the mesorectum at right angles at least 5 cm below the tumour) is adequate.`,
      subsections: [
        {
          title: `Operations for rectal cancer`,
          content: `| Operation | Indication | Key points |
| --- | --- | --- |
| Anterior resection (high or low) with TME | Upper and mid, and many low tumours where a clear distal margin leaves a functioning sphincter | Colorectal or coloanal anastomosis; defunctioning ileostomy for low anastomoses |
| Intersphincteric resection | Very low tumours not invading the external sphincter | Specialist operation; poorer function |
| Abdominoperineal resection (APR or APER) | Tumour involving the sphincters or levators, or when a clear margin would leave no sphincter | Permanent end colostomy; extralevator APR reduces positive margins and perforation |
| Hartmann's procedure | Elderly, frail or emergency cases where an anastomosis is unsafe | End colostomy, rectal stump closed |
| Local excision (transanal endoscopic microsurgery, TAMIS) | Selected T1 N0 tumours with favourable features, or palliation | Higher local recurrence than radical surgery; strict selection |
| Pelvic exenteration | Locally advanced or recurrent tumour invading pelvic organs | Specialist centres; R0 resection is the aim |

A distal bowel margin of 2 cm is traditional; 1 cm is accepted for low tumours, particularly after neoadjuvant therapy, because distal intramural spread beyond 1 cm is uncommon. The circumferential margin matters more than the distal margin. Low anterior resection syndrome (urgency, frequency, clustering and incontinence) affects many patients after sphincter-preserving surgery and must be discussed before operation. Pelvic autonomic nerve injury may cause urinary retention and erectile or ejaculatory dysfunction.`,
        },
        {
          title: `Neoadjuvant therapy`,
          content: `MRI identifies tumours at risk of local recurrence: T3 tumours with extramural spread beyond about 5 mm, T4 tumours, threatened or involved CRM, EMVI, and N2 or lateral nodal disease. For these patients, radiotherapy before surgery reduces local recurrence. The German CAO/ARO/AIO-94 trial showed that preoperative chemoradiotherapy produced lower local recurrence and less toxicity than postoperative chemoradiotherapy.

- **Short-course radiotherapy**: 25 Gy in five fractions over one week, followed by surgery within a week or after a delay of several weeks. Convenient and cheap; useful where radiotherapy capacity is limited.
- **Long-course chemoradiotherapy**: 45–50.4 Gy in 25–28 fractions with concurrent fluoropyrimidine (capecitabine or infusional 5-fluorouracil), surgery after 8–12 weeks. Preferred when downstaging is needed to clear a threatened margin.
- **Total neoadjuvant therapy (TNT)**: radiotherapy plus all the systemic chemotherapy before surgery. The RAPIDO trial (short-course radiotherapy then chemotherapy) showed less disease-related treatment failure and more complete responses, although longer follow-up showed more locoregional recurrence than standard chemoradiotherapy; PRODIGE 23 (neoadjuvant FOLFIRINOX before chemoradiotherapy) improved disease-free survival. TNT is increasingly standard for high-risk tumours, and the best sequence is still debated.

About 15–20% of patients have a pathological complete response after long-course chemoradiotherapy, and more after TNT. Patients with a clinical complete response on examination, endoscopy and MRI may be offered a "watch and wait" strategy with intensive surveillance; regrowth occurs in about a quarter to a third and is usually salvageable by surgery. In dMMR rectal cancer, immune checkpoint inhibitors have produced complete clinical responses in early studies, which may change practice.

Early tumours (T1–T2 N0 with clear margins on MRI) go straight to surgery. Upper rectal tumours behave more like colon cancer and seldom need radiotherapy unless the margin is threatened.`,
        },
      ],
    },
    {
      title: `Emergencies, Adjuvant Therapy, Metastases and Follow-up`,
      content: `In many Nigerian hospitals the first presentation of colorectal cancer is an emergency. The surgeon on call must make sound decisions at night, often without a colonoscopy, a histological diagnosis or a staging CT.`,
      subsections: [
        {
          title: `Malignant large bowel obstruction`,
          content: `The patient has colicky pain, distension, absolute constipation and late vomiting. Plain abdominal radiograph shows dilated colon with haustral markings; caecal diameter over 10–12 cm, with right iliac fossa tenderness, warns of impending perforation, especially with a competent ileocaecal valve (closed-loop obstruction). CT confirms the site and cause, distinguishes pseudo-obstruction and volvulus and stages the disease.

1. Resuscitate: intravenous fluids, correction of electrolytes, nasogastric decompression, urinary catheter, analgesia and antibiotics if perforation or ischaemia is suspected.
2. Exclude pseudo-obstruction (Ogilvie's syndrome) and sigmoid volvulus, which have different treatments; a water-soluble contrast enema or CT is useful.
3. Right-sided and transverse obstruction: right or extended right hemicolectomy with primary ileocolic anastomosis is usually safe.
4. Left-sided obstruction: options include Hartmann's procedure; resection with primary anastomosis, with or without on-table lavage and a defunctioning ileostomy, in a fit patient with a competent surgeon; a defunctioning loop colostomy followed by staged resection; or a self-expanding metal stent as a bridge to elective surgery or for palliation.
5. A perforated caecum or faecal peritonitis requires resection and, generally, an end stoma.

Stenting as a bridge to surgery reduces stoma rates but has not been shown to improve long-term survival, and stent perforation may worsen oncological outcome; it is reserved for selected patients where expertise exists.`,
        },
        {
          title: `Adjuvant chemotherapy`,
          content: `- **Stage III colon cancer**: adjuvant oxaliplatin-based chemotherapy reduces the risk of death. CAPOX (oxaliplatin 130 mg/m² intravenously on day 1 with capecitabine 1000 mg/m² orally twice daily on days 1–14, every 3 weeks) or FOLFOX is standard. The IDEA collaboration showed that 3 months of CAPOX is non-inferior to 6 months for low-risk stage III (T1–T3, N1), with much less oxaliplatin neuropathy; 6 months is preferred for high-risk disease (T4 or N2).
- **Stage II colon cancer**: not routinely given. It is considered for high-risk features in MMR-proficient tumours. dMMR stage II tumours have a good prognosis and do not benefit from fluoropyrimidine alone.
- **Rectal cancer**: practice varies; after neoadjuvant chemoradiotherapy, adjuvant chemotherapy is commonly given for ypN-positive disease, while TNT moves all chemotherapy before surgery.
- Chemotherapy is ideally started within 8 weeks of surgery. Dihydropyrimidine dehydrogenase (DPD) deficiency testing before fluoropyrimidines is recommended in some countries because of the risk of severe toxicity. Regimens and doses must follow the treating oncologist's protocol.`,
        },
        {
          title: `Metastatic disease`,
          content: `About 20–25% of patients have metastases at diagnosis, most often in the liver, and many more develop them later. Resection of isolated liver metastases with clear margins, leaving enough functioning liver, offers five-year survival in the region of 30–50% in selected series and is the only realistic chance of cure. Lung metastases may also be resected. Unresectable liver disease may become resectable after chemotherapy ("conversion therapy"). Selected peritoneal disease may be treated by cytoreductive surgery, with or without hyperthermic intraperitoneal chemotherapy, in specialist centres.

Systemic therapy uses fluoropyrimidines with oxaliplatin or irinotecan, plus a biological agent chosen on molecular profile: anti-EGFR antibodies (cetuximab, panitumumab) only for RAS wild-type tumours, preferably left-sided; bevacizumab irrespective of RAS; and immune checkpoint inhibitors (pembrolizumab) for dMMR or MSI-high tumours. In an asymptomatic patient with unresectable metastases, routine resection of the primary is not required; a symptomatic primary (bleeding, obstruction) is treated by resection, stent or stoma.`,
        },
        {
          title: `Follow-up after curative treatment`,
          content: `Most recurrences occur within 3 years. A common schedule is clinical review and CEA every 3–6 months for 2–3 years, then 6-monthly to 5 years; CT of chest, abdomen and pelvis every 6–12 months for 3–5 years; and colonoscopy at 1 year (or within 6 months if the colon was not cleared preoperatively), then at 3 and 5 years if normal. The FACS and other trials showed that intensive follow-up detects more resectable recurrences, although an overall survival benefit is uncertain. Follow-up should be tailored to whether the patient could undergo further surgery.`,
        },
      ],
    },
    {
      title: `Diverticular Disease`,
      content: `A diverticulum is an abnormal sac or pouch protruding from the wall of a hollow organ. Colonic diverticula are acquired pulsion (false) diverticula: mucosa and submucosa herniate through the muscularis propria at points of weakness where the vasa recta penetrate the circular muscle, between the mesenteric and antimesenteric taeniae. The terms are used as follows:

- **Diverticulosis**: the presence of diverticula, usually asymptomatic.
- **Diverticular disease**: symptomatic diverticula, such as chronic pain or bleeding.
- **Diverticulitis**: inflammation of a diverticulum, uncomplicated or complicated by abscess, perforation, fistula, obstruction or stricture.

In Western populations diverticulosis is present in over half of those over 70 years and is predominantly sigmoid. In Asian populations right-sided diverticula are common. Burkitt and Painter linked the disease to low dietary fibre: small hard stools require high segmental pressures to propel, causing muscular thickening (myochosis) and herniation. In Nigeria diverticular disease was long considered rare, but colonoscopy and barium studies in urban centres now detect it regularly, in keeping with dietary change. Other risk factors include obesity, physical inactivity, smoking, non-steroidal anti-inflammatory drugs, opioids and corticosteroids. Nuts, seeds and popcorn do not increase the risk of diverticulitis and need not be forbidden.`,
      subsections: [
        {
          title: `Clinical features and diagnosis`,
          content: `Acute diverticulitis classically presents with left iliac fossa pain, fever, tenderness and raised inflammatory markers; it has been called "left-sided appendicitis". A tender mass suggests phlegmon or abscess; generalised peritonitis suggests perforation. Urinary symptoms, pneumaturia or faecaluria suggest a colovesical fistula; passage of flatus or stool per vaginam, usually after hysterectomy, suggests colovaginal fistula.

CT of the abdomen and pelvis with intravenous contrast is the investigation of choice: it confirms the diagnosis, grades severity, shows abscesses suitable for drainage and identifies alternative diagnoses. Colonoscopy is avoided in the acute phase because of perforation risk but is performed after 6–8 weeks in complicated disease, or when the CT appearance raises concern for cancer, because a perforated sigmoid carcinoma can mimic diverticulitis exactly.

| Differential diagnosis | Distinguishing features |
| --- | --- |
| Sigmoid carcinoma | Older patient, weight loss, anaemia, shouldering stricture or nodes on CT; colonoscopy after recovery |
| Ischaemic colitis | Elderly vascular patient, bloody diarrhoea, splenic flexure involvement |
| Inflammatory bowel disease | Younger patient, chronic diarrhoea, extraintestinal features |
| Gynaecological disease | Ectopic pregnancy, ovarian torsion, tubo-ovarian abscess; pregnancy test and pelvic ultrasound |
| Appendicitis (redundant sigmoid or right-sided diverticulitis) | Right iliac fossa signs; CT distinguishes |
| Ureteric colic, pyelonephritis | Haematuria, loin pain, urinalysis and CT findings |`,
        },
        {
          title: `Hinchey and modified Hinchey classification`,
          content: `| Stage | Hinchey (1978) | Modified Hinchey (Wasvary) |
| --- | --- | --- |
| 0 | Not described | Mild clinical diverticulitis |
| I | Pericolic abscess or phlegmon | Ia: confined pericolic inflammation or phlegmon; Ib: pericolic or mesocolic abscess |
| II | Pelvic, intra-abdominal or retroperitoneal abscess | Distant pelvic or intra-abdominal abscess |
| III | Generalised purulent peritonitis | Generalised purulent peritonitis |
| IV | Generalised faecal peritonitis | Generalised faecal peritonitis |

The WSES (World Society of Emergency Surgery) CT-based classification is increasingly used and grades extraluminal air and abscess size, but the Hinchey system remains the common language in examinations.`,
        },
        {
          title: `Management of acute diverticulitis`,
          content: `- **Uncomplicated diverticulitis**: most patients can be managed as outpatients with oral fluids and analgesia if they can tolerate oral intake and are not immunosuppressed. The AVOD and DIABOLO randomised trials showed that antibiotics do not speed recovery or prevent complications in uncomplicated CT-confirmed diverticulitis; guidelines now support selective antibiotic use (for example in immunocompromised, septic or frail patients). Where antibiotics are used, a regimen covering Gram-negative organisms and anaerobes, such as amoxicillin-clavulanate or a cephalosporin with metronidazole, is appropriate.
- **Small abscess (under about 3–4 cm)**: intravenous antibiotics usually suffice.
- **Larger abscess**: CT- or ultrasound-guided percutaneous drainage plus antibiotics; surgery if drainage is not possible or the patient fails to improve.
- **Hinchey III (purulent peritonitis)**: resuscitation and surgery. Options are Hartmann's procedure; sigmoid resection with primary anastomosis and a defunctioning loop ileostomy; or, in selected cases, laparoscopic peritoneal lavage. Trials (DILALA, SCANDIV, the LOLA arm of LADIES) showed that lavage avoids a stoma in many patients but carries higher rates of persistent sepsis and reintervention, so it is not a default. The DIVERTI and LADIES (DIVA arm) trials suggested that primary anastomosis with ileostomy is safe in stable patients and results in more patients ultimately free of stoma.
- **Hinchey IV (faecal peritonitis)**: resection is mandatory; Hartmann's procedure is the usual choice, especially in unstable, elderly or immunosuppressed patients.

Reversal of Hartmann's procedure is a major operation; in many series only about half of patients ever have their stoma reversed, which is an argument for primary anastomosis with diversion when conditions allow.`,
        },
        {
          title: `Elective surgery, fistula, stricture and bleeding`,
          content: `The old rule that elective sigmoid colectomy should follow two attacks of diverticulitis has been abandoned. Recurrence after an uncomplicated episode is relatively low and most recurrences are not complicated. Elective resection is decided individually: persistent or frequently recurring symptoms affecting quality of life, complicated disease (abscess after drainage, fistula, stricture), immunosuppression, and inability to exclude cancer. Resection should include the whole sigmoid with the anastomosis made to the upper rectum, as anastomosis to the distal sigmoid increases recurrence.

- **Colovesical fistula**, the commonest diverticular fistula, more frequent in men: pneumaturia, faecaluria, recurrent urinary infection. CT shows air in the bladder. Treatment is sigmoid resection with closure or repair of the bladder defect.
- **Stricture**: causes large bowel obstruction and must be distinguished from cancer; resection is usual.
- **Diverticular bleeding**: sudden, painless, often large-volume, from a vasa recta at the neck of a diverticulum; about three quarters stop spontaneously. Resuscitate, exclude an upper gastrointestinal source in the haemodynamically unstable patient, and localise with CT angiography, then treat by colonoscopic clipping, mesenteric embolisation or, rarely, segmental colectomy. Blind subtotal colectomy is a last resort with high morbidity.`,
        },
      ],
    },
    {
      title: `Haemorrhoids`,
      content: `Haemorrhoids are vascular cushions of submucosal tissue, arteriovenous anastomoses and smooth muscle that contribute to anal continence. They become symptomatic ("piles") when they enlarge, bleed or prolapse, as their supporting connective tissue (Treitz's muscle) weakens. The main cushions lie in the left lateral, right anterior and right posterior positions (3, 7 and 11 o'clock with the patient in the lithotomy position). Risk factors include straining, constipation, low-fibre diet, pregnancy, prolonged sitting on the toilet and raised intra-abdominal pressure. Portal hypertension causes anorectal varices, which are a different entity.

In Nigerian practice the word "pile" is used by patients for almost any anal symptom, and self-treatment with herbal preparations and enemas is common. This is the single greatest reason why rectal cancer is missed: every patient presenting with "piles" must have a digital examination and proctoscopy, and those with risk features need endoscopy of the colon.`,
      subsections: [
        {
          title: `Classification (Goligher)`,
          content: `| Degree | Description | Usual treatment |
| --- | --- | --- |
| First | Bleed but do not prolapse | Diet, fibre, fluids, avoid straining; sclerotherapy or banding if persistent |
| Second | Prolapse on straining, reduce spontaneously | Rubber band ligation |
| Third | Prolapse, require manual reduction | Banding, haemorrhoidal artery ligation, or surgery |
| Fourth | Permanently prolapsed, irreducible | Excisional haemorrhoidectomy |

External haemorrhoids lie below the dentate line and are covered by sensitive anoderm. A thrombosed external haemorrhoid (perianal haematoma) presents as an acutely painful, tense blue lump at the anal margin; if seen within about 72 hours it may be excised under local anaesthesia, after which conservative treatment is preferred as pain is already resolving.`,
        },
        {
          title: `Treatment of haemorrhoids`,
          content: `- **Conservative**: dietary fibre (25–30 g a day) with adequate fluid, stool softeners, and avoiding straining or prolonged toilet sitting. Topical preparations give symptomatic relief only. Flavonoids are used widely but evidence is modest.
- **Injection sclerotherapy**: 5% phenol in almond oil, 3–5 mL injected into the submucosa above the pedicle, above the dentate line, for first and second degree bleeding piles. Injection too deep causes prostatitis or urethral injury in men.
- **Rubber band ligation**: the most effective outpatient treatment for second and third degree haemorrhoids. The band must be placed well above the dentate line, or the patient will have severe pain. Complications include pain, delayed bleeding about 5–14 days later when the banded tissue sloughs (patients on anticoagulants or antiplatelet drugs are at higher risk), and rarely pelvic sepsis (warning signs are increasing pain, fever and urinary retention).
- **Doppler-guided haemorrhoidal artery ligation with mucopexy (HAL-RAR)** and **stapled haemorrhoidopexy (PPH)**: less painful than excision but with higher recurrence; stapled procedures carry rare but serious complications (rectovaginal fistula, rectal perforation, chronic pain).
- **Excisional haemorrhoidectomy**: open (Milligan–Morgan) or closed (Ferguson); the most effective treatment for third and fourth degree and mixed haemorrhoids, at the cost of more postoperative pain. Bridges of skin and mucosa must be preserved between excised piles to prevent anal stenosis.

Complications of haemorrhoidectomy include pain, urinary retention, reactionary haemorrhage (within 24 hours) and secondary haemorrhage (7–10 days, often due to infection), faecal impaction, anal stenosis, skin tags and minor incontinence. Strangulated or thrombosed prolapsed internal haemorrhoids are managed with analgesia, ice, bed rest and stool softeners in most cases; emergency haemorrhoidectomy is safe in experienced hands but should not be undertaken lightly.`,
        },
      ],
    },
    {
      title: `Anal Fissure, Anorectal Sepsis and Fistula`,
      content: `These three conditions are among the commonest presentations in any surgical outpatient clinic, and they are all, to some extent, problems of the internal anal sphincter and the anal glands. The guiding rule is simple: cure the condition without damaging continence.`,
      subsections: [
        {
          title: `Anal fissure`,
          content: `An anal fissure is a longitudinal tear in the anoderm distal to the dentate line. It causes severe, sharp pain on defaecation lasting minutes to hours, often with bright red blood on the tissue paper. About 90% lie in the posterior midline, where blood supply to the anoderm is poorest; anterior fissures are uncommon in men but account for roughly a tenth to a quarter of fissures in women, particularly after childbirth. Hypertonia of the internal sphincter reduces anodermal blood flow and keeps the fissure ischaemic and unhealed.

- An **acute fissure** is a fresh, shallow tear present for less than about 6 weeks.
- A **chronic fissure** has indurated edges, exposed transverse fibres of internal sphincter in its base, a sentinel skin tag distally and a hypertrophied anal papilla proximally.
- An **atypical fissure**, which is lateral, multiple, painless, large or non-healing, suggests Crohn's disease, tuberculosis, HIV, syphilis, herpes or anal cancer and requires examination under anaesthesia with biopsy and appropriate tests.

Diagnosis is clinical: gentle parting of the buttocks shows the fissure. Digital examination and proctoscopy are often too painful and may be deferred.

Treatment steps:

1. Fibre, fluids, stool softeners and warm sitz baths; many acute fissures heal.
2. Chemical sphincterotomy for 6–8 weeks: glyceryl trinitrate ointment (0.2–0.4%) applied to the anal margin twice daily, or diltiazem 2% ointment twice daily. Headache is the main side effect of glyceryl trinitrate; diltiazem is better tolerated. Healing occurs in about half to two thirds of chronic fissures.
3. Botulinum toxin injection into the internal sphincter as a second-line option, with temporary flatus incontinence in some patients.
4. Lateral internal sphincterotomy, dividing the distal internal sphincter up to the height of the fissure (or the dentate line), heals over 90% of chronic fissures and is the gold standard for fissures that fail medical treatment. The risk of minor incontinence, mostly to flatus, must be explained; caution is needed in women, after childbirth, and in patients with existing weakness.

Manual anal dilatation (Lord's procedure) is no longer recommended because of unpredictable sphincter damage. In women with low resting pressure, fissurectomy or an anal advancement flap avoids sphincter division.`,
        },
        {
          title: `Anorectal abscess`,
          content: `Most anorectal abscesses are cryptoglandular: an infected anal gland in the intersphincteric space spreads in one of several directions. Other causes include Crohn's disease, tuberculosis, HIV infection, diabetes, malignancy, trauma and foreign bodies.

| Type | Approximate frequency | Clinical features |
| --- | --- | --- |
| Perianal | Commonest, about 60% | Tender, fluctuant swelling at the anal margin |
| Ischiorectal (ischioanal) | About 20–30% | Diffuse, brawny induration of the buttock, systemic upset; may be horseshoe |
| Intersphincteric | Less common | Severe pain with little to see outside; tender bulge on rectal examination |
| Supralevator | Rare | Pelvic pain, fever, urinary symptoms; often from pelvic disease |

The treatment of an anorectal abscess is prompt surgical drainage. Antibiotics alone are inadequate, and waiting for fluctuance allows spread, especially in diabetics. A cruciate or elliptical incision is made over the point of maximal fluctuance, close to the anal verge to keep any later fistula short, and the cavity is gently explored. Antibiotics are added for cellulitis, diabetes, immunosuppression, valvular heart disease or systemic sepsis. A probe should never be forced to look for an internal opening in acutely inflamed tissue, because false tracks are easily created. Necrotising soft tissue infection of the perineum (Fournier's gangrene) must be recognised early: pain out of proportion, crepitus, skin necrosis and systemic toxicity mandate urgent radical debridement. About a third to a half of patients develop a fistula after drainage of a cryptoglandular abscess.`,
        },
        {
          title: `Fistula-in-ano: anatomy and classification`,
          content: `A fistula-in-ano is an abnormal track connecting the anal canal (the internal opening, usually at the dentate line) to the perianal skin (the external opening). It is the chronic phase of cryptoglandular sepsis. The patient has intermittent discharge of pus, blood or mucus, perianal irritation and recurrent abscesses.

| Parks type | Approximate frequency | Course of the track |
| --- | --- | --- |
| Intersphincteric | About 45% | Through the internal sphincter and intersphincteric space to the skin |
| Transsphincteric | About 30% | Through both internal and external sphincters into the ischioanal fossa |
| Suprasphincteric | About 20% | Up the intersphincteric space, over puborectalis, down through the levator to the skin |
| Extrasphincteric | About 5% | From the rectum above the levators to the skin, outside the sphincters; often from pelvic disease, Crohn's or iatrogenic |

These proportions come from Parks' own tertiary referral series; in general practice suprasphincteric and extrasphincteric fistulae are much rarer (a few per cent), and intersphincteric and low transsphincteric tracks make up the great majority. Superficial (subcutaneous) fistulae that do not involve sphincter are also recognised. Fistulae are further described as **simple** (low intersphincteric or low transsphincteric crossing less than about a third of the external sphincter) or **complex** (high transsphincteric, suprasphincteric, extrasphincteric, horseshoe, anterior in women, recurrent, multiple tracks, or associated with Crohn's disease, radiation, tuberculosis or HIV, or pre-existing incontinence).

**Goodsall's rule**: with the patient in the lithotomy position and a transverse line drawn across the anus, an external opening anterior to the line usually leads to an internal opening by a short, straight radial track, while an opening posterior to the line usually curves to an internal opening in the posterior midline. The rule is least reliable for anterior openings more than 3 cm from the anal verge, which may curve back to the posterior midline.`,
        },
        {
          title: `Fistula-in-ano: assessment and treatment`,
          content: `Assessment includes the history (previous surgery, obstetric injury, continence), examination (external openings, a palpable cord, digital examination for an internal opening or induration) and proctoscopy. Pelvic MRI is the best imaging test for complex or recurrent fistulae, defining primary and secondary tracks and abscesses; endoanal ultrasound is an alternative. Examination under anaesthesia, with gentle probing, hydrogen peroxide or dilute methylene blue injection, remains the definitive assessment. Granulation tissue should be sent for histology and, in endemic settings, for tuberculosis testing.

| Procedure | Use | Comment |
| --- | --- | --- |
| Fistulotomy (laying open) | Simple, low fistulae | Highest cure rate; small continence risk |
| Fistulectomy | Superficial tracks | Larger wound than fistulotomy; no advantage in most cases |
| Loose (draining) seton | Complex fistulae, Crohn's disease, acute sepsis | Controls sepsis and preserves sphincter; bridge to definitive repair |
| Cutting seton | Selected high fistulae | Gradual division; incontinence rates are significant; falling out of favour |
| Ligation of intersphincteric fistula tract (LIFT) | Transsphincteric fistulae | Sphincter sparing; moderate success |
| Endorectal advancement flap | High and complex fistulae | Sphincter sparing; recurrence and wound problems |
| Fibrin glue, plug, laser, video-assisted treatment | Selected cases | Sphincter sparing, lower and variable cure rates |

The cardinal error is to lay open a high transsphincteric or suprasphincteric fistula, especially anteriorly in a woman, causing faecal incontinence that is far worse than the original disease. When in doubt, insert a loose seton and reassess, with MRI. Crohn's perianal fistulae are managed with setons combined with medical therapy (antibiotics, immunomodulators and anti-TNF agents) rather than aggressive surgery. Tuberculous fistulae respond to antituberculous chemotherapy plus appropriate drainage.`,
        },
      ],
    },
    {
      title: `Rectal Prolapse, Pilonidal Disease and Anal Cancer`,
      content: `These conditions are less common than haemorrhoids and fistulae but appear regularly in examinations and in the clinic, and each has a characteristic trap.`,
      subsections: [
        {
          title: `Rectal prolapse`,
          content: `Full-thickness rectal prolapse (procidentia) is circumferential protrusion of all layers of the rectal wall through the anus, showing concentric mucosal folds; mucosal prolapse shows radial folds and involves only mucosa. It is most common in elderly women, in whom it is associated with straining, pelvic floor weakness and faecal incontinence, and in young children, where it is usually mucosal, related to diarrhoea, malnutrition, worms or straining, and usually resolves with treatment of the cause. Cystic fibrosis should be considered in a child with recurrent prolapse. Incarceration and strangulation are uncommon emergencies; oedema may be reduced with sugar applied to the prolapse.

| Approach | Operations | Notes |
| --- | --- | --- |
| Abdominal | Suture rectopexy, laparoscopic ventral mesh rectopexy, resection rectopexy (Frykman–Goldberg) | Lower recurrence; better for fit patients |
| Perineal | Delorme's mucosal sleeve resection, Altemeier's perineal rectosigmoidectomy | Less physiological stress; higher recurrence; suited to frail elderly |
| Historical | Thiersch anal encirclement wire | Rarely used now |

The PROSPER trial found no clear difference in recurrence or quality of life between the main abdominal and perineal approaches, so choice depends on patient fitness and surgeon experience.`,
        },
        {
          title: `Pilonidal sinus disease`,
          content: `Pilonidal disease is an acquired condition in which loose hairs are drawn into midline pits in the natal cleft, causing a foreign-body reaction, chronic sinus and recurrent abscesses. It typically affects hirsute young men who sit for long periods. Acute abscesses are drained with an off-midline incision. Chronic disease may be treated by excision with healing by secondary intention, by midline closure (with higher wound breakdown), or by off-midline flap procedures such as the Karydakis flap, Bascom cleft lift or Limberg rhomboid flap, which flatten the cleft and lower recurrence. Hair removal and hygiene reduce recurrence. Off-midline closure is preferred over midline primary closure.`,
        },
        {
          title: `Anal cancer`,
          content: `Most anal cancers are squamous cell carcinomas related to human papillomavirus (types 16 and 18). Risk is greatly increased by HIV infection, receptive anal intercourse, immunosuppression after transplantation, smoking and cervical or vulval neoplasia; this matters in Nigeria, where HIV infection remains common. Anal intraepithelial neoplasia is the precursor. Presentation with bleeding, pain, a mass, pruritus or an "ulcerated pile" or "non-healing fissure" is typical, and inguinal nodes may be enlarged.

Biopsy confirms the diagnosis; MRI of the pelvis and CT stage the disease. The standard first treatment, since Nigro's work in the 1970s, is chemoradiotherapy with 5-fluorouracil and mitomycin C, not surgery; the ACT I and ACT II trials confirmed chemoradiotherapy as the standard. In ACT II, cisplatin was no better than mitomycin and maintenance chemotherapy added nothing; a commonly used regimen is about 50.4 Gy of radiotherapy with mitomycin C 12 mg/m² intravenously on the first day and 5-fluorouracil 1000 mg/m² a day by continuous infusion over days 1–4 and 29–32, although schedules (and capecitabine substitution) vary and the oncologist's protocol governs. Response is assessed clinically and by MRI at about 26 weeks, because tumours continue to regress for months after treatment. Abdominoperineal resection is reserved for persistent or recurrent disease after chemoradiotherapy (salvage), with a defunctioning colostomy sometimes needed first for incontinence or fistula. Small, well-differentiated tumours of the anal margin may be treated by local excision. Every chronic, atypical or non-healing anal lesion should be biopsied.`,
        },
        {
          title: `Faecal incontinence and other anal conditions`,
          content: `**Faecal incontinence** is the involuntary loss of liquid or solid stool (flatus incontinence alone is usually recorded separately). It is under-reported because of embarrassment and should be asked about directly, especially before any anal operation.

- **Causes**: obstetric anal sphincter injury (the commonest structural cause in women, including third and fourth degree tears and obstructed labour), previous anal surgery (sphincterotomy, fistulotomy, dilatation, haemorrhoidectomy), rectal prolapse, neurological disease (spinal injury, diabetes, multiple sclerosis), faecal impaction with overflow in the elderly, diarrhoeal states, low anterior resection syndrome and congenital anorectal malformations.
- **Assessment**: a severity score such as the Wexner (Cleveland Clinic) score, examination of the perineum and sphincter tone, and exclusion of impaction and colorectal neoplasia; endoanal ultrasound shows sphincter defects and anorectal manometry measures resting and squeeze pressures.
- **Treatment**: most patients improve with conservative measures (treat diarrhoea, loperamide, fibre, bowel habit training, pelvic floor exercises and biofeedback). Overlapping sphincteroplasty repairs a defined anterior defect, with good early results that fade over years. Sacral nerve stimulation is used where available. A colostomy is a legitimate and sometimes liberating choice for intractable incontinence.

**Anal warts (condylomata acuminata)** are caused by human papillomavirus, mostly types 6 and 11, and are common in people living with HIV. Small lesions respond to topical podophyllotoxin or imiquimod; extensive or intra-anal disease is treated by scissor excision or diathermy under anaesthesia, preserving skin bridges. Giant condyloma (Buschke–Löwenstein tumour) is locally aggressive and needs wide excision and biopsy to exclude carcinoma. Screen for other sexually transmitted infections, including HIV and syphilis.

**Pruritus ani** is usually secondary: poor or excessive hygiene, faecal soiling from haemorrhoids, fistula or minor incontinence, contact dermatitis from creams and soaps, infections (threadworm, candida, dermatophytes), dermatoses (psoriasis, lichen sclerosus) and occasionally neoplasia (Paget's disease, anal intraepithelial neoplasia). Treat the cause, keep the area clean and dry, stop topical irritants and biopsy persistent or atypical skin change.`,
        },
      ],
    },
    {
      title: `Stomas, Special Groups and Resource-limited Practice`,
      content: `A stoma is a surgically created opening of the bowel onto the skin of the abdominal wall. It may be temporary or permanent, end or loop, and its quality has more influence on a patient's daily life than most other aspects of colorectal surgery.`,
      subsections: [
        {
          title: `Types and construction of stomas`,
          content: `| Feature | Ileostomy | Colostomy |
| --- | --- | --- |
| Usual site | Right iliac fossa | Left iliac fossa (sigmoid or descending colon) |
| Output | Liquid to porridge-like, 500–1000 mL a day once adapted | Formed stool, once or twice a day |
| Construction | Spouted 2–3 cm to keep corrosive effluent off the skin (Brooke technique) | Flush or slightly raised, about 0.5–1 cm |
| Common uses | Protection of low anastomosis, colitis, FAP, emergency subtotal colectomy | Hartmann's procedure, APR, distal obstruction, perineal sepsis or injury |
| Specific problems | Dehydration, high output, skin excoriation, renal stones | Parastomal hernia, prolapse, constipation |

Preoperative siting by a trained nurse or the surgeon is essential, with the patient sitting, standing and lying: the stoma should be within the rectus sheath, visible to the patient, away from skin creases, scars, the umbilicus, bony prominences and the belt line, and positioned to suit clothing and religious practice. In our setting, counselling must address the cost and supply of appliances, community stigma, prayer and ablution practices, and marital concerns, all of which strongly influence acceptance.`,
        },
        {
          title: `Stoma complications`,
          content: `- **Early**: ischaemia and necrosis (inspect daily; necrosis below the fascia requires revision), retraction, mucocutaneous separation, high output and dehydration, skin excoriation, obstruction.
- **Late**: parastomal hernia (the commonest late complication, especially after colostomy; prophylactic mesh is used in some centres), prolapse, stenosis, retraction, parastomal varices in portal hypertension, recurrence of disease at the stoma.
- **High-output stoma**: output above about 1.5–2 L a day causes dehydration, sodium and magnesium depletion and acute kidney injury. Management includes restriction of hypotonic oral fluids, oral rehydration solution with a high sodium content, loperamide taken before meals and, if needed, codeine or proton pump inhibitors, with monitoring of electrolytes.
- **Reversal**: loop ileostomy closure is usually performed after confirmation of anastomotic integrity with a contrast study or endoscopy, often 8–12 weeks after surgery or after adjuvant chemotherapy. Reversal of Hartmann's procedure is a major operation with appreciable morbidity.`,
        },
        {
          title: `Special groups`,
          content: `- **Young adults**: early-onset CRC is common in Nigerian practice and frequently presents late. Rectal bleeding in a young adult is not always haemorrhoids. Consider hereditary syndromes, test MMR status and take a family history.
- **Children**: rectal bleeding in a child is most often due to a juvenile polyp, anal fissure, infectious colitis or Meckel's diverticulum; juvenile polyps may autoamputate or be removed endoscopically. Multiple polyps raise the possibility of juvenile polyposis or Peutz–Jeghers syndrome. Perianal abscess and fistula in infants, mostly boys, often settle with simple drainage. CRC in children is rare but often mucinous and advanced.
- **Pregnancy**: haemorrhoids and fissures are very common, especially in the third trimester and post partum, and are managed conservatively. Colorectal cancer in pregnancy is rare and usually diagnosed late because symptoms are attributed to pregnancy; flexible sigmoidoscopy, colonoscopy and MRI without gadolinium can be used. Management is planned by the multidisciplinary team according to gestation and stage.
- **The elderly**: frailty, cognition and comorbidity predict outcome better than age alone. Emergency surgery in the elderly carries high mortality; a careful discussion of goals of care and options such as stenting, Hartmann's procedure or a defunctioning stoma is appropriate.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `- Make the diagnosis early with simple tools: digital rectal examination, proctoscopy and rigid sigmoidoscopy with biopsy in the clinic. A large proportion of colorectal cancers in our patients are within reach of the finger.
- When colonoscopy is unavailable, barium enema or CT colonography can image the colon; an intraoperative examination of the whole colon is mandatory at resection.
- Pelvic MRI may be expensive or delayed; when it is unavailable, careful examination under anaesthesia and CT help decide whether a rectal tumour is resectable, but referral for MRI should be pursued for curative cases.
- Short-course radiotherapy (25 Gy in five fractions) uses less machine time and fewer patient visits than long-course chemoradiotherapy, a practical advantage where radiotherapy capacity is limited and patients travel long distances.
- Oral capecitabine avoids the infusion pumps and central lines needed for infusional fluorouracil, but cost and drug supply often limit adjuvant treatment; involve the oncology team and social welfare early.
- Avoid unnecessary permanent stomas, as appliances are costly and may be difficult to obtain; where stomas are needed, teach patients improvised but hygienic appliance care.
- Strong surgical principles (correct planes, high vascular ligation, adequate margins, tension-free well-vascularised anastomoses, and careful judgement about when to avoid an anastomosis) are not dependent on expensive technology.
- Keep accurate records and contribute to hospital and regional cancer registries, because reliable local data on colorectal cancer remain scarce.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Colorectal cancer is the third commonest cancer and the second commonest cause of cancer death worldwide; Nigerian hospital series show many young patients, a high proportion of rectal tumours and late presentation.`,
    `Most colorectal cancers develop from adenomas through the chromosomal instability pathway (APC, KRAS, SMAD4, TP53); about 15% are mismatch repair deficient, and all new cancers should be tested for MMR status.`,
    `Rectal bleeding, change in bowel habit or iron deficiency anaemia in an adult must never be ascribed to haemorrhoids without digital rectal examination, proctoscopy and, where indicated, colonoscopy.`,
    `Colonoscopy with biopsy is the diagnostic standard; CT of chest, abdomen and pelvis stages distant disease, and high-resolution pelvic MRI defines rectal tumour stage, CRM threat and EMVI.`,
    `Lymph node status is the strongest prognostic factor in non-metastatic disease, and at least 12 nodes should be examined in a resection specimen.`,
    `Colon cancer resection removes the bowel with its lymphovascular pedicle, ligating vessels at their origin with adequate margins; total mesorectal excision is the standard for mid and low rectal cancer.`,
    `Neoadjuvant radiotherapy or chemoradiotherapy reduces local recurrence in MRI-defined high-risk rectal cancer; total neoadjuvant therapy and watch and wait for complete clinical responders are modern developments.`,
    `Adjuvant oxaliplatin-based chemotherapy is standard for stage III colon cancer; 3 months of CAPOX is sufficient for low-risk stage III disease.`,
    `Uncomplicated diverticulitis may be managed without antibiotics in immunocompetent patients; larger abscesses are drained percutaneously, and purulent or faecal peritonitis requires surgery.`,
    `Rubber band ligation is the most effective outpatient treatment for second and third degree haemorrhoids; excisional haemorrhoidectomy is reserved for large, prolapsed or mixed haemorrhoids.`,
    `A chronic posterior anal fissure is treated first with chemical sphincterotomy; lateral internal sphincterotomy heals over 90% but carries a risk of minor incontinence, and atypical fissures must be biopsied.`,
    `Anorectal abscesses require prompt drainage, not antibiotics alone; high or complex fistulae should not be laid open, and a loose seton protects continence while the anatomy is defined.`,
    `Anal squamous cell carcinoma is treated first with chemoradiotherapy (5-fluorouracil and mitomycin C); abdominoperineal resection is reserved for salvage.`,
  ],

  examTips: [
    `When asked about the right versus left colon cancer presentation, contrast anaemia and a mass (right) with altered bowel habit and obstruction (left), and explain why in terms of lumen size and stool consistency.`,
    `Learn the TNM definitions for T1–T4b and N1a–N2b, the stage groups, and their Dukes equivalents; examiners frequently ask candidates to stage a described pathology report.`,
    `In a viva on rectal cancer, always mention pelvic MRI, the circumferential resection margin, the multidisciplinary team, total mesorectal excision and the indications for neoadjuvant therapy.`,
    `Know the Hinchey classification by heart and be able to state the management of each stage, including the evidence on laparoscopic lavage and primary anastomosis with ileostomy.`,
    `For fistula-in-ano, state the Parks classification, Goodsall's rule and its exception, and the principle that continence takes priority over cure; examiners look for the words "loose seton" and "MRI" for complex disease.`,
    `In the clinical examination, always offer a digital rectal examination and proctoscopy in any patient with a colorectal or anal complaint, and describe a rectal mass by distance from the verge, position, mobility and circumference.`,
    `Remember the dentate line table: epithelium, nerve supply, arterial supply, venous and lymphatic drainage above and below the line, and the diseases on each side.`,
  ],

  clinicalPearls: [
    `The commonest cause of a missed rectal cancer in our practice is a diagnosis of "piles" made without a finger in the rectum; examine every patient, whatever their age.`,
    `A rising C-reactive protein or an unexplained tachycardia after the third postoperative day is an anastomotic leak until CT proves otherwise; early recognition saves lives.`,
    `A perforated sigmoid carcinoma can look identical to diverticulitis on CT, so always arrange colonoscopy after recovery from complicated diverticulitis.`,
    `A tender, dilated caecum over about 10–12 cm in large bowel obstruction is a sign of impending perforation and calls for urgent decompression.`,
    `In anorectal sepsis, the patient with severe anal pain, fever and little to see externally often has an intersphincteric or supralevator abscess; examine under anaesthesia rather than send them home with analgesics.`,
    `A lateral, painless or non-healing fissure is not an ordinary fissure; think of Crohn's disease, tuberculosis, HIV, syphilis and anal cancer, and biopsy it.`,
    `Mark the stoma site before every elective operation that might need one, and before emergency surgery when the patient can still sit up; a badly sited stoma leaks for life.`,
    `Rubber bands placed at or below the dentate line cause intense pain; if the patient feels the band application, remove it and reposition higher.`,
  ],

  commonMistakes: [
    `Treating rectal bleeding as haemorrhoids, dysentery or typhoid for months without examination, so that an operable rectal cancer becomes a fixed pelvic mass.`,
    `Using CEA as a diagnostic or screening test; it is a baseline and a follow-up marker, and a normal value does not exclude cancer.`,
    `Operating on a low rectal cancer without pelvic MRI and multidisciplinary discussion, missing a threatened margin that neoadjuvant therapy would have treated.`,
    `Performing blunt, "manual" rectal mobilisation outside the correct plane, tearing the mesorectum or the presacral veins and leaving tumour in the pelvis.`,
    `Prescribing antibiotics alone for an anorectal abscess and waiting for fluctuance, allowing spread into the ischioanal fossa or necrotising infection.`,
    `Laying open a high transsphincteric or anterior fistula in a woman, causing faecal incontinence; when uncertain, a loose seton is the safe choice.`,
    `Recommending elective sigmoid colectomy simply because a patient has had two attacks of uncomplicated diverticulitis, rather than deciding individually.`,
    `Excising haemorrhoids without preserving skin and mucosal bridges, which leads to anal stenosis.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Steele SR, Hull TL, Hyman N, Maykel JA, Read TE, Whitlow CB (eds). The ASCRS Textbook of Colon and Rectal Surgery. 4th ed. Cham: Springer; 2022.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
    `Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.`,
    `Heald RJ, Ryall RD. Recurrence and survival after total mesorectal excision for rectal cancer. Lancet. 1986;1(8496):1479–1482.`,
    `Sauer R, Becker H, Hohenberger W, et al. Preoperative versus postoperative chemoradiotherapy for rectal cancer. N Engl J Med. 2004;351(17):1731–1740.`,
    `Bahadoer RR, Dijkstra EA, van Etten B, et al. Short-course radiotherapy followed by chemotherapy before total mesorectal excision (TME) versus preoperative chemoradiotherapy, TME, and optional adjuvant chemotherapy in locally advanced rectal cancer (RAPIDO): a randomised, open-label, phase 3 trial. Lancet Oncol. 2021;22(1):29–42.`,
    `Grothey A, Sobrero AF, Shields AF, et al. Duration of adjuvant chemotherapy for stage III colon cancer. N Engl J Med. 2018;378(13):1177–1188.`,
    `Glynne-Jones R, Wyrwicz L, Tiret E, et al. Rectal cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2017;28(suppl 4):iv22–iv40.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Colon Cancer and Rectal Cancer. Plymouth Meeting, PA: NCCN; updated regularly.`,
    `Hinchey EJ, Schaal PG, Richards GK. Treatment of perforated diverticular disease of the colon. Adv Surg. 1978;12:85–109.`,
    `Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the treatment of left-sided colonic diverticulitis. Dis Colon Rectum. 2020;63(6):728–747.`,
    `Parks AG, Gordon PH, Hardcastle JD. A classification of fistula-in-ano. Br J Surg. 1976;63(1):1–12.`,
    `Nigro ND, Vaitkevicius VK, Considine B. Combined therapy for cancer of the anal canal: a preliminary report. Dis Colon Rectum. 1974;17(3):354–356.`,
    `James RD, Glynne-Jones R, Meadows HM, et al. Mitomycin or cisplatin chemoradiation with or without maintenance chemotherapy for treatment of squamous-cell carcinoma of the anus (ACT II): a randomised, phase 3, open-label, 2 x 2 factorial trial. Lancet Oncol. 2013;14(6):516–524.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old trader presents with six months of rectal bleeding and mucus, treated by a chemist with haemorrhoid suppositories. He has lost 6 kg. Digital rectal examination reveals a hard, ulcerated, mobile mass, its lower edge 6 cm from the anal verge. What is the most appropriate next step?`,
      options: [
        `Rubber band ligation of the haemorrhoids and review in six weeks`,
        `Stool microscopy for amoebiasis and a course of metronidazole`,
        `Rigid sigmoidoscopy and biopsy, followed by colonoscopy and staging`,
        `Immediate abdominoperineal resection`,
        `Serum CEA, and colonoscopy only if it is raised`,
      ],
      correctAnswer: 2,
      explanation: `A hard ulcerated rectal mass with weight loss is rectal cancer until proven otherwise, whatever the patient's age; early-onset disease is common in Nigerian practice. Histological confirmation by biopsy, completion colonoscopy to exclude synchronous lesions, and staging with CT and pelvic MRI come before any treatment. Banding treats haemorrhoids and would delay diagnosis. Amoebiasis may mimic cancer but does not explain a hard mass. Surgery without histology and staging is wrong, and CEA is neither sensitive nor specific enough to decide whether to perform colonoscopy.`,
    },
    {
      id: 'q2',
      question: `A 26-year-old woman is referred because her father died of colon cancer aged 45 and her sister had endometrial cancer at 41. Her paternal uncle had colon cancer at 52. Colonoscopy shows a single 8 mm adenoma in the ascending colon. Which genetic abnormality is most likely in this family?`,
      options: [
        `A germline mutation in a DNA mismatch repair gene such as MLH1 or MSH2`,
        `A germline APC mutation on chromosome 5q`,
        `Biallelic MUTYH mutations`,
        `A germline STK11 mutation`,
        `Somatic BRAF V600E mutation with MLH1 promoter methylation`,
      ],
      correctAnswer: 0,
      explanation: `This family meets the Amsterdam II criteria: three relatives with Lynch-associated cancers (colon and endometrium) across two generations, one diagnosed before 50 years, with few polyps. Lynch syndrome is caused by germline mismatch repair gene mutations. APC mutations cause FAP with hundreds of adenomas. MUTYH polyposis is recessive with multiple adenomas. STK11 causes Peutz–Jeghers syndrome with hamartomas and pigmentation. BRAF mutation with MLH1 methylation indicates sporadic MSI-high cancer, not an inherited syndrome.`,
    },
    {
      id: 'q3',
      question: `A right hemicolectomy specimen shows a moderately differentiated adenocarcinoma invading through the muscularis propria into the pericolic fat without breaching the peritoneal surface. Three of 18 lymph nodes contain metastases. CT shows no distant disease. What is the stage?`,
      options: [
        `Stage IIA (T3 N0 M0)`,
        `Stage IIB (T4a N0 M0)`,
        `Stage I (T2 N1 M0)`,
        `Stage IV (T3 N1 M1a)`,
        `Stage IIIB (T3 N1b M0)`,
      ],
      correctAnswer: 4,
      explanation: `Invasion through the muscularis propria into pericolic tissue is T3; it becomes T4a only when the visceral peritoneum is penetrated. Two or three involved nodes is N1b. With no metastases this is T3 N1b M0, stage IIIB, Dukes C. Any nodal involvement excludes stage I and II. Stage IV requires distant metastasis, which CT excluded. Eighteen nodes examined meets the minimum of 12, so the staging is reliable, and adjuvant oxaliplatin-based chemotherapy would be recommended.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man with a rectal adenocarcinoma 7 cm from the anal verge has pelvic MRI showing a T3 tumour with extramural spread of 8 mm, extramural venous invasion and tumour 0.5 mm from the mesorectal fascia. CT shows no metastases. What is the best initial treatment?`,
      options: [
        `Immediate low anterior resection with total mesorectal excision`,
        `Neoadjuvant chemoradiotherapy or total neoadjuvant therapy, then reassessment for TME surgery`,
        `Transanal endoscopic local excision`,
        `Palliative chemotherapy alone`,
        `Defunctioning colostomy and best supportive care`,
      ],
      correctAnswer: 1,
      explanation: `The tumour threatens the circumferential resection margin (within 1 mm of the mesorectal fascia) and has extramural venous invasion, both high-risk MRI features. Neoadjuvant long-course chemoradiotherapy or total neoadjuvant therapy downstages the tumour and reduces local recurrence before TME. Immediate surgery risks a positive margin. Local excision is only for selected early T1 tumours. With no metastases the intent is curative, so palliative chemotherapy or a colostomy alone would deny the patient a chance of cure.`,
    },
    {
      id: 'q5',
      question: `A 72-year-old woman presents with 4 days of colicky abdominal pain, distension and absolute constipation. She is tender in the right iliac fossa. Abdominal radiograph shows a dilated colon with a caecal diameter of 13 cm; CT shows an obstructing sigmoid tumour and a competent ileocaecal valve with no free gas. What does the caecal finding indicate?`,
      options: [
        `Pseudo-obstruction that should be managed with neostigmine`,
        `A second synchronous tumour in the caecum`,
        `Caecal volvulus requiring right hemicolectomy`,
        `A closed-loop obstruction with impending caecal perforation requiring urgent decompression`,
        `A normal finding in distal large bowel obstruction that can be observed for several days`,
      ],
      correctAnswer: 3,
      explanation: `A competent ileocaecal valve with distal obstruction creates a closed loop. By Laplace's law the caecum, having the widest diameter, has the greatest wall tension, and a diameter over about 10–12 cm with local tenderness signals impending perforation. Urgent decompression by resection, stoma or stent is needed. CT has shown a mechanical sigmoid tumour, so this is not pseudo-obstruction, and neostigmine would be dangerous. There is no evidence of a caecal tumour or volvulus, and observation risks faecal peritonitis.`,
    },
    {
      id: 'q6',
      question: `A 64-year-old man has a 3 cm adenocarcinoma at the hepatic flexure confirmed at colonoscopy. CT shows no metastases. Which operation is most appropriate?`,
      options: [
        `Segmental resection of the hepatic flexure with 2 cm margins`,
        `Extended right hemicolectomy with ligation of the ileocolic, right colic and middle colic vessels`,
        `Left hemicolectomy`,
        `Total proctocolectomy with ileal pouch`,
        `Endoscopic mucosal resection`,
      ],
      correctAnswer: 1,
      explanation: `Hepatic flexure tumours drain to nodes along both the right colic and middle colic vessels. An extended right hemicolectomy, ligating these vessels at their origin, removes the regional lymphatic field and achieves adequate margins. A segmental resection with small margins leaves nodal tissue behind. Left hemicolectomy addresses the wrong vascular territory. Proctocolectomy is for FAP or extensive colitis, not a sporadic tumour. Endoscopic resection is inappropriate for an invasive 3 cm carcinoma, which requires nodal clearance.`,
    },
    {
      id: 'q7',
      question: `A 55-year-old man is 4 days after an anterior resection with a colorectal anastomosis. He is tachycardic at 118 beats per minute, has ileus and lower abdominal pain, and his C-reactive protein has risen from 140 mg/L on day 3 to 260 mg/L. He is haemodynamically stable. What is the most appropriate next step?`,
      options: [
        `Reassure him that this is a normal postoperative inflammatory response`,
        `Start oral antibiotics and discharge home with review in a week`,
        `Perform urgent colonoscopy to inspect the anastomosis`,
        `Re-operate immediately without imaging`,
        `Arrange urgent CT of the abdomen and pelvis with contrast`,
      ],
      correctAnswer: 4,
      explanation: `A rising C-reactive protein after the third postoperative day, with tachycardia, ileus and pain, strongly suggests anastomotic leak. In a stable patient, urgent contrast CT confirms the diagnosis and shows whether a collection can be drained percutaneously or laparotomy is needed. Reassurance and discharge ignore a potentially lethal complication. Colonoscopy with insufflation risks disrupting the anastomosis. Immediate re-operation without imaging is reserved for patients with generalised peritonitis or instability, which this patient does not have.`,
    },
    {
      id: 'q8',
      question: `A 48-year-old man has left iliac fossa pain, a temperature of 37.9 °C and localised tenderness. He is immunocompetent, tolerating oral fluids, and CT shows sigmoid diverticulitis with pericolic fat stranding but no abscess or free gas. What is the most appropriate management?`,
      options: [
        `Outpatient management with analgesia and oral fluids, with antibiotics only if he fails to improve`,
        `Admission for intravenous antibiotics for 14 days`,
        `Urgent colonoscopy to exclude cancer`,
        `Laparoscopic sigmoid colectomy during this admission`,
        `Percutaneous drainage of the pericolic fat`,
      ],
      correctAnswer: 0,
      explanation: `This is uncomplicated diverticulitis (modified Hinchey Ia) in an immunocompetent patient who can drink. The AVOD and DIABOLO trials showed that antibiotics do not improve recovery or prevent complications in such cases, so outpatient management with analgesia and selective antibiotics is appropriate. Prolonged intravenous antibiotics are unnecessary. Colonoscopy during the acute episode risks perforation and is deferred. Elective colectomy is not indicated for a first uncomplicated attack, and there is no collection to drain.`,
    },
    {
      id: 'q9',
      question: `A 67-year-old woman admitted with diverticulitis has a 6 cm pelvic abscess on CT adjacent to the sigmoid colon. There is no free gas or generalised peritonitis, and she is haemodynamically stable. What is the most appropriate management?`,
      options: [
        `Oral antibiotics and discharge`,
        `Emergency Hartmann's procedure`,
        `Intravenous antibiotics with CT-guided percutaneous drainage`,
        `Laparoscopic peritoneal lavage`,
        `Urgent colonoscopy`,
      ],
      correctAnswer: 2,
      explanation: `A distant pelvic abscess is Hinchey stage II. For abscesses larger than about 3–4 cm in a stable patient, percutaneous drainage combined with intravenous antibiotics is the first-line treatment and often avoids emergency surgery. Oral antibiotics alone will not resolve a large collection. A Hartmann's procedure is reserved for failure of drainage or for peritonitis. Lavage was studied in purulent peritonitis, not localised abscess. Colonoscopy is deferred for 6–8 weeks to exclude cancer after recovery.`,
    },
    {
      id: 'q10',
      question: `A 76-year-old man on corticosteroids for chronic obstructive pulmonary disease has generalised peritonitis. At laparotomy there is faecal contamination from a perforated sigmoid diverticulum. He requires noradrenaline to maintain his blood pressure. What is the best operation?`,
      options: [
        `Laparoscopic lavage and drainage`,
        `Oversewing of the perforation and drainage`,
        `Sigmoid resection with primary anastomosis without diversion`,
        `Hartmann's procedure`,
        `Defunctioning transverse loop colostomy alone`,
      ],
      correctAnswer: 3,
      explanation: `Faecal peritonitis is Hinchey IV and requires resection of the perforated segment. In an unstable, immunosuppressed elderly patient, Hartmann's procedure (sigmoid resection, end colostomy and closure of the rectal stump) is the safest option because an anastomosis would carry a high risk of leak. Lavage is not appropriate for faecal peritonitis. Oversewing or diversion alone leave the septic source in place and have higher mortality. Primary anastomosis without diversion is unsafe in this setting.`,
    },
    {
      id: 'q11',
      question: `A 39-year-old man has bright red blood dripping into the pan after defaecation and a lump that comes out on straining and returns spontaneously. Proctoscopy shows enlarged haemorrhoids at the 3, 7 and 11 o'clock positions. Dietary measures have failed. What is the most appropriate treatment?`,
      options: [
        `Rubber band ligation above the dentate line`,
        `Milligan–Morgan haemorrhoidectomy`,
        `Lateral internal sphincterotomy`,
        `Manual anal dilatation`,
        `Injection of the haemorrhoids with botulinum toxin`,
      ],
      correctAnswer: 0,
      explanation: `Haemorrhoids that prolapse and reduce spontaneously are second degree. After failure of conservative measures, rubber band ligation is the most effective outpatient treatment, placed above the dentate line to avoid pain. Excisional haemorrhoidectomy is reserved for third or fourth degree, mixed or recurrent haemorrhoids. Lateral sphincterotomy treats chronic fissure. Manual dilatation is abandoned because of incontinence. Botulinum toxin is used in fissure, not haemorrhoids.`,
    },
    {
      id: 'q12',
      question: `Eight days after an open haemorrhoidectomy, a 45-year-old man returns with heavy bleeding per rectum, fever and a foul discharge. His haemoglobin has fallen by 2 g/dL. What is the most likely cause?`,
      options: [
        `Slipped ligature at the end of the operation`,
        `Reactionary haemorrhage from a missed vessel`,
        `Secondary haemorrhage due to infection of the wound`,
        `Undiagnosed rectal carcinoma`,
        `Anal stenosis`,
      ],
      correctAnswer: 2,
      explanation: `Haemorrhage 7–10 days after haemorrhoidectomy, associated with fever and discharge, is secondary haemorrhage caused by infection eroding vessels in the healing wound. Management includes resuscitation, antibiotics and, if bleeding persists, examination under anaesthesia with haemostasis or tamponade. Slipped ligatures and missed vessels cause reactionary haemorrhage within the first 24 hours. A carcinoma would not explain abrupt bleeding with fever at this time. Stenosis is a late complication that causes difficulty passing stool, not haemorrhage.`,
    },
    {
      id: 'q13',
      question: `A 29-year-old woman has severe anal pain on defaecation, lasting an hour, with blood on the tissue, for three months. Examination shows a posterior midline fissure with a sentinel tag and visible transverse muscle fibres in its base. She has no incontinence. What is the most appropriate first treatment?`,
      options: [
        `Lateral internal sphincterotomy`,
        `Fistulotomy`,
        `Excisional haemorrhoidectomy`,
        `Anal advancement flap`,
        `Topical diltiazem 2% ointment with stool softeners for 6–8 weeks`,
      ],
      correctAnswer: 4,
      explanation: `This is a chronic anal fissure. First-line treatment is chemical sphincterotomy with topical diltiazem or glyceryl trinitrate for 6–8 weeks, with stool softening, because it avoids any risk of permanent incontinence. Lateral internal sphincterotomy is offered if medical treatment fails, and caution is needed in young women at risk of later obstetric sphincter injury. Fistulotomy and haemorrhoidectomy treat different conditions. An advancement flap is reserved for fissures in patients with low sphincter pressure.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old man living with HIV has a painless, deep ulcer at the 3 o'clock position of the anal canal that has failed to heal over four months despite topical glyceryl trinitrate. What is the most appropriate next step?`,
      options: [
        `Lateral internal sphincterotomy`,
        `Botulinum toxin injection`,
        `Continue glyceryl trinitrate for a further three months`,
        `Examination under anaesthesia with biopsy and microbiological testing`,
        `Manual anal dilatation`,
      ],
      correctAnswer: 3,
      explanation: `A lateral, painless, non-healing anal ulcer in a patient with HIV is an atypical fissure. It may be due to HIV-related ulceration, tuberculosis, syphilis, herpes, Crohn's disease or squamous cell carcinoma, all of which require biopsy and microbiological testing under anaesthesia for diagnosis. Sphincterotomy, botulinum toxin and prolonged nitrate therapy treat a typical ischaemic fissure and may harm a patient with an undiagnosed infection or cancer. Manual dilatation is obsolete because of sphincter damage.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old diabetic man has a 2-day history of throbbing perianal pain and fever. There is a red, tender, fluctuant swelling 2 cm from the anal verge at 5 o'clock. What is the most appropriate management?`,
      options: [
        `Oral amoxicillin-clavulanate and review in one week`,
        `Prompt incision and drainage, with antibiotics because he is diabetic`,
        `MRI of the pelvis before any intervention`,
        `Fistulotomy at the time of drainage after forceful probing for the internal opening`,
        `Warm sitz baths and analgesia until the abscess bursts`,
      ],
      correctAnswer: 1,
      explanation: `A perianal abscess requires prompt surgical drainage; antibiotics are an adjunct, particularly in diabetics, in whom infection spreads quickly and necrotising infection may develop. Antibiotics alone, or waiting for spontaneous rupture, allows spread. MRI is reserved for complex or recurrent disease and should not delay drainage of a simple abscess. Forceful probing of inflamed tissue creates false tracks, so primary fistulotomy should only be performed by experienced surgeons when a low track is obvious.`,
    },
    {
      id: 'q16',
      question: `A 32-year-old woman has a recurrent discharging opening at 1 o'clock, 2 cm from the anal verge. With her in the lithotomy position, where is the internal opening most likely to be found?`,
      options: [
        `In the posterior midline at 6 o'clock`,
        `In the lateral position at 3 o'clock`,
        `Radially opposite the external opening, at about 1 o'clock on the dentate line`,
        `In the rectum above the levator ani`,
        `At 9 o'clock on the opposite side of the canal`,
      ],
      correctAnswer: 2,
      explanation: `In the lithotomy position 12 o'clock is anterior, so an opening at 1 o'clock lies anterior to the transverse line. By Goodsall's rule an anterior external opening usually leads straight and radially to the dentate line opposite it. Posterior openings curve to the posterior midline, and anterior openings more than about 3 cm from the verge are the exception. Openings above the levator suggest an extrasphincteric fistula, which is rare and usually secondary to pelvic disease.`,
    },
    {
      id: 'q17',
      question: `A 41-year-old woman with three vaginal deliveries has a recurrent anterior fistula-in-ano. MRI shows a transsphincteric track crossing the upper half of the external sphincter. What is the most appropriate initial surgical management?`,
      options: [
        `Examination under anaesthesia with insertion of a loose draining seton`,
        `Fistulotomy, laying the whole track open`,
        `Tight cutting seton tightened weekly`,
        `Fistulectomy with primary sphincter repair as the first procedure`,
        `Abdominoperineal resection`,
      ],
      correctAnswer: 0,
      explanation: `This is a complex fistula: high transsphincteric, anterior, recurrent, in a woman whose sphincter may already be damaged by childbirth. Laying it open would divide most of the external sphincter and risk major incontinence. A loose seton controls sepsis and preserves the sphincter while a sphincter-sparing repair such as LIFT or an advancement flap is planned. Cutting setons carry significant incontinence rates. Primary fistulectomy with repair is not the first step, and abdominoperineal resection is grossly excessive.`,
    },
    {
      id: 'q18',
      question: `A 52-year-old woman with HIV has an ulcerated anal canal mass with an enlarged inguinal lymph node. Biopsy shows squamous cell carcinoma. CT shows no distant metastases. What is the most appropriate primary treatment?`,
      options: [
        `Abdominoperineal resection with inguinal block dissection`,
        `Wide local excision`,
        `Neoadjuvant FOLFOX followed by surgery`,
        `Chemoradiotherapy with 5-fluorouracil and mitomycin C`,
        `Defunctioning colostomy with palliative care only`,
      ],
      correctAnswer: 3,
      explanation: `Squamous cell carcinoma of the anal canal is treated primarily with chemoradiotherapy using 5-fluorouracil and mitomycin C, following Nigro's work and the ACT trials. This preserves the sphincter in most patients, including those with inguinal nodal disease, which is included in the radiation field. Abdominoperineal resection is reserved for salvage of persistent or recurrent disease. Local excision is only for small, well-differentiated anal margin tumours. FOLFOX-based neoadjuvant chemotherapy is used for adenocarcinoma, not squamous anal cancer.`,
    },
    {
      id: 'q19',
      question: `An 80-year-old frail woman with severe heart failure has a full-thickness rectal prolapse of 8 cm that she cannot keep reduced, with faecal incontinence. She is judged unfit for general anaesthesia. Which operation is most appropriate?`,
      options: [
        `Laparoscopic ventral mesh rectopexy`,
        `Resection rectopexy (Frykman–Goldberg)`,
        `Open abdominal suture rectopexy`,
        `Anterior resection with coloanal anastomosis`,
        `Perineal approach, such as Delorme's or Altemeier's procedure, under regional anaesthesia`,
      ],
      correctAnswer: 4,
      explanation: `Perineal procedures can be performed under spinal or regional anaesthesia and impose less physiological stress, making them suitable for frail elderly patients. Altemeier's perineal rectosigmoidectomy suits a long full-thickness prolapse, and Delorme's procedure suits shorter prolapse. Their recurrence rates are higher than abdominal procedures, but that is acceptable here. Ventral mesh rectopexy, resection rectopexy and open suture rectopexy all require general anaesthesia and laparotomy or laparoscopy. Anterior resection is not a treatment for prolapse.`,
    },
    {
      id: 'q20',
      question: `A 16-year-old boy has more than 200 adenomas throughout his colon and rectum at colonoscopy. His father died of colon cancer at 38. Fundoscopy shows congenital hypertrophy of the retinal pigment epithelium. Besides prophylactic colorectal surgery, which surveillance is most important for his long-term survival?`,
      options: [
        `Annual mammography from 25 years`,
        `Upper gastrointestinal endoscopy for duodenal and periampullary adenomas`,
        `Annual brain MRI for medulloblastoma`,
        `Annual urine cytology for urothelial cancer`,
        `Annual endometrial biopsy`,
      ],
      correctAnswer: 1,
      explanation: `This is familial adenomatous polyposis. After colectomy, periampullary and duodenal adenocarcinoma, together with desmoid tumours, are leading causes of death, so regular upper gastrointestinal endoscopy with a side-viewing duodenoscope is essential. Brain tumours occur in Turcot syndrome but are rare and not screened annually. Urothelial and endometrial surveillance relate to Lynch syndrome. Breast screening is unrelated to FAP. Thyroid examination is also advised in FAP.`,
    },
    {
      id: 'q21',
      question: `Two years after a curative right hemicolectomy for stage III cancer, a 60-year-old man's CEA rises from 2 to 18 ng/mL. CT shows two metastases in the right lobe of the liver with no other disease, and his liver function is normal. What is the most appropriate management?`,
      options: [
        `Palliative care only, because liver metastases are incurable`,
        `Repeat CEA in six months`,
        `Whole-liver radiotherapy`,
        `Multidisciplinary assessment for liver resection, with perioperative chemotherapy`,
        `Total colectomy`,
      ],
      correctAnswer: 3,
      explanation: `Isolated, resectable colorectal liver metastases offer a real chance of cure: five-year survival after resection with clear margins is in the region of 30–50% in selected series. He should be discussed by a multidisciplinary team, staged further with liver MRI or PET-CT, and offered hepatectomy, usually with perioperative chemotherapy. Assuming incurability or simply repeating CEA loses this opportunity. Whole-liver radiotherapy is not a standard treatment, and colectomy does not address liver disease.`,
    },
    {
      id: 'q22',
      question: `A 58-year-old woman has a pedunculated sigmoid polyp removed at colonoscopy. Histology shows a well-differentiated adenocarcinoma confined to the head of the polyp, with a clear margin of 3 mm, no lymphovascular invasion and no tumour budding. What is the most appropriate management?`,
      options: [
        `Sigmoid colectomy with lymphadenectomy`,
        `Adjuvant chemotherapy with CAPOX`,
        `Short-course pelvic radiotherapy`,
        `Abdominoperineal resection`,
        `Endoscopic surveillance with a check of the polypectomy site`,
      ],
      correctAnswer: 4,
      explanation: `This malignant polyp has favourable features: pedunculated, invasion limited to the head (Haggitt level 1), well differentiated, clear margin over 1 mm, and no lymphovascular invasion or budding. The risk of nodal metastasis is very low, so endoscopic excision is curative and surveillance with a check of the site is appropriate. Colectomy is advised only when unfavourable features exist. Chemotherapy and radiotherapy have no role. Abdominoperineal resection is an operation for low rectal cancer, not sigmoid polyps.`,
    },
    {
      id: 'q23',
      question: `A 62-year-old man complains of pneumaturia and recurrent urinary tract infections with mixed coliforms. He had an episode of left iliac fossa pain treated with antibiotics a year ago. CT shows air in the bladder and a thickened sigmoid colon adherent to the bladder dome. What is the most likely diagnosis?`,
      options: [
        `Colovesical fistula from diverticular disease`,
        `Emphysematous cystitis from diabetes`,
        `Crohn's ileovesical fistula`,
        `Primary bladder carcinoma invading the colon`,
        `Ureteric stone with infection`,
      ],
      correctAnswer: 0,
      explanation: `Pneumaturia, polymicrobial urinary infections, previous diverticulitis and a thickened sigmoid adherent to the bladder dome indicate a colovesical fistula, the commonest fistula complicating diverticular disease and more frequent in men. Colonoscopy and cystoscopy exclude cancer before sigmoid resection with bladder repair. Emphysematous cystitis produces gas within the bladder wall in diabetics, without colonic involvement. Crohn's disease more often causes ileovesical fistulae in younger patients. A ureteric stone does not produce gas in the bladder.`,
    },
    {
      id: 'q24',
      question: `On the fourth day after an emergency subtotal colectomy with end ileostomy, a 45-year-old man has stoma output of 2.8 L a day, postural dizziness and a rising creatinine. Serum sodium is 129 mmol/L. Which measure is most appropriate as part of management?`,
      options: [
        `Encourage free oral water intake of at least 3 L a day`,
        `Replace losses orally with sweetened fruit juice and tea`,
        `Restrict hypotonic drinks and give high-sodium oral rehydration solution`,
        `Give intravenous 5% dextrose alone to replace stoma losses`,
        `Arrange early laparotomy and stoma reversal`,
      ],
      correctAnswer: 2,
      explanation: `This is a high-output stoma with dehydration, hyponatraemia and acute kidney injury. Drinking hypotonic fluids such as water, juice or tea draws sodium into the gut lumen and increases output, worsening losses. Management restricts hypotonic drinks and gives high-sodium oral rehydration solution, with intravenous saline to correct the deficit, loperamide before meals and electrolyte and magnesium monitoring. Dextrose alone replaces no sodium and worsens hyponatraemia. Reversal of an emergency ileostomy is not performed in the early postoperative period.`,
    },
    {
      id: 'q25',
      question: `A 27-year-old man develops a large, tender, brawny swelling of the left buttock with fever and pain. Examination shows induration lateral to the anus, extending across the midline posteriorly to the right side. What is the most likely diagnosis?`,
      options: [
        `Pilonidal abscess`,
        `Horseshoe ischioanal abscess communicating through the deep postanal space`,
        `Simple perianal abscess`,
        `Thrombosed external haemorrhoid`,
        `Infected sebaceous cyst`,
      ],
      correctAnswer: 1,
      explanation: `Brawny induration lateral to the anus extending posteriorly across the midline to both ischioanal fossae is typical of a horseshoe abscess, spreading through the deep postanal space from a posterior midline gland. It requires drainage of the deep postanal space and counter-incisions, often with a seton later. A pilonidal abscess lies in the natal cleft over the sacrum. A perianal abscess is a small, superficial swelling at the anal margin. A thrombosed haemorrhoid and a sebaceous cyst are localised and do not cross the midline.`,
    },
  ],
};

export default article;
